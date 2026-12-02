import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { thoughtsSection, validateThoughts } from "../js/components/thoughts.js";
import { pages, pageMarkup, legacyDestination } from "../js/pages.js";

const note = { id: "note-20260922-example", date: "2026-09-22", title: "一条随想", content: "第一段\n\n第二段" };

test("untrusted post content renders as text, never markup", () => {
  const html = thoughtsSection([{ ...note, title: '<img src=x onerror="bad()">', content: '<script>bad()</script>\n& "quoted"' }]);
  assert.ok(html.includes("&lt;script&gt;bad()&lt;/script&gt;"));
  assert.ok(html.includes("&lt;img"));
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("<img"));
});

test("only the public content fields can enter the build", () => {
  for (const key of ["private", "source_tid", "account_id", "media", "content_hash"]) {
    assert.throws(() => validateThoughts([{ ...note, [key]: "private source" }]));
  }
});

test("invalid dates and duplicate anchors fail the build", () => {
  assert.throws(() => validateThoughts([{ ...note, date: "2026-02-30" }]));
  assert.throws(() => validateThoughts([note, note]));
  assert.throws(() => validateThoughts([{ ...note, id: 'x" onmouseover="bad()' }]));
});

test("notes render newest first with the latest open and blank lines removed only for display", () => {
  const html = thoughtsSection([{ ...note, id: "note-older", date: "2026-01-01" }, note]);
  assert.ok(html.indexOf('id="note-20260922-example"') < html.indexOf('id="note-older"'));
  assert.ok(html.includes("第一段\n第二段"));
  assert.ok(html.includes('id="note-20260922-example" open'));
  assert.ok(!html.includes('id="note-older" open'));
  assert.equal(note.content, "第一段\n\n第二段");
  const spaced = thoughtsSection([{ ...note, content: "AI 产品\n \t\n第二段 AI Product Playbook" }]);
  assert.ok(spaced.includes("AI 产品\n第二段 AI Product Playbook"));
  assert.equal((html.match(/<details /g) || []).length, 2);
});

test("each page contains only its own sections and a current navigation link", () => {
  const expected = { experience: ["top", "education", "experience"], work: ["work", "elsewhere"], thoughts: ["thoughts"] };
  for (const [page, sections] of Object.entries(expected)) {
    const html = pageMarkup(page);
    assert.deepEqual([...html.matchAll(/<section id="([^"]+)"/g)].map((match) => match[1]), sections);
    assert.equal((html.match(/<h1 /g) || []).length, 1);
    assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
    assert.ok(html.includes(`href="${pages[page].path}" aria-current="page"`));
  }
  assert.ok(pageMarkup("work").includes('href="/assets/wechat-qr.jpg"'));
});

test("old section and note links reach their page without consuming login callbacks", () => {
  assert.equal(legacyDestination("/", "", "#work"), "/work/");
  assert.equal(legacyDestination("/index.html", "?edit=1", "#thoughts"), "/thoughts/?edit=1");
  assert.equal(legacyDestination("/", "", "#note-20260922-example"), "/thoughts/#note-20260922-example");
  assert.equal(legacyDestination("/", "", "#elsewhere"), "/work/#elsewhere");
  for (const hash of ["#editor_token=example", "#experience", "#top", "#unknown"]) {
    assert.equal(legacyDestination("/", "?edit=1", hash), null);
  }
  assert.equal(legacyDestination("/thoughts/", "", "#note-example"), null);
});

test("public Thoughts startup binds interactions without replacing published HTML", async () => {
  const saved = Object.fromEntries(["document", "window", "localStorage"].map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  let themeBound = false;
  try {
    globalThis.document = {
      documentElement: { dataset: {} },
      body: { dataset: { page: "thoughts" } },
      querySelectorAll() { return []; },
      querySelector(selector) {
        assert.ok([".theme-toggle", ".language-toggle", 'meta[name="description"]'].includes(selector), "public startup must not access #app to replace its HTML");
        return selector === ".theme-toggle" ? { addEventListener() { themeBound = true; } } : null;
      }
    };
    globalThis.window = {
      location: { pathname: "/thoughts/", search: "", hash: "" },
      addEventListener() {}, removeEventListener() {}
    };
    globalThis.localStorage = { getItem() { return null; } };
    await import("../js/main.js");
    assert.ok(themeBound);
  } finally {
    for (const [key, descriptor] of Object.entries(saved)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});

test("build versions dependencies and preserves the Thoughts-only publishing boundary", async () => {
  const savedFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ responseStatus: 200, responseData: { translatedText: "An English note" } }) });
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const prefix = join(tmpdir(), "thoughts-build-");
  const fixture = mkdtempSync(prefix);
  try {
    const components = ["education", "elsewhere", "experience", "footer", "header", "hero", "projects", "theme", "thoughts"];
    const styles = ["main", "tokens", "base", "layout", "components", "responsive", "editor"];
    const files = ["CNAME", "build.js", "scripts/thought-translations.mjs", "index.html", "js/main.js", "js/i18n.js", "js/editor.js", "js/html.js", "js/pages.js", "js/data.js", "js/thoughts-data.js", ...components.map((name) => `js/components/${name}.js`), ...styles.map((name) => `styles/${name}.css`)];
    for (const path of files) {
      mkdirSync(dirname(join(fixture, path)), { recursive: true });
      writeFileSync(join(fixture, path), readFileSync(join(root, path)));
    }
    const content = "Literal $& and $` and $' and $$";
    writeFileSync(join(fixture, "js/thoughts-data.js"), `export const thoughts = ${JSON.stringify([{ ...note, content }])};\n`);
    await import(`${pathToFileURL(join(fixture, "build.js")).href}?first`);
    const first = readFileSync(join(fixture, "thoughts/index.html"), "utf8");
    assert.ok(first.includes("Literal $&amp; and $` and $&#39; and $$"));
    assert.equal((first.match(/id="app"/g) || []).length, 1);
    const built = Object.fromEntries(Object.entries(pages).map(([page, config]) => [page, readFileSync(join(fixture, config.file), "utf8")]));
    const origin = `https://${readFileSync(join(fixture, "CNAME"), "utf8").trim()}`;
    const crawlFiles = Object.fromEntries(["robots.txt", "sitemap.xml"].map((name) => [name, readFileSync(join(fixture, name), "utf8")]));
    assert.ok(crawlFiles["robots.txt"].includes(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml`));
    assert.deepEqual([...crawlFiles["sitemap.xml"].matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
      [...Object.values(pages).map(({ path }) => origin + path), origin + "/ai-product-playbook/", origin + "/pm-portfolio/"]);
    const assetMap = (html) => JSON.parse(html.match(/<script type="importmap">(.*?)<\/script>/s)[1]).imports;
    const imports = assetMap(first);
    assert.equal(imports["/js/thoughts-data.js"], undefined);
    assert.match(imports["/js/components/thoughts.js"], /^\/js\/components\/thoughts\.js\?v=[a-f0-9]{12}$/);
    for (const [page, html] of Object.entries(built)) {
      assert.ok(html.includes(`<body data-page="${page}">`));
      assert.ok(!html.includes(`href="/styles/main.css"`));
      assert.deepEqual([...html.matchAll(/href="\/styles\/(\w+)\.css\?v=[a-f0-9]{12}"/g)].map((match) => match[1]), styles.slice(1));
      assert.ok(html.includes(`src="${imports["/js/main.js"]}"`));
      assert.ok(html.indexOf('type="importmap"') < html.indexOf('type="module"'));
      assert.ok(html.includes(`<title>${pages[page].title}</title>`));
      assert.ok(html.includes(`<meta name="description" content="${pages[page].description}" />`));
      assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((match) => match[1]),
        [origin + pages[page].path]);
      assert.equal((html.match(/type="application\/ld\+json"/g) || []).length, page === "experience" ? 1 : 0);
    }
    const readProfile = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const profile = readProfile(built.experience);
    assert.equal(profile["@type"], "ProfilePage");
    assert.equal(profile.mainEntity["@type"], "Person");
    assert.equal(profile.mainEntity.name, "胡耀文");
    assert.equal(profile.mainEntity.affiliation.name, "电子科技大学");
    assert.equal(profile.mainEntity.jobTitle, "AI 产品经理");
    assert.equal(profile.mainEntity.worksFor.name, "成都通约科技");
    assert.deepEqual(profile.mainEntity.sameAs, [
      "https://github.com/yaowenhu-pm",
      "https://www.linkedin.com/in/yaowen-hu-295954408/",
      "https://www.zhihu.com/people/hjjgcgh",
      "https://juejin.cn/user/3053781050724009",
      "https://x.com/y113800"
    ]);
    for (const profileUrl of profile.mainEntity.sameAs) {
      assert.ok(built.work.includes(`href="${profileUrl}"`));
    }
    assert.equal(profile.mainEntity.url, origin + "/");
    assert.ok(!built.experience.includes('id="thoughts"'));
    assert.ok(!built.work.includes('id="experience"'));
    await import(`${pathToFileURL(join(fixture, "build.js")).href}?second`);
    for (const [page, config] of Object.entries(pages)) {
      assert.equal(readFileSync(join(fixture, config.file), "utf8"), built[page]);
    }
    // A newly synchronized note must not modify another page or asset tags.
    const { thoughts } = await import(pathToFileURL(join(fixture, "js/thoughts-data.js")).href);
    thoughts.unshift({ ...note, id: "note-newest", date: "2026-09-24" });
    writeFileSync(join(fixture, "js/thoughts-data.js"), `export const thoughts = ${JSON.stringify(thoughts)};\n`);
    await import(`${pathToFileURL(join(fixture, "build.js")).href}?new-note`);
    for (const page of ["experience", "work"]) {
      assert.equal(readFileSync(join(fixture, pages[page].file), "utf8"), built[page]);
    }
    for (const [file, contents] of Object.entries(crawlFiles)) {
      assert.equal(readFileSync(join(fixture, file), "utf8"), contents);
    }
    const updated = readFileSync(join(fixture, "thoughts/index.html"), "utf8");
    const outsideApp = (html) => html.replace(/<!-- prerender:start -->[\s\S]*?<!-- prerender:end -->/, "");
    assert.equal(outsideApp(updated), outsideApp(first));
    assert.ok(updated.includes('id="note-newest" open'));
    // A failed translation must leave ALL previously generated pages intact.
    thoughts.unshift({ ...note, id: "note-untranslated", date: "2026-09-25" });
    writeFileSync(join(fixture, "js/thoughts-data.js"), `export const thoughts = ${JSON.stringify(thoughts)};\n`);
    const beforeFailure = Object.fromEntries(Object.entries(pages).map(([page, config]) => [page, readFileSync(join(fixture, config.file), "utf8")]));
    globalThis.fetch = async () => { throw new Error("translation service offline"); };
    await assert.rejects(import(`${pathToFileURL(join(fixture, "build.js")).href}?offline`), /自动翻译失败/);
    for (const [page, config] of Object.entries(pages)) assert.equal(readFileSync(join(fixture, config.file), "utf8"), beforeFailure[page]);
    thoughts.shift();
    writeFileSync(join(fixture, "js/thoughts-data.js"), `export const thoughts = ${JSON.stringify(thoughts)};\n`);
    // Changing only a child dependency must still give that asset a new URL.
    for (const path of ["js/components/thoughts.js", "styles/components.css"]) {
      writeFileSync(join(fixture, path), `${readFileSync(join(fixture, path), "utf8")}\n/* cache regression */\n`);
    }
    await import(`${pathToFileURL(join(fixture, "build.js")).href}?new-assets`);
    const versioned = readFileSync(join(fixture, "thoughts/index.html"), "utf8");
    assert.notEqual(assetMap(versioned)["/js/components/thoughts.js"], imports["/js/components/thoughts.js"]);
    assert.equal(assetMap(versioned)["/js/main.js"], imports["/js/main.js"]);
    const componentCss = (html) => html.match(/href="(\/styles\/components\.css\?v=[a-f0-9]{12})"/)[1];
    assert.notEqual(componentCss(versioned), componentCss(first));
    // Metadata may contain editorial punctuation or characters that end a tag.
    const fixturePages = (await import(pathToFileURL(join(fixture, "js/pages.js")).href)).pages;
    const special = 'Quote " & </title></script><meta name="extra">';
    fixturePages.experience.title = special;
    fixturePages.experience.description = special;
    await import(`${pathToFileURL(join(fixture, "build.js")).href}?metadata`);
    const head = readFileSync(join(fixture, "index.html"), "utf8").split("</head>")[0];
    assert.ok(head.includes('Quote &quot; &amp; &lt;/title&gt;&lt;/script&gt;&lt;meta name=&quot;extra&quot;&gt;'));
    assert.ok(!head.includes('<meta name="extra">'));
    assert.equal(readProfile(head).name, special);
  } finally {
    globalThis.fetch = savedFetch;
    assert.ok(resolve(fixture).startsWith(resolve(prefix)));
    rmSync(fixture, { recursive: true, force: true });
  }
});
