# OKY WebCraft

One-page website for OKY WebCraft, a small web, design and video studio in Rabat, Morocco.

Live: https://oky-webcraft.vercel.app/

## What it is

- A single landing page with sections for services, selected work, process, about and contact, plus separate privacy policy and terms of service pages.
- English, French and Arabic (right to left), with `lang` and `dir` set on `<html>`.
- Light and dark themes that follow the system and remember the visitor's choice.
- A contact form that sends through Formspree, with validation, a spam honeypot and clear success and error states, plus a direct WhatsApp link.
- Pieces marked "Studio sample" in the work section are concept pieces made by the studio, not client work.

## Stack

React 19, Vite, Tailwind CSS v4 (tokens in `@theme`), React Router (legal pages only, lazy loaded), i18next, Vitest and React Testing Library, ESLint, GitHub Actions, Vercel.

## Run it locally

```bash
npm install
cp .env.example .env.local   # add your Formspree form id
npm run dev                  # http://localhost:5173
npm test                     # unit and component tests
npm run lint
npm run build && npm run preview
```

Without `VITE_FORMSPREE_ID`, the form still validates and then asks visitors to use WhatsApp or email.

## Project structure

```
src/
  components/   header, footer, switches, icons
  sections/     hero, services, work, process, about, contact
  pages/        home, legal pages, 404
  locales/      en.json, fr.json, ar.json
  data/         contact details and work items
  lib/ hooks/   theme, contact form helpers, scroll spy, page metadata
  test/         Vitest tests
```
