import { education } from "./components/education.js";
import { elsewhere } from "./components/elsewhere.js";
import { experience } from "./components/experience.js";
import { footer } from "./components/footer.js";
import { header } from "./components/header.js";
import { hero } from "./components/hero.js";
import { projectsSection } from "./components/projects.js";
import { thoughtsSection } from "./components/thoughts.js";

export const pages = {
  experience: { path: "/", file: "index.html", title: "胡耀文（Yaowen Hu）｜AI 产品经理 · 电子科技大学", description: "胡耀文（Yaowen Hu），AI 产品经理，电子科技大学行政管理专业在读，成都通约科技联合创始人兼产品负责人，和团队开发面向一级市场投资人的 AI 投研工具。" },
  work: { path: "/work/", file: "work/index.html", title: "AI 产品作品｜胡耀文", description: "胡耀文的作品，包括 TeamLink、AI Product Playbook、Agent Skills、角色小岛、GitHub 星榜、公众号阅读工具和清水河校区漫游。" },
  thoughts: { path: "/thoughts/", file: "thoughts/index.html", title: "产品与创业随想｜胡耀文", description: "胡耀文从朋友圈选出的个人随想，记录做 AI 产品、创业和在电子科技大学读书时的思考。" }
};

export function pageMarkup(page, thoughtTranslations = {}) {
  if (!Object.hasOwn(pages, page)) throw new Error("未知页面");
  const content = page === "experience" ? `${hero()}${education()}${experience()}`
    : page === "work" ? `${projectsSection()}${elsewhere()}` : thoughtsSection(undefined, thoughtTranslations);
  return `${header(page)}<main>${content}</main>${footer()}`;
}

export function legacyDestination(pathname, search, hash) {
  if (pathname !== "/" && pathname !== "/index.html") return null;
  if (hash === "#work" || hash === "#elsewhere") return `/work/${search}${hash === "#elsewhere" ? hash : ""}`;
  if (hash === "#thoughts" || hash.startsWith("#note-")) return `/thoughts/${search}${hash === "#thoughts" ? "" : hash}`;
  return null;
}
