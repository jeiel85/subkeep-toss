# Apps in Toss Vibe Coding Common Guide

## Development Assumption

This package is designed for building an Apps in Toss mini app with an AI coding agent.

Recommended stack:

- React
- TypeScript
- Apps in Toss WebView SDK or official starter template
- LocalStorage for MVP persistence
- No backend for MVP
- No login for MVP
- No external API for MVP
- No native permissions for MVP
- Ad and in-app purchase placeholders only at first

## Vibe Coding Rules

Work in small, reviewable iterations.

Do not ask the coding agent to build everything at once. Use staged prompts:

1. Read the spec files.
2. Implement only the MVP.
3. Run type check and build.
4. Report changed files and remaining work.
5. Continue with the next small task.

## MVP Restrictions

Do not implement:

- Account login
- Bank/card/account integration
- Server database
- Analytics
- Push notification
- External API calls
- Real payment integration
- Real advertisement integration
- Excessive animation
- Dark patterns

## Monetization Placeholder Policy

The first implementation should only include placeholders for:

- Ad area
- Premium card
- Remove ads product
- Premium product

Real integration should be done after the MVP UI, data model, and core logic are stable.

## Recommended Agent Instruction

```text
Keep every change small, safe, and reviewable.
Do not implement features outside the spec.
Use TypeScript types for all domain models.
Use LocalStorage for persistence.
Run type check and build if available.
Summarize what changed and what remains.
```
