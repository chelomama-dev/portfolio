---
summary: API and website monitor for developers and small teams. It checks your endpoints 24/7 and, when something fails, it alerts you and shows you what changed in the response. It's free, open source, and works in the browser or on Android.
links:
  - label: getyuzuy.com
    href: https://getyuzuy.com/en/
  - label: Web app
  - label: Google Play
shots:
  - alt: Yuzuy dashboard on Android with one monitor down, one degraded and several operational
    caption: The team dashboard, with whatever is down at the top.
  - alt: Monitor detail with its history, latency by phase and SSL certificate expiry
    caption: Every request, split into DNS, TCP, TLS and TTFB.
  - alt: Incident detail comparing the last good response with the one that failed
    caption: What changed between the last good response and the one that failed.
highlights:
  - Catches errors hiding behind a 200 OK, slow responses and SSL certificates about to expire
  - .NET 10 API and worker on Azure Container Apps, with the infrastructure in Bicep
  - Published on Google Play, with a web app plus push and email alerts
---

## The problem

A `GET /health` returning `200 OK` doesn't tell you much if the API takes three seconds, answers with an empty JSON or its certificate expires on a Sunday. I wanted to find out about that kind of failure from my phone, without setting up a huge on-call tool for four endpoints.

## What it does

- It checks the actual response: JSON fields with JsonPath, regular expressions, headers, maximum latency and days left on the SSL certificate. You can paste a `cURL` command and it fills in the monitor for you.
- It splits each request into DNS, TCP, TLS and TTFB, and marks the endpoint as degraded when it gets slow, before it goes down completely.
- When something fails you get a push notification and an email. The incident shows the last good response next to the one that failed.
- From the mobile app you can also run a test over your own connection, for private endpoints behind a VPN or Tailscale.
- Monitors and incidents belong to the team, and you can invite people by email.

The free plan covers 20 monitors per team, checked every 5 minutes. The code is published under the AGPL-3.0 license.

## Architecture

The API and the worker are built in .NET 10 with Minimal APIs and EF Core. They run on Azure Container Apps, with Azure SQL, Storage Queues and Key Vault, and connect to each other with managed identities. The infrastructure is in Bicep. GitHub Actions builds, runs the tests and publishes the images, and I decide which version gets deployed.

Sign-in goes through Microsoft Entra External ID and push notifications through Firebase Cloud Messaging. The mobile app is Flutter with Riverpod and `go_router`, and it has a demo mode so you can try it without running the backend (the screenshots above come from it, with the app in Spanish).

## Technical decisions

- **From serverless SQL to Basic.** The plan was to use the free Azure SQL serverless offer, which pauses when nobody uses it. But a worker checking things 24/7 never lets it pause, so the free credit ran out around day 3 and paying from there came to about €217 a month. The Basic plan is a flat €5.60 or so.
- **From email codes to passwords.** At first you signed in with a one-time code. With that method Microsoft limits the session to 24 hours, so you had to sign in again every day. With email and password the mobile session lasts up to 90 days.
- **Careful outgoing requests.** Yuzuy calls whatever URL anyone gives it, so it has SSRF protection at the socket level to stop people from using it to reach the internal network.
- **Each team's data kept apart.** Headers and bodies are stored encrypted, and if you ask for something from a team that isn't yours the API answers `404`.
