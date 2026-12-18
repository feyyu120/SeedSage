# SeedSage web

The SeedSage web app is built with React, TypeScript, and Vite.

## Development

```sh
npm install
npm run dev
```

Run `npm run build` to type-check and create a production build, or `npm run lint`
to check the source.

## Source structure

- `src/components/common` contains reusable building blocks.
- `src/components/layout` contains site-wide navigation and footer components.
- `src/sections` contains the home page sections.
- `src/pages` composes sections into pages.
- `src/constants` contains shared values such as colors and navigation links.
- `src/assets/icons` is for imported source icons; `public/images` is for static
  images referenced by URL.

Empty directories use `.gitkeep` so their structure is retained in Git.
