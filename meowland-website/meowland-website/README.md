# MeowLand website

A responsive Next.js landing page for the MeowLand Discord community.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- shadcn/ui-inspired reusable Button and Card components
- Framer Motion
- Lucide icons
- Discord public invite API

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Discord data

The server route `app/api/discord/route.ts` fetches:

`https://discord.com/api/v10/invites/mewland?with_counts=true`

It caches the response for 60 seconds and falls back to the public information supplied for the project if Discord is unavailable.

The public invite API does not expose private channels, full rules, role lists, staff lists, or member lists. This website does not attempt to access private server data.

## Deploy

Push the project to GitHub and import it into Vercel. No Discord bot token or environment variable is required.

The hero uses a custom anime-inspired background illustration in `public/images/meowland-anime-room.png`. It is intentionally limited to the hero so the rest of the site stays clean and readable.
