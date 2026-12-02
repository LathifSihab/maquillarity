# BookingSteps

Progress indicator for the booking flow: Dienst → Duur → Datum & tijd → Details → Bevestiging,
plus Voorschot when the offering's deposit policy asks for it.

File: `src/lib/design-system/components/BookingSteps.svelte`

## Props (proposal)

```ts
type BookingStep = { label: string; href?: string }; // href only for completed steps

type BookingStepsProps = {
	steps: BookingStep[];
	current: number; // 0-based index
};
```

The booking feature decides which steps exist (deposit step, "Datumvoorkeur" label in request
mode); this component only displays them.

## Layout

- From 640 px: an `<ol>` in a row; each step a 32 px disc with the number (display font) and the
  label in Label style; 24 px hairlines (`--color-line-strong`) between steps.
- Below 640 px: one line, "Stap 3 van 5 · Datum & tijd", in Label style, with a thin progress bar
  (`--color-action` on `--color-line`).

| Step state | Disc                                                                         | Label                                 |
| ---------- | ---------------------------------------------------------------------------- | ------------------------------------- |
| Done       | `--color-surface-soft` fill, number in `--color-text`; link back to the step | `--color-text`                        |
| Current    | `--color-action` fill, number in `--color-on-action`                         | `--color-text`, `aria-current="step"` |
| Upcoming   | `--border-strong` outline                                                    | `--color-text-muted`                  |

## Accessibility

`<nav aria-label="Stappen van je aanvraag">` around the `<ol>`. Completed steps are links;
upcoming steps are plain text. The mobile line is the same list visually reduced, so screen readers
always get the full list.
