# 02 — Requirements

Each requirement has an ID (`PREFIX-NN`) and acceptance criteria. Reference IDs in test names and
commit bodies. Requirements that build on an open point name it (`OP-xx`, see `01-overview.md`).

**Legal, privacy and accessibility requirements (`PRIV`, `A11Y`) apply to every change.**

Prefixes: `NAV` navigation and layout · `HOME` homepage · `SVC` service pages · `PORT` portfolio ·
`ABOUT` about · `CONT` contact · `BOOK` booking flow · `AVAIL` availability · `DEP` deposits ·
`NOTIF` notifications · `ADMIN` admin area · `AUTH` sign-in · `PRIV` privacy and legal ·
`A11Y` accessibility · `SEO` search and sharing · `PERF` performance · `BRAND` design system ·
`LAUNCH` launch checklist.

---

## NAV — Navigation and layout

**NAV-01 Header.** Every page shows the wordmark (links to home) and the main navigation (OP-06).

- The "Contact & Bookings" link is visible on every page at every screen width, styled as the
  primary CTA. Below 1024 px wide its visible label is shortened to "Contact" (accessible name
  stays "Contact & Bookings").
- The current page is marked with `aria-current="page"`.

**NAV-02 Mobile menu.** Below 1024 px wide the navigation collapses into a menu button.

- The button has an accessible name ("Menu") and `aria-expanded`.
- When open, focus moves into the menu, Escape closes it and focus returns to the button.
- "Contact & Bookings" stays visible outside the menu.

**NAV-03 Footer.** Every page shows: wordmark with "All-round makeup studio · Kortrijk, België",
navigation, the list of services, contact details (OP-16), and links to the privacy policy and
legal notice (PRIV-03).

**NAV-04 URLs.** Dutch, lower-case, hyphenated slugs: `/`, `/services`, `/services/<slug>`,
`/portfolio`, `/over-mij`, `/contact`, `/boeken`, `/privacy`, `/juridisch`. Service slugs are listed
in `01-overview.md`.

## HOME — Homepage

**HOME-01 Sections in order:** hero, services, story, portfolio preview, differentiation, closing
CTA, footer (brandbook p. 12).

- Hero: H1 "Beauty. Artistry. Transformation.", the line "All-round makeup studio en
  professionele makeup artistry in Kortrijk." and the primary CTA "Beschikbaarheid aanvragen".
- Services: one card per service (icon, name, link to its page).
- Story: "Mijn verhaal", the experience line (OP-14), link to `/over-mij`.
- Portfolio preview: 5 items and the link "Bekijk volledig portfolio".
- Differentiation: two blocks, "Persoonlijke beauty — Voor speciale momenten die om jou draaien."
  and "Professionele artistry — Voor creatieve projecten met impact.", each linking to its services.
- Closing CTA: "Klaar om samen iets moois te creëren?" with "Beschikbaarheid aanvragen".

## SVC — Service pages

**SVC-01 Structure.** Every service page has these sections in this order on all screen sizes
(D-03): 01 Hero (service name + one sentence on what it means for you) · 02 Visual block
(portfolio selection) · 03 Voor wie · 04 Wat je kunt verwachten · 05 Mogelijkheden (what is
included or possible; no prices, D-02) · 06 Praktische informatie (duration, location) · FAQ (up to
5 questions) · CTA panel "Klaar om te beginnen? Ik help je graag verder."

- A test renders each of the six services and checks the section order.

**SVC-02 CTA logic.** Each page has exactly one primary CTA and up to three secondary CTAs, chosen
by segment:

| Segment      | Primary CTA               | Secondary CTAs                       |
| ------------ | ------------------------- | ------------------------------------ |
| personal     | Beschikbaarheid aanvragen | Bespreek jouw look · Neem contact op |
| professional | Start een projectaanvraag | Bespreek jouw look · Neem contact op |

- The Makeup page also shows "Bekijk Bridal Makeup & Hair".
- Booking CTAs open `/boeken` with the service preselected.

**SVC-03 Services overview.** `/services` lists all six services with name, one-line description and
link.

**SVC-04 Content.** Service texts, FAQs and practical information come from content files (OP-11);
no copy is hard-coded in components.

## PORT — Portfolio

**PORT-01 Portfolio page.** Shows portfolio items in a grid, filterable by service.

- Each item shows the photo and a caption: look name and photo credit (label style, e.g.
  "Makeup look: Soft Glam · Fotografie: MAQUILLARTY Studio").
- The filter works without JavaScript (links with a query parameter) and updates the URL.

**PORT-02 Image consent.** An item is only published if its content entry records that the person
pictured consented (`consent: true`). The build fails on an item without it.

**PORT-03 Images.** Every image has meaningful Dutch alt text; responsive sizes (`srcset`) and
modern formats are served; images below the fold load lazily.

## ABOUT — About page

**ABOUT-01** `/over-mij` tells the founder's story: makeup artist, hairstylist and educator,
experience (OP-14), approach, and a CTA to booking.

## CONT — Contact

**CONT-01 Contact page.** Shows email, phone, location (OP-16) and a contact form (name, email,
optional phone, message, privacy consent).

- On submit the team receives an email and the client sees "Je aanvraag is ontvangen." (or the
  contact variant "Bedankt, we nemen snel contact met je op.").
- Validation happens on the server; errors are shown next to the field and announced to screen readers.

## BOOK — Booking flow

Flow (brandbook p. 13): 1 service selection → 2 duration → 3 date & time → 4 details →
5 confirmation → 6 deposit (optional) → 7 reminders.

**BOOK-01 Service selection.** The client chooses a service and then an offering or arrangement.

- Only active offerings are shown.
- A service preselected from a CTA skips straight to the offering choice.
- The client may choose "Ik weet het nog niet" for `request`-mode services; the booking then has no offering.

**BOOK-02 Duration.** The system shows the estimated duration of the chosen offering (for example
"± 1 u 30 min"). The client cannot change it.

**BOOK-03 Date and time.** Depends on the booking mode (OP-01):

- `slot`: the client picks a date in a calendar and then a free slot (AVAIL-02). Days without free
  slots are disabled. The calendar is fully keyboard operable.
- `request`: the client may give a preferred date (optional) and skips the calendar.

**BOOK-04 Details form.** Fields (brandbook "Formulierdetails"):

| Field                            | Required | Rules                                                  |
| -------------------------------- | -------- | ------------------------------------------------------ |
| Type afspraak (dienst of pakket) | yes      | Prefilled from step 1                                  |
| Gewenste look of project         | yes      | 10–2000 characters                                     |
| Datumvoorkeur                    | no       | `request` mode only; today or later                    |
| Locatie                          | yes      | Studio or on location; address required if on location |
| Naam                             | yes      | 2–100 characters                                       |
| E-mail                           | yes      | Valid email                                            |
| Telefoon                         | yes      | Valid phone number, Belgian or international           |
| Aanvullende context              | no       | Up to 2000 characters                                  |
| Privacy consent                  | yes      | Checkbox with link to `/privacy` (PRIV-02)             |

- All validation runs on the server; the client-side check is only a convenience.
- Entered data survives going back to an earlier step.

**BOOK-05 Confirmation (review).** The client sees a summary of all choices and details and can edit
each part before submitting.

- On submit a booking is created with status `requested` and a booking reference.
- For `slot` mode, the slot is held (OP-02). If someone else took it meanwhile, the client is sent
  back to step 3 with the message that the time is no longer free.
- The success page says "Je aanvraag is ontvangen.", shows the reference and explains the next step.
- The success URL contains only the booking reference, never personal data.

**BOOK-06 Booking statuses.** `requested` → `confirmed` | `declined` | `expired`; `confirmed` →
`cancelled` | `completed`. Any other transition is rejected by the domain.

**BOOK-07 Spam protection.** The booking and contact forms have a honeypot field and a per-IP rate
limit (proposal: 5 submissions per hour). No third-party captcha.

## AVAIL — Availability

**AVAIL-01 Opening hours.** Weekly opening hours per weekday (several periods per day allowed), in
Europe/Brussels time.

**AVAIL-02 Free slots.** For a `slot` offering on a date, free slots are start times every 15 minutes
where `[start, start + duration + buffer)` lies inside opening hours and overlaps no availability
block and no booking that is `requested` (held) or `confirmed`.

- No slots in the past or within the minimum notice (proposal: 24 hours).
- Bookable up to 6 months ahead (proposal).
- Unit tests cover daylight-saving changes in Europe/Brussels.

**AVAIL-03 Availability blocks.** The team can block periods (holiday, on-location job). Blocks
remove slots immediately.

## DEP — Deposits

Built in roadmap step 7, after OP-03 and OP-04 are decided.

**DEP-01 Policy per offering.** Each offering has deposit policy `required`, `optional` or `disabled`
and, unless disabled, an amount (D-04).

**DEP-02 Payment step.** After the review step: `required` → the client pays before the booking is
submitted; `optional` → the client may pay or skip; `disabled` → no payment step.

**DEP-03 Payment status** comes only from the provider's verified webhook, never from the redirect
back to the site.

## NOTIF — Notifications

**NOTIF-01 Request received.** On a new booking: the client gets an email with the summary and
reference; the team gets an email with a link to the booking in the admin area.

**NOTIF-02 Decision.** When the team confirms or declines, the client gets an email. A confirmation
includes an `.ics` calendar attachment.

**NOTIF-03 Reminders.** Before a confirmed booking the client and the team each get a reminder
(OP-05). Reminders are sent once, even if the job runs twice.

**NOTIF-04 Expired hold.** When a `slot` hold expires (OP-02), the client gets an email that the
time was released, with a link to book again.

**NOTIF-05 Delivery.** Failed sends are retried (proposal: up to 3 times); final failures are visible
in the admin area. Emails follow the brand voice and microcopy and contain no tracking pixels.

## ADMIN — Admin area

**ADMIN-01 Booking inbox.** Lists bookings, newest first, filterable by status and service, showing
reference, service, date or preferred date, and client name.

**ADMIN-02 Booking detail.** Shows all booking data; the team can confirm, decline (optional reason),
cancel or mark as completed, following BOOK-06.

**ADMIN-03 Availability.** The team edits opening hours and availability blocks.

**ADMIN-04 Offerings.** The team edits per offering: name, active, booking mode, duration, buffer,
deposit policy and amount.

## AUTH — Sign-in

**AUTH-01 Team sign-in.** `/admin` and its sub-pages require a signed-in team member; others are
redirected to `/admin/login`.

- Email and password; passwords hashed with Argon2id.
- Session cookie: `HttpOnly`, `Secure`, `SameSite=Lax`; sessions expire after 30 days or on sign-out.
- After 5 failed attempts in 15 minutes for an email, further attempts are refused for 15 minutes.
- Permission checks run in the server load and actions of every admin route, not only in a layout.

## PRIV — Privacy and legal (GDPR, Belgian law)

**PRIV-01 Data minimisation.** We collect only the fields in BOOK-04 and CONT-01.

**PRIV-02 Consent and information.** Forms show a short notice on why we ask the data, link to
`/privacy`, and require the consent checkbox. We store the consent time and privacy policy version.

**PRIV-03 Privacy policy and legal notice.** `/privacy` (controller, purposes, legal basis, retention,
processors, rights, contact, complaint to the Gegevensbeschermingsautoriteit) and `/juridisch`
(company name, address, enterprise number (KBO), VAT number, email). Content: OP-16.

**PRIV-04 Retention.** A daily job anonymises bookings past the retention period (OP-12).

**PRIV-05 Data subject rights.** The team can export (JSON) and erase a client's bookings from the
admin area by email address.

**PRIV-06 No third-party tracking.** No tracking cookies, pixels or third-party fonts/CDNs. The only
cookie is the admin session cookie, so no cookie banner is needed. Fonts are self-hosted.

**PRIV-07 Personal data stays out of URLs and logs** (CLAUDE.md). Logs use the booking reference.

**PRIV-08 Processors.** Every external service that receives personal data (hosting, database,
email, payments) is EU-hosted or covered by a data processing agreement, and listed in the privacy
policy.

## A11Y — Accessibility

**A11Y-01 WCAG 2.2 AA** for all public and admin pages.

- Text contrast at least 4.5:1 (3:1 for text ≥ 24 px, or ≥ 18.66 px bold). Only the colour pairs
  approved in `.claude/design-system/foundations/color.md` are used for text.
- Visible focus indicator on every interactive element.
- Targets at least 24 × 24 px; primary buttons at least 44 px high.
- Animations respect `prefers-reduced-motion`.
- Playwright runs an axe check on every page in the key flows; it must report no violations.

**A11Y-02 Language.** `<html lang="nl-BE">`; English brand phrases are marked `lang="en"` where
they are full sentences.

## SEO — Search and sharing

**SEO-01** Each page has a unique title and meta description, canonical URL and Open Graph tags
with an image.

**SEO-02** `sitemap.xml` and `robots.txt` (admin excluded).

**SEO-03** Structured data `BeautySalon` (LocalBusiness) with address and opening hours on the
homepage and contact page.

## PERF — Performance

**PERF-01** Public pages are server-rendered or prerendered and work without JavaScript, except the
booking calendar, which degrades to a date input and a list of times.

**PERF-02** On a mid-range mobile device: LCP under 2.5 s, CLS under 0.1, INP under 200 ms.

## BRAND — Design system

**BRAND-01** Components use only tokens from `src/lib/design-system/tokens.css`; no raw colour,
font or spacing values in components.

**BRAND-02** Copy follows the tone of voice and microcopy in `.claude/design-system/brand/voice.md`.

**BRAND-03** Photography follows the brandbook image mood (warm, diffuse, natural skin, calm
composition); no generic salon stock.

## LAUNCH — Launch checklist (brandbook p. 15)

**LAUNCH-01** Before go-live, all of these are done and ticked in `05-roadmap.md`: final wordmark,
logo variants and favicon (OP-15); image bank selected; service information final; deposit policy
decided (OP-03); contact details and location filled (OP-16); booking form tested end to end;
automatic confirmation and reminders tested; mobile view checked; metadata and social previews
ready; privacy policy and legal notice published.
