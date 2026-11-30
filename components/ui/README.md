# components/ui

`testimonial-marquee.tsx` is the original React + Tailwind + TypeScript component (shadcn style).
The live site is plain HTML/CSS/JS, so it does **not** import this file — the page uses the
vanilla port in `js/testimonial-marquee.js` + `css/styles.css` instead.

The file is kept here so it drops straight into a shadcn project later. shadcn's CLI and
`components.json` expect UI primitives at `@/components/ui`, and imports such as
`@/components/ui/testimonial-marquee` and `@/lib/utils` (the `cn` helper) assume that layout.
See the root README for setup steps.
