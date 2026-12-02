# 03 — Data model

PostgreSQL (OP-13). Conventions:

- Table and column names in `snake_case`, tables plural.
- Primary keys `uuid` (`gen_random_uuid()`), except `services`, which uses its slug.
- Timestamps are `timestamptz`, stored in UTC; the interface shows Europe/Brussels time.
- Money is stored in euro cents as `integer`.
- Enumerations are `text` with a `CHECK` constraint, so adding a value is a small migration.
- Every table has `created_at timestamptz not null default now()`; mutable tables also have
  `updated_at`.
- Schema changes go through a migration and need approval first (CLAUDE.md "Ask first").

```
services 1──* offerings
services 1──* bookings *──0..1 offerings
bookings 1──* notifications
bookings 1──0..1 deposits
team_members 1──* sessions
opening_hours, availability_blocks (stand-alone)
```

Content that the team does not edit in the admin area (service page texts, FAQs, portfolio) lives in
content files, not in the database (OP-11).

## services

The six services from `01-overview.md`. Seeded by migration; not editable in the admin area.

| Column       | Type     | Constraints                                      |
| ------------ | -------- | ------------------------------------------------ |
| `slug`       | text     | PK; e.g. `makeup`                                |
| `name`       | text     | not null; e.g. "Bridal Makeup & Hair"            |
| `segment`    | text     | not null; `personal` \| `professional` \| `both` |
| `sort_order` | smallint | not null, unique                                 |
| `is_active`  | boolean  | not null, default true                           |

## offerings

Bookable items within a service (BOOK-01, ADMIN-04).

| Column                 | Type     | Constraints                                                                 |
| ---------------------- | -------- | --------------------------------------------------------------------------- |
| `id`                   | uuid     | PK                                                                          |
| `service_slug`         | text     | not null, FK → `services.slug`                                              |
| `name`                 | text     | not null; unique per service                                                |
| `kind`                 | text     | not null; `single` \| `arrangement`                                         |
| `booking_mode`         | text     | not null; `slot` \| `request` (OP-01)                                       |
| `duration_minutes`     | integer  | null; > 0 and a multiple of 15; **required when `booking_mode = 'slot'`**   |
| `buffer_minutes`       | integer  | not null, default 0, ≥ 0; time kept free after the booking                  |
| `deposit_policy`       | text     | not null, default `disabled`; `required` \| `optional` \| `disabled` (D-04) |
| `deposit_amount_cents` | integer  | null; > 0; **required unless `deposit_policy = 'disabled'`**                |
| `is_active`            | boolean  | not null, default true                                                      |
| `sort_order`           | smallint | not null, default 0                                                         |

## bookings

One row per booking (BOOK-05, BOOK-06).

| Column                   | Type        | Constraints                                                                                   |
| ------------------------ | ----------- | --------------------------------------------------------------------------------------------- |
| `id`                     | uuid        | PK; internal only, never shown                                                                |
| `reference`              | text        | not null, unique; random, format `MQ-` + 6 characters from an unambiguous alphabet            |
| `service_slug`           | text        | not null, FK → `services.slug`                                                                |
| `offering_id`            | uuid        | null ("Ik weet het nog niet"), FK → `offerings.id`; only null for `request` mode              |
| `booking_mode`           | text        | not null; copied from the offering at creation (`request` when no offering)                   |
| `status`                 | text        | not null; `requested` \| `confirmed` \| `declined` \| `expired` \| `cancelled` \| `completed` |
| `starts_at`              | timestamptz | null; required for `slot` mode                                                                |
| `ends_at`                | timestamptz | null; required for `slot` mode; `ends_at > starts_at`; includes buffer                        |
| `preferred_date`         | date        | null; only for `request` mode                                                                 |
| `hold_expires_at`        | timestamptz | null; set for `slot` mode while `requested` (OP-02)                                           |
| `desired_look`           | text        | not null; 10–2000 characters                                                                  |
| `location_type`          | text        | not null; `studio` \| `on_location`                                                           |
| `location_details`       | text        | null; required when `on_location`                                                             |
| `client_name`            | text        | not null (nullable after anonymisation)                                                       |
| `client_email`           | text        | not null (nullable after anonymisation); stored lower-case                                    |
| `client_phone`           | text        | not null (nullable after anonymisation); E.164 format                                         |
| `notes`                  | text        | null; up to 2000 characters                                                                   |
| `privacy_consent_at`     | timestamptz | not null                                                                                      |
| `privacy_policy_version` | text        | not null                                                                                      |
| `decision_reason`        | text        | null; internal note when declined or cancelled                                                |
| `decided_at`             | timestamptz | null                                                                                          |
| `anonymised_at`          | timestamptz | null; set by the retention job (PRIV-04); client fields are null afterwards                   |

Constraints and indexes:

- **No double booking:** an exclusion constraint on `tstzrange(starts_at, ends_at)` for rows with
  status `requested` or `confirmed` (needs the `btree_gist` extension: ask first). The domain also
  checks this, but the database is the final guard against two clients submitting at once.
- `CHECK`: `slot` mode ⇒ `starts_at` and `ends_at` not null; `request` mode ⇒ both null.
- Index on `(status, starts_at)` for the inbox and reminder job; index on `client_email` for
  PRIV-05.

## opening_hours

Weekly opening periods (AVAIL-01). Several rows per weekday allowed.

| Column       | Type     | Constraints                          |
| ------------ | -------- | ------------------------------------ |
| `id`         | uuid     | PK                                   |
| `weekday`    | smallint | not null; 1 (Monday) – 7 (Sunday)    |
| `start_time` | time     | not null; local time Europe/Brussels |
| `end_time`   | time     | not null; `end_time > start_time`    |

## availability_blocks

Periods when no slots are offered (AVAIL-03).

| Column      | Type        | Constraints                    |
| ----------- | ----------- | ------------------------------ |
| `id`        | uuid        | PK                             |
| `starts_at` | timestamptz | not null                       |
| `ends_at`   | timestamptz | not null; `> starts_at`        |
| `reason`    | text        | null; internal, no client data |

## notifications

Outgoing emails, one row per message, so each is sent exactly once (NOTIF-01 … 05).

| Column       | Type        | Constraints                                                                                                                                                                |
| ------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`         | uuid        | PK                                                                                                                                                                         |
| `booking_id` | uuid        | not null, FK → `bookings.id`, on delete cascade                                                                                                                            |
| `kind`       | text        | not null; `request_received_client` \| `request_received_team` \| `confirmed_client` \| `declined_client` \| `hold_expired_client` \| `reminder_client` \| `reminder_team` |
| `send_at`    | timestamptz | not null                                                                                                                                                                   |
| `sent_at`    | timestamptz | null                                                                                                                                                                       |
| `attempts`   | smallint    | not null, default 0                                                                                                                                                        |
| `last_error` | text        | null; no personal data                                                                                                                                                     |

- Unique `(booking_id, kind)`.
- Index on `send_at` where `sent_at is null`.

## deposits

Roadmap step 7 (DEP). Created only when a deposit is paid or started.

| Column                | Type        | Constraints                                                       |
| --------------------- | ----------- | ----------------------------------------------------------------- |
| `id`                  | uuid        | PK                                                                |
| `booking_id`          | uuid        | not null, unique, FK → `bookings.id`                              |
| `amount_cents`        | integer     | not null; > 0                                                     |
| `provider`            | text        | not null; e.g. `mollie` (OP-04)                                   |
| `provider_payment_id` | text        | not null, unique                                                  |
| `status`              | text        | not null; `open` \| `paid` \| `failed` \| `expired` \| `refunded` |
| `paid_at`             | timestamptz | null                                                              |

## team_members

| Column          | Type | Constraints                  |
| --------------- | ---- | ---------------------------- |
| `id`            | uuid | PK                           |
| `email`         | text | not null, unique; lower-case |
| `name`          | text | not null                     |
| `password_hash` | text | not null; Argon2id           |

## sessions

| Column           | Type        | Constraints                                                                 |
| ---------------- | ----------- | --------------------------------------------------------------------------- |
| `id`             | text        | PK; SHA-256 hash of the session token (the raw token is only in the cookie) |
| `team_member_id` | uuid        | not null, FK → `team_members.id`, on delete cascade                         |
| `expires_at`     | timestamptz | not null                                                                    |

## sign_in_attempts

For the lock-out in AUTH-01. Rows older than 24 hours are deleted by the daily job.

| Column         | Type        | Constraints             |
| -------------- | ----------- | ----------------------- |
| `id`           | uuid        | PK                      |
| `email`        | text        | not null; lower-case    |
| `succeeded`    | boolean     | not null                |
| `attempted_at` | timestamptz | not null, default now() |

## Content files (not in the database)

Shape proposal for OP-11; final location follows `.claude/rules/architecture.md`.

- **Service page** (one per service slug): hero sentence, "Voor wie", "Wat je kunt verwachten",
  "Mogelijkheden" list, practical information, up to 5 FAQ entries, SEO title and description.
- **Portfolio item**: image path, alt text, service slug, look name, photo credit,
  `consent: true` (PORT-02), `featured` (homepage preview).
