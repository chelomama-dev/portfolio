---
summary: Multi-tenant B2B SaaS for accounting firms. It reads supplier invoices with AI, suggests the ledger account, validates them and exports them after a human review.
highlights:
  - Clean Architecture designed for Azure Container Apps, with Service Bus and KEDA (scales to zero)
  - "No secrets in code or CI: Key Vault, Managed Identities, Bicep and GitHub Actions with OIDC"
  - More than 600 backend tests with xUnit and Testcontainers against real SQL Server
---

> It isn't deployed right now. I had it running on Azure and deleted the environment in November 2026. The code and the Bicep infrastructure are still in the repo.

## The problem

Accounting firms get supplier invoices as PDFs or photos. Someone has to open them one by one, decide which ledger account each amount belongs to and type them into the accounting software by hand.

## What Plumy does

1. When you upload an invoice, the file is stored in Blob Storage and goes into an Azure Service Bus queue.
2. A worker on Container Apps, scaled by KEDA (down to zero when the queue is empty), reads the invoice with Azure AI Document Intelligence.
3. To suggest the ledger account, it first looks for the last account confirmed for that supplier. If the supplier is new, `gpt-5.4-mini` on Microsoft Foundry picks one from the Spanish chart of accounts using structured outputs.
4. Then a deterministic validation runs: it checks the tax ID, that base + VAT minus withholding matches the total, the VAT rates and possible duplicates. If something doesn't add up, it leaves a warning to review the invoice instead of rejecting it.
5. A person reviews the result, corrects it if needed and exports it to Excel or CSV.

## Architecture

The backend follows Clean Architecture (Domain, Application, Infrastructure, Api and Worker) on .NET 10 and EF Core 10. The API and the worker are built for Azure Container Apps, with Service Bus and KEDA for background processing, Azure SQL, Blob Storage and Key Vault.

There are no secrets in the repository or the pipeline: services authenticate with Managed Identities and GitHub Actions signs in to Azure through OIDC. All the infrastructure is in Bicep, so the environment can be brought back from scratch. Telemetry goes through OpenTelemetry to Application Insights.

## Technical decisions

- AI suggestions are stored separately from user confirmations. That makes it possible to measure how often the model gets it right compared with the supplier history, and which fields it reads worst.
- Editing uses optimistic concurrency with `rowversion` exposed as an ETag: if someone sends a stale `If-Match`, the API returns `412`.
- The suite has more than 600 backend tests with xUnit and Testcontainers against real SQL Server, avoiding in-memory databases that hide SQL differences.
- Payments work with Stripe webhooks.
- The repository has 12 ADRs explaining the architecture decisions.
