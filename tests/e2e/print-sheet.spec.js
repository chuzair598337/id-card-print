const { test, expect } = require("@playwright/test");
const zlib = require("zlib");

function crc32(buf) {
  let c = ~0;
  for (const byte of buf) {
    c ^= byte;
    for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, crc]);
}

function solidPng(r, g, b) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(1, 0);
  ihdr.writeUInt32BE(1, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  const raw = zlib.deflateSync(Buffer.from([0, r, g, b]));
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", raw),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#view")).toBeVisible();
});

test("shows Images, Card layout, Page layout, Style, and Settings", async ({ page }) => {
  for (const name of ["Images", "Card layout", "Page layout", "Style", "Settings"]) {
    await expect(page.getByRole("tab", { name })).toBeVisible();
  }
});

test("keeps a Content-Security-Policy meta tag", async ({ page }) => {
  const policy = page.locator('meta[http-equiv="Content-Security-Policy"]');
  await expect(policy).toHaveCount(1);
  await expect(policy).toHaveAttribute("content", /default-src/);
  await expect(policy).toHaveAttribute("content", /connect-src 'none'/);
});

test("paper size uses the full row and shows millimetres", async ({ page }) => {
  await page.getByRole("tab", { name: "Page layout" }).click();
  const paper = page.locator("#paper");
  await expect(paper).toContainText(/mm/);
  const paperBox = await paper.boundingBox();
  const asideBox = await page.locator("aside").boundingBox();
  expect(paperBox.width).toBeGreaterThan(asideBox.width * 0.7);
});

test("front and back can be included and swapped", async ({ page }) => {
  const inputs = page.locator("#cards input[type=file]");
  await inputs.nth(0).setInputFiles({ name: "front.png", mimeType: "image/png", buffer: solidPng(220, 30, 30) });
  await inputs.nth(1).setInputFiles({ name: "back.png", mimeType: "image/png", buffer: solidPng(30, 30, 220) });
  await expect(page.getByRole("checkbox", { name: "Include" })).toHaveCount(2);
  const before = await page.locator("#cards canvas.thumb").first().evaluate((canvas) => canvas.toDataURL());
  await page.keyboard.press("Alt+x");
  await expect(page.locator("#confirm")).toBeVisible();
  await page.locator("#confirm-ok").click();
  const after = await page.locator("#cards canvas.thumb").first().evaluate((canvas) => canvas.toDataURL());
  expect(after).not.toBe(before);
});

test("settings JSON can be exported and imported", async ({ page }) => {
  await page.locator("#copies").fill("4");
  await page.locator("#copies").dispatchEvent("input");
  await page.getByRole("tab", { name: "Settings" }).click();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Export settings" }).click(),
  ]);
  const path = await download.path();
  await page.getByRole("button", { name: "Restore defaults" }).click();
  await expect(page.locator("#copies")).toHaveValue("1");
  await page.locator("#impfile").setInputFiles(path);
  await expect(page.locator("#copies")).toHaveValue("4");
});

test("print and export shortcuts do not need a printer", async ({ page }) => {
  await page.evaluate(() => {
    window.print = () => {
      window.__printed = true;
    };
  });
  await page.keyboard.press("Control+p");
  await expect.poll(() => page.evaluate(() => window.__printed)).toBe(true);

  const pdf = page.waitForEvent("download");
  await page.keyboard.press("Control+s");
  expect((await pdf).suggestedFilename()).toMatch(/\.pdf$/);

  const png = page.waitForEvent("download");
  await page.keyboard.press("Control+Shift+E");
  expect((await png).suggestedFilename()).toMatch(/\.png$/);

  await page.keyboard.press("Alt+1");
  await expect(page.getByRole("tab", { name: "Images" })).toHaveAttribute("aria-selected", "true");
});

test("controls remain available on a phone width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("tab", { name: "Images" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Page layout" })).toBeVisible();
  await expect(page.locator("#view")).toBeVisible();
});

test("a card image is drawn locally and is not uploaded", async ({ page }) => {
  const remote = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol === "http:" || url.protocol === "https:") remote.push(url.host);
  });
  await page.locator("#cards input[type=file]").first().setInputFiles({
    name: "card.png",
    mimeType: "image/png",
    buffer: solidPng(20, 140, 80),
  });
  await expect(page.locator("#cards .thumb").first()).toBeVisible();
  const outside = remote.filter((host) => host !== "127.0.0.1:4173" && host !== "cdn.jsdelivr.net");
  expect(outside).toEqual([]);
});

test("no border hides thickness, corners, and border color", async ({ page }) => {
  await page.getByRole("tab", { name: "Card layout" }).click();
  await expect(page.locator("#borderopts")).toBeVisible();
  const none = page.locator(".borders button", { hasText: "No border" });
  await expect(none.locator("svg")).toHaveCount(0);
  await none.click();
  await expect(page.locator("#borderopts")).toBeHidden();
  await expect(none).toHaveAttribute("aria-pressed", "true");
});

test("custom margins stay hidden until Custom is selected", async ({ page }) => {
  await page.getByRole("tab", { name: "Page layout" }).click();
  await expect(page.locator("#margincustom")).toBeHidden();
  await page.locator("#presets").getByRole("button", { name: "Custom" }).click();
  await expect(page.locator("#mt")).toBeVisible();
  await expect(page.locator("#mr")).toBeVisible();
  await page.locator("#presets").getByRole("button", { name: "Minimal" }).click();
  await expect(page.locator("#margincustom")).toBeHidden();
});

test("removing an image asks for confirmation", async ({ page }) => {
  await page.locator("#cards input[type=file]").first().setInputFiles({
    name: "card.png",
    mimeType: "image/png",
    buffer: solidPng(20, 140, 80),
  });
  await page.getByRole("button", { name: "Remove" }).click();
  await expect(page.locator("#confirm")).toBeVisible();
  await page.locator("#confirm").getByRole("button", { name: "Cancel" }).click();
  await expect(page.locator("#cards .thumb").first()).toBeVisible();
  await page.getByRole("button", { name: "Remove" }).click();
  await page.locator("#confirm-ok").click();
  await expect(page.locator("#cards .thumb").first()).toBeHidden();
});
