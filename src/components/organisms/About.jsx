import { useLocation } from 'react-router-dom';

/**
 * About
 *
 * Presentación profesional; amplía experiencia y formación en /about.
 *
 * @component
 * @param {boolean} isReady - Flag: fuentes + window.load completado.
 * @param {React.RefObject<boolean>} isFirstRender - Ref que indica primer render lógico.
 * @returns {JSX.Element}
 */
export default function About({ isReady, isFirstRender }) {
	const isAboutPage = useLocation().pathname === '/about';

	return (
		<section
			aria-label="Perfil profesional"
			style={{ willChange: 'opacity, text-shadow' }}
			className={`text-lg-1 text-shadow-dg-1 font-dark inline-block text-center text-xl not-sm:text-lg sm:mb-6 sm:max-w-[65vw] ${
				isFirstRender.current
					? 'delay-1500 duration-1000'
					: 'delay-[0ms] duration-500'
			} ease-in-out ${
				isReady
					? 'text-shadow-xl -translate-y-2 opacity-100'
					: '-translate-y-5 opacity-0 text-shadow-none'
			}`}
		>
			<p>
				<span className="text-xl font-bold">
					<span className="text-shadow-accent-blue-dark text-shadow-sm">
						Elian Jofré (Blu)
					</span>
					, Software Developer con experiencia en desarrollo web,
					aplicaciones modulares, sistemas basados en Linux y
					automatización.
					<br />
					Trabajo principalmente con JavaScript, TypeScript, Python y
					Bash.
				</span>
			</p>

			{isAboutPage ? (
				<div className="bg-dg-0/65 mt-3 rounded border p-3 text-left text-sm leading-5 shadow-lg sm:mx-auto sm:max-w-3xl">
					<h2 className="text-shadow-accent-blue-dark mb-2 text-center text-xl font-bold text-shadow-sm">
						Experiencia
					</h2>
					<article className="mb-2">
						<h3 className="text-base font-bold">
							Software Developer | Consultora Privada de
							Desarrollo de Software | 2025
						</h3>
						<ul className="mt-0.5 list-disc space-y-0.5 pl-4">
							<li>
								Desarrollo de aplicaciones web para clientes con
								JavaScript y TypeScript.
							</li>
							<li>
								Diseño de arquitecturas modulares, documentación
								técnica y despliegue de proyectos.
							</li>
							<li>
								Colaboración técnica con clientes y equipos de
								desarrollo.
							</li>
						</ul>
					</article>
					<article className="mb-2">
						<h3 className="text-base font-bold">
							Tutor Extracurricular de Pensamiento Computacional |
							UBA XXI | 2024-2025
						</h3>
						<ul className="mt-0.5 list-disc space-y-0.5 pl-4">
							<li>
								Enseñanza de programación y algoritmos
								utilizando Python.
							</li>
							<li>
								Diseño de ejercicios prácticos y material
								didáctico.
							</li>
							<li>
								Acompañamiento en resolución de problemas,
								estructuras de datos y pensamiento lógico.
							</li>
						</ul>
					</article>

					<h2 className="text-shadow-accent-blue-dark mt-3 mb-1 text-center text-xl font-bold text-shadow-sm">
						Formación
					</h2>
					<h3 className="text-base font-bold">Autodidacta</h3>
					<ul className="mb-2 list-disc pl-4">
						<li>Arquitectura de Software</li>
						<li>Sistemas Operativos</li>
						<li>DevOps</li>
						<li>Git y GitHub</li>
					</ul>
					<h3 className="text-base font-bold">
						Cursos y certificaciones | Talento Tech
					</h3>
					<ul className="mt-0.5 list-disc pl-4">
						<li>Desarrollo Web Full Stack | Completado</li>
						<li>Data Analytics con Python | Completado</li>
						<li>Automatización QA | Completado</li>
					</ul>
				</div>
			) : null}

			{!isAboutPage ? (
				<p className="mt-2">
					<span className="text-shadow-accent-orange-dark font-bigblueterm text-lg font-extralight text-shadow-sm">
						Desarrollo web
					</span>{' '}
					·{' '}
					<span className="text-shadow-accent-purple-dark font-bigblueterm text-lg font-extralight text-shadow-sm">
						Arquitectura modular
					</span>{' '}
					·{' '}
					<span className="text-shadow-accent-yellow-dark font-bigblueterm text-lg font-extralight text-shadow-sm">
						Automatización
					</span>
				</p>
			) : null}
		</section>
	);
}
