# Recipe Blog

A high-performance, SEO-optimized blog platform built with Next.js (Pages Router), MDX, and Tailwind CSS. Posts are sourced from local `.mdx` files, statically generated at build time, and enhanced with metadata, sitemap, and RSS feed generation.

## Features

- Static Site Generation for homepage, blog listing, and post pages
- MDX rendering with syntax-highlighted code blocks
- Optimized images via `next/image`
- SEO meta tags (Open Graph + Twitter cards)
- Build-time sitemap and RSS generation
- Pagination for large archives
- Dark/light theme toggle
- Docker + Docker Compose support

## Project Structure

- posts: MDX content with frontmatter
- src/pages: Pages Router routes
- src/components: UI and MDX components
- src/lib: Content utilities
- scripts: Build-time sitemap/rss generators

## Local Development

1. Install dependencies:
	- npm install
2. Run the dev server:
	- npm run dev
3. Visit http://localhost:3000

## Production Build

- npm run build
- npm start

After build, `public/sitemap.xml` and `public/rss.xml` are generated automatically.

## Docker

Build and run in production mode:

- docker-compose up --build

## Environment Variables

See [.env.example](.env.example) for required variables.

## Architectural Notes

- Content is sourced from local `.mdx` files, parsed with `gray-matter`.
- `next-mdx-remote` renders MDX at build time with `remark-gfm` and `rehype-prism-plus`.
- `next-seo` injects metadata for SEO and social cards.
- `scripts/generate-sitemap.mjs` and `scripts/generate-rss.mjs` run after builds.
