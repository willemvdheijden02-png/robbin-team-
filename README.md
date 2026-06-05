# robbin-team

Proxy-project voor `uniqueconsulting.nl`.

## Wat doet dit project

- **`/`** — placeholder homepage (Robbin's marketing-content komt hier later)
- **`/dashboard/*`** — proxy naar `robbin-dashboard.vercel.app/dashboard/*` (admin)
- **`/klantendashboard/*`** — proxy naar `robbin-dashboard.vercel.app/klantendashboard/*` (klant)

De proxy gebeurt via Next.js rewrites in `next.config.ts`. URL-bar van de
bezoeker blijft op `uniqueconsulting.nl`, content wordt opgehaald van het
robbin-dashboard project.

## Lokaal draaien

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

Push naar main → Vercel deploy't automatisch. Koppel het domein
`uniqueconsulting.nl` aan dit project in Vercel.
