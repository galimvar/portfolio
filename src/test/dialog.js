/**
 * jsdom has no <dialog> behaviour (no showModal, no close): a fake that behaves like the
 * browser for what the app relies on (CLAUDE.md: test fakes must behave like the real thing).
 *
 * - showModal() opens the dialog, and throws if it is already open but not modal
 * - Escape on a modal dialog fires "cancel", then closes it unless the event was cancelled
 * - close() closes it, fires "close", and gives the focus back to the element that had it
 */
export function installDialog() {
	const proto = window.HTMLDialogElement.prototype

	proto.showModal = function showModal() {
		if (this.open && !this._modal) {
			throw new DOMException('The dialog is already open.', 'InvalidStateError')
		}
		if (this.open) return
		this._previousFocus = document.activeElement
		this._modal = true
		this.setAttribute('open', '')
		this._onKeyDown = (event) => {
			if (event.key !== 'Escape') return
			const cancel = new Event('cancel', { cancelable: true })
			this.dispatchEvent(cancel)
			if (!cancel.defaultPrevented) this.close()
		}
		document.addEventListener('keydown', this._onKeyDown)
	}

	proto.close = function close() {
		if (!this.open) return
		this.removeAttribute('open')
		this._modal = false
		document.removeEventListener('keydown', this._onKeyDown)
		this._previousFocus?.focus?.()
		this.dispatchEvent(new Event('close'))
	}
}
