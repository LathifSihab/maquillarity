# 01 — Overview

Source: `MAQUILLARTY_brandbook.pdf` (Canva, 15 pages, December 2026). Where this plan and the
brandbook disagree, this plan wins; contradictions found in the brandbook are listed under
[Open points](#open-points).

## Context

MAQUILLARTY is an all-round makeup studio in Kortrijk, Belgium, run by a makeup artist,
hairstylist and educator with close to 20 years of experience. Tagline: **Beauty. Artistry.
Transformation.**

We are building the studio's website and a booking system:

- a marketing site (home, services, portfolio, about, contact) that follows the brandbook's
  sitemap, page templates, visual language and tone of voice;
- a booking flow that takes a client from "interested" to a confirmed booking, with optional
  deposits and automatic reminders;
- a small admin area so the team can handle bookings and availability efficiently.

### Audiences

| Segment               | Who                                             | Main services                |
| --------------------- | ----------------------------------------------- | ---------------------------- |
| Personal beauty       | Private clients (day, evening, festival, event) | Makeup                       |
| Personal beauty       | Brides                                          | Bridal Makeup & Hair         |
| Professional artistry | Commercial and audiovisual clients              | Commercial, Film & TV        |
| Professional artistry | Creative productions and projects               | SFX & Grime, Face & Body Art |

Styling Support (advice and support for shoots, shows and events) serves both segments.

### Brand personality and voice (summary)

Warm, expert, artistic, refined, versatile, reassuring, premium. Voice: warm and personal, expert
and clear, artistic but not vague, premium but not distant, reassuring and inviting. We avoid
exaggerated promises, clichés, shouty superlatives and needless jargon. Interface copy is Dutch
(Flemish), addressing the client as "je/jouw". Full guide: `.claude/design-system/brand/voice.md`.

## Domain terms

Use these terms in code (English column), tests and interface (Dutch column).

| Code term          | Interface (nl-BE)        | Meaning                                                                                                                                |
| ------------------ | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Service            | Dienst                   | One of the six top-level services (see below). Has its own service page.                                                               |
| Offering           | (offering's own name)    | A bookable item within a service, e.g. "Day makeup". Has a duration and a deposit policy.                                              |
| Arrangement        | Arrangement              | An offering that bundles several parts into a package. Bridal packages are always arrangements.                                        |
| Booking            | Boeking / aanvraag       | A client's request for an offering or service. Starts as `requested`, the team confirms it.                                            |
| Booking mode       | —                        | How a booking is made: `slot` (client picks an available time) or `request` (client gives an optional preferred date; the team plans). |
| Booking reference  | Referentie               | Short random public code of a booking (for example `MQ-7K3P9X`); used instead of personal data.                                        |
| Slot               | Tijdslot                 | An available start time for a `slot`-mode offering.                                                                                    |
| Availability       | Beschikbaarheid          | Opening hours minus availability blocks minus existing bookings.                                                                       |
| Availability block | —                        | A period when the team is unavailable (holiday, on-location job).                                                                      |
| Desired look       | Gewenste look of project | The client's description of the look or project they want.                                                                             |
| Location           | Locatie                  | Where the work happens: `studio` or `on_location` (with an address or description).                                                    |
| Deposit            | Voorschot                | An advance payment for a booking.                                                                                                      |
| Deposit policy     | —                        | Per offering: `required`, `optional` or `disabled`.                                                                                    |
| Reminder           | Herinnering              | Automatic message before a confirmed booking, to the client and to the team.                                                           |
| Client             | Klant                    | The person who makes a booking. Has no account.                                                                                        |
| Team member        | Team                     | A person who signs in to the admin area and handles bookings.                                                                          |
| Portfolio item     | Portfolio                | A photo with its look name, service and credit, shown on the portfolio and service pages.                                              |
| Look               | Look                     | A named makeup style shown in captions, e.g. "Soft Glam".                                                                              |

### Services

Order and names follow the brandbook's service architecture. Short names in navigation; all
details on the service page.

| #   | Service (nav name)    | Slug                 | Segment      | Includes                                                           |
| --- | --------------------- | -------------------- | ------------ | ------------------------------------------------------------------ |
| 1   | Makeup                | `makeup`             | personal     | Day, evening, festival and event makeup                            |
| 2   | Bridal Makeup & Hair  | `bridal-makeup-hair` | personal     | Bridal makeup and hairstyling; packages are called "arrangementen" |
| 3   | SFX & Grime           | `sfx-grime`          | professional | Ageing, moustaches, bald caps, character transformations           |
| 4   | Commercial, Film & TV | `commercial-film-tv` | professional | Makeup for commercials, film sets, TV and other visual media       |
| 5   | Face & Body Art       | `face-body-art`      | professional | Face painting, body painting and custom creative projects          |
| 6   | Styling Support       | `styling-support`    | both         | Makeup advice and support for shoots, shows and events             |

## Decision log

Record decisions as described in `05-roadmap.md`. Newest last.

| ID   | Date       | Decision                                                                                                                                                         | Reason                                                                          |
| ---- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| D-01 | 2026-12-02 | The bridal service is named "Bridal Makeup & Hair" everywhere; bridal packages are "arrangementen".                                                              | Brandbook decision note: short, recognisable names.                             |
| D-02 | 2026-12-02 | Service pages show no prices.                                                                                                                                    | Brandbook service template: "Geen prijzen, wel duidelijkheid".                  |
| D-03 | 2026-12-02 | Every service page uses the same six-section structure, CTA logic, voice and mobile reading order.                                                               | Brandbook web-developer note.                                                   |
| D-04 | 2026-12-02 | Deposit policy is configurable per offering: `required`, `optional` or `disabled`.                                                                               | Brandbook booking page ("BELANGRIJK").                                          |
| D-05 | 2026-12-02 | "Contact & Bookings" is permanently visible in the header on every page and screen size.                                                                         | Brandbook navigation recommendation.                                            |
| D-06 | 2026-12-02 | Clients book without an account.                                                                                                                                 | Brandbook flow has no sign-up step; less personal data to protect.              |
| D-07 | 2026-12-02 | Links to pages whose route does not exist yet use one typed cast, `plannedPath()` in `src/lib/site/planned-path.ts`, instead of `resolve()`; step 2 replaces it. | SvelteKit 3's typed `resolve()` accepts only existing routes; approved in chat. |

## Open points

Not decided. Build the written proposal, keep it easy to change, and never treat it as final.
When one is decided, move it to the decision log.

| ID    | Question                                                                                                                                                                                                                     | Proposal (build this until decided)                                                                                                                                                                             |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| OP-01 | The brandbook flow says "choose an available date and time", but the form lists "date preference (optional)" and the CTA says "request availability". Which is it?                                                           | Both, per offering, via **booking mode**: Makeup offerings use `slot`; Bridal, SFX & Grime, Commercial Film & TV, Face & Body Art and Styling Support use `request`. Booking mode is a setting on the offering. |
| OP-02 | Is a `slot` booking confirmed immediately, or does the team confirm it?                                                                                                                                                      | The team confirms. A requested slot is held for 48 hours; if not confirmed by then it is released and the client is told.                                                                                       |
| OP-03 | Deposit business policy (which offerings, which amount, refund rules)?                                                                                                                                                       | All offerings start with deposit policy `disabled`. Payments are built in roadmap step 7, once the policy is set (brandbook launch checklist).                                                                  |
| OP-04 | Payment provider for deposits?                                                                                                                                                                                               | Mollie (supports Bancontact, common in Belgium), behind a payment port so it can be swapped.                                                                                                                    |
| OP-05 | Reminder timing and channel?                                                                                                                                                                                                 | Email only. Client reminder 48 hours before a confirmed booking; team reminder at the same moment. Times are configuration, not code.                                                                           |
| OP-06 | Sitemap conflict: the sitemap lists "Bridal" as a top-level item, the desktop header example omits it, the mobile menu includes it. Styling Support appears in no navigation. Commercial, Film & TV sits outside "Services". | Top navigation: Home · Over mij · Services · Bridal · Portfolio · Commercial, Film & TV · Contact & Bookings (sitemap version). Services overview lists all six services, Styling Support included.             |
| OP-07 | Interface language: the brandbook mixes English labels (Home, Services, Contact & Bookings) and Dutch (Over mij, Diensten). Is French or English needed?                                                                     | Dutch (nl-BE) only at launch, keeping the brandbook's English labels where it uses them. All interface strings live in one messages module per feature so a second language can be added.                       |
| OP-08 | "About / Mijn verhaal" (sitemap) vs "Over mij" (footer, service template).                                                                                                                                                   | Nav label "Over mij", page title "Mijn verhaal", URL `/over-mij`.                                                                                                                                               |
| OP-09 | Fonts: brandbook recommends Cormorant Garamond **or** Playfair Display, and Montserrat **or** DM Sans.                                                                                                                       | Cormorant Garamond (display) and Montserrat (body), self-hosted (no Google Fonts CDN, see PRIV-06).                                                                                                             |
| OP-10 | Main CTA in the brandbook is light text on Dusty rose `#B9858C`: contrast 3.1:1, below WCAG AA (4.5:1).                                                                                                                      | Add a derived shade **Rose deep `#965660`** (5.2:1 on Warm ivory) for buttons and links. Dusty rose stays for decorative use. Needs brand owner approval.                                                       |
| OP-11 | How does the owner edit service texts, FAQs and portfolio photos?                                                                                                                                                            | Content files in the repository (one per service, plus portfolio data) for launch. A CMS is a later decision.                                                                                                   |
| OP-12 | Retention period for booking personal data?                                                                                                                                                                                  | Anonymise client name, email, phone, notes and location 12 months after the booking date (or after creation for bookings without a date).                                                                       |
| OP-13 | Hosting, database host and email provider?                                                                                                                                                                                   | EU-hosted: PostgreSQL in an EU region; transactional email from an EU provider (candidates: Brevo, Mailjet). See `04-tech-setup.md`.                                                                            |
| OP-14 | Experience claim: "bijna 20 jaar" (positioning) vs "20 jaar" (homepage).                                                                                                                                                     | "Bijna 20 jaar ervaring" until the owner confirms.                                                                                                                                                              |
| OP-15 | Final wordmark, logo variants, favicon and minimum size are "nog te bepalen".                                                                                                                                                | Text wordmark "MAQUILLARTY" set in the display font, and an "M" monogram for favicon, as placeholders that are easy to replace.                                                                                 |
| OP-16 | Studio address, contact details, opening hours, image bank and final service texts.                                                                                                                                          | Placeholders marked `[TODO]` in content files; launch is blocked until they are filled (see LAUNCH requirements).                                                                                               |
| OP-17 | Analytics?                                                                                                                                                                                                                   | None at launch. If wanted later: a cookieless, EU-hosted tool so no cookie banner is needed.                                                                                                                    |
| OP-18 | The brandbook credits "Cirque du Soleil" experience as "supplied by the client". May we publish it?                                                                                                                          | Leave it out of the site until the owner confirms the wording.                                                                                                                                                  |
