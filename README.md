# Fee calculator site

A static Astro site with free fee and profit calculators for US online sellers. See `CLAUDE.md` for the rules, `PROGRESS.md` for status, and `docs/fee-sources.md` for every fee rate's official source.

## If you received this as a zip
- `dist/` is the finished website (plain HTML/CSS/JS). Upload that folder to any static host and it works as-is.
- To change anything, edit `src/`, then rebuild (steps below). `node_modules` is not included; `npm install` recreates it.
- `npm run deploy` publishes to the original owner's Cloudflare Pages project (`sitename`). To publish to your own account, run `npx wrangler login`, create your own project (`npx wrangler pages project create <name> --production-branch main`), and change `--project-name sitename` in `package.json` to your project's name.
- Every fee rate and its official source is listed in `docs/fee-sources.md`; project status is in `PROGRESS.md`.

## Run locally
Needs Node 22.

```powershell
npm install
```
```powershell
npm test
```
```powershell
npm run dev
```
The dev server runs at http://localhost:4321.

## Build and check
```powershell
npm run build
```
```powershell
npm run check:pages
```
`check:pages` checks every page in `dist/`:
- exactly one H1
- title under 60 characters and meta description under 155
- canonical link and valid JSON-LD
- 3–5 related links
- no broken internal links

## Deploy (static)
Before the first deploy, fill every `[EDIT]` in `src/site.config.ts`, especially `SITE_URL`, then:

- **Cloudflare Pages:** build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=22`.
- **Netlify:** build command `npm run build`, publish directory `dist`, Node 22.

**Never deploy with failing tests:** run `npm test` first. You can make the build command `npm test && npm run build` so a failing test stops the deploy.

## Yearly title update
`TITLE_YEAR` in `src/site.config.ts` controls the year in every calculator title.

## Adding or changing a calculator
Follow "Workflow for a new calculator" in `CLAUDE.md`. Each calculator has:
- `src/fees/<platform>.ts`: data only
- `src/calc/<platform>.ts`: a pure function
- `tests/<platform>.test.ts`: at least 20 cases
- `src/pages/<platform>-fee-calculator.astro`: the page

Set its `status` in `src/data/calculators.ts` to `live`.
