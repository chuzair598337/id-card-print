const { test, expect } = require("@playwright/test");

test("temporary page explains that card images stay in the browser", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("ID Card Print Sheet");
  await expect(page.locator("main[data-placeholder='true']")).toBeVisible();
  await expect(page.getByRole("heading", { name: "ID Card Print Sheet" })).toBeVisible();
  await expect(page.getByText("never uploaded")).toBeVisible();
});
