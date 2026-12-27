import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { siteContent, englishContent } from "../js/data.js";
import { writeSiteContent } from "../workers/admin-repository.js";

test("the editor saves the current profile shape and preserves non-editable exports", async (t) => {
  const source = readFileSync(new URL("../js/data.js", import.meta.url), "utf8");
  const content = structuredClone(siteContent);
  content.projects[0].title = "Example $&";
  let saved;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.match(url, /\/contents\/js\/data.js$/);
    if (options.method !== "PUT") {
      return Response.json({ sha: "base", content: Buffer.from(source).toString("base64") });
    }
    const payload = JSON.parse(options.body);
    assert.equal(payload.sha, "base");
    saved = Buffer.from(payload.content, "base64").toString();
    return Response.json({ commit: { html_url: "https://example.com/" }, content: { sha: "updated" } });
  });
  const result = await writeSiteContent("test", { content });
  assert.equal(result.sha, "updated");
  assert.ok(saved.includes('"title": "Example $&"'));
  const tail = source.slice(source.indexOf("export const email"));
  assert.ok(saved.endsWith(tail));
});

test("incomplete profile data is rejected before writing", async (t) => {
  t.mock.method(globalThis, "fetch", () => assert.fail("unexpected request"));
  for (const key of ["hero", "education", "footer", "style", "experiences", "projects", "elsewhere"]) {
    const content = { ...siteContent };
    delete content[key];
    assert.equal((await writeSiteContent("test", { content })).status, 400);
  }
});

test("project summaries match the reviewed translations", () => {
  for (const [i, project] of siteContent.projects.entries()) {
    const entry = englishContent[`projects.${i}.description`];
    assert.equal(entry.source, project.description);
    assert.ok(entry.translation.trim());
    assert.equal(new URL(project.url).protocol, "https:");
  }
});
