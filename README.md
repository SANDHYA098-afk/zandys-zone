# Zandy's Zone: Portfolio Content Pack

Everything the current portfolio says, links to and shows, gathered in one place so a new portfolio can be built from it. Use it for a redesign or for a completely new site.

The document has three kinds of content, kept apart on purpose:

- **Live**: the text exactly as it appears on the current site today (taken from `constants/index.js` and `sections/*.jsx`). The original wording and capitalisation are kept, so a new build can quote it or rewrite it on purpose.
- **Spec only**: content that exists only in the redesign brief (`821.txt`) and has never been on the site. Most of it comes from the resume.
- **⚠ Conflict / gap**: places where the site and the brief disagree, or where information is missing. Settle these before building. Don't guess.

---

## Contents

1. [Identity](#1-identity)
2. [Hero](#2-hero)
3. [About](#3-about)
4. [Academics](#4-academics)
5. [Experience](#5-experience)
6. [Projects](#6-projects)
7. [Skills / Stack](#7-skills--stack)
8. [Certifications](#8-certifications)
9. [Achievements & Events](#9-achievements--events)
10. [Beyond Academics (NCC, Sketching)](#10-beyond-academics)
11. [Art / Gallery](#11-art--gallery)
12. [Connect / Socials](#12-connect--socials)
13. [Footer and small copy](#13-footer-and-small-copy)
14. [Voice & writing rules](#14-voice--writing-rules)
15. [Asset inventory](#15-asset-inventory)
16. [Current visual system](#16-current-visual-system)
17. [Open items before building](#17-open-items-before-building)
18. [Content as data (JSON)](#18-content-as-data-json)

---

## 1. Identity

| Field | Value | Source |
|---|---|---|
| Full name | **Sandhiya SL** | Live (footer) |
| Nickname | **Zandy** | Live (site name), Spec |
| Brand / site name | **Zandy's Zone** | Live |
| Identity | **Computer Science and Engineering student** (never ECE) | Live, Spec |
| Philosophy | **Learning. Breaking. Building.** | Spec |
| Browser tab title | `Zandy's Zone` | Live |
| Navbar wordmark | `ZANDY'S ZONE` | Live |

> Spec: "The portfolio must identify Sandhiya as a Computer Science student / Computer Science and Engineering student. Do not replace this with ECE."

---

## 2. Hero

**Live**

- Wordmark: `ZAN[D]Y's` / `PORTFOLIO`. The "D" is drawn as an outlined half-round shape, not typed as a letter.
- Cover image: `/cover_4_portfo02.jpeg`, with a purple-to-teal gradient behind it and a rounded top-left corner.
- Badge: `/newStamp2.png`, a round stamp that links to the Projects section (`#explore`).

**Spec only: suggested hero structure (wording not final)**

```text
SANDHIYA
aka ZANDY

Computer Science Student
Software Developer / Builder

AI × Full Stack × Web

[ Enter / Explore ]
```

---

## 3. About

**Live**. Section label: `| About Me`

> I'm **Sandhiya** currently a **Computer Science student**, learning through exploration, small projects, and a lot of trial and error. I learn best by Building small projects, breaking them, fixing them, and sometimes starting again from scratch.

**Spec only: the story the new About should tell**, in short paragraphs with deliberate line breaks:

- Being a Computer Science student
- Getting deeply interested in software
- Learning by building
- Exploring web development
- Exploring AI
- Building projects
- Learning through experimentation
- Continuing to discover what to build next

---

## 4. Academics

**Live**. Section label: `| Academics`

| Field | Value |
|---|---|
| Heading | **Final Year Bachelor of Engineering** |
| Degree line | in Computer Science and Engineering (B.E. CSE) |
| College | JEPPIAAR ENGINEERING COLLEGE, Chennai |
| CGPA | 9.0 / 10 (up to 6th semester) |
| Image | `/academics.png` |

---

## 5. Experience

> **Spec only.** The current site has no Experience section.

### 01 · SDE I Intern, NeuroStack
**Mar 2026 – Jul 2026**

- Developed and deployed client-facing web applications using Next.js and Three.js, contributing to frontend implementation, animations, and production deployment.
- Built and deployed a complete serverless application using AWS Lambda and API Gateway, integrating DynamoDB, S3, and Cognito for data storage, file management, and authentication.

**Tech:** Next.js · Three.js · AWS Lambda · API Gateway · DynamoDB · S3 · Cognito

### 02 · Web Development Intern, Youth United Council of India (YUCI)
**Jul 2026 – Present**

- Developed and maintained production web applications using Next.js and React.js, contributing to four major platforms:
  - Youth United Festival 2026
  - YUCI Organization
  - World Youth Book of Records
  - Asia's University Ranking
- Implemented responsive web interfaces and email integrations, while managing domain configuration, hosting, server connectivity, and production deployment to ensure reliable website performance and availability.

**Tech:** Next.js · React.js · Responsive UI · Email integrations · Domain configuration · Hosting · Server connectivity · Production deployment

> ⚠ Gap: there are no URLs for the four YUCI platforms.

---

## 6. Projects

**Live**. Section label: `| The Projects`, heading: **Things I've built**

All four projects are deployed. Screenshots are about 1917 × 900 (roughly 2.1 : 1).

### DevCouncil AI
- **Tagline:** Multi-agent AI engineering team
- **Live blurb:** Specialised agents review a GitHub repository for architecture, security and code quality, then reach a consensus. Findings stream back as they happen, with Bandit running the security pass.
- **Resume line (spec):** Developed a multi-agent AI system where specialized agents analyze GitHub repositories for architecture, security, and code quality, using real-time SSE communication, Bandit-based security analysis, and consensus-driven decision making.
- **Tech:** Next.js · FastAPI · Groq / Llama-3.3-70B · PostgreSQL · Bandit · SSE
- **Live:** https://dev-council-ai.netlify.app
- **Image:** `/dev-council.png`
- **Spec note:** meant to be the strongest featured project ("Boss Mission").

### NeuroCopilot
- **Tagline:** AI-powered RAG chatbot
- **Live blurb:** Answers from a knowledge base instead of from memory. Questions are embedded and matched against a FAISS index, and Groq writes the reply from whichever passages come back.
- **Resume line (spec):** Built a RAG-based chatbot using Groq LLM with vector search (FAISS) and FastAPI backend for context-aware, retrieval-augmented responses.
- **Tech:** Next.js · FastAPI · Python · Groq · FAISS · Sentence Transformers · Tailwind · Netlify
- **Live:** https://neurocopilot.netlify.app/login
- **Image:** `/neuro.png`

### ReachCraft
- **Tagline:** AI agent for content strategy
- **Live blurb:** Turns a business brief into a content strategy through a multi-stage pipeline that decides, simulates the result, then refines its own output on the feedback.
- **Resume line (spec):** Developed an AI agent system for content strategy generation using a multi-stage pipeline for decision-making, simulation, and feedback-driven refinement.
- **Tech:** React · FastAPI · LangChain · Groq · Python · Vercel
- **Live:** https://reachcraft.netlify.app/
- **Image:** `/reachcraft.png`

### NoteStack
- **Tagline:** Serverless notes and file sharing
- **Live blurb:** Notes and file sharing with authentication, search, sharing and notifications, running entirely serverless on AWS with event-driven workflows behind it.
- **Resume line (spec):** Developed a serverless notes and file-sharing platform with authentication, CRUD operations, search, sharing, notifications, and event-driven workflows.
- **Tech:** Next.js · AWS Lambda · API Gateway · DynamoDB · S3 · Cognito · TypeScript · Vercel
- **Live:** https://notestack-tawny.vercel.app/
- **Image:** `/notestack.png`

> ⚠ Conflict: ReachCraft is listed with **Vercel** in its tech, but it is hosted at a **netlify.app** URL.
> ⚠ Gap: no GitHub repository links for any project. The spec wants a source icon on each one.
> Order: the site lists DevCouncil → NeuroCopilot → ReachCraft → NoteStack. The spec lists ReachCraft → NoteStack → NeuroCopilot → DevCouncil.

---

## 7. Skills / Stack

**Live**. Section label: `| Exploring and building with`, heading: **Learning Stack**

| Group | Items (icon file in `/public/icons/`) |
|---|---|
| Languages | Python (`python.svg`) · JavaScript (`javascript.svg`) · HTML/CSS (`htmlcss.svg`) |
| Frontend | React.js (`react.svg`) · Next.js (`nextjs.svg`) · Tailwind CSS (`tailwind.svg`) |
| Backend | FastAPI (`fastapi.svg`) · Flask (`flask.svg`) |
| Cloud & DevOps | AWS (`aws.svg`) · Git (`git.svg`) · GitHub (`github.svg`) · Hugging Face (`huggingface.svg`) · Vercel (`vercel.svg`) · Netlify (`netlify.svg`) |

**Spec only: technologies from projects and experience, to show "where appropriate"**

Three.js · AWS Lambda · API Gateway · DynamoDB · S3 · Cognito · TypeScript · Groq · FAISS · Sentence Transformers · LangChain · PostgreSQL · Bandit · SSE

> Spec: "communicate actual capability and current usage rather than become a technology wall."

---

## 8. Certifications

**Live**. Section label: `| My Certificates`, heading: **Coursework / Certifications**

| # | Name | Issuer | Link | On site | In spec |
|---|---|---|---|---|---|
| 1 | Code in Place 2026 | Stanford University | https://codeinplace.stanford.edu/cip6/certificate/q69jy2 | ✅ | ✅ |
| 2 | Introduction to AI with Python (CS50 AI) | Harvard University | https://cs50.harvard.edu/certificates/4d3724e7-cd63-4b46-8b19-47285ae1269d | ✅ | ✅ |
| 3 | Responsive Web Design | freeCodeCamp | https://freecodecamp.org/certification/sandy0102/responsive-web-design | ✅ | ✅ |
| 4 | Python (Basic) | HackerRank | https://www.hackerrank.com/certificates/iframe/4d0468d16ddc | ✅ | ❌ |
| 5 | NPTEL Python for Data Science (**Elite**) | IIT Madras | *no link yet* | ❌ | ✅ |

**Spec only: descriptions**

- **Code in Place 2026:** A foundational Python programming course covering control flow, loops, console programming, graphics, lists, dictionaries, core programming concepts, and a final project.
- **CS50 AI:** Coursework covering search algorithms, knowledge representation, machine learning, neural networks, and 12 hands-on AI programming projects.
- **NPTEL Python for Data Science:** Earned an Elite certification for coursework covering Python programming, data analysis, NumPy, Pandas, data visualization, and foundational data science concepts.
- **Responsive Web Design:** Built responsive websites using HTML5, CSS3, Flexbox and Grid. Completed 5 practical web design projects focused on layouts adaptable across devices.

> ⚠ Conflict: the spec drops HackerRank and adds NPTEL. Decide which set the new site shows. If NPTEL is included, its certificate URL is needed.

---

## 9. Achievements & Events

**Live**. Section label: `| Events`, heading: **Participation and Achievements**. Strongest result first.

### 🏆 GLOBAL RANK 51–100 ~ HACKHAZARDS '26
NAMESPACE Community. Ranked among the Top 100 projects out of 2,600+ submissions in a global hackathon with 31,000+ registered builders.
*Image:* `/certf.png`

### WINNER ~ ENGLISH ADZAP
Won first prize with a cash award at a national-level symposium conducted by ST. JOSEPH'S COLLEGE OF ENGINEERING. With very limited preparation time, my team Supernova had to quickly develop the concept, write the script and dialogues, assign roles, and deliver the presentation effectively
*Image:* `/event_02.jpeg`

### WEB-A-THON25 ~ The Ultimate Web Quest
Planned and coordinated a vibe-coding based web-a-thon at my college, where participants had just 2 hours to build a website, introducing a new quest every 15 minutes. Along with my team, I was involved in planning, execution, designing posters and certificates.
*Image:* `/event_1.jpeg`

> ⚠ Conflict: the spec lists only HACKHAZARDS as verified and says the other two slots should not be invented. The live site already has two more real entries (English AdZap and Web-a-thon25). They probably fill those slots. Confirm.
> Note: Web-a-thon25 is organising work, not a win. It may fit better under Events/Leadership than under Achievements.

---

## 10. Beyond Academics

**Live**. Section label: `| Beyond Academics`, heading: **Outside the Classroom**. Image: `/beyond.png`

### NCC CADET (icon `/anchor.svg`)
> CADET OF JEC-NCC Attended NATIONAL LEVEL camp and FIRING camp that emphasized discipline, endurance, and pushing limits

### SKETCHING (icon `/paintbrush.svg`)
> Enjoy drawing and sketching anime and cartoon characters, spending time turning interest into art whenever I get the chance.

**Spec only: additional NCC details**

- **Naval Wing** NCC
- Leading Cadet / Petty Officer Cadet
- **Best Cadet of the Camp**
- Open-sea sailing expedition
- Leadership, discipline, teamwork, camp experiences

> ⚠ Gap: the live NCC text says nothing about Naval Wing, rank, Best Cadet or sailing. Those are among the strongest personal details and should go into the new copy. Confirm which rank is correct (Leading Cadet or Petty Officer Cadet).

---

## 11. Art / Gallery

**Live**. Section label: `| Gallery`, heading: **Some of my sketches**

- One combined image: `/gallery.png` (1591 × 921, 1.7 MB)
- Alt text: *A page of pencil and ink sketches: a Buddha study, a ship's anchor, and several anime character portraits.*

**Spec only**

- Section title: **Carbon Copies of My Sketchbook**
- Shown as a horizontal sketchbook you scroll through sideways, not as a grid.

> ⚠ Gap: a horizontal sketchbook needs **each sketch as its own image file**, ideally with a title and date. Only the combined collage exists right now.

---

## 12. Connect / Socials

**Live**. Heading: **Find me here**, subline: *Open for collaborations, new missions, and opportunities.*

| Platform | Line under the link | URL |
|---|---|---|
| LinkedIn | Where I share my journey and connect with people | https://www.linkedin.com/in/sandhiya-sl-149569291 |
| GitHub | Where I build, break, and learn through projects | https://github.com/SANDHYA098-afk |
| Instagram | *spec only* | ⚠ missing |
| Email | *spec only* | ⚠ missing |

> Spec: exactly four channels (Instagram, GitHub, LinkedIn, Email). No conventional footer. End on an in-world line such as **"Transmission complete."**

---

## 13. Footer and small copy

**Live**

- Name: **Sandhiya SL**
- Line: `© 2026 Zandy's Zone | Made by a CS student who learns by building.`

The spec drops the conventional footer, but *"Made by a CS student who learns by building"* is a good line to reuse elsewhere.

**Section labels used on the live site.** They all start with `| `, a habit worth keeping:
`| About Me` · `| Academics` · `| Beyond Academics` · `| The Projects` · `| My Certificates` · `| Exploring and building with` · `| Events` · `| Gallery`

---

## 14. Voice & writing rules

From the spec, and already visible in the live copy:

**Do:** keep it personal, curated, conversational and slightly playful. Use short paragraphs, line breaks, micro-copy and captions, and tell it as a story.

**Avoid:** generic AI-sounding bios, corporate buzzwords, big blocks of text, "passionate" everywhere, phrases like "results-driven professional", and turning every section into resume bullets.

Recurring motif: **learn → build → break → fix → start again.**
> Spec: "The portfolio should sound like Sandhiya, not like a job-description generator."

Copy cleanup to do when reusing live text:
- The live text uses ALL CAPS inconsistently (e.g. "CADET OF JEC-NCC", "JEPPIAAR ENGINEERING COLLEGE"). Normalise it.
- About: "learn best by **B**uilding" has a stray capital.
- The English AdZap description has no closing full stop.

---

## 15. Asset inventory

Only the files the live site **actually uses**. Everything else in `/public` (around 31 MB, including the `planet-0*.png` set, `cover.png`, `map.png` and `whats-new.png`) is left over from the original template.

| File | Used for | Size | Dimensions |
|---|---|---|---|
| `cover_4_portfo02.jpeg` | Hero cover | 104 KB | 1248 × 832 |
| `newStamp2.png` | Hero stamp badge | 290 KB | 500 × 500 |
| `arrow-down.svg` | About scroll cue | <1 KB | vector |
| `academics.png` | Academics illustration | 106 KB | 500 × 500 |
| `beyond.png` | Beyond Academics illustration | 68 KB | 500 × 500 |
| `anchor.svg` | NCC icon | 2 KB | vector |
| `paintbrush.svg` | Sketching icon | 7 KB | vector |
| `dev-council.png` | DevCouncil screenshot | 998 KB | 1917 × 892 |
| `neuro.png` | NeuroCopilot screenshot | 207 KB | 1917 × 907 |
| `reachcraft.png` | ReachCraft screenshot | 988 KB | 1917 × 911 |
| `notestack.png` | NoteStack screenshot | 190 KB | 1917 × 910 |
| `certf.png` | HACKHAZARDS certificate | 313 KB | 698 × 495 |
| `event_02.jpeg` | English AdZap photo | 124 KB | 1599 × 899 |
| `event_1.jpeg` | Web-a-thon25 photo | 219 KB | 1580 × 1256 |
| `gallery.png` | Sketch collage | 1.7 MB | 1591 × 921 |
| `icons/*.svg` | 14 stack icons | small | vector |
| `lin.svg`, `github.svg` | Social icons | small | vector |
| `fabicon.ico` | Favicon (filename spelled like this) | 394 KB | 500 × 500 |

Possibly reusable leftovers (unused today): `event_01.jpeg`, `event_2.jpeg`, `event_3.jpeg`, `tsuki.jpeg`, `tic-tac.jpeg`, `proj4.jpeg`, `instagram.svg`, the `planet-0*.png` set (could suit the space theme but needs heavy compression), and `stamp.png` / `newStamp.png`.

**Assets still needed for the spec:** a character/avatar, a UFO, each sketch as its own file, project architecture diagrams (optional), Instagram and email icons, and an NPTEL certificate link.

---

## 16. Current visual system

For keeping continuity with v1. The spec leaves exact colours and type open.

| Token | Value |
|---|---|
| Background | `#1A232E` (primary-black) |
| Body text | `#c7c7c7` (secondary-white), headings `#ffffff` |
| Muted text | `#b0b0b0` |
| Link / interactive | Tailwind `blue-300` (`#93c5fd`) |
| Label / non-clickable accent | `#a78bfa` (violet) |
| Icon tile | `#323f5d` |
| Hero gradient | `#a509ff → #34acc7 → #a134c7` |
| Glow blobs | purple `rgba(149,66,232,.35)`, navy `rgba(45,72,152,.75)`, cyan `#7aebfb`, magenta `#8d39a3`, sky `#65c4fa` |
| Font | **Eudoxus Sans** (currently loaded from stijndv.com; host it yourself next time) |
| Rule | Blue means clickable; violet is a label and is never clickable. |

---

## 17. Open items before building

Collected from the ⚠ notes above:

- [ ] Email address and Instagram URL
- [ ] GitHub repository links for the four projects
- [ ] Certification set: keep HackerRank? Add NPTEL (and its URL)?
- [ ] Confirm English AdZap and Web-a-thon25 as the other two achievements
- [ ] NCC rank wording (Leading Cadet or Petty Officer Cadet) and Best Cadet details
- [ ] Each sketch as its own file, with titles and dates
- [ ] URLs for the YUCI platforms (optional)
- [ ] Order of the project list
- [ ] Whether CGPA is shown, and updated past 6th semester
- [ ] Character, avatar and UFO artwork

---

## 18. Content as data (JSON)

A ready-to-use version of all confirmed content. Fields marked `null` are still missing.

```json
{
  "identity": {
    "name": "Sandhiya SL",
    "nickname": "Zandy",
    "brand": "Zandy's Zone",
    "role": "Computer Science and Engineering student",
    "philosophy": "Learning. Breaking. Building."
  },
  "about": "I'm Sandhiya, currently a Computer Science student, learning through exploration, small projects, and a lot of trial and error. I learn best by building small projects, breaking them, fixing them, and sometimes starting again from scratch.",
  "academics": {
    "degree": "Bachelor of Engineering, Computer Science and Engineering (B.E. CSE)",
    "year": "Final year",
    "college": "Jeppiaar Engineering College, Chennai",
    "cgpa": "9.0 / 10 (up to 6th semester)"
  },
  "experience": [
    {
      "org": "NeuroStack",
      "role": "SDE I Intern",
      "dates": "Mar 2026 – Jul 2026",
      "points": [
        "Developed and deployed client-facing web applications using Next.js and Three.js, contributing to frontend implementation, animations, and production deployment.",
        "Built and deployed a complete serverless application using AWS Lambda and API Gateway, integrating DynamoDB, S3, and Cognito for data storage, file management, and authentication."
      ],
      "tech": ["Next.js", "Three.js", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "Cognito"]
    },
    {
      "org": "Youth United Council of India (YUCI)",
      "role": "Web Development Intern",
      "dates": "Jul 2026 – Present",
      "points": [
        "Developed and maintained production web applications using Next.js and React.js, contributing to four major platforms: Youth United Festival 2026, YUCI Organization, World Youth Book of Records, and Asia's University Ranking.",
        "Implemented responsive web interfaces and email integrations, while managing domain configuration, hosting, server connectivity, and production deployment to ensure reliable website performance and availability."
      ],
      "tech": ["Next.js", "React.js", "Responsive UI", "Email integrations", "Domain configuration", "Hosting", "Production deployment"]
    }
  ],
  "projects": [
    {
      "id": "devcouncil",
      "title": "DevCouncil AI",
      "kind": "Multi-agent AI engineering team",
      "blurb": "Specialised agents review a GitHub repository for architecture, security and code quality, then reach a consensus. Findings stream back as they happen, with Bandit running the security pass.",
      "tech": ["Next.js", "FastAPI", "Groq / Llama-3.3-70B", "PostgreSQL", "Bandit", "SSE"],
      "live": "https://dev-council-ai.netlify.app",
      "repo": null,
      "image": "/dev-council.png"
    },
    {
      "id": "neurocopilot",
      "title": "NeuroCopilot",
      "kind": "AI-powered RAG chatbot",
      "blurb": "Answers from a knowledge base instead of from memory. Questions are embedded and matched against a FAISS index, and Groq writes the reply from whichever passages come back.",
      "tech": ["Next.js", "FastAPI", "Python", "Groq", "FAISS", "Sentence Transformers", "Tailwind", "Netlify"],
      "live": "https://neurocopilot.netlify.app/login",
      "repo": null,
      "image": "/neuro.png"
    },
    {
      "id": "reachcraft",
      "title": "ReachCraft",
      "kind": "AI agent for content strategy",
      "blurb": "Turns a business brief into a content strategy through a multi-stage pipeline that decides, simulates the result, then refines its own output on the feedback.",
      "tech": ["React", "FastAPI", "LangChain", "Groq", "Python", "Vercel"],
      "live": "https://reachcraft.netlify.app/",
      "repo": null,
      "image": "/reachcraft.png"
    },
    {
      "id": "notestack",
      "title": "NoteStack",
      "kind": "Serverless notes and file sharing",
      "blurb": "Notes and file sharing with authentication, search, sharing and notifications, running entirely serverless on AWS with event-driven workflows behind it.",
      "tech": ["Next.js", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "Cognito", "TypeScript", "Vercel"],
      "live": "https://notestack-tawny.vercel.app/",
      "repo": null,
      "image": "/notestack.png"
    }
  ],
  "skills": {
    "Languages": ["Python", "JavaScript", "HTML/CSS"],
    "Frontend": ["React.js", "Next.js", "Tailwind CSS"],
    "Backend": ["FastAPI", "Flask"],
    "Cloud & DevOps": ["AWS", "Git", "GitHub", "Hugging Face", "Vercel", "Netlify"],
    "Also used in projects": ["Three.js", "TypeScript", "AWS Lambda", "API Gateway", "DynamoDB", "S3", "Cognito", "Groq", "FAISS", "Sentence Transformers", "LangChain", "PostgreSQL", "Bandit", "SSE"]
  },
  "certifications": [
    { "name": "Code in Place 2026", "issuer": "Stanford University", "href": "https://codeinplace.stanford.edu/cip6/certificate/q69jy2" },
    { "name": "CS50's Introduction to Artificial Intelligence with Python", "issuer": "Harvard University", "href": "https://cs50.harvard.edu/certificates/4d3724e7-cd63-4b46-8b19-47285ae1269d" },
    { "name": "Responsive Web Design", "issuer": "freeCodeCamp", "href": "https://freecodecamp.org/certification/sandy0102/responsive-web-design" },
    { "name": "Python (Basic)", "issuer": "HackerRank", "href": "https://www.hackerrank.com/certificates/iframe/4d0468d16ddc" },
    { "name": "NPTEL Python for Data Science (Elite)", "issuer": "IIT Madras", "href": null }
  ],
  "achievements": [
    {
      "title": "Global Rank 51–100 · HACKHAZARDS '26",
      "org": "NAMESPACE Community",
      "text": "Ranked among the Top 100 projects out of 2,600+ submissions in a global hackathon with 31,000+ registered builders.",
      "image": "/certf.png"
    },
    {
      "title": "Winner · English AdZap",
      "org": "St. Joseph's College of Engineering (national-level symposium)",
      "text": "Won first prize with a cash award. With very limited preparation time, my team Supernova had to quickly develop the concept, write the script and dialogues, assign roles, and deliver the presentation.",
      "image": "/event_02.jpeg"
    },
    {
      "title": "Web-a-thon25 · The Ultimate Web Quest",
      "org": "Organiser, at my college",
      "text": "Planned and coordinated a vibe-coding web-a-thon where participants had just 2 hours to build a website, with a new quest every 15 minutes. Along with my team, I handled planning, execution, and designing posters and certificates.",
      "image": "/event_1.jpeg"
    }
  ],
  "personal": {
    "ncc": {
      "unit": "JEC-NCC, Naval Wing",
      "rank": null,
      "highlights": ["National-level camp", "Firing camp", "Open-sea sailing expedition", "Best Cadet of the Camp"],
      "values": ["Discipline", "Endurance", "Leadership", "Teamwork"]
    },
    "art": {
      "text": "Enjoy drawing and sketching anime and cartoon characters, spending time turning interest into art whenever I get the chance.",
      "sectionTitle": "Carbon Copies of My Sketchbook",
      "images": ["/gallery.png"]
    }
  },
  "socials": [
    { "name": "LinkedIn", "text": "Where I share my journey and connect with people", "href": "https://www.linkedin.com/in/sandhiya-sl-149569291" },
    { "name": "GitHub", "text": "Where I build, break, and learn through projects", "href": "https://github.com/SANDHYA098-afk" },
    { "name": "Instagram", "text": null, "href": null },
    { "name": "Email", "text": null, "href": null }
  ],
  "closingLine": "Made by a CS student who learns by building."
}
```

> In the JSON, the About and achievement text has light copy fixes (capitals, punctuation, the "vibe-coding based" wording). Sections 3 and 9 above keep the live wording exactly.
