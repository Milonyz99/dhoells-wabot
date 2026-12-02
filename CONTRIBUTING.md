# Contributing

Thanks for helping out. Keep it simple: small, focused pull requests are easier to review and merge.

## Setup

```bash
npm install
cp .env.example .env
```

Fill in `.env` with your own values. Never commit real numbers, API keys, or session files. The bot reads those from env (`BOTWA_BOT_NUMBER`, `BOTWA_OWNER_NUMBER`, `BOTWA_OWNER_LID`, API keys).

## Before opening a PR

- Run `npm test` and make sure everything passes.
- Keep the diff small and on topic. Don't mix refactors with fixes.
- Match the existing code style.

## Opening a PR

- Branch from `main`, one change per PR.
- Describe what changed and why in a few sentences, plus how you tested it.
