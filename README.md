# luisalcaras.github.io

Personal portfolio website with a clean editorial interface, built with [Astro](https://astro.build). It brings together profile information, education, work experience, interests, and social links.

**Live site:** [luisalcarasr.github.io](https://luisalcarasr.github.io)

## Stack

| Layer | Technology |
|---|---|
| Framework | [Astro](https://astro.build) 7 (static output) |
| Language | TypeScript |
| UI | [React](https://react.dev) islands + [HeroUI](https://www.heroui.com/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) 4 + scoped CSS variables |
| Typography | [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) |
| Runtime | Node.js 22 |
| Package manager | pnpm 12 |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output → dist/
pnpm preview    # serve dist/ locally
```

## Deployment

Every push to `main` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds the site with `pnpm build` and deploys the `dist/` directory to GitHub Pages automatically.

## License

[MIT](LICENSE)
