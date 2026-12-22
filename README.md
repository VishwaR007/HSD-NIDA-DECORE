# Nida Decore website

React + Vite, prerendered to static HTML so search engines read the full page.

- `npm run dev`: work on the site
- `npm run build`: create the live site in `dist/`

Netlify builds the site from `main` using `netlify.toml` and fills in the site address by itself. After adding
a custom domain there, trigger a new deploy so the SEO links use it.

On any other host, build with the real domain so the canonical link, share image and sitemap are included:

    # PowerShell
    $env:SITE_URL = "https://your-domain.com"; npm run build

English is served at `/` and Kannada at `/kn/`. All text for both, including page titles and descriptions,
is in `src/content.ts`; a missing translation fails the build. Optimised photos are in `public/images`;
the originals in `src/assets` are not shipped.
