const about = {
  paragraphs: [
    "I'm Danyael (Yael), a software engineer and Computer Science graduate of the University of the Philippines Diliman (2025). From January to November 2026 I was a junior software engineer on the **Marketplace Quality team at Freelancer.com**, working on **LLM-powered search** and checkout performance. I'm now **open to junior and associate software engineer roles**.",
    "My strongest work is on the backend. On Urban Quest, where I'm co-founder and lead engineer, I **own the Supabase backend**: the PostgreSQL schema, the row-level security policies, and **more than 100 pgTAP tests** covering its access rules. I also **build most of the Expo app**, from group chat to profiles and onboarding, in a frontend repository my teammate owns. I'm working toward a role in **cloud engineering**. Outside work I follow technology and finance, read, and play video games.",
  ],
  facts: [
    ["Core stack", "TypeScript, Next.js, Supabase, PostgreSQL, Python"],
    ["Next focus", "Cloud engineering"],
    ["Education", "BS Computer Science, UP Diliman, 2025"],
  ],
};

// Newest first. `live: true` shows "In progress". In `long`, **phrase** renders in bold.
// `shots` are files in public/shots; the first one is the card's cover.
const projects = [
  {
    slug: "portal",
    title: "The Portal + Job Agent",
    live: true,
    role: "Personal project · built end to end",
    short:
      "A personal productivity platform for expenses, goals, journaling and reminders, paired with an automated agent that finds and ranks remote job openings every day.",
    long: [
      "A single-user Next.js and Supabase application that brings finances, goals, journaling, reminders and job search together behind one login. Gemini powers natural-language quick entry, spending insights and budget questions. Each AI request **falls back through a ranked list of models and then to rule-based responses**, so features keep working when a provider is unavailable. A scheduled Vercel job sends a **weekly email digest** through Resend.",
      "The job agent is a Python service that **runs daily on GitHub Actions**. It collects listings from public job boards, filters them by keyword, **scores each one against my resume with Gemini**, saves the strongest matches to the Portal and sends alerts through Telegram. The Portal reads the agent's run log to show its status, so **late or failed runs are visible at a glance**.",
    ],
    stack: ["Next.js", "Supabase", "Python", "Gemini API", "TypeScript", "GitHub Actions", "Resend"],
    repos: [["github.com/NotYael/the-portal", "https://github.com/NotYael/the-portal"]],
    shots: [
      "/shots/portal-1-home.webp",
      "/shots/portal-3-job-agent.webp",
      "/shots/portal-2-expenses.webp",
      "/shots/portal-4-digest.webp",
    ],
  },
  {
    slug: "urban-quest",
    title: "Urban Quest",
    live: true,
    role: "Co-founder & Lead Engineer · two-person team",
    short:
      "An activity-based social app for London: users join or start small groups heading to the same activity and coordinate in group chat. I'm co-founder and lead engineer: I own the backend and build most of the app.",
    figures: [
      ["100+", "pgTAP tests on access rules"],
      ["38 → 84", "Playwright end-to-end tests"],
    ],
    long: [
      "I co-founded Urban Quest and lead its engineering in a two-person team. I **designed the 16-table PostgreSQL schema** for activities, groups, chat, profiles, connections and moderation, **implemented row-level security** so users can reach only the data they are permitted to see, and wrote the SQL functions behind joining groups and connecting after a meetup. **Privacy and safety rules live in the database itself**: it keeps contact details out of group chats and enforces blocking and reporting.",
      "On the Expo client I delivered profiles and onboarding, **group chat with replies, reactions, edits and unread counts**, and redesigns of the Home, activity and Groups screens. I also **expanded the Playwright end-to-end suite from 38 to 84 tests** and built the marketing and waitlist site in Next.js.",
    ],
    stack: ["React Native", "Expo", "Supabase", "PostgreSQL", "TypeScript", "Playwright", "Next.js"],
    shots: [
      "/shots/urban-quest-0-app.webp",
      "/shots/urban-quest-5-app-chat.webp",
      "/shots/urban-quest-1-site-hero.webp",
      "/shots/urban-quest-2-site-how.webp",
      "/shots/urban-quest-3-site-company.webp",
      "/shots/urban-quest-4-site-join.webp",
    ],
  },
  {
    slug: "ca-design-house",
    title: "CA Design House",
    live: true,
    role: "Client project · developer",
    short:
      "A website for a Philippine architecture firm presenting its projects, team and design process, with a contact form that records inquiries and sends email notifications.",
    long: [
      "Developed in Next.js and TypeScript for C.A. Design House. The site includes an animated logo introduction, a services overview, **project and team pages with dedicated detail views**, and a walkthrough of the firm's design process. Inquiries from the contact form are **stored in Supabase and trigger email notifications through Resend**.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Resend"],
    shots: ["/shots/ca-design-house-1-home.webp"],
  },
  {
    slug: "ecoloop",
    title: "EcoLoop",
    live: false,
    role: "UP CS IoT Cup entry · I built the web stack",
    short:
      "An IoT recycling project that pairs Arduino hardware with a web platform. I built the full web stack and the AI-based bottle recognition.",
    long: [
      "I developed the **React frontend** and a **Node.js and Express backend on PostgreSQL**, and **integrated the OpenAI API to recognise bottles** for the project's Arduino hardware.",
    ],
    stack: ["React", "Express.js", "Node.js", "PostgreSQL", "OpenAI API", "Arduino"],
    repos: [
      ["Frontend", "https://github.com/NotYael/iot-frontend"],
      ["Backend", "https://github.com/NotYael/iot-backend"],
    ],
    shots: ["/shots/ecoloop-1-login.webp", "/shots/ecoloop-2-points.webp"],
  },
  {
    slug: "book-classifier",
    title: "Book Genre Classifier",
    live: false,
    role: "Academic project · built with a partner",
    short:
      "A text-classification model that predicts a book's genre from its summary, comparing Naive Bayes and Random Forest approaches.",
    figures: [
      ["4,657", "Labelled summaries"],
      ["10", "Genres"],
      ["69.4%", "Test accuracy (Naive Bayes)"],
    ],
    long: [
      "Built with a partner in Scikit-learn on a labelled dataset of **4,657 book summaries across 10 genres**. The data is heavily imbalanced, with ten times as many thriller summaries as travel, so the Random Forest used **balanced class weights**. After tuning, Multinomial Naive Bayes reached **69.4% accuracy on the held-out test set**, slightly ahead of the Random Forest at 68.3%.",
    ],
    stack: ["Python", "Scikit-learn", "Naive Bayes", "Random Forest"],
    repos: [["github.com/NotYael/book-classifier-ml", "https://github.com/NotYael/book-classifier-ml"]],
    shots: [
      "/shots/book-classifier-genres.webp",
      "/shots/book-classifier-models.webp",
      "/shots/book-classifier-confusion.webp",
    ],
  },
];

const experience = [
  {
    id: "freelancer",
    title: "Junior Software Engineer",
    company: "Freelancer.com",
    dates: "Jan – Nov 2026",
    location: "BGC, Taguig",
    description:
      "Marketplace Quality team. Moved the AI proposal writer off a retiring fine-tuned model, **cutting cost per request by about 85%**; replaced 14 sequential browser calls in checkout with one backend endpoint, benchmarked **33% faster on desktop and 41% on mobile**; and cut an Elasticsearch query at 20× candidate volume from 47 s to a **0.9 s median**. Shipped **68 production changes** with about 300 automated tests.",
    stack: ["Angular", "TypeScript", "PHP", "Symfony", "Python", "Elasticsearch"],
  },
  {
    id: "ucc",
    title: "Student Assistant",
    company: "the University Computer Center",
    dates: "Sep 2023 – Dec 2025",
    location: "UP Diliman",
    description:
      "Supported the Diliman Network (DILNET) Helpdesk and helped maintain the reliability of the university's network services.",
    stack: [],
  },
  {
    id: "60hz",
    title: "Software Developer Consultant",
    company: "60Hz BV",
    dates: "Apr – Jun 2025",
    location: "Remote, Netherlands",
    description:
      "Built an internal dashboard for company operations, then contributed remotely to the development of a React Native travel app.",
    stack: ["Angular", "TypeScript", "Flask", "PostgreSQL", "React Native", "MongoDB"],
  },
  {
    id: "enstack",
    title: "Engineering Intern",
    company: "Enstack Technologies",
    dates: "Jun – Aug 2024",
    location: "BGC, Taguig",
    description:
      "Resolved application defects and improved the UI and user experience. Built a sales report chart in Chart.js and a product report table, developed an AWS Lambda function to transform NinjaVan API responses, and implemented backend APIs for new features.",
    stack: ["Angular", "TypeScript", "Flask", "PostgreSQL", "AWS Lambda"],
  },
];

export { about, projects, experience };
