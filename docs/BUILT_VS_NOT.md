# Built vs not — James website revisions

Updated: 2026-12-06

## Sources compared

| Source | Ref | Notes |
|--------|-----|-------|
| Production (Vercel) | `main` `c5e9cec` | Unchanged November static export |
| GitHub cleanup branch | `feat/spartec-site-visual-cleanup-20261205` `2dcfe63` | Preview-ready visual polish; did not include Cursor local work |
| Local Cursor review branch | `feat/spartec-james-final-website-revisions` | This working tree |

## Built (on local review branch)

- ABOUT US renamed to WHO WE ARE sitewide
- Canonical URL `/who-we-are/` with `/about-us/` redirect + `vercel.json`
- Who We Are page redesigned to homepage typography system
- Spartec UAV hero slide (05) + `/divisions/uav/`
- Client-supplied UAV photo `assets/spartec-uav-hero.jpg`
- Main Markets Served (10) + `/markets/` destinations (Energy no longer opens Learning Centre)
- Connected Capabilities metric removed; markets count 10
- Geography line reframed for applications
- Composite project CTA + customer-first draft copy
- Capabilities reduced to 4 process cards (kit cutting demoted)
- Lean division pages (no explore-all grids)
- Em/en dashes normalized to plain punctuation
- Credential + capability images re-pointed to reliable assets + CSS visibility fixes

## Partial / still pending James

- Final Who We Are company rewrite
- Defense division approved synopsis
- Market blurbs (placeholders note pending rewrite)
- Final Capabilities/Processes rewrite
- Chemical tank photography
- Credential claim verification (CMMC / ITAR / CGP wording)
- Permanent deletion of "From the first challenge..." section
- Retirement of kit-cutting / metal peripheral pages
- Commercial licence confirmation for client UAV photo

## Gaps in GitHub cleanup branch (`2dcfe63`) relative to James

- Still uses `/about-us/` (no `/who-we-are/` URL)
- Still shows six capability cards + Our Core Services + process highlights (repetition not fully removed)
- UAV image hotlinked from Wikimedia (not the client black/white drone asset)
- Who We Are remains partly WordPress-shell based inside `about-us/`
- Did not include Cursor local commits

## Production

Not updated. Do not merge or deploy until James review.
