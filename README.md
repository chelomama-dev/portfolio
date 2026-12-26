# Portfolio

Web personal estática hecha con [Astro](https://astro.build): proyectos, blog, repositorios de GitHub y contacto. En español (`/`) y en inglés (`/en/`).

## Comandos

| Comando           | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Servidor local en `http://localhost:4321`  |
| `npm run build`   | Genera la web estática en `dist/`          |
| `npm run preview` | Sirve `dist/` para revisarla               |
| `npx astro check` | Comprobación de tipos                      |

## Dónde se edita cada cosa

- **Textos: experiencia, sobre mí, stack, certificaciones, menús** → `src/i18n/es.ts` y `src/i18n/en.ts` (si falta algo en uno, `astro check` falla)
- **Email, redes, CV y disponibilidad** → `src/config.ts`
- **Proyectos (casos de estudio)** → un `.md` por proyecto en `src/content/projects/`, y su traducción con el mismo nombre en `src/content/projects-en/` (solo textos; estado, stack, orden, repo e imágenes salen del español). Sin traducción, el build falla
- **Páginas** → el contenido está en `src/views/`; `src/pages/` solo decide la ruta y el idioma
- **Enlaces y capturas de un proyecto** → `links` y `shots` en su frontmatter; las imágenes, en `src/assets/`
- **Posts del blog** → un `.md`/`.mdx` por post en `src/content/blog/`, solo en español (`draft: true` lo oculta en producción). El enlace del menú y el RSS solo salen si hay algún post
- **Repos de GitHub** → solo salen los que tienen descripción en GitHub. La versión en inglés de esa descripción va en `repos`, en `src/i18n/en.ts`. Se leen de la API en tiempo de build (`src/lib/github.ts`). Con `GITHUB_TOKEN` en el entorno se evita el rate limit.
- **Estilos y colores** → `src/styles/global.css` (tokens y clases comunes; la web solo tiene tema claro)
- **CV en PDF** → se edita en `cv/cv-es.html` y `cv/cv-en.html`; `./cv/build.sh` regenera `public/cv/*.pdf` (una A4, sin teléfono: es público)
- **Dominio** → `rlopezbarbarin.dev`: `site` en `astro.config.mjs` (sobrescribible con `SITE_URL`) y `routes` en `wrangler.jsonc`

## Despliegue

`.github/workflows/deploy.yml`: en cada push/PR hace `astro check` + build. Cada push a `main` despliega
en Cloudflare Workers (https://rlopezbarbarin.dev) con la variable `SITE_URL` y los secrets `CLOUDFLARE_API_TOKEN` y
`CLOUDFLARE_ACCOUNT_ID` del repo. También se reconstruye cada lunes para refrescar los repos de GitHub.

El esquema de proyectos y posts está en `src/content.config.ts`: si falta un campo obligatorio, el build falla.
