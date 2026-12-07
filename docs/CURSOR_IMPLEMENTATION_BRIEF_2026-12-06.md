# SPARTEC COMPOSITES — CURSOR IMPLEMENTATION BRIEF
## December 6, 2026 | Full website refinement after James's meeting and subsequent strategy

You are working on the PUBLIC SPARTEC COMPOSITES MARKETING WEBSITE, not Spartec Scheduler/ForgeFlow.

Repository: Powerauthor7764/sparte-website
Current review branch: feat/spartec-site-visual-cleanup-20261205
Latest reviewed SHA: 795b6dba275611917843451b52d66847eb890213 (verify actual latest HEAD before work)
Production: main, still deployed from c5e9cec. DO NOT PUSH/DEPLOY PRODUCTION.

READ FIRST:
- docs/SITE_AUDIT_2026-12-06.md
- docs/WEBSITE_DESIGN_REVIEW_2026-12-05.md
- IMAGE-CREDITS.md
- docs/IMAGE_SHORTLIST_2026-12-06.md (if present)
- README.md, CONTENT-AUDIT.md and any AGENTS.md

START by inspecting the working tree, local uncommitted edits, current branch and remote history; preserve newer local work. Do not reset --hard, force push, or overwrite anything without reconciliation. Work on the review branch or a child feature branch; commit only verified changes. The site is static HTML/CSS/JS (79 HTML pages in current review build). Do not convert frameworks or recreate from scratch. Do actual coding, not just planning.

## THE MOST IMPORTANT DESIGN/CONTENT DIRECTION

James wants Spartec to look like a credible strategic composite MANUFACTURING PARTNER FOR OEMs—not a machine shop, job shop or list of equipment for hire.

Aim for: fewer words, superior real industrial photography, refined typography, consistent nav, technically credible content, confidence in execution, clear paths to enquiry, and cohesive pages.

Reference the professionalism of Lockheed Martin's web presence as an editorial standard only. Do not copy its layout, images, brand, or prose.

Keep customer-first material/process selection central: a large industrial part may be better served by fiberglass than a much more costly carbon-fiber approach. Spartec aims to select suitable material and process based on customer performance, cost and production requirements, not force every project into carbon fiber. Technical comparisons must be qualified and factual.

## DECISION HIERARCHY — DO NOT INVENT APPROVAL

A. CONFIRMED by James: implement/refine now.
- About Us is named WHO WE ARE (not What We Do).
- Use the two homepage font treatments James liked; restyle the original About Us and preserve /about-us/ URL.
- No company video needed.
- Hero carousel includes fifth SPARTEC UAV division; obtain real licensed high-resolution photo, preferably a dark/black UAV. James dislikes AI-generated imagery.
- Find Your Next Solution stays. Its hero/card links may redundantly point to the same corresponding division pages: James approved that.
- Individual division pages should be short, focused, industry-specific synopsis pages; remove repeated Explore All Divisions grids, add a simple link back to homepage.
- Rename Markets Served to MAIN MARKETS SERVED; Transportation -> MASS TRANSPORTATION; add UAV / DRONE and OEM AUTOMOTIVE. Ten main markets, not an exhaustive list.
- Clicking Energy or any other market must lead to correct market-specific content, never send visitors into an unrelated Learning Centre article.
- KEEP the Learning Centre separately and retain its original custom-written educational articles. Some photos may need replacement.
- KEEP Why Choose Spartec and Confidence in Every Partnership (with factual claims verified).
- KEEP Great Ideas Deserve Exceptional Execution, with concise copy.
- Remove confusing 06 CONNECTED CAPABILITIES metric; do not invent a replacement number. Use MAIN MARKETS SERVED for market count and improve Canada-only positioning without inventing locations.
- The project CTA must say exactly: PARTNER WITH SPARTEC FOR YOUR NEXT COMPOSITE PROJECT. Discuss composites broadly rather than only carbon fiber.
- James said he would send original photographs of industrial composite chemical storage tanks taken in China, plus new manufacturing photographs and rewrites for company and market descriptions.

B. LATER STRATEGIC DIRECTION — IMPLEMENT POSITIONING; VERIFY TECHNICAL CLAIMS:
- Sell manufacturing capabilities, not an inventory of machines.
- Proposed technical pillars: autoclave/out-of-autoclave prepreg; vacuum infusion/resin-transfer processes; advanced composite manufacturing; robotic trimming/precision machining; tooling design/manufacturing; engineering, QA, manufacturing scalability. Check existing Spartec source/James's approval before asserting a specific process as currently offered.
- Do not publish machine counts, autoclave size, shop square footage by process, CNC inventories, production capacity, or proprietary details just to fill a page. A genuine differentiator such as large-format autoclave manufacturing may be discussed only when substantiated.
- Demote standalone advertising of kit cutting, plastic laser cutting and metal fabrication unless James actively wants that business; describe relevant kit cutting as an integrated manufacturing step. Do not mislabel unrelated metal fabrication as composite fabrication.
- Present real approved projects, applications, processes, quality practices and customer relationships as proof. Do NOT invent clients, programs, certifications, capacities, defense contracts or multimillion-dollar execution history.
- Use simple technical SEO, not bloated search-engine filler. Do not publicize the aspirational $100M growth figure as accomplished fact.

C. NOT FINALIZED — DO NOT DELETE/RETIRE PERMANENTLY:
- James considered removing the ENTIRE 'From the First Challenge to the Finished Part' / Our Core Services homepage block, and maybe the broader One Partner Every Possibility grouping. He specifically said the issue was the whole duplicated section, not its word count, BUT he also said 'maybe' and 'not yet'. Prepare a cleaner alternative and make removal an explicit review decision. Do not silently delete it.
- He questioned separate Fabrication and Kit Cutting pages; exact retired routes/redirects not approved. Demote in main marketing now; preserve legacy URLs until James signs off on redirects.
- He considered moving Main Markets higher but then said the homepage order may already be fine. Do NOT rearrange the homepage based only on this.

## REQUIRED PAGE-BY-PAGE WORK

1. HOMEPAGE — index.html
- Preserve the current successful five-slide carousel; make sure manual indicators, pause, swipe/keyboard arrows, all five routes, reduced motion, and CTA focus are correct on desktop and mobile.
- The current UAV preview references WHITE DRONE stock (Urban Takeoff.jpg); Leonard requested a BLACK UAV. Replace with one of the verified dark UAV alternatives from IMAGE_SHORTLIST. Use a locally stored authorized original, not a permanent remote hotlink. Clearly label as illustrative third-party photography in credits/metadata. Do not imply Spartec made it.
- Keep Find Your Next Solution but check five cards, meaningful headlines, hero/card image quality, contrast, scaling and link destinations.
- Keep Spartec Advantage, Why Choose Spartec, and Confidence in Every Partnership. Remove verbose repetition and unsupported superlatives.
- Statistics: '40+ years' only if supported; '10 main markets' when all ten entries are present; do not reintroduce Connected Capabilities.
- Capability tiles: move away from Manufacturing/Engineering/Trimming/Kit Cutting/Fabrication/QA as six separate peer businesses. Propose a clean capability-led grouping using verified actual processes (see below). Remove kit cutting and metallic fabrication from top-line positioning, not from internal manufacturing activities.
- Do not blindly delete 'From the first challenge to the finished part.' Create an approval-ready proposal to consolidate/remove, preserve markup until decision. If helpful keep alternative in non-production design preview.
- Customer-first composites CTA uses exact James-approved headline and clear 'Discuss your project' link; no claim carbon fiber is universally better.
- Main Markets: ten accurate labels and internal links to dedicated /markets/ sections. Verify Energy works and no redirect to Learning Centre.
- Keep real partner logos only if authorized and true; do not turn a supplier into a customer testimonial.
- Keep Learning Centre area, accurately named and separate.

2. WHO WE ARE — about-us/index.html
- Build upon the already-redesigned page. Harmonize with main header/footer, established homepage fonts, image crops, hero treatment and spacing. No generic 'weird blue' panel and no filler. Keep company hero photography real.
- Preserve /about-us/index.html as working URL. Visible name WHO WE ARE everywhere, including 79-page navigation, footer, internal references, metadata; do not introduce separate 'What We Do' tab.
- Current page has hero photograph and Who We Are copy; check it's not falsely claiming company facilities/people. James will send revised introduction. Keep concise truthful interim wording.
- No video.

3. FIVE DIVISION PAGES
- divisions/defense/index.html
- divisions/industrial/index.html
- divisions/automotive/index.html
- divisions/commercial/index.html
- divisions/uav/index.html
Each: one strong approved/appropriately licensed image, short unique synopsis, 2–4 verified points specific to THAT division, relevant contact CTA, back-to-home link. NO repeated full division-card grid, no long generic SEO filler. Maintain consistent full-site nav and responsive header; the UAV page currently has a different simplified mini header—align its look with the other division pages if possible without breaking routing.
- Defense: don't invent defense vehicles, contracts, armor components, military customers or disclose confidential details. James promised Defense-specific wording.
- Industrial: chemical storage tanks were discussed; do NOT use third-party competitor tank photographs or claim they show Spartec projects. Reserve space for James's China tank photos. Use generic approved manufacturing images only with accurate labeling meanwhile.
- Automotive: use the existing licensed Martin Katler Unsplash photo if appropriate or approved actual composite-part photography. Do not claim specific Ferrari/OEM relationships; removing logos doesn't fix image copyright.
- Commercial: preserve approved case-study assets with permission and concise accurate copy.
- UAV: black/dark actual drone shot, no false claim to manufacture full aircraft, drones or weapons systems. Focus on composite applications/part manufacturing only as verified.

4. MAIN MARKETS — markets/index.html and legacy links
Ten labels: Defense, Mass Transportation, Marine, Aerospace, Medical, Industrial, Energy, Construction, UAV / Drone, OEM Automotive.
- James said he will supply replacement verbiage for EACH market. The current new /markets/ page has placeholder-like generic paragraphs; enhance structure and presentation but do NOT fabricate sector program claims. Use short approved sourced information, mark unsupported copy as pending in documentation—not a visible 'TBD'.
- Point all corporate markets links to market-specific /markets/#anchor sections, not /learning-centre/markets-served/ as the apparent destination. Preserve old Learning Centre URLs for SEO and internal article links. Fix global navigation and sitemap coherently; no blind redirects before verifying destinations.
- Check href targets and anchor scrolling on mobile and desktop, especially #energy.

5. LEARNING CENTRE
- Preserve learning-centre/index.html, all educational articles, relevant archives and historical links.
- It is NOT the Markets Served destination. Keep it a distinct educational resource and don't delete custom-written articles to make the corporate site shorter.
- Only update mislabeled nav links, broken links and unlicensed/outdated imagery. Do not auto-rewrite the entire Learning Centre with AI.

6. SERVICES/CAPABILITIES
Review services/index.html plus every service subtree, especially:
- services/manufacturing/index.html
- services/engineering/index.html
- services/tooling/index.html, /design/, /fabrication/
- services/trimming/index.html and /3-axis-cnc/
- services/quality/index.html
- services/fabrication/index.html
- services/kit-cutting/index.html and /textiles/
- services/processing/metal/index.html
The audit found existing Engineering/Tooling overlap, Fabrication/Metal content duplication, kit-cutting calls like 'Tell me more!', equipment-heavy descriptions and very long WordPress-era pages.
- Make primary capabilities integrated composite manufacturing, relevant verified prepreg/autoclave, infusion/resin-transfer, trimming/machining, tooling, engineering and QA as supported by evidence.
- Write concise technical page content (~150–350 words where appropriate) rather than repetitive long articles. Say what the process is, how it supports the customer, what is verified about Spartec's offering, and how to enquire.
- Acknowledge distinct processes correctly (don't conflate RTM with VARTM, autoclave prepreg with out-of-autoclave methods).
- Rename vague buttons like Tell Me More to relevant destinations.
- Prepare a URL-level matrix KEEP / CONSOLIDATE / DEMOTE FROM NAV / RETIRE PENDING CLIENT APPROVAL. Do not hard-delete legacy pages or issue permanent redirects without approval.

7. CONTACT — contact/index.html
Audit shows the STATIC PREVIEW form saves a local text draft; it does NOT send messages to Spartec. This is a P0 launch blocker. Do not show a false 'submitted' state. Preserve working live contact method, and recommend a secure approved email/form service to implement only after owner authorizes recipient, provider, spam/privacy approach. Test actual delivery once configured. Correct accessibility, required fields, labels, mobile spacing, privacy.

8. HEADER, FOOTER, SITEMAP, SEO AND OTHER 79 STATIC PAGES
- Current review branch now has global WHO WE ARE labels. Verify consistency, not just homepage.
- Check navigation dropdowns, mobile menu, dividers, readable type, anchors, footer, page titles and description tags.
- Keep meaningful technical SEO without keyword-stuffing. Eliminate broken legacy market links, wrong service promotion, inconsistent Carbon Fiber-only framing in corporate marketing. Preserve educational Carbon Fiber content.
- Do not rewrite legal/privacy copy unless connected production practices are actually verified.

9. CERTIFICATIONS AND CLAIMS — IMPORTANT
Existing homepage states 'CMMC Level 2 · C3PAO compliant', 'ITAR regulations compliant', 'Controlled Goods Program · Registered'. These are client-supplied older claims, not independent verification. Request actual status and approved phrasing. A C3PAO is an assessor, not a category of client certification. Never invent/strengthen certifications; do not publish badges unsupported by evidence. Mark unresolved approvals explicitly.

## IMAGES — USER REQUESTED ACTUAL STOCK CHOICES

Read docs/IMAGE_SHORTLIST_2026-12-06.md. If needed, download original free images from their licensed SOURCE PAGES, optimize to local assets, and record photographer, source URL and licence in IMAGE-CREDITS.md. Use stock only as clearly illustrative, never as actual company facilities, staff or delivered products.

Preferred genuine company-site assets already in repo (REVIEW permission/source before promotion):
- assets/dd62d1e8bb-manufacturing-header.jpg (manufacturing/Who We Are)
- assets/661db117b8-resininfusion.jpg (infusion)
- assets/1763eff55f-prepreg.jpg (prepreg)
- assets/27d7bacfad-autoclave-lc.jpg (autoclave educational photography)
- assets/9eace1504a-6axisrouter.jpg (robotic trimming)
- assets/99489ea022-quality-header.jpg (quality)
- assets/8c576079a5-toolingdesign.jpg (tooling)
- assets/e81ee14fe4-engineering-header.jpg (engineering)
- assets/automotive-performance.jpg (existing licensed automotive stock; see IMAGE-CREDITS.md)
- assets/87722b0dd2-carbon-fiber-for-defense-1.jpg (existing defence-related illustrative image; confirm usage rights/claim)
- assets/18d6b5a228-FritoLay-Sprinter-Case-Study2.jpg (existing case study image; confirm usage rights)

New stock candidates in IMAGE_SHORTLIST: dark UAV (Colin Watts), QC material inspection (Ruslan Alekso), carbon-fibre close-up (Madeline Liu), CNC machinery (Jelifer Maniago), optional automotive composite spoiler (Caleb Walley). Use the ones actually suitable and approved; generic stock must NEVER masquerade as Spartec capabilities, clients or production sites.

Tank photos from James are PENDING. Do NOT source tank images from competing manufacturers and imply they are Spartec work.

Crops/quality: genuine photo, original source download, locally optimized WebP/JPEG, responsive srcset or sizes, crisp at 1920–2560 px hero width, strong negative space for text, subtle navy overlay where necessary, no over-darkening, no AI upscaling, no giant blurry/small images. Decorative carbon-fiber pattern should be a small accent, not a substitute for real product photography.

## QUALITY AND TESTING

Run local Chromium/Playwright desktop and mobile. Check 390, 768, 1280, 1440/1920 px at minimum. Check all local routes/links/files via script; all five carousel controls including keyboard End/Home and reduced motion; anchor scrolling, market links Energy and all 10, mobile nav, card CTAs, image licences, missing images, console errors, double H1, focus/alt text, contrast, text cropping, horizontal overflow, enquiry behavior.

The Dec 6 audit previously checked eight representative routes at 1280×800 and 390×844 and found no page errors/missing images/overflow. That does NOT certify the entire website or all real-device behavior.

REQUIRED DELIVERABLES:
1. Commit all verified changes to the safe review branch, not main.
2. Desktop+mobile before/after screenshots for Home, Who We Are, Markets, one division, Manufacturing, Contact and UAV.
3. Updated image/rights register in IMAGE-CREDITS.md.
4. Service-page consolidation + proposed redirects matrix for James.
5. Exact list of missing company-approved wording, photography and certification evidence.
6. Working navigation and link audit with real error counts.
7. Final concise report: files changed, work completed, unresolved blockers, branch SHA, preview URL (if available), production unchanged.

***FINAL BAR:*** Spartec should look credible to a technical buyer evaluating it as a strategic composite-manufacturing partner. Make the real site cleaner and better, not just lengthier. Preserve what James liked, implement what he confirmed, and flag 'maybe' decisions instead of deleting them.