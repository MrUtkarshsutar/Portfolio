export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
];

export const profile = {
  name: "Utkarsh Sutar",
  title: "Computer Science Student",
  headline:
    "A Computer Science student passionate about building scalable web applications, mastering Data Structures and Algorithms, and designing user-focused digital experiences.",
  status: "Available for opportunities",
  email: "sutarutkarsh53@gmail.com",
  github: "https://github.com/MrUtkarshsutar",
  linkedin: "https://linkedin.com/in/utkarsh-sutar-6254572a2",
  focusTags: [
    "Full Stack Web Dev",
    "Java and DSA",
    "React Apps",
    "Database Design",
    "REST API Architecture",
  ],
};

export const about = {
  eyebrow: "About Me",
  title: "Transforming ideas into functional code",
  body: [
    "I am a Computer Science student with a strong interest in software engineering, web development, and problem-solving. My technical journey started with programming fundamentals and gradually evolved into building full-stack applications using modern technologies.",
    "I enjoy transforming ideas into functional software products while continuously improving my understanding of algorithms, system design, and development best practices. Great software is built through consistency, curiosity, and continuous learning.",
  ],
};

export const journey = [
  {
    id: "school",
    label: "Sch",
    title: "Schooling and foundations",
    description:
      "Built core mathematical abilities, scientific inquiry, and early familiarity with computer systems.",
  },
  {
    id: "cs",
    label: "CS",
    title: "Computer Science coursework",
    description:
      "Studied core CS pillars including operating systems, computer architecture, DBMS, and software engineering practices.",
  },
  {
    id: "dsa",
    label: "DSA",
    title: "Algorithms and problem solving",
    description:
      "Focused on Java programming, data structures, algorithms, and optimization-minded problem solving.",
  },
  {
    id: "webdev",
    label: "Dev",
    title: "Web development studies",
    description:
      "Built responsive frontend interfaces, React applications, server logic with Node.js and Express, and relational database structures.",
  },
  {
    id: "internship",
    label: "Int",
    title: "Software development internship",
    description:
      "Contributed to real software systems, collaborated in team environments, implemented features, tested components, and used Git workflows.",
  },
  {
    id: "swe",
    label: "SWE",
    title: "Future software engineer",
    description:
      "Aiming to write performant, clean applications and design robust services that solve meaningful engineering problems.",
  },
];

export const skillCategories = [
  {
    title: "Programming Languages",
    code: "<code/>",
    accent: "text-cyan-300",
    skills: ["Java", "JavaScript", "Python", "C Language"],
  },
  {
    title: "Frontend Dev",
    code: "<ui/>",
    accent: "text-violet-300",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript ES6+", "React.js", "Responsive Layouts"],
  },
  {
    title: "Backend and APIs",
    code: "<api/>",
    accent: "text-amber-300",
    skills: ["Node.js", "Express.js", "RESTful APIs"],
  },
  {
    title: "Databases",
    code: "<db/>",
    accent: "text-emerald-300",
    skills: ["MySQL", "PostgreSQL", "Firebase Firestore", "SQL Queries"],
  },
  {
    title: "Tools and Environment",
    code: "<env/>",
    accent: "text-rose-300",
    skills: ["Git", "GitHub", "VS Code", "Firebase Auth"],
  },
  {
    title: "CS Core Concepts",
    code: "<theory/>",
    accent: "text-sky-300",
    skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Software Engineering", "Computer Networks"],
  },
];

export const learningTimeline = {
  completed: [
    "HTML / CSS / JS",
    "Java programming foundations",
    "SQL and Git/GitHub",
    "React fundamentals",
  ],
  current: [
    { label: "Advanced React and architecture", progress: 75 },
    { label: "Node.js / Express and APIs", progress: 60 },
    { label: "PostgreSQL and database design", progress: 40 },
  ],
  future: [
    "Cloud computing with AWS or GCP",
    "DevOps and containerization",
    "Microservices and system design",
    "AI integration and LLM APIs",
  ],
};

export const projects = [
  {
    id: "flatmate",
    title: "Flatmate",
    stack: "React, Node.js, Express, MongoDB",
    accent: "emerald",
    description:
      "A flatmate and shared accommodation platform with listings, search, authentication, chat, dashboards, and a deal-locking workflow for safer room sharing.",
    detail: "Full-stack platform",
    image: "/project-images/flatmate-hero.png",
  },
  {
    id: "engiworld",
    title: "EngiWorld",
    stack: "React, Vite, Express",
    accent: "cyan",
    description:
      "A student-focused engineering platform for branches, cutoffs, roadmaps, syllabi, notes, PYQs, internships, and placement resources.",
    action: "Simulate app flow",
    repo: "https://github.com/MrUtkarshsutar/EngiWorld",
    image: "/project-images/engiworld-preview.png",
  },
  {
    id: "jarvis",
    title: "Sara AI Assistant",
    stack: "Python, Ollama, Whisper",
    accent: "violet",
    description:
      "An offline Windows voice assistant with wake word detection, local AI chat, app launching, reminders, notes, clipboard history, Pomodoro mode, and system controls.",
    detail: "AI assistant",
    image: "",
  },
  {
    id: "movie",
    title: "Movie System",
    stack: "React and Vite",
    accent: "amber",
    description:
      "A React movie browsing interface with reusable movie cards, modern UI structure, and Vite-powered development workflow.",
    detail: "Entertainment UI",
    image: "/project-images/movie-hero.png",
  },
  {
    id: "scheduler",
    title: "Scheduling System",
    stack: "Python and SQLite",
    accent: "violet",
    description:
      "An intelligent timetable generation system designed to automate academic schedules, allocate classrooms and teachers, and solve constraint conflicts.",
    detail: "Algorithmic engine",
    image: "",
  },
  {
    id: "chat",
    title: "Chat Application",
    stack: "HTML, CSS, JavaScript",
    accent: "cyan",
    description:
      "A lightweight browser-based chat interface prototype focused on conversation layout, message UI, and frontend interaction patterns.",
    detail: "Frontend prototype",
    image: "",
  },
  {
    id: "spotify",
    title: "Spotify Clone",
    stack: "HTML and CSS",
    accent: "emerald",
    description:
      "A music player UI clone with playlist cards, sidebar navigation, media controls, album artwork, and responsive layout practice.",
    detail: "UI clone",
    image: "/project-images/spotify-card.jpeg",
  },
  {
    id: "todo",
    title: "To-do App",
    stack: "HTML, CSS, JavaScript",
    accent: "amber",
    description:
      "A task management app for adding, organizing, and updating daily tasks with simple JavaScript state and a clean browser UI.",
    detail: "Productivity tool",
    image: "",
  },
  {
    id: "utkarshweb",
    title: "UtkarshWeb eCommerce",
    stack: "HTML, CSS, JavaScript",
    accent: "violet",
    description:
      "A responsive eCommerce website practice project with product grids, banners, category sections, newsletter UI, and mobile-friendly layouts.",
    detail: "eCommerce UI",
    image: "/project-images/utkarshweb-desktop.png",
  },
  {
    id: "hover",
    title: "Hover Effects Lab",
    stack: "HTML and CSS",
    accent: "cyan",
    description:
      "A focused CSS mini project exploring hover states, transitions, transforms, and interactive visual effects for web UI polish.",
    detail: "CSS interaction lab",
    image: "",
  },
  {
    id: "agentlab",
    title: "Agent Orchestrator Lab",
    stack: "JavaScript",
    accent: "violet",
    description:
      "A JavaScript experiment with orchestrator and specialized agent modules for coordinating task-specific logic across multiple agents.",
    detail: "JavaScript architecture",
    image: "",
  },
  {
    id: "portfolio",
    title: "Developer Portfolio",
    stack: "React and Tailwind",
    accent: "amber",
    description:
      "An interactive portfolio featuring a mock CLI, journey map, dynamic skill metrics, and visual simulators showcasing frontend engineering.",
    detail: "Self-referenced",
    image: "",
  },
];

export const terminalCommands = {
  help: {
    title: "Available commands",
    lines: [
      "whoami - display background info",
      "skills - display technical stack",
      "projects - display featured projects",
      "journey - print milestones",
      "clear - clear console output",
      "help - display this menu",
    ],
  },
  whoami: {
    title: "Utkarsh Sutar - aspiring software engineer",
    lines: [
      "Computer Science student focusing on web systems, design patterns, and scalable engineering.",
      "Currently strengthening Data Structures, Algorithms, React, APIs, and database design.",
    ],
  },
  skills: {
    title: "Technical skills matrix",
    lines: [
      "Languages: Java, JavaScript, Python, C",
      "Frontend: HTML5, CSS3, React.js, Tailwind CSS",
      "Backend: Node.js, Express.js, REST APIs",
      "Databases: MySQL, PostgreSQL, SQL, Firebase",
      "Tools: Git, GitHub, VS Code",
    ],
  },
  projects: {
    title: "Featured projects",
    lines: [
      "Flatmate: full-stack accommodation and flatmate matching platform.",
      "EngiWorld: engineering resource platform built with React and Express.",
      "Sara AI Assistant: offline Python voice assistant with local AI capabilities.",
      "Movie System, Spotify Clone, To-do App, Chat Application, and UI practice projects.",
    ],
  },
  journey: {
    title: "Journey landmarks",
    lines: [
      "1. School academic foundations",
      "2. Computer Science coursework",
      "3. DSA core practice",
      "4. Web development systems",
      "5. Software development internship",
      "6. Software engineer goal",
    ],
  },
};

export const githubStats = [
  { label: "Total Commits", value: "482" },
  { label: "Current Streak", value: "18 days", accent: "text-emerald-300" },
  { label: "Longest Streak", value: "45 days", accent: "text-violet-300" },
  { label: "Pull Requests", value: "32", accent: "text-cyan-300" },
];

export const repositories = [
  {
    name: "EngiWorld",
    url: "https://github.com/MrUtkarshsutar/EngiWorld",
    language: "React",
    description: "Centralized educational academic resource hub website for engineering students.",
    stars: 12,
    forks: 4,
    commits: "42 commits this week",
    accent: "text-cyan-300",
  },
  {
    name: "SynergyBotProject",
    url: "https://github.com/MrUtkarshsutar/SynergyBotProject",
    language: "Java",
    description: "Java chatbot logic simulator for prompt responses and schedules.",
    stars: 5,
    forks: 1,
    commits: "18 commits this week",
    accent: "text-violet-300",
  },
];

export const philosophy = [
  {
    title: "Development Philosophy",
    body: [
      '"I believe great software is built through consistency, curiosity, and continuous improvement."',
      "Every project represents an opportunity to learn something new, solve a real-world problem, reinforce technical foundations, and deliver excellent end-user experiences.",
    ],
  },
  {
    title: "Why Work With Me?",
    points: [
      "Problem solving mindset",
      "Rapid, in-depth learner",
      "Committed team player",
      "Quality-oriented focus",
    ],
  },
];
