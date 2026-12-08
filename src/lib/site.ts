export type NavigationItem = {
  label: string;
  href: string;
};

export type ProjectCategorySlug = "residential" | "commercial" | "retail";

export const projectStatusOptions = [
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
] as const;

export type ProjectStatus = (typeof projectStatusOptions)[number]["value"];

export const projectConfigurationOptions = [
  "2 BHK",
  "3 BHK",
  "4 BHK",
  "5 BHK",
] as const;

export type ProjectConfiguration =
  (typeof projectConfigurationOptions)[number];

export const allProjectsNavigationItem = {
  label: "All Projects",
  href: "/projects",
} as const;

export const aboutNavigationItem = {
  label: "About & Legacy",
  href: "/about",
} as const;

export const aboutNavigationSections = [
  {
    id: "section-runwal-group",
    label: "The Group",
    href: "/about#section-runwal-group",
  },
  {
    id: "section-board-of-directors",
    label: "Board of Directors",
    href: "/about#section-board-of-directors",
  },
  {
    id: "section-leadership-team",
    label: "Leadership Team",
    href: "/about#section-leadership-team",
  },
  {
    id: "section-our-segment",
    label: "Philosophy",
    href: "/about#section-our-segment",
  },
  {
    id: "section-awards",
    label: "Awards",
    href: "/about#section-awards",
  },
] as const;

export const primaryNavigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  aboutNavigationItem,
  { label: "Projects", href: allProjectsNavigationItem.href },
  { label: "NRI Corner", href: "/nri-corner" },
  { label: "Contact / Enquiry", href: "/contact" },
];

export type ProjectCategory = {
  index: string;
  slug: ProjectCategorySlug;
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

export type ProjectListingItem = {
  id: string;
  name: string;
  category: ProjectCategorySlug;
  imageSrc: string;
  imageAlt: string;
  imageNote?: string;
  imageFit?: "cover" | "contain";
  location?: string;
  configurations?: ProjectConfiguration[];
  status: ProjectStatus;
};

export const projectListings: ProjectListingItem[] = [
  {
    id: "runwal-woods",
    name: "Runwal Woods",
    category: "residential",
    imageSrc: "/images/runwal/runwal-woods.webp",
    imageAlt: "Official project image for Runwal Woods.",
    location: "Chembur",
    status: "ongoing",
  },
  {
    id: "runwal-meadows",
    name: "Runwal Meadows",
    category: "residential",
    imageSrc: "/images/runwal/runwal-meadows.webp",
    imageAlt: "Official project image for Runwal Meadows.",
    location: "Kanjurmarg East",
    status: "ongoing",
  },
  {
    id: "runwal-chestnut",
    name: "Runwal Chestnut",
    category: "residential",
    imageSrc: "/images/runwal/runwal-chestnut.webp",
    imageAlt: "Official project image for Runwal Chestnut.",
    location: "Mulund West",
    status: "completed",
  },
  {
    id: "runwal-euphoria",
    name: "Runwal Euphoria",
    category: "residential",
    imageSrc: "/images/runwal/runwal-euphoria.webp",
    imageAlt: "Official project image for Runwal Euphoria.",
    location: "Pune",
    status: "completed",
  },
  {
    id: "runwal-forests",
    name: "Runwal Forests",
    category: "residential",
    imageSrc: "/images/runwal/runwal-forests.webp",
    imageAlt: "Official project image for Runwal Forests.",
    status: "completed",
  },
  {
    id: "runwal-garden-city-phases-1-2",
    name: "Runwal Garden City (Phase 1 & 2)",
    category: "residential",
    imageSrc: "/images/runwal/runwal-garden-city-phases-1-2.webp",
    imageAlt: "Official project image for Runwal Garden City (Phase 1 & 2).",
    location: "Dombivli",
    status: "completed",
  },
  {
    id: "runwal-greens",
    name: "Runwal Greens",
    category: "residential",
    imageSrc: "/images/runwal/runwal-greens.webp",
    imageAlt: "Official project image for Runwal Greens.",
    location: "Mulund West",
    status: "completed",
  },
  {
    id: "runwal-bliss",
    name: "Runwal Bliss",
    category: "residential",
    imageSrc: "/images/runwal/runwal-bliss.webp",
    imageAlt: "Official project image for Runwal Bliss.",
    location: "Kanjurmarg East",
    status: "completed",
  },
  {
    id: "ivory",
    name: "Ivory",
    category: "residential",
    imageSrc: "/images/runwal/ivory.webp",
    imageAlt: "Official project image for Ivory.",
    location: "Dombivli",
    status: "ongoing",
  },
  {
    id: "altitude",
    name: "Altitude",
    category: "residential",
    imageSrc: "/images/runwal/altitude.webp",
    imageAlt: "Official project image for Altitude.",
    configurations: ["3 BHK", "4 BHK", "5 BHK"],
    status: "ongoing",
  },
  {
    id: "7-mahalaxmi",
    name: "7 Mahalaxmi",
    category: "residential",
    imageSrc: "/images/runwal/7-mahalaxmi-interior-1.webp",
    imageAlt: "Official interior photograph from the 7 Mahalaxmi project gallery.",
    imageNote: "Official interior photograph",
    location: "Mahalaxmi, Mumbai",
    configurations: ["2 BHK", "3 BHK", "4 BHK"],
    status: "ongoing",
  },
  {
    id: "runwal-garden-city",
    name: "Runwal Garden City",
    category: "residential",
    imageSrc: "/images/runwal/runwal-garden-city.webp",
    imageAlt: "Official project image for Runwal Garden City.",
    status: "ongoing",
  },
  {
    id: "runwal-avenue",
    name: "Runwal Avenue",
    category: "residential",
    imageSrc: "/images/runwal/runwal-avenue.webp",
    imageAlt: "Official project image for Runwal Avenue.",
    status: "ongoing",
  },
  {
    id: "runwal-pinnacle",
    name: "Runwal Pinnacle",
    category: "residential",
    imageSrc: "/images/runwal/runwal-pinnacle.webp",
    imageAlt: "Official project image for Runwal Pinnacle.",
    status: "ongoing",
  },
  {
    id: "runwal-parkside",
    name: "Runwal Parkside",
    category: "residential",
    imageSrc: "/images/runwal/runwal-parkside.webp",
    imageAlt: "Official project image for Runwal Parkside.",
    location: "Kanjurmarg East",
    status: "ongoing",
  },
  {
    id: "runwal-bkc",
    name: "Runwal BKC",
    category: "commercial",
    imageSrc: "/images/runwal/runwal-bkc.webp",
    imageAlt: "Official project image for Runwal BKC.",
    location: "BKC",
    status: "ongoing",
  },
  {
    id: "runwal-commerz",
    name: "Runwal Commerz",
    category: "commercial",
    imageSrc: "/images/runwal/runwal-commerz.webp",
    imageAlt: "Official project image for Runwal Commerz.",
    location: "Kanjurmarg East",
    status: "ongoing",
  },
  {
    id: "runwal-edge-1",
    name: "Runwal Edge 1",
    category: "commercial",
    imageSrc: "/images/runwal/runwal-edge-1.webp",
    imageAlt: "Official project image for Runwal Edge 1.",
    location: "Dombivli",
    status: "ongoing",
  },
  {
    id: "runwal-edge-2",
    name: "Runwal Edge 2",
    category: "commercial",
    imageSrc: "/images/runwal/runwal-edge-2.webp",
    imageAlt: "Official project image for Runwal Edge 2.",
    status: "ongoing",
  },
  {
    id: "fifth-avenue",
    name: "Fifth Avenue",
    category: "retail",
    imageSrc: "/images/runwal/fifth-avenue.webp",
    imageAlt: "Official project image for Fifth Avenue.",
    location: "Kanjurmarg East",
    status: "ongoing",
  },
  {
    id: "r-mall",
    name: "R Mall",
    category: "retail",
    imageSrc: "/images/runwal/r-mall.webp",
    imageAlt: "Official project image for R Mall.",
    location: "Dombivli",
    status: "ongoing",
  },
  {
    id: "r-galleria-1",
    name: "R Galleria 1",
    category: "retail",
    imageSrc: "/images/runwal/r-galleria-1.webp",
    imageAlt: "Official project image for R Galleria 1 in Dombivli.",
    location: "Dombivli",
    status: "completed",
  },
  {
    id: "r-galleria-2",
    name: "R Galleria 2",
    category: "retail",
    imageSrc: "/images/runwal/r-galleria-2.webp",
    imageAlt:
      "Official artist's impression for R Galleria 2 at Runwal Edge 2; not a photograph.",
    imageNote: "Artist's impression · not a photograph",
    imageFit: "contain",
    location: "Dombivli",
    status: "ongoing",
  },
  {
    id: "r-galleria-mulund",
    name: "R Galleria",
    category: "retail",
    imageSrc: "/images/runwal/r-galleria-mulund.webp",
    imageAlt: "Official project image for R Galleria in Mulund.",
    location: "Mulund",
    status: "completed",
  },
];

export function projectCategoryHref(category: ProjectCategorySlug) {
  return `/projects?category=${category}`;
}

export function isNavigationItemActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export const enquiryHref = "/contact";

export const conceptDisclaimer =
  "Concept redesign by Swagnik Shit for Garage Collective assessment. Not the official website.";
