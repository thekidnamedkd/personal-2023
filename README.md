# kevin-davis.com

Personal site. Astro, Tailwind 4, design tokens built by Terrazzo, served as static files from Cloudflare Workers.

## Edit content

- Work: `src/content/work.yaml`
- Snapshot: `src/content/snapshot.yaml`
- Address, name, description: `src/site.ts`
- Colours and fonts: `tokens/kd.tokens.json` (never the generated `src/tokens.css`)

## Commands

```bash
pnpm dev      # local dev server
pnpm check    # lint, typecheck, unused-code check
pnpm preview  # build and serve with wrangler
pnpm deploy   # build and deploy to Cloudflare
```
