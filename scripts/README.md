# Scripts

Site images live in `public/images`. The one-time download of the old WordPress media library has already been copied there.

## `generate-sitemap.js`

Runs automatically after `npm run build`. It writes `dist/sitemap.xml` and sets every `lastmod` to today's date.

## `optimize_images.sh`

Converts jpg and png files under `public/images` to webp with `cwebp` when a webp of the same name is not already there. Requires `cwebp`.

## `update_blog_images.py`

Rewrites the `image:` line in `src/content/blog` so `.png`, `.jpg`, and `.jpeg` become `.webp`. It edits blog posts. Run it only when that is the change you want.
