# Booking flow

How the booking flow at `/boeken` looks and behaves. Rules and fields: BOOK, AVAIL and DEP in
`.claude/docs/02-requirements.md`; booking mode: open point OP-01.

## Frame

- One step per page (a URL per step), inside `--container-narrow`, on canvas.
- Top: BookingSteps (`components/booking-steps.md`), then the step's H1 and one intro sentence.
- Bottom: primary Button "Volgende" (or the step's own label) right-aligned from 640 px, full
  width below; a text Button "Vorige" to the left. Never more than one primary button.
- The header stays visible; the footer is reduced to the legal links to keep focus.
- Every step works without JavaScript: plain forms with server actions. JavaScript only enhances
  (calendar, instant validation).

## Steps

| Step           | H1                                  | Content                                                                                                                                                                         |
| -------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 Dienst       | Kies je dienst                      | Radio cards for the six services (icon, name, one line); then radio cards for the offerings or arrangementen of that service; "Ik weet het nog niet" for request-mode services  |
| 2 Duur         | Zo lang duurt je afspraak           | The estimated duration in H2 style ("± 1 u 30 min") with the `calendar` icon and one sentence on what is included                                                               |
| 3 Datum & tijd | Kies een moment                     | `slot` mode: month calendar, then the free times of the chosen day as a grid of time buttons. `request` mode: H1 "Wanneer past het jou?" with an optional date field and a hint |
| 4 Details      | Vertel ons wat je in gedachten hebt | FormFields in the order of BOOK-04; the location choice reveals the address field                                                                                               |
| 5 Bevestiging  | Klopt alles?                        | Summary in groups (Dienst, Moment, Jouw gegevens), each with a text Button "Wijzig"; privacy consent checkbox; primary Button "Aanvraag versturen"                              |
| 6 Voorschot    | Voorschot                           | Only when the offering's deposit policy is not `disabled` (step 7 of the roadmap)                                                                                               |
| Success        | Je aanvraag is ontvangen.           | Reference in Label style, what happens next, text Buttons to home and portfolio                                                                                                 |

## Radio cards

Selectable cards for steps 1 and 3 (times). A visually styled native `<input type="radio">` inside
a `<label>`, grouped in a `<fieldset>` with a `<legend>`.

```css
.radio-card {
	display: grid;
	gap: var(--space-2);
	padding: var(--space-5);
	border: var(--border-strong);
	border-radius: var(--radius-sm);
	background: var(--color-canvas);
	cursor: pointer;
}

.radio-card:has(input:checked) {
	border-color: var(--color-action);
	box-shadow: inset 0 0 0 1px var(--color-action);
}

.radio-card:has(input:focus-visible) {
	outline: var(--focus-ring);
	outline-offset: var(--focus-offset);
}
```

## Calendar (slot mode)

- A month grid in a `<table>` with weekday headers (ma–zo, week starts Monday). Days are buttons;
  days without free slots are `disabled`, shown in `--color-text-muted` without a border, and
  their accessible name ends with "volzet".
- Arrow keys move between days, Page Up/Down change month, Enter selects.
- The selected day: `--color-action` fill with `--color-on-action` text. Today: a 1 px
  `--color-line-strong` ring.
- Times appear below the calendar as radio cards in a grid (3 columns on mobile, 4 from 640 px),
  label "09:30".
- Without JavaScript: a native date input and, after submitting, the list of times for that day.
- Show times in Europe/Brussels time and say so once: "Alle tijden in Belgische tijd."

## Feedback

- Validation errors: an error summary at the top of the form (`role="alert"`, links to each field)
  plus the message under each field (`components/form-field.md`).
- Taken slot on submit: back to step 3 with "Dit tijdstip is net vastgelegd. Kies een ander moment."
- Pending submit: the primary button shows "Bezig met versturen…" and is disabled; no spinner overlay.
