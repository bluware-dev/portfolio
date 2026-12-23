import ProjectShowcase from '@/components/organisms/ProjectShowcase';
import { projects } from '@/data/projects';

/**
 * ProjectsCategories
 *
 * Muestra todos los proyectos juntos; la navegación por categorías queda desactivada.
 *
 * @component
 * @returns {JSX.Element}
 */
export default function ProjectsCategories() {
	return (
		<section className="w-full origin-top not-sm:text-xl">
			<div className="mt-6">
				<ProjectShowcase items={projects} />
			</div>
		</section>
	);
}
