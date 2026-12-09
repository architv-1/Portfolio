# Archit Verma — Developer Portfolio

Personal portfolio website for **Archit Verma**, Full Stack & MERN Stack Developer, built with a Swiss editorial layout and warm orange/cream/black color system.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **GSAP** + **ScrollTrigger** (scroll-driven card stacking, dot-matrix morphing, footer wordmark reveal, and hero cursor parallax)
- **Lenis** (smooth scrolling synced with GSAP `ScrollTrigger`)
- **Lucide React** (icons)

## Features & Sections

- **Hero**: Orange editorial canvas with `ARCHIT` / `VERMA` cursor-reactive GSAP parallax typography, overlapping portrait, top navigation, and direct resume download (`public/Archit_Verma.pdf`).
- **About**: Overview of background, core stack, and GitHub / LinkedIn links.
- **Selected Projects**: Native-sticky GSAP `ScrollTrigger` stacked showcase featuring *Kavro — AI-Powered Whiteboard* (with App Interface / AI Canvas Output switcher), *Real-Time Chat Application*, and *VeriTalk AI*.
- **Beyond Code**: Interactive `ScrollTrigger` stage with curved SVG step dial (`01`–`03`), scroll-blur text transitions, and a custom HTML5 `<canvas>` dot-matrix particle morph (`< >`, modular blocks, launch rocket).
- **Experience**: Frontend Developer Intern at TechZypher IT Solutions Pvt. Ltd.
- **Technical Skills**: Uniform 4-column hairline grid across languages, frontend, backend, databases, auth/security, AI integration, tools, and core CS.
- **Education & Certifications**: Hindustan College of Science and Technology (B.Tech CSE, 2023–2027) and verified certifications.
- **Contact & Footer**: Copy-to-clipboard email, `mailto:` message composer with validation, social links, and a scroll-expanding `ARCHIT` footer wordmark.

## Project Structure

```text
Portfolio/
├── public/
│   ├── Archit_Verma.pdf
│   └── images/
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── BeyondCodeSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── EducationSection.jsx
│   │   └── ContactSection.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── hooks/
│   │   └── useLenisGsap.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```powershell
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Contact

- **Email**: `work.architv@gmail.com`
- **GitHub**: [github.com/architv-1](https://github.com/architv-1)
- **LinkedIn**: [linkedin.com/in/archit-verma-2b05a82a6](https://www.linkedin.com/in/archit-verma-2b05a82a6/)
