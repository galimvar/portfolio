import styles from './ProjectLoading.module.css'

/**
 * "Chargement du projet…", announced to screen readers (role="status"). Shown while the
 * project page's code arrives (App.jsx, #103), then while the project itself loads
 * (ProjectPage.jsx): one message for the visitor, whatever is still on its way.
 */
export default function ProjectLoading() {
	return (
		<p role="status" className={styles.status}>
			Chargement du projet…
		</p>
	)
}
