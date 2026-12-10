import type { IconType } from "react-icons";
import {
  FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaFigma,
} from "react-icons/fa";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPostgresql, SiPrisma, SiPython, SiSupabase,
} from "react-icons/si";

export type Skill = {
  name: string;
  description: string;
  icon: IconType;
  color: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "What I use in projects",
    description: "The tools I reach for when a project needs building.",
    skills: [
      { name: "HTML5", description: "Semantic structure", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", description: "Responsive styling", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", description: "Modern ES6+", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Tailwind CSS", description: "Utility-first styling", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Python", description: "Pandas and scikit-learn", icon: SiPython, color: "#3776AB" },
      { name: "Git", description: "Version control", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", description: "Code hosting", icon: FaGithub, color: "#FFFFFF" },
      { name: "Figma", description: "Interface design", icon: FaFigma, color: "#A259FF" },
    ],
  },
  {
    title: "What I'm learning by building with it",
    description: "Technologies I'm building with right now, project by project.",
    skills: [
      { name: "React", description: "Component-based UI", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", description: "React framework", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "TypeScript", description: "Typed JavaScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Node.js", description: "JavaScript runtime", icon: SiNodedotjs, color: "#68A063" },
      { name: "Express.js", description: "Web APIs and routing", icon: SiExpress, color: "#D7DCE5" },
      { name: "PostgreSQL", description: "Relational database", icon: SiPostgresql, color: "#336791" },
      { name: "Prisma", description: "Database ORM", icon: SiPrisma, color: "#8B9CFF" },
      { name: "Supabase", description: "Backend and database", icon: SiSupabase, color: "#3FCF8E" },
    ],
  },
];
