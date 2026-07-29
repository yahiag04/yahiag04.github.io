# Yahia Ghallale Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a minimal, modern, recruiter-focused portfolio for Yahia Ghallale with separate experience and project sections plus three detailed project case studies.

**Architecture:** Astro generates a static, content-driven site. Profile information lives in typed TypeScript data, project case studies live in a schema-validated content collection, and focused Astro components render the homepage and case-study routes. Playwright, axe, Astro type checks, and production builds provide automated verification.

**Tech Stack:** Astro 7, TypeScript, MDX, plain CSS, Vitest, Playwright, axe-core, Sharp, npm

## Global Constraints

- Primary audience: technical recruiters and hiring managers for Applied AI, Machine Learning, Computer Vision, Robotics, and Edge AI roles.
- Visual direction: warm off-white Technical Editorial design with charcoal text and restrained forest-green accents.
- The homepage hero contains no performance metrics.
- Professional experience and independent or academic projects remain separate.
- The site contains compact About, Skills, and Education content.
- No portrait, dark-mode toggle, skill bars, contribution graph, custom cursor, WebGL, or heavy animation.
- Metrics appear only within the experience or project that produced them.
- Static output only; no runtime database, CMS, API, contact-form backend, or analytics dashboard.
- Support keyboard navigation, visible focus, WCAG AA contrast, reduced motion, and responsive layouts.
- Preserve the existing `yahiaghallale.com` site until the replacement deployment is verified.
- Use Node.js 22.12.0 or newer.

## Planned File Structure

```text
portfolio/
├── .gitignore
├── astro.config.mjs
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
├── vitest.config.ts
├── public/
│   ├── downloads/yahia-ghallale-resume.pdf
│   ├── favicon.svg
│   ├── og/yahia-ghallale-portfolio.png
│   └── robots.txt
├── scripts/
│   └── generate-og-image.mjs
├── src/
│   ├── components/
│   │   ├── ExperienceItem.astro
│   │   ├── ProjectCard.astro
│   │   ├── ResultMetric.astro
│   │   ├── SectionHeading.astro
│   │   ├── SiteFooter.astro
│   │   ├── SiteHeader.astro
│   │   └── TechTag.astro
│   ├── content/
│   │   └── projects/
│   │       ├── flight-log-anomaly.mdx
│   │       ├── pneumonia-classifier.mdx
│   │       └── sentinel.mdx
│   ├── content.config.ts
│   ├── data/
│   │   └── profile.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ProjectLayout.astro
│   ├── pages/
│   │   ├── 404.astro
│   │   ├── index.astro
│   │   └── projects/[...id].astro
│   └── styles/
│       └── global.css
└── tests/
    ├── content/profile.test.ts
    └── e2e/
        ├── accessibility.spec.ts
        ├── homepage.spec.ts
        ├── projects.spec.ts
        └── responsive.spec.ts
```

---

### Task 1: Astro Foundation and Test Harness

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `playwright.config.ts`
- Create: `src/pages/index.astro`
- Create: `src/styles/global.css`
- Create: `tests/e2e/homepage.spec.ts`

**Interfaces:**
- Produces: npm scripts `dev`, `build`, `preview`, `check`, `test:unit`, `test:e2e`, and `test`.
- Produces: a static Astro root route at `/`.
- Produces: Playwright base URL `http://127.0.0.1:4321`.

- [ ] **Step 1: Create the package manifest and framework configuration**

Use this package manifest:

```json
{
  "name": "yahia-ghallale-portfolio",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview --host 127.0.0.1 --port 4321",
    "check": "astro check",
    "test:unit": "vitest run",
    "test:e2e": "playwright test",
    "test": "npm run test:unit && npm run build && npm run test:e2e",
    "generate:og": "node scripts/generate-og-image.mjs"
  },
  "dependencies": {
    "@astrojs/mdx": "^7.0.5",
    "@astrojs/sitemap": "^3.7.3",
    "astro": "^7.1.5"
  },
  "devDependencies": {
    "@astrojs/check": "^0.9.10",
    "@axe-core/playwright": "^4.12.1",
    "@playwright/test": "^1.62.0",
    "sharp": "^0.35.3",
    "typescript": "^6.0.3",
    "vitest": "^4.1.10"
  }
}
```

Configure Astro for `https://yahiaghallale.com`, static output, MDX, and sitemap:

```js
// astro.config.mjs
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://yahiaghallale.com",
  output: "static",
  integrations: [mdx(), sitemap()],
});
```

Use Astro strict TypeScript:

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

Ignore generated files:

```gitignore
node_modules/
dist/
.astro/
playwright-report/
test-results/
.DS_Store
.worktrees/
.superpowers/
```

- [ ] **Step 2: Install dependencies and browser runtime**

Run:

```bash
npm install
npx playwright install chromium
```

Expected: `package-lock.json` exists and Chromium installation succeeds.

- [ ] **Step 3: Write the first failing browser test**

```ts
// tests/e2e/homepage.spec.ts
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
```

Configure Playwright:

```ts
// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  use: {
    baseURL: "http://127.0.0.1:4321",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4321",
    // Astro 7 auto-backgrounds dev servers in agent environments; keep
    // Playwright's server process in the foreground.
    env: { ...process.env, ASTRO_DEV_BACKGROUND: "1" },
    // The root route is intentionally absent during the RED phase, so wait
    // for Astro's Vite client instead of requiring `/` to return 2xx.
    url: "http://127.0.0.1:4321/@vite/client",
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
```

- [ ] **Step 4: Run the browser test and verify the missing page content fails**

Run:

```bash
npm run test:e2e -- tests/e2e/homepage.spec.ts
```

Expected: FAIL because the heading does not exist.

- [ ] **Step 5: Add the minimal Astro page and baseline styles**

```astro
---
// src/pages/index.astro
import "../styles/global.css";
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Yahia Ghallale — Applied AI Engineer</title>
  </head>
  <body>
    <main>
      <p>Applied AI · Computer Vision · Edge Systems</p>
      <h1>I build intelligent systems that work in the real world.</h1>
    </main>
  </body>
</html>
```

```css
/* src/styles/global.css */
:root {
  color-scheme: light;
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
  color: #17211b;
  background: #f4f1e8;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}
```

- [ ] **Step 6: Verify foundation**

Run:

```bash
npm run check
npm run test:e2e -- tests/e2e/homepage.spec.ts
```

Expected: both commands pass.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json .gitignore playwright.config.ts src tests
git commit -m "build: establish Astro portfolio foundation"
```

---

### Task 2: Typed Profile and Homepage Content Data

**Files:**
- Create: `src/data/profile.ts`
- Create: `tests/content/profile.test.ts`

**Interfaces:**
- Produces: `site`, `hero`, `experience`, `projects`, `skills`, `education`, and `socialLinks`.
- Produces: `Experience`, `ProjectSummary`, and `Metric` TypeScript types.
- Consumers: homepage components, global metadata, header, footer, and project routes.

- [ ] **Step 1: Write failing data-contract tests**

```ts
// tests/content/profile.test.ts
import { describe, expect, it } from "vitest";
import {
  education,
  experience,
  hero,
  projects,
  skills,
  socialLinks,
} from "../../src/data/profile";

describe("profile content", () => {
  it("keeps hero positioning free of decorative metrics", () => {
    expect(hero).not.toHaveProperty("metrics");
    expect(hero.title).toMatch(/real world/i);
  });

  it("separates two professional roles from three selected projects", () => {
    expect(experience.map((role) => role.organization)).toEqual([
      "Prospecto",
      "GIVI UniBS Motorsport",
    ]);
    expect(projects.map((project) => project.id)).toEqual([
      "flight-log-anomaly",
      "sentinel",
      "pneumonia-classifier",
    ]);
  });

  it("associates numerical evidence with its source entry", () => {
    expect(experience[0].metrics).toHaveLength(4);
    expect(projects[0].metrics).toHaveLength(2);
    expect(projects[1].metrics).toHaveLength(0);
    expect(projects[2].metrics).toHaveLength(2);
  });

  it("provides contact, education, and grouped skill content", () => {
    expect(socialLinks.map((link) => link.label)).toEqual(["Email", "LinkedIn", "GitHub"]);
    expect(education).toHaveLength(2);
    expect(Object.keys(skills)).toEqual([
      "Languages",
      "AI / ML",
      "Robotics & Edge",
      "Backend & Infrastructure",
    ]);
  });
});
```

- [ ] **Step 2: Run the unit test and verify it fails**

Run:

```bash
npm run test:unit -- tests/content/profile.test.ts
```

Expected: FAIL because `src/data/profile.ts` does not exist.

- [ ] **Step 3: Implement the typed content model**

Create the following exported types:

```ts
export type Metric = {
  value: string;
  label: string;
};

export type Experience = {
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  metrics: Metric[];
};

export type ProjectSummary = {
  id: "flight-log-anomaly" | "sentinel" | "pneumonia-classifier";
  title: string;
  summary: string;
  technologies: string[];
  metrics: Metric[];
  githubUrl: string;
};
```

Add these exact high-level data values:

```ts
export const site = {
  name: "Yahia Ghallale",
  title: "Yahia Ghallale — Applied AI & Computer Vision Engineer",
  description:
    "Applied AI and software engineer building real-time computer vision, edge inference, robotics, and autonomous-system tools.",
  url: "https://yahiaghallale.com",
  email: "y.ghallale@studenti.unibs.it",
  resumePath: "/downloads/yahia-ghallale-resume.pdf",
} as const;

export const hero = {
  eyebrow: "Applied AI · Computer Vision · Edge Systems",
  title: "I build intelligent systems that work in the real world.",
  introduction:
    "I'm Yahia Ghallale, an engineer focused on real-time perception, edge inference, and machine learning for autonomous and physical systems.",
} as const;

export const socialLinks = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "LinkedIn", href: "https://linkedin.com/in/yahiaghallale" },
  { label: "GitHub", href: "https://github.com/yahiag04" },
] as const;
```

Add the two professional roles:

```ts
export const experience: Experience[] = [
  {
    title: "Computer Vision Engineering Intern",
    organization: "Prospecto",
    location: "Brescia, Italy",
    period: "Jan 2026 — Apr 2026",
    summary:
      "Built and deployed real-time agricultural computer-vision systems for on-device perception and field-video analysis.",
    highlights: [
      "Deployed a containerized ROS 2 crop-classification node on NVIDIA Jetson Nano using MobileNetV3-Small and ONNX Runtime.",
      "Built an RF-DETR and BoT-SORT batch-processing tool that auto-annotated field footage and exported labeled video and CSV reports.",
      "Fine-tuned RF-DETR for agricultural trunk detection on a hand-built custom dataset.",
    ],
    technologies: [
      "Python",
      "ROS 2",
      "NVIDIA Jetson",
      "ONNX Runtime",
      "RF-DETR",
      "BoT-SORT",
    ],
    metrics: [
      { value: "19.4 ms", label: "inference per frame" },
      { value: "95.9%", label: "macro-F1" },
      { value: "0.49", label: "mAP@0.50:0.95" },
      { value: "0.52", label: "AR@100" },
    ],
  },
  {
    title: "Electronics Division Member",
    organization: "GIVI UniBS Motorsport",
    location: "Brescia, Italy",
    period: "Mar 2024 — Mar 2025",
    summary:
      "Developed embedded telemetry and backend systems for motorcycle test sessions.",
    highlights: [
      "Developed ESP32 firmware for real-time acquisition and Wi-Fi transmission of infrared and accelerometer telemetry.",
      "Built a Node.js backend for telemetry ingestion, storage, REST access, and post-session analysis.",
      "Prototyped STM32 acquisition systems to compare sampling stability and power efficiency.",
    ],
    technologies: ["C++", "ESP32", "STM32", "Sensors", "Node.js", "REST API"],
    metrics: [],
  },
];
```

Add the three selected projects:

```ts
export const projects: ProjectSummary[] = [
  {
    id: "flight-log-anomaly",
    title: "PX4 Flight Log Anomaly Analyzer",
    summary:
      "An interpretable anomaly-detection system that combines unsupervised ML scoring, rule-based findings, contribution analysis, and interactive PX4 telemetry exploration.",
    technologies: ["Python", "Scikit-learn", "PyTorch", "Streamlit", "PX4"],
    metrics: [
      { value: "0.940", label: "held-out AUC" },
      { value: "55", label: "features per timestep" },
    ],
    githubUrl: "https://github.com/yahiag04/flight-log-anomaly-ml",
  },
  {
    id: "sentinel",
    title: "Sentinel Geopolitical RAG Platform",
    summary:
      "A full-stack intelligence system for live article ingestion, semantic retrieval, source ranking, and grounded answers with citations.",
    technologies: [
      "FastAPI",
      "React",
      "ChromaDB",
      "SentenceTransformers",
      "Redis",
      "PostgreSQL",
      "Docker",
    ],
    metrics: [],
    githubUrl: "https://github.com/yahiag04/Sentinel",
  },
  {
    id: "pneumonia-classifier",
    title: "Pneumonia X-ray Classifier",
    summary:
      "A reproducible computer-vision study comparing a custom CNN with established architectures across internal and external chest X-ray datasets.",
    technologies: ["Python", "PyTorch", "Computer Vision", "FastAPI"],
    metrics: [
      { value: "0.941", label: "ROC-AUC" },
      { value: "94.62%", label: "recall" },
    ],
    githubUrl: "https://github.com/yahiag04/pneumonia-xray-classifier",
  },
];
```

Add grouped skills:

```ts
export const skills = {
  Languages: ["Python", "C++", "C", "JavaScript", "TypeScript", "SQL"],
  "AI / ML": [
    "PyTorch",
    "ONNX Runtime",
    "OpenCV",
    "Scikit-learn",
    "ChromaDB",
    "SentenceTransformers",
  ],
  "Robotics & Edge": ["ROS 2", "NVIDIA Jetson", "ESP32", "STM32"],
  "Backend & Infrastructure": [
    "FastAPI",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Supabase",
  ],
} as const;
```

Add education:

```ts
export const education = [
  {
    institution: "University of Brescia",
    program: "BSc in Computer Engineering",
    period: "Sep 2023 — Oct 2026",
    detail:
      "Coursework includes Machine Learning, Deep Learning, Statistics, Electronics, Software Engineering, and Data Structures and Algorithms.",
  },
  {
    institution: "Universidade da Beira Interior",
    program: "Erasmus+ Blended Intensive Programme",
    period: "Jul 2025",
    detail:
      "From Smart Sensors to Industrial Applications: sensor networks, Industrial IoT, FPGA, PLC, industrial standards, and real-time monitoring.",
  },
] as const;
```

- [ ] **Step 4: Verify typed content**

Run:

```bash
npm run test:unit -- tests/content/profile.test.ts
npm run check
```

Expected: both commands pass.

- [ ] **Step 5: Commit**

```bash
git add src/data/profile.ts tests/content/profile.test.ts
git commit -m "feat: add typed portfolio content"
```

---

### Task 3: Global Layout, Metadata, Header, and Footer

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/SiteHeader.astro`
- Create: `src/components/SiteFooter.astro`
- Modify: `src/styles/global.css`
- Modify: `src/pages/index.astro`
- Modify: `tests/e2e/homepage.spec.ts`

**Interfaces:**
- `BaseLayout` props: `{ title?: string; description?: string; image?: string }`.
- `SiteHeader` consumes `site.resumePath`.
- `SiteFooter` consumes `site` and `socialLinks`.
- Produces: skip link, global navigation, canonical metadata, footer contacts, and main-content slot.

- [ ] **Step 1: Add failing shell and navigation assertions**

Add:

```ts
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
```

- [ ] **Step 2: Run the focused browser test**

Run:

```bash
npm run test:e2e -- tests/e2e/homepage.spec.ts
```

Expected: FAIL because the shared shell is missing.

- [ ] **Step 3: Implement the base layout**

`BaseLayout.astro` must:

- Import `global.css`.
- Render `<html lang="en">`.
- Add canonical URL from `Astro.url.pathname` and `site.url`.
- Add title, description, favicon, Open Graph, and Twitter card tags.
- Render `<SiteHeader />`, `<main id="main-content"><slot /></main>`, and `<SiteFooter />`.
- Include `<a class="skip-link" href="#main-content">Skip to content</a>`.

Use default metadata:

```ts
const {
  title = site.title,
  description = site.description,
  image = "/og/yahia-ghallale-portfolio.png",
} = Astro.props;
const canonical = new URL(Astro.url.pathname, site.url);
const socialImage = new URL(image, site.url);
```

`SiteHeader.astro` must render:

```html
<nav aria-label="Primary">
  <a class="brand" href="/" aria-label="Yahia Ghallale — home">YG</a>
  <div class="nav-links">
    <a href="/#experience">Experience</a>
    <a href="/#projects">Projects</a>
    <a href="/#about">About</a>
    <a href="/#contact">Contact</a>
    <a href="/downloads/yahia-ghallale-resume.pdf" download>Résumé</a>
  </div>
</nav>
```

`SiteFooter.astro` must display the email, LinkedIn, GitHub, résumé, and the current year.

- [ ] **Step 4: Replace the temporary page shell**

Use:

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import { hero } from "../data/profile";
---

<BaseLayout>
  <section aria-labelledby="hero-title">
    <p>{hero.eyebrow}</p>
    <h1 id="hero-title">{hero.title}</h1>
    <p>{hero.introduction}</p>
  </section>
</BaseLayout>
```

- [ ] **Step 5: Add Technical Editorial design tokens**

Define tokens:

```css
:root {
  --paper: #f4f1e8;
  --paper-raised: #fbf9f3;
  --ink: #17211b;
  --muted: #5d665f;
  --accent: #145c47;
  --accent-strong: #0e4837;
  --rule: rgba(23, 33, 27, 0.18);
  --display: Georgia, "Times New Roman", serif;
  --body: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --content-width: 1180px;
}
```

Add focus styles, a visually hidden off-canvas skip link that becomes visible on focus, global link styles, responsive container utilities, and `prefers-reduced-motion` rules.

- [ ] **Step 6: Verify the shared shell**

Run:

```bash
npm run check
npm run test:e2e -- tests/e2e/homepage.spec.ts
```

Expected: both commands pass.

- [ ] **Step 7: Commit**

```bash
git add src/layouts src/components/SiteHeader.astro src/components/SiteFooter.astro src/pages/index.astro src/styles/global.css tests/e2e/homepage.spec.ts
git commit -m "feat: add accessible portfolio shell"
```

---

### Task 4: Recruiter-Focused Homepage

**Files:**
- Create: `vitest.config.ts`
- Create: `src/components/ExperienceItem.astro`
- Create: `src/components/ProjectCard.astro`
- Create: `src/components/ResultMetric.astro`
- Create: `src/components/SectionHeading.astro`
- Create: `src/components/TechTag.astro`
- Modify: `src/pages/index.astro`
- Modify: `src/styles/global.css`
- Modify: `tests/e2e/homepage.spec.ts`

**Interfaces:**
- `ExperienceItem` prop: `{ role: Experience }`.
- `ProjectCard` prop: `{ project: ProjectSummary }`.
- `ResultMetric` prop: `{ metric: Metric }`.
- `TechTag` prop: `{ label: string }`.
- `SectionHeading` props: `{ eyebrow: string; title: string; description?: string }`.

- [ ] **Step 1: Write failing homepage-structure assertions**

Create a Vitest boundary so unit runs do not collect Playwright specifications:

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/content/**/*.test.ts"],
  },
});
```

Add:

```ts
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
```

- [ ] **Step 2: Run tests and verify the missing sections fail**

Run:

```bash
npm run test:e2e -- tests/e2e/homepage.spec.ts
```

Expected: FAIL on missing `#experience`, `#projects`, `#about`, `#skills`, `#education`, and `#contact`.

- [ ] **Step 3: Implement focused presentational components**

`ResultMetric.astro` renders:

```astro
---
import type { Metric } from "../data/profile";
const { metric } = Astro.props as { metric: Metric };
---
<div class="result-metric">
  <strong>{metric.value}</strong>
  <span>{metric.label}</span>
</div>
```

`TechTag.astro` renders a list-friendly `<span class="tech-tag">{label}</span>`.

`ExperienceItem.astro` renders the period, title, organization, location, summary, highlights, technology tags, and only the metrics belonging to that role. Render the metric container only when `role.metrics.length > 0`.

`ProjectCard.astro` renders the title, summary, technology tags, only that project's metrics, a case-study link at `/projects/${project.id}/`, and its GitHub link. Render no metric container when `project.metrics.length === 0`.

- [ ] **Step 4: Implement homepage sections in approved order**

Update `index.astro` to render:

1. Hero with `Explore my work` linking to `#projects` and résumé download.
2. `<section id="experience">` using `experience.map(...)`.
3. `<section id="projects">` using `projects.map(...)`.
4. `<section id="about">` with this copy:

```text
I work where machine learning meets real systems: cameras, sensors, autonomous platforms, and the software that makes their data useful. I care about measurable performance, clear evaluation, and engineering that survives outside a notebook.
```

5. `<section id="skills">` grouped from the `skills` object.
6. `<section id="education">` containing both education entries.
7. `<section id="contact">` with:

```text
Have a role or project where applied AI needs to work beyond the demo? Let's talk.
```

Use a single `<h1>` and descriptive `<h2>` headings for all sections.

- [ ] **Step 5: Style the homepage**

Implement:

- Hero minimum height of approximately 70 viewport height on desktop.
- Editorial display heading with a responsive `clamp()` size.
- Experience as a vertical list with dates, content, and results in distinct columns on wide screens.
- Projects as three equal cards on wide screens and a single column below 820px.
- Results visually attached to their entry through borders and spacing.
- Subtle grid texture using CSS gradients at low opacity.
- No content hidden behind hover.

- [ ] **Step 6: Verify homepage**

Run:

```bash
npm run check
npm run test:unit
npm run test:e2e -- tests/e2e/homepage.spec.ts
```

Expected: all commands pass.

- [ ] **Step 7: Commit**

```bash
git add src/components src/pages/index.astro src/styles/global.css tests/e2e/homepage.spec.ts
git commit -m "feat: build recruiter-focused homepage"
```

---

### Task 5: Schema-Validated Project Case Studies

**Files:**
- Create: `src/content.config.ts`
- Create: `src/content/projects/flight-log-anomaly.mdx`
- Create: `src/content/projects/sentinel.mdx`
- Create: `src/content/projects/pneumonia-classifier.mdx`
- Create: `src/layouts/ProjectLayout.astro`
- Create: `src/pages/projects/[...id].astro`
- Create: `tests/e2e/projects.spec.ts`
- Modify: `src/styles/global.css`

**Interfaces:**
- Produces content collection `projects`.
- Frontmatter fields: `title`, `summary`, `year`, `role`, `githubUrl`, `technologies`, `metrics`, `order`, and `featured`.
- Dynamic route consumes `CollectionEntry<"projects">`.
- Project layout props: `{ project: CollectionEntry<"projects">; previous?: ProjectEntry; next?: ProjectEntry }`.

- [ ] **Step 1: Write failing case-study route tests**

```ts
// tests/e2e/projects.spec.ts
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
```

- [ ] **Step 2: Run tests and verify routes fail**

Run:

```bash
npm run test:e2e -- tests/e2e/projects.spec.ts
```

Expected: FAIL because the project routes return 404.

- [ ] **Step 3: Define the content schema**

```ts
// src/content.config.ts
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    role: z.string(),
    githubUrl: z.string().url(),
    technologies: z.array(z.string()).min(2),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
        }),
      )
      .default([]),
    order: z.number().int().positive(),
    featured: z.boolean().default(true),
  }),
});

export const collections = { projects };
```

- [ ] **Step 4: Author the Flight Log case study**

Use frontmatter:

```yaml
title: PX4 Flight Log Anomaly Analyzer
summary: An interpretable anomaly-detection system for PX4 flight logs that combines unsupervised ML scoring with rule-based findings.
year: "2026"
role: Machine Learning Engineer
githubUrl: https://github.com/yahiag04/flight-log-anomaly-ml
technologies: [Python, Scikit-learn, PyTorch, Streamlit, PX4]
metrics:
  - value: "0.940"
    label: Held-out AUC
  - value: "55"
    label: Features per timestep
order: 1
featured: true
```

Body sections and content:

- **Problem:** PX4 logs contain dense, multivariate signals that make abnormal behavior difficult to spot manually.
- **Approach:** Extract 32 raw and 23 engineered features, train on 110 normal multirotor logs, compare five unsupervised approaches, and combine model scores with interpretable operational rules.
- **Architecture:** `.ulg upload → parser → 55-feature pipeline → OCSVM scoring + rule detectors → contribution analysis → Streamlit dashboard`.
- **Evaluation:** OCSVM RBF reached 0.940 AUC on 34 normal and 31 anomalous held-out logs, ahead of the four reported alternatives.
- **Product:** Summary metrics, score timeline, anomaly contributors, rule overlays, and a signal explorer.
- **Limitations:** Multirotor-only training, 65-log evaluation set, limited GPS-only fault sensitivity, and relative per-log thresholding.

- [ ] **Step 5: Author the Sentinel case study**

Use frontmatter:

```yaml
title: Sentinel Geopolitical RAG Platform
summary: A full-stack intelligence system that turns continuously ingested reporting into grounded, source-cited analysis.
year: "2026"
role: AI / Full-Stack Engineer
githubUrl: https://github.com/yahiag04/Sentinel
technologies: [FastAPI, React, ChromaDB, SentenceTransformers, Redis, PostgreSQL, Docker]
metrics: []
order: 2
featured: true
```

Body sections and content:

- **Problem:** Analysts need a way to search a changing news corpus while retaining source traceability.
- **Approach:** Ingest news and research sources asynchronously, normalize and semantically chunk articles, embed them, rank retrieval results, and generate answers that retain citations.
- **Architecture:** `scheduled ingestion → enrichment and chunking → ChromaDB + PostgreSQL → retrieval and source ranking → answer generation → React dashboard`.
- **Implementation:** FastAPI services, Redis caching, persistent metadata, React interface, and Docker deployment.
- **Evidence:** Demonstrate the complete flow from ingestion to grounded answers without inventing a numerical accuracy claim.
- **Limitations:** Retrieval quality depends on source coverage, chunking, and upstream publication quality.

- [ ] **Step 6: Author the Pneumonia case study**

Use frontmatter:

```yaml
title: Pneumonia X-ray Classifier
summary: A reproducible computer-vision study comparing a custom CNN with established architectures across internal and external chest X-ray datasets.
year: "2026"
role: Machine Learning Engineer
githubUrl: https://github.com/yahiag04/pneumonia-xray-classifier
technologies: [Python, PyTorch, Computer Vision, FastAPI]
metrics:
  - value: "0.941"
    label: ROC-AUC
  - value: "94.62%"
    label: Recall
order: 3
featured: true
```

Body sections and content:

- **Problem:** Pneumonia screening requires evaluation that accounts for class balance, external data behavior, model capacity, and operational recall.
- **Approach:** Train a custom CNN, compare established architectures, select thresholds on validation predictions, and test internal and external datasets.
- **Architecture:** `dataset manifests → preprocessing → training and checkpoints → threshold selection → internal/external evaluation → complexity and result reports`.
- **Evaluation:** Report the résumé-backed 0.941 ROC-AUC and 94.62% recall while identifying the exact experimental context on the page.
- **Reproducibility:** Highlight reusable training, evaluation, fine-tuning, manifest, and model-complexity scripts.
- **Limitations:** Academic prototype, not a medical device; outcomes depend on dataset composition and external validation.

- [ ] **Step 7: Implement static project routes and layout**

The route must:

```astro
---
import { getCollection, render } from "astro:content";
import ProjectLayout from "../../layouts/ProjectLayout.astro";

export async function getStaticPaths() {
  const projects = (await getCollection("projects")).sort(
    (a, b) => a.data.order - b.data.order,
  );
  return projects.map((project, index) => ({
    params: { id: project.id },
    props: {
      project,
      previous: projects[index - 1],
      next: projects[index + 1],
    },
  }));
}

const { project, previous, next } = Astro.props;
const { Content } = await render(project);
---

<ProjectLayout project={project} previous={previous} next={next}>
  <Content />
</ProjectLayout>
```

`ProjectLayout.astro` must render metadata, title, summary, role, year, technologies, project metrics, GitHub action, article content, links back to `/` and `/#projects`, and conditional previous or next project navigation using each adjacent entry's `id` and `data.title`.

- [ ] **Step 8: Verify case studies**

Run:

```bash
npm run check
npm run build
npm run test:e2e -- tests/e2e/projects.spec.ts
```

Expected: all commands pass and the build output includes all three project routes.

- [ ] **Step 9: Commit**

```bash
git add src/content.config.ts src/content src/layouts/ProjectLayout.astro src/pages/projects src/styles/global.css tests/e2e/projects.spec.ts
git commit -m "feat: add project case studies"
```

---

### Task 6: Résumé, Favicon, Social Preview, and 404

**Files:**
- Create: `public/downloads/yahia-ghallale-resume.pdf`
- Create: `public/favicon.svg`
- Create: `public/robots.txt`
- Create: `scripts/generate-og-image.mjs`
- Create: `public/og/yahia-ghallale-portfolio.png`
- Create: `src/pages/404.astro`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/layouts/ProjectLayout.astro`
- Modify: `src/pages/index.astro`
- Modify: `tests/e2e/homepage.spec.ts`
- Modify: `tests/e2e/projects.spec.ts`

**Interfaces:**
- Produces stable résumé URL `/downloads/yahia-ghallale-resume.pdf`.
- Produces 1200×630 social image `/og/yahia-ghallale-portfolio.png`.
- Produces styled `/404.html`.

- [ ] **Step 1: Add failing asset and error-page assertions**

Add:

```ts
test("publishes résumé and social metadata", async ({ page, request }) => {
  await page.goto("/");
  expect((await request.get("/downloads/yahia-ghallale-resume.pdf")).ok()).toBe(true);
  expect((await request.get("/robots.txt")).ok()).toBe(true);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://yahiaghallale.com/og/yahia-ghallale-portfolio.png",
  );
  const personJsonLd = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(personJsonLd).toContain('"@type":"Person"');
});

test("provides a useful not-found page", async ({ page }) => {
  await page.goto("/missing-project");
  await expect(page.getByRole("heading", { name: /page not found/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /back to selected work/i })).toBeVisible();
});

test("publishes project structured data", async ({ page }) => {
  await page.goto("/projects/flight-log-anomaly/");
  const projectJsonLd = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(projectJsonLd).toContain('"@type":"SoftwareSourceCode"');
});
```

- [ ] **Step 2: Run tests and verify missing assets fail**

Run:

```bash
npm run test:e2e -- tests/e2e/homepage.spec.ts tests/e2e/projects.spec.ts
```

Expected: FAIL on missing résumé, social image, and 404 content.

- [ ] **Step 3: Add the résumé**

Run:

```bash
mkdir -p public/downloads
cp -p "/Users/yahiaghallale/Downloads/yahia_cv 2.pdf" public/downloads/yahia-ghallale-resume.pdf
pdfinfo public/downloads/yahia-ghallale-resume.pdf
```

Expected: one-page, unencrypted PDF titled `Yahia Ghallale – CV`.

- [ ] **Step 4: Create a repository-native favicon**

Create an SVG containing a forest-green rounded square and the off-white letters `YG`. Include `role="img"` and `<title>Yahia Ghallale</title>`.

- [ ] **Step 5: Add robots directives and structured data**

Create:

```text
# public/robots.txt
User-agent: *
Allow: /
Sitemap: https://yahiaghallale.com/sitemap-index.xml
```

Extend `BaseLayout` props with:

```ts
structuredData?: Record<string, unknown>;
```

When supplied, render:

```astro
<script
  type="application/ld+json"
  set:html={JSON.stringify(structuredData)}
/>
```

Pass this Person schema from the homepage:

```ts
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yahia Ghallale",
  url: "https://yahiaghallale.com",
  jobTitle: "Applied AI & Computer Vision Engineer",
  email: "mailto:y.ghallale@studenti.unibs.it",
  sameAs: [
    "https://linkedin.com/in/yahiaghallale",
    "https://github.com/yahiag04",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Brescia",
  },
};
```

Pass a `SoftwareSourceCode` schema from `ProjectLayout` using the entry title, summary, technologies, GitHub URL, and Yahia as creator. `SoftwareSourceCode` is the appropriate CreativeWork subtype for these case studies.

- [ ] **Step 6: Generate the social preview**

Create `scripts/generate-og-image.mjs`:

```js
import sharp from "sharp";

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f4f1e8"/>
  <path d="M0 105H1200M0 210H1200M0 315H1200M0 420H1200M0 525H1200"
        stroke="#145c47" stroke-opacity=".08"/>
  <path d="M200 0V630M400 0V630M600 0V630M800 0V630M1000 0V630"
        stroke="#145c47" stroke-opacity=".08"/>
  <text x="72" y="96" fill="#145c47" font-family="Georgia, serif"
        font-size="42" font-style="italic">YG</text>
  <text x="72" y="240" fill="#17211b" font-family="Georgia, serif"
        font-size="74">Yahia Ghallale</text>
  <text x="72" y="330" fill="#17211b" font-family="Arial, sans-serif"
        font-size="34">Applied AI · Computer Vision · Edge Systems</text>
  <text x="72" y="500" fill="#145c47" font-family="Arial, sans-serif"
        font-size="28">Intelligent systems that work in the real world.</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png()
  .toFile("public/og/yahia-ghallale-portfolio.png");
```

Run:

```bash
mkdir -p public/og
npm run generate:og
```

Expected: a 1200×630 PNG.

- [ ] **Step 7: Implement the 404 page**

Use `BaseLayout` with title `Page not found — Yahia Ghallale`, an `h1` of `Page not found`, a concise explanation, and a link labeled `Back to selected work` targeting `/#projects`.

- [ ] **Step 8: Verify assets and metadata**

Run:

```bash
npm run build
npm run test:e2e -- tests/e2e/homepage.spec.ts tests/e2e/projects.spec.ts
```

Expected: all checks pass.

- [ ] **Step 9: Commit**

```bash
git add public scripts src/pages/404.astro src/layouts/BaseLayout.astro tests
git commit -m "feat: add portfolio assets and sharing metadata"
```

---

### Task 7: Responsive Navigation and Layout Behavior

**Files:**
- Modify: `src/components/SiteHeader.astro`
- Modify: `src/styles/global.css`
- Create: `tests/e2e/responsive.spec.ts`

**Interfaces:**
- Produces mobile menu button named `Open navigation`.
- Uses `aria-expanded` and a stable `id="primary-menu"`.
- Closes the menu after a navigation link is selected and after Escape.

- [ ] **Step 1: Write failing mobile interaction and overflow tests**

```ts
// tests/e2e/responsive.spec.ts
import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

test("mobile navigation is accessible and closes after selection", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open navigation" });
  await expect(button).toBeVisible();
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(button).toHaveAttribute("aria-expanded", "false");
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
```

- [ ] **Step 2: Run responsive tests and verify failure**

Run:

```bash
npm run test:e2e -- tests/e2e/responsive.spec.ts
```

Expected: FAIL because the mobile menu button does not exist.

- [ ] **Step 3: Implement the accessible menu**

Add a button:

```html
<button
  class="menu-toggle"
  type="button"
  aria-controls="primary-menu"
  aria-expanded="false"
  aria-label="Open navigation"
>
  Menu
</button>
```

Use a small inline module script to:

- Toggle the `data-open` attribute on the menu.
- Keep `aria-expanded` synchronized.
- Change the accessible label between `Open navigation` and `Close navigation`.
- Close on Escape.
- Close after any menu link activation.

The menu remains a normal visible link row above 760px and becomes a disclosure below 760px.

- [ ] **Step 4: Finish responsive layout rules**

At widths below 820px:

- Experience entries become one column.
- Project cards become one column.
- Metrics use a two-column grid.
- Section descriptions align left.
- Case-study metadata stacks vertically.

At widths below 480px:

- Reduce outer padding to 20px.
- Keep heading sizes above 36px.
- Ensure every interactive target is at least 44px tall.

- [ ] **Step 5: Verify responsive behavior**

Run:

```bash
npm run test:e2e -- tests/e2e/responsive.spec.ts
```

Expected: all tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/components/SiteHeader.astro src/styles/global.css tests/e2e/responsive.spec.ts
git commit -m "feat: add responsive navigation and layouts"
```

---

### Task 8: Accessibility, Link Integrity, and Final Automated QA

**Files:**
- Create: `tests/e2e/accessibility.spec.ts`
- Modify: `tests/e2e/homepage.spec.ts`
- Modify: `tests/e2e/projects.spec.ts`
- Modify: affected components and styles only when a failing check identifies a defect

**Interfaces:**
- Produces: WCAG A/AA automated scans for homepage and all case studies.
- Produces: internal-link and external-link checks for recruiter-critical destinations.

- [ ] **Step 1: Add automated accessibility tests**

```ts
// tests/e2e/accessibility.spec.ts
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
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
```

- [ ] **Step 2: Add recruiter-critical link tests**

Verify:

```ts
const expectedLinks = [
  "mailto:y.ghallale@studenti.unibs.it",
  "https://linkedin.com/in/yahiaghallale",
  "https://github.com/yahiag04",
  "/downloads/yahia-ghallale-resume.pdf",
];
```

For each expected link, assert at least one matching anchor exists on the homepage. For the three GitHub project URLs, assert the matching link exists on its case-study page.

- [ ] **Step 3: Run checks and record failures**

Run:

```bash
npm run check
npm run test:unit
npm run build
npm run test:e2e
```

Expected: any accessibility, link, schema, type, or browser defect appears as a failing command.

- [ ] **Step 4: Fix each reported defect at its source**

Examples of acceptable targeted fixes:

- Correct a heading level in the component that renders it.
- Increase a design token's contrast rather than disabling the axe rule.
- Add missing accessible names to the navigation button or external links.
- Correct the canonical or route in the content source rather than suppressing the test.

Do not disable axe rules or skip tests.

- [ ] **Step 5: Re-run the full verification suite**

Run:

```bash
npm test
git diff --check
```

Expected: exit code 0 for both commands.

- [ ] **Step 6: Commit**

```bash
git add src tests
git commit -m "test: verify accessibility and portfolio links"
```

---

### Task 9: Visual QA and Production Deployment

**Files:**
- Modify: only files required by defects discovered during visual QA
- Create through Sites workflow if absent: `.openai/hosting.json`

**Interfaces:**
- Consumes: clean production build in `dist/`.
- Produces: verified production deployment URL.
- Produces: hosting project identity preserved in `.openai/hosting.json`.

- [ ] **Step 1: Run final verification from a clean working state**

Run:

```bash
npm test
npm run build
git status --short
```

Expected: tests and build pass; only intentional hosting metadata may be uncommitted.

- [ ] **Step 2: Inspect representative pages visually**

Start the preview:

```bash
npm run preview
```

Inspect at 1440×900, 768×1024, and 390×844:

- Homepage hero, Experience, Projects, About, Skills, Education, and Contact
- All three case-study pages
- Mobile navigation
- 404 page

Confirm no overlap, clipping, unreadable text, broken texture, empty metric block, or horizontal scrolling.

- [ ] **Step 3: Verify reduced motion and keyboard flow**

Using browser emulation:

- Enable reduced motion and confirm nonessential transitions stop.
- Navigate from skip link through header, page actions, project links, contact links, and footer using only the keyboard.
- Confirm focus remains visible and follows reading order.

- [ ] **Step 4: Fix visual defects and re-run verification**

For each defect, change the smallest responsible component or CSS rule. Then run:

```bash
npm test
npm run build
git diff --check
```

Expected: all commands pass.

- [ ] **Step 5: Commit any visual-QA fixes**

```bash
git add src public tests
git commit -m "fix: polish responsive portfolio presentation"
```

Skip this commit only when visual QA requires no file changes.

- [ ] **Step 6: Prepare and deploy with Sites**

Invoke `sites:sites-building`, then `sites:sites-hosting`.

- Read `.openai/hosting.json` first if it exists and reuse its opaque `project_id`.
- Create the Sites project only once if the hosting file is absent.
- Push the exact verified source state.
- Save a version whose `commit_sha` matches that pushed state.
- Deploy only that saved version.
- Inspect deployment status until terminal.
- Do not redirect `yahiaghallale.com` until the new production URL has been verified and the user authorizes the domain change.

- [ ] **Step 7: Verify production**

Against the production URL:

- Confirm homepage and all project pages return successfully.
- Confirm résumé download succeeds.
- Confirm navigation, metadata, social image, and GitHub links.
- Confirm deployed content matches the verified local commit.

- [ ] **Step 8: Record hosting metadata**

If Sites created or changed `.openai/hosting.json`, commit it:

```bash
git add .openai/hosting.json
git commit -m "chore: record portfolio hosting project"
```
