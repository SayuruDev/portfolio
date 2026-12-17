// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Sayuru",
  surname: "Samarawickrama",
  role: "Software engineer & CS student",
  intro:
    "I build web and mobile apps with Next.js, React Native and TypeScript. I'm a software engineer at TiketFix and a Computer Science student at York University in Toronto.",
  // The intro as shown on the page: plain strings, { em } for the stack, { strong } for places.
  introLead: [
    "I build web and mobile apps with ",
    { em: "Next.js" },
    ", ",
    { em: "React Native" },
    " and ",
    { em: "TypeScript" },
    ". Right now I'm a software engineer at ",
    { strong: "TiketFix" },
    " and a Computer Science student at ",
    { strong: "York University" },
    " in Toronto.",
  ],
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

export const about = {
  lead: [
    "Honours Computer Science student at York University with ",
    { em: "full-stack experience" },
    ", currently working as a software engineer at TiketFix.",
  ],
  paragraphs: [
    "At TiketFix I work on a Next.js platform that runs the company's internal CRM and its client-facing legal and corporate portals, and I built their React Native mobile app from the ground up for iOS and Android.",
    "I enjoy working across the whole stack, from REST APIs and role-based access to Figma wireframes and the small UI details. Before TiketFix I built client products at Civiconnect, ran a non-profit's WooCommerce site, and spent almost two years teaching kids aged 8–16 to code at Code Ninjas.",
  ],
  currently: [
    { label: "Working", value: "Software Engineer at TiketFix" },
    { label: "Studying", value: "Honours BSc Computer Science, York University (2021–2027)" },
    { label: "Based in", value: "Toronto, Ontario" },
    { label: "Focused on", value: "Full-stack web, mobile apps & UI/UX design" },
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
  { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "Python", "C/C++", "C#", "Assembly", "SQL", "HTML/CSS"] },
  {
    group: "Frameworks",
    items: ["React", "Next.js", "React Native", "Expo", "Node.js", "Express", "Redux", "Tailwind CSS", "Strapi"],
  },
  {
    group: "Databases & APIs",
    items: ["MongoDB", "MySQL", "SQL Server", "SQLite", "Firebase", "Stripe", "Cloudinary"],
  },
  {
    group: "Tools",
    items: ["Git/GitHub", "Figma", "Postman", "JIRA", "Puppeteer", "Selenium", "JUnit", "WordPress", "Power BI"],
  },
];

// The clickable "Skills" section: each role opens to show the tools behind it.
export const roles = [
  {
    title: "Frontend Developer",
    tools: [
      "React / Next.js",
      "JavaScript (ES6+) / TypeScript",
      "HTML5 / CSS3",
      "Tailwind CSS / Bootstrap",
      "Redux state management",
      "Responsive design",
      "Figma wireframes",
    ],
  },
  {
    title: "Backend Developer",
    tools: [
      "Node.js / Express",
      "REST APIs",
      "Routing & middleware",
      "MongoDB / MongoDB Atlas",
      "MySQL / SQL Server",
      "Firebase",
      "Strapi CMS",
    ],
  },
  {
    title: "Full Stack Developer",
    tools: [
      "MERN stack (MongoDB, Express, React, Node)",
      "Next.js full-stack apps",
      "Authentication with JWT",
      "Role-based access control",
      "Stripe payments",
      "Admin dashboards",
      "npm packages",
    ],
  },
  {
    title: "Python Developer",
    tools: [
      "Core Python & standard library",
      "Object-Oriented Programming (OOP)",
      "NumPy",
      "Pandas",
      "Database interaction",
      "Algorithms (e.g. Hungarian matching)",
      "Jupyter Notebook / Google Colab",
      "PyCharm",
    ],
  },
  {
    title: "Machine Learning & Data Science",
    tools: [
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "PySpark",
      "Classification & clustering",
      "Exploratory Data Analysis (EDA)",
      "Data cleaning & visualization",
    ],
  },
  {
    title: "Tools & Workflow",
    tools: [
      "VS Code / Visual Studio",
      "Git / GitHub",
      "PowerShell / Bash",
      "NetBeans / Eclipse",
      "npm / Vite",
      "Vercel / Netlify",
      "Postman / Insomnia",
      "JIRA",
    ],
  },
];

// In experience points, wrap words in **double stars** to bold them.
export const experience = [
  {
    period: "Apr 2026 – Now",
    role: "Software Engineer (Contract)",
    company: "TiketFix",
    place: "Toronto, ON",
    points: [
      "Helped build the flagship **Next.js platform**, one codebase powering the **internal CRM** and **client-facing legal and corporate portals**, including **authentication and role-based access control**.",
      "Built and shipped the company's **mobile app from the ground up** in **React Native and Expo**, launched on the **App Store and Google Play** and used by **hundreds of people daily**.",
      "Developed **REST API endpoints** across the case lifecycle, from ticket submission and case tracking to lawyer case selection, status updates and resolution.",
      "Built features including **region-based lawyer suggestions**, **CVOR point calculation**, plea deal tracking, **secure messaging**, notifications and an events calendar.",
      "Optimized data-heavy views serving **10K+ case records** with **server-side pagination**, faster database queries, **React memoization** and lazy loading, **significantly cutting load times**.",
    ],
  },
  {
    period: "Sep – Dec 2025",
    role: "Web Development Associate Intern",
    company: "Civiconnect",
    place: "Ontario, Canada",
    points: [
      "Built **Pancake**, a **full-stack productivity tracker** for a client, using **Next.js, Node.js and Strapi CMS**, with secure authentication, task and habit tracking and focus timers.",
      "Added **collaboration features**: tasks co-owned by multiple users, messaging, reminders, notifications and a **leaderboard**.",
      "Designed **Figma wireframes** and a **responsive data-visualization dashboard**.",
    ],
  },
  {
    period: "Jun – Dec 2025",
    role: "Web Developer & Designer (Contract)",
    company: "Green Schools Green Future",
    place: "Remote",
    points: [
      "Built and maintained the organization's **live WordPress/WooCommerce site**, and set up **Google Analytics and SEO** to improve search visibility.",
    ],
  },
  {
    period: "Aug 2024 – Jun 2026",
    role: "Lead Instructor & Code Tutor",
    company: "Code Ninjas",
    place: "Scarborough, ON",
    points: [
      "**Led coding and robotics classes** (Scratch, Python, C#, JavaScript) for **students aged 8–16**, **designed curricula** and **mentored junior instructors**.",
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
      "A platform that connects drivers and transportation companies with lawyers to dispute traffic tickets, in three steps: submit, connect, pay. I helped build the Next.js platform behind the internal CRM and the corporate and attorney portals, and built the mobile app from scratch, now on the App Store and Google Play with hundreds of daily users. Features I worked on include ticket submission and case tracking, plea deal tracking, region-based lawyer suggestions, CVOR point calculation, billing, secure messaging and an events calendar, plus speeding up views that serve 10K+ case records.",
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
    title: "YorkU Elective Planner",
    kind: "Course planner · Web app",
    year: "2026",
    description:
      "A Next.js app that finds York University electives that fit around a student's schedule, out of 6,400+ courses. A Puppeteer scraper signs in to York's course system to pull each term's timetables, and a parser turns them, cross-listings included, into structured JSON. Students upload a screenshot of their timetable, which is read with OCR (Tesseract.js) after some image cleanup, or import an .ics or CSV file, then drag over times they want to keep free. Every section is checked against their week, so only courses whose lectures, tutorials and labs all fit are shown, with filters for term, format, credits and subject, prerequisites picked out of course descriptions, and degree-requirement matching like BSc non-science.",
    tags: ["Next.js", "React", "Tailwind CSS", "Puppeteer", "Tesseract.js"],
    href: "",
    color: "peach",
    images: [
      { src: "/projects/elective-planner/timetable.png", label: "Your timetable", caption: "Timetable read from a screenshot, with times blocked off" },
      { src: "/projects/elective-planner/electives.png", label: "Electives that fit", caption: "Electives that fit the week, with term, format and credit filters" },
    ],
  },
  {
    title: "Pancake",
    kind: "Productivity app · Client work",
    year: "2025",
    description:
      "A full-stack productivity tracker built for a client at Civiconnect, with secure sign-in, tasks, habits and in-app focus timers. Users can co-own shared tasks, message each other and compete on a leaderboard, and a dashboard charts streaks and session history.",
    tags: ["Next.js", "Node.js", "Strapi", "Figma"],
    href: "",
    color: "maroon",
    images: [
      { src: "/projects/pancake/home.png", label: "Home", caption: "Home page: how it works and core features" },
      { src: "/projects/pancake/tasks.png", label: "Tasks & habits", caption: "Creating habits and completing tasks" },
      { src: "/projects/pancake/sessions.png", label: "Focus sessions", caption: "Pomodoro focus sessions and timer" },
    ],
  },
  {
    title: "Fashion Shop",
    kind: "E-commerce",
    year: "2025",
    description:
      "A full-stack MERN store with JWT authentication, Stripe checkout with webhooks to confirm payments, and order tracking. Shoppers get search, category and colour filters, price sorting, size and colour options, a live cart, a wishlist, reviews and ratings, a sale page and recommendations based on their cart history, with stock tracked per size and colour. A role-protected admin dashboard handles products with Cloudinary image uploads, order status, earnings and sales.",
    tags: ["React", "Redux", "Node.js", "Express", "MongoDB", "Stripe", "Cloudinary"],
    href: "",
    color: "peach",
    images: [
      { src: "/projects/fashion-shop/storefront.png", label: "Home", caption: "Storefront home page with new-season hero" },
      { src: "/projects/fashion-shop/catalogue.png", label: "Shop", caption: "Product grid with category, colour and price filters" },
      { src: "/projects/fashion-shop/sackpack.png", label: "Product", caption: "Product page with colours, sizes and add to cart" },
      { src: "/projects/fashion-shop/dashboard.png", label: "Admin dashboard", caption: "Admin dashboard: earnings, sales and recent orders" },
    ],
  },
  {
    title: "CampusLink",
    kind: "React Native app · Matching backend",
    year: "2024",
    description:
      "A cross-platform app that matches students by class gaps and interests, shaped by user research. A Python matching service scores every pair from interest and personality questionnaires, using weighted two-way scoring from published research, then runs the Hungarian algorithm for the optimal one-to-one matching. Benchmarked on 2,500 simulated users, it gave significantly better matches than a greedy approach. The app has study-partner and social modes, event planning, schedule sharing and profiles with a match score bar, with Firebase for sign-in and real-time messaging.",
    tags: ["React Native", "Python", "Hungarian algorithm", "Firebase", "Expo"],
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
    images: [
      { src: "/projects/green-schools/roadmap.png", label: "Project roadmap", caption: "Project roadmap timeline" },
      { src: "/projects/green-schools/donate.png", label: "Donations", caption: "Donation page with Stripe and live campaign progress" },
      { src: "/projects/green-schools/blog.png", label: "Blog", caption: "Blog and archive" },
    ],
  },
];
