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
      purpose: "Mindsprint needed a fast, SEO-friendly corporate website that the marketing team could update on their own, without waiting on developers for every content change.",
      role: ["Built the website from scratch with Next.js, choosing SSR or SSG per page", "Modelled content types in Contentful and connected them to the pages", "Built a reusable, responsive component library", "Tuned Core Web Vitals and SEO metadata"],
      features: ["Server-side and static rendering for fast loads and strong SEO", "All content managed in Contentful headless CMS", "Responsive layouts for mobile, tablet and desktop", "Reusable page sections the marketing team can combine"],
      screenshots: ["shots/mindsprint.jpg", "shots/ms-food-agri.jpg", "shots/ms-services.jpg", "shots/ms-industries.jpg", "shots/ms-about.jpg", "shots/ms-stories.jpg", "shots/ms-why.jpg"],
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
      purpose: "Government teams in Punjab and Maharashtra needed one admin platform to run large-scale surveys, manage and verify candidates, with each user limited to what their role allows.",
      role: ["Built 22 dynamic screens in React.js", "Designed a custom role-based access control (RBAC) layer with interdependent conditional rendering", "Built the dynamic survey & question builder", "Built the KYC verification and video upload modules on REST APIs"],
      features: [
        "Role-based access: every role sees only its own screens and actions",
        "Admin dashboard with live summary cards (admins, users, verified users, tasks, events, social handles) filtered by state",
        "Daily share analytics: national, state and wing-wise dashboards with day-over-day change and top-5 state rankings, plus export and print",
        "Task management: create, assign, prioritise and publish tasks with deadlines, status tracking and export",
        "Event management: state-level events with registrations, check-ins, status/state/date filters and export",
        "Dynamic survey & question builder, used for 5.5 million+ completed surveys",
        "KYC verification and video upload modules",
        "Also covers user, creator, feed, news, notification and greetings management",
      ],
      screenshots: ["shots/akapp-dashboard.jpg", "shots/akapp-analytics.jpg", "shots/akapp-tasks.jpg", "shots/akapp-events.jpg"],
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
      purpose: "A to-do app built to product standard: not just add and delete, but the small details people expect from a real task manager.",
      role: ["Designed the app state with React Context and useReducer", "Built the UI with Vite and CSS Modules", "Added localStorage persistence with cross-tab sync"],
      features: ["Due dates, priorities and categories", "Sorting and pagination", "Inline editing and undo for delete", "Dark mode", "Tasks persist and stay in sync across browser tabs"],
      screenshots: ["shots/task-manager.jpg"],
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
      purpose: "Helps people build habits by tracking them day by day and seeing their weekly progress at a glance.",
      role: ["Built the app in React with Redux Toolkit slices for global state", "Set up client-side routing with React Router", "Designed the day and week views"],
      features: ["Create and delete habits", "Mark each day as done, not done or none", "Week view showing progress per habit", "Fast navigation with client-side routing"],
      screenshots: ["shots/habit-tracker.jpg"],
    },
  ],
  miniProjects: [
    { title: "Album Manager", desc: "List, add, update and delete albums fetched from a REST API.", tags: ["React", "REST API"], live: "https://phenomenal-frangipane-fad9ca.netlify.app/", repo: "https://github.com/jassiyo/React-AddAlbum", noEmbed: false, screenshots: ["shots/album-manager.jpg"] },
    { title: "React Tooltip", desc: "Reusable tooltip that shows on hover at a chosen side.", tags: ["React", "CSS"], live: "https://jassiyo.github.io/React-Tooltip/", repo: "https://github.com/jassiyo/React-Tooltip", noEmbed: false, screenshots: ["shots/react-tooltip.jpg"] },
    { title: "Stopwatch", desc: "Start, stop and reset stopwatch in vanilla JavaScript.", tags: ["HTML", "CSS", "JavaScript"], live: "https://jassiyo.github.io/Stopwatch/", repo: "https://github.com/jassiyo/Stopwatch", noEmbed: false, screenshots: ["shots/stopwatch.jpg"] },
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

// Bundled files (public/shots/…) are stored as relative paths; make them absolute so they
// load from any page URL (e.g. without the trailing slash). Uploads and links pass through.
const fileUrl = (s) => (/^(data:|https?:|\/)/.test(s) ? s : `${process.env.PUBLIC_URL}/${s}`);

// Saved content over defaults, so sections added later still render.
export const merge = (data) => {
  const profile = { ...content.profile, ...data.profile };
  profile.photo = asset(profile.photo, content.profile.photo);
  profile.resume = asset(profile.resume, content.profile.resume);
  // Saved projects predate newer fields (purpose, features…): fill them from the matching
  // default project, else with empty values, so the page and admin always have every key.
  const fill = (key) => {
    const defs = content[key];
    const empty = Object.fromEntries(Object.entries(defs[0]).map(([k, v]) => [k, Array.isArray(v) ? [] : typeof v === "boolean" ? false : ""]));
    return (data[key] || defs).map((p) => {
      const out = { ...empty, ...defs.find((d) => d.title === p.title), ...p };
      return { ...out, screenshots: out.screenshots.map(fileUrl) };
    });
  };
  return { ...content, ...data, profile, majorProjects: fill("majorProjects"), miniProjects: fill("miniProjects") };
};

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
