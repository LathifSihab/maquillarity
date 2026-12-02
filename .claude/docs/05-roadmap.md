# 05 — Roadmap

**Current step: 1 — Foundation and design system.**

Work one step at a time, in order. Each task names its requirement IDs. Tick a task (`[x]`) in the
same commit that finishes it. A step is done when all its tasks are ticked and `npm run verify` and
`npm run test:e2e` pass; then move the "Current step" line to the next step.

## Recording decisions

When a question gets answered (an open point, or a gap found while building):

1. Add a row to the decision log in `01-overview.md`: next `D-NN` ID, date, decision, reason.
2. If it settles an open point, remove that `OP-NN` row and write "(was OP-NN)" in the decision.
3. Update every plan document the decision affects, in the same commit.
4. Commit as `docs(plan): record D-NN <short subject>`.

New open questions go to the open-points table with the next `OP-NN` ID and a proposal.

---

## Step 1 — Foundation and design system

- [x] Add self-hosted font files to `static/fonts/` and `@font-face` rules (OP-09, PRIV-06)
- [x] Import `src/lib/design-system/tokens.css` and a base stylesheet in the root layout (BRAND-01)
- [x] Set `<html lang="nl-BE">` and security headers in `hooks.server.ts` (A11Y-02, 04-tech-setup)
- [x] Base stylesheet from `.claude/design-system/foundations/typography.md` and `layout.md`
- [x] Build the shared components, each from its file in `.claude/design-system/components/`:
      Icon, Button, SectionHeading, ServiceCard, CtaPanel, FaqAccordion, PortfolioGrid,
      FormField (+ TextInput, TextArea, Select, Checkbox, RadioGroup), BookingSteps (BRAND-01, A11Y-01)
- [x] Build Wordmark, SiteHeader with persistent "Contact & Bookings", mobile menu and footer (NAV-01 … 03)
- [x] Playwright: header, mobile menu and footer on mobile and desktop widths, with axe check
- [ ] Delete the template's example feature once the first real feature exists (ask first: file deletion)

## Step 2 — Public site

- [ ] Replace `plannedPath()` with `resolve()` once the routes exist; delete
      `src/lib/site/planned-path.ts` (D-07; ask first: file deletion)
- [ ] Content files and loader for the six service pages, with `[TODO]` placeholders (SVC-04, OP-11)
- [ ] Service page template with the six sections, FAQ and CTA logic (SVC-01, SVC-02)
- [ ] Services overview page (SVC-03)
- [ ] Homepage (HOME-01)
- [ ] Portfolio page, filter and consent check (PORT-01 … 03)
- [ ] About page (ABOUT-01)
- [ ] Privacy policy and legal notice pages, with placeholders (PRIV-03)
- [ ] SEO: titles, descriptions, Open Graph, sitemap, robots, structured data (SEO-01 … 03)
- [ ] Playwright: home → service page → CTA reaches `/boeken` with the service preselected

## Step 3 — Database and booking requests

- [ ] Choose and approve database client and hosting (OP-13) — ask first
- [ ] Migrations: `services`, `offerings`, `bookings` with seed data for the six services — ask first
- [ ] Booking domain: statuses and transitions, reference generation, validation (BOOK-04, BOOK-06)
- [ ] Booking flow for `request` mode: service, offering, duration, details, review, success (BOOK-01 … 05)
- [ ] Spam protection (BOOK-07)
- [ ] Contact form (CONT-01)
- [ ] Playwright: full request-mode booking on mobile width

## Step 4 — Notifications

- [ ] `Mailer` port, in-memory adapter, provider adapter (OP-13) — ask first for the SDK
- [ ] Migration `notifications` — ask first
- [ ] Request-received emails to client and team (NOTIF-01)
- [ ] `send-notifications` job with retries (NOTIF-05)

## Step 5 — Admin area

- [ ] Migrations `team_members`, `sessions`, `sign_in_attempts` — ask first
- [ ] Team sign-in, sessions, lock-out, route protection (AUTH-01)
- [ ] Booking inbox and detail with confirm, decline, cancel, complete (ADMIN-01, ADMIN-02)
- [ ] Decision emails with `.ics` attachment (NOTIF-02)
- [ ] Offerings settings (ADMIN-04)
- [ ] Export and erasure by email (PRIV-05)
- [ ] Playwright: sign in, confirm a booking, sign out

## Step 6 — Slot booking and reminders

- [ ] Migrations `opening_hours`, `availability_blocks`, exclusion constraint on bookings — ask first
- [ ] Free-slot calculation as a pure domain function, including daylight-saving tests (AVAIL-02)
- [ ] Opening hours and blocks in the admin area (AVAIL-01, AVAIL-03, ADMIN-03)
- [ ] Date-and-time step for `slot` mode with accessible calendar and no-JS fallback (BOOK-03, PERF-01)
- [ ] Slot hold and `expire-holds` job (OP-02, NOTIF-04)
- [ ] Reminders to client and team (NOTIF-03, OP-05)
- [ ] Retention job (PRIV-04)
- [ ] Playwright: slot booking; two clients choosing the same slot

## Step 7 — Deposits (after OP-03 and OP-04 are decided)

- [ ] Migration `deposits` — ask first
- [ ] `PaymentProvider` port and Mollie adapter — ask first for the SDK
- [ ] Payment step according to deposit policy (DEP-01, DEP-02)
- [ ] Verified webhook (DEP-03)

## Step 8 — Launch

- [ ] Final wordmark, logo variants, favicon (OP-15)
- [ ] Image bank selected; portfolio filled with consented photos (PORT-02)
- [ ] Final service texts, contact details, location and opening hours (OP-16)
- [ ] Deposit policy decided (OP-03)
- [ ] Booking form tested end to end on production
- [ ] Confirmation and reminder emails tested on production
- [ ] Mobile view checked on real devices
- [ ] Metadata and social previews checked
- [ ] Privacy policy and legal notice final; processors listed (PRIV-03, PRIV-08)
- [ ] Performance budget met (PERF-02)
