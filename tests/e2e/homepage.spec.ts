import { expect, test } from "@playwright/test";

test("introduces Yahia and his engineering focus", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /intelligent systems that work in the real world/i,
    }),
  ).toBeVisible();
  await expect(page.getByText(/Applied AI · Computer Vision · Edge Systems/i)).toBeVisible();
});
