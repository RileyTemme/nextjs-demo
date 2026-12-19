# Minecraft Server Hub

A small Next.js 16 site for a Minecraft server. Visitors can browse the plugins the server runs, search them, open a detail page for each one, vote for their favorites, and suggest new plugins through a form.

I built this for my Advanced JavaScript research project to learn **Next.js (App Router)**, specifically server components, client components, data fetching, streaming, and Server Actions.

## Running it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

> Use `localhost`, not `127.0.0.1` or a network IP. The Next.js dev server blocks its scripts from other origins, so the page loads but the search box and vote button won't respond.

To try a production build:

```bash
npm run build
npm start
```

## What's on the site

| Page | Route | What it does |
| --- | --- | --- |
| Home | `/` | Short intro to the server |
| Plugins | `/plugins` | Lists every plugin with a live search box |
| Plugin detail | `/plugins/[slug]` | Info for one plugin plus a Vote button that saves |
| Suggest | `/suggest` | Form to suggest a new plugin |
| Suggestions | `/suggestions` | Everything people have suggested, newest first |

## Concepts and where they show up

| Next.js concept | Where to look |
| --- | --- |
| File-based routing and layouts | `app/layout.js`, the folders inside `app/` |
| Server components fetching data | `app/plugins/page.js`, `app/suggestions/page.js` |
| Streaming with `Suspense` | `app/plugins/page.js`, `app/plugins/[slug]/page.js`, `app/suggestions/page.js` |
| Dynamic routes, async `params`, `notFound()`, `generateMetadata` | `app/plugins/[slug]/page.js` |
| Client components (`"use client"`) | `app/plugins/plugin-list.js`, `app/plugins/[slug]/vote-button.js` |
| Server Actions (votes and form) | `app/actions.js` |
| Forms that call a Server Action | `app/suggest/page.js` |
| Data layer | `lib/data.js` and the JSON files in `data/` |
| Minecraft theme (plain CSS, no libraries) | `app/globals.css` |

## How the data works

There's no database. Plugins live in `data/plugins.json` and suggestions are saved to `data/suggestions.json` (created the first time someone submits the form). Reading and writing happen in `lib/data.js`, which only runs on the server.

Saving to a file works locally but not on hosts with a read-only filesystem such as Vercel. To deploy this, the functions in `lib/data.js` would be swapped for a hosted database.

## Notes

- This project has Next.js **Cache Components** turned on (`cacheComponents: true` in `next.config.js`, the default in a new Next.js 16 app). It requires slow or request-time data to sit behind a `Suspense` boundary, which is why each page fetches its data inside a small inner component wrapped in `Suspense`.
- Server Actions can be called directly with a POST request, so `suggestPlugin` re-checks and trims its input on the server instead of trusting the form. There's no login on this site.

## Sources

Code in this project was adapted from these tutorials and docs, and the comments in the code point back to them.

- [Next.js docs: Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Next.js docs: Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Next.js docs: Mutating Data](https://nextjs.org/docs/app/getting-started/mutating-data)
- [Sumit Saha: Learn Next.js the Fast Way, Build a Recipe Sharing App in 10 Minutes](https://dev.to/sumitsaha/learn-nextjs-15-the-fast-way-build-a-recipe-sharing-app-from-scratch-in-10-minutes-l68)

## AI assistance

I used Claude to help plan the project, debug problems, and write code from the sources above. The Minecraft styling in `app/globals.css` was generated with Claude Code. The plugins listed in the data are real Minecraft server plugins and belong to their respective authors, I actually used them on a minecraft server very briefly.
