/**
 * projects.js
 *
 * Mock de proyectos para showcase productivo.
 * Cada categoría (atomic, molecular, organism) agrupa proyectos
 * según nivel de complejidad/composición.
 * @example Ejemplo de slot vacío
 *  {
 *  	id: 'atm-1',
 *  	title: 'Atomic Component',
 *  	description: 'Breve...',
 *  	verbose: `Detalles técnicos...`,
 *  	url: 'https://...',
 *  	image: '/assets/placeholders/atomic-1.png',
 *  },
 */

// Mock temporal para todos los niveles
const githubPrepMock = {
	id: 'github-prep',
	title: 'Orquestación GitHub en Progreso',
	description: 'Orquestando commits y preparación de otros proyectos.',
	verbose: `Se están coordinando activamente todos los commits y ramas de desarrollo para garantizar una subida limpia a GitHub.
 
Incluye refactors finales, optimizaciones, ajustes de CI/CD, pruebas edge-case y mas para asegurar que cada proyecto del portfolio se despliegue con máxima calidad, consistencia y disciplina. 

Todo está siendo preparado para que la transición de desarrollo a producción sea impecable y profesional.`,
	url: null,
	image: '/images/github-placeholder.webp',
};

export const projects = {
	atomico: [githubPrepMock],

	molecular: [
		{
			id: 'portfolio',
			title: 'Portfolio',
			description: 'Portfolio estilo pixel retro-futurista cyber-noir.',
			verbose: `Stack: React | React Router | Vite | TailwindCSS

Custom Hooks:
- useDelivery, useIsReady, useFakedFirstRender
- useElementSize, useFakeFirstRender

Custom TailwindCSS:
- Modular styles/, @theme, @utilities, @font
- Tokens CSS, paleta cyber-noir, acentos neón

UI/UX:
- Atomic Design completo (atoms → templates)
- Responsividad avanzada con edge cases
- Escalado dinámico, pixel-perfect grid

Animaciones:
- Cards + Flip 3D: rotate-x/y/z, scale, translate-x/y/z
- Smooth Buttons: color, scaling, fonts
- Routing transitions, layered depth, glassmorphism

Performance & Optimizations:
- GPU layering, memoization, efficient re-renders
- will-change estratégico, lazy loading de efectos
- State management con hooks locales y Context API`,
			url: 'https://github.com/bluware-dev/portfolio',
			image: '/images/portfolio.webp',
		},
		githubPrepMock,
	],
	ecosistema: [githubPrepMock],
};
