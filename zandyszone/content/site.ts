// All portfolio content, taken from README.md (section 18 JSON + live/spec text).
// Fields set to null are still missing: the UI hides them until they are filled in.

export const identity = {
  name: 'Sandhiya SL',
  firstName: 'Sandhiya',
  nickname: 'Zandy',
  brand: "Zandy's Zone",
  role: 'Computer Science and Engineering student',
  philosophy: 'Learning. Breaking. Building.',
  focus: 'AI × Full Stack × Web',
  closingLine: 'Made by a CS student who learns by building.',
};

// ───────────── About page ─────────────
// Text marked "Placeholder" is stand-in copy for you to replace.

export const about = {
  // Typed on the intro screen; the name gets the shiny treatment.
  greeting: 'Hello there,',
  introPrefix: 'this is ',
  introName: 'Sandhiya',
  introSuffix: '.',
  intro:
    "I'm a computer science student who got hooked on software and hasn't looked back. Right now I'm exploring AI and full-stack web development, and I learn the way I always have: by building small things, breaking them, fixing them, and sometimes starting again from scratch.",
};

export const academics = {
  heading: 'Final Year Bachelor of Engineering',
  degree: 'B.E. Computer Science and Engineering',
  year: 'Final year',
  college: 'Jeppiaar Engineering College, Chennai',
  cgpa: '9.0 / 10',
  cgpaNote: 'up to 6th semester',
  // What you learned and did during college: each item is shown with its photo
  // (drop the photo files into /public with these names).
  highlights: [
    { title: 'Placeholder: a subject that clicked', text: 'Placeholder: one or two lines on a course or topic you enjoyed and what it taught you.', photo: '/academics-1.jpg' },
    { title: 'Placeholder: a college project', text: 'Placeholder: a project, paper or lab work you are proud of, in a sentence or two.', photo: '/academics-2.jpg' },
    { title: 'Placeholder: clubs and events', text: 'Placeholder: symposiums, hackathons, clubs or events you took part in or helped run.', photo: '/academics-3.jpg' },
    { title: 'Placeholder: self-learning', text: 'Placeholder: things you picked up on your own alongside the syllabus.', photo: '/academics-4.jpg' },
  ],
};

export type Experience = {
  org: string;
  role: string;
  dates: string;
  points: string[];
  platforms?: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    org: 'Youth United Council of India (YUCI)',
    role: 'Web Development Intern',
    dates: 'Jul 2026 – Present',
    points: [
      'Developed and maintained production web applications using Next.js and React.js across four major platforms.',
      'Implemented responsive web interfaces and email integrations, while managing domain configuration, hosting, server connectivity, and production deployment to keep the sites reliable and available.',
    ],
    platforms: [
      'Youth United Festival 2026',
      'YUCI Organization',
      'World Youth Book of Records',
      "Asia's University Ranking",
    ],
    tech: ['Next.js', 'React.js', 'Responsive UI', 'Email integrations', 'Hosting', 'Production deployment'],
  },
  {
    org: 'NeuroStack',
    role: 'SDE I Intern',
    dates: 'Mar 2026 – Jul 2026',
    points: [
      'Developed and deployed client-facing web applications using Next.js and Three.js, contributing to frontend implementation, animations, and production deployment.',
      'Built and deployed a complete serverless application using AWS Lambda and API Gateway, integrating DynamoDB, S3, and Cognito for data storage, file management, and authentication.',
    ],
    tech: ['Next.js', 'Three.js', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'Cognito'],
  },
];

export type Project = {
  id: string;
  title: string;
  kind: string;
  blurb: string;
  detail: string;
  tech: string[];
  live: string;
  repo: string | null; // GitHub repository; null shows "coming soon"
  readme: string | null; // the README itself (e.g. …/blob/main/README.md); null shows "coming soon"
  image: string;
};

// Order follows the live site: DevCouncil (the featured "boss mission") first.
export const projects: Project[] = [
  {
    id: 'devcouncil',
    title: 'DevCouncil AI',
    kind: 'Multi-agent AI engineering team',
    blurb:
      'Specialised agents review a GitHub repository for architecture, security and code quality, then reach a consensus. Findings stream back as they happen, with Bandit running the security pass.',
    detail:
      'A multi-agent AI system where specialised agents analyse GitHub repositories for architecture, security, and code quality, using real-time SSE communication, Bandit-based security analysis, and consensus-driven decision making.',
    tech: ['Next.js', 'FastAPI', 'Groq / Llama-3.3-70B', 'PostgreSQL', 'Bandit', 'SSE'],
    live: 'https://dev-council-ai.netlify.app',
    repo: null, // ⚠ missing
    readme: null, // ⚠ missing
    image: '/dev-council.png',
  },
  {
    id: 'neurocopilot',
    title: 'NeuroCopilot',
    kind: 'AI-powered RAG chatbot',
    blurb:
      'Answers from a knowledge base instead of from memory. Questions are embedded and matched against a FAISS index, and Groq writes the reply from whichever passages come back.',
    detail:
      'A RAG-based chatbot using a Groq LLM with vector search (FAISS) and a FastAPI backend for context-aware, retrieval-augmented responses.',
    tech: ['Next.js', 'FastAPI', 'Python', 'Groq', 'FAISS', 'Sentence Transformers', 'Tailwind', 'Netlify'],
    live: 'https://neurocopilot.netlify.app/login',
    repo: null, // ⚠ missing
    readme: null, // ⚠ missing
    image: '/neuro.png',
  },
  {
    id: 'reachcraft',
    title: 'ReachCraft',
    kind: 'AI agent for content strategy',
    blurb:
      'Turns a business brief into a content strategy through a multi-stage pipeline that decides, simulates the result, then refines its own output on the feedback.',
    detail:
      'An AI agent system for content strategy generation, using a multi-stage pipeline for decision-making, simulation, and feedback-driven refinement.',
    tech: ['React', 'FastAPI', 'LangChain', 'Groq', 'Python', 'Vercel'],
    live: 'https://reachcraft.netlify.app/',
    repo: null, // ⚠ missing
    readme: null, // ⚠ missing
    image: '/reachcraft.png',
  },
  {
    id: 'notestack',
    title: 'NoteStack',
    kind: 'Serverless notes and file sharing',
    blurb:
      'Notes and file sharing with authentication, search, sharing and notifications, running entirely serverless on AWS with event-driven workflows behind it.',
    detail:
      'A serverless notes and file-sharing platform with authentication, CRUD operations, search, sharing, notifications, and event-driven workflows.',
    tech: ['Next.js', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'Cognito', 'TypeScript', 'Vercel'],
    live: 'https://notestack-tawny.vercel.app/',
    repo: null, // ⚠ missing
    readme: null, // ⚠ missing
    image: '/notestack.png',
  },
];

export const skills: { group: string; items: { name: string; icon?: string }[] }[] = [
  {
    group: 'Languages',
    items: [
      { name: 'Python', icon: 'python.svg' },
      { name: 'JavaScript', icon: 'javascript.svg' },
      { name: 'HTML/CSS', icon: 'htmlcss.svg' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React.js', icon: 'react.svg' },
      { name: 'Next.js', icon: 'nextjs.svg' },
      { name: 'Tailwind CSS', icon: 'tailwind.svg' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'FastAPI', icon: 'fastapi.svg' },
      { name: 'Flask', icon: 'flask.svg' },
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: 'aws.svg' },
      { name: 'Git', icon: 'git.svg' },
      { name: 'GitHub', icon: 'github.svg' },
      { name: 'Hugging Face', icon: 'huggingface.svg' },
      { name: 'Vercel', icon: 'vercel.svg' },
      { name: 'Netlify', icon: 'netlify.svg' },
    ],
  },
];

export const alsoUsed = [
  'Three.js', 'TypeScript', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'Cognito',
  'Groq', 'FAISS', 'Sentence Transformers', 'LangChain', 'PostgreSQL', 'Bandit', 'SSE',
];

export type Cert = { name: string; issuer: string; href: string | null; text?: string };

export const certifications: Cert[] = [
  {
    name: 'Code in Place 2026',
    issuer: 'Stanford University',
    href: 'https://codeinplace.stanford.edu/cip6/certificate/q69jy2',
    text: 'A foundational Python course covering control flow, loops, console programming, graphics, lists, dictionaries, and a final project.',
  },
  {
    name: "CS50's Introduction to AI with Python",
    issuer: 'Harvard University',
    href: 'https://cs50.harvard.edu/certificates/4d3724e7-cd63-4b46-8b19-47285ae1269d',
    text: 'Search algorithms, knowledge representation, machine learning, neural networks, and 12 hands-on AI projects.',
  },
  {
    name: 'NPTEL Python for Data Science (Elite)',
    issuer: 'IIT Madras',
    href: null,
    text: 'Elite certification covering Python, data analysis, NumPy, Pandas, data visualisation, and data science foundations.',
  },
  {
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    href: 'https://freecodecamp.org/certification/sandy0102/responsive-web-design',
    text: 'Responsive sites with HTML5, CSS3, Flexbox and Grid: five practical projects built to adapt across devices.',
  },
  {
    name: 'Python (Basic)',
    issuer: 'HackerRank',
    href: 'https://www.hackerrank.com/certificates/iframe/4d0468d16ddc',
  },
];

export const achievements = [
  {
    tag: 'Global rank 51–100',
    title: "HACKHAZARDS '26",
    org: 'NAMESPACE Community',
    text: 'Ranked among the Top 100 projects out of 2,600+ submissions in a global hackathon with 31,000+ registered builders.',
    image: '/certf.png',
  },
  {
    tag: 'Winner',
    title: 'English AdZap',
    org: "St. Joseph's College of Engineering · national-level symposium",
    text: 'Won first prize with a cash award. With very limited preparation time, my team Supernova had to quickly develop the concept, write the script and dialogues, assign roles, and deliver the presentation.',
    image: '/event_02.jpeg',
  },
  {
    tag: 'Organiser',
    title: 'Web-a-thon25 · The Ultimate Web Quest',
    org: 'At my college',
    text: 'Planned and coordinated a vibe-coding web-a-thon where participants had just 2 hours to build a website, with a new quest every 15 minutes. Along with my team, I handled planning, execution, and designing posters and certificates.',
    image: '/event_1.jpeg',
  },
];

export const beyond = {
  // Four short cards. The last two are placeholders for you to fill in.
  items: [
    {
      title: 'NCC Cadet',
      tag: 'JEC-NCC, Naval Wing',
      text: 'National-level camp, firing camp and an open-sea sailing expedition, all of which taught me discipline, endurance and how to keep going when it gets hard.',
      highlights: ['Best Cadet of the Camp', 'Open-sea sailing', 'National-level camp'],
    },
    {
      title: 'Sketching',
      tag: 'The artist side',
      text: 'I draw anime and cartoon characters whenever I get the chance. It is my way of switching off from screens.',
      highlights: [] as string[],
      link: { href: '/sketchbook/', label: 'Flip through my sketchbook' },
    },
    { title: 'Placeholder: third thing', tag: 'Placeholder', text: 'Placeholder: a hint at something else you do beyond academics, such as where you have worked.', highlights: [] as string[] },
    { title: 'Placeholder: fourth thing', tag: 'Placeholder', text: 'Placeholder: one more side of you, in a sentence or two.', highlights: [] as string[] },
  ] as { title: string; tag: string; text: string; highlights: string[]; link?: { href: string; label: string } }[],
  ncc: { rank: null as string | null }, // ⚠ Leading Cadet or Petty Officer Cadet: confirm
  sketching: {
    title: 'Sketching',
    text: 'I enjoy drawing anime and cartoon characters, turning interest into art whenever I get the chance.',
  },
};

// Closing lines of the About page, pointing visitors to the other pages.
export const aboutOutro = {
  line: "That's me, in and out of the classroom.",
};

export const sketchbook = {
  title: 'Carbon Copies of My Sketchbook',
  // One entry per notebook page, in order. These five are sample drawings
  // (public/sketchbook/sketch-1…5.svg): swap in scans of your own pages, e.g.
  // '/sketchbook/page-1.jpg', and write your own title and note for each.
  sketches: [
    { src: '/sketchbook/sketch-1.svg', title: 'Sleepy cat', note: 'Placeholder: a line about this sketch.', alt: 'Sample sketch: a round cat curled up asleep.' },
    { src: '/sketchbook/sketch-2.svg', title: 'Sunflower study', note: 'Placeholder: a line about this sketch.', alt: 'Sample sketch: a sunflower with two leaves.' },
    { src: '/sketchbook/sketch-3.svg', title: 'Mountain lake', note: 'Placeholder: a line about this sketch.', alt: 'Sample sketch: mountains and pine trees over a still lake.' },
    { src: '/sketchbook/sketch-4.svg', title: 'Coffee break', note: 'Placeholder: a line about this sketch.', alt: 'Sample sketch: a steaming mug with a heart, and a cookie.' },
    { src: '/sketchbook/sketch-5.svg', title: 'Ringed planet', note: 'Placeholder: a line about this sketch.', alt: 'Sample sketch: a ringed planet among stars.' },
  ],
};

// Everything on the Contact page, in this order. A null href shows the row
// greyed out with "link coming soon" until you add the link.
export const socials = [
  { name: 'Email', text: 'For collaborations and opportunities', href: null as string | null }, // ⚠ missing (use mailto:you@example.com)
  { name: 'LinkedIn', text: 'Where I share my journey and connect with people', href: 'https://www.linkedin.com/in/sandhiya-sl-149569291' as string | null },
  { name: 'GitHub', text: 'Where I build, break, and learn through projects', href: 'https://github.com/SANDHYA098-afk' as string | null },
  { name: 'LeetCode', text: 'Placeholder: where I practise problem solving', href: null as string | null }, // ⚠ missing
  { name: 'Duolingo', text: 'Placeholder: the language I am learning', href: null as string | null }, // ⚠ missing
  { name: 'Spotify', text: 'Placeholder: what I listen to while I work', href: null as string | null }, // ⚠ missing
  { name: 'Instagram', text: 'Sketches and the in-between bits', href: null as string | null }, // ⚠ missing
];
