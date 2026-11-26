import { expect, test } from "@playwright/test";

const expectedLinks = [
  "mailto:y.ghallale@studenti.unibs.it",
  "https://linkedin.com/in/yahiaghallale",
  "https://github.com/yahiag04",
  "/downloads/yahia-ghallale-resume.pdf",
];

function relativeLuminance(color: string) {
  const channels = color.match(/\d+(?:\.\d+)?/g)?.slice(0, 3).map(Number);
  if (!channels || channels.length !== 3) {
    throw new Error(`Unsupported color: ${color}`);
  }

  const [red, green, blue] = channels.map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first: string, second: string) {
  const lighter = Math.max(relativeLuminance(first), relativeLuminance(second));
  const darker = Math.min(relativeLuminance(first), relativeLuminance(second));
  return (lighter + 0.05) / (darker + 0.05);
}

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

test("links to every recruiter-critical destination", async ({ page }) => {
  await page.goto("/");

  for (const href of expectedLinks) {
    expect(await page.locator(`a[href="${href}"]`).count()).toBeGreaterThan(0);
  }
});

test("publishes résumé and social metadata", async ({ page, request }) => {
  await page.goto("/");
  expect((await request.get("/downloads/yahia-ghallale-resume.pdf")).ok()).toBe(true);
  expect((await request.get("/robots.txt")).ok()).toBe(true);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://yahiag04.github.io/og/yahia-ghallale-portfolio.png",
  );
  expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain(
    '"@type":"Person"',
  );
});

test("provides a useful not-found page", async ({ page }) => {
  const response = await page.goto("/missing-project");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: /page not found/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /back to selected work/i })).toBeVisible();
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

test("keeps contact hover text high contrast", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  const email = contact.getByRole("link", { name: "y.ghallale@studenti.unibs.it" });
  const backgroundColor = await contact.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  await email.hover();
  const hoverColor = await email.evaluate((element) => getComputedStyle(element).color);

  expect(contrastRatio(hoverColor, backgroundColor)).toBeGreaterThanOrEqual(4.5);
});

test("uses a high-contrast keyboard focus indicator on the contact link", async ({ page }) => {
  await page.goto("/");
  const contact = page.locator("#contact");
  const email = contact.getByRole("link", { name: "y.ghallale@studenti.unibs.it" });
  const backgroundColor = await contact.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );

  await page.keyboard.press("Tab");
  await email.focus();
  const focusStyle = await email.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      isFocusVisible: element.matches(":focus-visible"),
      outlineColor: style.outlineColor,
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
    };
  });

  expect(focusStyle.isFocusVisible).toBe(true);
  expect(focusStyle.outlineStyle).not.toBe("none");
  expect(Number.parseFloat(focusStyle.outlineWidth)).toBeGreaterThanOrEqual(3);
  expect(contrastRatio(focusStyle.outlineColor, backgroundColor)).toBeGreaterThanOrEqual(3);
});
