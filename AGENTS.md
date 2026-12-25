# AGENTS.md

This file provides guidance for AI coding assistants working in the `Learn` repository.

## Project Purpose

`Learn` is a knowledge base and product documentation portal built with **VitePress**. It organizes content into three primary pillars:

1. **Documentation (`/docs/`)**: Product guides, architecture notes, and hands-on deployment records (e.g., `sing-box`).
2. **Training (`/training/`)**: Structured training courses, workshops, and labs.
3. **Q&A (`/qa/`)**: Frequently asked questions, troubleshooting guides, and solutions.

## Tech Stack & Commands

- **Framework**: VitePress (`vitepress` v2 alpha) with TypeScript (`docs/tsconfig.json`, ESM `"type": "module"`)
- **Plugins**: `vitepress-plugin-llms`
- **Package Manager**: `pnpm`
- **Base Path**: `/` (custom domain `https://learn.zzxwzj.com/` on GitHub Pages)
- **Local Dev**: `pnpm docs:dev`
- **Production Build**: `pnpm docs:build`
- **Preview Build**: `pnpm docs:preview`

Always run `pnpm docs:build` after making changes to verify there are no broken links, invalid frontmatter, or build errors.

## Internationalization (i18n)

- **Default language**: English (stored in `docs/en-us/`, with full paths preserved, e.g., `/en-us/cloud-native/`, `/en-us/cloud-native/sing-box/server`).
- **Chinese language**: Simplified Chinese (served from `docs/zh-cn/`, e.g., `/zh-cn/cloud-native/`, `/zh-cn/cloud-native/sing-box/server`).
- **Cloud Native Items**: Category products use `{group}/{item}/filename` routes, for example `/cloud-native/docker/ubuntu` and `/zh-cn/cloud-native/docker/ubuntu`.
- Every new page, product module, training guide, or Q&A entry **must** have both an English version under `docs/en-us/` and a corresponding Chinese version under `docs/zh-cn/`.
- Keep navigation, sidebars, and home page cards synchronized across both `en-us` (English) and `zh-cn` locales in `docs/_data/navigation.ts` and `docs/_data/home.ts`.

## Category-First Architecture

Top-level navigation, home page cards, and group pages are organized directly by technology category in `docs/_data/categories.ts`:

1. **Cloud Native / 云原生** (`/en-us/cloud-native/`, `/zh-cn/cloud-native/`)
2. **.NET** (`/en-us/dotnet/`, `/zh-cn/dotnet/`)
3. **Vue** (`/en-us/vue/`, `/zh-cn/vue/`)

Each category contains three ordered pillars: **Documentation**, **Training**, and **Q&A**.

- `docs/_data/categories.ts` is the single `const` source of truth for categories, icons, main product `products`, and detail `sections`.
- **Home & Category Pages**: Both the home page (`ResourceCards.vue`) and category landing pages (`ModuleDirectory.vue`) reuse `InfoCard.vue` (icon + title + subtitle, shadow-only without borders, title underline on hover). Category pages display main product items only (`products`).
- **Detail Page Sidebar**: Every item detail page's sidebar renders the parent category link (`SidebarCategoryLink.vue` with category icon and enlarged bold label, without arrow characters) above collapsible `Documentation`, `Training`, and `Q&A` groups (`collapsed: false`).

## Styling Conventions

- `docs/.vitepress/theme/styles.css` holds only modular imports for theme tokens, layout overrides, and search backdrop styling.
- Component-specific styles **must** live inside each Vue SFC's `<style scoped>` block (matching `vite/docs` conventions).

## Directory Structure

```text
docs/
├── tsconfig.json               # Strict TypeScript config for docs & theme
├── _data/
│   ├── categories.ts           # Single source of truth for categories, icons, and items
│   ├── home.ts                 # Bilingual hero, footer, and derived category cards
│   └── navigation.ts           # Bilingual category nav & detail sidebars (derived)
├── public/
│   └── logo.webp               # Site logo & favicon
├── .vitepress/
│   ├── config.ts               # Site config, cleanUrls, sitemap, plugins, locales
│   └── theme/
│       ├── index.ts            # Custom theme entry (mounts SidebarCategoryLink & global Footer)
│       ├── styles.css          # Modular CSS entry (imports styles/tokens, layout, search)
│       ├── styles/
│       │   ├── tokens.css      # Theme palette, layout width & sidebar width tokens
│       │   ├── layout.css      # Header alignment and full-width containers
│       │   └── search.css      # Translucent local search backdrop
│       ├── components/
│       │   ├── InfoCard.vue            # Shared icon + title + subtitle card (Home & Category)
│       │   ├── LazyIcon.vue            # Lazy-loaded icon with pulse placeholder & fallback
│       │   ├── ModuleDirectory.vue     # Category page with ambient frosted-glass icon header
│       │   └── SidebarCategoryLink.vue # Enlarged category link at top of detail sidebar
│       └── landing/            # Modular home page components
│           ├── Layout.vue
│           ├── Hero.vue
│           ├── ResourceCards.vue
│           └── Footer.vue      # Global footer (Resources with official links + Social)
├── en-us/                      # English content with full /en-us/ paths
│   ├── index.md                # English home page
│   ├── cloud-native/
│   │   ├── index.md            # Category landing page
│   │   └── <item>/             # Item directory ({group}/{item}/filename)
│   ├── dotnet/
│   └── vue/
└── zh-cn/                      # Chinese mirror of all sections
    ├── index.md
    ├── cloud-native/
    ├── dotnet/
    └── vue/
```

## Authoring Conventions

- **Single Source of Truth**: `docs/_data/categories.ts` defines the canonical `categories` `const` list. Both `docs/_data/home.ts` and `docs/_data/navigation.ts` derive from it automatically.
- **Detail Page Sidebar Navigation**: Keep the item detail sidebar flat for the current content set. `SidebarCategoryLink.vue` renders the parent category link and the active item icon/title above the page links.
- **Styling Conventions**: Global overrides must be organized into focused files under `docs/.vitepress/theme/styles/` with clear comments; component-specific styles live in each Vue SFC's `<style scoped>`.
- **Local Component Imports**: Import `ModuleDirectory.vue` locally via `<script setup>` in pages that need it rather than registering it globally in `theme/index.ts`.
- **Links in Vue Components**: Always wrap internal paths with VitePress `withBase()` so links work properly regardless of `base` configuration.
- **Links in Markdown**: Use root-relative paths without the `/learn` prefix and preserve the locale prefix (e.g., `/en-us/cloud-native/sing-box/server` or `/zh-cn/cloud-native/sing-box/server`), as VitePress prepends `base` automatically.
- **External Product Cards**: For cards that link to another documentation domain, omit `iconUrl`/`icon`, set `external: true`, and preserve `target="_blank"` behavior through `InfoCard.vue`. External links must use the canonical public domain.
- **Security**: Never commit real server IPs, private keys, or production credentials in example configs. Use placeholders (e.g., `<YOUR_SERVER_IP>`) or clearly marked example values.
