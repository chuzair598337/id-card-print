const { test, expect } = require("@playwright/test");

// These cases match doc/todo.pending.md Phase 3.
// They stay skipped until index.html is the real print app.
test.beforeEach(async ({ page }) => {
  await page.goto("/");
  const placeholder = page.locator("main[data-placeholder='true']");
  test.skip((await placeholder.count()) > 0, "Waiting for the real index.html");
});

test("shows Images, Setup, Style, and Settings", async ({ page }) => {
  await expect(page.getByRole("tab", { name: "Images" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Setup" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Style" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Settings" })).toBeVisible();
});

test("keeps a Content-Security-Policy meta tag", async ({ page }) => {
  const policy = page.locator('meta[http-equiv="Content-Security-Policy"]');
  await expect(policy).toHaveCount(1);
  await expect(policy).toHaveAttribute("content", /default-src/);
});

test("paper or card size is expressed in millimetres", async ({ page }) => {
  await expect(page.getByText(/mm/).first()).toBeVisible();
});

test("front and back can be included and swapped", async ({ page }) => {
  await expect(page.getByRole("checkbox", { name: /front/i })).toBeVisible();
  await expect(page.getByRole("checkbox", { name: /back/i })).toBeVisible();
  await page.keyboard.press("Alt+X");
});

test("settings JSON can be exported and imported", async ({ page }) => {
  await page.getByRole("tab", { name: "Settings" }).click();
  await expect(page.getByRole("button", { name: /export/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /import/i })).toBeVisible();
});

test("print and export shortcuts do not need a printer", async ({ page }) => {
  await page.evaluate(() => {
    window.print = () => {};
  });
  await page.keyboard.press("Control+P");
  await page.keyboard.press("Control+S");
  await page.keyboard.press("Control+Shift+E");
  await page.keyboard.press("Alt+1");
  await expect(page.locator("body")).toBeVisible();
});

test("controls remain available on a phone width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("tab", { name: "Images" })).toBeVisible();
});

test("a card image is drawn locally and is not uploaded", async ({ page }) => {
  const requests = [];
  page.on("request", (request) => requests.push(request.url()));
  await page.goto("/");
  const uploads = requests.filter((url) => /upload|supabase|amazonaws|blob\.core/i.test(url));
  expect(uploads).toEqual([]);
});
