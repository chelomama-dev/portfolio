---
summary: "Shared app to organize a family or a flatshare: tasks with reminders, a calendar with work shifts, and documents in one place."
links:
  - label: getpeary.com (in Spanish)
highlights:
  - Monthly calendar that brings together each member's work shifts, group events and tasks with a due date
  - Clean Architecture in .NET 10, with the Azure infrastructure written in Bicep and not deployed yet
  - Auth with Entra External ID, account deletion through Microsoft Graph and a local environment with .NET Aspire
---

## The problem

Shift apps are usually made for one person, and family organizers don't take shifts into account. You end up organizing everything between WhatsApp messages and a paper calendar on the fridge.

## What it does

- Independent groups: one person can be in several (their family, a shared flat) and choose which groups see their work shifts.
- Tasks with due dates, attachments and push reminders.
- A monthly calendar where each member's shifts, group events and pending tasks come together.
- In progress for the next versions: a shared shopping list in real time, receipt scanning with Document Intelligence to track spending without connecting banks, and places saved on a map.

## Architecture and technical decisions

The backend follows a lightweight Clean Architecture (Domain, Application, Infrastructure and Api) in .NET 10. The HTTP contract is defined in documentation first, so the API and the mobile app can move forward separately.

It isn't deployed yet. The infrastructure is already written in Bicep (Container Apps, Azure SQL and Blob Storage) and I'll bring it up when the app is ready to use at home. Meanwhile, .NET Aspire starts the API and its dependencies locally with a single command. Sign-in goes through Microsoft Entra External ID (email and one-time code), and deleting your account from the app also removes the user in Microsoft Graph.

The app is built in Flutter with Material 3, designed to be used one-handed in short bursts, with no Android-specific code so it can move to iOS later on.
