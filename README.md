# Completing clinicaltrials.gov Modernization — Concept Demo

**Concept demonstration only.** Independent policy demo (not affiliated with NIH/NLM). Every trial, sponsor, drug, site, investigator, and contact on this site is fictional. Condition names are real medical terms. Nothing here is medical advice.

Completing clinicaltrials.gov Modernization demonstrates what ClinicalTrials.gov could look like if trial data were **standardized at entry**—pairing structured vocabularies, computable eligibility criteria, live site availability, telehealth/decentralization flags, and EHR-ready data with measured evidence from today's live ClinicalTrials.gov API v2.

## What this version adds (separate build in `AG - CTGov redesign`)

- **First-60-seconds demo storytelling:** A dismissible 4-step guided walkthrough on Search, one-click demo scenario pills (`"pancreatic cancer"`, `"XR-158"`, `"HUCC"`, `Telehealth screening`), live condition-hierarchy insight callouts, and a 4-stat Executive Summary at the top of **What changed**.
- **Live EHR-import & patient-matching showcase (`#match`):**
  - One-click **Import sample EHR (FHIR)** and **Patient self-entry (no labs)** presets pinned at the top of the profile panel.
  - Real-time verdict updates on every field change, plus a one-click **washout-date demo toggle** (`10 days ago` ↔ `15 days ago`) that flips washout-blocked trials live from `Unlikely` to `Likely`.
  - Inline condition scope switcher, clickable verdict filter cards, and a **Print / share summary for doctor** packet (PDF print + copy text).
- **Telehealth & decentralized trial signals:** Structured `remote_screening`, `local_labs`, and `travel_support` fields across all 150 trials, filterable on Search and surfaced in every trial's **What to expect** and **At a glance** sections.
- **Layout & data credibility fixes:**
  - Fixed `#match` sticky panel so presets and utility actions never disappear below an inner scroll fold.
  - Fixed `#register` structured criteria table clipping and crushed site dropdowns at 1280px.
  - Upgraded the read-only **Sponsor** tab to clean static field cells with zero input truncation.
  - Fixed 3-year site performance math across all 154 sites and balanced the 5-tile grid.
  - Reorganized header navigation with a prominent **What changed vs. CT.gov** pill, a live **Saved** counter badge, and a mobile scroll-fade cue.

## Run locally

No build step or server dependencies required:
- Open `index.html` directly, or run `npx serve .` / `python -m http.server 8080`.

## Share via a link (30-second deploy options)

Because this is a pure static site (HTML/CSS/JS, zero build step, zero external requests), any static host works out of the box:

1. **Fastest (zero account setup / 15 seconds) — Netlify Drop:**
   Go to https://app.netlify.com/drop and drag the entire `AG - CTGov redesign` folder onto the page. It immediately returns a public `https://....netlify.app` link.
2. **GitHub Pages (public repo):**
   Push this folder to a new **public** GitHub repository (e.g. `Diplomatt42/clinicaltrials-2-demo`), then open **Settings → Pages → Source: GitHub Actions** (the included `.github/workflows/pages.yml` deploys automatically to `https://diplomatt42.github.io/clinicaltrials-2-demo/`).
3. **Vercel:**
   Run `npx vercel` inside this folder and follow the prompts to get a shareable `https://....vercel.app` URL.

## Tests

```bash
node --test test/*.test.mjs
node test/readability.mjs
```
