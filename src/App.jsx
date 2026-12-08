import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectLoading from './pages/ProjectLoading'

// A project's page, loaded when the visitor opens one (#103): most visits stay on the home page
const ProjectPage = lazy(() => import('./pages/ProjectPage'))

export default function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route index element={<Home />} />
				<Route
					path="projets/:slug"
					element={
						<Suspense fallback={<ProjectLoading />}>
							<ProjectPage />
						</Suspense>
					}
				/>
				<Route path="*" element={<NotFound />} />
			</Route>
		</Routes>
	)
}
