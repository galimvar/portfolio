import { Link } from 'react-router-dom'

export default function NotFound() {
	return (
		<section aria-labelledby="not-found-title">
			{/* Netlify answers every unknown address with the app and a 200: without this, a
			    search engine could index this page as a real one (#105) */}
			<meta name="robots" content="noindex" />
			<h1 id="not-found-title">Page introuvable</h1>
			<p>Ce chemin ne mène nulle part. Même Galimvar ne le trouve pas sur sa carte.</p>
			<Link to="/">Retour à l'accueil</Link>
		</section>
	)
}
