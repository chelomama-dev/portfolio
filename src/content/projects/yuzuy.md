---
title: Yuzuy
summary: Monitor de APIs y webs pensado para el móvil, con un worker 24/7 en .NET 10 y Azure que avisa antes de que algo se caiga del todo.
year: 2026
status: Desplegado en Azure
featured: true
order: 2
repo: https://github.com/chelomama-dev/yuzuy
demo: https://getyuzuy.com
stack: ['.NET 10', 'Minimal APIs', 'EF Core', 'Container Apps', 'Azure SQL', 'Key Vault', 'Storage Queues', 'Entra External ID', 'Bicep', 'Flutter']
highlights:
  - Aserciones sobre JSON (JsonPath), regex y cabeceras, más avisos de caducidad SSL
  - Latencia desglosada por fase (DNS, TCP, TLS, TTFB) y diff de la última respuesta OK contra el fallo
  - Auth con Entra External ID (email + OTP), aislamiento por equipo y protección SSRF a nivel de socket
---

## El problema

Un `GET /health` que devuelve `200 OK` sirve de poco si la API empieza a tardar tres segundos, responde un JSON vacío o le caduca el certificado SSL un domingo. Quería poder detectar ese tipo de fallos desde el móvil sin montar una suite pesada de guardia.

## Qué hace

- Comprueba contratos reales: valida campos con JsonPath, expresiones regulares, cabeceras, latencia máxima y días restantes del certificado SSL. También deja pegar un comando `cURL` para rellenar el monitor.
- Desglosa cada petición en DNS, TCP, TLS y TTFB para marcar un endpoint como degradado antes de la caída.
- Cuando salta una incidencia, envía una notificación push con el motivo y el diff entre la última respuesta correcta y la que falló.
- Permite lanzar pruebas desde el propio móvil para endpoints privados detrás de una VPN o Tailscale.
- Organiza monitores, proyectos, canales e incidencias por equipos, con invitaciones verificadas por email.

## Arquitectura y decisiones técnicas

El backend y el worker están hechos en .NET 10 con Minimal APIs, EF Core 10 y Azure SQL serverless. El worker duerme hasta la siguiente comprobación programada para que la base de datos pueda pausarse cuando no hay actividad.

En Azure corre sobre Container Apps, Storage Queues y Key Vault con identidades gestionadas, todo desplegado con Bicep. La autenticación usa Microsoft Entra External ID con email y código de un solo uso, y las notificaciones push salen por Firebase Cloud Messaging.

La app móvil está escrita en Flutter con Riverpod y `go_router`, e incluye modo demo local para probarla sin levantar el backend. Las cabeceras y cuerpos de cada monitor se cifran antes de guardarse, el acceso se aísla por `TeamId` (devolviendo `404` a quien no forma parte del equipo) y las peticiones salientes pasan por protección SSRF a nivel de socket.
