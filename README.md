# RoofingLists

A lead-generation directory for roofing companies. One niche, one unique page per city. RoofingLists is not a contractor and does not invent company names, phones, licenses, star ratings, or city-specific prices.

The published site is a **static export** on GitHub Pages. There is no Node server and `next start` is not used for production.

Working brand name: **RoofingLists**. Domain: [roofinglists.com](https://roofinglists.com). Rename brand, cities, and services in `src/config/site.ts`. Unique local copy lives in `src/lib/local-copy.ts`.

Pages list verified outside roofing companies (Anthony, 11/27/2026): up to three per city × service page, each checked against its own website and BBB profile, with sources in `data/listings.json`. Cards link the company's BBB profile only; no copied stars, review counts, or rating schema. Each card has a **Request an estimate** form (native FormSubmit POST, hidden company name + page URL) that delivers to `owner@ateamcontractings.com`. A city × service page with fewer than 3 listings is `noindex,follow` and left out of the sitemap. Do not sell leads. Featured (paid placement) stays limited to markets outside Dayton, Columbus, and Cincinnati.

Pattern: [ateamowner/treelist](https://github.com/ateamowner/treelist) (static Next export, city routes, FAQ JSON-LD, Formsubmit, Actions Pages). Pages workflow matches [ateamowner/solarlists](https://github.com/ateamowner/solarlists) (`upload-pages-artifact` + `deploy-pages`, `pages:write`, `id-token:write`). This repo does not change [treelist.ai](https://treelist.ai) DNS.

## Run locally

```bash
npm install
npm run dev
```

Dev app: [http://127.0.0.1:43127](http://127.0.0.1:43127)

Static preview (no Next server):

```bash
npm run build
npm start
```

`npm start` serves the `out/` folder with `serve`. The live site does not run `next start`.

After `npm run build`, `out/` must contain `CNAME` (`roofinglists.com`), `.nojekyll`, `dayton-oh/`, `columbus-oh/`, `dublin-oh/`, `hilliard-oh/`, `worthington-oh/`, `upper-arlington-oh/`, `westerville-oh/`, `gahanna-oh/`, `grove-city-oh/`, `reynoldsburg-oh/`, `pickerington-oh/`, `new-albany-oh/`, `cincinnati-oh/`, `madison-wi/`, `syracuse-ny/`, and city × service folders such as `dayton-oh/roof-repair/`, `columbus-oh/roof-repair/`, `dublin-oh/roof-repair/`, `hilliard-oh/roof-repair/`, `worthington-oh/roof-repair/`, `upper-arlington-oh/roof-repair/`, `westerville-oh/roof-repair/`, `gahanna-oh/roof-repair/`, `grove-city-oh/roof-repair/`, `reynoldsburg-oh/roof-repair/`, `pickerington-oh/roof-repair/`, `new-albany-oh/roof-repair/`, `cincinnati-oh/roof-repair/`, `madison-wi/roof-repair/`, and `syracuse-ny/roof-repair/`.

## GitHub Pages

This repository publishes its own Pages site from `main` via `.github/workflows/pages.yml`:

1. `npm ci` and `npm run build` (`output: "export"`)
2. Confirm `out/CNAME`, `out/.nojekyll`, and `out/dayton-oh/`
3. `upload-pages-artifact` then `deploy-pages`

Required repo settings (once): **Settings → Pages → Source = GitHub Actions**. Custom domain: `roofinglists.com`. `CNAME` is committed as `roofinglists.com` (repo root and `public/CNAME`).

Pages source was set to GitHub Actions on 2026-08-28. Custom domain roofinglists.com is set in CNAME and should be saved in repo Pages settings.

This workflow does **not** change [treelist.ai](https://treelist.ai) DNS or the TreeList repo.

## Porkbun DNS (roofinglists.com only — do not apply)

Keep Porkbun nameservers. Create these records for **roofinglists.com**. Do not apply them to treelist.ai.

**Apex `roofinglists.com` — add all four A records**

| Type | Host | Answer |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

**www**

| Type | Host | Answer |
| --- | --- | --- |
| CNAME | `www` | `ateamowner.github.io` |

Do not point `www` at a path such as `ateamowner.github.io/roofinglists`. The CNAME target is the GitHub Pages host only.

Remove any Porkbun default parking / URL-forward records on `@` and `www` first.

Optional IPv6 (GitHub Pages AAAA), if you want them:

| Type | Host | Answer |
| --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

## Quote form and `LEADS_EMAIL`

Copy `.env.example`:

- `NEXT_PUBLIC_SITE_URL=https://roofinglists.com`
- `LEADS_EMAIL=owner@ateamcontractings.com`

The quote form is a **native HTML POST** (no `fetch` / XHR). Action: `https://formsubmit.co/owner@ateamcontractings.com`. Hidden `_next` redirects to `https://roofinglists.com/request-sent/`. If Formsubmit cannot be used, the form includes a mailto fallback to the same address.

Never use `treelist@agentmail.to`. Never invent a Web3Forms, Formspree, or other backend key.

First Formsubmit delivery requires confirming `owner@ateamcontractings.com` when Formsubmit emails that inbox.

## Pages

- `/` — homepage
- `/privacy/`
- `/for-pros/`
- `/request-sent/`
- City hubs: `/dayton-oh/`, `/kettering-oh/`, `/beavercreek-oh/`, `/centerville-oh/`, `/huber-heights-oh/`, `/fairborn-oh/`, `/miamisburg-oh/`, `/xenia-oh/`, `/vandalia-oh/`, `/springfield-oh/`, `/tipp-city-oh/`, `/oakwood-oh/`, `/west-carrollton-oh/`, `/trotwood-oh/`, `/englewood-oh/`, `/riverside-oh/`, `/moraine-oh/`, `/bellbrook-oh/`, `/springboro-oh/`, `/troy-oh/`, `/clayton-oh/`, `/brookville-oh/`, `/germantown-oh/`, `/franklin-oh/`, `/columbus-oh/`, `/dublin-oh/`, `/hilliard-oh/`, `/worthington-oh/`, `/upper-arlington-oh/`, `/westerville-oh/`, `/gahanna-oh/`, `/grove-city-oh/`, `/reynoldsburg-oh/`, `/pickerington-oh/`, `/new-albany-oh/`, `/cincinnati-oh/`, `/madison-wi/`, `/syracuse-ny/`
- City × service: `roof-repair`, `roof-replacement`, `storm-damage`, `roof-inspection` under each city (locked H1: `Best {Service} in {City} — 2026`)

## Add a listing

Do not invent real contractors. When you have a real company, edit `data/listings.json` (starts as `[]`).

Each object:

| Field | Notes |
| --- | --- |
| `city_slug` | Must match a city slug |
| `service_slug` | Must match a service slug |
| `name` | Real business name only |
| `areas_served` | Array of place names |
| `phone` | Real phone, or `""` |
| `license_id` | Real license, or `""` |
| `blurb` | Short, factual |
| `tier` | `standard` \| `featured` \| `exclusive` |
| `profile_url` | The company's own BBB or Google Business profile URL (cards link here only) |

`featured` and `exclusive` render a **paid placement** label for a future market outside Dayton, Columbus, and Cincinnati. Do not add exclusive or sold Dayton, Columbus, or Cincinnati leads. See `data/listings.example.json` for shape only — do not ship the example as a live listing. Rebuild after editing so static pages pick up the file.

All forms post to `owner@ateamcontractings.com` via FormSubmit. Never add another inbox or a Web3Forms key.

Optional verified fields on a listing: `legal_name`, `address`, `website`, `year_started` (+ `year_started_source`), `bbb_accredited`, `bbb_accredited_since`, `license_note`, `coverage_basis`, `rank`, `ranking_basis`, `sources[]` (label, url, checked), `notes[]` (source conflicts). Research for the 11/27/2026 batch (BBB search records, websites, conflicts) is in `data/roofer-sources-2026-11-27.json`.

## Cost guide

The only dollar ranges on the site are national:

Professional roof replacement costs about $9,607 on average ([Angi 2026](https://www.angi.com/articles/how-much-does-roof-replacement-cost.htm)). Roof repair (general) typically ranges from $395 to $1,971 for most homeowners, national average $1,176 ([Angi 2026](https://www.angi.com/articles/how-much-do-roof-repairs-cost.htm)).

Labeled as national ranges, not a Dayton survey.

## SEO

- `sitemap.xml` and `robots.txt` are generated from the city/service config.
- Sitemap `<loc>` values keep a trailing slash, including the homepage (`https://roofinglists.com/`). Do not revert to no-slash locs.
- `robots.txt` lists `Sitemap: https://roofinglists.com/sitemap.xml` (the slash-canonical sitemap). It allows money pages (homepage, city hubs, service pages, `/for-pros/`). Only `/request-sent/` is disallowed.
- The homepage includes JSON-LD: `Organization`, `WebSite`, and `FAQPage` matching the visible homepage FAQs. No invented reviews or ratings.
- Every city and city × service page includes JSON-LD: `LocalBusiness` for RoofingLists the publisher (not a vendor), `FAQPage` matching the visible FAQs, and `BreadcrumbList`.

### IndexNow (Bing / Yandex / others)

The IndexNow key is public by design. There is no Bing API secret and no required env var.

- Key file (plain text, key only): [`public/e8bdbb3d64ec892b1d03f808bda65687.txt`](public/e8bdbb3d64ec892b1d03f808bda65687.txt)
- Live URL: [https://roofinglists.com/e8bdbb3d64ec892b1d03f808bda65687.txt](https://roofinglists.com/e8bdbb3d64ec892b1d03f808bda65687.txt)
- After each GitHub Pages deploy, `.github/workflows/pages.yml` POSTs this site’s sitemap locs to `https://api.indexnow.org/indexnow` (`scripts/indexnow-ping.mjs`).

### Webmaster verification

Anthony must add **roofinglists.com** in [Bing Webmaster Tools](https://www.bing.com/webmasters) and paste the real `msvalidate.01` code into `src/app/layout.tsx` (`verification.other["msvalidate.01"]`). Do not invent a code.

A Google HTML verification file already exists at `/googled3ae2edf58b5b2f8.html`. If Search Console instead asks for a meta tag, paste the real `google-site-verification` value in the same metadata slot. Do not invent a code.
