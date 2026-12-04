# Yash Sharma · portfolio

Source for [yashsharma-hsfd.github.io](https://yashsharma-hsfd.github.io). A static site
built with React Router 7 (prerendered), React 19, Tailwind CSS 4 and shadcn/ui.

```bash
npm install
npm run dev     # localhost:5173
npm run build   # static HTML in build/client
```

## Where things live

- `app/data/`: profile, projects and posts. Most edits happen here.
- `app/routes/`: one file per page. To add a project, add it to `projects.ts`, create
  its route file, and register it in `routes.ts`.
- `app/app.css`: design tokens for light and dark themes.
- `public/`: figures, PDFs and self-hosted fonts.
