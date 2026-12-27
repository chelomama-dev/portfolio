# Portfolio

Web personal estática hecha con [Astro](https://astro.build): proyectos, blog, repositorios de GitHub y contacto.

## Comandos

| Comando           | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Servidor local en `http://localhost:4321`  |
| `npm run build`   | Genera la web estática en `dist/`          |
| `npm run preview` | Sirve `dist/` para revisarla               |
| `npx astro check` | Comprobación de tipos                      |

## Dónde se edita cada cosa

- **Datos personales, experiencia, stack y certificaciones** → `src/config.ts`
- **Proyectos (casos de estudio)** → un `.md` por proyecto en `src/content/projects/`
- **Enlaces y capturas de un proyecto** → `links` y `shots` en su frontmatter; las imágenes, en `src/assets/`
- **Posts del blog** → un `.md`/`.mdx` por post en `src/content/blog/` (`draft: true` lo oculta en producción). El enlace del menú y el RSS solo salen si hay algún post
- **Repos de GitHub** → solo salen los que tienen descripción en GitHub. Se leen de la API en tiempo de build (`src/lib/github.ts`). Con `GITHUB_TOKEN` en el entorno se evita el rate limit.
- **Estilos y colores** → `src/styles/global.css` (tokens y clases comunes; la web solo tiene tema claro)
- **CV en PDF** → se edita en `cv/cv-es.html` y `cv/cv-en.html`; `./cv/build.sh` regenera `public/cv/*.pdf` (una A4, sin teléfono: es público)
- **Dominio** → `rlopezbarbarin.dev`: `site` en `astro.config.mjs` (sobrescribible con `SITE_URL`) y `routes` en `wrangler.jsonc`

## Despliegue

`.github/workflows/deploy.yml`: en cada push/PR hace `astro check` + build. Cada push a `main` despliega
en Cloudflare Workers (https://rlopezbarbarin.dev) con la variable `SITE_URL` y los secrets `CLOUDFLARE_API_TOKEN` y
`CLOUDFLARE_ACCOUNT_ID` del repo. También se reconstruye cada lunes para refrescar los repos de GitHub.

El esquema de proyectos y posts está en `src/content.config.ts`: si falta un campo obligatorio, el build falla.
