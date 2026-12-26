---
title: Plumy
summary: SaaS B2B multi-tenant para gestorías. Lee facturas de proveedor con IA, sugiere la cuenta contable, las valida y las exporta tras revisión humana.
year: 2026
status: Terminado
featured: true
order: 2
repo: https://github.com/chelomama-dev/plumy
stack: ['.NET 10', 'EF Core', 'Container Apps', 'Service Bus + KEDA', 'Azure SQL', 'Key Vault', 'Bicep', 'GitHub Actions', 'OpenTelemetry', 'Document Intelligence', 'Microsoft Foundry', 'Angular']
highlights:
  - Clean Architecture pensada para Azure Container Apps, con Service Bus y KEDA (escala a cero)
  - "Sin secretos en código ni en CI: Key Vault, Managed Identities, Bicep y GitHub Actions con OIDC"
  - Más de 600 tests de backend con xUnit y Testcontainers sobre SQL Server real
---

> Ahora mismo no está desplegado. Lo tuve corriendo en Azure y en noviembre de 2026 borré el entorno. El código y la infraestructura en Bicep siguen en el repo.

## El problema

A las gestorías les llegan las facturas de proveedor en PDF o en foto. Alguien tiene que abrirlas una por una, decidir a qué cuenta contable va cada importe y pasarlas a mano al programa de contabilidad.

## Qué hace Plumy

1. Cuando subes una factura, el archivo se guarda en Blob Storage y entra en una cola de Azure Service Bus.
2. Un worker en Container Apps que escala con KEDA (hasta cero cuando no hay cola) lee la factura con Azure AI Document Intelligence.
3. Para proponer la cuenta contable, primero busca la última cuenta confirmada de ese proveedor. Si es un proveedor nuevo, `gpt-5.4-mini` en Microsoft Foundry elige una del Plan General Contable con structured outputs.
4. Luego corre una validación determinista: comprueba el NIF, que base + IVA menos retención cuadre con el total, los tipos de IVA y posibles duplicados. Si algo no cuadra, deja un aviso para revisar la factura en lugar de rechazarla.
5. Una persona revisa el resultado, corrige si hace falta y exporta a Excel o CSV.

## Arquitectura

El backend sigue Clean Architecture (Domain, Application, Infrastructure, Api y Worker) sobre .NET 10 y EF Core 10. La API y el worker están hechos para Azure Container Apps, con Service Bus y KEDA para el procesamiento en segundo plano, Azure SQL, Blob Storage y Key Vault.

No hay secretos en el repositorio ni en el pipeline: los servicios se autentican con Managed Identities y GitHub Actions entra en Azure mediante OIDC. Toda la infraestructura está en Bicep, así que se puede volver a levantar el entorno desde cero. La telemetría va por OpenTelemetry a Application Insights.

## Decisiones técnicas

- Las sugerencias de la IA se guardan separadas de las confirmaciones del usuario. Así se puede medir cuánto acierta el modelo frente al historial del proveedor y qué campos lee peor.
- La edición usa concurrencia optimista con `rowversion` expuesto como ETag: si alguien envía un `If-Match` desfasado, la API devuelve `412`.
- La suite tiene más de 600 tests de backend con xUnit y Testcontainers contra SQL Server real, evitando bases en memoria que ocultan diferencias de SQL.
- Los pagos funcionan con webhooks de Stripe.
- Hay 12 ADRs en inglés dentro del repositorio explicando las decisiones de arquitectura.
