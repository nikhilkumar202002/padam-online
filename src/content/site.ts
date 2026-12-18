/**
 * Single source of truth for homepage copy and structured content.
 *
 * Anything marked `placeholder: true` (or living under PLACEHOLDER_*) is a
 * dummy value supplied for the prototype, as requested by the client. It must
 * be replaced with verified information before launch. Nothing here claims a
 * completed project, client, award or statistic.
 */

export const BRAND = {
  legalName: "PADAMONLINE UM PRIVATE LIMITED",
  name: "Padam Online",
  shortName: "Padam",
  tagline: ["Artistic.", "Aesthetic.", "Authentic."] as const,
  storyline: "From the roots of art to the world of creative possibilities.",
  positioning:
    "Art-led Spatial Design, Creative Art Installations & Artistic Experiences.",
  location: "Kerala, India",
  /** Canonical domain is not confirmed yet. Set NEXT_PUBLIC_SITE_URL when it is. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** DUMMY contact details — the client asked for placeholders for now. */
export const CONTACT = {
  placeholder: true,
  email: "hello@example.com",
  phone: "+91 00000 00000",
  phoneHref: "+910000000000",
  address: "Kerala, India",
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
  ],
} as const;

export type NavItem = { label: string; href: `#${string}`; chapter: string };

export const NAV: NavItem[] = [
  { label: "Home", href: "#top", chapter: "00" },
  { label: "About Padam", href: "#about", chapter: "02" },
  { label: "What We Do", href: "#practices", chapter: "04" },
  { label: "Our Portfolio", href: "#works", chapter: "03" },
  { label: "Our Creative Ventures", href: "#ventures", chapter: "07" },
  { label: "Contact", href: "#contact", chapter: "09" },
];

/** Chapters drive the desktop progress indicator. Order = page order. */
export const CHAPTERS = [
  { id: "top", label: "The First Stroke" },
  { id: "origins", label: "Our Origins" },
  { id: "about", label: "About Padam" },
  { id: "works", label: "Selected Works" },
  { id: "practices", label: "Creative Practices" },
  { id: "philosophy", label: "Philosophy" },
  { id: "community", label: "The People" },
  { id: "ventures", label: "Ecosystem" },
  { id: "beyond", label: "Global" },
  { id: "contact", label: "Let's Create" },
] as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  location?: string;
  image: string;
  alt: string;
  /** Conceptual artwork stands in for real project photography. */
  placeholder: true;
};

/**
 * PLACEHOLDER projects: one per portfolio category, using original conceptual
 * artwork. Titles are descriptive of the category, not of real commissions.
 */
export const PROJECTS: Project[] = [
  {
    slug: "public-art",
    title: "A Wall That Speaks",
    category: "Public Art Projects",
    image: "/art/portfolio/public-art.webp",
    alt: "Conceptual rendering of a large mural spanning an exterior wall, with a figure for scale",
    placeholder: true,
  },
  {
    slug: "institutional",
    title: "Corridors of Imagination",
    category: "Institutional Projects",
    image: "/art/portfolio/institutional.webp",
    alt: "Conceptual rendering of a long painted band running the length of a campus hall",
    placeholder: true,
  },
  {
    slug: "interiors",
    title: "Rooms That Hold a Story",
    category: "Artistic Interiors & Exteriors",
    image: "/art/portfolio/interiors.webp",
    alt: "Conceptual rendering of a warm interior with a gestural painting as its focal wall",
    placeholder: true,
  },
  {
    slug: "sculpture",
    title: "Balance, in Earth Tones",
    category: "Sculptures & Installations",
    image: "/art/portfolio/sculpture.webp",
    alt: "Conceptual rendering of stacked organic forms in terracotta, ochre and olive on a white plinth",
    placeholder: true,
  },
  {
    slug: "exhibitions",
    title: "A Salon of Gestures",
    category: "Exhibitions & Publications",
    image: "/art/portfolio/exhibitions.webp",
    alt: "Conceptual rendering of a gallery wall hung with framed works and a publication on a plinth",
    placeholder: true,
  },
];

export type Practice = { n: string; title: string; text: string; image: string; alt: string };

export const PRACTICES: Practice[] = [
  {
    n: "01",
    title: "Artistic Interior & Exterior Projects",
    text: "Art-led transformations that bring identity, character and creative expression into architectural spaces.",
    image: "/art/portfolio/interiors.webp",
    alt: "Interior space with a painted focal wall",
  },
  {
    n: "02",
    title: "Murals & Wall Art",
    text: "Large-scale murals and hand-crafted wall artworks that transform surfaces into meaningful visual narratives.",
    image: "/art/services/murals.webp",
    alt: "Broad bands of hand-painted pigment on a lime-washed wall",
  },
  {
    n: "03",
    title: "Institutional & Campus Art Projects",
    text: "Creative interventions for educational institutions, campuses and public environments that encourage engagement and inspiration.",
    image: "/art/portfolio/institutional.webp",
    alt: "A long painted band along a hall",
  },
  {
    n: "04",
    title: "Sculptures & Art Installations",
    text: "Three-dimensional artistic expressions that bring imagination into physical form.",
    image: "/art/portfolio/sculpture.webp",
    alt: "Stacked sculptural forms on a plinth",
  },
  {
    n: "05",
    title: "Customized Artworks",
    text: "Commissioned artworks developed around individual ideas, spaces and creative requirements.",
    image: "/art/services/custom.webp",
    alt: "Overlapping colour fields crossed by a single dark brushstroke",
  },
  {
    n: "06",
    title: "Artist Collaborations & Curation",
    text: "Collaborative creative projects that connect artistic perspectives, talent and meaningful opportunities.",
    image: "/art/community/palette.webp",
    alt: "Pigment daubs mixed on a wooden palette",
  },
  {
    n: "07",
    title: "Art Exhibitions & Publications",
    text: "Platforms for artistic expression through curated exhibitions, creative publications and shared cultural experiences.",
    image: "/art/portfolio/exhibitions.webp",
    alt: "A gallery wall of framed works",
  },
];

export const VALUES = [
  { word: "Artistic.", text: "Imagination expressed through meaningful creation.", tone: "#2a1d17" },
  { word: "Aesthetic.", text: "Beauty shaped through intention, balance and detail.", tone: "#24231b" },
  { word: "Authentic.", text: "Creative expression grounded in culture and individuality.", tone: "#1b1d17" },
] as const;

export const COMMUNITY_IMAGES = [
  { src: "/art/community/mural-execution.webp", alt: "Placeholder: mural execution on scaffolding", caption: "Mural execution", w: 1600, h: 1100 },
  { src: "/art/community/palette.webp", alt: "Placeholder: pigments mixed on a palette", caption: "Material preparation", w: 1200, h: 1500 },
  { src: "/art/community/materials.webp", alt: "Placeholder: bowls of natural pigment", caption: "Natural pigments", w: 1200, h: 1200 },
  { src: "/art/community/studio.webp", alt: "Placeholder: brushes gathered in a jar", caption: "In the studio", w: 1100, h: 1400 },
  { src: "/art/community/process.webp", alt: "Placeholder: wet brushwork in progress", caption: "Collaborative process", w: 1400, h: 1000 },
] as const;

/**
 * Venture URLs are NOT verified yet. `href: null` renders the CTA as a
 * non-link "coming soon" label rather than inventing a URL.
 */
export const VENTURES = [
  {
    key: "domain-dude",
    name: "Domain Dude",
    kicker: "Digital Creativity & Brand Experiences",
    text: "A creative digital agency bringing together design, technology and strategy to build meaningful digital experiences.",
    cta: "Explore Domain Dude",
    href: process.env.NEXT_PUBLIC_DOMAIN_DUDE_URL || null,
    image: "/art/ventures/domain-dude.webp",
    alt: "Dark interface grid crossed by a single luminous ochre line",
  },
  {
    key: "timber-crafts",
    name: "Timber Crafts",
    kicker: "Craftsmanship & Artistic Objects",
    text: "A creative venture dedicated to handcrafted wooden products, customized artistic objects and thoughtful craftsmanship.",
    cta: "Explore Timber Crafts",
    href: process.env.NEXT_PUBLIC_TIMBER_CRAFTS_URL || null,
    image: "/art/ventures/timber-crafts.webp",
    alt: "Close view of warm wood grain with a single carved channel",
  },
] as const;

export const ENQUIRY_TYPES = [
  "Artistic Project Enquiry",
  "Institutional & Campus Project",
  "Artist Collaboration",
  "Exhibition Enquiry",
  "Customized Artwork",
  "International Commission",
  "General Enquiry",
] as const;
