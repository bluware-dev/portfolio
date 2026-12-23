# React & Tailwind CSS Portfolio

Portfolio personal desarrollado con React y Tailwind CSS, organizado mediante componentes reutilizables y una arquitectura basada en Atomic Design.

**Principios de desarrollo:** Atomic Design, DRY, KISS, YAGNI y Separation of Concerns.

---

<div align="center">

<table align="center">
<tr>
<td align="center">
<a href="https://github.com/bluware-dev"><img src="https://github.com/bluware-dev.png" width="110px" alt="Elian Jofré"/><br/><b>Elian (Blu)</b></a><br/>Software Developer
</td>
</tr>
</table>

[![License](https://img.shields.io/badge/License-BSD%203--Clause-blue.svg)](https://opensource.org/licenses/BSD-3-Clause)
[![React](https://img.shields.io/badge/React-19+-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7+-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

</div>

## Estructura del proyecto

```text
portfolio/
├── src/
│   ├── components/
│   │   ├── atoms/         # Componentes básicos
│   │   ├── molecules/     # Composiciones reutilizables
│   │   ├── organisms/     # Secciones de interfaz
│   │   └── templates/     # Estructuras de página
│   ├── context/           # Context providers
│   ├── data/              # Datos estáticos
│   ├── examples/          # Ejemplos de implementación
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Utilidades
│   ├── pages/             # Vistas y rutas
│   └── styles/            # Estilos globales y variables
├── public/                # Recursos estáticos
└── ...                    # Configuración del proyecto
```

## Tech Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=js,react,tailwind,vite,html,css" height="40" alt="JavaScript, React, Tailwind CSS, Vite, HTML y CSS"/>

</div>

- **React 19:** componentes funcionales, Hooks, Custom Hooks y optimización de renderizado.
- **React Router DOM:** navegación entre vistas mediante una arquitectura no-scroll de tres páginas: Projects, Home y Contact.
- **Vite 7:** entorno de desarrollo y sistema de construcción.
- **Tailwind CSS 3:** estilos utilitarios y personalización mediante CSS Custom Properties.
- **JavaScript:** ES Modules, JSDoc y documentación de tipos.
- **Native Web APIs:** View Transitions, Intersection Observer y CSS Grid.

## Características técnicas

### Renderizado y rendimiento

- Uso de `React.memo`, `useMemo` y `useCallback` donde corresponde.
- Animaciones CSS mediante `transform` y `opacity`.
- Uso de `will-change` para elementos animados específicos.
- Carga diferida de componentes y recursos cuando resulta conveniente.

### Sistema de estilos

- Variables CSS para colores y configuración visual.
- Organización de tokens en niveles de paleta, funcionalidad y contexto.
- Diseño responsive.
- Integración de Tailwind CSS con estilos personalizados.

### Gestión de estado

- Context API para compartir estado entre componentes.
- Custom Hooks para encapsular lógica reutilizable.
- Separación entre lógica de interacción y presentación.

## Arquitectura y organización

El proyecto utiliza Atomic Design para organizar los componentes según su nivel de composición:

- **Atoms:** elementos básicos de interfaz.
- **Molecules:** combinaciones de componentes básicos.
- **Organisms:** secciones completas de interfaz.
- **Templates:** estructuras reutilizables para las páginas.

La organización complementa los siguientes principios:

- **DRY:** evitar duplicación de lógica y estructuras.
- **KISS:** mantener implementaciones simples y comprensibles.
- **YAGNI:** incorporar funcionalidades cuando existe una necesidad concreta.
- **Separation of Concerns:** separar responsabilidades entre datos, lógica y presentación.

## Getting Started

Requisitos: Node.js y npm | pnpm | bun.

```bash
bun install
bun dev
```

## Documentación

[DeepWiki - Análisis del proyecto](https://deepwiki.com/bluware-dev/portfolio)

Documentación técnica generada automáticamente, con información sobre la estructura y los componentes del repositorio.

## Licencia

Este proyecto está distribuido bajo la licencia **BSD 3-Clause**.

Consulta el archivo [LICENSE](LICENSE) para conocer sus términos.

---

<div align="center">

_Portfolio personal de desarrollo web._

</div>
