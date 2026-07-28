export type Project = {
  name: string;
  summary: string;
  period: string;
  bullets: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  github: string;
  featured?: boolean;
  /** How the project image should sit in the media frame */
  mediaFit?: "cover" | "contain";
};

export type SocialLink = {
  label: string;
  href: string;
  kind: "email" | "github" | "linkedin" | "phone";
};

export type ExperienceRole = {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
};

export type Involvement = {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
};

export const profile = {
  name: "Mohan Padda",
  shortName: "MP",
  roles: [
    "Computer Science Student",
    "Full-Stack Developer",
    "Deployment Specialist",
  ] as const,
  headline:
    "Computer Science student at UTM building full-stack products and deploying AI systems in the field.",
  location: "Brampton / Mississauga, ON",
  education: {
    school: "University of Toronto Mississauga",
    degree: "Honours Bachelor of Science | Computer Science (In Progress)",
    period: "September 2025 – June 2029",
  },
};

export const navigation = [
  "about",
  "work",
  "skills",
  "experience",
  "contact",
] as const;

export const terminalCommands = [
  {
    command: "whoami",
    lines: ["Mohan Padda", "Computer Science student and builder."],
  },
  {
    command: "education",
    lines: [
      profile.education.school,
      profile.education.degree,
      profile.education.period,
    ],
  },
  {
    command: "focus",
    lines: [
      "Full-stack development",
      "AI-powered systems",
      "Software engineering",
    ],
  },
] as const;

export const aboutFacts = [
  "Honours BSc Computer Science at University of Toronto Mississauga (In Progress).",
  "Deployment Specialist at Yobo AI — shipped AI ordering systems to 15+ restaurants.",
  "Building VinylHub, a full-stack social platform for vinyl collectors.",
  "President of Chess Club (2021–2025), organizing 20+ school-wide events.",
] as const;

export const projects: Project[] = [
  {
    name: "VinylHub",
    summary:
      "A full-stack social platform for vinyl collectors with tracking, discovery, and community features.",
    period: "July 2026 – Present",
    bullets: [
      "Built a full-stack social platform for vinyl collectors with tracking, discovery, and community features.",
      "Integrated Discogs and Spotify APIs to surface album metadata, market values, and cover art.",
      "Implemented collection valuation, purchase tracking, and profit/loss analytics.",
      "Designed a responsive UI using Next.js, React, TypeScript, and Tailwind CSS.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Discogs API",
      "Spotify API",
    ],
    image: "/images/vinylhub.png",
    imageAlt: "VinylHub app mark — vinyl disc and chat bubble with orbiting nodes",
    github: "https://github.com/MohanPadda07",
    featured: true,
    mediaFit: "contain",
  },
  {
    name: "Atlas",
    summary:
      "An AI-powered desktop task manager supporting natural language and voice input, synced with Google Calendar.",
    period: "June 2025 – September 2025",
    bullets: [
      "Developed an AI-powered desktop task manager supporting natural language and voice input.",
      "Synced tasks with Google Calendar in real time using OAuth 2.0 and the Calendar API.",
      "Implemented recurring tasks, stack-based undo/redo, and persistent JSON storage with backups.",
      "Designed a modular OOP architecture separating GUI, assistant, storage, and calendar services.",
    ],
    technologies: [
      "Python",
      "CustomTkinter",
      "Google Calendar API",
      "OAuth 2.0",
      "JSON",
    ],
    image: "/images/atlas.png",
    imageAlt: "Abstract calendar forms linked by a blue sound wave",
    github: "https://github.com/MohanPadda07",
  },
  {
    name: "Wizard Hunt",
    summary:
      "A 2D action game with enemy AI, escalating difficulty, real-time combat, and a complete OOP game-state system.",
    period: "November 2024 – January 2025",
    bullets: [
      "Developed a 2D action game with 5 difficulty levels, enemy AI, and real-time combat mechanics.",
      "Designed an OOP architecture for player, enemy, projectile, collision, and game-state management.",
      "Implemented randomized enemy spawning, health scaling, projectile physics, and collision detection.",
      "Integrated sprite animation, sound, and interactive menus for a polished gameplay experience.",
    ],
    technologies: ["Java", "Processing", "Object-Oriented Programming"],
    image: "/images/wizard-hunt.png",
    imageAlt: "Wizard Hunt title art — two wizards dueling under a crimson sky",
    github: "https://github.com/MohanPadda07",
    mediaFit: "cover",
  },
];

export const skills = [
  ["Languages", "Java", "Python", "TypeScript", "JavaScript", "C#", "Lua", "SQL"],
  ["Frameworks", "React", "Next.js", "Node.js", "Tailwind CSS", "CustomTkinter"],
  ["Databases", "PostgreSQL", "Supabase"],
  [
    "Concepts",
    "Data Structures & Algorithms",
    "Authentication",
    "CRUD Operations",
    "JSON",
    "Asynchronous Programming",
  ],
  [
    "Soft Skills",
    "Problem Solving",
    "Teamwork",
    "Communication",
    "Leadership",
    "Adaptability",
    "Time Management",
  ],
] as const;

export const skillOrbit = [
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "Java",
  "Node.js",
  "Supabase",
  "PostgreSQL",
  "Tailwind",
  "SQL",
  "OAuth",
  "Lua",
] as const;

export const experience: ExperienceRole = {
  role: "Deployment Specialist",
  company: "Yobo AI",
  period: "June 2025 – January 2026",
  location: "Brampton, ON",
  highlights: [
    "Deployed AI-powered ordering systems for 15+ restaurants by configuring, testing, and validating hardware and software before launch.",
    "Improved AI ordering accuracy by optimizing and validating 100+ digital menu items used for model training.",
    "Delivered 3-5 client deployments per week by streamlining installation, configuration, and testing workflows.",
    "Reduced deployment delays by collaborating with developers and technicians to resolve hardware and software issues.",
    "Ensured successful client adoption by providing on-site support, training, and post-deployment troubleshooting.",
  ],
};

export const involvement: Involvement[] = [
  {
    role: "President",
    organization: "Chess Club",
    period: "September 2021 – June 2025",
    location: "Brampton, ON",
    highlights: [
      "Grew tournament participation by organizing 20+ school-wide events and competitions.",
      "Expanded competitive reach by leading inter-school matches involving 10+ schools.",
      "Increased member turnout by streamlining scheduling and event logistics.",
    ],
  },
  {
    role: "Team Member",
    organization: "Vaisakhi Celebration",
    period: "September 2023 – June 2024",
    location: "Brampton, ON",
    highlights: [
      "Prepared and served 500+ meals while supporting a cultural celebration attended by 100+ community members.",
      "Promoted awareness of Sikh traditions and values by engaging with attendees throughout the event.",
      "Coordinated cooking, event setup, logistics, and attendee assistance to ensure smooth event operations.",
    ],
  },
];

export const socials: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:mohanpadda2007@gmail.com",
    kind: "email",
  },
  {
    label: "GitHub",
    href: "https://github.com/MohanPadda07",
    kind: "github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/mohanpadda",
    kind: "linkedin",
  },
  {
    label: "Call",
    href: "tel:+14379992804",
    kind: "phone",
  },
];
