# 🛡️ Internet Positif Block Page

![Svelte](https://img.shields.io/badge/svelte_5-%23f1413d.svg?style=for-the-badge&logo=svelte&logoColor=white) ![Vite](https://img.shields.io/badge/vite_7-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/tailwind_v4-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)

An educational, responsive interface study inspired by the Indonesian Internet Positif / Trust+ access notice. Built with **Svelte 5**, **Vite 7**, and **Tailwind CSS v4**.

> This project is a simulation and is not an official government service.

## ✨ Features

- **Responsive editorial layout** — Oversized type and a signal-inspired visual panel adapt from desktop to mobile.
- **Motion with reduced-motion support** — Staggered headline entry, scroll-reactive navigation, subtle parallax, and scroll-linked section reveals respect the visitor's motion preference.
- **Dynamic domain display** — Reads the cf_site_uri query parameter when present and falls back to the current hostname.
- **Copy and navigation controls** — Copy the detected domain or return to the previous page.
- **Clear classification context** — Lists general filtering categories without claiming which category applies to the displayed domain.
- **Policy references and source links** — Presents the references included in this educational project, with links to related services.
- **Accessible interaction** — Semantic sections, focus-visible outlines, descriptive labels, and safe attributes on external links.

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Svelte](https://svelte.dev/) | 5 | UI framework with Runes ($state, $props) |
| [Vite](https://vitejs.dev/) | 7 | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | CSS foundation |
| [Lucide Svelte](https://lucide.dev/) | latest | Tree-shaken interface icons |
| DM Sans + IBM Plex Mono | — | Display/body and technical label typography |

## 📂 Project Structure

~~~
src/
├── App.svelte                          # Page structure, domain detection, and interactions
├── app.css                             # Design system, responsive layout, and motion
├── main.js                             # Svelte mount entry point
└── lib/
    └── components/
        ├── BrandSidebar.svelte         # Trust+ signal illustration
        ├── ViolationCategories.svelte  # General content classification grid
        ├── LegalBasis.svelte           # Policy reference cards
        └── AppFooter.svelte            # Source links and simulation notice
public/
└── favicon.svg                         # T+ mark
index.html                              # HTML entry, metadata, and font preconnects
~~~

## 🚀 Getting Started

~~~
npm install
npm run dev
~~~

Create a production build with npm run build, then preview it using npm run preview.

## 🔗 Domain Detection

| Scenario | URL | Displayed domain |
|---|---|---|
| Cloudflare block | ?cf_site_uri=https://blocked.com | blocked.com |
| Invalid URI fallback | ?cf_site_uri=some-string | some-string |
| No parameter | localhost:5173 | localhost |

## ⚖️ Legal References

The interface retains example references to UU No. 19/2016 and Permenkominfo No. 5/2020. Confirm current official regulations before using or adapting this content for a real service.

## 📜 License

This project is for **educational and simulation purposes only**.
