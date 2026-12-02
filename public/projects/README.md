# Project screenshots

Place each screenshot here using the project's slug as the filename:

- `astroquest.webp`
- `ai-learning-guide.webp`
- `clone-ur-self.webp`
- `lodgy-shenoda.webp`

The project cards automatically detect a matching filename and fit the complete image within the preview area without cropping. You can use PNG, JPG, JPEG, WebP, or AVIF; no per-image CSS or path edit is needed when the filename matches the project slug.

To add a new project:
1. Add one object to `data/projects.ts` with a unique `slug` and the required display fields.
2. Save its screenshot as `public/projects/<slug>.webp` (or set a custom `image` path in that object's data).
3. The project card and its `/projects/<slug>` case-study page are generated from that data automatically.
