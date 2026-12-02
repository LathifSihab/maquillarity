# 04 — Tech setup

Items marked **(proposal, OP-xx)** are open points from `01-overview.md`. Commands, lint limits
and Git rules are in `CLAUDE.md`; `package.json` is the source of truth for versions.

## Stack

| Area       | Choice                                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------------------------- |
| Framework  | SvelteKit 3, Svelte 5 (runes), TypeScript strict — from the project template                                   |
| Unit tests | The template's unit test runner (`npm run test:watch`)                                                         |
| E2E tests  | Playwright (`npm run test:e2e`), with an axe accessibility check per page (A11Y-01)                            |
| Quality    | ESLint, Prettier, Git hooks — from the template                                                                |
| Database   | PostgreSQL 16+, EU region **(proposal, OP-13)**                                                                |
| Email      | EU-hosted transactional email provider, e.g. Brevo or Mailjet **(proposal, OP-13)**                            |
| Payments   | Mollie, step 7 only **(proposal, OP-04)**                                                                      |
| Fonts      | Cormorant Garamond + Montserrat, self-hosted `.woff2` in `static/fonts/` **(proposal, OP-09)**                 |
| Icons      | Own inline SVG line icons (brandbook icon set), no icon library                                                |
| Styling    | Plain CSS with custom properties from `src/lib/design-system/tokens.css`; component styles in `<style>` blocks |

New libraries (database client, password hashing, email SDK, payment SDK, date handling) are
dependencies: propose each with its reason and wait for approval before installing.

## Architecture

Feature folders and layers as defined in `.claude/rules/architecture.md`. Domain and use cases hold
the rules; routes and components stay thin. Planned features (folder names = commit scopes):

| Feature         | Responsibility                                     | Requirements      |
| --------------- | -------------------------------------------------- | ----------------- |
| `services`      | Service catalogue, offerings, service page content | SVC, ADMIN-04     |
| `portfolio`     | Portfolio items and filtering                      | PORT              |
| `contact`       | Contact form                                       | CONT              |
| `booking`       | Booking flow, statuses, references                 | BOOK, ADMIN-01/02 |
| `availability`  | Opening hours, blocks, free-slot calculation       | AVAIL, ADMIN-03   |
| `notifications` | Email composition, scheduling, sending, reminders  | NOTIF             |
| `deposits`      | Deposit policy and payment provider                | DEP               |
| `team-auth`     | Team sign-in, sessions, lock-out                   | AUTH              |
| `privacy`       | Retention job, export and erasure                  | PRIV-04, PRIV-05  |

Shared, feature-independent UI lives in `src/lib/design-system/`: `tokens.css` (all design values),
`icons/` and `components/`. How to use them is documented in `.claude/design-system/` (foundations,
brand, page patterns and one reference file per component).

External services sit behind ports defined in the domain or use-case layer, with adapters in a
`server/` folder:

- `BookingRepository`, `AvailabilityRepository`, … → PostgreSQL adapters
- `Mailer` → email provider adapter; an in-memory adapter for tests and local development
- `PaymentProvider` → Mollie adapter (step 7)
- `Clock` → system clock; a fixed clock in tests (slots, holds and reminders depend on time)

### Time

All domain time logic uses Europe/Brussels for opening hours and display, and UTC for storage.
Free-slot calculation is a pure domain function with unit tests for daylight-saving changes
(last Sunday of March and of October).

### Scheduled jobs

One protected endpoint per job, called by the host's cron. It requires the header
`Authorization: Bearer $CRON_SECRET` and is safe to run twice.

| Job                  | Frequency        | Does                                                                |
| -------------------- | ---------------- | ------------------------------------------------------------------- |
| `send-notifications` | every 5 minutes  | Sends due rows in `notifications`, retries failures                 |
| `expire-holds`       | every 15 minutes | Moves `requested` slot bookings past `hold_expires_at` to `expired` |
| `daily-maintenance`  | daily, 03:00     | Retention anonymisation (PRIV-04), old sign-in attempts             |

## Environments

| Environment | Purpose                     | Database                     | Email                                | Payments      |
| ----------- | --------------------------- | ---------------------------- | ------------------------------------ | ------------- |
| local       | Development                 | Local PostgreSQL (Docker)    | In-memory / console adapter          | Test mode     |
| preview     | Per pull request or staging | Separate EU database, seeded | Provider sandbox, sends only to team | Test mode     |
| production  | Live site                   | EU database, daily backups   | Provider, live                       | Live (step 7) |

Hosting: EU region **(proposal, OP-13)**; the SvelteKit adapter follows the chosen host.

## Environment variables

Names only; values live in `.env` (Git-ignored) and the host's secret store. Keep `.env.example` in
sync with this list.

| Variable                 | Used by                                  |
| ------------------------ | ---------------------------------------- |
| `DATABASE_URL`           | Database adapters                        |
| `MAIL_API_KEY`           | Mailer adapter                           |
| `MAIL_FROM`              | Sender address                           |
| `TEAM_NOTIFY_EMAIL`      | Team notifications and reminders         |
| `CRON_SECRET`            | Scheduled job endpoints                  |
| `PUBLIC_SITE_URL`        | Absolute links in emails, canonical URLs |
| `MOLLIE_API_KEY`         | Payment adapter (step 7)                 |
| `PRIVACY_POLICY_VERSION` | Stored with each consent (PRIV-02)       |

## Integrations

| Integration       | Direction        | Personal data sent                              | Notes                                                     |
| ----------------- | ---------------- | ----------------------------------------------- | --------------------------------------------------------- |
| Email provider    | out              | Client name, email, booking summary             | Needs a data processing agreement; list in privacy policy |
| Mollie (step 7)   | out + webhook in | Amount, description with booking reference only | Verify each webhook by fetching the payment from the API  |
| Calendar (`.ics`) | out (attachment) | Booking time, service, studio location          | Generated on our server, no external service              |

## Security notes

- CSRF: SvelteKit's built-in origin check stays enabled for form actions.
- Security headers via `hooks.server.ts`: Content-Security-Policy (self only; no external
  scripts, fonts or images), `Referrer-Policy: strict-origin-when-cross-origin`,
  `X-Content-Type-Options: nosniff`, `Permissions-Policy` minimal.
- Admin routes send `X-Robots-Tag: noindex`.
