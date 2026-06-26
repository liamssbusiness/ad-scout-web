# ad-scout-web

Live web demo of [ad-scout](https://github.com/liamssbusiness/ad-scout) — an open-source CLI that pulls competitor Facebook ads and runs them through a Haiku → Sonnet Claude pipeline to break down hooks, angles, and offers.

## What it does

Pick a brand, get an AI-powered competitor ad analysis report:

- **Hooks** — what pattern-interrupts are competitors leading with
- **Angles** — the core persuasion strategy across the ad set
- **Offers** — discount structures, guarantees, risk-reversals
- **Gaps** — what nobody is doing (your opportunity)
- **Recommendations** — 5 actionable tactics

## Demo vs Live mode

| Mode | When | What you get |
|------|------|-------------|
| **Demo** | No `ANTHROPIC_API_KEY` set | Pre-baked sample report (DTC skincare "Lumière") |
| **Live** | `ANTHROPIC_API_KEY` is set | Real Claude analysis on bundled sample ads |

A small badge in the UI tells visitors which mode is active.

## Running locally

```bash
npm install
npm run dev
# → http://localhost:3000
```

**Optional:** set an API key to enable live analysis:

```bash
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY
```

## Deploy to Vercel

```bash
vercel deploy
```

No env vars required — ships in demo mode by default. Add `ANTHROPIC_API_KEY` in Vercel project settings to enable live mode.

## Tech stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (dark theme)
- **react-markdown** + **remark-gfm** for report rendering
- **Claude Haiku** for per-ad JSON extraction
- **Claude Sonnet** for synthesis and report generation

## Related

- CLI: [github.com/liamssbusiness/ad-scout](https://github.com/liamssbusiness/ad-scout)

## License

MIT © Liam Schnorr 2026
