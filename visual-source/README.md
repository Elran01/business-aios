# Source of the dashboard and visual pages

For you or a developer, never for owners. The design is React with shadcn/ui and Recharts. `src/main.tsx` holds the blocks and the dashboard, `src/index.css` the themes.

To change it: `npm install`, edit, `npx vite build`, then `node pack.mjs`. That puts the new design into `kit/` and `example/`. Zip `kit/` again afterwards.
