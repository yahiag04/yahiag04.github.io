# Yahia Ghallale Portfolio Website Design

Date: 2026-07-29  
Status: Approved design

## Purpose

Build a minimal, modern portfolio that positions Yahia Ghallale for applied AI, machine learning, computer vision, robotics, and edge AI roles. The primary audience is technical recruiters and hiring managers who may spend only 30 seconds on the first visit.

The portfolio must communicate a clear professional identity, separate professional experience from independent projects, and attach quantitative results only to the work that produced them.

## Success Criteria

- A recruiter can identify Yahia's target roles and core specialties from the hero without scrolling.
- Professional experience and independent or academic projects are visibly separate.
- Each featured entry explains the problem, Yahia's contribution, the implementation, and the outcome.
- Metrics never appear without project or role context.
- The site loads quickly, is accessible, works across mobile and desktop, and is discoverable through search engines.
- A recruiter can reach the résumé, GitHub, LinkedIn, and email within one interaction from any page.
- Project content can be updated without changing layout code.

## Audience and Positioning

### Primary Audience

Recruiters and hiring managers seeking candidates for:

- Applied AI or machine learning engineering
- Computer vision engineering
- Robotics or edge AI engineering

### Positioning

Yahia is presented as an applied AI and software engineer who builds deployable systems for physical and autonomous environments. The central narrative is:

> I build intelligent systems that work in the real world.

Supporting themes are real-time perception, on-device inference, autonomous-system telemetry, practical ML evaluation, and end-to-end AI product engineering.

## Scope

### Included

- Recruiter-focused homepage
- Dedicated case-study pages for three selected projects
- Downloadable résumé
- Responsive navigation and footer
- Structured content for experience, projects, skills, education, and contact details
- SEO and social-sharing metadata
- Accessible interaction and reduced-motion behavior
- Production deployment suitable for `yahiaghallale.com`

### Excluded

- Portrait or personal photography
- Blog, CMS, authentication, analytics dashboard, or contact-form backend
- Skill progress bars
- GitHub contribution graph
- Decorative metrics in the homepage hero
- Heavy animation, custom cursor effects, or WebGL
- Dark-mode toggle
- Prominent treatment of every public GitHub repository

## Information Architecture

### Global Navigation

- Experience
- Projects
- About
- Contact
- Résumé

Navigation remains compact and available on every page. On small screens, it becomes an accessible menu.

### Homepage

1. **Hero**
   - Role line: Applied AI, Computer Vision, Edge Systems
   - Main positioning statement
   - Brief introduction
   - Primary action: Explore my work
   - Secondary action: Download résumé
   - No performance metrics

2. **Experience**
   - Computer Vision Engineering Intern, Prospecto
   - Electronics Division Member, GIVI UniBS Motorsport
   - Each role includes dates, organization, contribution summary, technologies, and role-specific outcomes.

3. **Selected Projects**
   - PX4 Flight Log Anomaly Analyzer
   - Sentinel Geopolitical RAG Platform
   - Pneumonia X-ray Classifier
   - Each card includes a concise problem statement, technical tags, relevant results, GitHub link, and case-study link.

4. **About**
   - A short summary of Yahia's engineering interests and approach.
   - Focus on building practical systems across AI software and physical computing.

5. **Skills and Education**
   - Skills grouped by Languages, AI/ML, Robotics and Edge, and Backend and Infrastructure.
   - University of Brescia BSc and Erasmus+ BIP presented compactly.

6. **Contact**
   - Email
   - LinkedIn
   - GitHub
   - Résumé download

### Case-Study Pages

Routes:

- `/projects/flight-log-anomaly`
- `/projects/sentinel`
- `/projects/pneumonia-classifier`

Each page follows the same structure:

1. Project title, one-sentence summary, role, year, links, and technical stack
2. Problem and constraints
3. System or model approach
4. Architecture or workflow explanation
5. Implementation highlights
6. Results and evaluation
7. Limitations and lessons
8. GitHub call to action
9. Previous or next project navigation

Metrics are displayed only within the case study and homepage card for the relevant project.

## Content Strategy

Copy is concise, factual, and evidence-led. Each work entry answers:

1. What problem existed?
2. What did Yahia build?
3. How was it implemented?
4. What changed or improved?

### Experience Content

#### Prospecto

Emphasize:

- Real-time crop-classification perception node
- NVIDIA Jetson Nano and fully on-device inference
- Containerized ROS 2 deployment
- MobileNetV3-Small and ONNX Runtime
- RF-DETR and BoT-SORT batch-processing tool
- Agricultural trunk detector fine-tuning

Associated evidence:

- 95.9% macro-F1
- 19.4 ms per frame, approximately 51 FPS
- 0.49 mAP@0.50:0.95
- 0.52 AR@100

#### GIVI UniBS Motorsport

Emphasize:

- ESP32 firmware for multi-sensor telemetry
- Wi-Fi transmission of live track data
- Node.js ingestion, storage, and REST API
- STM32 acquisition-system prototyping

This role uses technical outcomes and hardware scope without inventing numerical performance claims.

### Featured Project Content

#### PX4 Flight Log Anomaly Analyzer

This is the lead independent project because it demonstrates ML evaluation, autonomous-system domain knowledge, explainability, and a usable interface.

Associated evidence:

- 0.940 held-out AUC
- 55 features per timestep
- Five benchmarked unsupervised approaches
- OCSVM selected over Isolation Forest, PCA reconstruction, LSTM autoencoder, and ensemble alternatives

#### Sentinel Geopolitical RAG Platform

Emphasize the end-to-end system:

- Asynchronous article ingestion
- Semantic chunking and embeddings
- ChromaDB retrieval
- FastAPI backend
- Source ranking and cited answers
- Persistence, caching, and containerized deployment

Do not invent a quantitative performance metric. Demonstrate scale and completeness through architecture and product flow.

#### Pneumonia X-ray Classifier

Emphasize:

- Custom PyTorch CNN
- Reproducible training and evaluation workflow
- Internal and external dataset comparison
- Model complexity and performance analysis
- Academic prototype disclaimer

Associated evidence from the résumé:

- 0.941 ROC-AUC
- 94.62% recall

## Visual Design

### Direction

Use the approved **Technical Editorial** direction.

The visual tone is precise, warm, and distinctive. It should feel like an engineer with strong judgment rather than a generic developer template.

### Palette

- Warm off-white page background
- Deep charcoal primary text
- Restrained forest-green accent
- Subtle neutral rules and surfaces

Final color tokens must meet WCAG AA contrast requirements.

### Typography

- Editorial serif for display headings
- Clean sans-serif for body copy, navigation, labels, and technical details
- Responsive type scale with strong hierarchy
- Generous line height and controlled reading width

Font delivery must not block page rendering. Prefer locally bundled or privacy-respecting web fonts with appropriate fallbacks.

### Layout

- Generous whitespace
- Thin rules and clear section boundaries
- Optional subtle grid texture that never reduces readability
- Experience rendered as a structured vertical list
- Projects rendered as a separate card or editorial-grid section
- Case studies use a narrow reading column with wider technical diagrams or result blocks where useful

### Motion

- Small entrance transitions and refined hover or focus states
- No motion required to understand content
- `prefers-reduced-motion` disables nonessential transitions

## Interaction Design

- Primary calls to action have descriptive labels.
- Project cards remain understandable without hover.
- All interactive elements have visible keyboard focus.
- External links are identified consistently.
- Resume download works from navigation, hero, and contact section.
- Mobile navigation is operable by keyboard and screen reader and closes predictably after selection.
- Invalid project routes use the site's styled 404 page and provide a path back to projects.

## Technical Architecture

### Framework

Use Astro with TypeScript.

Reasons:

- Static output and minimal client JavaScript
- Strong performance and SEO by default
- Natural content collections for case studies
- Simple route generation for project pages
- Sufficient interactivity without a full client-side application

### Content Model

- Structured TypeScript data for experience, skills, education, navigation, and social links
- Astro content collections or MDX for project case studies
- Reusable components for section headings, experience entries, project cards, result blocks, technology tags, navigation, footer, and SEO metadata

Content schemas validate required fields during the build. A project may omit numerical metrics, but it must include a problem statement, contribution summary, stack, GitHub URL, and case-study content.

### Data Flow

1. The build loads and validates structured profile data and case-study frontmatter.
2. The homepage maps validated experience and project data into reusable components.
3. Static project routes are generated from the case-study collection.
4. SEO metadata is derived from site-level defaults plus page-specific content.
5. Astro emits static HTML, CSS, images, résumé, sitemap, and robots directives for deployment.

No runtime database or API is required.

### Assets

- Copy the approved résumé into the site's public downloads directory with a stable, professional filename.
- Use repository screenshots, diagrams, or UI captures only when they materially clarify a case study.
- Optimize raster images and provide explicit dimensions and descriptive alternative text.
- Do not use a portrait.

## Error Handling

- Build fails when required project metadata is missing or malformed.
- Optional metrics are omitted cleanly rather than rendered as empty placeholders.
- External-link and internal-link checks catch broken destinations before deployment.
- Missing media uses an intentional text-first layout instead of a broken placeholder.
- The 404 page links back to the homepage and selected projects.
- Resume download failure is covered by a secondary contact link and verified during release checks.

## Accessibility

- Semantic landmark elements and logical heading order
- Skip-to-content link
- Keyboard-operable navigation and controls
- Visible focus states
- WCAG AA color contrast
- Descriptive link text and image alternative text
- No color-only communication
- Reduced-motion support
- Minimum comfortable touch target sizes on mobile

## SEO and Sharing

- Unique title and description per page
- Canonical URL
- Open Graph and social preview metadata
- Structured Person and CreativeWork data where appropriate
- XML sitemap and robots file
- Descriptive URLs and headings
- Social preview image consistent with the Technical Editorial visual system

## Verification

Before deployment:

- Run formatting, type validation, content-schema validation, and production build.
- Test all internal, external, email, and résumé links.
- Inspect homepage, project pages, menu, and 404 page at desktop, tablet, and mobile widths.
- Verify keyboard navigation, focus order, reduced-motion behavior, and heading structure.
- Run automated accessibility checks.
- Inspect the built site for layout overflow, clipping, missing assets, and console errors.
- Check representative pages with performance and SEO auditing.
- Confirm metadata and social previews.
- Confirm the deployed production URL returns the saved build.

## Deployment

Deploy the static production build and connect it to `yahiaghallale.com` when the user authorizes the domain change. Preserve the existing site until the replacement deployment has been verified.

## Approved Decisions

- Primary audience: AI and computer-vision recruiters
- Role positioning: balanced Applied AI, Computer Vision, and Robotics or Edge AI
- Visual direction: Technical Editorial
- Homepage metrics: none in the hero
- Content hierarchy: professional experience and projects are separate
- Additional homepage content: compact About, Skills, and Education
- Portrait: none
- Project depth: homepage plus separate case-study pages
- Framework: Astro with TypeScript
- Dark mode: omitted
