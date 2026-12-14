# Lara Venere | Portfolio

A bilingual portfolio showcasing software engineering experience and selected professional, personal, and academic projects.

[Visit the portfolio](https://laravenere.github.io/)

## Development

The site is a static Angular application. Use Node.js 24.15 or later within the 24.x release line and run the project’s local dependencies through npm.

```sh
npm ci
npm start
```

Open http://localhost:4200. Use `npm run build` to create the production build.

## Content

Portfolio copy and project data are maintained in `src/app/`. Provide English and Spanish text for new entries. Keep existing project IDs stable so shared detail links continue to work.

Store web assets under `public/assets/` and reference them from the corresponding content entry. Use only assets cleared for public sharing.

## Deployment

GitHub Actions builds pull requests targeting `main` and publishes successful builds from `main` to GitHub Pages. Angular’s fragment-based routing supports opening and refreshing detail links on static hosting.
