const { test, expect } = require("@playwright/test");

test("print sheet loads in the browser", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle("ID Card Print Sheet");
  await expect(page.locator("#view")).toBeVisible();
  await expect(page.getByRole("tab", { name: "Images" })).toBeVisible();
  await expect(page.locator("main[data-placeholder='true']")).toHaveCount(0);
  expect(errors).toEqual([]);
});
