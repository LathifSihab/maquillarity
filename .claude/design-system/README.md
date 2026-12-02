# MAQUILLARTY design system

Reference for building the MAQUILLARTY website and booking system. Source: the MAQUILLARTY
brandbook (December 2026). The brand in one line: **calm luxury** — warm ivory space, fine serif
headlines, quiet detail.

Sources of truth:

- **Values**: `src/lib/design-system/tokens.css`. These files name tokens; they never redefine them.
- **Rules every edit follows**: `.claude/rules/design-system.md` (loads with Svelte and CSS files).
- **Reference** (this folder): open the file that matches the task.

## Which file to read

| Task                                                        | Read                                |
| ----------------------------------------------------------- | ----------------------------------- |
| Choosing colours, checking contrast                         | `foundations/color.md`              |
| Headings, text styles, fonts                                | `foundations/typography.md`         |
| Spacing, grid, breakpoints, corners, borders, motion, focus | `foundations/layout.md`             |
| Writing any interface text, labels, errors, emails          | `brand/voice.md`                    |
| Photos, alt text, icons, ornaments, the wordmark            | `brand/imagery.md`                  |
| Building or changing a page                                 | `patterns/pages.md`                 |
| Anything in the booking flow                                | `patterns/booking-flow.md`          |
| Building or changing a shared component                     | `components/<name>.md` (list below) |

## Components

Shared components live in `src/lib/design-system/components/`. Each reference file holds purpose,
anatomy, variants, states, a proposed props API, reference CSS and accessibility rules.

| Component      | File                            | Used for                                       |
| -------------- | ------------------------------- | ---------------------------------------------- |
| Button         | `components/button.md`          | Every action and CTA                           |
| Icon           | `components/icon.md`            | Line icons from the brand set                  |
| SectionHeading | `components/section-heading.md` | Numbered section titles on service pages       |
| ServiceCard    | `components/service-card.md`    | Service entries on home and services overview  |
| CtaPanel       | `components/cta-panel.md`       | Closing call to action on every service page   |
| FaqAccordion   | `components/faq-accordion.md`   | FAQ block on service pages                     |
| PortfolioGrid  | `components/portfolio-grid.md`  | Portfolio page, previews, service visual block |
| FormField      | `components/form-field.md`      | Text, email, phone, textarea, select, checkbox |
| BookingSteps   | `components/booking-steps.md`   | Progress indicator in the booking flow         |
| SiteHeader     | `components/site-header.md`     | Header, desktop navigation, mobile menu        |
| SiteFooter     | `components/site-footer.md`     | Footer on every page                           |

Props APIs are proposals: build them, keep them easy to change. A component that is not listed is
a gap: propose it in chat before building it.

## Principles

1. **Space first.** Generous white space carries the premium feel. When in doubt, add space and
   remove decoration.
2. **One clear action.** One primary button per view; everything else is secondary or text.
3. **Readable before beautiful.** Every text pair meets WCAG AA; decorative colours never carry text.
4. **Refined detail.** Hairlines, arches and a fine serif instead of shadows, gradients and effects.
5. **Warm and personal.** Copy speaks to one person ("je/jouw"), calmly and concretely.

## Visual reference

A browsable version with live component previews, the cover and the icon set is published as the
"MAQUILLARTY" design system artifact. The markdown in this folder is what agents build from.
