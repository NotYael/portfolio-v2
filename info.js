const about = {
  title: "Nice to meet you!",
  description:
    "My name is Danyael, but feel free to call me Yael. I am a 4th year Computer Science student from the University of the Philippines Diliman. I am a full-stack developer with a passion for creating well designed and functional applications. I am also a tech and finance enthusiast. I love playing video games, watching movies and series, and reading books in my spare time. Currently, I am studying to become a Cloud Engineer.",
};

// Newest first. `in_progress: true` shows an "In progress" badge on the card and modal.
const projects = [
  {
    id: 1,
    title: "The Portal + Job Agent",
    in_progress: true,
    short_description:
      "A private all-in-one workspace for my expenses, goals, journal and reminders, fed by a Python job agent that finds and scores remote job openings for me every day.",
    long_description:
      "The Portal is a single-user web app that brings my expenses, goals, journal, reminders and job search together behind one login. It runs on Next.js and Supabase, with Gemini handling quick-add parsing, spending insights and questions about my budget. Each AI call tries several models in order and falls back to rule-based answers when they are unavailable. A Vercel cron job emails me a weekly digest through Resend. The job agent is a Python bot that runs daily on GitHub Actions: it pulls remote jobs from free job boards, filters them by keyword, has Gemini score each one against my resume, saves the best matches to the Portal and pings me on Telegram. The Portal shows the bot's live status from its run log, so I can tell when it is late or failing.",
    image_link: "/me.jpg",
    other_images: [],
    repository_link: {
      status: "public",
      links: ["https://github.com/NotYael/the-portal.git"],
    },
    technologies: [
      "Next.js",
      "Supabase",
      "Python",
      "Gemini API",
      "TypeScript",
      "GitHub Actions",
      "Resend",
    ],
  },
  {
    id: 2,
    title: "Urban Quest",
    in_progress: true,
    short_description:
      "A social app for London built around activities: pick something to do, join or start a small group going to it and chat before you meet. I own the Supabase backend and built most of the recent app features.",
    long_description:
      "Urban Quest is a two-person build. I own the backend: I designed the Postgres schema for activities, groups, chat, profiles, connections and moderation, wrote row-level security so people only see what they are allowed to, and wrote the SQL functions behind joining groups and connecting after meeting. The database also keeps contact details out of group chats and enforces blocking and reporting. Over 100 pgTAP tests cover these access rules. In the Expo app I built profiles and onboarding, group chat with replies, reactions, edits and unread counts, and redesigned the Home, activity and Groups screens. I also grew the Playwright end-to-end suite from 38 tests to 84. Separately, I built the promo and waitlist site in Next.js.",
    image_link: "/me.jpg",
    other_images: [],
    repository_link: {
      status: "Private",
    },
    technologies: [
      "React Native",
      "Supabase",
      "PostgreSQL",
      "Expo",
      "TypeScript",
      "Playwright",
      "Next.js",
    ],
  },
  {
    id: 3,
    title: "CA Design House",
    in_progress: true,
    short_description:
      "A website for an architecture firm in the Philippines, with pages for the firm's projects, team and design process, and a contact form that stores inquiries and sends email notifications.",
    long_description:
      "I am building the website for C.A. Design House, an architecture firm in the Philippines. It is built with Next.js and includes an animated logo intro, a services overview, project and team pages with their own detail pages, a page walking through the firm's design process, and a contact form. Inquiries from the form are saved to Supabase and trigger email notifications through Resend.",
    image_link: "/me.jpg",
    other_images: [],
    repository_link: {
      status: "Private",
    },
    technologies: ["Next.js", "TypeScript", "Supabase", "Resend"],
  },
  {
    id: 4,
    title: "EcoLoop Website",
    short_description:
      "For this project, I built the frontend using ReactJS and the backend using Express.js and Node.js, which connected to a PostgreSQL database. Additionally, I incorporated the OpenAI API to implement a bottle recognition feature for our Arduino.",
    long_description: "Description 2",
    image_link: "/me.jpg",
    // Screenshots for the modal carousel, e.g. ["/ecoloop-1.png", "/ecoloop-2.png"]
    other_images: [],
    repository_link: {
      status: "public",
      links: [
        "https://github.com/NotYael/iot-frontend.git",
        "https://github.com/NotYael/iot-backend.git",
      ],
    },
    technologies: [
      "React",
      "Express.js",
      "Node.js",
      "PostgreSQL",
      "OpenAI API",
      "Arduino",
    ],
  },
  {
    id: 5,
    title: "ICT Database System",
    short_description:
      "My group and I developed a centralized database system to track ICT resources across the university. This included implementing Google Mail login for authentication and designing distinct user and administrator interfaces. I also resolved database data retrieval issues.",
    long_description: "Description 2",
    image_link: "/me.jpg",
    // Screenshots for the modal carousel, e.g. ["/ecoloop-1.png", "/ecoloop-2.png"]
    other_images: [],
    repository_link: {
      status: "Private",
    },
    technologies: ["HTML", "PHP", "JavaScript"],
  },
  {
    id: 6,
    title: "Book Classification Machine Learning Model",
    short_description:
      "My partner and I developed a machine learning model to classify book summaries using a labeled dataset of 4,656 summaries across 10 genres. The model utilized both Multinomial Naive Bayes and Random Forest classifiers built with Scikit-learn.",
    long_description: "Description 2",
    image_link: "/me.jpg",
    // Screenshots for the modal carousel, e.g. ["/ecoloop-1.png", "/ecoloop-2.png"]
    other_images: [],
    repository_link: {
      status: "public",
      links: ["https://github.com/NotYael/book-classifier-ml.git"],
    },
    technologies: [
      "Python",
      "Scikit-learn",
      "Naive Bayes",
      "Random Forest",
    ],
  },
];

const experience = [
  {
    id: 0,
    title: "Junior Software Engineer",
    company: "FREELANCER.COM",
    date: "January 2026 - Present",
    location: "Bonifacio Global City, Taguig City",
    description:
      "Currently working with the Marketplace Quality Team on the incorporating LLM search into the platform.",
    technologies: [
      "Angular",
      "PHP",
      "Python",
      "PostgreSQL",
    ],
  },
  {
    id: 1,
    title: "Software Developer Consultant",
    company: "60Hz BV.",
    date: "April - June 2025",
    location: "Spijkerstraat, The Netherlands",
    description:
      "Worked on a backend dashboard for the company's operations. Currently, I am working on a Travel Mobile App utilizing React Native, contributing to its development and functionality from a remote setting.",
    technologies: [
      "Angular",
      "TypeScript",
      "Flask",
      "PostgreSQL",
      "React Native",
      "MongoDB",
    ],
  },
  {
    id: 2,
    title: "Engineering Intern",
    company: "Enstack Technologies Inc.",
    date: "June - August 2024",
    location: "Bonifacio Global City, Taguig City",
    description:
      "During my internship, I actively resolved application bugs and significantly enhanced the user interface and experience. My contributions included building a sales report graph using Chart.js and a product report table. I also developed an AWS Lambda function to modify responses from the NinjaVan API and was responsible for developing and integrating backend APIs to support various application features.",
    technologies: ["Angular", "TypeScript", "Flask", "PostgreSQL"],
  },
  {
    id: 3,
    title: "Student Assistant",
    company: "University Computer Center",
    date: "September 2023 - December 2025",
    location: "University of the Philippines Diliman, Quezon City",
    description:
      "As a student assistant, I play a crucial role in assisting with the operations of the Diliman Network (DILNET) Helpdesk. My responsibilities also encompass maintaining the overall reliability of the university's networks.",
    technologies: [],
  },
];

export { about, projects, experience };
