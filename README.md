# mi-portafolio

Portafolio personal de Manuel Antonio García Huerta, desarrollador full-stack en Guadalajara, México. Sitio one-page bilingüe (es/en) construido con React, Vite y Tailwind, con una dirección de "sala de control" técnica, diagramas SVG y despliegue en AWS Amplify.

**Demo:** https://mi-portafolio.amplify.app

**Repositorio:** https://github.com/ManyHuer/mi-portafolio

## Stack

- React 19 + Vite
- Tailwind CSS 3 (base y utilidades) + CSS propio para el sistema visual
- i18next / react-i18next para español e inglés
- Geist, Geist Mono, Inter e IBM Plex Mono (Google Fonts)
- AWS Amplify Gen 3 para el despliegue

## Scripts

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run lint     # ESLint
npm run build    # build de producción en dist/
npm run preview  # sirve el build localmente
```

## Estructura

```text
src/
  components/     Header (riel), SystemDiagram, ProjectDiagrams, RevealWords, Footer
  pages/          Home (hero), Projects, Experience, Tools, About, Contact
  locales/        es.json, en.json
  i18n.jsx        configuración de idioma
  index.css       tokens, layout, diagramas y animaciones
public/
  cv.html         CV imprimible en A4, enlazado desde el sitio
  favicon.svg
```

## Contenido

- El sitio tiene anclas a `#inicio`, `#proyectos`, `#experiencia`, `#herramientas`, `#sobre-mi` y `#contacto`.
- La navegación vive en un riel fijo con índice 01-06 en escritorio; en pantallas angostas se convierte en una barra superior con menú desplegable.
- El idioma inicial es español; el interruptor `ES / EN` cambia el contenido y guarda la preferencia en `localStorage` bajo `mg-lang`.
- Los proyectos usan diagramas de flujo SVG con animación de trazado, sin screenshots.
- El héroe y los títulos de sección usan máscaras de texto con `IntersectionObserver`; el resto de bloques entra con un fade-up suave. Todo respeta `prefers-reduced-motion`.
- `public/cv.html` se abre en una pestaña nueva y permite guardar el CV como PDF con `window.print()`.

## Despliegue

El archivo `amplify.jsonc` define el build (`npm ci`, `npm run build`, salida `dist`) y el fallback SPA. El despliegue se hace con AWS Amplify Gen 3 en la cuenta personal (`us-east-2`).

- Producción: https://mi-portafolio.amplify.app
- Preview: https://preview-77ks--mi-portafolio.amplify.app
- Repositorio: https://github.com/ManyHuer/mi-portafolio

## Enlaces

- GitHub: [github.com/ManyHuer](https://github.com/ManyHuer)
- LinkedIn: [manuel-antonio-garcía-huerta](https://www.linkedin.com/in/manuel-antonio-garc%C3%ADa-huerta-a16bb5244/)
- Correo: manuel.garcia.huer@gmail.com
