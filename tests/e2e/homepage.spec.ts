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

test("separates professional experience from selected projects", async ({ page }) => {
  await page.goto("/");

  const experience = page.locator("#experience");
  const projects = page.locator("#projects");

  await expect(experience.getByRole("heading", { name: "Experience" })).toBeVisible();
  await expect(experience).toContainText("Prospecto");
  await expect(experience).toContainText("GIVI UniBS Motorsport");
  await expect(projects.getByRole("heading", { name: "Projects" })).toBeVisible();
  await expect(projects).toContainText("PX4 Flight Log Anomaly Analyzer");
  await expect(projects).toContainText("Sentinel Geopolitical RAG Platform");
  await expect(projects).toContainText("Pneumonia X-ray Classifier");
});

test("keeps evidence inside the corresponding entry", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator('[aria-labelledby="hero-title"]');
  await expect(hero).not.toContainText("19.4 ms");
  await expect(page.locator("#experience")).toContainText("19.4 ms");
  await expect(page.locator("#projects")).toContainText("0.940");
});

test("includes compact about, skills, education, and contact sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#about")).toBeVisible();
  await expect(page.locator("#skills")).toContainText("Robotics & Edge");
  await expect(page.locator("#education")).toContainText("University of Brescia");
  await expect(page.locator("#contact")).toContainText("y.ghallale@studenti.unibs.it");
});
