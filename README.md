# Internet Positif Block Page

![Svelte](https://img.shields.io/badge/svelte_5-%23f1413d.svg?style=for-the-badge&logo=svelte&logoColor=white) ![Vite](https://img.shields.io/badge/vite_7-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/tailwind_v4-%2306B6D4.svg?style=for-the-badge&logo=tailwindcss&logoColor=white)

An educational, responsive interface study inspired by the Indonesian Internet Positif / Trust+ access notice. The project uses Svelte 5, Vite 7, and Tailwind CSS v4.

> This project is a simulation and is not an official government service.

## Features

- The editorial layout pairs oversized type with a signal-inspired visual panel and adapts to desktop and mobile screens.
- The page uses staggered headline entry, scroll-reactive navigation, subtle parallax, and scroll-linked section reveals. These effects respect the visitor's motion preference.
- When present, the cf_site_uri query parameter supplies the domain; otherwise, the page uses the current hostname.
- Visitors can copy the detected domain or return to the previous page.
- The page lists general filtering categories and does not identify a category for the displayed domain.
- It includes this educational project's policy references and links to related services.
- Semantic sections, focus-visible outlines, descriptive labels, and safe external-link attributes support accessible interaction.

## Tech stack

| Technology | Version | Purpose |
|---|---|---|
| [Svelte](https://svelte.dev/) | 5 | UI framework with Runes ($state, $props) |
| [Vite](https://vitejs.dev/) | 7 | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | CSS foundation |
| [Lucide Svelte](https://lucide.dev/) | latest | Tree-shaken interface icons |
| DM Sans + IBM Plex Mono | — | Display/body and technical label typography |

## Project structure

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
        └── AppFooter.svelte            # Government and reporting links
public/
└── favicon.svg                         # T+ mark
index.html                              # HTML entry, metadata, and font preconnects
~~~

## Getting started

~~~
npm install
npm run dev
~~~

Run npm run build to create a production build. Then run npm run preview to view it.

## Domain detection

| Scenario | URL | Displayed domain |
|---|---|---|
| Cloudflare block | ?cf_site_uri=https://blocked.com | blocked.com |
| Invalid URI fallback | ?cf_site_uri=some-string | some-string |
| No parameter | localhost:5173 | localhost |

## Legal references

The interface includes example references to UU No. 19/2016 and Permenkominfo No. 5/2020. Confirm current official regulations before using or adapting this content for a real service.

## License

This project is for educational and simulation purposes only.
