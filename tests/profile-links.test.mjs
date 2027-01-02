import test from "node:test";
import assert from "node:assert/strict";
import { siteContent, englishContent } from "../js/data.js";
import { pageMarkup } from "../js/pages.js";

test("contact buttons stay on the home page and the social links share the same order", () => {
  const home = pageMarkup("experience");
  const work = pageMarkup("work");
  const icons = [...home.matchAll(/class="social-icon"[^>]*? aria-label="([^"]+)"/g)].map((match) => match[1]);
  const list = [...work.matchAll(/<h3 data-edit="elsewhere\.[^>]+>([^<]+)<\/h3>/g)].map((match) => match[1]);
  assert.deepEqual(icons.slice(0, 2), ["微信", "邮箱"]);
  assert.deepEqual(icons.slice(2), list);
  assert.ok(!list.includes("微信") && !list.includes("邮箱"));
  assert.equal(new Set(icons).size, icons.length);
  assert.deepEqual(list.slice(0, 4), ["GitHub", "ChatGPT", "LinkedIn", "X"]);
  assert.equal(siteContent.elsewhere[1].url, "https://chatgpt.com/u/yaowen_hu");
  assert.equal(siteContent.elsewhere[1].description, "我的 AI 实践与精选作品。");
  assert.match(home, /aria-label="ChatGPT"[^>]*><svg\b/);
  assert.doesNotMatch(home, /undefined<.*social-tooltip/);
  for (const item of siteContent.elsewhere) {
    const url = item.qr ? "/" + item.qr : item.url;
    assert.ok(work.includes('href="' + url + '"'));
    assert.ok(home.includes('class="social-icon" href="' + url + '"'));
  }
});

test("each public project links out once and the work page has matching translations", () => {
  const work = pageMarkup("work");
  const urls = siteContent.projects.map((project) => project.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const url of urls) {
    assert.equal(new URL(url).protocol, "https:");
    assert.ok(work.includes('href="' + url + '"'));
  }
  for (const group of ["projects", "elsewhere"]) {
    for (const [index, item] of siteContent[group].entries()) {
      for (const field of ["title", "description"]) {
        if (!/\p{Script=Han}/u.test(item[field])) continue;
        const key = `${group}.${index}.${field}`;
        assert.equal(englishContent[key]?.source, item[field], key);
        assert.ok(englishContent[key].translation.trim());
      }
    }
  }
});
