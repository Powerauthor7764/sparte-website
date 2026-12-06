# James website revisions — implementation report

**Branch:** `feat/spartec-james-final-website-revisions`  
**Starting commit:** `c5e9cec`  
**Final commit:** `0f629ca` (implementation `15736c2`)  
**Repository:** `Powerauthor7764/sparte-website`  
**Local path:** `c:\Users\Leonard\Downloads\sparte-website-deploy`  
**Production:** not pushed, not merged, not deployed

---

## A. Change-by-change (confirmed requests)

| Request | Implemented | Notes |
|--------|-------------|-------|
| ABOUT US → WHO WE ARE | Yes | Sitewide nav/footer/labels |
| New URL `/who-we-are/` | Yes | Canonical page |
| Redirect `/about-us/` | Yes | Static meta-refresh + `vercel.json` 301 |
| Who We Are redesign | Yes | Homepage-aligned hero + intro + facilities |
| Spartec UAV hero slide | Yes | 5th slide + controls |
| UAV division page | Yes | `/divisions/uav/` |
| Client UAV photo | Yes | `assets/spartec-uav-hero.jpg` |
| MAIN MARKETS SERVED | Yes | Homepage + `/markets/` |
| Mass Transportation | Yes | Renamed from Transportation |
| UAV / Drone + OEM Automotive | Yes | Markets 09–10 |
| 08 → 10 markets metric | Yes | Stats strip |
| Fix Energy → Learning Centre | Yes | Markets now → `/markets/#…` |
| Keep Learning Centre | Yes | Unchanged educational tree |
| Remove Connected Capabilities | Yes | Metric removed |
| Geography line | Yes | “Advanced composite solutions…” |
| Partner with Spartec for Your Next Composite Project | Yes | Applications section |
| Customer-first materials draft | Yes | Draft pending James rewrite |
| Capabilities de-dupe | Yes | 4 process cards; kit cutting demoted |
| Keep “From the first challenge…” | Yes | Slimmed, not deleted |
| Lean division pages | Yes | No explore-all grids |
| No Production deploy | Yes | Local branch only |

---

## B. Page-level log

- **Homepage:** UAV slide, 5 divisions hub, stats, capabilities, markets, composite CTA
- **Who We Are:** new page + redesign
- **Markets:** new standalone Main Markets Served page (10 sections)
- **Divisions:** defense/industrial/automotive/commercial lean; new UAV
- **Services routes:** preserved; Textile Kit Preparation label in nav
- **Learning Centre:** preserved
- **Contact:** still “Save enquiry draft” (honest; no fake email send)

---

## C. Service consolidation matrix

| URL | Action |
|-----|--------|
| `/services/manufacturing/` | Keep — primary |
| `/services/engineering/` | Keep — primary |
| `/services/trimming/` | Keep — primary finishing |
| `/services/quality/` | Keep — primary |
| `/services/tooling/` (+ design/fabrication) | Keep — process support |
| `/services/kit-cutting/` (+ textiles) | Demote in nav/homepage; preserve URL |
| `/services/fabrication/` | Demote from homepage cards; preserve URL |
| `/services/processing/metal/` | Demote pending business decision; preserve URL |
| “From the first challenge…” homepage section | Slim retained; **Option B delete pending James** |

---

## D. Copy / photos pending James

1. Final Who We Are company introduction  
2. Defense division synopsis  
3. Market descriptions (all 10)  
4. Capabilities / processes rewrite  
5. Chemical storage tank photos  
6. Additional manufacturing photography  
7. Final decision on removing “From the first challenge…”  
8. Credential verification: exact CMMC / C3PAO / ITAR / CGP public wording  
9. Confirmation of commercial rights for client-supplied UAV photo  

---

## E. Image register

See `IMAGE-CREDITS.md`. UAV hero is client-supplied; rights confirmation required before Production.

---

## F. Screenshots

Saved under `docs/screenshots/` (local QA session).

---

## G. QA

| Check | Result |
|-------|--------|
| Local `/` 200 | Pass |
| `/who-we-are/` 200 | Pass |
| `/about-us/` redirect page 200 | Pass |
| `/markets/` + `#energy` 200 | Pass |
| `/divisions/uav/` 200 | Pass |
| UAV asset 200 | Pass |
| CONNECTED CAPABILITIES absent | Pass |
| Homepage markets → `/markets/` | Pass |
| Learning Centre still present | Pass |
| Contact draft button wording | Pass (honest) |
| Push / deploy | Not done |

---

## H. Git status (at report write)

See final commit message on this branch after commit. **Do not push without authorization.**

---

## I. Checklist for James

**READY TO REVIEW**
- Who We Are rename + URL + redesign  
- UAV slide + page + photo  
- Main Markets Served (10) + Energy fix  
- Composite CTA + metrics + geography  
- Capabilities simplification  

**NEEDS JAMES COPY/PHOTOS**  
- Items in section D  

**NEEDS BUSINESS DECISION**  
- Permanent deletion of “From the first challenge…”  
- Retirement of kit-cutting / metal / fabrication pages  
- Credential claim precision  
- UAV image licence confirmation  

## 2026-12-06 follow-up fixes
- Credential badge images remapped to `assets/credentials-cmmc.jpg` / `assets/credentials-itar-cgp.jpg` with visibility CSS; verified loading in screenshots.
- Capability card images swapped to larger header assets (manufacturing, tooling design, trimming, quality).
- Em/en dashes and middle-dot separators normalized across HTML/CSS/MD review content.
- Built-vs-not audit: `docs/BUILT_VS_NOT.md`.
