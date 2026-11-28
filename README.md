# seqman.com

Marketing site and documentation for [StepDeq](https://www.seqman.com) — a step sequencer and drum machine for the Elgato Stream Deck.

Built with [Nuxt 4](https://nuxt.com) + [@nuxt/content](https://content.nuxt.com). Deployed to GitHub Pages via GitHub Actions.

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & Deploy

Pushes to `main` trigger `.github/workflows/deploy.yml` which builds and deploys to GitHub Pages.

```bash
npm run build    # production build (github_pages preset)
npm run preview  # local preview of the production build
```

## Project Structure

```
content/            Markdown content (Manual, Features, FAQ)
app/
  pages/            Vue page routes
    kit-builder.vue Kit Builder — create drum & keys kits in the browser
  components/       Shared Vue components
  composables/      Shared composables (useSamples)
public/             Static assets (favicons, robots.txt)
```

## Content

Product documentation lives in `content/` as Markdown and is rendered by `@nuxt/content`. The plugin source code (`../seq1`) is the source of truth for product behavior; docs follow code.

The three content files are copies of the plugin docs. Edit them in `seq1/`, never in `content/`:

- `seq1/DOCUMENTATION.md` → `content/documentation.md`
- `seq1/FEATURES.md` → `content/features.md`
- `seq1/FAQ.md` → `content/faq.md`

Copy them again before each release (`cp ../seq1/DOCUMENTATION.md content/documentation.md`, and so on). Ceiling: CI cannot see `seq1/`, so the copy is manual and can drift if skipped.

## Kit Builder

The `/kit-builder` page lets users create StepDeq-compatible drum and multisample kits entirely in the browser, then download a `.zip` ready to drop into the user kits folder.
