import deskImg from "../assets/desk.jpg";
import heroPlate from "../assets/hero-plate.jpg";
import portraitImg from "../assets/zidd.png";
import logokopi from "../assets/logokopi.png";
import TMS from "../assets/TMS.png";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";
import p5 from "../assets/p5.jpg";
import p6 from "../assets/p6.jpg";

/** Imported so the build inlines them into the single output file. */
export const IMAGES = { desk: deskImg, heroPlate } as const;

export const PROJECT_ASSETS: Record<string, string> = {
  "asset:TMS": TMS,
  "asset:logokopi": logokopi,
  "asset:p3": p3,
  "asset:p4": p4,
  "asset:p5": p5,
  "asset:p6": p6,
};

export function resolveProjectImage(imageUrl: string): string {
  if (!imageUrl) return p3;
  return PROJECT_ASSETS[imageUrl] ?? imageUrl;
}

/* --------------------------------------------------------------------
   YOUR PHOTO — one file to swap.
   Replace  src/assets/portrait.jpg  with your own photo (keep the same
   file name). A square or 4:5 portrait crops best; it is shown with
   `object-cover`, so nothing ever stretches.
   -------------------------------------------------------------------- */
export const PORTRAIT = {
  src: portraitImg,
  alt: "Portrait of Yazid Farras",
  caption: "Yazid Farras — Indonesia, 2025",
  fig: "fig. 02 — the developer",
} as const;

export type Route = "/" | "/about" | "/portfolio" | "/contact" | "/cms";

export const NAV: { id: Route; label: string; num: string }[] = [
  { id: "/", label: "Home", num: "01" },
  { id: "/about", label: "About", num: "02" },
  { id: "/portfolio", label: "Portfolio", num: "03" },
  { id: "/contact", label: "Contact", num: "04" },
];

export const PROFILE = {
  name: "Yazid Farras",
  first: "Yazid",
  last: "Farras",
  role: "Frontend developer",
  city: "Indonesia",
  email: "hello@yazidfarras.dev",
  github: "https://github.com/yazidfarras",
  githubHandle: "@yazidfarras",
  blurb:
    "I'm a self-taught developer who fell for the browser and never left. I care about the half-second between a click and a response — the part of software nobody names but everybody feels.",
  intro:
    "Currently learning WebGL, motion design and the discipline of shipping small things often. I build interfaces in React and TypeScript, sketch ideas in CSS, and keep a notebook of interactions worth stealing.",
};

export type Project = {
  id: string;
  num: string;
  title: string;
  tagline: string;
  year: string;
  kind: "Web app" | "Landing page" | "Tool" | "Experiment" | "Site";
  image: string;
  description: string;
  problem: string;
  approach: string;
  stack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "Tms Dewantara",
    num: "01",
    title: "TMS Dewantara",
    tagline: "Web ujian aman dengan sistem CBT ",
    year: "2026",
    kind: "Web app",
    image: TMS,
    description:
      "Ujian dengan aman serta menggunakan sistem CBT dengan penjagaan data yang aman dan rapih",
    problem:
      "beberapa kali juga melihat web yang kurang aman dan kurang rapih saat ujian apalagi saat ujian berlangsung ",
    approach:
      "Aplikasi ini dibangun dengan tujuan untuk mempermudah para siswa dalam mengikuti ujian online dengan aman dan rapih ",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Bootstrap"],
    github: "https://github.com/yazidfarras/telemetry",
    live: "https://tms-dewantara.com/",
    featured: true,
  },
  {
    id: "Studio kopi",
    num: "02",
    title: "Studio kopi",
    tagline: "Team agency yang bisa memenuhi kebutuhan digital anda",
    year: "2026",
    kind: "Landing page",
    image: logokopi,
    description:  
      "Studio kopi adalah team agency yang bergerak di bidang teknologi",
    problem:
      "banyaknya team agency yang kurang memuaskan client",
    approach:
      "kami membuat studio kopi sebagai platform yang bisa membantu para client mendapatkan apa yang client butuhkan",
    stack: ["React", "TypeScript", "Tailwind CSS", "Canvas"],
    github: "https://github.com/yazidfarras/komorebi",
    live: "https://landing-page-beta-topaz-91.vercel.app/",
  },
  {
    id: "bitrot",
    num: "03",
    title: "Bitrot",
    tagline: "A command-line archivist for files you're afraid to delete.",
    year: "2024",
    kind: "Tool",
    image: p3,
    description:
      "A small CLI that fingerprints a folder over time and tells you exactly what drifted — renamed, orphaned, or quietly corrupted.",
    problem:
      "My downloads folder had become a landfill, and 'sort by date' was not going to save me.",
    approach:
      "Content hashing with a rolling manifest stored next to the data. The interesting part was the output design: a monospaced diff you can read in ten seconds instead of a log you have to parse.",
    stack: ["Node.js", "TypeScript", "Commander", "Vitest"],
    github: "https://github.com/yazidfarras/bitrot",
  },
  {
    id: "fado-fm",
    num: "04",
    title: "Fado FM",
    tagline: "A late-night radio player with a face from 1974.",
    year: "2024",
    kind: "Web app",
    image: p4,
    description:
      "An internet-radio front end built around a single physical object: a tuning dial you drag, with a waveform that reacts to the stream.",
    problem:
      "Most radio sites are a list of links. I wanted the act of finding a station to feel like turning a knob.",
    approach:
      "A custom drag gesture with inertial snapping, Web Audio analyser data driving a canvas waveform, and a strict rule that nothing on screen animates while the user is mid-drag.",
    stack: ["React", "Web Audio API", "Framer Motion", "Vite"],
    github: "https://github.com/yazidfarras/fado-fm",
    live: "https://example.com/fado-fm",
  },
  {
    id: "typecase",
    num: "05",
    title: "Typecase",
    tagline: "A specimen tool for comparing variable fonts honestly.",
    year: "2024",
    kind: "Tool",
    image: p5,
    description:
      "Paste a font URL, get a living specimen sheet: optical size, weight and width axes on real sliders, with your own copy in the preview.",
    problem:
      "Font sites show you their words, never yours — so you never know how a typeface handles your actual content.",
    approach:
      "Axes are mapped straight to CSS `font-variation-settings`, and the layout reflows at four measure widths so you can see where a face breaks. Everything is encoded in the URL, so a comparison is just a link.",
    stack: ["React", "TypeScript", "CSS Fonts", "Zod"],
    github: "https://github.com/yazidfarras/typecase",
    live: "https://example.com/typecase",
  },
  {
    id: "trailhead",
    num: "06",
    title: "Trailhead",
    tagline: "Offline-first route notes for weekend hikers.",
    year: "2023",
    kind: "Site",
    image: p6,
    description:
      "A progressive web app that caches contour maps and route notes so they still work where the signal dies — which, in the Peneda-Gerês, is most places.",
    problem:
      "Every hiking app I used assumed a connection at the exact moment I had none.",
    approach:
      "Service worker pre-caching with a hand-rolled offline queue, plus a deliberately tiny map render: contour lines only, no satellite tiles, so the whole shell fits in under 120kb.",
    stack: ["React", "Service Worker", "MapLibre", "IndexedDB"],
    github: "https://github.com/yazidfarras/trailhead",
    live: "https://example.com/trailhead",
  },
];

export type SkillGroup = { label: string; items: { name: string; level: number }[] };

export const SKILLS: SkillGroup[] = [
  {
    label: "Interfaces",
    items: [
      { name: "React", level: 88 },
      { name: "TypeScript", level: 82 },
      { name: "CSS / Tailwind", level: 90 },
      { name: "Accessibility", level: 76 },
    ],
  },
  {
    label: "Motion & 3D",
    items: [
      { name: "Framer Motion", level: 84 },
      { name: "WebGL / Three.js", level: 64 },
      { name: "GSAP", level: 58 },
      { name: "Canvas 2D", level: 72 },
    ],
  },
  {
    label: "Craft",
    items: [
      { name: "Vite & tooling", level: 80 },
      { name: "Git & GitHub", level: 86 },
      { name: "Node.js", level: 70 },
      { name: "Figma", level: 68 },
    ],
  },
];

export const TIMELINE = [
  {
    year: "2022 - 2025",
    title: "Junior high school - Asy-Syifa Tahfidz School",
    body: "Belajar agama, al-Qur'an, dan ilmu pengetahuan umum yang dianjurkan oleh sekolah, dan agama sesuai ajaran nabi muhammad",
  },
  {
    year: "2025 - 2028",
    title: "Senior high school - Sekolah Developer Indonesia",
    body: "Belajar tentang coding, web development, software engineering, dan ilmu pengetahuan umum yang dianjurkan oleh sekolah, serta tetap memperdalam ilmu agama sesuai ajaran nabi muhammad",
  },
  {
    year: "2026",
    title: "Make System CBT for exam",
    body: "Membuat web yang mempermudah ujian para siswa dengan sistem cbt yang minyimpan seluruh data dengan rapih, di buat dengan tim (Kopistudio.)",
  },
  {
    year: "2024",
    title: "Learning in public",
    body: "Opened every side project on GitHub, wrote build notes instead of changelogs, and started contributing to issues I didn't open.",
  },
  {
    year: "2025",
    title: "Motion, WebGL, and less ego",
    body: "Spending my time on the felt quality of interfaces: easing curves, frame budgets, and deleting things that don't earn their place.",
  },
];

export const INTERESTS = [
  { title: "Synth music", body: "Patch cables, tape hiss, and a growing collection of records I can't afford." },
  { title: "Film photography", body: "35mm, usually expired, always overexposed. Half the fun is waiting." },
  { title: "Bouldering", body: "Problems are just algorithms with worse ergonomics." },
  { title: "Mechanical keyboards", body: "Linear switches, low profile, and one keyboard I keep soldering." },
];

export const FOCUS = [
  "learning WebGL without copying tutorials",
  "shipping one small thing every week",
  "reading other people's source code",
  "making easing curves feel inevitable",
];

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/yazidfarras", handle: "@yazidfarras" },
  { label: "Email", href: "mailto:hello@yazidfarras.dev", handle: "hello@yazidfarras.dev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/yazidfarras", handle: "in/yazidfarras" },
  { label: "Are.na", href: "https://www.are.na/yazidfarras", handle: "yazidfarras" },
];
