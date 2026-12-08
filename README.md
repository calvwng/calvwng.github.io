# calvwng.github.io

Personal portfolio and engineering profile for Calvin Wong, built with **Astro 7** and **Tailwind CSS v4**, and deployed automatically to GitHub Pages.

## Commands

| Command | Action |
| :--- | :--- |
| `npm install` | Install dependencies |
| `npm run dev` | Start local development server (`localhost:4321`) |
| `npm run check` | Run Astro and TypeScript type checks |
| `npm run build` | Build production static site into `./dist/` |
| `npm run preview` | Preview the production build locally |

## Updating Content

- **Profile, navigation, education, skills, AI tooling, about & contact:** Edit [`src/data/site.ts`](src/data/site.ts).
- **Experience entries:** Add or edit Markdown files in [`src/content/experience/`](src/content/experience/) (validated by [`src/content.config.ts`](src/content.config.ts)).
- **Featured projects:** Add or edit Markdown files in [`src/content/projects/`](src/content/projects/) (validated by [`src/content.config.ts`](src/content.config.ts)).

## Legacy Archive

- The original HTML5 UP *Prologue* static site is archived in [`legacy/`](legacy/) (excluded from Astro builds and type checking).
- A local `legacy-backup` Git branch points to the original commit (`789a1e8`) prior to the Astro migration.

## Deployment

Pushes to `master` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using `withastro/action@v6` and `actions/deploy-pages@v5`. To enable automatic deploys on GitHub, set **Settings → Pages → Source** to **GitHub Actions**.
