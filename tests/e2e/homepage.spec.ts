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

test("provides recruiter navigation and contact links", async ({ page }) => {
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await skipLink.focus();
  await expect(skipLink).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Résumé" }).first()).toHaveAttribute(
    "href",
    "/downloads/yahia-ghallale-resume.pdf",
  );
  await expect(page.getByRole("contentinfo")).toContainText("Yahia Ghallale");
});
