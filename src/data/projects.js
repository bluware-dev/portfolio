/**
 * Proyectos destacados mostrados en una lista única.
 */
export const projects = [
	{
		id: 'blustore-api',
		title: 'Blustore API',
		image: 'images/blustore-api.webp',
		description:
			'API REST minimalista y modular para autenticación y gestión de productos.',
		verbose: `API REST desarrollada con Express.js y JavaScript.

Utiliza Firebase Firestore como base de datos NoSQL y autenticación mediante JWT.

Tecnologías: JavaScript, Node.js, Express.js, Firebase, Firestore y JWT.`,
		url: 'https://github.com/bluware-dev/blustore-api',
		docsUrl: 'https://blustore-api.vercel.app/docs',
	},
	{
		id: 'minimal-notes-cli',
		title: 'Minimal Notes CLI',
		image: 'images/minimal-notes.webp',
		description:
			'CLI en Python para gestionar notas con SQLite e integración con Google Gemini.',
		verbose: `CLI desarrollada en Python con Typer para la gestión de notas mediante SQLite e integración con la API de Google Gemini.

Tecnologías: Python, Typer, SQLite y Google Gemini API.`,
		url: 'https://github.com/bluware-dev/data-analysis',
	},
	{
		id: 'data-analysis',
		title: 'Data Analysis',
		image: 'images/data-analysis.webp',
		description:
			'Repositorio personal de estudio de análisis de datos con Python.',
		verbose: `Incluye notebooks y ejercicios prácticos de análisis exploratorio, manipulación y limpieza de datos, análisis estadístico y visualización.

Tecnologías: Python, NumPy, Pandas, Matplotlib, Seaborn, Plotly, Jupyter Notebook y Google Colab.`,
		url: 'https://github.com/bluware-dev/data-analysis',
	},
	{
		id: 'qa-automation-testing',
		image: 'images/automation-qa.webp',
		title: 'QA Automation Testing',
		description:
			'Framework de automatización de pruebas UI y API desarrollado con Python y Pytest.',
		verbose: `Utiliza Selenium WebDriver y Requests, implementa Page Object Model, parametrización de datos y generación de reportes HTML.

Tecnologías: Python, Pytest, Selenium WebDriver, Requests, Page Object Model y pytest-html.`,
		url: 'https://github.com/bluware-dev/proyecto-final-automation-testing',
	},
	{
		id: 'fakestore-cli',
		title: 'FakeStore CLI',
		image: 'images/fakestore-cli.webp',
		description:
			'CLI minimalista en JavaScript para interactuar con la API pública FakeStoreAPI.',
		verbose: `Desarrollada con Node.js y argumentos de línea de comandos.

Tecnologías: JavaScript, Node.js, CLI y FakeStoreAPI.`,
		url: 'https://github.com/bluware-dev/fakestore-cli',
	},
	{
		id: 'portfolio-astro',
		title: 'Portfolio Astro',
		image: 'images/portfolio-astro.webm',
		description: 'Portfolio alternativo.',
		verbose: `Portfolio alternativo disponible en bluware-astro.vercel.app
		
		Hecho completamente con Astro y TypeScript, con implementacion de tema claro/oscuro e internacionalizacion robusta tipo i18n.`,
		url: 'https://bluware-astro.vercel.app',
	},
];
