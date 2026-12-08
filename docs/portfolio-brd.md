# Portfolio Website — Business Requirements Document

**Project:** David A. Flynn — Technical Writing & Documentation Portfolio  
**Repository:** `daflynn3113.github.io`  
**Production site:** https://daflynn3113.github.io/  
**Proposed repository location:** `docs/portfolio-brd.md`  
**Document status:** Baseline requirements; implementation is in progress  
**Version:** 1.0  
**Last consolidated:** 8 December 2026

---

## 1. Purpose

Build a professional, maintainable portfolio that presents David A. Flynn's technical-writing experience and demonstrates current documentation-engineering capabilities through navigable, credible work samples.

The site must do more than list skills. It should let a visitor move naturally from a capability area to the relevant skills and then to evidence of work. Each work sample should have a stable URL and a focused viewing experience.

The portfolio is also a practical demonstration of documentation engineering: structured content, a single source of truth, reusable presentation, clear information architecture, and a static build/deployment workflow.

## 2. Business goals

1. Present the portfolio owner as an experienced Technical Writer and Documentation Specialist.
2. Make professional capabilities easy to scan and explore.
3. Connect each skill to relevant work samples, avoiding unsupported or inflated claims.
4. Present selected work in a consistent viewer that can accommodate text, screenshots, code, and output.
5. Keep the site simple to maintain as categories, skills, and samples grow.
6. Demonstrate sound docs-as-code and frontend implementation practices without building unnecessary infrastructure.

## 3. Audience and primary visitor tasks

### Primary audience
- Hiring managers and recruiters evaluating technical-writing candidates.
- Documentation and engineering leaders assessing documentation skills.
- Prospective clients evaluating relevant experience and work quality.

### Visitor tasks
- Understand the portfolio owner's professional focus quickly.
- Browse the main capability categories.
- Open a category and see its skills.
- Open a skill and see associated work samples.
- Open a sample directly from its permanent URL.
- Inspect whichever evidence is available for that sample: screenshots, explanation, code, or output.
- Navigate between samples without losing browser Back/Forward behavior.

## 4. Scope

### In scope
- Static portfolio website built with Docusaurus and deployed through GitHub Pages.
- Homepage identity, introduction, capability-category grid, and closing content.
- Category, Skill, and Work Sample information architecture.
- YAML-driven portfolio data and build-time route generation.
- Category and Skill landing pages.
- Work Sample viewer with optional evidence views.
- Stable deep links and browser history support.
- Reusable visual styling and consistent navigation.
- Clear unavailable-content behavior.

### Out of scope
- Database, backend service, REST API, or runtime content-management system.
- An admin applet or browser-based editor for portfolio records.
- Live execution of arbitrary sample code as a required feature.
- Replacing Docusaurus Blog or its existing deep links.
- Replacing the Docusaurus documentation system or its existing sidebar.
- Rehosting original project repositories or making the portfolio dependent on their continued availability.
- Claiming that browser-based deterrents can make client-delivered code impossible to copy.

## 5. Information architecture

The portfolio's principal hierarchy is:

```text
Skill Category
└── Skill
    └── Work Sample
```

Initial categories:
1. User Manuals
2. API Documentation
3. Docs-as-Code
4. AI Documentation

The hierarchy is a navigation structure, not a restriction on classification. A Work Sample may demonstrate more than one Skill.

### Relationship rules
- Every Skill has one navigation parent: its Skill Category.
- Every Work Sample has one primary navigation parent for placement in the navigation tree.
- A Work Sample may be associated with multiple Skills through `skillIDs`.
- `parentMenuID` controls navigation ownership.
- `skillIDs` controls classification/association.
- These two fields must not be treated as interchangeable.
- IDs are stable machine identifiers; titles are visitor-facing labels.
- Sort order is explicit and data-driven.

## 6. Page requirements

### 6.1 Homepage

The homepage introduces the portfolio owner and presents the main Skill Categories.

- Preserve the established homepage hero/About/closing content in `src/pages/index.tsx`.
- The identity and positioning established during the site refresh are:
  - **David A. Flynn**
  - **Technical Writer & Documentation Specialist**
  - **16+ years documenting software. Building the next generation of documentation experiences.**
- Present Skill Categories in the existing two-column card grid.
- Category cards must navigate to their category pages.
- Category content and ordering come from the YAML source of truth.
- Do not move the homepage's narrative content into YAML merely to make it data-driven.

### 6.2 Skill Category page

- One reusable page component serves all Skill Category routes.
- Display the category title, description, and a `Skills` section.
- Category title uses the same compact title treatment established for the Blog article title and homepage Welcome heading: 24px, bold, blue, line-height 1.3, zero top margin, and 6px bottom margin.
- Use a stable shared class (for example, `.pageTitle`) rather than relying on a generated CSS-module class name.
- `Skills` is a secondary section heading and must be visually smaller than the category title. It must not use the page-title treatment.
- Display Skills as cards in a two-column grid, not as a bulleted list.
- Skill cards navigate to their Skill pages.
- Empty categories should display a short, useful empty-state message rather than an empty list.

### 6.3 Skill page

- One reusable page component serves all Skill routes.
- Display the Skill title and description.
- Display the Work Samples associated with that Skill.
- Association is determined by `skillIDs`, not solely by `parentMenuID`.
- Work Sample cards navigate to the sample's permanent URL.
- The Skill page must remain correct when a sample is associated with more than one Skill.

### 6.4 Work Sample page and viewer

The Work Sample experience uses a shared viewer rather than a separate bespoke layout for every sample.

**Layout**
- Collapsible navigation tree on the left.
- Main workspace/easel on the right.
- Navigation hierarchy follows Skill Category → Skill → Work Sample.
- Selecting a Category or Skill opens its overview in the workspace.
- The adjacent arrow control expands/collapses the tree node; it does not substitute for selecting the item.
- Selecting a Work Sample changes the workspace content without a full browser-page reload.

**Optional sample views**

A sample may provide any combination of these views. Only views with actual content are shown.

1. **Title & Screenshots**
   - Default view when available.
   - Show the sample title and screenshot thumbnail gallery.
   - Select the first available image by default.
   - Selecting a thumbnail displays its corresponding image.

2. **Description**
   - Provide a concise brief and a fuller explanation.
   - Support Markdown headings, paragraphs, lists, and links.
   - Keep short descriptions in structured data where appropriate.
   - Store longer descriptions in separate Markdown files rather than embedding large bodies of text in YAML.

3. **Code**
   - Display read-only, syntax-highlighted code.
   - No editing capability.
   - No Copy button.
   - Reasonable copy deterrents may be applied while this view is active (for example, disabling selection, context menu, and common copy shortcuts).
   - These are deterrents only. They must never be represented as strong protection: code delivered to a browser can still be retrieved.

4. **Output**
   - Show pre-generated output, screenshots, or multiple examples.
   - A Run button or live execution is not required.
   - Any displayed output must genuinely correspond to the code or implementation being presented.

**Navigation and URL behavior**
- Each Work Sample has a permanent, directly addressable URL.
- Opening a sample directly or refreshing its URL must load the correct sample.
- Selecting another sample updates the URL without a full page reload.
- Browser Back and Forward must navigate between previously selected samples correctly.
- The shared viewer must not lose the selected sample during route changes or refreshes.
- The URL is the durable identity of the selected sample; selection must not exist only in transient component state.

**Unavailable content**
- A sample remains navigable even when its evidence is unavailable.
- Display the exact message: **“Pardon us while we change!”**
- Do not silently remove the item or break its permanent URL.

## 7. Content status model

The accepted status values are:

| Status | Meaning |
|---|---|
| `available` | The portfolio presentation/content is available to the visitor. |
| `in-progress` | The portfolio presentation is still being prepared; this does not necessarily mean the underlying product documentation or project work is unfinished. |
| `unavailable` | The item remains part of the portfolio/navigation, but its content cannot currently be shown. Display “Pardon us while we change!” where appropriate. |

Status is content metadata, not a substitute for checking whether a particular optional view has content. A sample can have some views available and others absent.

## 8. Data and content management — Single Source of Truth

### Authoritative data file

`static/data/portfolio.yaml`

This is the one manually maintained source for structured portfolio records.

- YAML is parsed at build time using the `yaml` package.
- A custom Docusaurus plugin loads and validates the file.
- The plugin exposes the parsed data through Docusaurus global plugin data.
- The plugin generates routes from the records.
- Components consume the shared data rather than maintaining their own copies.
- Generated route data and runtime objects are derived output, not additional sources of truth.
- Do not create a second manually maintained JSON file or duplicate record lists in React components.

### Record fields

The current record model uses fields such as:

| Field | Purpose |
|---|---|
| `id` | Stable unique identifier. |
| `itemType` | Record type: `skillCategory`, `skill`, or `workSample`. |
| `title` | Visitor-facing name. |
| `description` | Summary or structured description. |
| `path` | Permanent route for the item. |
| `parentMenuID` | Navigation parent. |
| `skillIDs` | Skills associated with a Work Sample. |
| `sortOrder` | Explicit order within its parent/list. |
| `status` | `available`, `in-progress`, or `unavailable`. |
| `icon` | Category icon identifier where applicable. |
| `organization` | Organization/client associated with a sample, where appropriate. |

The schema may be extended when a real content requirement needs it. Do not add speculative fields pre-emptively.

### Content assets
- Original work and source material may remain in external repositories.
- The portfolio should link to or reference external material without depending on that repository being continuously available.
- Screenshots, Markdown descriptions, code excerpts, and output assets should be stored or referenced in a predictable portfolio content structure.
- Keep long-form content out of the YAML file; YAML should describe records and point to content assets.

## 9. Technical architecture and constraints

- Docusaurus static site.
- GitHub Pages deployment.
- Repository: `daflynn3113.github.io`.
- Structured portfolio data: `static/data/portfolio.yaml`.
- YAML parser: `yaml` npm package.
- Build-time integration: custom plugin in `plugins/portfolio-data/`.
- Plugin responsibilities:
  1. Read and parse the YAML file.
  2. Validate the top-level data structure and, as the schema matures, required record fields and relationships.
  3. Expose data using `actions.setGlobalData`.
  4. Generate routes for the relevant portfolio records.
- React pages/components render the records from plugin data.
- No runtime backend or database.
- Docusaurus Blog remains independent, retaining its existing permanent URLs.
- Docusaurus docs and `sidebars.ts` remain independent; do not repurpose or break the docs sidebar to implement portfolio navigation.
- Existing starter docs (`tutorial-basics`, `tutorial-extras`, and `intro.mdx`) must not be deleted as an incidental part of portfolio implementation.
- Keep the implementation compatible with static generation and GitHub Pages hosting.

## 10. Visual and implementation standards

- Keep the visual language consistent across the homepage, Category pages, Skill pages, and Work Sample viewer.
- Reuse shared CSS and existing components where practical.
- Put shared site-wide styling in `src/css/custom.css`.
- Do not create a new page-specific CSS module for every portfolio page.
- Existing component-specific CSS modules may remain where they already serve a component-specific purpose.
- The homepage category grid is already a two-column layout; Category Skills should follow the same two-column card principle.
- Preserve the established compact blue title treatment.
- Keep section headings visually subordinate to page titles.
- Prefer simple, direct implementation (KISS). Do not add responsive breakpoints, media queries, abstractions, or dependencies unless a real requirement calls for them.
- Do not refactor working Blog, docs, navbar, or homepage behavior without a concrete reason.

## 11. Branding and site chrome

- The navbar uses `gs_logo.png` as the logo; it is also used as the favicon.
- Footer copyright must identify David A. Flynn, for example: `Copyright © [current year] David A. Flynn. All rights reserved.`
- The footer must not retain generic Docusaurus starter attribution/content.
- Existing navbar and footer decisions should be preserved unless a later explicit requirement changes them.

## 12. Quality attributes and acceptance criteria

### Maintainability
- A category, skill, or sample can be added by editing the YAML and adding its content assets; the same page/viewer components render it.
- Ordering is controlled by `sortOrder`.
- Data relationships are unambiguous and consistently interpreted.
- No duplicated manually maintained record data.

### Reliability
- A production build succeeds.
- Every configured route resolves.
- Permanent sample URLs work when opened directly and after refresh.
- Missing sample content produces the defined message, not a broken page.
- Existing Blog and docs routes continue to work.

### Navigation
- Category cards open Category pages.
- Skill cards open Skill pages.
- Work Sample cards and navigation-tree entries open the correct sample.
- Tree arrows only expand/collapse.
- Selecting a sample updates the workspace and URL without a full page reload.
- Browser Back/Forward restore the expected sample.

### Presentation
- Category title uses the compact shared title style.
- `Skills` is a smaller secondary heading.
- Skills are displayed as a two-column card grid.
- Only available Work Sample views are displayed.
- Title & Screenshots is the default view when it exists.
- Code is read-only and has no Copy button.
- Output corresponds to the presented code.

### Content integrity
- Claims and sample descriptions must be evidence-based.
- Do not invent project details, outcomes, technologies, or client permissions.
- Preserve distinctions between work completed, work in progress, and portfolio presentation still being prepared.

## 13. Current implementation baseline (8 December 2026)

The following reflects the implementation state recorded during requirements consolidation. Re-check the repository before changing code; this is a baseline, not a claim that every item remains unchanged.

| Area | Current state |
|---|---|
| Docusaurus/GitHub Pages site | Existing site and repository established. |
| Navbar logo/favicon | `gs_logo.png` configured; changes were uploaded and visible. |
| Footer branding | David A. Flynn copyright requirement established. |
| YAML source | `static/data/portfolio.yaml` created; currently contains 4 Skill Categories, 2 Skills, and 5 Work Samples (11 records). |
| YAML dependency | `yaml` installed. |
| Custom plugin | `plugins/portfolio-data/index.js` created and registered in `docusaurus.config.ts`. |
| Global data | Plugin parses YAML and exposes it using `usePluginData('portfolio-data')`. |
| Category routes | Plugin currently generates Category routes using `src/pages/PortfolioCategory/index.tsx`. |
| Homepage category grid | Data-driven from YAML; existing two-column presentation was retained. |
| Category page | Route tested at `/user-manuals`; title, description, Skills heading, and skill names render. Current skill list is still bullets and needs conversion to cards. |
| Category title styling | Shared compact title class has been identified as the correct approach but the Category page still needs to apply it. |
| Skill routes/pages | Not yet implemented in the recorded baseline. |
| Work Sample routes/viewer | Not yet implemented in the recorded baseline. |
| Permanent URL/history behavior | Requirements defined; implementation pending. |
| `npm run build` | Has succeeded after the initial plugin/category implementation. |
| BRD | This document is the first consolidated baseline. |

## 14. Delivery sequence

Implement in small, testable increments. Do not build the entire viewer before the data model and page hierarchy are working.

1. **Baseline and requirements control**
   - Keep this BRD in the repository.
   - Reconcile it with the current repository before each substantial implementation change.
2. **Complete Category page**
   - Apply the shared compact title class.
   - Keep `Skills` as a secondary heading.
   - Replace the bulleted Skill list with the two-column card grid.
   - Make homepage Category cards navigate to their Category routes.
3. **Skill pages**
   - Generate Skill routes from YAML.
   - Render Skill details and associated Work Samples.
4. **Work Sample data/content model**
   - Define only the asset fields needed for screenshots, Markdown description, code, and output.
   - Keep optional views genuinely optional.
5. **Work Sample viewer**
   - Build the shared navigation/workspace layout.
   - Add selection behavior and permanent URL integration.
   - Verify direct loads, refresh, Back, and Forward.
6. **Validation and regression**
   - Validate YAML records and relationships.
   - Build the site.
   - Check Category, Skill, sample, Blog, and docs routes.
   - Verify GitHub Pages base-URL behavior.

## 15. Change control and working agreement

This BRD is the baseline contract for the portfolio.

- The user defines business intent and approves meaningful scope changes.
- The assistant is responsible for correlating requirements, identifying technical implications, maintaining consistency, and translating intent into a simple implementation.
- Do not ask the user to repeat decisions already captured here or in the current repository.
- When a requirement is ambiguous, first inspect this document, the YAML, the relevant source files, and prior decisions. Use technical judgment for low-risk implementation details.
- Ask one concise question only when a decision materially changes the product and cannot be resolved from existing requirements or evidence.
- Before editing code, identify the actual file and current implementation. Give exact, minimal changes and avoid speculative refactoring.
- Update this BRD when an approved requirement or material design decision changes. Keep implementation status factual.
- A feature is not complete merely because code was written; verify it through the relevant build or behavior.
- Preserve settled decisions. Do not silently reintroduce rejected approaches (for example, a backend, a separate admin applet, duplicated JSON data, or a new CSS module for every page).

## 16. Decisions intentionally left for implementation-time

These details should be decided when the relevant feature is being built, not guessed now:

- Exact YAML fields and asset directory conventions for the optional Work Sample views.
- Exact route implementation strategy for preserving shared viewer state while supporting browser history and direct URLs.
- Exact tree expand/collapse persistence behavior.
- Detailed responsive behavior beyond the currently agreed two-column layouts.
- Exact validation rules for every YAML field once the complete schema is implemented.

These are implementation details, not reasons to reopen settled business requirements.
