/**
 * The period of a step of the journey, as shown on the timeline.
 *
 * formatPeriod(2011, 2018) is '2011 – 2018' (an en dash between two spaces),
 * formatPeriod(2026, null) is '2026 – aujourd’hui' (it goes on),
 * formatPeriod(2014, 2014) is '2014' (a single year).
 *
 * @param {number} start - the first year
 * @param {number | null} end - the last year, or null while it goes on
 * @returns {string}
 */
export function formatPeriod(start, end) {
	if (start === end) return String(start)
	return `${start} – ${end ?? 'aujourd’hui'}`
}
