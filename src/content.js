// Default portfolio content. Used when the API is unreachable, and as the starting
// point / item templates in the admin panel. Live content comes from the backend.
import ME from "./assets/me.jpg";
import CV from "./assets/cv.pdf";

const content = {
  profile: {
    name: "Jaskirat Singh",
    role: "React.js Developer · Next.js · TypeScript",
    blurb:
      "3 years building production web apps: a Next.js + Contentful corporate site, a government admin platform serving 24,000+ users, and an AI-powered legal app. Based in Faridabad, Delhi NCR.",
    status: "Open to new opportunities",
    photo: ME,
    resume: CV,
    heroChips: ["React.js", "Next.js", "TypeScript"],
    email: "jaskirathsingh2@gmail.com",
    phone: "+91-8800684439",
    linkedin: "https://www.linkedin.com/in/jaskirat-singh-96b2a61bb/",
    github: "https://github.com/jassiyo",
  },
  techStrip: ["React.js", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "TanStack Query", "Tailwind CSS", "Material UI", "Node.js", "Express.js", "Django", "MongoDB", "PostgreSQL", "Docker", "Vercel", "Contentful"],
  stats: [
    { icon: "award", value: "3 Years", title: "Experience" },
    { icon: "building", value: "2 Companies", title: "Nsight · Nitage" },
    { icon: "user", value: "24,000+", title: "Users served" },
    { icon: "speed", value: "40%", title: "Faster page loads" },
  ],
  about:
    "React.js developer with 3 years of experience building production web applications with React.js, Next.js (SSR/SSG), JavaScript, TypeScript and Redux Toolkit. I built a Next.js + Contentful corporate website, a state-level government admin platform with role-based access control used by 24,000+ survey candidates, and an AI-powered legal web app. Migrating WordPress sites to React.js cut page load times by 40% and grew organic traffic by 30%. Strong in reusable component architecture, responsive and accessible UI (WCAG), REST API integration, testing with React Testing Library, Core Web Vitals and SEO.",
  experience: [
    {
      company: "Nsight Consulting Group Pvt. Ltd",
      role: "Frontend Developer (React.js / Next.js)",
      when: "Jul 2025 – Present · Gurugram, Haryana",
      points: [
        "Built the Mindsprint corporate website from scratch with Next.js (SSR/SSG) and Contentful headless CMS, so marketing publishes without developers.",
        "Developed a large-scale React.js admin panel with 22 dynamic screens for state-level government operations in Punjab and Maharashtra, serving 24,000+ survey candidates.",
        "Designed a modular frontend architecture with custom role-based access control (RBAC) and complex, interdependent conditional rendering.",
        "Delivered 3 core modules: a dynamic survey & question builder (5.5 million+ surveys completed), KYC verification and video upload.",
      ],
    },
    {
      company: "Nitage Design Pvt. Ltd",
      role: "Frontend Developer",
      when: "Oct 2023 – Jun 2025 · Gurugram, Haryana",
      points: [
        "Migrated 3 WordPress websites to React.js, improving page load times by 40% and organic search traffic by 30%.",
        "Developed the React.js frontend of LawFax AI, an AI-powered web app for advocates, connected to Python document-processing services.",
        "Delivered responsive client websites, integrating REST APIs and optimizing Core Web Vitals.",
        "Built Python/Pandas pipelines for document analysis and metadata extraction feeding LawFax AI.",
      ],
    },
  ],
  education: [
    { name: "Coding Ninjas", what: "Full Stack Web Development Program · Feb 2023 – Feb 2024", extra: "Certifications: React, Frontend, Python, Node.js" },
    { name: "IHM Panipat", what: "B.Sc. Hospitality (78%) · 2016 – 2020", extra: "Panipat, Haryana" },
  ],
  majorProjects: [
    {
      title: "Mindsprint Corporate Website",
      kind: "Client work · Nsight Consulting",
      desc: "Corporate website built from scratch for Mindsprint, so the marketing team publishes content without developer involvement.",
      highlights: ["Next.js with SSR/SSG for speed and SEO", "Contentful headless CMS integration", "Reusable, responsive component system"],
      tags: ["Next.js", "Contentful", "SSR/SSG", "SEO"],
      live: "https://www.mindsprint.com",
      repo: "",
      noEmbed: true,
    },
    {
      title: "Government Survey Admin Panel",
      kind: "Client work · Nsight Consulting",
      desc: "Large-scale React.js admin panel for state-level government operations in Punjab and Maharashtra, serving 24,000+ survey candidates.",
      highlights: ["22 dynamic screens with custom role-based access control (RBAC)", "Dynamic survey & question builder: 5.5 million+ surveys completed", "KYC verification and video upload modules over REST APIs"],
      tags: ["React.js", "RBAC", "REST APIs", "Admin Dashboard"],
      live: "https://admin.akapp.myaap.in/login",
      repo: "",
      noEmbed: true,
    },
    {
      title: "Task Manager",
      kind: "Personal project",
      desc: "A polished task app with the details real products need.",
      highlights: ["Due dates, priorities, categories and sorting", "Undo for delete, inline editing, pagination", "Dark mode, localStorage persistence and cross-tab sync"],
      tags: ["React 19", "Context + useReducer", "Vite", "CSS Modules"],
      live: "https://task-manager-dusky-alpha.vercel.app",
      repo: "https://github.com/jassiyo/task-manager",
      noEmbed: false,
    },
    {
      title: "Habit Tracker",
      kind: "Personal project",
      desc: "Create habits and track progress day by day.",
      highlights: ["Day view and week view per habit", "Global state with Redux Toolkit slices", "Client-side routing with React Router"],
      tags: ["React", "Redux Toolkit", "React Router"],
      live: "https://react-habbit-tracker.vercel.app",
      repo: "https://github.com/jassiyo/React-habbit-tracker",
      noEmbed: false,
    },
  ],
  miniProjects: [
    { title: "Album Manager", desc: "List, add, update and delete albums fetched from a REST API.", tags: ["React", "REST API"], live: "https://phenomenal-frangipane-fad9ca.netlify.app/", repo: "https://github.com/jassiyo/React-AddAlbum", noEmbed: false },
    { title: "React Tooltip", desc: "Reusable tooltip that shows on hover at a chosen side.", tags: ["React", "CSS"], live: "https://jassiyo.github.io/React-Tooltip/", repo: "https://github.com/jassiyo/React-Tooltip", noEmbed: false },
    { title: "Stopwatch", desc: "Start, stop and reset stopwatch in vanilla JavaScript.", tags: ["HTML", "CSS", "JavaScript"], live: "https://jassiyo.github.io/Stopwatch/", repo: "https://github.com/jassiyo/Stopwatch", noEmbed: false },
  ],
  skills: [
    { title: "Frontend", items: ["React.js", "Next.js (SSR/SSG)", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "React Hooks", "Tailwind CSS", "Material UI"] },
    { title: "State & Data", items: ["Redux Toolkit", "TanStack Query", "Context API", "RESTful APIs", "JWT auth"] },
    { title: "Testing & Performance", items: ["React Testing Library", "Lighthouse", "WCAG / a11y", "Core Web Vitals", "SEO", "Mobile-first design"] },
    { title: "Backend (working knowledge)", items: ["Node.js", "Express.js", "Python", "Django", "Django REST Framework"] },
    { title: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
    { title: "Build & Tools", items: ["Vite", "Webpack", "Contentful CMS", "Git / GitHub / GitLab", "Docker", "Vercel", "Postman", "Agile / Scrum"] },
  ],
  services: [
    { title: "Frontend Engineering", items: ["React.js & Next.js apps", "Reusable component architecture", "Role-based access control", "Responsive, accessible UI (WCAG)", "Component testing"] },
    { title: "Performance & SEO", items: ["Core Web Vitals optimization", "SSR / SSG with Next.js", "WordPress to React migrations", "Lighthouse audits", "Organic traffic growth"] },
    { title: "Full-Stack & CMS", items: ["REST API integration", "Headless CMS (Contentful)", "Node.js / Django backends", "JWT authentication", "Docker & Vercel deployment"] },
  ],
};

export default content;

// Stat icons selectable in the admin panel (mapped to components in About.js).
export const ICONS = ["award", "building", "user", "speed", "folder", "star"];

// Uploaded files are data: URLs (or external links). Anything else is a stale bundled
// path (hashed names change per build), so fall back to the bundled default.
const asset = (v, fallback) => (/^(data:|https?:)/.test(v || "") ? v : fallback);

// Saved content over defaults, so sections added later still render.
export const merge = (data) => {
  const profile = { ...content.profile, ...data.profile };
  profile.photo = asset(profile.photo, content.profile.photo);
  profile.resume = asset(profile.resume, content.profile.resume);
  return { ...content, ...data, profile };
};
