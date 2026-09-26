# 🌌 Shivam Singh — Developer Portfolio

<div align="center">

![Portfolio Banner](https://img.shields.io/badge/Status-Live%20%26%20Interactive-00F0FF?style=for-the-badge&logo=rocket)
![React 19](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

<br />

**A cinematic, high-performance cosmic developer portfolio showcasing AI-powered platforms, astronomy analytics, and full-stack web software.**

[🌟 Explore Live Demo](https://ais-pre-lfbpxeohailtrgb34xpiq4-504289018773.asia-east1.run.app) • [📫 Get In Touch](mailto:dynamoshiv@gmail.com) • [🚀 View Featured Projects](#-featured-projects)

</div>

---

## 📖 Overview

This repository hosts the source code for the personal portfolio of **Shivam Singh** — a Software Developer & Web Developer focused on building modern web applications, AI-powered solutions, and practical software projects.

The portfolio features a dark cosmic aesthetic with custom interactive HTML5 Canvas visualizers, glassmorphism UI, interactive deep-dive skill roadmaps, and a showcase of AI and computational astronomy projects.

---

## ✨ Key Highlights

- **🪐 Deep-Space Cinematic Theme**: Custom black hole accretion disc, cosmic particles, interactive gravitational physics, and reactive mouse orbit effects.
- **⚡ Next-Gen Tech Stack**: Built with React 19, TypeScript, Tailwind CSS v4, and Motion.
- **📚 Interactive Skill Notes & Roadmaps**: Dedicated deep-dive routes (`/skills/:slug`) featuring architecture breakdowns, key concepts, cheat sheets, and practical application notes for React, Python, C++, Node.js, MongoDB, and more.
- **🛸 Real-World & Research Projects**: Showcasing computer vision infrastructure platforms, healthcare queuing systems, flood situational intelligence, and exoplanet habitable zone trackers.
- **📱 Responsive & Accessible**: Fluid layout with responsive glass-card components, keyboard navigation, and full `prefers-reduced-motion` compliance.
- **📬 Interactive Contact Hub**: Direct email integration, dynamic copy-to-clipboard actions, and social handles.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **React 19** | Declarative component hierarchy and fast virtual DOM rendering |
| **Language** | **TypeScript (~5.8)** | Strict typing, robust interfaces, and autocomplete |
| **Build & Tooling** | **Vite 6** | Ultra-fast bundling, lightning HMR, and optimized production builds |
| **Styling & Design** | **Tailwind CSS v4** | Utility-first styling with custom glassmorphism & glow tokens |
| **Animations** | **Motion (Framer Motion v12)** | Physics-based micro-interactions, page transitions, and text reveals |
| **Graphics & FX** | **HTML5 Canvas (2D/WebGL)** | Custom high-performance cosmic and gravitational canvas renderers |
| **Icons** | **Lucide React** + Custom SVG Icons | High-clarity iconography and brand assets |
| **Routing** | **React Router DOM v7** | Single-page application and dynamic skill-note navigation |

---

## 🚀 Featured Projects

### 1. 🛡️ Sanrakshak — Infrastructure Accountability Platform
* **Domain**: AI / Computer Vision • Full-Stack Web • Civic Tech
* **Description**: An AI-powered infrastructure lifecycle and accountability platform designed to identify, track, and manage public infrastructure defects while enhancing civic transparency.

### 2. 🏥 SAHAYAK AI — Smart Doctor Queue Management System
* **Domain**: Healthcare Tech • Queue Algorithms • Real-Time Web
* **Description**: Intelligent hospital and doctor appointment management system inspired by IRCTC booking architecture, eliminating physical wait times through dynamic queue scheduling.

### 3. 🌊 FloodLens — Flood Situational Intelligence
* **Domain**: Data Analytics • Python • Geospatial Tech
* **Description**: Technology-driven situational analysis platform utilizing computational data approaches to evaluate flood risks and emergency management vectors.

### 4. 🔭 Exoplanet Discovery & Tracking
* **Domain**: Astronomical Data • Computational Modeling • Interactive WebGL
* **Description**: Scientific software for analyzing transit light curves, discovering candidate exoplanets, and tracking orbital dynamics using astronomical datasets.

### 5. 🪐 Habitable Zone Planetary Tracker
* **Domain**: Astrobiology • Astrophysics • Data Visualization
* **Description**: Specialized simulation tool mapping stellar habitable zones and evaluating planetary equilibrium temperatures to model potential habitability.

---

## 📂 Project Structure

```text
├── index.html                    # HTML entry point with fonts & SEO metadata
├── metadata.json                 # AI Studio applet configuration & capabilities
├── package.json                  # Dependencies and build scripts
├── vite.config.ts                # Vite configuration with Tailwind CSS integration
├── tsconfig.json                 # TypeScript compiler setup
│
└── src/
    ├── main.tsx                  # React application bootstrap
    ├── App.tsx                   # Main router, layout, and ambient background
    ├── index.css                 # Global CSS, typography, and glassmorphic utility classes
    │
    ├── components/
    │   ├── Navbar.tsx            # Sticky glass navigation bar with active section indicator
    │   ├── Hero.tsx              # Hero section with cosmic greeting and CTA actions
    │   ├── About.tsx             # Background bio, domain focus, and journey highlights
    │   ├── Skills.tsx            # Skill grid with direct links to interactive note pages
    │   ├── SkillDetailPage.tsx   # Comprehensive skill deep-dive & cheat-sheet view
    │   ├── SkillIcons.tsx        # High-fidelity custom tech vector icons
    │   ├── Projects.tsx          # Project showcase with category filters and modal viewer
    │   ├── Contact.tsx           # Contact form and interactive reach-out links
    │   ├── Footer.tsx            # Footer with credits and navigation back-to-top
    │   │
    │   └── animations/
    │       ├── BlackHoleCanvas.tsx      # Gravitational accretion disk particle canvas
    │       ├── CosmicSkillsCanvas.tsx   # Constellation particle background for skills
    │       ├── CosmicProjectsCanvas.tsx # Floating stardust visualizer for projects
    │       ├── CosmicContactCanvas.tsx  # Dynamic interactive network canvas
    │       ├── DeepSpaceCanvas.tsx      # Multi-depth celestial starfield
    │       ├── GlowingOrb.tsx           # Ambient blur and glow gradients
    │       ├── ScrollReveal.tsx         # Viewport scroll animation wrapper
    │       └── TextReveal.tsx           # Staggered typography animations
    │
    ├── data/
    │   ├── portfolioData.ts      # Profile, projects, bio, and social connections
    │   └── skillNotesData.ts     # In-depth knowledge base, code snippets & roadmaps
    │
    └── types/
        └── portfolio.ts          # TypeScript models and interfaces
```

---

## 💻 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** (or **pnpm** / **yarn**)

### 1. Clone the repository
```bash
git clone https://github.com/shivamsingh8767/MyPortfolio.git
cd MyPortfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port displayed in your terminal) in your browser.

### 4. Build for production
```bash
npm run build
```
The optimized static build will be generated in the `dist/` directory, ready to deploy to Vercel, Netlify, Cloudflare Pages, or Google Cloud Run.

---

## 🎨 Customization

All portfolio content is decoupled from components and stored cleanly in the data directory:

1. **Profile, Bio & Socials**: Modify `src/data/portfolioData.ts`.
2. **Projects & Case Studies**: Add or edit projects in the `journey` array in `src/data/portfolioData.ts`.
3. **Skill Notes & Roadmaps**: Expand technical guides, interview notes, and code snippets in `src/data/skillNotesData.ts`.
4. **Theme & Colors**: Adjust Tailwind tokens and glassmorphism gradients in `src/index.css`.

---

## 📬 Connect with Shivam

- **Email**: [dynamoshiv@gmail.com](mailto:dynamoshiv@gmail.com)
- **GitHub**: [github.com/shivamsingh8767](https://github.com/shivamsingh8767)
- **LinkedIn**: [Shivam Singh](https://linkedin.com)

---

<div align="center">

⭐ **Star this repository if you find it helpful!**

Made with 💙 and 🌌 by **Shivam Singh**

</div>
