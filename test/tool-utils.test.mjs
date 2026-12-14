import test from "node:test";
import assert from "node:assert/strict";
import { convertMeasurement, countText, formatJson } from "../src/lib/tool-utils.mjs";

test("formats valid JSON with two-space indentation", () => {
  assert.equal(formatJson('{"ready":true,"count":2}'), '{\n  "ready": true,\n  "count": 2\n}');
});

test("rejects malformed JSON", () => {
  assert.throws(() => formatJson("{not json}"), SyntaxError);
});

test("counts words, characters, sentences, and paragraphs", () => {
  assert.deepEqual(countText("One two. Three!\n\nFour"), {
    words: 4,
    characters: 21,
    sentences: 2,
    paragraphs: 2,
  });
  assert.deepEqual(countText(" \n "), { words: 0, characters: 3, sentences: 0, paragraphs: 0 });
});

test("converts units and temperatures", () => {
  assert.equal(convertMeasurement("1", "Kilometers", "Meters", "Length"), 1000);
  assert.equal(convertMeasurement("32", "Fahrenheit", "Celsius", "Temperature"), 0);
  assert.throws(() => convertMeasurement("abc", "Meters", "Feet", "Length"), /valid number/);
});
