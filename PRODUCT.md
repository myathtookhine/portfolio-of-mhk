# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary (Full-time hiring):** Recruiters and hiring managers in Bangkok (on-site/hybrid) or remote teams evaluating Myat Htoo Khaing for Senior UI/UX Designer or Product Designer roles. They want quick proof of craft, clear case studies, real outcomes, and easy access to the resume and contact details.
- **Co-primary (Freelance / contract):** Founders, product owners, and small teams looking for contract/freelance help—including teams who built an app with AI that does not feel right yet and need a product designer who can refine UX, flows, and ship working frontend code.

## Product Purpose

Showcase Myat Htoo Khaing's 9+ years of web and product design experience (6+ years in UI/UX), documented case studies, frontend capability, and resume—making it easy for hiring managers and freelance clients to evaluate fit and reach out via email, phone, LinkedIn, or GitHub.

Success means qualified visitors understand the work, read case studies, download the resume (`cv_download`), or initiate contact (`contact_click`).

## Positioning

A dual-angle position tailored to both audiences:
- **Hiring angle:** Enterprise, POS, logistics, hotel management, and merchant product designer who goes from user flows and wireframes to responsive, shipped frontend code (React, TypeScript, Tailwind) and design systems.
- **Freelance angle:** Design-led builder who fixes AI-built apps that do not feel right—turning sketches and ideas into fast, clear prototypes and production apps using AI agents plus human design judgment.

## Operating Context

- Hosted on GitHub Pages at `https://myathtookhine.github.io/portfolio-of-mhk/` (React 19, TypeScript, Vite, Tailwind CSS 4, React Router).
- Reviewed in desktop and mobile browsers by recruiters scanning quickly, hiring managers reading case studies in depth, and freelance clients evaluating responsiveness and craft directly in the live site.
- Companion artifact: downloadable PDF resume at `public/resume/Myat-Htoo-Khaing-Resume.pdf`.

## Capabilities and Constraints

- **Languages:** All `Localized` content must stay available in English (`en`), Burmese (`my`), and Thai (`th`).
- **Case studies & projects:** Dedicated detail pages generated from `src/data/projects.ts` (`axtra-pos`, `delivery-warehouse-logistics`, `smart-energy-management`) plus smaller projects opening in a modal (`otherProjects`).
- **Documented craft:** Live `/design-system` page for the site itself, serving as proof of design-system discipline.
- **Theming:** Light and dark themes following the time of day until the visitor chooses manually.
- **Analytics:** Production-only GA4 tracking (`src/analytics.ts`) with consistent `EventName` events (`cv_download`, `contact_click`, `case_study_click`, `project_modal_open`, `project_link_click`, `certificate_click`, `image_zoom`, `nav_click`, `section_view`, `language_change`, `theme_change`). Dev runs log to console and never pollute production GA4.
- **Constraint:** Do not fabricate metrics, testimonials, pricing, or deployment claims.

## Brand Commitments

- **Identity:** Myat Htoo Khaing — Product Designer / UI/UX Designer & Frontend Developer, based in Bangkok (GMT+7).
- **Voice:** Direct, honest, practical, and free of inflated marketing buzzwords.
- **Availability:** Open to full-time (on-site or hybrid in Bangkok, or remote), contract, and freelance work.
- **Contact channels:** `myathtookhine@gmail.com`, `+66 80 414 8062`, LinkedIn (`linkedin.com/in/myat-htoo-khaing-084242b3`), GitHub (`github.com/myathtookhine`).

## Evidence on Hand

- **Case studies & assets:** `src/data/projects.ts`, `src/assets/projects/*` (`Axtra POS` used at 10+ restaurants in Yangon; `Delivery & Warehouse Logistics` React prototypes; `Smart Energy Management` 2-week client-accepted redesign with AI prototyping).
- **Smaller projects:** Museum management system, gold shop system, e-ticketing console, hotel booking system, and PonSarYay (live at `https://ponsaryay.pages.dev`).
- **Resume:** `public/resume/Myat-Htoo-Khaing-Resume.pdf`.
- **Experience & skills:** `src/data/experience.ts`, `src/data/skills.ts`, `src/data/profile.ts`, `src/data/ui.ts`.
- **Live design system:** `src/pages/DesignSystem.tsx`.

## Product Principles

1. **Evidence over claims:** Lead with real products, shipped constraints, and concrete outcomes rather than vague slogans.
2. **Design and code together:** Demonstrate craft through both the case studies and the live engineering quality of the portfolio itself.
3. **Clear for both readers:** Let recruiters skim quickly (stats, resume, contact) while letting hiring managers and clients dig into detailed flows and screenshots.
4. **Inclusive multilingual parity:** Treat English, Burmese, and Thai as first-class reading experiences, not afterthoughts.

## Accessibility & Inclusion

- Maintain full keyboard navigation with visible focus indicators across all links, buttons, modals, and image viewers.
- Maintain `prefers-reduced-motion` compliance and WCAG AA text contrast in both light and dark themes.
- Preserve script-appropriate typography/leading adjustments for Burmese and Thai reading comfort.
