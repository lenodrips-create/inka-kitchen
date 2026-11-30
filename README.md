# Inka Kitchen website

Static site for Inka Kitchen, a Peruvian and Latin restaurant at 811 Wayne Ave, Chambersburg, PA. It is hosted on GitHub Pages from the `main` branch root.

## Structure

```
index.html                  page markup
css/styles.css              all styles
js/main.js                  menu tabs, live open/closed status, hours, chicken list
js/reviews.js               review data shown in the Reviews section (edit this)
js/testimonial-marquee.js   dependency-free testimonial marquee
assets/img/                 logo + hero photo
components/ui/              original React/TSX marquee (not loaded by the site)
lib/utils.ts                shadcn `cn()` helper used by the TSX component
```

There is no build step. Open `index.html`, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

## Editing reviews

Edit `js/reviews.js`. Each entry looks like this:

```js
{ name: 'Maria G.', text: 'Exact review text', rating: 5, source: 'Google review' }
```

Use only real reviews, copied exactly as written (for example from the Google Business Profile).

## About the React component (`components/ui/testimonial-marquee.tsx`)

The component was written for a **shadcn + Tailwind CSS + TypeScript** project. This repo is plain HTML/CSS/JS so GitHub Pages can serve it with no build. The live page therefore uses a vanilla port, `js/testimonial-marquee.js`, which has the same animation, the same duplicate-track technique and the same `default` and `dual` variants. The TSX file is kept in `components/ui` so the component can be moved over unchanged if the site moves to React later.

**Why `components/ui`:** the shadcn CLI and `components.json` put generated primitives in `@/components/ui`. The component imports `@/lib/utils` (`cn`), and any code that uses it imports from `@/components/ui/...`. Keeping that path means shadcn components and this one sit together, and the import aliases resolve without edits.

### Moving to React + shadcn (optional)

```bash
npm create vite@latest inka-kitchen-react -- --template react-ts
```

```bash
cd inka-kitchen-react && npm install tailwindcss @tailwindcss/vite
```

Add `@import "tailwindcss";` to `src/index.css`, add the `tailwindcss()` plugin to `vite.config.ts`, and set the `@/*` → `./src/*` path alias in `tsconfig.json`, `tsconfig.app.json` and `vite.config.ts`. Then run:

```bash
npx shadcn@latest init
```

This creates `components.json`, `src/lib/utils.ts` and the theme tokens (`border`, `muted-foreground`, `background`, and so on) that the component uses. Copy `components/ui/testimonial-marquee.tsx` into `src/components/ui/` and use it like this:

```tsx
import { TestimonialMarquee } from "@/components/ui/testimonial-marquee";
<TestimonialMarquee items={reviews} variant="dual" speed={40} />
```

Before deploying a Vite build to GitHub Pages, set `base: "/inka-kitchen/"` in `vite.config.ts` and publish `dist/` with a Pages workflow.
