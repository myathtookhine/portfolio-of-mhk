# Myat Htoo Khaing — portfolio

The portfolio of Myat Htoo Khaing, a UI/UX and product designer in Bangkok who also writes the front end. It has case
studies, smaller projects, work experience and a resume, in English, Burmese and Thai.

**Live site:** https://myathtookhine.github.io/portfolio-of-mhk/

## What is in it

- Case studies: Axtra POS, Delivery & Warehouse Logistics, and Smart Energy Management
- A documented [design system](https://myathtookhine.github.io/portfolio-of-mhk/design-system) for the site itself
- Light and dark themes, following the time of day until the visitor picks one
- Keyboard access and reduced-motion support

## Stack

React 19, TypeScript, Vite and Tailwind CSS 4, with React Router. Hosted on GitHub Pages.

## Run it

```
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run lint
npm run deploy   # build and publish to the gh-pages branch
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/data` | All text: profile, projects, experience, skills, interface labels |
| `src/sections` | The sections of the home page |
| `src/pages` | Home, case study, design system and 404 pages |
| `src/index.css` | Design tokens, both themes and shared component styles |
| `public/resume` | The resume PDF |

Text typed as `Localized` needs `en`, `my` and `th`. Each case study in `src/data/projects.ts` gets its own page
automatically.

## Analytics (GA4)

Paste the measurement ID from **GA4 › Admin › Data streams › web stream** into
`.env.production`:

```
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Then `npm run deploy`. Rules of the setup, all in [`src/analytics.ts`](src/analytics.ts):

- gtag.js loads only in production builds that have a valid ID, so `npm run dev`
  never touches the real property — it logs every hit to the console instead.
  Use `.env.local` for a separate test property.
- Page views are sent by hand (`usePageView`), because gtag's own `page_view`
  fires once per load and this is a single-page app. Route changes and the
  correct per-case-study title are handled by the hook.
- Event names live in one `EventName` union, so they stay consistent:

| Event | Sent when | Params |
| --- | --- | --- |
| `cv_download` | résumé PDF download | `placement`: nav, hero, contact |
| `contact_click` | email, phone, LinkedIn, GitHub | `channel`, `placement` |
| `case_study_click` | featured card or prev/next | `slug`, `placement` |
| `project_modal_open` | "other project" card | `slug`, `title` |
| `project_link_click` | live/external project link | `project`, `link`, `placement` |
| `certificate_click` | certificate link in Skills | `title`, `place` |
| `image_zoom` | screenshot opened in the viewer | `project`, `image` |
| `nav_click` | navbar or hero CTA | `section`, `placement` |
| `section_view` | a section is read (once per visit) | `section` |
| `language_change` | EN, မြန်မာ, ไทย switch | `language` |
| `theme_change` | light/dark switch | `theme` |

In GA4, mark `cv_download` and `contact_click` as key events
(**Admin › Events**) to see them as conversions, and register the params above
as custom dimensions (**Admin › Custom definitions**) if you want to break
reports down by them.
