---
title: Peary
summary: "App compartida para organizar una familia o un piso: tareas con recordatorios, calendario con turnos de trabajo y documentos en el mismo sitio."
year: 2026
status: En desarrollo
featured: true
order: 3
repo: https://github.com/chelomama-dev/peary
links:
  - label: getpeary.com
    href: https://getpeary.com
stack: ['.NET 10', 'EF Core', 'Container Apps', 'Azure SQL', 'Blob Storage', 'Entra External ID', '.NET Aspire', 'Bicep', 'Flutter']
highlights:
  - Calendario mensual que junta los turnos de trabajo de cada miembro, citas del grupo y tareas con fecha
  - Clean Architecture en .NET 10, con la infraestructura de Azure escrita en Bicep y todavía sin desplegar
  - Auth con Entra External ID, borrado de cuenta en Microsoft Graph y entorno local con .NET Aspire
---

## El problema

Las apps de turnos suelen ser para una sola persona, y los organizadores familiares no tienen en cuenta los turnos. Al final te acabas organizando entre mensajes de WhatsApp y un calendario de papel en la nevera.

## Qué hace

- Grupos independientes: una persona puede estar en varios (su familia, un piso compartido) y elegir qué grupos ven sus turnos de trabajo.
- Tareas con fecha, adjuntos y recordatorios por notificación push.
- Calendario mensual donde coinciden los turnos de cada miembro, las citas del grupo y las tareas pendientes.
- En marcha para las siguientes versiones: lista de la compra compartida en tiempo real, lectura de tickets con Document Intelligence para llevar el gasto sin conectar bancos, y sitios guardados en mapa.

## Arquitectura y decisiones técnicas

El backend sigue una Clean Architecture ligera (Domain, Application, Infrastructure y Api) en .NET 10. El contrato HTTP se define primero en documentación para que la API y la app móvil puedan avanzar por separado.

Todavía no está desplegado. La infraestructura ya está escrita en Bicep (Container Apps, Azure SQL y Blob Storage) y la levantaré cuando la app esté lista para usarla en casa. Mientras tanto, en local, .NET Aspire levanta la API y las dependencias con un solo comando. El inicio de sesión va con Microsoft Entra External ID (email y código de un solo uso) y el borrado de cuenta desde la app elimina también el usuario en Microsoft Graph.

La app está hecha en Flutter con Material 3, pensada para usarse con una mano en ratos cortos y sin código acoplado a Android para poder llevarla a iOS más adelante.
