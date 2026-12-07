# Spartec Composites — Website audit and launch-readiness review
Date: December 6, 2026
Reviewed branch: `feat/spartec-site-visual-cleanup-20261205`
Live production baseline: `main` at `c5e9cec` (November 10, 2026)
Scope: Static website and company content; no changes to Spartec Scheduler or production.

## Status

**Not ready to merge into production.** The visual cleanup is progressing, but the site is not yet complete against James's decisions. Keep this work on the review branch.

## Completed and verified

- Who We Are modernized; former About Us URL retained; duplicate hidden page-title H1 removed.
- Fifth UAV slide, route, and dedicated content added.
- Broken relative links on `divisions/uav/index.html` fixed; stylesheet and logo paths resolve correctly.
- Repeated four-division grids removed from the four original division pages; return links added.
- The ten main market links on the homepage point to dedicated market sections outside the Learning Centre.
- Main composite-project CTA broadened beyond carbon fiber.
- The old ABOUT US navigation label normalized to WHO WE ARE across the 79 current HTML pages.
- CSS fix makes Who We Are hero and facilities imagery cover its intended container.
- Existing services, Learning Centre, and legacy routes preserved.

## Static and browser checks

- 79 HTML routes examined for internal static link and asset resolution using a local cloned GitHub branch. The initial UAV relative-path errors are fixed; no missing local link/asset paths remain after correction (the extensionless CSS asset in `home-2/index.html` exists).
- Representative Chromium smoke test at 1280×800 and 390×844 for homepage, Who We Are, UAV, Defense, Markets, Manufacturing, Contact, and Learning Centre: no JS page errors, no broken local image requests, and no horizontal document overflow found in those tested pages.
- Desktop screenshots directly inspected for homepage, Who We Are, and UAV. These do not substitute for full visual QA of all 79 pages or real device testing.
- Existing Vercel preview deployment reports READY; verify the latest branch SHA and new preview build before sharing for approval.

## Must resolve before public launch

### P0 — Functional/informational

1. **Contact enquiry delivery:** The static Contact page currently states preview enquiries are saved locally; it does not deliver messages. Implement an explicitly approved mail/form handler and test receipt, privacy, validation, spam prevention, and feedback. Do not claim enquiries are submitted when they are not.
2. **Certification claims:** Homepage currently claims "CMMC Level 2 · C3PAO compliant", "ITAR regulations compliant" and Controlled Goods registration. Obtain current documentary evidence and exact approved language from James before publishing any new or strengthened claims. C3PAO is an assessment organization; it is not itself a certification claim.
3. **Photography permissions:** Audit legacy automotive/defense/project photographs, partner logos and usage rights; document every sourced image. The current UAV image is CC0 stock photography and must not be represented as Spartec-made equipment.
4. **Market content approvals:** New ten-market page contains concise interim general descriptions; James promised new sector-specific copy and tank/manufacturing photos.

### P1 — Important content/design

5. **Manufacturing capability architecture:** Current Services index still features six standalone tiles: Manufacturing, Engineering, Precision Trimming, Kit Cutting, Fabrication, QA. This does not yet reflect James's strategy to lead with verified prepreg, infusion, precision finishing, tooling, engineering, quality and integrated composites. Consolidate after verifying technical statements.
6. **Duplicate Core Services section:** Homepage still includes "From the first challenge to the finished part" and repeated process highlights. James considered removing this whole section but did NOT make a final decision. Present both alternatives for approval; do not silently delete it.
7. **Legacy service page quality:** `services/manufacturing/index.html` and `services/engineering/index.html` are lengthy WordPress-era pages. `services/tooling/index.html` repeats much of Engineering; `services/fabrication/index.html` and `services/processing/metal/index.html` reuse the same content; Kit Cutting still shows "Tell me more!". These are the highest-value pages to rewrite with short factual technical copy.
8. **Division copy:** Existing four division pages have nearly identical enquiry paragraphs. James will supply Defense and market wording. Shorten with approved industry-specific content without inventing client work.
9. **Learning Centre vs markets navigation:** Main homepage market links now lead to `/markets/`, but legacy navigation and the archived `/learning-centre/markets-served/` page still blur the distinction. Keep educational articles untouched while cleaning navigation and site-wide cross-links in an approved way.
10. **Image positioning and art direction:** Improve project photography with approved, authentic Spartec work and new chemical storage tank photographs once supplied. Review existing stock/hotlinked UAV image crop. Reduce generic or repeated photos.

### P2 — Final polish

11. Simplify wordy SEO-heavy copy and old WordPress-derived layout on the remaining service and archive pages, without deleting useful educational articles.
12. Review long navigation (Home, Who We Are, Divisions, Carbon Fiber, Services, Learning Centre, Blog, Contact), especially tablet and mobile.
13. Update sitemap, legacy anchor references, title tags and meta descriptions after final navigation/page decisions.
14. Complete end-to-end contact, keyboard carousel, mobile menu, focus, images, and all-page console/performance audits on final preview.

## Company facts supported by outside public references

- More than 40 years in composites and Erin, Ontario base: Town of Erin business listing (https://www.erin.ca/doing-business-here/business-resources/business-directory/spartec-composites-inc).
- 32 Pioneer Drive, Erin, ON N0B 1T0 and 519-833-0331: Town of Erin and Wellington County directories.
- A May 4, 2026 Spartec-issued press release described an agreement with Hanwha Ocean and Kolon Spaceworks; this may be a useful approved credibility proof point, but must not be turned into false claims about existing deliveries or contract awards (https://www.newswire.ca/news-releases/spartec-composites-expands-global-defense-partnership-reinforcing-growth-in-wellington-county-819752709.html).

## Explicitly pending James's decisions

- Whether to remove the entire "From the first challenge..." section.
- Final standalone vs integrated treatment of Kit Cutting, Laser Cutting, Metal Fabrication and other peripheral services.
- Exact company/market/process copy.
- Approved client/project imagery and logos.
- Evidence and permissible public presentation of certifications/security compliance.
- Production publishing authorization.

## Release guardrails

Work only on the dedicated preview branch. Preserve `main`, historical routes and useful Learning Centre articles until approvals and tested redirect plans exist. Do not deploy production on the basis of this audit.
