# CLAUDE.md

<!-- Template note (stripped from Claude's context): this file needs no per-project edits. Put the
project's plan in .claude/docs/ using the five file names below, and delete the example feature once
the first real feature exists. -->

## This project

The project's plan lives in `.claude/docs/` and is the source of truth for what to build. Read the
file that matches your task before writing code:

- `01-overview.md`: context, domain terms, decision log and open points
- `02-requirements.md`: requirements by ID (for example `AUTH-01`) with acceptance criteria
- `03-data-model.md`: tables, fields and constraints
- `04-tech-setup.md`: stack, architecture, environments and integrations
- `05-roadmap.md`: the current step and its tasks

If `.claude/docs/` or one of these files is missing, ask for the plan before writing code.

Project rules:

- Use the domain terms from `01-overview.md` in code, tests and the interface, so code and plan say
  the same thing.
- Open points listed in `01-overview.md` are not decided. Build their written proposal, keep it easy
  to change, and never treat a proposal as final.
- Legal and privacy requirements in `02-requirements.md` (for example GDPR) apply to every change.
- Keep the plan current: tick roadmap tasks when they are done, and record decisions the way
  `05-roadmap.md` describes.

## Commands

- `npm run verify`: format check, lint, type check and unit tests. Run it before reporting a task as done.
- `npm run test:watch`: unit tests in watch mode while working test-first.
- `npm run test:coverage`: unit tests with a coverage report (report only, no minimum).
- `npm run test:e2e`: Playwright end-to-end tests (builds the app first).
- `npm run format`: format every file with Prettier.

## Ask first

Ask in chat and wait for a clear yes before you:

- add, remove or upgrade a dependency
- change the database schema or add a migration
- delete a file
- deviate from the plan documents
- silence a safety check: `@ts-expect-error`, `@ts-ignore`, `eslint-disable`, `.skip` or `.only` on a test, or weakening any lint, type or test setting
- use an external (third-party) skill or plugin
- fill a gap the plan does not cover; ask the question rather than assuming the answer

## Workflow

1. Read the plan documents and the existing code for the feature you are changing.
2. For anything larger than a small fix, propose a short plan (files, steps, tests) and wait for approval.
3. Write business rules and use cases test-first: one failing test, the least code that passes it, then refactor. Repeat per behaviour.
4. Keep route files and components thin; logic lives in the feature's domain and use cases.
5. Cover key user flows with Playwright tests.
6. Finish when `npm run verify` passes with no new warnings. Report what you ran and the result.

**Boy Scout rule:** in files you are already changing, make small cleanups (clearer names, extracting a
function, removing dead code) and list them in your summary. Larger refactors go through "Ask first".

## Standards

Code follows _Clean Code_ and a light version of _Clean Architecture_ (Robert C. Martin). Details are in
`.claude/rules/`, which load when you work on matching files:

- `clean-code.md`: names, functions, comments, errors, formatting
- `architecture.md`: feature folders, layers and the Dependency Rule
- `testing.md`: test-first workflow and what good tests look like
- `svelte.md`: components and routes
- `database.md`: migrations and SQL

ESLint and Prettier enforce the hard limits: functions up to 20 lines, up to 3 parameters, files aim for
200 lines (warning) with 500 as the hard limit, lines up to 100 characters, exhaustive `switch` on union
types, and the architecture's import rules. A hook formats and lints every file you edit; fix what it reports.

## Security

- Secrets (API keys, passwords, connection strings) live in environment variables or `.env` files, which
  Git ignores. Never in code, tests or commit messages.
- Validate all input and check permissions on the server.
- Database queries use parameters, never strings built from user input.
- Keep personal data (names, emails, phone numbers) out of URLs and logs.

## Git

- Commit messages follow Conventional Commits: `type(scope): subject`, for example
  `feat(leads): add country filter`. Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`,
  `build`, `ci`, `chore`. The scope is the feature folder name. Subject in imperative mood, lower case,
  no full stop.
- One logical change per commit.
- Git hooks run format, lint and type checks on commit, check the message, and run unit tests on push.

## SvelteKit 3 notes

These differ from older SvelteKit versions your training data may cover. When unsure, check
https://svelte.dev/docs/kit before writing code.

- Import shared code through `#lib/...` (not `$lib`), with the `.js` extension:
  `import { createGreeting } from '#lib/features/example/domain/greeting.js'`.
- Svelte 5 runes mode is on for all project files: `$props`, `$state`, `$derived`, `$effect`.
- Any file in a `server/` folder or named `*.server.ts` is server-only; SvelteKit refuses to bundle it
  into the browser.
