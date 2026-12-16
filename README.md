# Ben's Java Blog

The source of https://blog.bbulk.dev, a static site built with [Roq](https://iamroq.dev), a static site generator powered by Quarkus.
Moved from WordPress in December 2026; every post keeps its WordPress URL (`/java/<slug>/`).

## Writing

A post is a folder `content/posts/YYYY-MM-DD-<slug>/index.md` with front matter (`title`, `date`, `description`, `link`, `tags`). Images go
next to `index.md` in the same folder. Post bodies are never parsed as Qute (`site.escaped-pages`), so code samples need no escaping.

## Running

Without the Roq CLI (JDK 25):

```bash
./mvnw quarkus:dev                                               # dev mode with live reload on http://localhost:8080
QUARKUS_ROQ_GENERATOR_BATCH=true ./mvnw package quarkus:run -DskipTests   # static site in target/roq
```

With the [Roq CLI](https://iamroq.dev/docs/getting-started/): `roq start`, `roq generate`, `roq serve`.

## Structure

```
content/           index (Start), blog-overview, legal, rss.xml, sitemap.xml, posts/
templates/
  layouts/         default (header) > main (sidebar) > post; page (centered); tag (/tag/<tag>/)
  partials/        sidebar, cards, tags, social links, footer, icon sprite
public/images/     portrait, avatar, logo, favicons
web/               app.css, app.js (fonts and highlight.js from mvnpm, bundled by the Web Bundler)
src/main/java/     template helpers (popular tags, copyright year)
```

Dependencies, npm packages included, are Maven artifacts, so Dependabot keeps them current (`.github/dependabot.yml`). `.github/workflows/deploy.yml`
publishes to GitHub Pages on every push to `main` and daily.
