# Personal Portfolio — CV Website

A minimalist personal portfolio website for a Full Stack Developer, built with **Vite + React + TypeScript**. All content is managed in JSON files with Vietnamese/English support, and the page can be exported to an A4 PDF directly from the browser.

## Features

- **Bilingual (VI/EN)** — switch languages instantly from the navbar; no page reload.
- **Content as config** — all CV content lives in JSON files, easy to edit without touching components.
- **PDF export** — one-click `window.print()` with print-optimized CSS:
  - A4 page size with proper margins
  - Web-only UI (navbar, language switch, export button) hidden when printing
  - Smart page breaks: section titles, project cards and timeline items never split across pages
- **Responsive** — desktop, tablet and mobile layouts (compact header, single-column grids).
- **Zero extra dependencies** — React only, plain CSS.

## Getting Started

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build
npm run preview   # preview the production build
```

## Project Structure

```
src/
├── App.tsx            # All UI components (single-file, section-based)
├── App.css            # Styles + responsive + @media print rules
├── index.css          # Design tokens (colors, fonts) + base reset
├── data/
│   ├── content.ts     # Language loader, types, default language
│   ├── en.json        # English content
│   └── vi.json        # Vietnamese content
└── main.tsx           # Entry point
```

## Editing Your CV

All content is in `src/data/en.json` and `src/data/vi.json`:

- `profile` — name, role, tagline, contact info (email, phone, GitHub, LinkedIn...)
- `about` — summary paragraphs + highlight cards
- `skillGroups` — skills grouped by category
- `experience` — work history with bullet points
- `projects` — portfolio projects with tech stack and optional links
- `education` — schools, degrees, details
- `contact` — contact section heading, message and field labels
- `ui` — navbar labels, button text and other UI strings

Both language files must keep the same structure (TypeScript types are inferred from `en.json`, so mismatches fail the build).

## Exporting PDF

1. Click **Export PDF** in the navbar.
2. In the browser print dialog, choose **Save as PDF** (A4, default margins).
3. Optionally disable **Headers and footers** to remove the browser-added title/date — the browser remembers this choice for next time.

## Customization

- **Colors / fonts**: edit design tokens in `src/index.css` (`--accent`, `--heading`, `--bg-soft`...).
- **Default language**: change `defaultLang` in `src/data/content.ts`.
