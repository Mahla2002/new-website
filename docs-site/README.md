# Mirava docs

The site at https://miravaorg.ir/docs/, built with [Astro Starlight](https://starlight.astro.build/). Needs Node.js 22.23.4 or newer.

## Edit a page

Every page is a Markdown file in `src/content/docs/`:

| File | Address |
| --- | --- |
| `index.md` | `/docs/` (Persian) |
| `linux/ubuntu.md` | `/docs/linux/ubuntu/` (Persian) |
| `en/linux/ubuntu.md` | `/docs/en/linux/ubuntu/` (English) |

Keep the lines between the two `---` at the top: they set the page's title and its description in search results. A new page also needs its path in the `sidebar` list in `astro.config.mjs`. Links between pages start with `/docs/`.

## What happens after an edit

When a change to this folder reaches the `main` branch, the "Build docs" workflow (`.github/workflows/docs.yml`) rebuilds the pages into `../docs` and commits them. The run is under the repository's **Actions** tab. If it fails, the published pages stay as they were. The website still has to be deployed the way it always is.

## Preview or build on your own computer

```bash
cd docs-site
npm install
npm run dev      # preview at http://localhost:4321/docs/
npm run build    # writes the finished pages to ../docs
```

`server.js` serves the `docs` folder as it is. Each build replaces that whole folder: never edit files in it by hand.
