/**
 * A text of the contents as Testing Library reads it on the page.
 *
 * The contents follow French typography: a no-break space before « ? ! : ; » and inside
 * « guillemets », so that a line never starts with them. Testing Library turns every space of
 * the page into a plain one before comparing (getByText, toHaveTextContent), but not the text
 * it looks for: given as is, a text with no-break spaces would never be found.
 *
 * Accessible names and descriptions (getByRole's name, toHaveAccessibleDescription) keep
 * their no-break spaces: give them the text as is.
 *
 * @example screen.getByText(asRead(FAQ[0].question))
 */
export function asRead(text) {
	return text.replace(/[  ]/g, ' ')
}
