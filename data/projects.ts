export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  summary: string;
  href?: string;
  /** Put a screenshot at public/projects/<slug>.<webp|png|jpg|jpeg|avif>. Override only when needed. */
  image?: string;
  /** Optional wordmark shown above the case-study title, where there is room to read it. */
  wordmark?: string;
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
  /** Short feature bullets for the project explorer. Only publish points your own copy supports. */
  features?: string[];
  /**
   * A project that is not finished yet. The card shows its mark, a teaser and a
   * Coming soon state, and nothing on it links to a case study.
   */
  comingSoon?: boolean;
  /** One line under a coming-soon card: what it is, without spelling it out. */
  teaser?: string;
  /** The second, shorter line under a coming-soon card. */
  teaserNote?: string;
};

/**
 * Add a project by adding one object here, then place its screenshot at
 * public/projects/<slug>.<webp|png|jpg|jpeg|avif>. The card automatically fits the image without cropping.
 * Optional case-study fields can be filled in whenever you are ready.
 */
export const projects: PortfolioProject[] = [
  {
    slug: "luxresto",
    title: "LuxResto",
    category: "Restaurant website · Front-end",
    description: "A restaurant website for a fine-dining concept in Sohag: a home page, a menu with search and filters, dish detail pages, a cart that hands the order to WhatsApp, and a table reservation form. Built with: HTML, CSS and JavaScript.",
    summary: "A restaurant site with a searchable menu, cart and reservation flow.",
    href: "https://luxresto.vercel.app/",
    github: "https://github.com/engmariamnabil06-bit/resturant",
    accent: "creative",
    label: "Front-end build",
    previewTitle: "Savor the pinnacle of culinary excellence.",
    previewSubtitle: "FINE DINING · SOHAG",
    previewCards: ["Browse the menu", "Order on WhatsApp", "Book a table"],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome", "Google Fonts"],
    role: "Built the site end to end: the layout, the menu with its filters and search, the cart and its WhatsApp handoff, the dish pages and the reservation form.",
    challenge: "A restaurant site is used on a phone with one hand: find a dish quickly, see what it costs, and get to an order or a booking without making an account.",
    solution: "Pages that share one data file, so dishes, prices and opening hours live in a single place, a cart that carries the order straight into WhatsApp, and a reservation form that checks the date, the time slot and the phone number before it confirms.",
    features: [
      "Menu with category filters, price sorting and search across dish names, categories and ingredients.",
      "Every dish has its own page with its image, price, ingredients and related dishes.",
      "A cart drawer with quantities, a running total and a WhatsApp order handoff.",
      "Reservation form with opening hours turned into bookable time slots, date limits and phone validation.",
    ],
  },
  {
    slug: "souqna",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Lucide", "Framer Motion", "Zod", "jose", "bcryptjs"],
    title: "Souqna · سوقنا",
    category: "Marketplace · Full-stack",
    description: "A multi-vendor Arabic marketplace with a storefront, a seller dashboard, a courier side and an admin view of orders and payouts. Shoppers browse by category or search, add to a cart and check out with cash on delivery, and every seller manages their own products and orders. Built with: Next.js, React, Tailwind CSS, Prisma and PostgreSQL.",
    summary: "A full-stack Arabic marketplace with a storefront, seller and courier flows.",
    href: "https://souqna-matgark.vercel.app/",
    github: "https://github.com/engmariamnabil06-bit/souqna",
    wordmark: "/projects/souqna-wordmark.svg",
    accent: "space",
    label: "Featured · Full-stack build",
    previewTitle: "Everything you want, in one souq.",
    previewSubtitle: "ARABIC MARKETPLACE · سوقنا",
    previewCards: ["Browse the catalog", "Seller dashboard", "Cash on delivery"],
    challenge: "An Arabic marketplace has to be built right to left from the start, and an order has to stay inside one store and one country because shipping and settlement differ per market. It also has to stay readable for a seller who is not technical.",
    solution: "One Next.js app with server routes for products, orders and payouts, a Prisma schema shared by the storefront and the dashboards, and an Arabic RTL interface written in Arabic first rather than translated afterwards.",
    role: "Built it end to end: the RTL interface, the API routes, the database schema, the seller and courier dashboards, and the order and payout ledger.",
    features: [
      "Storefront with category filters, search, a cart and checkout, priced in the selected market's own currency.",
      "Seller dashboard to publish products, adjust stock, and move orders through preparation and delivery.",
      "Cash on delivery and manual bank transfer, with a ledger that tracks the platform commission and what each seller and courier is owed.",
      "22 Arab markets in the picker, with products and prices filtered to the market the visitor chooses.",
    ],
  },
  {
    slug: "astroquest",
    title: "AstroQuest · SPACE TWIN",
    category: "NASA Space Apps · Space Research",
    description: "A space-exploration concept built with the Sohag team at NASA Space Apps. It lets people explore Earth environments such as the Atacama Desert and Haughton Crater as stand-ins for lunar and Martian research sites. My part: Web design lead for the Sohag team, working on the site structure, layout, and integration of the team's content and visual assets. Built with: HTML, CSS, JavaScript.",
    summary: "A NASA Space Apps site for Earth's space-analog research sites.",
    href: "https://astroquest-beryl.vercel.app/",
    github: "https://github.com/engmariamnabil06-bit/AstroQuest",
    accent: "space",
    label: "Featured · NASA team project",
    previewTitle: "Earth is our first step to space.",
    previewSubtitle: "EARTH ANALOG EXPLORER",
    previewCards: ["Atacama Desert", "Haughton Crater", "Volcanic Terrain"],
    role: "Web design lead for the Sohag team, working on the site structure, layout, and integration of the team’s content and visual assets.",
    stack: ["HTML", "CSS", "JavaScript", "Leaflet", "Lucide", "Google Fonts"],
    challenge: "Presenting Earth-analogue environments in a clear, engaging way that connects exploration on Earth with preparation for future lunar and Martian research.",
    solution: "Created an interactive exploration experience around locations such as the Atacama Desert and Haughton Crater, making the research concept easier to navigate and understand.",
    features: [
      "Explores Earth environments used as stand-ins for lunar and Martian research sites: the Atacama Desert, Haughton Crater, and volcanic terrain.",
      "Connects exploration on Earth with preparation for future Moon and Mars missions.",
      "Brings the Sohag team's NASA Space Apps entry together in one place: site structure, layout, and the team's content and visual assets.",
    ],
  },
  {
    slug: "ai-learning-guide",
    title: "AI Learning Guide",
    category: "EdTech · Interactive Learning",
    description: "A learning guide that opens with a skills self-assessment, then gives lessons in HTML, CSS, JavaScript and Python, level-based project ideas, progress tracking and a list of resources. Built with: HTML, CSS, JavaScript.",
    summary: "Self-assessment, lessons and progress tracking in one guide.",
    href: "https://ai-learning-guide-six.vercel.app/",
    github: "https://github.com/engmariamnabil06-bit/AI-Learning-Guide",
    accent: "learning",
    label: "Interactive learning",
    previewTitle: "Learn by building.",
    previewSubtitle: "AI-POWERED LEARNING GUIDE",
    previewCards: ["Assess your skills", "Explore lessons", "Track progress"],
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome"],
    challenge: "Help learners identify a starting point and keep learning resources, project practice, and progress in one guided flow.",
    solution: "The guide combines a skills self-assessment, coding lessons across HTML, CSS, JavaScript, and Python, level-based project ideas, progress tracking, and learning resources.",
    role: "Built the guide and its flow: the self-assessment, the lesson pages, and the progress tracking.",
    features: [
      "Opens with a skills self-assessment, so you start at the level you are actually at.",
      "Lessons in HTML, CSS, JavaScript and Python, with project ideas for each level.",
      "Progress tracking and a resources list in the same place, so nothing gets lost between tabs.",
    ],
  },
  {
    slug: "clone-ur-self",
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome", "Chatbase"],
    title: "Clone Ur Self",
    category: "AI Concept · Personalization",
    description: "A bilingual Arabic and English site that builds a digital version of you from your personality type, goals, decision style and current challenges, then suggests where to start.",
    summary: "A bilingual site that builds a digital version of you.",
    href: "https://clone-ur-self.vercel.app/",
    github: "https://github.com/engmariamnabil06-bit/clone-ur-self",
    accent: "mind",
    label: "Bilingual experience",
    previewTitle: "Meet your digital twin.",
    previewSubtitle: "CLONE YOURSELF · نسختك الذكية",
    previewCards: ["Personality profile", "Personal goals", "Decision style"],
    challenge: "Explore how personal goals and decision preferences might shape more relevant digital guidance.",
    solution: "The bilingual concept uses personality type, goals, decision-making preferences, and current challenges as inputs for personalized guidance.",
    role: "Built the bilingual concept and the flow around it: the inputs it asks for, the profile it builds, and the suggestions it returns.",
    features: [
      "Builds a digital version of you from four things: your personality type, your goals, how you make decisions, and what you are dealing with right now.",
      "Works in Arabic and English, start to finish.",
      "Ends with somewhere to start instead of a report you have to interpret.",
    ],
  },
  {
    slug: "lodgy-shenoda",
    stack: ["HTML", "CSS", "JavaScript", "Font Awesome", "Google Fonts"],
    title: "Lodgy Shenoda",
    category: "Creative Portfolio · Graphic Design",
    description: "A portfolio for a graphic designer and medical student: an editorial introduction, a gallery of identity and campaign work, services, and contact details.",
    summary: "An editorial portfolio for a graphic designer.",
    href: "https://lodgy-shenoda.vercel.app/",
    github: "https://github.com/engmariamnabil06-bit/lodgy",
    accent: "creative",
    label: "Portfolio website",
    previewTitle: "Visual stories, thoughtfully made.",
    previewSubtitle: "GRAPHIC DESIGN · MED × ART",
    previewCards: ["Visual identity", "Social campaign", "Medical awareness"],
    challenge: "Present a creative portfolio that brings visual identity work and campaign projects together with a personal introduction.",
    solution: "An editorial-style introduction leads into a curated gallery, creative services, and contact details.",
    role: "Built the site: the editorial layout, the gallery, and the services and contact sections.",
    features: [
      "Opens with an editorial introduction instead of a standard bio block.",
      "A gallery that puts identity work and campaign projects in one place.",
      "Services and contact details on the same site, so a client can go from looking to getting in touch.",
    ],
  },
  {
    slug: "recalldose",
    title: "RecallDose",
    category: "In the workshop",
    accent: "mind",
    label: "In the workshop",
    comingSoon: true,
    teaser: "Revision that comes back right before you forget it.",
    teaserNote: "For students whose syllabus is bigger than their week.",
    description: "A study platform for medical students, still being built.",
    summary: "A study platform for medical students, still being built.",
    previewTitle: "Not published yet.",
    previewSubtitle: "COMING SOON",
    previewCards: [],
  },
  {
    slug: "edukova",
    title: "Edukova",
    category: "In the workshop",
    accent: "learning",
    label: "In the workshop",
    comingSoon: true,
    teaser: "A teacher's own corner of the web, built in minutes.",
    teaserNote: "For everyone who teaches and has no time to build one.",
    description: "A platform that builds a teacher's own teaching site, still being built.",
    summary: "A platform that builds a teacher's own teaching site, still being built.",
    previewTitle: "Not published yet.",
    previewSubtitle: "COMING SOON",
    previewCards: [],
  },
];
