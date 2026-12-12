# steffbeckers.com

Steff Beckers’ personal website, built with Nuxt 4, Vue 3 and TypeScript. The portfolio and blog are available in English and Dutch.

## Local development

Use Node.js 26 with built-in SQLite support. Both `.nvmrc` and `.node-version` pin Node.js 26.13.1. Use the pnpm version specified in `package.json`.

```sh
pnpm install
pnpm dev
```

Open the [English site](http://localhost:4173) or the [Dutch site](http://localhost:4173/nl).

## Content and assets

Write code, comments, translation keys and documentation in English. Keep visitor-facing content available in both languages.

- Edit work experience, web projects and contact details in `app/data/portfolio.ts`. Update the corresponding copy in `i18n/locales/en.json` and `i18n/locales/nl.json`.
- Edit the introductory code samples in `app/components/ProfileEditor.vue`. The employer names and start years come from the work history.
- Store project screenshots in `public/assets/img`. When replacing a screenshot, update both WebP sizes (1280 × 576 and 640 × 288) and the PNG icon if needed. Employer logos live in `public/assets/img/employers`.
- Keep both CVs in `public/downloads`. The English version also uses the original filename without a language suffix for existing links.
- Update the site styles in `public/portfolio.css`. Shared styles and interactions live in `public/assets`. Photo credits are available at `/credits` and `/nl/credits`.

## Publishing a blog post

1. Create a Markdown file in `content/blog` and its Dutch translation in `content/nl/blog`. Use the same filename for both so the language switcher can find the matching article.
2. Set the title, description, date and tags in the front matter. Follow the format of an existing post.
3. Store images in `public/blog` and record their dimensions in `app/data/blog-images.json`.

Nuxt Content supplies the articles for both RSS feeds (`/blog.xml` and `/nl/blog.xml`) and the sitemap (`/sitemap.xml`).

## Verification and production

| Command | Purpose |
| --- | --- |
| `pnpm typecheck` | Check TypeScript and Vue files. |
| `pnpm test` | Generate the site and verify both languages, section links, CVs, redirects, posts, images, feeds and sitemap. |
| `pnpm build` | Build the production server. |
| `pnpm preview` | Preview the production build locally. |
| `pnpm generate` | Generate a static site in `.output/public`. |
