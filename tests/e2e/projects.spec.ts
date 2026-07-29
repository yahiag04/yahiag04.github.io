import { expect, test } from "@playwright/test";

const cases = [
  {
    path: "/projects/flight-log-anomaly/",
    title: "PX4 Flight Log Anomaly Analyzer",
    evidence: "0.940",
    githubUrl: "https://github.com/yahiag04/flight-log-anomaly-ml",
  },
  {
    path: "/projects/sentinel/",
    title: "Sentinel Geopolitical RAG Platform",
    evidence: "grounded answers",
    githubUrl: "https://github.com/yahiag04/Sentinel",
  },
  {
    path: "/projects/pneumonia-classifier/",
    title: "Pneumonia X-ray Classifier",
    evidence: "94.62%",
    githubUrl: "https://github.com/yahiag04/pneumonia-xray-classifier",
  },
];

for (const project of cases) {
  test(`${project.title} renders as a detailed case study`, async ({ page }) => {
    await page.goto(project.path);
    await expect(page.getByRole("heading", { level: 1, name: project.title })).toBeVisible();
    await expect(page.getByText(project.evidence, { exact: false }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /view.*github/i })).toBeVisible();
  });

  test(`${project.title} links to its GitHub repository`, async ({ page }) => {
    await page.goto(project.path);
    await expect(page.locator(`a[href="${project.githubUrl}"]`)).toHaveCount(1);
  });
}

test("publishes project structured data", async ({ page }) => {
  await page.goto("/projects/flight-log-anomaly/");
  expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain(
    '"@type":"SoftwareSourceCode"',
  );
});

test("keeps pneumonia metric provenance beside the hero results", async ({ page }) => {
  await page.goto("/projects/pneumonia-classifier/");

  const results = page.getByLabel("Pneumonia X-ray Classifier results");

  await expect(results).toContainText("0.941");
  await expect(results).toContainText("94.62%");
  await expect(results).toContainText(
    "Résumé-backed project-level results; architecture and dataset split not specified.",
  );
});
