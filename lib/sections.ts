export type SectionLink = {
  /** The watermark number her sections already carry, or null for the hero. */
  num: string | null;
  label: string;
  href: string;
};

/** One list shared by the side rail and the menu, so the numbers never drift. */
export const sectionLinks: SectionLink[] = [
  { num: null, label: "Home", href: "#home" },
  { num: "01", label: "About", href: "#about" },
  { num: "02", label: "Skills", href: "#skills" },
  { num: "03", label: "Projects", href: "#projects" },
  { num: "04", label: "Services", href: "#services" },
  { num: "05", label: "Certificates", href: "#certificates" },
  { num: "06", label: "Contact", href: "#contact" },
];
