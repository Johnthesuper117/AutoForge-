import test from "node:test";
import assert from "node:assert/strict";
import { tools } from "../src/lib/tools.mjs";

test("the tool catalog has unique routes and covers every home category", () => {
  const slugs = tools.map(({ slug }) => slug);
  const categories = new Set(tools.map(({ category }) => category));

  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual([...categories].sort(), ["Developer", "Image", "Math", "Text"]);
  assert.equal(tools.length, 5);
});
