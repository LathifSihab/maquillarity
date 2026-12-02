# Page patterns

How each page is laid out. Content and section order come from the requirements
(`.claude/docs/02-requirements.md`); this file says how the sections look. Every page: SiteHeader,
`<main id="main">` with sections, SiteFooter. A "Naar de inhoud" skip link is the first focusable
element.

## Section rhythm

- Each section: `padding-block: var(--space-section)`, content in `.container`.
- Alternate grounds to separate sections: canvas → surface-soft or surface-base → canvas. Never two
  coloured sections in a row; the footer and CTA panel are the only espresso areas.
- One H2 per section; the first section of a page holds the H1.

## Homepage (HOME-01)

| Section           | Ground       | Layout (mobile → desktop)                                                                                                |
| ----------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| Hero              | canvas       | Stack: arch image, then text → two columns: text left (H1 in Display style, lead, primary Button `lg`), arch image right |
| Services          | canvas       | Label eyebrow "Diensten", H2, ServiceCards 1 → 2 → 3 columns                                                             |
| Story             | surface-base | Portrait with arch top, "Mijn verhaal" H2, two short paragraphs, text Button to `/over-mij`                              |
| Portfolio preview | canvas       | PortfolioGrid `preview` (5 items), text Button "Bekijk volledig portfolio"                                               |
| Differentiation   | surface-soft | Two blocks side by side from 640 px: label, H3, one sentence, text Button                                                |
| Closing CTA       | canvas       | Centred H2 "Klaar om samen iets moois te creëren?" and primary Button `lg`                                               |

The hero H1 "Beauty. Artistry. Transformation." sets the last word in italic display.

## Service page (SVC-01, SVC-02)

The same template for all six services; content from the service's content file.

| #   | Section                | Layout                                                                                                               |
| --- | ---------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 01  | Hero                   | H1 (service name) and one sentence on what it means for you; image with arch top beside it from 1024 px; primary CTA |
| 02  | Visueel blok           | PortfolioGrid `service` filtered on this service, 3–6 items                                                          |
| 03  | Voor wie               | SectionHeading, short paragraph, optional list of occasions                                                          |
| 04  | Wat je kunt verwachten | SectionHeading, numbered steps or short paragraphs (process, approach)                                               |
| 05  | Mogelijkheden          | SectionHeading, list of possibilities or arrangementen as simple cards; no prices                                    |
| 06  | Praktische informatie  | SectionHeading, definition list with icons: duration (`calendar`), location (`location`)                             |
| —   | FAQ + CTA              | From 1024 px: FaqAccordion (2/3 width) beside CtaPanel (1/3); stacked on mobile, FAQ first                           |

Sections 03–06 use the SectionHeading numbering. The mobile reading order equals the desktop order.

## Services overview (`/services`, SVC-03)

H1 "Diensten", one intro sentence, ServiceCards for all six services. Below the cards: the two
differentiation blocks from the homepage.

## Portfolio (`/portfolio`, PORT-01)

H1, filter links (one per service plus "Alles") styled as Label text with the active one
underlined, PortfolioGrid `full`. Closing CTA as on the homepage.

## About (`/over-mij`, ABOUT-01)

Nav label "Over mij", page title "Mijn verhaal" (OP-08). Arch portrait and H1 side by side from
1024 px; story in body text at `--measure`; a pull quote in the H2 style, italic; experience line;
primary CTA.

## Contact (`/contact`, CONT-01)

Two columns from 1024 px: left the intro "Een vraag? We denken graag met je mee." and contact
details with icons (`message`, `location`); right the contact form in `--container-narrow`
width, FormFields and a primary Button "Verstuur".

## Legal pages (`/privacy`, `/juridisch`)

Narrow container, H1, body text with H2 per topic. No images, no CTA.

## Navigation and sitemap

Proposal from open point OP-06:

```
Home
Over mij
Services
├─ Makeup
├─ Bridal Makeup & Hair
├─ SFX & Grime
├─ Commercial, Film & TV
├─ Face & Body Art
└─ Styling Support
Bridal                    (shortcut to Bridal Makeup & Hair)
Portfolio
Commercial, Film & TV     (shortcut)
Contact & Bookings        (always visible, primary)
```

Labels are short and recognisable; one CTA style across the site. See `components/site-header.md`
and `components/site-footer.md`.

## States

- **Empty**: a short sentence in the brand voice and a way forward ("Hier komen binnenkort nieuwe
  looks. Bekijk ondertussen de diensten.").
- **Not found (404)**: H1 "Deze pagina bestaat niet (meer)", links to home and services.
- **Error (500)**: H1 "Er liep iets mis", a retry link and contact details.
