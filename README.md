# Aditya Pal — Software Engineer Portfolio

A cinematic, dark-themed personal portfolio for **Aditya Pal** — B.Tech student at Vishveshwarya Group of Institutions (AKTU) and Software Engineering Intern with expertise in AI-driven systems, concurrent programming, cloud infrastructure, and full-stack web development.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**. Designed for one-click deployment on **Vercel**.

---

## 🚀 Live Demo

> Deploy on Vercel → push this repo at [vercel.com/new](https://vercel.com/new) — no environment variables needed.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Font | Kanit (Google Fonts, weights 300–900) |
| TTS Audio | Microsoft Edge Neural TTS (`en-IN-PrabhatNeural`) |

---

## 📄 Sections

1. **Hero** — Cinematic fullscreen video background, name reveal, sound toggle, scroll snap
2. **About** — Bio + skills grouped by Languages / Frameworks / Web Dev / Cloud / ERP / Spoken
3. **Expertise** — 6 numbered service areas with hover underline animations
4. **Education & Experience** — Education cards + 3 professional experience roles
5. **Projects** — Sticky-stacking scroll cards for 5 real projects
6. **Contact** — Email, WhatsApp, LinkedIn, GitHub, HackerRank

---

## 👨‍💻 About Aditya

- 🎓 B.Tech — Vishveshwarya Group of Institutions, AKTU (2023–2026)
- 📜 Diploma in Computer Science — Lloyd Institute of Engineering & Technology, BTEUP (2020–2023)
- 💼 Software Engineering Intern @ D365 Finance & Operations
- 💼 Process Analyst @ Prowida India Pvt Ltd
- 💼 Software Trainee @ Techpro Compsoft Pvt Ltd

### Technical Skills
- **Languages:** Python, C++, C, SQL, HTML, CSS, Go, Java
- **Frameworks & Tools:** Figma, WordPress, Azure Sentinel, SIEM, .NET Core
- **Web Dev:** Next.js, React, Tailwind CSS, Node.js, MongoDB
- **Cloud:** AWS, Google Cloud Platform, Cloud Deployment, Cloud Infrastructure
- **ERP:** Manufacturing ERP (MMS Module)

### Certifications
- Responsive Web Design
- Go(Basic) — HackerRank
- Java — HackerRank
- SQL — HackerRank

---

## 🗂️ Featured Projects

| # | Project | Tech Stack |
|---|---|---|
| 01 | Azure Sentinel Map for Real-Time Cyber Attack Detection | Azure Sentinel, SIEM |
| 02 | WhatsApp Automation | Python, Selenium, Twilio API |
| 03 | AnyTrip Travel Website | Next.js, React, Tailwind CSS, Node.js, MongoDB |
| 04 | Library Management System | HTML, CSS, ASP.NET, C#, SQL Server |
| 05 | Responsive Pizza Website | HTML, CSS, JavaScript, C# |

---

## 📁 Project Structure

```
Adityas-Portfolio/
├── index.html                     # Page title, meta, Google Fonts
├── public/
│   ├── intro.mp4                  # Hero background video
│   └── intro_audio.mp3            # AI voiceover (Indian English neural TTS)
└── src/
    ├── App.tsx                    # Composes all sections
    ├── main.tsx                   # React entry point
    ├── index.css                  # Global styles + hero-heading gradient
    └── components/
        ├── HeroSection.tsx        # Navbar, fullscreen video, name, sound toggle
        ├── AboutSection.tsx       # Bio, animated text, skills grid
        ├── ServicesSection.tsx    # White section, 6 numbered expertise areas
        ├── EducationSection.tsx   # Education cards + experience timeline
        ├── ProjectsSection.tsx    # Sticky-stacking project cards (5 projects)
        ├── ContactSection.tsx     # 5 contact methods with icons
        ├── MarqueeSection.tsx     # Scroll-parallax image marquee
        │
        ├── ContactButton.tsx      # Gradient pill CTA
        ├── LiveProjectButton.tsx  # Ghost outline pill button
        ├── FadeIn.tsx             # whileInView animation wrapper
        ├── Magnet.tsx             # Mouse-following magnetic hover effect
        ├── AnimatedText.tsx       # Char-by-char scroll-driven text reveal
        └── VideoModal.tsx         # Fullscreen video modal
```

---

## ⚙️ Run Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev      # → http://localhost:5173

# Production build
npm run build    # → /dist

# Preview production build
npm run preview
```

---

## 🚢 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import `adityapal0619/Adityas-Portfolio`
4. Click **Deploy** — done! ✅

No environment variables required.

---

## 🎨 Customisation Guide

| What to change | File to edit |
|---|---|
| Name, nav links, hero text | `src/components/HeroSection.tsx` |
| Bio paragraph, skills list | `src/components/AboutSection.tsx` |
| Expertise / services list | `src/components/ServicesSection.tsx` → `SERVICES` array |
| Education & work experience | `src/components/EducationSection.tsx` → `EDUCATION` + `EXPERIENCE` arrays |
| Projects, images, live URLs | `src/components/ProjectsSection.tsx` → `PROJECTS` array |
| Contact methods & links | `src/components/ContactSection.tsx` → `CONTACT_METHODS` array |
| Hero voiceover audio | Replace `public/intro_audio.mp3` |
| Hero background video | Replace `public/intro.mp4` |
| Brand gradient & font | `src/index.css` + `tailwind.config.js` |
| Page title & meta description | `index.html` |

---

## 📬 Contact

| Platform | Link |
|---|---|
| 📧 Email | [adityyadd2004@gmail.com](mailto:adityyadd2004@gmail.com) |
| 📱 Phone / WhatsApp | +91 90261 11374 |
| 💼 LinkedIn | [linkedin.com/in/aditya-pal](https://linkedin.com/in/aditya-pal) |
| 🐙 GitHub | [github.com/adityapal0619](https://github.com/adityapal0619) |
| 💻 HackerRank | [hackerrank.com/adityyadd2004](https://hackerrank.com/adityyadd2004) |

---

Designed & built for **Aditya Pal** · Software Engineer · India · 2026
