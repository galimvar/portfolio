import { useEffect, useRef, useState } from 'react'
import { CONTACT_FIELDS, CONTACT_LINKS, CONTACT_TEXTS, LINKEDIN_URL } from '../content/contact'
import { useMode } from '../mode/ModeContext'
import { sendContact } from '../services/contactService'
import { validateContact } from '../utils/validateContact'
import styles from './ContactChapter.module.css'

const EMPTY_VALUES = { name: '', company: '', email: '', message: '' }

/**
 * Chapter 6, the contact (#74, docs/design.md "Contact"): a form sent to Netlify Forms.
 *
 * status: 'idle' (typing) → 'sending' → 'sent' (the form makes way for a confirmation)
 *                                     → 'error' (an alert, the fields keep their values)
 */
export default function ContactChapter() {
	const { isAdventure } = useMode()
	const texts = CONTACT_TEXTS[isAdventure ? 'adventure' : 'direct']

	const [values, setValues] = useState(EMPTY_VALUES)
	// One error code per wrong field, from validateContact: { email: 'invalid' }
	const [errors, setErrors] = useState({})
	const [status, setStatus] = useState('idle')

	// The fields, by name, to move the focus to the first wrong one
	const fields = useRef({})
	// The honeypot: hidden from people, a robot fills it and Netlify drops the message
	const honeypot = useRef(null)
	const confirmation = useRef(null)

	// The form disappears with its focused button: the focus goes to the confirmation
	useEffect(() => {
		if (status === 'sent') {
			confirmation.current.focus()
		}
	}, [status])

	function handleChange(event) {
		const { name, value } = event.target
		setValues((current) => ({ ...current, [name]: value }))
		// A field being fixed loses its error; the others keep theirs until the next try
		setErrors((current) => ({ ...current, [name]: undefined }))
	}

	async function handleSubmit(event) {
		event.preventDefault()
		// The button stays clickable while sending (aria-disabled): a second click does nothing
		if (status === 'sending') return

		// Read the errors from `found`, not from `errors`: setErrors only asks React for a
		// new render, and `errors` keeps its old value until then
		const found = validateContact(values)
		setErrors(found)
		const firstWrong = CONTACT_FIELDS.find((name) => found[name])
		if (firstWrong) {
			// The screen reader reads the field, then its error (aria-describedby)
			fields.current[firstWrong].focus()
			return
		}

		setStatus('sending')
		try {
			await sendContact({ ...values, 'bot-field': honeypot.current.value })
			setStatus('sent')
		} catch {
			// `values` is left as it is: the visitor can try again without typing anything
			setStatus('error')
		}
	}

	return (
		<div className={isAdventure ? styles.adventure : styles.direct}>
			<div className={styles.aside}>
				<p className={styles.intro}>{texts.intro}</p>
				<p className={styles.linksTitle} id="contact-links-title">
					{texts.linksTitle}
				</p>
				<ul className={styles.links} aria-labelledby="contact-links-title">
					{CONTACT_LINKS.map((link) => (
						<li key={link.id}>
							{link.id === 'cv' ? (
								<a className={styles.link} href={link.href} download>
									{texts.links.cv}
									<span className={styles.linkIcon} aria-hidden="true">
										↓
									</span>
								</a>
							) : (
								<a
									className={styles.link}
									href={link.href}
									target="_blank"
									rel="noreferrer"
								>
									{texts.links[link.id]}
									<span className="visually-hidden"> (nouvel onglet)</span>
									<span className={styles.linkIcon} aria-hidden="true">
										↗
									</span>
								</a>
							)}
						</li>
					))}
				</ul>
			</div>

			<div className={styles.panel}>
				{/* Always in the page, so that screen readers announce what appears in it */}
				<div role="status">
					{status === 'sent' && (
						<div className={styles.sent} ref={confirmation} tabIndex={-1}>
							{isAdventure && (
								<>
									<img
										className={styles.owl}
										src="/contact/hibou.webp"
										alt=""
										width="96"
										height="90"
									/>
									<img
										className={styles.bust}
										src="/galimvar/expressions/incantation.webp"
										alt=""
										width="120"
										height="120"
									/>
								</>
							)}
							<p className={styles.sentTitle}>{texts.sent.title}</p>
							<p>{texts.sent.text}</p>
						</div>
					)}
				</div>

				{status !== 'sent' && (
					// noValidate: validateContact replaces the browser's own bubbles
					<form className={styles.form} name="contact" noValidate onSubmit={handleSubmit}>
						{CONTACT_FIELDS.map((name) => {
							const error = errors[name] && texts.errors[name][errors[name]]
							const Field = name === 'message' ? 'textarea' : 'input'
							return (
								<div key={name} className={styles.field}>
									<label htmlFor={`contact-${name}`}>{texts.labels[name]}</label>
									<Field
										ref={(element) => {
											fields.current[name] = element
										}}
										id={`contact-${name}`}
										name={name}
										type={name === 'email' ? 'email' : undefined}
										autoComplete={AUTOCOMPLETE[name]}
										required={name !== 'company'}
										value={values[name]}
										onChange={handleChange}
										aria-invalid={error ? true : undefined}
										aria-describedby={
											error ? `contact-${name}-error` : undefined
										}
									/>
									{error && (
										<p id={`contact-${name}-error`} className={styles.error}>
											<span aria-hidden="true">⚠ </span>
											{error}
										</p>
									)}
								</div>
							)
						})}

						<p className={styles.honeypot} aria-hidden="true">
							<label>
								Ne pas remplir
								<input
									ref={honeypot}
									name="bot-field"
									tabIndex={-1}
									autoComplete="off"
								/>
							</label>
						</p>

						{status === 'error' && (
							<div className={styles.failure} role="alert">
								{isAdventure && (
									<img
										className={styles.bust}
										src="/galimvar/expressions/colere.webp"
										alt=""
										width="96"
										height="96"
									/>
								)}
								<p>
									{texts.failure[0]}
									<a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
										LinkedIn
										<span className="visually-hidden"> (nouvel onglet)</span>
									</a>
									{texts.failure[1]}
								</p>
							</div>
						)}

						{/* aria-disabled, not disabled: the button keeps the keyboard focus */}
						<button
							className={styles.submit}
							type="submit"
							aria-disabled={status === 'sending'}
						>
							{status === 'sending' ? texts.sending : texts.submit}
						</button>
					</form>
				)}
			</div>
		</div>
	)
}

/** What the browser may fill in for the visitor */
const AUTOCOMPLETE = {
	name: 'name',
	company: 'organization',
	email: 'email',
	message: 'off',
}
