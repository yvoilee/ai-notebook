# VitePress GitHub Pages Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the existing Markdown knowledge base into a searchable Chinese documentation site deployed to `https://yvoilee.github.io/ai-notebook/`.

**Architecture:** VitePress reads Markdown directly from the repository root, with a learning homepage and explicit navigation for the 11-part Agent paradigm series and two research reports. A GitHub Actions workflow builds `.vitepress/dist` on Node 22 and publishes it through the official GitHub Pages actions.

**Tech Stack:** VitePress 1.6.x, Node.js 22, npm, GitHub Actions, GitHub Pages, Playwright browser verification.

**Spec:** `docs/superpowers/specs/2026-12-08-vitepress-github-pages-design.md`

## Global Constraints

- Keep the existing Markdown files as the content source; do not duplicate or relocate the learning documents.
- Set the VitePress base to `/ai-notebook/` and the local search provider to `local`.
- Exclude only `README.md`, `CLAUDE.md`, and `docs/**` from published source; hidden directories and dependencies remain excluded by default.
- Preserve the untracked `CLAUDE.md`; do not edit or delete it.
- Do not add a backend, analytics, comments, a custom theme package, or a search service.
- Do not commit, push, enable Pages, or change GitHub settings without separate user confirmation.

## Review Focus

- Project Pages base: asset and navigation URLs must work below `/ai-notebook/`, not only at `/`; Task 3 tests the production preview at that path.
- Chinese filenames and search terms: Chinese routes and full-text queries must work without renaming source files; Tasks 1 and 3 verify generated routes and the query `上下文`.
- Excluded development documents: the existing design-spec link must not become a dead public link; Task 1 changes only that link and relies on VitePress dead-link checking.
- Long tables and ASCII diagrams: narrow screens must not create whole-page horizontal scrolling; Task 3 checks the learning map at 375 px width.
- Deployment permissions and artifact path: the workflow must grant only Pages-required permissions and upload `.vitepress/dist`; Task 2 pins these values.

---

### Task 1: VitePress Site and Learning Homepage

**Files:**
- Create: `package.json`
- Create: `package-lock.json`
- Create: `.vitepress/config.mts`
- Create: `index.md`
- Modify: `.gitignore`
- Modify: `agent-paradigms/README.md:9`

**Interfaces:**
- Consumes: Existing root research reports and `agent-paradigms/README.md` plus chapters `01` through `11`.
- Produces: `npm run docs:dev`, `npm run docs:build`, and `npm run docs:preview`; production output in `.vitepress/dist`; public routes under `/ai-notebook/`.

- [x] **Step 1: Write the failing scaffold check**

Run:

```bash
test -f package.json && test -f .vitepress/config.mts && test -f index.md
```

Expected: FAIL because none of the three files exists.

- [x] **Step 2: Create the minimal VitePress scaffold**

Create `package.json` as a private ES-module package with these scripts:

```text
docs:dev     vitepress --host 127.0.0.1
docs:build   vitepress build
docs:preview vitepress preview --host 127.0.0.1
```

Run `npm install --save-dev vitepress@^1.6.4` to create the dependency and lockfile. Add `node_modules/`, `.vitepress/cache/`, and `.vitepress/dist/` to `.gitignore` without removing existing entries.

- [x] **Step 3: Configure navigation, Chinese search, and source exclusions**

In `.vitepress/config.mts`, export `defineConfig` with:

- `lang: 'zh-CN'`, title `AI 学习与实践`, and `base: '/ai-notebook/'`.
- `srcExclude: ['README.md', 'CLAUDE.md', 'docs/**']`.
- Top navigation for the learning map, the main research report, and `https://github.com/yvoilee/ai-notebook`.
- An `/agent-paradigms/` sidebar containing the learning map followed by all 11 chapters in numeric order, using the existing titles and filenames; a fallback research sidebar linking both root reports.
- Local search with `Intl.Segmenter('zh-CN', { granularity: 'word' })` as the MiniSearch tokenizer so Chinese terms and English terms are both segmented. Filter empty segments.
- Chinese labels for the outline and previous/next footer, plus the existing GitHub repository as the sole social link.

- [x] **Step 4: Create the learning homepage and repair the excluded link**

Create `index.md` using VitePress home layout. The hero links `开始学习` to `/agent-paradigms/README` and `研究报告` to `/开源-Agent-Harness-项目梳理-2026-08`; three features describe paradigm-based learning, source-backed analysis, and practical exercises.

Change only the design-spec link in `agent-paradigms/README.md` to `https://github.com/yvoilee/ai-notebook/blob/main/docs/superpowers/specs/2026-08-30-agent-paradigms-learning-series-design.md`. Preserve the displayed filename and surrounding text.

- [x] **Step 5: Build and verify static routes**

Run: `npm run docs:build`

Expected: PASS with VitePress dead-link checking enabled. Verify these files exist:

```bash
test -f .vitepress/dist/index.html
test -f .vitepress/dist/agent-paradigms/README.html
test -f '.vitepress/dist/AI_AGENT_HARNESS_开源项目重筛与研究路线.html'
test -f '.vitepress/dist/开源-Agent-Harness-项目梳理-2026-08.html'
find .vitepress/dist/agent-paradigms -name '[0-9][0-9]-*.html' | wc -l
```

Expected chapter count: `11`.

### Task 2: GitHub Pages Deployment and Repository Instructions

**Files:**
- Create: `.github/workflows/deploy-pages.yml`
- Create: `README.md`

**Interfaces:**
- Consumes: Task 1's `npm ci`-compatible lockfile, `npm run docs:build`, and `.vitepress/dist` output.
- Produces: A `main`-branch and manually triggered Pages workflow; local development and manual Pages setup instructions.

- [x] **Step 1: Write the failing deployment-file check**

Run: `test -f .github/workflows/deploy-pages.yml`
Expected: FAIL because the workflow does not exist.

- [x] **Step 2: Add the Pages workflow**

Create `.github/workflows/deploy-pages.yml` with:

- Triggers on pushes to `main` and `workflow_dispatch`.
- `contents: read`, `pages: write`, and `id-token: write` permissions.
- A `pages` concurrency group with `cancel-in-progress: true`.
- A build job using `actions/checkout@v4`, `actions/setup-node@v4` with Node 22 and npm cache, `npm ci`, `npm run docs:build`, `actions/configure-pages@v5`, and `actions/upload-pages-artifact@v3` with `path: .vitepress/dist`.
- A deploy job that needs build, uses the `github-pages` environment, and runs `actions/deploy-pages@v4`; expose `steps.deployment.outputs.page_url` as the job URL.

- [x] **Step 3: Document local use and publishing**

Create a concise Chinese `README.md` linking the intended site and learning map. Document `npm install`, `npm run docs:dev`, `npm run docs:build`, and `npm run docs:preview`. State that deployment starts after merging to `main`, and first-time setup requires Settings → Pages → Build and deployment → Source → GitHub Actions.

- [x] **Step 4: Verify deployment inputs without publishing**

Run:

```bash
npm ci
npm run docs:build
rg -n 'branches:.*main|workflow_dispatch|pages: write|id-token: write|path: \.vitepress/dist|actions/deploy-pages@v4' .github/workflows/deploy-pages.yml
git diff --check
```

Expected: build PASS, every workflow value found, and no whitespace errors. Do not run the workflow remotely.

### Task 3: Production Browser Acceptance

**Files:**
- Test: `index.md`
- Test: `.vitepress/config.mts`
- Test: generated files in `.vitepress/dist/`

**Interfaces:**
- Consumes: Tasks 1–2 and the production preview served by `npm run docs:preview -- --port 4173`.
- Produces: Verified desktop/mobile navigation, Chinese search, and project-base behavior; no additional production files.

- [x] **Step 1: Start the production preview**

Run `npm run docs:preview -- --port 4173` in the background and open `http://127.0.0.1:4173/ai-notebook/` with the browser-testing tooling.

Expected: HTTP success with the `AI 学习与实践` hero; no browser console errors.

- [x] **Step 2: Verify learning navigation and Chinese routes**

In the browser, click `开始学习`, confirm the learning map loads below `/ai-notebook/`, count 11 numbered chapter links in the sidebar, and open `05-上下文装配压缩与外置`. Return to the main research report through navigation and confirm its Chinese URL renders correctly.

Expected: all pages render their real content, internal assets load, and no link escapes the `/ai-notebook/` base.

- [x] **Step 3: Verify search and mobile layout**

Search for `上下文` and confirm the context-compaction chapter appears in results and opens successfully. At a 375 × 812 viewport, reopen the home page and learning map, test the mobile navigation, and assert `document.documentElement.scrollWidth <= window.innerWidth` on both pages.

Expected: Chinese search returns the correct chapter, mobile navigation works, and neither page has whole-page horizontal overflow.

- [x] **Step 4: Run final verification and inspect scope**

Stop the preview server. Run `npm run docs:build`, `git diff --check`, and `git status --short`.

Expected: build PASS; only the planned site files, design/plan documents, and the pre-existing untracked `CLAUDE.md` are present. Report that remote deployment was not run and list the remaining push/Pages setup steps.
