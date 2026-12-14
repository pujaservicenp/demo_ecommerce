import { test } from "node:test";
import assert from "node:assert/strict";

import { parsePortfolio } from "./parse-portfolio.mjs";

test("images take the category of the heading above them", () => {
  const html = `
    <h2>3D <strong>Sign</strong> Boards</h2>
    <p><img src="https://cdn.test/a.jpg" alt="Cafe &amp; Bakery"></p>
    <h2>LED</h2>
    <img alt='' src='/storage/b.jpg'/>`;

  assert.deepEqual(parsePortfolio(html, "https://api.test/"), [
    { src: "https://cdn.test/a.jpg", category: "3D Sign Boards", title: "Cafe & Bakery" },
    { src: "https://api.test/storage/b.jpg", category: "LED", title: "" },
  ]);
});

test("unsafe, repeated and missing images are skipped", () => {
  const html = `<img src="javascript:alert(1)"><img src="data:image/png;base64,AA"><img>
    <img src="https://cdn.test/a.jpg"><img src="https://cdn.test/a.jpg">`;

  assert.equal(parsePortfolio(html).length, 1);
  assert.deepEqual(parsePortfolio(undefined), []);
});

test("keeps demo images as local paths", () => {
  const items = parsePortfolio('<h2>LED</h2><img src="/demo/led-1.svg" alt="Sign">', "https://cdn.test/");

  assert.deepEqual(items, [{ src: "/demo/led-1.svg", category: "LED", title: "Sign" }]);
});
