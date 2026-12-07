export type NavigationItem = {
  label: string;
  href: string;
};

export const primaryNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/#portfolio" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export type ProjectCategory = {
  index: string;
  slug: string;
  title: string;
  description: string;
  examples: string[];
};

export const projectCategories: ProjectCategory[] = [
  {
    index: "01",
    slug: "residential",
    title: "Residential",
    description:
      "Homes composed around light, privacy and the rituals of everyday life.",
    examples: ["Altitude", "7 Mahalaxmi", "Runwal Garden City"],
  },
  {
    index: "02",
    slug: "commercial",
    title: "Commercial",
    description:
      "Workplaces conceived with clarity, presence and a long view.",
    examples: ["Runwal BKC", "Runwal Commerz", "Runwal Edge 1 & 2"],
  },
  {
    index: "03",
    slug: "retail",
    title: "Retail",
    description:
      "Destinations shaped to bring people together and keep them curious.",
    examples: ["R Mall", "R Galleria", "Fifth Avenue"],
  },
];

export const enquiryHref = "/#contact";

export const conceptDisclaimer =
  "Concept redesign by Swagnik Shit for Garage Collective assessment. Not the official website.";
