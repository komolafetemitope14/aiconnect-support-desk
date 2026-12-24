import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { searchArticles } from "../src/lib/searchArticles";

describe("Support article search", () => {
  it("finds the Node.js requirements article", () => {
    const results = searchArticles("Node version");

    assert.equal(results[0]?.id, "KB-001");
  });

  it("finds the missing SDK build files article", () => {
    const results = searchArticles("missing dist files");

    assert.equal(results[0]?.id, "KB-002");
  });

  it("finds the npm workspace commands article", () => {
    const results = searchArticles("npm workspace commands");

    assert.equal(results[0]?.id, "KB-003");
  });

  it("finds the Vite port conflict article", () => {
    const results = searchArticles("Vite port already in use");

    assert.equal(results[0]?.id, "KB-004");
  });

  it("finds the Playwright browser article", () => {
    const results = searchArticles("Chromium browser not launching");

    assert.equal(results[0]?.id, "KB-005");
  });

  it("finds the support reporting article", () => {
    const results = searchArticles("report an integration error");

    assert.equal(results[0]?.id, "KB-006");
  });

  it("returns no results for an empty search", () => {
    const results = searchArticles("");

    assert.deepEqual(results, []);
  });

  it("returns no results for an unrelated search", () => {
    const results = searchArticles("football weather cooking");

    assert.deepEqual(results, []);
  });

  it("never returns more than five articles", () => {
    const results = searchArticles(
      "Node npm Vite browser support installation error"
    );

    assert.ok(results.length <= 5);
  });
});
