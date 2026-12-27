import test from "node:test";
import assert from "node:assert/strict";
import { siteContent, englishContent } from "../js/data.js";
import { pageMarkup } from "../js/pages.js";

test("the home icons match the work list and X follows LinkedIn", () => {
  const home = pageMarkup("experience");
  const work = pageMarkup("work");
  const icons = [...home.matchAll(/class="social-icon"[^>]*? aria-label="([^"]+)"/g)].map((match) => match[1]);
  const list = [...work.matchAll(/<h3 data-edit="elsewhere\.[^>]+>([^<]+)<\/h3>/g)].map((match) => match[1]);
  assert.deepEqual(icons, list);
  assert.equal(new Set(icons).size, icons.length);
  const linkedin = icons.indexOf("LinkedIn");
  assert.ok(linkedin >= 0);
  assert.equal(icons[linkedin + 1], "X");
  assert.doesNotMatch(home, /undefined<.*social-tooltip/);
  for (const item of siteContent.elsewhere) {
    const url = item.qr ? "/" + item.qr : item.url;
    assert.ok(work.includes('href="' + url + '"'));
    if (url.startsWith("/#")) {
      assert.ok(home.includes('<summary id="' + url.slice(2) + '"'));
    } else {
      assert.ok(home.includes('class="social-icon" href="' + url + '"'));
    }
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
