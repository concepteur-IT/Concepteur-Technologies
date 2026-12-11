export type ServiceData = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  videoUrl?: string;
  vimeoId?: string;
  fullDescription: string;
  benefits: string[];
  features: string[];
  stats: { label: string; value: string }[];
  projects: {
    title: string;
    client: string;
    description: string;
    image: string;
    link?: string;
  }[];
};

export const servicesData: ServiceData[] = [
  {
    id: "ai",
    slug: "ai-intelligent-automation",
    title: "AI & Intelligent Automation",
    shortDescription:
      "Harness the power of machine learning, generative AI, and intelligent automation frameworks to unlock unprecedented operational efficiency and measurable performance advantages across your organization.",
    image: "/services/ai-automation.png",
    videoUrl:
      "https://res.cloudinary.com/ojgswn0o/video/upload/v1785525231/Initial_Scene_-_2026-07-31_202608010041_dvl7jx.mp4",
    fullDescription:
      "In the era of rapid technological advancement, AI is not just an upgrade; it's a fundamental shift in how businesses operate. Our Artificial Intelligence and Intelligent Automation services are designed to integrate seamlessly into your existing workflows, transforming massive unstructured datasets into actionable intelligence and automating complex, repetitive tasks with precision.",
    benefits: [
      "Reduce operational costs through intelligent automation.",
      "Enhance decision-making with AI-driven insights.",
      "Improve customer experience using responsive AI agents.",
      "Accelerate workflows with automated task execution.",
      "Scalable AI systems adaptable to business growth.",
    ],

    features: [
      "LLM Integration (OpenAI, Gemini, OpenRouter, Ollama)",
      "Custom AI Agent Development",
      "Retrieval-Augmented Generation (RAG) Systems",
      "Conversational AI & Smart Assistants",
      "AI Workflow Automation & API Integrations",
    ],
    stats: [
      { label: "AI Models Used", value: "12+" },
      { label: "Avg. Efficiency Gain", value: "97%" },
      { label: "Processes Automated", value: "5+" },
    ],
    projects: [
      {
        title: "AI – Redefining Travel Infrastructure with MCP",
        client: "Nomadquest INC",
        description:
          "A complete architectural transformation from legacy REST-based services to a modular, AI-native MCP-powered travel platform. Integrates unified Azure API Management and secure, isolated Stripe payment workflows for intelligent, automated trip planning.",
        image: "/case-studies/ai.png",
        link: "/case-studies/ai-mcp-travel-architecture",
      },
    ],
  },
  {
    id: "web",
    slug: "next-gen-web-platforms",
    title: "Next-Gen Web Platforms",
    shortDescription:
      "Performance-optimized, highly scalable web architectures engineered to deliver rapid load times, flawless functionality, and deep user engagement.",
    image: "/services/website-development.png",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-code-running-on-a-computer-screen-41544-large.mp4",
    fullDescription:
      "Your digital storefront is often the first interaction a client has with your brand. We engineer Next-Generation Web Platforms that are blazing fast, accessible, and architected on modern technology stacks. From complex single-page applications to highly scalable corporate portals, we build systems that perform flawlessly under heavy traffic while maintaining a pristine user experience.",
    benefits: [
      "Fast-loading pages optimized for better conversions.",
      "Modern, scalable architecture using React and Next.js.",
      "SEO-friendly structure with Core Web Vitals optimization.",
      "Improved user engagement through smooth interactions.",
      "Flexible frontend systems ready for future expansion.",
    ],

    features: [
      "Custom React & Next.js Development",
      "Server-Side Rendering (SSR) & Static Site Generation (SSG)",
      "Headless CMS Integration",
      "Progressive Web App (PWA) Development",
      "API-First Frontend Integration",
    ],
    stats: [
      { label: "Web Platforms Built", value: "18+" },
      { label: "Uptime Guaranteed", value: "100%" },
      { label: "Avg. Load Time", value: "< 3s" },
    ],
    projects: [
      {
        title: "Thinkerslane",
        client: "Thinkerslane inc.",
        description:
          "Reimagining digital education through structured coaching. A scalable, high-performance platform empowering educators to deliver personalized learning paths and track student progress in real-time.",
        image: "/case-studies/ss.png",
        link: "/case-studies/thinkerslane",
      },
      {
        title: "Architecting a Scalable Backend & Frontend for an Enterprise Supply Chain Academy LMS",
        client: "Enterprise Supply Chain Academy",
        description:
          "Delivered a mission-critical learning management system with a scalable Node.js backend and high-performance Next.js frontend, enabling dynamic course creation, resilient multi-channel notifications, and high-concurrency exam processing.",
        image: "/case-studies/scoa-bro.png",
        link: "/case-studies/flipkart-academy-scoa",
      },
    ],
  },
  {
    id: "mobile",
    slug: "cross-platform-mobile-apps",
    title: "Mobile App Development",
    shortDescription:
      "API-driven mobile applications built with React Native and Flutter, engineered for performance, scalability, and real-time synchronization.",
    image: "/services/mobile-app.png",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-with-a-green-screen-41548-large.mp4",
    fullDescription:
      "We develop cross-platform mobile applications designed around structured backend APIs and scalable system architecture. Our apps prioritize performance, clean UI implementation, and real-time data synchronization. From commerce platforms and inventory systems to AI-powered applications, we build mobile experiences that are stable, maintainable, and production-ready.",
    benefits: [
      "Unified codebase for faster iOS and Android deployment.",
      "Real-time synchronization with backend and AI systems.",
      "Secure authentication and payment workflows.",
      "Optimized performance across devices.",
      "Scalable architecture for future feature growth.",
    ],

    features: [
      "React Native & Flutter Development",
      "REST API & WebSocket Integration",
      "Authentication & Role-Based Access",
      "Push Notifications & Real-Time Updates",
      "Payment Gateway Integration",
    ],
    stats: [
      { label: "Mobile Apps Built", value: "7+" },
      { label: "API Integrations", value: "210+" },
      { label: "Crash-Free Stability", value: "98%+" },
    ],
    projects: [
      {
        title: "Keysale Pro Mobile App",
        client: "RetailBox Sweden AB",
        description:
          "A complete offline-first mobile application for field sales and retail execution teams, enabling complex store visits and order creation seamlessly with or without internet connectivity.",
        image: "/case-studies/ks.png",
        link: "/case-studies/keysale-pro",
      },
      {
        title: "Suprokash",
        client: "Suprokash Bookstore",
        description:
          "A comprehensive retail bookstore billing ecosystem integrating real-time inventory management, secure digital payment processing, and advanced reporting analytics.",
        image: "/case-studies/sda.png",
        link: "/case-studies/suprokash",
      },
    ],
  },
  {
    id: "backend",
    slug: "api-first-backend-architecture",
    title: "API-First Backend Engineering",
    shortDescription:
      "Designing scalable, secure, and high-performance API-driven systems powering web, mobile, and AI applications.",
    image: "/services/backend-eng.png",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-cyber-security-network-lines-wireframe-loop-42790-large.mp4",
    fullDescription:
      "All our projects are built on an API-first architecture. We design structured, secure, and scalable backend systems that act as the core engine behind web platforms, mobile applications, and AI products. From authentication systems and payment integrations to complex business logic and third-party service integrations, our APIs are built for performance, maintainability, and long-term scalability.",
    benefits: [
      "Decoupled architecture for frontend and mobile scalability.",
      "Secure APIs with structured authentication and validation.",
      "Seamless integration with payments and third-party tools.",
      "High-performance systems optimized for production traffic.",
      "Modular backend design for long-term maintainability.",
    ],

    features: [
      "RESTful API Architecture Design",
      "JWT & Role-Based Authentication Systems",
      "Payment & Subscription API Integrations",
      "Database Modeling & Query Optimization",
      "Webhook & Third-Party Integrations",
    ],
    stats: [
      { label: "APIs Designed & Deployed", value: "150+" },
      { label: "Production Systems", value: "30+" },
      { label: "System Uptime", value: "99.6%" },
    ],
    projects: [
      {
        title: "Architecting a Scalable Backend & Frontend for an Enterprise Supply Chain Academy LMS",
        client: "Enterprise Supply Chain Academy",
        description:
          "Engineered a RESTful API on a layered Controller→Service→Repository→Model architecture using Node.js, Express 5, PostgreSQL 16+, Redis, and BullMQ to power a high-concurrency enterprise LMS.",
        image: "/case-studies/scoa-bro.png",
        link: "/case-studies/flipkart-academy-scoa",
      },
      {
        title: "Fast Video Upload System",
        client: "Social Media Platform",
        description:
          "High-performance video processing pipeline using AWS Presigned URLs and asynchronous FFmpeg compression, eliminating backend bottlenecks for 2GB+ file uploads.",
        image: "/case-studies/vus.png",
        link: "/case-studies/video-upload-optimization",
      },
    ],
  },
  {
    id: "cloud",
    slug: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    shortDescription:
      "Cloud-native deployment strategies, comprehensive DevOps automation, and resilient infrastructure management.",
    image: "/services/cloud-eng.png",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-digital-network-connections-loop-42784-large.mp4",
    fullDescription:
      "Modernizing IT infrastructure requires strategically migrating and managing assets in the cloud. We provide comprehensive Cloud and Infrastructure services encompassing strategic migration planning, DevOps automation, and robust container orchestration. By utilizing infrastructure-as-code, we ensure that your deployment environments remain consistent, recoverable, and infinitely scalable.",
    benefits: [
      "Faster deployments with CI/CD automation.",
      "Scalable and performance-optimized infrastructure.",
      "Cost-efficient cloud resource management.",
      "High availability with reliable failover systems.",
    ],
    features: [
      "AWS, Google Cloud, and Azure Architecture",
      "Docker Containerization & Kubernetes Orchestration",
      "Infrastructure as Code (Terraform, CloudFormation)",
      "Continuous Integration & Continuous Deployment (CI/CD)",
    ],
    stats: [
      { label: "Migrations Completed", value: "6+" },
      { label: "Infrastructure Cost Savings", value: "37%" },
      { label: "Deploy Time Reduction", value: "92%" },
    ],
    projects: [
      {
        title: "Fast Video Upload System",
        client: "Social Media Platform",
        description:
          "Transitioned from server-side processing to AWS S3 Presigned URLs and asynchronous FFmpeg compression, achieving direct-to-cloud uploads with 90% reduction in server load for 2GB+ files.",
        image: "/case-studies/vus.png",
        link: "/case-studies/video-upload-optimization",
      },
    ],
  },
  {
    id: "ecommerce",
    slug: "api-driven-ecommerce-systems",
    title: "API-Driven E-Commerce Systems",
    shortDescription:
      "Scalable, custom-built commerce platforms powered by secure APIs, optimized checkout flows, and modular backend architecture.",
    image: "/services/e-commerce.png",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-online-shopping-on-a-mobile-phone-41551-large.mp4",
    fullDescription:
      "We build fully customized e-commerce systems designed around API-first architecture. From product management and dynamic pricing to secure payment processing and order workflows, our platforms are engineered for performance and long-term scalability. Instead of relying on rigid templates, we develop flexible backend systems that integrate seamlessly with frontend frameworks, mobile apps, and third-party services.",
    benefits: [
      "Secure and optimized checkout systems.",
      "Scalable architecture for traffic growth.",
      "Full control over pricing and inventory logic.",
      "Seamless integration with third-party services.",
      "Improved performance and faster response times.",
    ],

    features: [
      "Custom E-Commerce API Development",
      "Stripe & Payment Gateway Integration",
      "Product, Cart & Order Management",
      "Role-Based Admin & Vendor Panels",
      "Inventory & Stock Synchronization",
    ],
    stats: [
      { label: "Commerce Platforms Built", value: "8+" },
      { label: "Payment Systems Integrated", value: "3+" },
      { label: "Orders Processed via APIs", value: "100+" },
    ],
    projects: [
      {
        title: "Suprokash",
        client: "Suprokash Bookstore",
        description:
          "A comprehensive retail bookstore billing ecosystem with real-time inventory management, secure digital payment processing, and advanced reporting analytics to reduce manual errors and boost operational efficiency.",
        image: "/case-studies/sda.png",
        link: "/case-studies/suprokash",
      },
    ],
  },
  {
    id: "uiux",
    slug: "product-ui-ux-design",
    title: "Product UI / UX Design",
    shortDescription:
      "Clean, conversion-focused interfaces designed for real-world applications and seamless backend integration.",
    image: "/services/ux-ui.png",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-graphic-designer-working-with-a-tablet-41543-large.mp4",
    fullDescription:
      "We design practical, high-performance user interfaces that align closely with backend architecture and business workflows. Our approach focuses on clarity, usability, and scalability — ensuring dashboards, commerce systems, and AI-powered applications remain intuitive and efficient. Instead of overcomplicating design, we prioritize structured layouts, consistent components, and smooth user journeys.",
    benefits: [
      "Intuitive user flows aligned with backend logic.",
      "Reduced friction in checkout and onboarding.",
      "Consistent design systems for scalable growth.",
      "Optimized interfaces for better engagement.",
    ],

    features: [
      "Responsive Web & Dashboard UI Design",
      "Admin Panel & Data Visualization Interfaces",
      "E-Commerce UX Optimization",
      "AI Product Interface Design",
    ],
    stats: [
      { label: "Interfaces Designed", value: "6+" },
      { label: "Dashboards Built", value: "11+" },
      { label: "Production Deployments", value: "15+" },
    ],
    projects: [
      {
        title: "Thinkerslane",
        client: "Thinkerslane inc.",
        description:
          "Reimagining digital education through a clean, structured coaching interface. Personalized learning paths, real-time student progress tracking, and seamless multimedia integration.",
        image: "/case-studies/ss.png",
        link: "/case-studies/thinkerslane",
      },
      {
        title: "Architecting a Scalable Backend & Frontend for an Enterprise Supply Chain Academy LMS",
        client: "Enterprise Supply Chain Academy",
        description:
          "High-performance Next.js frontend with an interactive learner dashboard, drag-and-drop assessment builder, and admin portal managing thousands of records via TanStack React Table.",
        image: "/case-studies/scoa-bro.png",
        link: "/case-studies/flipkart-academy-scoa",
      },
    ],
  },
];
