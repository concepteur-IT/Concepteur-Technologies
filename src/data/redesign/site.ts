// Shared copy and links for the redesigned header, menu and footer.

export const CONTACT = {
  email: "info@concepteurit.com",
  phoneHref: "tel:+919832996894",
  phoneLabel: "+91 98329 96894",
  officeShort: "Chakdaha, Nadia, West Bengal, India",
  address:
    "Kajipara, Sukh Sagar Road, Chakdaha, Nadia, West Bengal 741222, India",
  learningAcademyMail:
    "mailto:info@concepteurit.com?subject=Learning%20Academy%20case%20study",
} as const;

export type NavLink = { label: string; href: string };

export const CAPABILITY_LINKS: NavLink[] = [
  { label: "AI and automation", href: "/capabilities/ai-intelligent-automation" },
  { label: "Web platforms", href: "/capabilities/next-gen-web-platforms" },
  { label: "Mobile apps", href: "/capabilities/cross-platform-mobile-apps" },
  { label: "Backend systems", href: "/capabilities/api-first-backend-architecture" },
  { label: "Cloud and DevOps", href: "/capabilities/cloud-infrastructure" },
  { label: "E-commerce", href: "/capabilities/api-driven-ecommerce-systems" },
  { label: "UI and UX design", href: "/capabilities/product-ui-ux-design" },
];

export type MenuKey = "cap" | "sol" | "case" | "edge" | "about";

export type MenuItem = {
  key: MenuKey;
  label: string;
  href: string;
  subs: NavLink[];
  preview: { id: string; tone: string; alt: string; caption: string };
};

export const MENU: MenuItem[] = [
  {
    key: "cap",
    label: "Capabilities",
    href: "/#capabilities",
    subs: CAPABILITY_LINKS,
    preview: {
      id: "menu-capabilities",
      tone: "#cfe0ff",
      alt: "Abstract modular system",
      caption: "Eight capabilities, one engineering team.",
    },
  },
  {
    key: "sol",
    label: "Solutions",
    href: "/#capabilities",
    subs: [
      { label: "AI adoption", href: "/#ai" },
      { label: "Technology stack", href: "/#stack" },
      { label: "How we deliver", href: "/#process" },
      { label: "All capabilities", href: "/#capabilities" },
    ],
    preview: {
      id: "menu-solutions",
      tone: "#e7ddff",
      alt: "Leader and engineer reviewing a workflow",
      caption: "Solutions shaped around how your business runs.",
    },
  },
  {
    key: "case",
    label: "Case studies",
    href: "/case-studies",
    subs: [
      { label: "Learning Academy platform", href: CONTACT.learningAcademyMail },
      { label: "Keysale Pro", href: "/case-studies/keysale-pro" },
      { label: "AI travel on MCP", href: "/case-studies/ai-mcp-travel-architecture" },
      { label: "Fast video upload", href: "/case-studies/video-upload-optimization" },
    ],
    preview: {
      id: "menu-case-studies",
      tone: "#c9f7fb",
      alt: "App screens",
      caption: "Platforms in production, built and supported by us.",
    },
  },
  {
    key: "edge",
    label: "Our edge",
    href: "/our-edge",
    subs: [
      { label: "How we work", href: "/our-edge#foundation" },
      { label: "What clients say", href: "/#clients" },
      { label: "Engineering standards", href: "/our-edge#standards" },
      { label: "FAQ", href: "/#faq" },
    ],
    preview: {
      id: "menu-our-edge",
      tone: "#f2ffb0",
      alt: "Engineering huddle",
      caption: "Engineering-led, from the first call.",
    },
  },
  {
    key: "about",
    label: "Who we are",
    href: "/who-we-are",
    subs: [
      { label: "Our team", href: "/who-we-are#team" },
      { label: "Leadership", href: "/who-we-are#leadership" },
      { label: "Culture", href: "/who-we-are#culture" },
      { label: "Contact", href: "/#contact" },
    ],
    preview: {
      id: "menu-about",
      tone: "#ffd2d7",
      alt: "Concepteur office",
      caption: "Founded 2019. A team of 12+ and growing.",
    },
  },
];

/** Footer uses the original capability names for three of the services. */
const FOOTER_NAMES: Record<string, string> = {
  "Web platforms": "Web Engineering",
  "Mobile apps": "Mobile Ecosystems",
  "E-commerce": "E-Commerce Layouts",
};

export const FOOTER = {
  headline: { before: "Ready to engineer ", accent: "the future?" },
  blurb:
    "We build architectural-grade digital solutions — from scalable web platforms to enterprise AI systems engineered for performance and precision.",
  columns: [
    {
      title: "Capabilities",
      links: CAPABILITY_LINKS.map((l) => ({ ...l, label: FOOTER_NAMES[l.label] ?? l.label })),
    },
    {
      title: "Explore",
      links: [
        { label: "AI adoption", href: "/#ai" },
        { label: "Technology stack", href: "/#stack" },
        { label: "How we deliver", href: "/#process" },
        { label: "Case studies", href: "/case-studies" },
        { label: "What clients say", href: "/#clients" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Who we are", href: "/who-we-are" },
        { label: "About us", href: "/about-us" },
        { label: "Our edge", href: "/our-edge" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
        { label: CONTACT.phoneLabel, href: CONTACT.phoneHref },
        { label: "Send an inquiry", href: "/#contact" },
      ],
    },
  ] as { title: string; links: NavLink[] }[],
  copyright: "© 2026 Concepteur Technologies. All rights reserved.",
  legal: [
    { label: "Privacy policy", href: "/privacy-policy" },
    { label: "Terms of service", href: "/terms-of-service" },
  ] as NavLink[],
};
