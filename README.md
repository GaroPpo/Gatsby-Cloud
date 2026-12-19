<p align="center">
  <a href="https://www.ericliputra.com">
    <img alt="Eric Liputra" src="static/logo.png" width="64" />
  </a>
</p>

<h1 align="center">ericliputra.com</h1>

<p align="center">
  Personal website, digital garden, and project archive built with <strong>Gatsby 5</strong> and <strong>React 19</strong>.
</p>

---

## Story

In 2023, I moved my personal website from WordPress to Gatsby after five years on WordPress. It started as a hands-on way to learn React coming from a background in VB.NET desktop applications (POS, inventory, and reporting tools) and custom WordPress themes.

The original theme drew inspiration from [Tania Rascia's](https://github.com/taniarascia/taniarascia.com) open-source blog. Over time, the design evolved into a crisp **editorial paper** layout with slate/indigo accents, a seamless dark mode toggle, a bento-style homepage overview, and fast client-side blog search.

---

## Highlights

- **Editorial Light & Dark Themes** — Warm paper light mode (`#fafaf8`) by default with a refined dark obsidian mode (`#0e1015`), persisted via `localStorage` with an SSR pre-body script to prevent theme flashing.
- **Typography** — `Newsreader` (editorial serif), `Inter` (UI & body), and `IBM Plex Mono` (tabular dates, metadata, and live clock).
- **Bento Homepage** — Featured build spotlight, focus & toolkit chips, archive stats, latest notes, selected projects, and a compact career timeline (with the live Makassar WITA clock tucked neatly into the top bar).
- **Instant Blog Search & Filtering** — Full-text, multi-term ranked search across titles, excerpts, tags, categories, and markdown bodies (press `/` to focus, `Esc` to clear), plus category & tag filter pills grouped by year.
- **Gatsby 5 Native APIs** — Uses the built-in **Gatsby Head API** (replacing `react-helmet`), **Gatsby Adapter for Netlify** (`gatsby-adapter-netlify`), `gatsby-plugin-image`, and `trailingSlash: 'always'`.
- **Lean Runtime** — Inline SVG icons and pure CSS design tokens (no Font Awesome CDN, jQuery, or Bootstrap JS).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Gatsby 5](https://www.gatsbyjs.com/) + [React 19](https://react.dev/) |
| Content | Markdown (`gatsby-transformer-remark`) + `gatsby-remark-prismjs` |
| Images | `gatsby-plugin-image`, `gatsby-plugin-sharp`, `gatsby-transformer-sharp` |
| Metadata / SEO | Built-in Gatsby Head API (`src/components/SEO.js`) + JSON-LD |
| Deployment | [Netlify](https://www.netlify.com/) via `gatsby-adapter-netlify` |
| Styling | Vanilla CSS with custom properties & light/dark tokens |

---

## Project Structure

```text
├── content/
│   ├── images/          # Post thumbnails and inline media
│   ├── pages/           # Standalone markdown pages (about.md)
│   └── posts/           # Blog articles in Markdown
├── src/
│   ├── assets/          # Local UI assets (favicon, fonts)
│   ├── components/      # Layout, Navigation, Footer, Posts, SEO, Icons
│   ├── data/            # Structured site data (projectsList.js, timeline.js)
│   ├── pages/           # Route pages (index, blog, project, 404)
│   ├── style/           # Prism theme, design tokens, responsive rules
│   ├── templates/       # Generated templates (post, page, category, tag)
│   └── utils/           # Site config and helpers
├── static/              # Static public assets (logo.png)
├── gatsby-browser.js    # Persistent layout wrapper
├── gatsby-config.js     # Gatsby 5 config, Netlify adapter & plugins
├── gatsby-node.js       # Page creation & slug generation
└── gatsby-ssr.js        # SSR layout wrapper & zero-flash theme script
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start the development server at http://localhost:8000
npm run develop

# Create a production build in public/
npm run build

# Serve the production build locally at http://localhost:9000
npm run serve

# Clear .cache/ and public/ if something looks stale
npm run clean
```

---

## Adding Content

- **New blog post:** Add a Markdown file in `content/posts/` with frontmatter fields `date`, `title`, `slug`, `categories`, `tags`, `thumbnail`, and `template: post`.
- **New project:** Add an entry to [src/data/projectsList.js](src/data/projectsList.js) (set `highlight: true` to feature it on the homepage).
- **Timeline updates:** Edit [src/data/timeline.js](src/data/timeline.js).

---

## Deployment

This site is configured to deploy on **Netlify** using `gatsby-adapter-netlify`. Generated folders (`public/` and `.cache/`) are ignored in `.gitignore` and built fresh during deployment.

---

## Inspiration & Credits

- Original layout inspiration from [Tania Rascia](https://github.com/taniarascia/taniarascia.com).
- Syntax highlighting base adapted from [New Moon Theme](https://taniarascia.github.io/new-moon/).
- Design references also drew from `agnarson.com`, `teguh.co`, `b-r.io`, `ahmadfauzirahman.com`, and `craftz.dog`.
