/**
 * Full-colour brand logo and official site for each technology named in a
 * project's stack. Logo files live in public/tech and come from the Devicon
 * set (brand colours as published). Next.js and Prisma are near-black brands,
 * so they use the official white version of their own mark to stay readable on
 * the dark cards.
 */
export type TechEntry = { logo: string; site: string };

export const TECH: Record<string, TechEntry> = {
  html: { logo: "/tech/html5.svg", site: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  html5: { logo: "/tech/html5.svg", site: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  css: { logo: "/tech/css3.svg", site: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  css3: { logo: "/tech/css3.svg", site: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  javascript: { logo: "/tech/javascript.svg", site: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  typescript: { logo: "/tech/typescript.svg", site: "https://www.typescriptlang.org/" },
  react: { logo: "/tech/react.svg", site: "https://react.dev/" },
  "next.js": { logo: "/tech/nextjs.svg", site: "https://nextjs.org/" },
  nextjs: { logo: "/tech/nextjs.svg", site: "https://nextjs.org/" },
  "tailwind css": { logo: "/tech/tailwindcss.svg", site: "https://tailwindcss.com/" },
  tailwindcss: { logo: "/tech/tailwindcss.svg", site: "https://tailwindcss.com/" },
  prisma: { logo: "/tech/prisma.svg", site: "https://www.prisma.io/" },
  postgresql: { logo: "/tech/postgresql.svg", site: "https://www.postgresql.org/" },
  postgres: { logo: "/tech/postgresql.svg", site: "https://www.postgresql.org/" },
  python: { logo: "/tech/python.svg", site: "https://www.python.org/" },
  "node.js": { logo: "/tech/nodejs.svg", site: "https://nodejs.org/" },
  nodejs: { logo: "/tech/nodejs.svg", site: "https://nodejs.org/" },
  "express.js": { logo: "/tech/express.svg", site: "https://expressjs.com/" },
  express: { logo: "/tech/express.svg", site: "https://expressjs.com/" },
  supabase: { logo: "/tech/supabase.svg", site: "https://supabase.com/" },
  git: { logo: "/tech/git.svg", site: "https://git-scm.com/" },
  figma: { logo: "/tech/figma.svg", site: "https://www.figma.com/" },
};

/** Backwards-compatible logo lookup for places that only need the image. */
export const TECH_LOGOS: Record<string, string> = Object.fromEntries(
  Object.entries(TECH).map(([key, entry]) => [key, entry.logo]),
);
