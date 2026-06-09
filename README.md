# Street Votes microsite

A one-page campaigning website explaining **street votes** — a planning idea that lets neighbours on a single street vote together to allow gentler density (terraces, mansion blocks) on their own road, in exchange for a share of the value it unlocks. The site exists to make the policy intuitive to a general audience, show that it has broad political and sector backing, and collect interest via a newsletter signup.

**Live at:** `streetvotes.britishprogress.org` *(not yet deployed — see "Deployment" below)*
**Repo:** https://github.com/YIMBYAlliance/cbp-svs *(private, under YIMBY Alliance org)*
**Stack (plain English):** A single-page static website built with Vite (a build tool), written in plain HTML/CSS/JavaScript with no framework. Quotes are loaded from a CSV file at build time. It's designed to be hosted on Vercel.

## What this project does

The site walks a visitor through four ideas, top to bottom:

1. **Hero** — a one-line pitch ("More homes, street by street.") with a blueprint-style illustration and a couple of standout endorsement quotes.
2. **Backed by** — a short "credibility strip" of six lead supporter logos, high up the page so it's seen early.
3. **What it is / How it works** — plain-English explanation of street votes, with a four-step process diagram.
4. **Endorsements** — a wall of public quotes from MPs, peers, academics, architects, journalists and campaigners across the political spectrum. The point is to demonstrate cross-aisle support.
5. **Supporters & International** — the full wall of organisation logos backing the idea (logo only, no names), and a short note that the idea is being picked up internationally (New Zealand, Canada, US, Ireland).
6. **Contact / newsletter signup.**

A few things worth knowing in your head before you direct any changes:

- The **visual style is deliberate**: dark green background, off-white "paper" cream, neon-green hairlines that mimic an architect's blueprint, and small `+` crosshair markers in the corners of cards. This is the "Centre for British Progress house style" — please don't restyle it casually.
- The **endorsement quotes come from a Google Sheet** that's manually exported to a CSV in this repo. They get sanitised and grouped by sector at build time. See "Updating endorsement quotes" below.
- The site has **no backend** and no database. Everything is generated as static files at build time. The newsletter signup form is currently a stub (it pretends to submit and shows a thank-you message) — it isn't actually capturing emails yet.
- **Supporter logos live in two places.** Six lead logos in the "Backed by" strip (high up), and the full coalition lower down — both **logos only, no names**. All logo files sit in `public/supporters/`. Logos now show in their **natural brand colours** on the cream paper (an earlier version flattened them all to one ink colour, which broke multi-colour and white logos). To add/remove/reorder a supporter, ask Claude — it edits the `backers` strip and/or the `logo-wall` grid in `index.html`.

## How to make changes

You'll mostly do this by asking Claude Code. A typical flow:

1. Open this folder in Claude Code (`cd cbp-svs` then run `claude`).
2. Describe the change you want in plain English.
3. Claude will read `CLAUDE.md` (the technical handover doc next to this file) and follow the conventions there.
4. Review the diff Claude shows you, then ask Claude to commit and push when you're happy.
5. Once Vercel is wired up (see Deployment), pushing to `main` will redeploy the live site automatically.

### Good things to ask Claude

- "Show me where the endorsements section is built."
- "Add a new endorsement quote from Jane Smith MP — quote is '…', role is 'Labour MP for Anywhere'."
- "Swap out the Centre for Cities logo for a new SVG I'll drop in `public/supporters/`."
- "Add [organisation] to the supporters wall" / "move [organisation] up into the lead 'Backed by' strip."
- "Change the hero headline from 'More homes, street by street.' to '…'."
- "Run the site locally so I can see my change in the browser."
- "Wire the newsletter form up to Mailchimp — here's the form action URL."

### Things to be careful about

- **Don't restyle the visual system without sign-off.** Beige paper, dark green, neon hairlines, mono-uppercase eyebrows, `+` crosshair markers — these are the CBP house style and changing them changes the brand. If a change feels like "a bit of a redesign," check with the stakeholders first.
- **The hero section is built on a precise grid** (60 columns × 33 rows on desktop, 24 columns on mobile). The illustration, text card and `+` markers are all positioned by grid coordinates. Small tweaks ripple — if something looks off after a hero change, the row/column spans are usually the culprit.
- **`data/quotes.json` is regenerated automatically** every time you run `pnpm dev` or `pnpm build`. Don't hand-edit it — the next build will overwrite your changes. Edit `data/quotes-raw.csv` instead (or the upstream Google Sheet).
- **Tag → category mapping lives in `scripts/sanitise-quotes.mjs`** (search for `TAG_MAP`). If you start using a new tag in the sheet, you need to add it to that map or it'll fall through to "Other".

## Running it locally

You need [Node.js](https://nodejs.org/) (v20+) and [pnpm](https://pnpm.io/) installed. Install pnpm once with:

```bash
npm install -g pnpm
```

Then in this folder:

```bash
pnpm install     # one-time, installs build dependencies
pnpm dev         # starts the dev server with live reload
```

The dev server uses **Portless** (a local tool the team uses to give projects friendly `.localhost` URLs instead of port numbers). With Portless running, the site opens at `https://streetvotes.localhost/`. If you're not using Portless, Vite will print a `http://127.0.0.1:<port>` URL in the terminal — open that instead.

To make a production build (to inspect the static files Vercel will deploy):

```bash
pnpm build       # outputs to dist/
pnpm preview     # serves the built dist/ locally to check it
```

## Updating endorsement quotes

The endorsement wall is generated from a CSV:

1. Edit the **Google Sheet** that the team maintains *(ask James at YIMBY Alliance for the link if you don't have it)*.
2. Export the sheet as CSV: **File → Download → Comma-separated values (.csv)**.
3. Replace `data/quotes-raw.csv` in this repo with the new export.
4. Run `pnpm dev` (or `pnpm build`) — the `predev`/`prebuild` script runs `scripts/sanitise-quotes.mjs` automatically, which:
   - Keeps only rows where the `CBP site?` column is `Y`.
   - Strips the internal columns.
   - Maps the raw `Tag` to a clean category (Politics / Academia / Housing / etc.) via `TAG_MAP`.
   - Writes `data/quotes.json`.
5. Commit both files (`data/quotes-raw.csv` and `data/quotes.json`) and push.

The **three featured quotes** that appear above the fold are picked by exact name match in `vite.config.js` (search for `FEATURED_NAMES`). To swap them, edit that list.

## Deployment

**Not wired up yet.** This is the most important open thread in the handover.

- The repo is private on GitHub under YIMBY Alliance: https://github.com/YIMBYAlliance/cbp-svs
- `vercel.json` is already in the repo, so once the GitHub repo is connected to a Vercel project it should "just work" — Vercel auto-detects Vite and uses `pnpm build` (output: `dist/`).
- The intended URL is **`streetvotes.britishprogress.org`** (subdomain on the main CBP domain).
- **Who sets this up:** decision pending with Maxx at CBP. Long-term, hosting should sit under the CBP Vercel team and be managed by CBP head of ops.

Once Vercel is connected, the flow will be: **push to `main` on GitHub → Vercel rebuilds and deploys in ~1–2 minutes**. You'll see deploy status in the Vercel dashboard.

## Keys, secrets & accounts

The site currently uses **no third-party API keys** — everything is static. The accounts the team will need access to:

| Thing | What it's for | Owner / where it lives | Notes |
|---|---|---|---|
| GitHub repo | Source code | YIMBY Alliance org | Private. Add maintainers via GitHub org settings. |
| Vercel project | Hosting + deploys | **TBD — Maxx / CBP head of ops** | Not yet created. See Deployment. |
| Domain `britishprogress.org` | DNS for the subdomain | CBP (head of ops) | DNS record needed once Vercel is set up: `CNAME streetvotes → cname.vercel-dns.com` (or similar — Vercel will tell you). |
| Endorsements Google Sheet | Source of quote data | YIMBY Alliance (James) | Ask James for edit access. |
| Newsletter provider | Capturing email signups | **Not yet chosen** | Will likely be Mailchimp or Substack — see "Open questions". |

**When the current author leaves:** James at YIMBY Alliance and Maxx at CBP both need GitHub access to the repo. Vercel project ownership needs to sit with CBP (not a personal account).

## When something breaks

- **Dev server won't start** — try `rm -rf node_modules && pnpm install` first. If the error mentions `quotes-raw.csv`, make sure that file exists in `data/`.
- **Quotes look weird / missing** — re-export the Google Sheet to CSV. Quote rows are only included if the `CBP site?` column is `Y` and the `Quote` column is non-empty.
- **A new quote tag shows up as "Other"** — open `scripts/sanitise-quotes.mjs` and add the new tag to `TAG_MAP` (or ask Claude to do it).
- **Live site failed to deploy** (once Vercel is wired up) — check the Vercel dashboard's deploy logs. The most likely cause is a malformed CSV row.
- **Stuck** — ask James at YIMBY Alliance, or Maxx at CBP for hosting issues.

## Open questions / known issues

- **Hosting not set up yet** — Vercel project + DNS for `streetvotes.britishprogress.org` need provisioning. Maxx at CBP is the decision-maker.
- **Newsletter form is a stub.** It pretends to submit but does nothing. Needs wiring to a real provider (likely Mailchimp or Substack) before launch.
- **`DESIGN.md` in the repo** documents the CBP visual system. It's a useful reference but may not be fully up to date with the implementation — treat it as guidance, not gospel.
- **No analytics yet** — no GA, Plausible, or equivalent. Worth adding before launch.

---

*This document and the `CLAUDE.md` next to it were written as a handover. If you're picking this project up cold and something here is wrong or missing, please fix it in the same commit as the change that revealed the gap — future maintainers will thank you.*
