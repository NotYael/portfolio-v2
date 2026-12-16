const about = {
  paragraphs: [
    "I'm Danyael, Yael for short. I studied Computer Science at UP Diliman and graduated in 2025. From January to November 2026 I was a junior software engineer on **Freelancer.com's Marketplace Quality team**, where I worked on **LLM-powered search** and on making checkout faster. Now I'm looking for **junior or associate software engineer roles**.",
    "I do my best work on the backend. On Urban Quest, which I co-founded and lead engineering for, I **own the Supabase backend**: the PostgreSQL schema, the row-level security policies and the **100+ pgTAP tests** that check them. I also **build most of the Expo app**, from group chat to profiles and onboarding, even though the frontend repo is my teammate's. Next I want to move toward **cloud engineering**. Away from work I keep up with tech and finance, read, and play video games.",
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
      "An app I built for myself to track expenses, goals, journal entries and reminders, plus an agent that looks for remote jobs every day and ranks them for me.",
    long: [
      "It's a Next.js and Supabase app with one user, me, and it keeps my finances, goals, journal, reminders and job search behind one login. Gemini handles quick entry in plain language, spending insights and budget questions. If a model is down or rate-limited, the request **falls back through a ranked list of models and then to rule-based answers**, so the features keep working anyway. Once a week a Vercel cron job sends me a **digest email** through Resend.",
      "The job agent is a Python program that **runs every day on GitHub Actions**. It pulls listings from public job boards, filters them by keyword and has **Gemini score each one against my résumé**. The best matches get saved to the Portal and sent to me on Telegram. The Portal also reads the agent's run log, so **I can see straight away when a run is late or has failed**.",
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
      "A social app for London built around activities. You join or start a small group going to the same thing, then sort out the details in group chat. I co-founded it, own the backend and build most of the app.",
    figures: [
      ["100+", "pgTAP tests on access rules"],
      ["38 → 84", "Playwright end-to-end tests"],
    ],
    long: [
      "There are two of us. I **designed the 16-table PostgreSQL schema** behind activities, groups, chat, profiles, connections and moderation, and **wrote the row-level security policies** that decide who can see what. I also wrote the SQL functions for joining a group and for connecting with someone after a meetup. **The privacy and safety rules live in the database itself**, which keeps contact details out of group chats and enforces blocking and reporting.",
      "In the Expo app I built profiles and onboarding, **group chat with replies, reactions, edits and unread counts**, and new designs for the Home, activity and Groups screens. I **grew the Playwright end-to-end suite from 38 to 84 tests** and built the marketing and waitlist site in Next.js.",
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
      "A website for C.A. Design House, an architecture firm in the Philippines. It shows the firm's projects, team and design process, and has a contact form for inquiries.",
    long: [
      "I built it in Next.js and TypeScript. It opens with an animated logo, then covers the firm's services, its **projects and team, each with its own detail page**, and a step-by-step look at its design process. When someone sends an inquiry, it's **saved in Supabase and Resend sends an email notification**.",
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
      "An IoT recycling project that pairs Arduino hardware with a web app. I built the web side and the bottle recognition.",
    long: [
      "My part was the web stack: a **React frontend** and a **Node.js and Express backend on PostgreSQL**. I also **hooked up the OpenAI API to recognise bottles** for the Arduino hardware.",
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
      "A model that guesses a book's genre from its summary. We tried Naive Bayes and Random Forest and compared them.",
    figures: [
      ["4,657", "Labelled summaries"],
      ["10", "Genres"],
      ["69.4%", "Test accuracy (Naive Bayes)"],
    ],
    long: [
      "My partner and I built this in Scikit-learn using **4,657 labelled book summaries across 10 genres**. The data is lopsided, with ten times as many thriller summaries as travel ones, so we gave the Random Forest **balanced class weights**. After tuning, Multinomial Naive Bayes got **69.4% on the held-out test set**, just ahead of the Random Forest at 68.3%.",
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
      "Marketplace Quality team. Moved the AI proposal writer off a fine-tuned model that was being retired, which **cut cost per request by about 85%**. Replaced 14 sequential browser calls in checkout with one backend endpoint, making it **33% faster on desktop and 41% on mobile** in benchmarks. Took an Elasticsearch query at 20× candidate volume from 47 s down to a **0.9 s median**. Shipped **68 production changes** with about 300 automated tests.",
    stack: ["Angular", "TypeScript", "PHP", "Symfony", "Python", "Elasticsearch"],
  },
  {
    id: "ucc",
    title: "Student Assistant",
    company: "the University Computer Center",
    dates: "Sep 2023 – Dec 2025",
    location: "UP Diliman",
    description:
      "Worked the Diliman Network (DILNET) helpdesk and helped keep the university's network services running.",
    stack: [],
  },
  {
    id: "60hz",
    title: "Software Developer Consultant",
    company: "60Hz BV",
    dates: "Apr – Jun 2025",
    location: "Remote, Netherlands",
    description:
      "Built an internal dashboard for running the company's operations, then worked on a React Native travel app.",
    stack: ["Angular", "TypeScript", "Flask", "PostgreSQL", "React Native", "MongoDB"],
  },
  {
    id: "enstack",
    title: "Engineering Intern",
    company: "Enstack Technologies",
    dates: "Jun – Aug 2024",
    location: "BGC, Taguig",
    description:
      "Fixed bugs and improved the UI. Built a sales report chart in Chart.js and a product report table, wrote an AWS Lambda function that transforms NinjaVan API responses, and added backend APIs for new features.",
    stack: ["Angular", "TypeScript", "Flask", "PostgreSQL", "AWS Lambda"],
  },
];

export { about, projects, experience };
