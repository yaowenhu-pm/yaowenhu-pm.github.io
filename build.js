// 生成三个独立页面；#app 中的正文由 js/pages.js 与浏览器共用。
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { pages, pageMarkup } from "./js/pages.js";
import { siteContent } from "./js/data.js";
import { escapeHtml } from "./js/html.js";
import { thoughts } from "./js/thoughts-data.js";
import { validateThoughts } from "./js/components/thoughts.js";
import { embeddedTranslations, ensureTranslations } from "./scripts/thought-translations.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const template = readFileSync(join(root, "index.html"), "utf8");
const origin = `https://${readFileSync(join(root, "CNAME"), "utf8").trim()}`;
const thoughtsPath = join(root, "thoughts/index.html");
const translationsFile = process.argv.find((argument) => argument.startsWith("--translations="))?.slice("--translations=".length);
const previousTranslations = existsSync(thoughtsPath) ? embeddedTranslations(readFileSync(thoughtsPath, "utf8")) : {};
const suppliedTranslations = translationsFile ? JSON.parse(readFileSync(translationsFile, "utf8")) : {};
// Complete every translation before writing any output. Run this build before
// publishing a sync; cached translations stay inside the two-file boundary.
const thoughtTranslations = await ensureTranslations(validateThoughts(thoughts), { ...previousTranslations, ...suppliedTranslations });
const appPattern = /<div id="app"[^>]*>[\s\S]*?<\/div>\s*(?=<script)/;
if (!appPattern.test(template)) throw new Error("index.html 里没找到 #app 挂载点");
const { accentColor, cardRadius, sectionSpace } = siteContent.style;
const styleVars = `--editor-accent:${accentColor};--editor-card-radius:${cardRadius}px;--editor-section-space:${sectionSpace}px`;

function versionedUrl(path) {
  const hash = createHash("sha256").update(readFileSync(join(root, path))).digest("hex").slice(0, 12);
  return `/${path}?v=${hash}`;
}

function scriptFiles(directory) {
  return readdirSync(join(root, directory), { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`;
    return entry.isDirectory() ? scriptFiles(path) : path.endsWith(".js") ? [path] : [];
  }).sort();
}

// Version every dependency, not just the entry. Note content stays independent
// so a Thoughts-only update changes neither other pages nor their asset tags.
const imports = Object.fromEntries(scriptFiles("js")
  .filter((path) => path !== "js/thoughts-data.js")
  .map((path) => [`/${path}`, versionedUrl(path)]));
const styleManifest = readFileSync(join(root, "styles/main.css"), "utf8");
const styles = [...styleManifest.matchAll(/@import url\("\.\/([^"/]+\.css)"\);/g)]
  .map((match) => `styles/${match[1]}`);
if (!styles.length || styleManifest.replace(/@import url\("\.\/([^"/]+\.css)"\);/g, "").trim()) {
  throw new Error("styles/main.css 必须只按顺序列出本地样式文件");
}
const assets = `<!-- assets:start -->\n${styles.map((path) => `    <link rel="stylesheet" href="${versionedUrl(path)}" />`).join("\n")}
    <script type="importmap">${JSON.stringify({ imports })}</script>
    <!-- assets:end -->`;
const assetPattern = /<!-- assets:start -->[\s\S]*?<!-- assets:end -->|<link rel="stylesheet" href="\/?styles\/main\.css" \/>/;
if (!assetPattern.test(template)) throw new Error("index.html 里没找到资源区块");

const searchPattern = /<!-- search:start -->[\s\S]*?<!-- search:end -->/;
if (!searchPattern.test(template)) throw new Error("index.html 里没找到搜索元数据区块");

function searchMetadata(config) {
  const url = new URL(config.path, origin).href;
  const tags = [
    `<title>${escapeHtml(config.title)}</title>`,
    `<meta name="description" content="${escapeHtml(config.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:title" content="${escapeHtml(config.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(config.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    '<meta property="og:type" content="website" />'
  ];
  if (config.path === "/") {
    const employer = siteContent.experiences.find(({ company }) => company === "成都通约科技");
    const profile = {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${url}#profile`,
      url,
      name: config.title,
      description: config.description,
      mainEntity: {
        "@type": "Person",
        "@id": `${url}#person`,
        name: siteContent.hero.name,
        alternateName: ["Yaowen Hu", "胡耀文-PM", "胡耀文_PM", "yaowenhu_PM"],
        url,
        image: new URL(siteContent.hero.photo, url).href,
        jobTitle: "AI 产品经理",
        affiliation: { "@type": "CollegeOrUniversity", name: siteContent.education.school },
        ...(employer && { worksFor: { "@type": "Organization", name: employer.company, alternateName: "通约科技" } }),
        sameAs: siteContent.elsewhere.filter((item) => item.profile && item.url).map((item) => item.url)
      }
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(profile).replaceAll("<", "\\u003c")}</script>`);
  }
  return ["<!-- search:start -->", ...tags, "<!-- search:end -->"].join("\n    ");
}

for (const [page, config] of Object.entries(pages)) {
  const markup = pageMarkup(page, thoughtTranslations).split("\n").map((line) => line.trimEnd()).join("\n");
  const app = `<div id="app" style="${styleVars}"><!-- prerender:start -->${markup}<!-- prerender:end --></div>`;
  const html = template
    .replace(appPattern, () => `${app}\n    `)
    .replace(searchPattern, () => searchMetadata(config))
    .replace(/<body[^>]*>/, () => `<body data-page="${page}">`)
    .replace(assetPattern, () => assets)
    .replace(/src="\/?js\/main\.js(?:\?[^"\s]*)?"/, () => `src="${imports["/js/main.js"]}"`);
  const path = join(root, config.file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
  console.log(`已预渲染 ${config.file}`);
}

const sitemapPaths = [
  ...Object.values(pages).map(({ path }) => path),
  "/ai-product-playbook/",
  "/pm-portfolio/"
];
const sitemapEntries = sitemapPaths.map((path) =>
  `  <url><loc>${escapeHtml(new URL(path, origin).href)}</loc></url>`);
writeFileSync(join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join("\n")}
</urlset>
`);
writeFileSync(join(root, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", origin).href}\n`);
