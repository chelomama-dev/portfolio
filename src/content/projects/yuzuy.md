---
title: Yuzuy
summary: Monitor de APIs y webs para desarrolladores y equipos pequeños. Comprueba tus endpoints 24/7 y, cuando algo falla, te avisa y te enseña qué ha cambiado en la respuesta. Es gratis, open source, y lo puedes usar desde el navegador o en Android.
year: 2026
status: En producción
featured: true
order: 1
repo: https://github.com/chelomama-dev/yuzuy
links:
  - label: getyuzuy.com
    href: https://getyuzuy.com
  - label: App web
    href: https://app.getyuzuy.com
  - label: Google Play
    href: https://play.google.com/store/apps/details?id=dev.chelomama.yuzuy
    icon: play
shots:
  - src: ../../assets/yuzuy/panel.png
    alt: Panel de Yuzuy en Android con un monitor caído, uno degradado y varios operativos
    caption: El panel del equipo, con lo que está caído arriba del todo.
  - src: ../../assets/yuzuy/monitor.png
    alt: Detalle de un monitor con el historial, la latencia por fases y la caducidad del certificado SSL
    caption: Cada petición, separada en DNS, TCP, TLS y TTFB.
  - src: ../../assets/yuzuy/incidente.png
    alt: Detalle de un incidente que compara la última respuesta correcta con la que ha fallado
    caption: Qué ha cambiado entre la última respuesta buena y la que ha fallado.
stack: ['.NET 10', 'Minimal APIs', 'EF Core', 'Container Apps', 'Azure SQL', 'Key Vault', 'Bicep', 'Flutter', 'Storage Queues', 'Entra External ID', 'Application Insights', 'GitHub Actions']
highlights:
  - Detecta errores escondidos detrás de un 200 OK, respuestas lentas y certificados SSL a punto de caducar
  - API y worker en .NET 10 sobre Azure Container Apps, con la infraestructura en Bicep
  - Publicado en Google Play, con app web y avisos por push y por email
---

## El problema

Que un `GET /health` devuelva `200 OK` no te dice gran cosa si la API tarda tres segundos, responde un JSON vacío o le caduca el certificado un domingo. Quería enterarme de ese tipo de fallos desde el móvil, sin montar una herramienta enorme de guardias para cuatro endpoints.

## Qué hace

- Comprueba la respuesta de verdad: campos del JSON con JsonPath, expresiones regulares, cabeceras, latencia máxima y días que le quedan al certificado SSL. Puedes pegar un `cURL` y te rellena el monitor.
- Separa cada petición en DNS, TCP, TLS y TTFB, y marca el endpoint como degradado si va lento, antes de que se caiga del todo.
- Cuando algo falla te avisa por push y por email. En el incidente ves la última respuesta buena al lado de la que ha fallado.
- Desde la app móvil también puedes lanzar una prueba con tu propia conexión, para endpoints privados detrás de una VPN o de Tailscale.
- Los monitores y los incidentes son del equipo, y puedes invitar a gente por email.

El plan gratis llega a 20 monitores por equipo, con una comprobación cada 5 minutos. El código está publicado con licencia AGPL-3.0.

## Arquitectura

La API y el worker están hechos en .NET 10 con Minimal APIs y EF Core. Corren en Azure Container Apps, con Azure SQL, Storage Queues y Key Vault, y se conectan entre sí con identidades gestionadas. La infraestructura está en Bicep. GitHub Actions compila, pasa los tests y publica las imágenes, y yo decido qué versión se despliega.

El inicio de sesión va con Microsoft Entra External ID y los push salen por Firebase Cloud Messaging. La app móvil es Flutter con Riverpod y `go_router`, y tiene un modo demo para probarla sin levantar el backend (las capturas de arriba son de ahí).

## Decisiones técnicas

- **De SQL serverless a Basic.** La idea era usar la oferta gratis de Azure SQL serverless, que se pausa cuando nadie la usa. Pero un worker que comprueba cosas 24/7 no la deja pausarse nunca, así que el crédito gratis se acababa hacia el día 3 y seguir pagando salía por unos 217 € al mes. Con el plan Basic son unos 5,60 € fijos.
- **De código por email a contraseña.** Al principio entrabas con un código de un solo uso. Con ese método Microsoft limita la sesión a 24 horas y había que volver a entrar todos los días. Con email y contraseña la sesión de la app móvil aguanta hasta 90 días.
- **Peticiones salientes con cuidado.** Yuzuy llama a la URL que le ponga cualquiera, así que tiene protección SSRF a nivel de socket para que nadie lo use para llegar a la red interna.
- **Datos de cada equipo por separado.** Las cabeceras y los cuerpos se guardan cifrados, y si pides algo de un equipo que no es el tuyo la API responde `404`.
