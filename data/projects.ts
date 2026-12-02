export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  href: string;
  /** Put a screenshot at public/projects/<slug>.<webp|png|jpg|jpeg|avif>. Override only when needed. */
  image?: string;
  accent: "space" | "learning" | "mind" | "creative";
  label: string;
  previewTitle: string;
  previewSubtitle: string;
  previewCards: string[];
  /** Optional case-study details. Only publish details that accurately describe your work. */
  role?: string;
  stack?: string[];
  challenge?: string;
  solution?: string;
  github?: string;
};

/**
 * Add a project by adding one object here, then place its screenshot at
 * public/projects/<slug>.<webp|png|jpg|jpeg|avif>. The card automatically fits the image without cropping.
 * Optional case-study fields can be filled in whenever you are ready.
 */
export const projects: PortfolioProject[] = [
  {
    slug: "astroquest",
    title: "AstroQuest · SPACE TWIN",
    category: "NASA Space Apps · Space Research",
    description: "A space-exploration concept built with the Sohag team. It helps people explore Earth environments such as the Atacama Desert and Haughton Crater as analogues for preparing lunar and Martian research missions.",
    href: "https://astrooquest.vercel.app/",
    accent: "space",
    label: "Featured · NASA team project",
    previewTitle: "Earth is our first step to space.",
    previewSubtitle: "EARTH ANALOG EXPLORER",
    previewCards: ["Atacama Desert", "Haughton Crater", "Volcanic Terrain"],
    role: "Web design lead for the Sohag team, working on the site structure, layout, and integration of the team’s content and visual assets.",
    stack: ["HTML", "CSS", "JavaScript"],
    challenge: "Presenting Earth-analogue environments in a clear, engaging way that connects exploration on Earth with preparation for future lunar and Martian research.",
    solution: "Created an interactive exploration experience around locations such as the Atacama Desert and Haughton Crater, making the research concept easier to navigate and understand.",
  },
  {
    slug: "ai-learning-guide",
    title: "AI Learning Guide",
    category: "EdTech · Interactive Learning",
    description: "An interactive learning guide with a skills self-assessment, coding lessons in HTML, CSS, JavaScript and Python, level-based project ideas, progress tracking, and useful learning resources.",
    href: "https://ai-learning-guidee.vercel.app/",
    accent: "learning",
    label: "Interactive learning",
    previewTitle: "Learn by building.",
    previewSubtitle: "AI-POWERED LEARNING GUIDE",
    previewCards: ["Assess your skills", "Explore lessons", "Track progress"],
    challenge: "Help learners identify a starting point and keep learning resources, project practice, and progress in one guided flow.",
    solution: "The guide combines a skills self-assessment, coding lessons across HTML, CSS, JavaScript, and Python, level-based project ideas, progress tracking, and learning resources.",
  },
  {
    slug: "clone-ur-self",
    title: "Clone Ur Self",
    category: "AI Concept · Personalization",
    description: "A bilingual Arabic-and-English concept for creating a digital version of yourself, using personality type, goals, decision-making preferences, and current challenges to shape personalized guidance.",
    href: "https://clone-ur-self.vercel.app/",
    accent: "mind",
    label: "Bilingual experience",
    previewTitle: "Meet your digital twin.",
    previewSubtitle: "CLONE YOURSELF · نسختك الذكية",
    previewCards: ["Personality profile", "Personal goals", "Decision style"],
    challenge: "Explore how personal goals and decision preferences might shape more relevant digital guidance.",
    solution: "The bilingual concept uses personality type, goals, decision-making preferences, and current challenges as inputs for personalized guidance.",
  },
  {
    slug: "lodgy-shenoda",
    title: "Lodgy Shenoda",
    category: "Creative Portfolio · Graphic Design",
    description: "A portfolio for a graphic designer and medical student, featuring an editorial-style introduction, a curated gallery of visual identity and campaign work, creative services, and contact details.",
    href: "https://lodgy-shenoda.vercel.app/",
    accent: "creative",
    label: "Portfolio website",
    previewTitle: "Visual stories, thoughtfully made.",
    previewSubtitle: "GRAPHIC DESIGN · MED × ART",
    previewCards: ["Visual identity", "Social campaign", "Medical awareness"],
    challenge: "Present a creative portfolio that brings visual identity work and campaign projects together with a personal introduction.",
    solution: "An editorial-style introduction leads into a curated gallery, creative services, and contact details.",
  },
];
