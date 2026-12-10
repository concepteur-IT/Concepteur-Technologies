// Copy for the redesigned home page. Every string the page shows lives here,
// so a wording change never needs a component edit.

export const HERO = {
  titleBefore: "Systems that ",
  titleAccent: "think,",
  titleAfter: " built to scale for real-world complexity.",
  lede: "We design and engineer scalable systems — from intelligent automation to robust backend and cloud infrastructure — built for real-world performance, not just prototypes.",
  primaryCta: "Start a project",
  secondaryCta: "See our work",
  /** typewriter lines: [highlighted word, ending]. The line always starts with "We build ". */
  typed: [
    ["AI agents", " that automate real operations."],
    ["cloud infrastructure", " that scales with your business."],
    ["mobile apps", " your customers actually use."],
    ["web platforms", " built for speed and trust."],
  ] as [string, string][],
};

export const HERO_TILES = {
  ai: {
    href: "/capabilities/ai-intelligent-automation",
    tag: "AI and automation",
    title: "Agents and automation that run real business workflows.",
    imageAlt: "Engineers reviewing a system architecture",
  },
  stat: {
    tag: "Delivered since 2019",
    big: "47+",
    text: "projects shipped across web, mobile, AI and enterprise platforms.",
  },
  platform: {
    href: "/capabilities/cloud-infrastructure",
    tag: "Platform engineering",
    title: "Platforms engineered to scale as you grow.",
    imageAlt: "Platform engineering: code editor, pipeline and servers",
  },
};

export const CLIENTS = {
  label: "Trusted by teams including",
  names: ["Learning Academy", "Keysale", "Thinkerslane", "Suprokash"],
};

export const CAPABILITIES = {
  title: ["Engineering capabilities built with ", "precision", " and intelligence."],
  lede: "We deploy multi-disciplinary teams to architect, design, and engineer systems that scale. From AI automation to cloud infrastructure, here is what we do best.",
  cards: [
    { n: 1, id: "cap-ai", tone: "#9fc0ff", alt: "AI network", href: "/capabilities/ai-intelligent-automation", title: "AI and automation", text: "We design AI-powered systems that automate workflows, extract insights, and enhance decision-making." },
    { n: 2, id: "cap-web", tone: "#f6ffc2", alt: "Responsive web platform", href: "/capabilities/next-gen-web-platforms", title: "Web platforms", text: "High-performance applications built for speed, accessibility, and beautifully crafted digital experiences." },
    { n: 3, id: "cap-mobile", tone: "#efe9ff", alt: "Mobile apps", href: "/capabilities/cross-platform-mobile-apps", title: "Mobile apps", text: "Cross-platform mobile applications for iOS and Android that are intuitive and highly performant." },
    { n: 4, id: "cap-backend", tone: "#bdf3f8", alt: "Data layers", href: "/capabilities/api-first-backend-architecture", title: "Backend systems", text: "Robust APIs, scalable databases, and data pipelines to architect systems that power products at scale." },
    { n: 5, id: "cap-cloud", tone: "#dce6ff", alt: "Cloud infrastructure", href: "/capabilities/cloud-infrastructure", title: "Cloud and DevOps", text: "Cloud-native deployments and DevOps pipelines for resilient, secure, and cost-optimised infrastructure." },
    { n: 6, id: "cap-ecommerce", tone: "#ffc4ca", alt: "Checkout on phone", href: "/capabilities/api-driven-ecommerce-systems", title: "E-commerce", text: "Conversion-focused digital storefronts with seamless checkout flows and deep third-party integrations." },
    { n: 7, id: "cap-uiux", tone: "#e9e6df", alt: "Designer's desk", href: "/capabilities/product-ui-ux-design", title: "UI and UX design", text: "Thoughtful interface design balancing aesthetics with usability to create meaningful user experiences." },
    { n: 8, id: "cap-optimization", tone: "#c5d1ee", alt: "Monitoring dashboard", href: "/contact", title: "Optimization", text: "Ongoing performance monitoring, iterative improvements, and technical support to stay ahead." },
  ],
};

export const NUMBERS = {
  title: ["Engineering that stands for ", "clarity", " and purpose."],
  items: [
    { value: "47", plus: true, label: "Projects completed", text: "Across web, mobile, AI and enterprise platforms globally." },
    { value: "24", plus: true, label: "End-to-end projects", text: "Trusted by startups and established businesses." },
    { value: "12", plus: true, label: "Team members", text: "Engineers, designers and product thinkers." },
  ],
};

export const WORK = {
  title: ["Systems in production for clients who ", "depend", " on them."],
  lede: "Education, retail, travel and media: a few of the platforms we designed, built and now support.",
  lead: {
    href: "mailto:info@concepteurit.com?subject=Learning%20Academy%20case%20study",
    id: "work-learning",
    tone: "#0c62fb",
    alt: "Learning platform",
    label: "Education · Learning Academy",
    titleBefore: "A complete learning platform, backend and frontend, in ",
    titleAccent: "five months.",
    text: "Onboarding and enrollments, high-concurrency exam processing and multi-channel notifications on a scalable, secure backend.",
    more: "Client details are confidential. Mail us to know more",
  },
  items: [
    { href: "/case-studies/keysale-pro", id: "work-retail", tone: "#d9ceff", alt: "Retail field app", label: "Retail · Keysale", title: "Keysale Pro", text: "An offline-first app for retail field workflows, beside a CRM we have supported for over two years.", more: "Read the story" },
    { href: "/case-studies/ai-mcp-travel-architecture", id: "work-travel", tone: "#aef0f7", alt: "AI travel planning", label: "Travel · AI platform", title: "Travel infrastructure on MCP", text: "A conventional API stack re-architected on Model Context Protocol, with AI-triggered payments.", more: "Read the story" },
    { href: "/case-studies/video-upload-optimization", id: "work-media", tone: "#ffc4ca", alt: "Video upload", label: "Media · Social platform", title: "Fast video upload system", text: "An optimized upload pipeline built to handle large video files reliably.", more: "Read the story" },
  ],
};

export const AI = {
  title: ["AI must be implemented ", "responsibly", " and strategically."],
  lede: "Our AI Adoption solutions help organizations:",
  list: [
    "Identify high-impact automation opportunities",
    "Integrate AI into existing workflows",
    "Deploy intelligent agents and recommendation systems",
    "Implement OCR and data intelligence pipelines",
    "Build AI-driven decision support systems",
  ],
  closingBefore: "AI is integrated where it creates ",
  closingAccent: "measurable value",
  closingAfter: " — not where it creates noise.",
};

export const PROCESS = {
  title: ["One team from first call to ", "ongoing", " support."],
  lede: "Seven stages with the same engineers throughout. Launch is the start of the relationship.",
  steps: [
    { title: "DISCOVER", text: "We understand your business, goals, and challenges." },
    { title: "ANALYZE", text: "We study requirements and analyze the best approach." },
    { title: "PLAN & DESIGN", text: "We plan the solution architecture and create intuitive designs." },
    { title: "DEVELOP", text: "Our experts build clean, secure, and scalable solutions." },
    { title: "TEST & QA", text: "We ensure quality, performance, and security through rigorous testing." },
    { title: "DEPLOY", text: "We deploy the solution seamlessly to your environment." },
    { title: "SUPPORT & GROW", text: "We provide ongoing support and help your business grow." },
  ],
};

export const PEOPLE = {
  title: ["Built by a team that ", "stays", " with you."],
  text: "Concepteur is a technology company defined by a minimal yet human-centered philosophy. Guided by disciplined engineering, our team approaches every project with rigour, precision, and creativity. We believe technology should not chase trends but instead embody clarity, restraint, and long-lasting value.",
  cta: "Meet the team",
};

export const STACK = {
  title: ["Expertise that ", "powers", " scale."],
  lede: "Our engineering teams master a diverse and continuously evolving stack. Tell us about your specific technical requirements.",
  columns: [
    { title: "Agentic AI and engineering", text: "Engineering autonomous agents, predictive workflows, and deeply integrated LLM architectures natively built for scale.", items: ["Agentic AI", "Agentic RAG", "Vector DBs", "Python", "TensorFlow", "PyTorch"] },
    { title: "Data and core infrastructure", text: "Building scalable, resilient, and high-performance backend pipelines capable of massive parallel data processing.", items: ["PostgreSQL", "Node.js", "Java", "Spring Boot", "MongoDB"] },
    { title: "Frontend interfaces", text: "Crafting fluid, high-conversion web UX and cross-platform native apps that respond instantaneously.", items: ["Next.js", "React", "Vue.js", "Flutter"] },
    { title: "Platforms and CMS", text: "Deploying robust, headless, and fully customizable enterprise data hubs to centralize your operations.", items: ["Drupal", "WordPress", "GraphQL", "Redis"] },
  ],
};

export const VOICES = {
  lead: {
    quoteBefore: "It's been over two years now working together, and we've had a great experience throughout. The CRM system has been ",
    quoteAccent: "reliable",
    quoteAfter: " and fits well into our daily workflow. Whenever we need updates or support, the team is there and responds quickly. We're not going anywhere — looking forward to continuing this partnership.",
    initials: "PG",
    name: "Par Gustaffson",
    company: "Keysale",
  },
  side: [
    { quote: "Concepteur made the entire process very smooth for us. They understood our requirements clearly and delivered exactly what we were looking for. Everything works properly, and managing our daily operations has become much easier now. They were responsive, professional, and easy to work with throughout the project. I appreciate their support and dedication.", initials: "AD", name: "Ashim Das", company: "Thinkerslane" },
    { quote: "From the beginning, the collaboration has been straightforward and dependable. Communication is clear, deadlines are respected, and support is always available when we need it.", initials: "S", name: "Suprokash", company: "Suprokash Publication" },
  ],
};

export const FAQ = {
  title: ["What clients usually ask ", "before", " we start."],
  cta: "Ask a question",
  items: [
    { q: "How do you typically work with clients?", a: "We don’t follow rigid engagement models. Some projects require full system ownership, while others need focused engineering support. We adapt based on what moves the project forward, starting with a discovery phase and evolving as requirements become clearer." },
    { q: "How do you handle reliability as systems grow?", a: "We design systems with scale in mind from the start. Architecture decisions, infrastructure, and data flow are structured to handle increasing load without constant rework, so growth doesn’t introduce instability or technical debt." },
    { q: "What happens after the system is live?", a: "Launch is only the starting point. We continue to monitor performance, address bottlenecks, and refine the system based on real usage, ensuring it evolves alongside your business needs." },
    { q: "What problems do you actually solve?", a: "We work on systems that need to perform under real conditions — automation workflows, backend platforms, and infrastructure that supports day-to-day business operations, not just prototypes." },
    { q: "How do you approach AI in your systems?", a: "We treat AI as a functional component, not a feature to showcase. It’s applied where it improves decisions, reduces manual work, or increases efficiency — always tied to measurable outcomes." },
  ],
};

export const CONTACT_SECTION = {
  title: ["Let's build something ", "meaningful", " and scalable."],
  lede: "Share your idea, goals, or technical scope.",
};

export const SOURCES = [
  "Google / Search Engine",
  "Social Media",
  "Friend or Colleague",
  "Advertisement",
  "Other",
];

export const INTERESTS = [
  "Web Dev",
  "Mobile App",
  "AI / Auto",
  "UI/UX",
  "Cloud",
  "E-Commerce",
  "Other",
];
