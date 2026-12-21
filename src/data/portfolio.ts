/**
 * Single source of truth for the site.
 * Content is taken from khaled-mohamed-cv.pdf (December 2026).
 */

import portraitImage from "@/assets/photo.jpeg";
import bannerOne from "@/assets/banner_1.jpeg";
import bannerTwo from "@/assets/banner_2.jpeg";
import bannerThree from "@/assets/banner_3.jpeg";
import bannerFour from "@/assets/banner_4.jpeg";

export interface Role {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  points: string[];
  stack: string[];
  href?: string;
}

export interface Project {
  name: string;
  kind: "Mobile" | "Backend" | "Product";
  description: string;
  stack: string[];
  href: string;
  highlight?: boolean;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: "Khaled Mohamed",
  role: "Senior Software Engineer",
  location: "Dubai, United Arab Emirates",
  email: "eng.khaled4522@gmail.com",
  phone: "+971 54 452 3695",
  phoneHref: "+971544523695",
  github: "https://github.com/mo7amed4522",
  linkedin: "https://www.linkedin.com/in/mo7amed4522",
  cv: "./khaled-mohamed-cv.pdf",
  availability: "Open to senior backend & mobile roles",
  intro:
    "I lead backend and mobile development for the Noor Al Mamzar Group in Dubai: Go and Node.js services across seven production servers, Flutter apps live on the App Store and Google Play, and integrations that extend the group's Odoo ERP. I take products end to end — architecture, API design, delivery, and the deployments that keep them up.",
};

export const metrics = [
  { value: "6", label: "Years engineering" },
  { value: "7", label: "Production servers" },
  { value: "4", label: "Apps in the stores" },
  { value: "5", label: "Companies shipped with" },
];

export const roles: Role[] = [
  {
    company: "Noor Al Mamzar Medical Center",
    role: "Senior Software Engineer",
    period: "Feb 2026 — Present",
    location: "Dubai, UAE",
    current: true,
    summary: "Leading mobile and backend development for the group.",
    points: [
      "Lead mobile and backend development across the group, supporting seven production servers serving the companies under Noor Al Mamzar.",
      "Design and build Go and Node.js services — REST APIs, microservices and the integrations that connect group systems.",
      "Develop and maintain the group's Flutter apps: NMMC, NMMC HR, NMMC Doctors and Noor Al Mamzar, live on Google Play and the App Store.",
      "Own third-party platform integrations that extend the Odoo ERP — payments, messaging, external APIs and services.",
      "Extend Odoo modules in Python, XML and PostgreSQL, and run deployments, monitoring and reliability across AWS and Firebase.",
    ],
    stack: [
      "Go",
      "Node.js",
      "Flutter",
      "Odoo",
      "Python",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Firebase",
    ],
    href: "https://nooralmamzar.com",
  },
  {
    company: "Hera Sawda Technologies",
    role: "Backend Developer",
    period: "Aug 2025 — Jan 2026",
    location: "Dubai, UAE",
    summary: "Enterprise Go services on a service-oriented architecture.",
    points: [
      "Built enterprise backend systems in Go using a service-oriented architecture.",
      "Developed RESTful APIs with Gin and defined service contracts with gRPC and Protobuf.",
      "Built persistence layers with GORM and applied clean architecture backed by unit and integration tests.",
      "Containerised services with Docker and collaborated on Kubernetes deployments and CI/CD pipelines.",
    ],
    stack: [
      "Go",
      "Gin",
      "gRPC",
      "Protobuf",
      "GORM",
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "GitHub Actions",
    ],
  },
  {
    company: "DeepMeals",
    role: "Mobile Software Engineer",
    period: "Feb 2023 — Feb 2025",
    location: "Sweden",
    summary: "Serverless APIs and payment flows for a food product.",
    points: [
      "Built and maintained RESTful APIs and serverless backend services using Next.js API routes.",
      "Integrated third-party services, OAuth and JWT authentication, and payment gateways.",
      "Deployed and operated services on Vercel, AWS and Firebase, tuning PostgreSQL and MySQL performance.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MySQL",
      "AWS",
      "Vercel",
      "Firebase",
    ],
  },
  {
    company: "Boutiqaat",
    role: "Odoo Developer",
    period: "Jan 2023 — Jun 2023",
    location: "Egypt",
    summary: "ERP customisation for sales, inventory and accounting.",
    points: [
      "Customised and extended Odoo modules across Sales, Inventory, Accounting and Purchase.",
      "Built custom modules with Python, XML and PostgreSQL; managed migrations and performance tuning.",
      "Worked with the mobile team on ERP-to-app integration so commerce data reached customer devices.",
    ],
    stack: ["Odoo", "Python", "XML", "PostgreSQL"],
  },
  {
    company: "Code Havi",
    role: "Flutter Developer",
    period: "Feb 2021 — Feb 2023",
    location: "Dubai, UAE",
    summary: "Cross-platform apps shipped to both stores.",
    points: [
      "Engineered cross-platform Flutter apps for Android and iOS, reducing development time by 40% and lifting engagement by 30%.",
      "Integrated REST APIs, WebSockets, Firebase services and third-party SDKs.",
      "Implemented clean architecture with Provider, Bloc and Riverpod, covered by unit, integration and golden tests.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Provider",
      "Bloc",
      "Riverpod",
      "Firebase",
      "WebSocket",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Life Line",
    kind: "Mobile",
    description:
      "Hospital management and emergency response: patient intake, request dispatch and care coordination in a single Flutter client.",
    stack: ["Flutter", "Dart", "Firebase", "REST"],
    href: "https://github.com/mo7amed4522/test_app",
    highlight: true,
  },
  {
    name: "HOTELO ERP",
    kind: "Backend",
    description:
      "Hotel operations backend — reservations, room inventory, availability and staff workflows behind an ERP-style front desk.",
    stack: ["TypeScript", "Node.js", "REST", "MySQL"],
    href: "https://github.com/deepMinds/HOTELO_BACKEND",
    highlight: true,
  },
  {
    name: "My Eye",
    kind: "Mobile",
    description:
      "Voice-controlled travel booking for blind and low-vision users, built around spoken navigation and accessible booking flows.",
    stack: ["Flutter", "Speech", "Accessibility", "REST"],
    href: "https://github.com/mo7amed4522/Eye",
  },
  {
    name: "Tayara",
    kind: "Product",
    description:
      "A Flutter client paired with its own API service in a second repository — shared contracts across two deployables.",
    stack: ["Flutter", "Dart", "API design"],
    href: "https://github.com/mo7amed4522/tayara_app",
  },
  {
    name: "Food GO",
    kind: "Mobile",
    description:
      "Home-cooked meals marketplace: browse local kitchens, place orders and follow delivery in real time.",
    stack: ["Flutter", "Firebase", "Payments", "REST"],
    href: "https://github.com/mo7amed4522/User-App",
  },
  {
    name: "My Dress ERP",
    kind: "Backend",
    description:
      "E-commerce backend for a fashion retailer: catalogue, orders, inventory and payment handling.",
    stack: ["Backend", "E-commerce", "MySQL", "REST"],
    href: "https://github.com/mo7amed4522/dressing_backend",
  },
];

export const stack: StackGroup[] = [
  {
    label: "Backend",
    items: [
      "Go",
      "Gin",
      "GORM",
      "Node.js",
      "gRPC",
      "Protobuf",
      "REST APIs",
      "GraphQL",
      "Microservices",
    ],
  },
  {
    label: "Mobile",
    items: [
      "Flutter",
      "Dart",
      "iOS",
      "Android",
      "Provider",
      "Bloc",
      "Riverpod",
      "WebSocket",
    ],
  },
  {
    label: "ERP",
    items: [
      "Odoo",
      "Python",
      "XML",
      "PostgreSQL",
      "Third-party integrations",
    ],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "SQL Server", "Redis"],
  },
  {
    label: "Cloud & DevOps",
    items: [
      "AWS",
      "Firebase",
      "Vercel",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    label: "Practices",
    items: [
      "Clean architecture",
      "Unit / integration / golden tests",
      "Agile delivery",
      "Code review",
    ],
  },
];

export const education = {
  degree: "B.Sc. Computer & Information Technology",
  school: "Faculty of Computer and Information Technology",
  period: "2019 — 2023",
  notes: "Software engineering, databases, operating systems, networks, web & mobile development.",
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent" },
];

export const shippedApps = [
  { name: "NMMC" },
  { name: "NMMC HR" },
  { name: "NMMC Doctors" },
  { name: "Noor Al Mamzar" },
];

/* ------------------------------------------------------------------
   Imagery
   Bundled through Vite so the hashed URL respects BASE_URL on Pages.
------------------------------------------------------------------ */
export const portrait = {
  src: portraitImage,
  alt: "Khaled Mohamed, senior software engineer based in Dubai.",
  width: 896,
  height: 1184,
};

export interface Banner {
  src: string;
  alt: string;
  label: string;
}

export const banners: Banner[] = [
  {
    src: bannerOne,
    alt: "Blue profile banner with a portrait on the right.",
    label: "Banner 01",
  },
  {
    src: bannerTwo,
    alt: "Pale-blue profile banner with a portrait.",
    label: "Banner 02",
  },
  {
    src: bannerThree,
    alt: "Deep navy profile banner with a portrait.",
    label: "Banner 03",
  },
  {
    src: bannerFour,
    alt: "Dark blue profile banner with a portrait.",
    label: "Banner 04",
  },
];
