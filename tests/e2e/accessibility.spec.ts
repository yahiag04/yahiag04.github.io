import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/projects/flight-log-anomaly/",
  "/projects/sentinel/",
  "/projects/pneumonia-classifier/",
];

for (const path of pages) {
  test(`${path} has no automated WCAG A or AA violations`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}
