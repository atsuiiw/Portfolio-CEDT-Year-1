# Portfolio (CEDT Year 1)

Personal portfolio site of Tanapan Macmyaraxa, Chulalongkorn University. A single page with contact links and the projects I have worked on.

Built with React, TypeScript, Tailwind CSS and Vite.

## Featured projects

| Project | Description | Stack |
| --- | --- | --- |
| [Cwenda](https://github.com/atsuiiw/cwenda-2.0) | Self-hosted calendar web app, with optional MyCourseVille assignment import | TypeScript, React, Express, PostgreSQL |
| [Kit2Code Frontend](https://github.com/Kit2Code/website) | Frontend for a competitive programming grader, built in a 2-person team | JavaScript, React, Tailwind CSS |
| [Xpensive](https://github.com/atsuiiw/Xpensive) | Income and expense tracker with filtering, sorting and tags | JavaScript, React, Express, PostgreSQL |

## Run locally

Requires [Node.js](https://nodejs.org) and npm.

```sh
git clone https://github.com/atsuiiw/Portfolio-CEDT-Year-1.git
cd Portfolio-CEDT-Year-1
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Adding a project

1. Put screenshots in `src/assets/images/` and import them in `src/components/Projects.tsx`.
2. Add an entry to the `projectDetails` array in the same file. Its fields are defined in `src/components/interface/project.interface.ts`; use `null` for `preview` or any `tech_stack` group except `language` that doesn't apply.
