# 🛡️ Internet Positif Block Page

![Svelte](https://img.shields.io/badge/svelte_5-%23f1413d.svg?style=for-the-badge&logo=svelte&logoColor=white) ![Vite](https://img.shields.io/badge/vite_7-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/tailwind_v4-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)

A modern, responsive recreation of the Indonesian "Internet Positif" / Komdigi Trust+ block page, built with **Svelte 5**, **Vite 7**, and **Tailwind CSS v4**.

## ✨ Features

- **📱 Fully Responsive** — Mobile-first stacked layout → Desktop split-screen with branding sidebar.
- **🌙 Dark Mode** — Auto-detects system color scheme (Light / Dark).
- **🪟 Glassmorphism UI** — Ambient gradient glow background with frosted-glass cards and backdrop blur.
- **🎬 Entrance Animations** — Staggered `fly` transitions via Svelte's built-in transition system.
- **⚡ Dynamic Content** — Auto-detects blocked domain via `?cf_site_uri=` query parameter, displays locale-aware date/time.
- **🎨 Premium Visuals** — Custom T+ shield logo (SVG with gradients & drop shadow), `lucide-svelte` icons, Figtree typography.
- **♿ Accessible** — Semantic HTML, `aria-label` attributes, `rel="noopener noreferrer"` on external links.
- **⚖️ Legal Info** — References to UU ITE No. 19/2016 and Permenkominfo No. 5/2020.

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Svelte](https://svelte.dev/) | 5 | UI framework with Runes (`$state`, `$props`) |
| [Vite](https://vitejs.dev/) | 7 | Build tool & dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Utility-first CSS (via `@tailwindcss/vite`) |
| [Lucide Svelte](https://lucide.dev/) | latest | Icon library (tree-shaken per-icon imports) |

## 📂 Project Structure

```
src/
├── App.svelte                          # Main layout & page logic
├── app.css                             # Tailwind imports & CSS variables
├── main.js                             # Svelte mount entry point
└── lib/
    └── components/
        ├── BrandSidebar.svelte         # Red sidebar with T+ logo
        ├── ViolationCategories.svelte  # 6-category violation grid
        ├── LegalBasis.svelte           # Legal references cards
        └── AppFooter.svelte            # Footer with external links
public/
└── favicon.svg                         # T+ shield logo (gradient SVG)
index.html                              # HTML entry with preloads
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔗 Domain Detection

The page automatically detects which domain is blocked:

| Scenario | URL | Displayed Domain |
|---|---|---|
| Cloudflare block | `?cf_site_uri=https://blocked.com` | `blocked.com` |
| Invalid URI fallback | `?cf_site_uri=some-string` | `some-string` |
| No parameter | `localhost:5173` | `localhost` |

## 📜 License

This project is for **educational and simulation purposes only**.