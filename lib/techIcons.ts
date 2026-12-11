/**
 * Full-colour brand logo for each technology named in a project's stack.
 * Files live in public/tech and come from the Devicon set (brand colours as
 * published). Next.js and Prisma are near-black brands, so they use the
 * white version of their own mark to stay readable on the dark cards.
 */
export const TECH_LOGOS: Record<string, string> = {
  html: "/tech/html5.svg",
  html5: "/tech/html5.svg",
  css: "/tech/css3.svg",
  css3: "/tech/css3.svg",
  javascript: "/tech/javascript.svg",
  typescript: "/tech/typescript.svg",
  react: "/tech/react.svg",
  "next.js": "/tech/nextjs.svg",
  nextjs: "/tech/nextjs.svg",
  "tailwind css": "/tech/tailwindcss.svg",
  tailwindcss: "/tech/tailwindcss.svg",
  prisma: "/tech/prisma.svg",
  postgresql: "/tech/postgresql.svg",
  postgres: "/tech/postgresql.svg",
  python: "/tech/python.svg",
  "node.js": "/tech/nodejs.svg",
  nodejs: "/tech/nodejs.svg",
  "express.js": "/tech/express.svg",
  express: "/tech/express.svg",
  supabase: "/tech/supabase.svg",
  git: "/tech/git.svg",
  figma: "/tech/figma.svg",
};
