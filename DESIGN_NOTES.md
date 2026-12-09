# Design notes: OpenRegistry pilot V2

V2 turns the project's draft list of recommended changes (14 November 2026) into working features, and scores each one
against ClinicalTrials.gov as it works today. V1's notes follow below, unchanged, as the record of the earlier version.

## What V2 is for

The grant proposal argues that the registry's data, not its website, is what holds back trial matching, EHR linkage and
embedded trials. V2 is built to make that argument concrete to staff: every recommendation that software can show is a
page someone can click, and the "What changed" scorecard says plainly what the registry already does.

## Recommendation → feature

| Rec. | Feature | Notes |
|---|---|---|
| 1.2 | 30-day confirmation cycle: Confirmed (≤30 days), Overdue (31–90), Unverified (>90 or never) | Replaces V1's 90-day / 12-month badges. Closed trials have no duty and show a neutral "Closed record". |
| 1.3 | Every open site has a named contact with phone or email | Enforced by validation; a missing contact is an entry error, not a display state. |
| 1.4 | Contact check result per site; "Report a problem" dialog | Reports are saved on the device and shown in the record's history. |
| 1.5 | Slots and waitlist per site | "Count sites with an open waitlist" search option. |
| 1.6 | Site registry (154) and investigator registry (371) with persistent IDs; site and investigator pages; spelling variants resolve to the ID | Site performance (Tier 5) with small numbers suppressed. |
| 2.1, 2.5 | Criteria rows from a shared library of 98 concepts; library page with usage counts | Protocol wording is kept beside every row. |
| 2.2 | Complete-criteria attestation with protocol version | Unattested records are flagged on the record. |
| 2.3 | Stage/setting, line of therapy, biomarker coded and filterable; illustrative ICD-10 crosswalk | Only ICD-10 categories I am confident of are listed. |
| 2.4 | 72 drugs, each one entry with all codes | Unchanged from V1 in design. |
| 3.1 | FHIR and CDISC USDM mapping table | Illustrative; not reviewed by HL7 or CDISC. |
| 3.2 | "Load sample protocol" fills record, sites and criteria | The protocol JSON is shaped after USDM, not a valid USDM document. |
| 3.3 | Schedule: duration, visits, hours, overnight stays, procedures | Shown to patients as time commitment. |
| 3.4 | Change feed derived from dated fields | No separate event log is stored. |
| 3.5 | Other-registry IDs and publications | All fictional and marked "demo". |
| 3.6 | Validation rules with errors and warnings; submit is blocked on errors | All 150 records pass with zero errors (tested). |
| 4.1 | Per-sponsor compliance dashboard | Computed from the same dated fields. |
| 5 | Expanded access (4 programs), core outcome codes, saved-search alerts (mock) | |

Not built, because they are policy: shorter legal update deadlines (1.1) and enforcement (4.2–4.4). The scorecard lists
4.2–4.4 as "not shown" and says the dashboard supplies the evidence enforcement would need.

## Judgment calls in V2

1. **150 trials, not 159.** The request said "another 123" and "so the total is 150". V1 had 36, so 114 new trials reach
   150. I treated the total as the goal.
2. **No guided tour.** The scorecard does that job: every row links to the working feature. A tour can be added later.
3. **Scorecard first** on "What changed", grouped by the tiers in the recommended-changes list, with the recommendation
   number and the draft "who can act" tag on each row.
4. **The registry gets credit where it is due.** Measuring showed that none of 3,000 sampled Recruiting studies lacked a
   recruiting site, so validation of status against sites is marked "Partial", not "No". Record history, expanded
   access listings, publication links and record upload are also credited.
5. **A real hospital is named once.** The site-spelling finding counts how one real cancer center's name is written in
   the live registry. That is a measured fact about public data. No demo data uses the name.
6. **Deadlines are demo settings.** The 30-day cycle, the 21-day registration grace period and the 12-month results
   deadline are parameters of the demo. The compliance page says they are not statements of current law, because the
   recommended-changes list flags those details as still to be verified.
7. **Contacts.** Phone numbers use the reserved 555-01xx range and emails use example.org. Tests enforce both.
8. **Invented names were checked against the live registry** (`tools/check_names.py`): 72 drug names and codes, 50
   sponsors, 154 sites. Collisions were renamed (for example a brand, a CAR-T code, one sponsor and a study acronym).
   Background care is described by class ("platinum-based chemotherapy"), never by real drug name. Standard instruments
   (for example NYHA class, RECIST, PHQ-9) keep their real names.
9. **Who wrote the data.** Six Opus subagents each wrote 19 trials against `tools/AUTHORING.md`, and a seventh added V2
   fields to the original 36. Each batch had to pass `tools/check_batch.mjs`. I then audited every proper noun and
   drug-like word across all text and read all titles before publishing.
10. **Site contacts for principal investigators.** Where an original trial named a PI as the contact, that person is also
    the site's investigator of record with one ID across sites.
11. **Pregnancy trial.** The maternal RSV vaccine trial requires pregnancy, so that one criterion carries its own plain
    sentence; the generic template would have read oddly.
12. **Expanded access status** shows as "Available", since "Recruiting" is the wrong word for a program that is not a
    trial.
13. **Results pages are paged** (25 at a time) now that searches can return about 100 trials.
14. **V1 is preserved three ways:** the `v1/` folder, the `v1` branch, and its own private artifact. Tag pushes are
    blocked in this environment, so a branch is used.
15. **Separate browser storage for V2** (`openregistry.demo.v2`), so V1 and V2 saved items do not mix.
16. **Native `<dialog>`** for "Report a problem": opened with `showModal()`, closed by its form buttons or Escape, with
    a light-dismiss fallback where `closedby` is not supported.

---

# V1 design notes (archived): OpenRegistry, Version B (“Structured Registry”)

## Thesis
The FAS memo (Seliger & Stillman, 2025) describes ten doctors who searched for the same patient and got ten different
lists back. ClinicalTrials.gov's 2019–2026 modernization improved the interface but left the data alone: conditions are
free keywords and eligibility criteria are free text. This demo changes the **data model** and lets the interface follow
from it. Every screen is a view over one structured record. The plain-language text, the clinician table, the computable
rules, the JSON and the legacy paragraph are all *generated* from the same criterion rows, so they cannot disagree.

## Feature → recommendation map

| Feature (where) | Recommendation it implements | Source |
|---|---|---|
| Condition taxonomy with synonyms, lay terms and abbreviations; type-ahead (`data/conditions.js`, search) | Standardized vocabulary at the point of entry | FAS memo; 21st Century Cures Act intent on data standardization |
| Ancestor chain + “Include broader trials (basket / parent conditions)” on by default, with each result labeled exact, more specific or broader (`engine/taxonomy.js`) | The same patient gets the same list whoever searches. Basket trials stop being invisible | FAS memo (the ten doctors, ten lists finding) |
| Drug registry: every code, generic name and brand resolves to one page (`#/drug/XR-158` = `#/drug/toralimab`) | One page per drug, listing every trial of it | Stillman 2025; FAS memo |
| Criterion schema `{category, kind, concept, operator, value, unit, temporal, applies_to}` | A small domain-specific language for eligibility. Smart Patients found 1,000+ ways to write “must not be pregnant”; here there is one: `IF sex = female THEN EXCLUDE pregnant_lactating PRESENT` | Smart Patients 2013 |
| Category column (clinical, demographic, biometric, treatment history, plus administrative) | The four criterion categories from Smart Patients' proposal; we added administrative for consent and visit logistics | Smart Patients 2013 |
| Sponsor builder: controlled concept list, typed operators, unit pick-list, explicit time window; free text rejected (`#/register`) | Structured fields at data entry, not after-the-fact NLP | Pfiffner et al. 2014 |
| Computable rule set + match tool with met / not met / unknown for each criterion (`engine/eligibility.js`) | Computable eligibility criteria (in the spirit of Criteria2Query / EliIE) | Weng lab |
| Unknown never counts as not met. Verdict rules: any not met → Unlikely; all met → Likely; more than half met → Possibly; else Not enough info | Gives an honest answer with partial data; the clinician sees which answers are missing | Weng lab; FAS memo |
| “Export profile (JSON)” plus FHIR notes on the API page | An EHR-ready patient profile; the registry maps to FHIR ResearchStudy and Group | FAS memo |
| Search defaults to recruiting + not yet recruiting, with an “Include closed” toggle | Recruiting-only default | Webb & Bateman-House 2020 |
| Eligibility comes first in the clinician view, and plain-language eligibility appears early in the patient view | Criteria up front | Webb & Bateman-House 2020 |
| Plain summary sits **beside** the technical record and never replaces it; a lay summary appears with every record | A lay summary must not replace technical criteria | Stillman 2025 |
| Last-verified date per record; contact-confirmed date per site; slots open per site; status history; a freshness badge on every row; a banner after 12 months; a “Verified in last 90 days” facet | Current slots and contacts; visible staleness | FAS memo |
| Disclaimer that listing is not approval; fictional-data banner | The existing ClinicalTrials.gov disclaimer, plus the honesty a demo needs | ClinicalTrials.gov practice |
| `#compare` measured against today's ClinicalTrials.gov: live search counts, a record laid out with the modern section names, and a scorecard that credits what is already solved | Makes the case to policy readers without straw-manning the 2019–2026 modernization | FAS memo; NLM modernization |

## Deliberately left out
- **Real codes** (SNOMED CT, MeSH, RxNorm, NCT numbers). The brief requires fictional drugs and trials. The codes are
  readable mnemonics (`HNSCC`, `ORAL-SCC`). The API page explains where real codes would map.
- **Persistence on the register page.** It demonstrates the entry experience only. Writing to localStorage would suggest
  a workflow that does not exist.
- **Full Boolean nesting** (OR groups such as “Cr ≤ 1.5 × ULN **or** CrCl ≥ 50”). The legacy example points out this
  OR as the kind of ambiguity a structured schema forces a sponsor to settle. Real registries would need `any_of`
  groups; we kept criteria flat (an implicit AND) so the schema stays readable.
- **Geocoding.** Distance works from 16 listed cities and their ZIP centroids, which is enough to show the haversine
  radius facet without network calls.
- **A real map.** Sites are drawn on an inline SVG with a hand-simplified US outline (about 60 points, equirectangular).
  It has no tiles and no network.
- **Authentication and real alerts.** Alert toggles are saved locally and labeled as a mock.

## Judgment calls
1. **Relative dates.** `data/build.js` stores “N days ago” and converts it to ISO dates when the page loads. A static
   demo with absolute dates would turn amber everywhere within a year. The engine takes `today` as a parameter, so
   tests are deterministic.
2. **Freshness thresholds:** up to 90 days is green (●); 91–365 days is neutral (◐); over 365 days is amber ▲ “May be
   out of date”; no date is a grey dashed ○ “Not verified”. Each badge has a shape as well as a color, so it does not
   depend on color vision. The banner also appears when there is no verification date.
3. **Condition matching:** exact > more specific (descendant) > broader (ancestor). Descendants are always included: a
   search for HNSCC should find tongue-cancer trials. Only ancestors depend on the toggle. Results are sorted by match
   type and then by depth, so the closest trials come first.
4. **Diagnosis criteria use the taxonomy too.** A patient coded `TONGUE-CA` meets a criterion requiring `HNSCC`. The
   same rule drives search and eligibility.
5. **Units.** Profiles store labs in base units (mg/dL). A criterion may be written in `x ULN`; the concept defines the
   conversion (demo ULN 1.2 mg/dL). This is shown in the form, and a live system would take each lab's own ULN.
6. **Dates in the profile** distinguish “never” (an explicit checkbox) from unknown (blank). For a must-not rule with a
   time window, “never” means met.
7. **`applies_to` with unknown sex** is evaluated, not skipped. We never assume sex.
8. **Verdict counts exclude skipped criteria** but still display them (“1 n/a”).
9. **Plain-language templates.** A concept can override a template for a given `kind:operator` (for example, age reads
   “18 years old or older”). Otherwise generic templates use the concept's `subject` (for numbers) or `yes` phrase (for
   true/false and dates). Lab names carry a short lay gloss: “Your creatinine (a kidney blood test)…”. A dataset test
   renders every criterion and fails on placeholders, `undefined`, or anything that is not a sentence.
10. **Technical text for exclusions** names the condition itself (“Active brain metastases”) under an Exclusion heading.
    Prefixing “No …” produced ungrammatical text in the first screenshot pass.
11. **Match tool scope.** The full-page tool runs against the *current search result set*, as the brief asks, and says
    which search that is. The clinician tab runs against the one trial shown. Both use the same saved profile.
    “More questions these trials ask” lists the other shared concepts, ranked by how many trials ask them, to show that
    one answer serves many trials.
12. **Desktop table / mobile cards.** Both are rendered, and CSS shows one. The filter rail becomes a slide-in drawer
    under 900px, with a scrim, Escape to close, and focus that returns to the button.
13. **Type and color.** We use the system font stack only (no font files, so it works offline). The accent is #0b5cad on
    cool neutrals. Monospace is limited to codes, IDs, rules and JSON. Numerals are tabular in all tables.
14. **Readability.** The 36 summaries average Flesch-Kincaid grade 4.5 (maximum 6.9). The hardest generated criterion
    sentences (grade 11–13) are the ones that name a condition (“oropharyngeal squamous cell carcinoma”). We kept the
    exact names because patients need to recognize their own diagnosis, and the taxonomy's lay synonyms appear in search.
15. **Smoke-test profile.** The brief's profile (45, male, oral cavity SCC, 2 prior lines, ECOG 1, last chemo 10 days
    ago) has no labs, so a lab-gated trial can at best be “Possibly”. The test also enters normal labs through the Key
    labs fields, as a clinician or EHR would. With that, DEMO-00418 is Likely, and DEMO-00412 and DEMO-00433 are Unlikely
    because of their 14-day washout.
16. **Data authoring.** A parallel helper agent wrote `trials.js` against a fixed contract (concept codes, builders,
    distribution). The dataset tests check the contract: 36 trials, 6–14 criteria, 3–8 sites, and valid codes.
18. **Plain fragment links.** The private Claude artifact host only passes fragments made of letters, digits and
    hyphens, so routes are `#trial--DEMO-00412--clinician` rather than `#/trial/DEMO-00412?view=clinician`. The router
    still reads the older path form, and a click handler converts path-style links in the views to the plain form.
19. **Name collisions removed before publishing.** Several invented drug names were too close to real ones and were
    renamed (e.g. semaglarutide → glumavetide, lenacavirine → capsavirine, tezalumab → lusetamab). Sponsor and site
    names that matched real organizations were also changed (Capsida → Capsivir, Harborview → Harborline,
    Bay State → Commonwealth). Validated instruments named as outcome measures (e.g. MD Anderson Dysphagia Inventory,
    Kansas City Cardiomyopathy Questionnaire) are kept because they are real, standard measures.
20. **Dark theme.** Every color is a variable defined on `:root` with light values, and redefined for dark under
    `prefers-color-scheme: dark` (unless `data-theme="light"`) and under `data-theme="dark"`. The dark palette keeps
    the same cool neutrals and blue accent, lightened for contrast. Solid fills that carry text (primary buttons, the
    active tab, “Likely eligible”) switch to dark text on the lighter dark-mode fill.
21. **Baseline is the modern ClinicalTrials.gov, measured.** The first “What changed” page compared against a generic
    free-text record, which overstated the gap: the modern site already shows per-site recruitment status, has
    structured age, sex and healthy-volunteer fields, a distance search and an API, and resolves some drug codes
    (pembrolizumab's). The page now credits those (green tags, “Yes” and “Partial” in the scorecard). It uses live API
    counts for the gaps that remain: synonyms that change results, no hierarchy, free-text criteria, no slot counts or
    contact dates, and “Recruiting” records unverified for over a year with no warning. Counts come from
    `tools/measure_ctgov.py` and are dated on the page.
22. **Honest framing of broader trials.** Not every HNSCC or solid-tumor study accepts a tongue-cancer patient. The page
    says so and presents hierarchy expansion as “show and label, then let the criteria decide”, not as a claim that the
    patient qualifies.
23. **The record in Part 2 is a reconstruction, not a copy.** It uses the modern record's section names (Study
    Overview, Participation Criteria, Contacts and Locations, Study Record Dates) for a fictional trial, in
    OpenRegistry's own styling, with no ClinicalTrials.gov branding.
17. **Branch.** We pushed straight to `main` (the repository was empty and nothing forced a working branch).

## Screenshot review log (verification loop)
- Pass 1. Problems found: (a) mobile cards also rendered at 1280px because `.cards {display:grid}` overrode
  `.mobile-only`; (b) the results table overflowed by about 40px and cut off the Slots and Verified columns; (c) the
  sticky facet rail clipped the lower facets; (d) the clinician criteria table was wider than its column, so Window
  was clipped; (e) exclusion text read “No pregnant or breastfeeding”; (f) the Must/Must not toggle wrapped; (g) the
  remove buttons sat in a separate strip under the register table; (h) the long search placeholder was cut off at
  390px.
- Pass 2. Problems found: the results table still overflowed by 7px (padding tightened). The match-page screenshot
  captured a trial page because the click hit a link inside the summary (the test now clicks the verdict header). The
  compare page's 9-column table did not fit half a page (a compact 3-column variant now shows Rule, Concept and
  Condition).
- Pass 3. Problems found: the Rule column in the match results wrapped one character per line (it now has a minimum
  width), and ECOG values showed “1 points” (unit dropped). The smoke test now also checks for no horizontal overflow
  at 1280px (both tables) and at 390px (every page). The criteria table stacks into one card per criterion below 600px.
