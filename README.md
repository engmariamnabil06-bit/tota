# Mariam Nabil — Full-Stack Developer Portfolio

A responsive Next.js portfolio that preserves the charcoal, purple, and fuchsia visual identity and animated character. It includes detailed project case studies, an interactive technology stack, services, a process section, client feedback (for genuine approved testimonials only), a certificate gallery, SEO metadata, and optional analytics.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Projects and case studies

Project cards and case-study pages are generated from one source: `data/projects.ts`. The project image and title are clickable, and each project has its own `/projects/<slug>` page.

To add a project:
1. Add an object with a unique `slug`, `title`, `category`, `description`, `href`, `accent`, and preview text to `data/projects.ts`.
2. Put its screenshot at `public/projects/<slug>.webp`, `.png`, `.jpg`, `.jpeg`, or `.avif` using the exact same slug. The full screenshot remains visible without manual resizing or per-image CSS edits.
3. Optionally add `role`, `stack`, `challenge`, `solution`, and `github` to fill out the case study. Only include accurate details and real links.

You can use a different image filename or format by setting the `image` property for that project. See `public/projects/README.md` for the naming convention.

## Experience

The portfolio highlights 2+ years of hands-on experience. Update the Hero text in `components/Hero/Hero.tsx` if this wording or duration changes. The detailed timeline is maintained in `data/experience.ts`.

## CV

The Hero has a Download CV button that uses `/CV.pdf`. Replace `public/CV.pdf` with your final PDF when ready; keep the same filename so the button continues to work.

## Technologies

The interactive stack is maintained in `data/skills.ts`. Add or remove items there as your practical toolkit changes. Categories are displayed as filters; unsupported percentage scores are not used.

## How I Work

The process cards are in `components/HowIWork/HowIWork.tsx`. Update the step titles or descriptions there when your workflow changes.

## Services

The Services section presents landing pages, business websites, portfolios, platforms and web apps, and targeted website improvements.

## Client feedback

Add only real, approved testimonials to `data/testimonials.ts`. Each entry can include the exact approved `quote`, the person's preferred public `name`, `role` or context, optional `company`, and optional `avatar` image path such as `/testimonials/client-name.webp`. The section starts without fabricated sample reviews.

## Certificates

1. Drop PNG, JPG, JPEG, WebP, or AVIF certificate images into `public/certificates/`.
2. The home page discovers the images automatically and uses each filename as its title.
3. Visitors can enlarge a certificate, browse with previous/next buttons or keyboard arrows, close with the × button, click the backdrop, or press Escape.

## Animated character companion

The character starts in the Hero artwork and then transitions into a compact companion that follows the visitor while scrolling. Its section caption updates below the character as each labelled section becomes active. The hand hotspots trigger the wave animation and the Hello bubble.

The locally bundled artwork in `public/images/` consists of transparent animated renders: the idle GIF provides subtle movement, the wave GIF plays when activated, and the static PNG is used when reduced motion is preferred. Pointer movement adds a restrained perspective tilt. This artwork is not a rotatable 360-degree GLB model; viewing the character from every angle would require a rigged 3D model file. The companion is responsive, and its controls do not block the rest of the page.

## SEO, social preview, and analytics

- Edit the site metadata in `app/layout.tsx`.
- The social sharing artwork is `public/og-image.png` (the editable vector source is `public/og-image.svg`).
- `app/robots.ts` and `app/sitemap.ts` are included. Set `NEXT_PUBLIC_SITE_URL` to the live website origin so canonical metadata and the sitemap can use the real domain.
- Optional Google Analytics 4 support is prepared. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` to your GA4 measurement ID. Analytics remains off when the variable is empty.

Copy `.env.example` to `.env.local` for local environment settings. Never add secret credentials to public `NEXT_PUBLIC_` variables.

## Custom cursor and responsive behaviour

The custom cursor is enabled only for fine-pointer devices and is disabled when reduced motion is requested. Touch devices keep their native interactions. Layouts and images adapt across desktop, tablet, and mobile widths.

## Contact form

The contact form submits through FormSubmit AJAX to the configured portfolio email address. On the first live submission, FormSubmit may send a one-time activation email to the portfolio owner; click its confirmation link to activate delivery.

## Deploy

Deploy the repository through Vercel or another platform that supports Next.js. Configure the environment variables above in the deployment settings.
