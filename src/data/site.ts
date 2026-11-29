// All of the site's content lives here. Edit this file to make the portfolio yours.

// Canonical URL for metadata, link previews and the sitemap. Set NEXT_PUBLIC_SITE_URL once you
// add a custom domain; until then Vercel's production URL is used automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Suneet Panigrahi",
  url: siteUrl,
  email: "suneetpanigrahi53@gmail.com",
  avatar: "/avatar.jpeg",
  resume: "/Suneet_Panigrahi_Resume.pdf", // in /public; replace the file to update it
  headline: "Software engineer, builder, and lifelong learner.",
  // Plain strings and { text, href } links are rendered inline.
  intro: [
    "Software engineer focused on crafting fast, delightful digital products. I enjoy turning ideas into things people love to use, and I write ",
    { text: "posts", href: "/posts" },
    " about what I learn along the way. Check out my ",
    { text: "projects", href: "/projects" },
    ".",
  ] as (string | { text: string; href: string })[],
  description: "Software engineer, builder, and lifelong learner.",
};

export const newsletter = {
  title: "Stay up to date",
  description: "Get an email when I publish something new. No spam, unsubscribe any time.",
  // Form URL from your newsletter service, e.g. Buttondown:
  // "https://buttondown.com/api/emails/embed-subscribe/<your-username>"
  // Left empty, Subscribe opens an email to you instead.
  action: "",
};

export const socials = [
  { name: "GitHub", href: "https://github.com/Suneet25", icon: "github" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/suneetpanigrahi25", icon: "linkedin" },
  { name: "NamasteDev", href: "https://namastedev.com/suneetpanigrahi53", icon: "code" },
  { name: "Instagram", href: "https://www.instagram.com/suneet_panigrahi", icon: "instagram" },
  { name: "Email", href: `mailto:${site.email}`, icon: "mail" },
] as const;

// Learning profile shown as a card on the home page. NamasteDev can't be embedded (it blocks
// iframes), so the card links out. Update the highlight now and then; it doesn't sync on its own.
export const learning = {
  platform: "NamasteDev",
  href: "https://namastedev.com/suneetpanigrahi53",
  title: "Learning in public on NamasteDev",
  description: "Courses, interview practice and DSA, a little every week to keep sharpening the fundamentals.",
  highlight: "262 contributions in the last year",
};

// Five images shown as a tilted gallery on the home page. Swap in your own from /public/gallery.
export const gallery = [
  { src: "/gallery/code.svg", alt: "TypeScript code in an editor" },
  { src: "/gallery/terminal.svg", alt: "Terminal running a build, tests and a deploy" },
  { src: "/gallery/craft.svg", alt: "Build. Ship. Learn. Repeat." },
  { src: "/gallery/stack.svg", alt: "Tech stack: React, Node.js, TypeScript, Express, MongoDB, Socket.io, Next.js, Tailwind" },
  { src: "/gallery/commits.svg", alt: "Contribution graph of weekly commits" },
];

export type Work = {
  company: string;
  title?: string;
  type?: string; // e.g. Internship
  start: string;
  end?: string; // omit for a current role
  href?: string; // company website
  logo?: string; // e.g. "/logos/ipsator.png" in /public
};

export const work: Work[] = [
  { company: "Ipsator", title: "Software Engineer", start: "Nov 2023" },
  { company: "Royal Infraconstru Ltd.", start: "Nov 2021", end: "Feb 2022" },
];

export type Project = {
  title: string;
  description: string;
  href?: string;
  logo?: string; // e.g. "/logos/matchiffy.svg" in /public; square or wide both work
  links?: { label: string; href: string }[]; // extra links, e.g. GitHub repos
  tags: string[];
  year: string;
};

export const projects: Project[] = [
  // Work projects: live sites only. The code is company-owned, so no repo links.
  {
    title: "IRCTC eCatering",
    description:
      "Food ordering for train passengers across India. I built eCatering Assist for order help, Universal Search and an LRU cache that cut redundant API calls by 40%, and led the Next.js upgrade that made the site 25–30% faster.",
    href: "https://ecatering.irctc.co.in/",
    logo: "/logos/ecatering.png",
    tags: ["Next.js", "React", "Tailwind CSS", "Zustand", "Firebase"],
    year: "2023–Present",
  },
  {
    title: "Karnataka Tourism",
    description:
      "The state's official tourism platform and its admin portal for bookings, listings and workflows. I built a config-driven multi-step form system and search and filtering for large datasets.",
    href: "https://karnatakatourism.org/en",
    logo: "/logos/karnataka-tourism.svg",
    tags: ["Next.js", "TanStack", "Tailwind CSS"],
    year: "2023–Present",
  },
  {
    title: "Matchiffy",
    description:
      "A swipe-to-match app for finding people to code, train, travel or hang out with. Each mode has its own compatibility score and icebreakers, and chat opens only after both people match.",
    href: "https://matchiffy.in",
    logo: "/logos/matchiffy.svg",
    links: [
      { label: "Frontend", href: "https://github.com/Suneet25/Tinder-Dev-Frontend" },
      { label: "Backend", href: "https://github.com/Suneet25/Tinder-Dev-Backend" },
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    year: "2026",
  },
];

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // YYYY-MM-DD
  body?: string[]; // one entry per paragraph, for posts hosted on this site
  linkedin?: string; // LinkedIn post URL; the post opens on LinkedIn instead of a page here
};

// Shown on the Posts page as a link to everything you've posted on LinkedIn.
export const linkedinActivity = "https://www.linkedin.com/in/suneetpanigrahi25/recent-activity/all/";

export const posts: Post[] = [
  // Add a LinkedIn post like this:
  // {
  //   slug: "shipping-matchiffy",
  //   title: "Shipping Matchiffy",
  //   summary: "What I learned building and launching Matchiffy.",
  //   date: "2026-11-02",
  //   linkedin: "https://www.linkedin.com/posts/...",
  // },
];

export const about = {
  paragraphs: [
    "I'm Suneet, a software engineer who loves building products end to end, from the first sketch to the final deploy.",
    "I care about craft: fast interfaces, clear code, and details that make software feel good to use. Outside of work I enjoy reading, exploring new tech, and working on side projects.",
    "I'm always happy to chat about engineering, design, or interesting ideas. Feel free to reach out.",
  ],
};

export const uses: { category: string; items: { name: string; description: string }[] }[] = [
  {
    category: "Hardware",
    items: [
      { name: "MacBook", description: "My main machine for everything." },
      { name: "External monitor", description: "More screen space for code and docs." },
    ],
  },
  {
    category: "Software",
    items: [
      { name: "VS Code", description: "Editor of choice, with Claude Code." },
      { name: "iTerm / Terminal", description: "zsh with a minimal prompt." },
      { name: "Figma", description: "For quick mockups and design work." },
    ],
  },
];

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/posts", label: "Posts" },
  { href: "/projects", label: "Projects" },
  { href: "/uses", label: "Uses" },
];
