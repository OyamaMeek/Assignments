import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { launchChrome } from "./helpers/flight-page.mjs";
import { openSitePage } from "./helpers/open-page.mjs";

let browser;
before(async () => { browser = await launchChrome(); });
after(async () => { await browser.close(); });

const openPage = (path, options) => openSitePage(browser, path, options);
const viewBoxWidth = (page) => page.$eval("#atlas-svg", (svg) => Number(svg.getAttribute("viewBox").split(" ")[2]));

test("航线图：事件、行星和距离读数来自同一套数据", async () => {
  const { page, context, problems } = await openPage("flybys.html");
  try {
    await page.waitForSelector("#atlas:not([hidden])");
    assert.ok(await page.isVisible("#route-static img"), "侧视示意图仍然可见");
    assert.equal(await page.$$eval("[data-event]", (els) => els.length), 11);
    assert.equal(await page.$$eval("[data-planet-body]", (els) => els.length), 5);
    assert.equal(await page.$$eval("#atlas-events button", (els) => els.length), 11);

    await page.click('[data-event-button="neptune-v2"]');
    assert.match(await page.textContent("#atlas-info-title"), /海王星/);
    assert.equal(await page.textContent("#atlas-date"), "1989 年 8 月 25 日");
    const v2 = parseFloat(await page.textContent("#atlas-dist-v2"));
    assert.ok(v2 > 29.5 && v2 < 30.6, `海王星飞掠时 2 号距太阳 ${v2} AU`);
    assert.equal(await page.getAttribute('[data-event-button="neptune-v2"]', "aria-pressed"), "true");
    assert.match(await page.getAttribute("#atlas-info-links a:last-child", "href"), /letter\.html\?topic=neptune&probe=v2/);

    await page.click('[data-event-button="heliopause-v1"]');
    const v1 = parseFloat(await page.textContent("#atlas-dist-v1"));
    assert.ok(Math.abs(v1 - 121.6) < 0.3, `越过日球层顶时 1 号距太阳 ${v1} AU`);
    assert.ok(await viewBoxWidth(page) > 2200, "事件超出视野时自动放大视野");
    assert.deepEqual(problems, []);
  } finally {
    await context.close();
  }
});

test("航线图：与飞掠筛选联动，选择在刷新后和跨页链接中保留", async () => {
  const { page, context, problems } = await openPage("flybys.html");
  try {
    await page.waitForSelector("#atlas:not([hidden])");
    await page.click('#planet-filter [data-planet="jupiter"]');
    assert.equal(await page.$$eval("#flyby-list > li", (els) => els.length), 2);
    assert.ok(await page.$eval('[data-planet-body="jupiter"]', (el) => el.classList.contains("is-selected")));
    assert.ok(await page.$eval('[data-event="saturn-v1"]', (el) => el.classList.contains("is-dimmed")));
    assert.match(await page.textContent("#atlas-info-title"), /木星/);

    await page.click('[data-atlas-probe="v1"]');
    assert.equal(await page.getAttribute('#probe-filter [data-probe="v1"]', "aria-pressed"), "true");
    assert.equal(await page.$$eval("#flyby-list > li", (els) => els.length), 1);
    assert.ok(await page.$eval('[data-route="v2"]', (el) => el.classList.contains("is-dimmed")));

    await page.reload();
    await page.waitForSelector("#atlas:not([hidden])");
    assert.equal(await page.getAttribute('#planet-filter [data-planet="jupiter"]', "aria-pressed"), "true");
    assert.equal(await page.getAttribute('#probe-filter [data-probe="v1"]', "aria-pressed"), "true");

    await page.goto(page.url().split("?")[0] + "?planet=saturn&probe=all");
    await page.waitForSelector("#atlas:not([hidden])");
    assert.equal(await page.getAttribute('#planet-filter [data-planet="saturn"]', "aria-pressed"), "true");
    assert.equal(await page.$$eval("#flyby-list > li", (els) => els.length), 2);
    assert.deepEqual(problems, []);
  } finally {
    await context.close();
  }
});

test("航线图：按钮缩放、拖动平移、点击行星仍然有效", async () => {
  const { page, context } = await openPage("flybys.html");
  try {
    await page.waitForSelector("#atlas:not([hidden])");
    const start = await viewBoxWidth(page);
    await page.click('[data-atlas-zoom="in"]');
    assert.ok(await viewBoxWidth(page) < start * 0.8);
    await page.click('[data-atlas-zoom="reset"]');
    assert.equal(await viewBoxWidth(page), start);

    await page.$eval(".atlas__stage", (el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
    const before = await page.$eval("#atlas-svg", (svg) => svg.getAttribute("viewBox"));
    const box = await page.$eval("#atlas-svg", (svg) => { const r = svg.getBoundingClientRect(); return { x: r.x + r.width * 0.7, y: r.y + r.height * 0.3 }; });
    await page.mouse.move(box.x, box.y);
    await page.mouse.down();
    await page.mouse.move(box.x - 120, box.y + 40, { steps: 6 });
    await page.mouse.up();
    assert.notEqual(await page.$eval("#atlas-svg", (svg) => svg.getAttribute("viewBox")), before);

    await page.click('[data-atlas-zoom="reset"]');
    await page.click('[data-planet-body="uranus"] circle', { force: true });
    assert.equal(await page.getAttribute('#planet-filter [data-planet="uranus"]', "aria-pressed"), "true");
    assert.match(await page.textContent("#atlas-date"), /^1986 年 1 月/);
  } finally {
    await context.close();
  }
});

test("航线图：375 像素宽度下文字不小于 12 像素，地图占据大半屏", async () => {
  const { page, context } = await openPage("flybys.html", { viewport: { width: 375, height: 812 } });
  try {
    await page.waitForSelector("#atlas:not([hidden])");
    const sizes = await page.$$eval(".atlas__label", (els) => els.map((el) => el.getBoundingClientRect().height));
    assert.ok(Math.min(...sizes) >= 12, `最小文字高度 ${Math.min(...sizes)}`);
    const stage = await page.$eval(".atlas__stage", (el) => el.getBoundingClientRect().height);
    assert.ok(stage >= 812 * 0.6, `地图高度 ${stage}`);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    assert.equal(width, 375);
  } finally {
    await context.close();
  }
});
