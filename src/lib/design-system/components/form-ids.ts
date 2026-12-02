/** Ids that link a control to its hint and error with aria-describedby. */
export function hintId(fieldId: string): string {
	return `${fieldId}-hint`;
}

export function errorId(fieldId: string): string {
	return `${fieldId}-error`;
}

export function describedBy(fieldId: string, parts: { hint?: string; error?: string }): string {
	return [parts.hint && hintId(fieldId), parts.error && errorId(fieldId)].filter(Boolean).join(' ');
}
