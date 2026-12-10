// One-colour icons for the technology chips, drawn as CSS masks so they take the chip's text colour.
// Logos come from the Devicon CDN (the same source the current site uses); two icons are drawn inline.

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
const dev = (name: string, variant = "plain") =>
  `url(${CDN}${name}/${name}-${variant}.svg)`;

const SPARK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z'/%3E%3C/svg%3E\")";
const DB =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2C7 2 3 3.6 3 5.7v12.6C3 20.4 7 22 12 22s9-1.6 9-3.7V5.7C21 3.6 17 2 12 2zm0 2c4.2 0 7 1.2 7 1.7S16.2 7.4 12 7.4 5 6.2 5 5.7 7.8 4 12 4zm0 16c-4.2 0-7-1.2-7-1.7v-2.3c1.7 1 4.3 1.5 7 1.5s5.3-.5 7-1.5v2.3c0 .5-2.8 1.7-7 1.7zm0-5c-4.2 0-7-1.2-7-1.7v-2.6c1.7 1 4.3 1.5 7 1.5s5.3-.5 7-1.5v2.6c0 .5-2.8 1.7-7 1.7z'/%3E%3C/svg%3E\")";

export const STACK_ICONS: Record<string, string> = {
  "Agentic AI": SPARK,
  "Agentic RAG": SPARK,
  "Vector DBs": DB,
  Python: dev("python"),
  TensorFlow: dev("tensorflow", "original"),
  PyTorch: dev("pytorch", "original"),
  PostgreSQL: dev("postgresql"),
  "Node.js": dev("nodejs"),
  Java: dev("java"),
  "Spring Boot": dev("spring", "original"),
  MongoDB: dev("mongodb"),
  "Next.js": dev("nextjs"),
  React: dev("react", "original"),
  "Vue.js": dev("vuejs"),
  Flutter: dev("flutter"),
  Drupal: dev("drupal"),
  WordPress: dev("wordpress"),
  GraphQL: dev("graphql"),
  Redis: dev("redis"),
};
