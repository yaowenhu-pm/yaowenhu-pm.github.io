import test from "node:test";
import assert from "node:assert/strict";
import { applyLanguage, text } from "../js/i18n.js";
import { pages } from "../js/pages.js";
import { englishContent } from "../js/data.js";

test("profile translations follow their source text when cards move, and edited text stays intact", () => {
  const saved = Object.getOwnPropertyDescriptor(globalThis, "document");
  const description = { content: pages.experience.description, dataset: {} };
  try {
    globalThis.document = {
      title: pages.experience.title, documentElement: { dataset: {} },
      body: { dataset: { page: "experience" } },
      querySelectorAll() { return []; },
      querySelector(selector) { return selector === 'meta[name="description"]' ? description : null; }
    };
    applyLanguage("en");
    assert.equal(document.title, englishContent["pages.experience.title"]);
    assert.equal(description.content, englishContent["pages.experience.description"]);
    assert.equal(text("experiences.0.company", "龙猫数据 · 大客户部"), "Longmao Data · Key Accounts");
    assert.equal(text("hero.summary", "新的个人介绍"), "新的个人介绍");
    applyLanguage("zh");
    assert.equal(document.title, pages.experience.title);
    assert.equal(description.content, pages.experience.description);
    assert.equal(text("experiences.0.company", "龙猫数据 · 大客户部"), "龙猫数据 · 大客户部");
  } finally {
    if (saved) Object.defineProperty(globalThis, "document", saved);
    else delete globalThis.document;
  }
});
