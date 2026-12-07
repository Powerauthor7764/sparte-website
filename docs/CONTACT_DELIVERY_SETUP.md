# Spartec enquiry delivery and release handoff

The client has authorized website cleanup and a delivery integration. This implementation does not claim that a message has been delivered until the configured mail provider accepts it. The existing official contact page, email and telephone remain visible and usable.

## Enable delivery in Vercel

Configure a Spartec-authorized Resend account and verified sender domain, and Cloudflare Turnstile site/secret keys restricted to the approved preview and production hostnames. Set the following as environment variables in the **sparte-website** project; never commit secrets:

- RESEND_API_KEY (secret)
- CONTACT_FROM_EMAIL (verified Spartec-authorized sender)
- CONTACT_TO_EMAIL (Spartec-approved receiving inbox, e.g. info@sparteccomposites.com if confirmed)
- TURNSTILE_SITE_KEY (public key)
- TURNSTILE_SECRET_KEY (secret)
- CONTACT_DELIVERY_ENABLED=true only after company approval of provider and privacy handling.

Re-deploy after setting variables. GET /api/contact must report enabled=true. Submit a single non-confidential test enquiry with an approved test sender; verify actual receipt and reply-to at the company inbox. Test bad input, missing/expired verification, unavailable provider, and direct-contact fallback. Use Vercel Firewall rate limiting if available for POST /api/contact. No controlled technical data or attachments may be entered.

The project had no environment variables at inspection. Delivery is disabled by default, not falsely reported as working. No external account was created, no email was sent, and no credentials were invented. The previous draft-download behavior has been removed.

## Other release decisions

The duplicate homepage section was already removed on the review branch. Preserve legacy URLs instead of deleting linked educational content; secondary services remain accessible but are not promoted as flagship offerings. Retain the latest ten-market architecture specified in the supplied Cursor brief (earlier audit mentioned six). Remove unsupported certification badge claims from the homepage pending documentary evidence. Images and interim company copy are not independently authenticated; keep illustrative labeling and replace with approved company originals. No change to Scheduler/ForgeFlow.

Production publication requires a fresh build and successful delivery/QA checks; the old main commit remains the rollback baseline. The 61-minute recording was not fully transcribed.
