import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");
const script = await readFile(new URL("../script.js", import.meta.url), "utf8");

test("homepage uses the requested automation description", () => {
  assert.match(html, />玻璃深加工自动化整体解决方案<\/p>/);
  assert.doesNotMatch(html, />玻璃加工自动化整体解决方案<\/p>/);
});

test("hardware section uses the requested description", () => {
  assert.match(html, /<p class="eyebrow">Hardware<\/p>\s*<h2>硬件<\/h2>/);
  assert.doesNotMatch(html, />Selected Work<\/p>/);
  assert.match(html, /结构坚固、运行稳定、控制精准，为自动化生产提供可靠硬件保障。/);
  assert.doesNotMatch(html, /用少量元素建立清晰印象，让作品本身成为页面的主角。/);
});

test("software section uses the requested description", () => {
  assert.match(html, /<p class="eyebrow">Software<\/p>\s*<h2>软件<\/h2>/);
  assert.doesNotMatch(html, />Skills<\/p>/);
  assert.match(html, /<h2>软件<\/h2>\s*<p class="section-text">智能控制、实时优化、数据驱动，助力生产线实现高效、稳定、智能化运行。<\/p>/);
});

for (const gallery of ["sorting", "storage", "logistics"]) {
  test(`${gallery} gallery has four thumbnails and one large image`, () => {
    const start = html.indexOf(`data-gallery="${gallery}"`);
    const end = html.indexOf("</article>", start);
    const card = html.slice(start, end);

    assert.notEqual(start, -1);
    assert.equal((card.match(/data-gallery-thumb/g) ?? []).length, 4);
    assert.match(card, /data-gallery-main/);
    assert.equal((card.match(/data-title=/g) ?? []).length, 4);
    assert.equal((card.match(/data-description=/g) ?? []).length, 4);
    assert.match(card, /data-gallery-heading/);
    assert.match(card, /data-gallery-description/);
  });
}

test("gallery clicks update the title and description", () => {
  assert.match(script, /heading\.textContent\s*=\s*thumb\.dataset\.title/);
  assert.match(script, /description\.textContent\s*=\s*thumb\.dataset\.description/);
});

test("robotics image uses the requested position and scale", () => {
  assert.match(css, /\.robotics-image[^}]*transform:\s*translate\(-30px, -49px\) scale\(1\.33\)/s);
});

test("gallery images use the requested scale", () => {
  const thumbRule = css.match(/\.gallery-thumb img\s*\{([^}]*)\}/s)?.[1] ?? "";

  assert.doesNotMatch(thumbRule, /transform:\s*scale/);
  assert.match(css, /\.gallery-main-frame img\s*\{[^}]*transform:\s*scale\(1\.3\)/s);
  assert.match(css, /sorting-hollow-line\.png[^}]*transform:\s*translate\(25px, 5px\) scale\(1\.43\)/s);
  assert.match(css, /sorting-mobile-fork\.png[^}]*transform:\s*translateY\(-10px\) scale\(1\.04\)/s);
  assert.match(css, /sorting-single-fork\.png[^}]*transform:\s*translateY\(-10px\) scale\(1\)/s);
  assert.match(css, /logistics-equipment\.png[^}]*transform:\s*translateY\(-13px\) scale\(0\.91\)/s);
});

test("vertical sorting large image uses the requested position and scale", () => {
  assert.match(css, /sorting-equipment\.png[^}]*transform:\s*translate\(-10px, -10px\) scale\(1\.3\)/s);
});

test("storage drawer large image uses the requested position and scale", () => {
  assert.match(css, /storage-drawer\.png[^}]*transform:\s*translateY\(25px\) scale\(1\.69\)/s);
});

test("storage accordion large image uses the requested scale", () => {
  assert.match(css, /storage-accordion\.png[^}]*transform:\s*translate\(-15px, 6px\) scale\(1\.17\)/s);
});

test("rotating rack large image uses the requested scale", () => {
  assert.match(css, /logistics-rotating-rack\.png[^}]*transform:\s*scale\(0\.99\)/s);
});

test("homepage logo completes the requested pulse", () => {
  assert.match(css, /\.avatar\s*\{[^}]*animation:\s*logoPulse 3\.5s ease-in-out infinite/s);
  assert.match(css, /@keyframes logoPulse\s*\{[\s\S]*?71\.4286%\s*\{[^}]*transform:\s*scale\(1\.15\)/);
});

test("storage gantry large image uses the requested position and scale", () => {
  assert.match(css, /storage-gantry\.png[^}]*transform:\s*translateY\(-45px\) scale\(1\.6\)/s);
});

test("logistics truss large image uses the requested scale", () => {
  assert.match(css, /logistics-truss-unloader\.png[^}]*transform:\s*translateY\(-5px\) scale\(1\.17\)/s);
});
