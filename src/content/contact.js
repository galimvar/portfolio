/**
 * Chapter 6, the contact (#74), written by Rémy: an open ending, the next chapter is
 * written with whoever gets in touch. The same content in both modes, only the tone
 * changes: "vous" in direct mode, "tu" in the role-playing game (docs/design.md, "Contact").
 */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/remy-lagarre'

export const CONTACT_LINKS = [
	{ id: 'linkedin', href: LINKEDIN_URL },
	{ id: 'github', href: 'https://github.com/galimvar' },
	{ id: 'cv', href: '/cv/remy-lagarre-cv.pdf' },
]

/** The form's fields, in their order on screen; only the company is optional */
export const CONTACT_FIELDS = ['name', 'company', 'email', 'message']

export const CONTACT_TEXTS = {
	direct: {
		intro: 'Merci d’avoir parcouru mon portfolio. Je cherche une alternance pour débuter comme développeur : si votre équipe a une place pour moi, je serais heureux de la rejoindre. Écrivez-moi avec ce formulaire, je vous réponds rapidement.',
		linksTitle: 'Retrouvez-moi aussi sur',
		links: { linkedin: 'LinkedIn', github: 'GitHub', cv: 'Télécharger mon CV (PDF)' },
		labels: {
			name: 'Nom',
			company: 'Entreprise (facultatif)',
			email: 'E-mail',
			message: 'Message',
		},
		errors: {
			name: { missing: 'Indiquez votre nom.' },
			email: {
				missing: 'Indiquez votre e-mail, pour que je puisse vous répondre.',
				invalid: 'Cette adresse e-mail semble incomplète, par exemple nom@domaine.fr.',
			},
			message: { missing: 'Écrivez votre message.' },
		},
		submit: 'Envoyer',
		sending: 'Envoi en cours…',
		sent: { title: 'Message envoyé, merci !', text: 'Je vous réponds au plus vite.' },
		// The failure message wraps a link to LinkedIn: before, link, after
		failure: ['L’envoi a échoué. Réessayez dans un moment, ou écrivez-moi sur ', '.'],
	},
	adventure: {
		intro: 'Te voilà au bout de ton périple, voyageur. Je cherche une guilde pour mes prochaines aventures : si la tienne a besoin d’un nouvel aventurier, je serais heureux de la rejoindre. Pour me le faire savoir, envoie-moi un hibou numérique en remplissant ce parchemin.',
		linksTitle: 'Mes autres repaires',
		links: { linkedin: 'LinkedIn', github: 'GitHub', cv: 'Emporter mon CV (PDF)' },
		labels: {
			name: 'Ton nom',
			company: 'Ta guilde (entreprise, facultatif)',
			email: 'Ton e-mail, pour la réponse',
			message: 'Ton message',
		},
		errors: {
			name: { missing: 'Le hibou doit savoir qui l’envoie.' },
			email: {
				missing: 'Sans adresse, le hibou ne saura pas où revenir.',
				invalid: 'Le hibou ne trouvera pas cette adresse, par exemple nom@domaine.fr.',
			},
			message: { missing: 'Le parchemin est vide.' },
		},
		submit: 'Envoyer le hibou',
		sending: 'Le hibou prend son envol…',
		sent: { title: 'Ton hibou s’est envolé !', text: 'Je te réponds au plus vite.' },
		failure: [
			'Zut ! Les hiboux postaux sont chez le vétérinaire des créatures magiques. Réessaie plus tard, ou écris-moi sur ',
			'.',
		],
	},
}
