# Spartec Composites — Full Website Review and Implementation Register
**Date:** December 6, 2026 (Toronto)
**Review branch:** `feat/spartec-site-visual-cleanup-20261205`
**Last code commit reviewed:** `a9c05cbf661bd272be0f3d9654cf4ddd7b626c7f`
**Production:** Unchanged. Do not merge/release until James approves outstanding items.
**Source limitation:** This work is based on the meeting points and excerpts supplied in conversation. The untranscribed 61-minute audio recording was not available in a verifiable full transcript; do not claim these changes cover every unrecorded remark.

## Summary of completed changes

1. **Company positioning:** Website prioritizes composite manufacturing competence, application-led material and process selection, and customer confidence rather than lists of machines.
2. **Homepage:** Five-slide carousel including UAV, ten main markets, revised material-neutral CTA, primary capability grouping, retained Why Choose and Confidence sections.
3. **Homepage duplicate removed for review:** The whole "From the first challenge to the finished part" block has been taken off the review homepage at the user’s request. James described this as tentative and said "not yet" in the meeting. This removal is **not final production approval** and can be reverted from Git history. Other service routes remain.
4. **Who We Are:** About Us renamed globally, new editorial layout, real process photographs. Generic blue texture removed from facilities imagery.
5. **Markets:** MAIN MARKETS SERVED with Defense, Mass Transportation, Marine, Aerospace, Medical, Industrial, Energy, Construction, UAV / Drone and OEM Automotive. Ten image-backed sections with relevant existing process photos or credited third-party stock; no fabricated projects. Energy links to the correct section, not unrelated Learning Centre content.
6. **Learning Centre:** Preserved original educational content. Removed markets from the educational menu; old market article has a clear route into the corporate Markets page.
7. **Divisions:** Defense, Industrial, Automotive, Commercial and UAV have focused synopses, CTAs, no repeated four-division grids, and consistent navigation.
8. **Capabilities:** Rebuilt Manufacturing, Engineering, Trimming, Tooling, Quality and the capabilities hub. Refined secondary Fabrication, Material Preparation, Textile Cutting, Metal Processing, Tooling Design/Fabrication, 3-axis CNC and Automotive supporting pages. Kit Cutting/Metal Fabrication no longer appear as flagship offerings in global navigation.
9. **Images:** Local licensed black UAV WebP replaces white UAV; real existing process imagery used for manufacturing, QA and tooling; unsuitable old blue and engineering vehicle images replaced; ten market visuals included. Current project media and stock attribution are documented separately.
10. **Contact:** Displays company’s publicly listed `info@sparteccomposites.com` and +1 519-833-0331 as direct email/phone links. The old static form still saves a local draft; it is NOT a live enquiry submission.
11. **Navigation and structure:** 79 HTML pages now share consistent brand language, with 77 historical pages using the common menu and two new pages updated to the same header. All local internal paths and fragments were audited.
12. **Semantic fixes:** 79 pages now contain exactly one top-level H1 tag each; missing local image or anchor links were not found in the last static audit.

## Image usage register

| Use | Asset / state | Notes |
|---|---|---|
| UAV hero and card | `assets/stock/uav-black-colin-watts.webp` | Colin Watts / Unsplash commercial-use license; NOT a Spartec-built UAV |
| Who We Are hero and general manufacturing | `assets/dd62d1e8bb-manufacturing-header.jpg` | Original existing site photo; rights/source require confirmation |
| Who We Are second photo / quality | `assets/a296062c14-quality.jpg` | Inspection of Spartec-labelled part; publication rights require confirmation |
| Tooling / engineering | `assets/f95f92f64d-toolingdesign2.jpg` | Existing manufacturing fixture photo; rights require confirmation |
| Infusion | `assets/661db117b8-resininfusion.jpg` | Existing production process photo |
| Prepreg | `assets/1763eff55f-prepreg.jpg` | Existing technical process photo |
| Trimming | `assets/9eace1504a-6axisrouter.jpg` and existing trimming headers | Existing process photos |
| Automotive | `assets/automotive-performance.jpg` | Martin Katler / Unsplash; third-party vehicle, no OEM affiliation implied |
| Markets cards | Ten assigned assets in `markets/index.html` | Illustrative photo usage, not verified finished Spartec projects |
| Industrial composite chemical storage tanks | **Still needed from James** | He said he would supply original high-resolution photos from China; do not substitute competitor tanks |
| Higher-resolution manufacturing, QA, tooling and product photos | **Still needed from James** | Replace weaker old/illustrative media with approved company originals |

## Remaining matters before public launch

**Critical blockers:**
- Complete and test a secure production contact-form email handler with an approved receiver, provider, spam prevention and privacy information. The direct mailto/phone option works independently of a form backend.
- Obtain current documentary proof and approved wording for CMMC, ITAR, Controlled Goods and any other public compliance statements; avoid "C3PAO compliant" ambiguity.
- Confirm copyright/publication rights for existing project photographs, legacy article photos and partner/customer logos.
- Receive client-approved industrial tank/manufacturing imagery and permitted case studies.

**Content approvals:**
- James’s promised Who We Are, Defense, market-specific and manufacturing processes wording.
- Confirm whether out-of-autoclave prepreg, specific RTM and large-format autoclave claims are supportable; do not invent them.
- Confirm permanent removal of the duplicate homepage section before promoting from review.
- Approve retirements/redirects for peripheral legacy page URLs and the historical `home-2` page. No destructive removals performed.

**Release and QA:**
- Static source now has 79 HTML pages.
- Final static source audit: **0 broken local paths; 0 broken cross-page anchors; 0 images missing alt attributes; one H1 per HTML page**.
- Representative and full-page automated browser testing has exercised all routes at desktop/mobile sizes; this does not certify visual quality or factual correctness for all content, nor fully load lazy images below the fold.
- Review all ten market photos and every company/customer claim with James.
- Merge into `main` and deploy only with approval. Do not touch the separate Spartec Scheduler/ForgeFlow app.

## Full 79-page route inventory

All paths listed below exist in the current review branch. "Static check passed" refers to internal file and anchor resolution, not full human editorial approval.

| # | Path | Content/change status | QA |
|---:|---|---|---|
| 1 | `2018/11/15/does_your_company_cut_textiles_by_hand/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 2 | `2020/12/30/what-is-carbon-fiber-and-what-can-we-use-it-for/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 3 | `2021/02/21/composites-worlds-top-shops-of-2020/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 4 | `2021/02/21/is-carbon-fiber-stronger-than-steel/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 5 | `2021/05/26/fritolay-sprinter-case-study/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 6 | `2021/06/23/what-are-composite-materials/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 7 | `2021/06/23/what-is-cnc-used-for/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 8 | `2021/08/26/common-questions-about-carbon-fiber/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 9 | `2021/09/28/what-is-composite-manufacturing/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 10 | `2021/12/29/fibre-reinforced-plastic-what-is-it-and-how-can-it-be-used/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 11 | `2021/12/29/what-is-grp-and-how-can-it-be-used/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 12 | `2022/06/23/carbon-fiber-vs-kevlar-which-is-better/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 13 | `2022/06/23/what-is-the-difference-between-fiberglass-and-carbon-fiber/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 14 | `2022/09/01/how-strong-is-carbon-fiber-your-guide-to-knowing-just-how-strong-carbon-fiber-can-be/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 15 | `2022/10/28/is-carbon-fiber-durable-your-most-asked-questions-surrounding-carbon-fibre-strength/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 16 | `2022/10/28/what-is-carbon-fibre-anyways/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 17 | `2022/12/20/how-much-does-carbon-fiber-cost-factors-that-affect-the-price/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 18 | `2022/12/22/is-carbon-fiber-conductive-a-closer-look-at-its-electrical-conductivity/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 19 | `2023/02/21/how-much-heat-is-too-much-for-carbon-fibre-composites/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 20 | `2023/02/21/is-it-possible-to-drill-into-carbon-fibre-what-you-can-and-cant-do-with-this-exceptional-material/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 21 | `2023/04/20/what-is-carbon-fiber-and-how-does-it-compare-to-alloys/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 22 | `2023/04/20/what-you-need-to-know-about-prepreg-carbon-fiber/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 23 | `2023/06/20/is-carbon-fibre-lighter-than-plastic-determine-the-right-material-for-your-project/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 24 | `2023/06/20/why-carbon-fibre-could-be-your-best-bet-when-reducing-weight-matters/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 25 | `2023/08/14/how-carbon-fibre-molds-are-made-the-making-of-custom-carbon-fibre-parts/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 26 | `2023/08/14/what-type-of-epoxy-can-be-used-with-carbon-fibre/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 27 | `2023/10/18/forged-carbon-fibre-what-it-is-and-how-its-used/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 28 | `2023/10/18/understanding-carbon-fibre-is-carbon-fibre-a-polymer/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 29 | `about-us/index.html` | Redesigned Who We Are; corrected factory/quality imagery | Static check passed |
| 30 | `author/admin/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 31 | `author/spartec-seo/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 32 | `author/spartec/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 33 | `automotive-component-manufacturing/index.html` | Shortened supporting automotive application page; no invented OEM clients | Static check passed |
| 34 | `blog/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 35 | `blog/page/2/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 36 | `blog/page/3/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 37 | `carbon-fiber-composite-manufacturing-process/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 38 | `category/carbon-fiber/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 39 | `category/carbon-fiber/page/2/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 40 | `category/case-studies/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 41 | `category/composites/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 42 | `category/industry/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 43 | `category/learning-centre/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 44 | `category/manufacturing-and-fabrication/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 45 | `category/outsource/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 46 | `contact/index.html` | Added direct verified email/phone; draft-only form awaiting live handler | Static check passed |
| 47 | `divisions/automotive/index.html` | Division synopsis, relevant photo, enquiry CTA, back link; five divisions total | Static check passed |
| 48 | `divisions/commercial/index.html` | Division synopsis, relevant photo, enquiry CTA, back link; five divisions total | Static check passed |
| 49 | `divisions/defense/index.html` | Division synopsis, relevant photo, enquiry CTA, back link; five divisions total | Static check passed |
| 50 | `divisions/industrial/index.html` | Division synopsis, relevant photo, enquiry CTA, back link; five divisions total | Static check passed |
| 51 | `divisions/uav/index.html` | Division synopsis, relevant photo, enquiry CTA, back link; five divisions total | Static check passed |
| 52 | `fritolay-sprinter-case-study/index.html` | Historical case study preserved; image/customer rights to confirm | Static check passed |
| 53 | `home-2/index.html` | Historical alternate homepage preserved; retirement decision pending | Static check passed |
| 54 | `html-sitemap/index.html` | Added current corporate and division links | Static check passed |
| 55 | `index.html` | Revised homepage; five hero slides, capabilities, ten markets, composite CTA; duplicate section provisionally removed | Static check passed |
| 56 | `learning-centre/applications/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 57 | `learning-centre/benefits/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 58 | `learning-centre/case-studies/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 59 | `learning-centre/glossary/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 60 | `learning-centre/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 61 | `learning-centre/markets-served/index.html` | Legacy learning article preserved with dedicated market-hub link | Static check passed |
| 62 | `learning-centre/what-are-composites/index.html` | Educational article preserved; shared navigation updated | Static check passed |
| 63 | `markets/index.html` | Ten market sections with images and correct internal anchors; text awaiting James | Static check passed |
| 64 | `privacy/index.html` | Legacy preview policy retained; owner/legal approval required before production | Static check passed |
| 65 | `services/engineering/index.html` | Redesigned primary capability page; realistic process content and photography | Static check passed |
| 66 | `services/fabrication/index.html` | Reworked supporting-service content, retained legacy route, removed from flagship navigation | Static check passed |
| 67 | `services/index.html` | Capability-led landing, demoted peripheral job-shop services | Static check passed |
| 68 | `services/kit-cutting/index.html` | Reworked supporting-service content, retained legacy route, removed from flagship navigation | Static check passed |
| 69 | `services/kit-cutting/textiles/index.html` | Reworked supporting-service content, retained legacy route, removed from flagship navigation | Static check passed |
| 70 | `services/manufacturing/index.html` | Redesigned primary capability page; realistic process content and photography | Static check passed |
| 71 | `services/processing/metal/index.html` | Reworked supporting-service content, retained legacy route, removed from flagship navigation | Static check passed |
| 72 | `services/quality/index.html` | Redesigned primary capability page; realistic process content and photography | Static check passed |
| 73 | `services/tooling/design/index.html` | Reworked supporting-service content, retained legacy route, removed from flagship navigation | Static check passed |
| 74 | `services/tooling/fabrication/index.html` | Reworked supporting-service content, retained legacy route, removed from flagship navigation | Static check passed |
| 75 | `services/tooling/index.html` | Redesigned primary capability page; realistic process content and photography | Static check passed |
| 76 | `services/trimming/3-axis-cnc/index.html` | Reworked supporting-service content, retained legacy route, removed from flagship navigation | Static check passed |
| 77 | `services/trimming/index.html` | Redesigned primary capability page; realistic process content and photography | Static check passed |
| 78 | `tag/automotive/index.html` | Legacy archive preserved; shared navigation and headings reviewed | Static check passed |
| 79 | `website-use/index.html` | Legacy preview policy retained; owner/legal approval required before production | Static check passed |
