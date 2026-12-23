import { Helmet } from 'react-helmet-async';

import ProjectsCTA from '@/components/molecules/ProjectsCTA';
import HomeIntro from '@/components/organisms/HomeIntro';
import TechShowcase from '@/components/organisms/TechShowcase';

/**
 * HomePage
 *
 * Página principal que monta HomeIntro, TechShowcase y ProjectsCTA.
 *
 * @component
 * @returns {JSX.Element}
 */
export default function HomePage() {
	return (
		<div id="home">
			<Helmet>
				<title>Elian Jofre (Blu) | Software Developer</title>
				<meta
					name="description"
					content="Portfolio profesional de Elian Jofre (Blu), Software Developer con experiencia en desarrollo web, aplicaciones modulares, linux y automatización."
				/>
				<link rel="canonical" href="https://bluware.vercel.app" />
			</Helmet>

			<HomeIntro />
			<TechShowcase />
			<ProjectsCTA />
		</div>
	);
}
