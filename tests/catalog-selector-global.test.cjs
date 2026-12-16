"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("Verde ofrece los tres destinos oficiales sin opciones próximas", () => {
  const html = read("index.html");
  const script = read("catalog-selector.js");
  assert.match(html, /data-catalog-current="verde"/);
  assert.match(html, /<button class="catalog-selector-trigger"[^>]*aria-haspopup="menu"/);
  assert.match(html, /brand-copy[\s\S]*catalog-selector-chevron/);
  assert.match(script, /droiddesk-media-catalog\//);
  assert.match(script, /droiddesk-media-rojo\//);
  assert.match(script, /droiddesk-media-azul\//);
  assert.equal(script.includes("url: null"), false);
});

