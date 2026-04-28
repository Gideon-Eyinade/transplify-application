# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev        # Start dev server (Vite HMR with polling enabled)
npm run build      # Production build
npm run generate   # Static site generation
npm run preview    # Preview production build locally
npm run postinstall # Run nuxt prepare (auto-runs after npm install)
```

No test runner or linter is currently configured.

## Architecture Overview

**Nuxt 3 SPA** (SSR disabled) — a transportation and logistics marketing/booking site for Transplify. Vue 3 Composition API with `<script setup lang="ts">` throughout.

### Routing (file-based via `pages/`)

- `/` — Landing page (main marketing page with hero, features, reviews, stats)
- `/charter/` — Charter bus services (sub-pages: `coaster-bus`, `danfo-bus`, `hiace-bus`)
- `/chart/` — Chart service page
- `/become-a-rider` — Driver onboarding
- `/invest` — Investment opportunities
- `/contact-us`, `/faq`, `/blogs` — Informational pages
- `/dashboard/booking`, `/dashboard/cart` — User dashboard pages

### Layouts

- `default.vue` — Main layout with Navbar/Footer and mobile hamburger menu (breakpoint: 1200px)
- `dashboard.vue` — Dashboard-specific layout

### Component Organization

Components live in `components/` under feature folders (`general/`, `index/`, `invest/`, `rider/`). Auto-imported globally with `pathPrefix: false` — use component names directly without path prefixes.

### Styling

- **SCSS + scoped CSS** — Global styles in `assets/styles/index.scss` and `assets/styles/main.css`
- **Custom font**: General Sans loaded from `assets/fonts/GeneralSans/`
- **Google Fonts**: Lato (primary body), Lexend (headings), Inter
- **Brand colors**: Primary `#113768` (dark blue), Accent `#ef9137` (orange), Background `#fdf9f3` (cream)
- **Responsive breakpoints**: 1200px (tablet/mobile), 700px (small mobile)

### External Integrations

- **Supabase** — Backend (credentials in `.env`)
- **Cloudinary** — Image/video CDN hosting (URLs hardcoded in templates)
- **WhatsApp** — Booking CTAs link to `wa.me/+2347068105824`

### State Management

No Pinia/Vuex — local component state only via `ref()` and `computed()`. Animation state (counters, word rotation, intersection observers) managed in `onMounted` lifecycle hooks.