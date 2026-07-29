import { expect, test } from "@playwright/test";

const cases = [
  {
    path: "/projects/flight-log-anomaly/",
    title: "PX4 Flight Log Anomaly Analyzer",
    evidence: "0.940",
  },
  {
    path: "/projects/sentinel/",
    title: "Sentinel Geopolitical RAG Platform",
    evidence: "grounded answers",
  },
  {
    path: "/projects/pneumonia-classifier/",
    title: "Pneumonia X-ray Classifier",
    evidence: "94.62%",
  },
];

for (const project of cases) {
  test(`${project.title} renders as a detailed case study`, async ({ page }) => {
    await page.goto(project.path);
    await expect(page.getByRole("heading", { level: 1, name: project.title })).toBeVisible();
    await expect(page.getByText(project.evidence, { exact: false }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /view.*github/i })).toBeVisible();
  });
}
