import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("mobile navigation is accessible and closes after selection", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open navigation" });
  await expect(button).toBeVisible();
  await button.click();
  const menuToggle = page.locator(".menu-toggle");
  await expect(menuToggle).toHaveAttribute("aria-expanded", "true");
  await expect(menuToggle).toHaveAccessibleName("Close navigation");
  await page.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  await expect(menuToggle).toHaveAccessibleName("Open navigation");
});

test("Escape closes mobile navigation and restores focus to the toggle", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open navigation" });
  await button.click();
  const menuToggle = page.locator(".menu-toggle");
  const projectsLink = page.getByRole("link", { name: "Projects" });
  await projectsLink.focus();
  await expect(projectsLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  await expect(menuToggle).toHaveAccessibleName("Open navigation");
  await expect(menuToggle).toBeFocused();
});

test("mobile primary links remain visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();

  await page.goto("/");
  await expect(page.getByRole("link", { name: "Projects" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeHidden();

  await context.close();
});

for (const width of [320, 390, 768, 1280, 1440]) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflows).toBe(false);
  });
}

test("case studies have no horizontal overflow at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/projects/flight-log-anomaly/");
  const overflows = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflows).toBe(false);
});
