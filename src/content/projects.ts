export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: number;
  summary: string;
  problem: string;
  role: string;
  result: string;
  stack: string[];
  links: { live?: string; repo?: string };
  cover?: string; // e.g. "/projects/saas.png" (optional, a default visual is shown otherwise)
};

export const projects: Project[] = [
  
{
  slug: "sira-transport-booking-platform",
  title: "Sira – Transport Booking Platform",
  kind: "Web application",
  year: 2026,
  summary:
    "A digital transport booking platform that helps travelers search routes, compare transport companies, reserve seats, and manage their tickets online in Burkina Faso.",
  problem:
    "Travelers often have to contact transport companies or visit bus stations physically to check schedules, find available seats, and book tickets. This process can be time-consuming and inconvenient.",
  role:
    "Designed and developed the platform architecture, built the frontend and backend, implemented route search, seat selection, booking workflows, payment integration foundations, and digital ticket generation.",
  result:
    "Built a centralized booking experience with route discovery, transport company information, reservation management, and digital tickets with QR codes.",
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Drizzle ORM",
    "PostgreSQL",
    "Neon",
    "Vitest"
  ],
  links: {
    repo: "https://github.com/EUSTACHEH90/sira_app",
    live: "https://siraapp.vercel.app/",
  },
},

  {
    slug: "invoicing-api",
    title: "Automated Invoicing API",
    kind: "API and automation",
    year: 2024,
    summary: "An API that creates, sends and follows up on invoices with no manual work.",
    problem: "The accounting team spent several days each month creating invoices and chasing late payments by hand.",
    role: "Designed the API, built the job queues, wrote automated tests and the documentation.",
    result: "Saved fifteen hours a month and reduced late payments by 30%.",
    stack: ["Node.js", "Express", "Redis", "Docker"],
    links: { repo: "https://github.com/your-username/project" },
  },
  {
    slug: "component-library",
    title: "Component Library",
    kind: "Open source",
    year: 2023,
    summary: "A set of accessible, documented React components that are ready to use.",
    problem: "Every project on the team was reinventing its own buttons, forms and modals, with inconsistent accessibility.",
    role: "Created the project, designed the component API, and wrote the tests and Storybook docs.",
    result: "Adopted by four teams and earned 150 stars on GitHub.",
    stack: ["React", "TypeScript", "Storybook"],
    links: { repo: "https://github.com/your-username/project" },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);