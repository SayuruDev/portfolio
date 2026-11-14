// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Sayuru",
  surname: "Samarawickrama",
  role: "Software engineer & CS student",
  intro:
    "I build web and mobile apps with Next.js, React Native and TypeScript. I'm a software engineer at TiketFix and a Computer Science student at York University in Toronto.",
  email: "mailtosayuru@gmail.com",
  location: "Toronto, ON",
  timeZone: "America/Toronto",
  available: "Open to new opportunities",
  // Drop your résumé PDF into /public as resume.pdf
  resume: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/SayuruDev" },
    { label: "LinkedIn", href: "https://linkedin.com/in/sayurusa" },
  ],
};

// The "in a few words" band, laid out like a brand board.
export const words = {
  script: "in short",
  list: ["Curious", "Careful", "Warm", "Detail-minded", "Full-stack", "Always learning"],
};

export const about = {
  lead: [
    "I'm a computer science student who likes ",
    { em: "building things people actually use" },
    ", from a legal-tech platform and its mobile app to the coding classes I've taught kids.",
  ],
  paragraphs: [
    "At TiketFix I work on a Next.js platform that runs the company's internal CRM and its client-facing legal and corporate portals, and I built their React Native mobile app from the ground up for iOS and Android.",
    "I enjoy working across the whole stack, from REST APIs and role-based access to Figma wireframes and the small UI details. Before TiketFix I built client products at Civiconnect, ran a non-profit's WooCommerce site, and spent almost two years teaching kids aged 8–16 to code at Code Ninjas.",
  ],
  currently: [
    { label: "Working", value: "Software Engineer at TiketFix" },
    { label: "Studying", value: "Honours BSc Computer Science, York University (2021–2027)" },
    { label: "Based in", value: "Toronto, Ontario" },
    { label: "Focused on", value: "Next.js, React Native & TypeScript" },
  ],
};

export const services = [
  {
    title: "Full-stack web",
    body: "Next.js and Node.js apps with REST APIs, authentication and role-based access, built to handle real data.",
  },
  {
    title: "Mobile apps",
    body: "Cross-platform iOS and Android apps in React Native and Expo, from the first screen to shipping.",
  },
  {
    title: "Design & UX",
    body: "Figma wireframes, responsive layouts and dashboards, backed by coursework in HCI and UI/UX.",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "C/C++", "C#", "SQL", "HTML/CSS"] },
  {
    group: "Frameworks",
    items: ["React", "Next.js", "React Native", "Expo", "Node.js", "Express", "Redux", "Tailwind CSS", "Strapi"],
  },
  {
    group: "Data & services",
    items: ["MongoDB", "MySQL", "SQL Server", "Firebase", "Stripe", "Cloudinary"],
  },
  {
    group: "Tools",
    items: ["Git/GitHub", "Figma", "Postman", "JIRA", "Selenium", "JUnit", "WordPress", "Power BI"],
  },
];

export const experience = [
  {
    period: "Apr 2026 – Now",
    role: "Software Engineer (Contract)",
    company: "TiketFix",
    place: "Toronto, ON",
    points: [
      "Helped build the flagship Next.js platform, one codebase powering the internal CRM and client-facing legal and corporate portals, including authentication and role-based access control.",
      "Built and shipped the company's mobile app from the ground up in React Native and Expo for iOS and Android.",
      "Developed REST endpoints and features across the case lifecycle, including region-based lawyer suggestions, CVOR point calculation, secure messaging and notifications.",
      "Optimized data-heavy views serving 10K+ case records with lazy loading and asset optimization, significantly cutting load times.",
    ],
  },
  {
    period: "Sep – Dec 2025",
    role: "Web Development Associate Intern",
    company: "Civiconnect",
    place: "Ontario, Canada",
    points: [
      "Built Pancake, a full-stack productivity tracker for a client, using Next.js, Node.js and Strapi CMS.",
      "Added collaboration features: shared tasks, messaging, reminders, notifications and a leaderboard.",
      "Designed Figma wireframes and a responsive data-visualization dashboard.",
    ],
  },
  {
    period: "Jun – Dec 2025",
    role: "Web Developer & Designer (Contract)",
    company: "Green Schools Green Future",
    place: "Remote",
    points: [
      "Built and maintained the organization's live WordPress/WooCommerce site, and set up Google Analytics and SEO to improve search visibility.",
    ],
  },
  {
    period: "Aug 2024 – Jun 2026",
    role: "Lead Instructor & Code Tutor",
    company: "Code Ninjas",
    place: "Scarborough, ON",
    points: [
      "Led coding and robotics classes (Scratch, Python, C#, JavaScript) for students aged 8–16, designed curricula and mentored junior instructors.",
    ],
  },
];

// `color` is one of: maroon, navy, peach, blush, grey. Leave `href` empty to show no link.
export const projects = [
  {
    title: "TiketFix",
    kind: "Legal-tech platform · Web & mobile",
    year: "2026",
    description:
      "A platform that connects drivers and transportation companies with lawyers to dispute traffic tickets, in three steps: submit, connect, pay. I helped build the Next.js platform behind the internal CRM and the corporate and attorney portals, and built the iOS and Android app from scratch. Features I worked on include plea deal tracking, region-based lawyer suggestions, CVOR point calculation, billing, secure messaging and an events calendar.",
    tags: ["Next.js", "React Native", "Expo", "REST APIs", "RBAC"],
    href: "",
    color: "navy",
    images: [
      { src: "/projects/tiketfix/home.png", label: "Home", caption: "Corporate home page and the iOS / Android app" },
      { src: "/projects/tiketfix/plea-deals.png", label: "Plea deals", caption: "Case dashboard with plea deals" },
      { src: "/projects/tiketfix/attorney.png", label: "Attorney portal", caption: "Attorney portal: billing and receipts" },
      { src: "/projects/tiketfix/sign-up.png", label: "Sign-up", caption: "Account-type sign-up flow" },
    ],
  },
  {
    title: "Pancake",
    kind: "Productivity app · Client work",
    year: "2025",
    description:
      "A full-stack productivity tracker built for a client at Civiconnect, with tasks, habits and in-app focus timers. Users can co-own shared tasks, message each other and compete on a leaderboard, and a dashboard charts streaks and session history.",
    tags: ["Next.js", "Node.js", "Strapi", "Figma"],
    href: "",
    color: "maroon",
  },
  {
    title: "Fashion Shop",
    kind: "E-commerce",
    year: "2025",
    description:
      "A full-stack MERN store with JWT authentication, Stripe checkout, order tracking and product recommendations based on cart history. It also has colour and category filters, price sorting, a live cart, a sale page and an admin dashboard.",
    tags: ["React", "Redux", "Node.js", "Express", "MongoDB", "Stripe"],
    href: "",
    color: "peach",
  },
  {
    title: "CampusLink",
    kind: "Mobile app",
    year: "2024",
    description:
      "A cross-platform social app that pairs students as friends based on shared class gaps and interests. It uses the Hungarian algorithm for optimal one-to-one matching, and adds event planning, schedule sharing, compatibility scores and real-time chat.",
    tags: ["React Native", "Expo", "Firebase", "Python"],
    href: "",
    color: "blush",
  },
  {
    title: "Green Schools Green Future",
    kind: "Non-profit website",
    year: "2025",
    description:
      "The organization's live WordPress and WooCommerce site, which I built and maintain, with Google Analytics and SEO work to help more people find it.",
    tags: ["WordPress", "WooCommerce", "SEO"],
    href: "https://greenschoolsgreenfuture.org",
    color: "grey",
  },
];
