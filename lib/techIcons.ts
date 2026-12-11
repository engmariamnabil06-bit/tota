import type { IconType } from "react-icons";
import { FaHtml5, FaCss3Alt, FaGitAlt, FaFigma } from "react-icons/fa";
import {
  SiJavascript, SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPostgresql, SiPrisma, SiPython, SiSupabase,
} from "react-icons/si";

/** Brand logo and colour for each technology named in a project's stack. */
export const TECH_ICONS: Record<string, { icon: IconType; color: string }> = {
  html: { icon: FaHtml5, color: "#E34F26" },
  html5: { icon: FaHtml5, color: "#E34F26" },
  css: { icon: FaCss3Alt, color: "#1572B6" },
  css3: { icon: FaCss3Alt, color: "#1572B6" },
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  react: { icon: SiReact, color: "#61DAFB" },
  "next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  "tailwind css": { icon: SiTailwindcss, color: "#38BDF8" },
  python: { icon: SiPython, color: "#3776AB" },
  "node.js": { icon: SiNodedotjs, color: "#68A063" },
  "express.js": { icon: SiExpress, color: "#D7DCE5" },
  postgresql: { icon: SiPostgresql, color: "#336791" },
  prisma: { icon: SiPrisma, color: "#8B9CFF" },
  supabase: { icon: SiSupabase, color: "#3FCF8E" },
  git: { icon: FaGitAlt, color: "#F05032" },
  figma: { icon: FaFigma, color: "#A259FF" },
};
