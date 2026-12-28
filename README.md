<div align="center">

# Ismayil Tahmazov — Personal Portfolio & QA Showcase

**I find bugs before users do—and build clean web systems to test them.**

A modern, full-stack editorial portfolio and interactive QA/engineering showcase built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Vite**, and **Express**. Evolved from a two-file PHP starter into a production-ready web application designed for clarity, speed, and zero visual clutter.

[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](tsconfig.json)
[![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](package.json)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](src/index.css)
[![Express 5](https://img.shields.io/badge/Express-5-18181B?style=flat-square&logo=express&logoColor=white)](server.ts)

[Explore Work](#featured-github-projects) · [Screenshots](#visual-tour) · [API & Architecture](#architecture--api) · [Quick Start](#quick-start)

</div>

---

## Why This Portfolio Stands Out

Most developer portfolios drown visitors in dark-mode neon gradients, heavy animations, and static placeholder forms. This application takes the opposite approach—an **editorial light-theme architecture** built around three principles:

1. **Proof Over Buzzwords** — Pairs a split-screen hero and real studio portrait with verifiable metrics (`142` public GitHub repositories since `2019`, `4+ years` of enterprise IT infrastructure support at Efir-az MMC) and direct links to live repositories.
2. **Real Backend Correspondence** — The Contact hub isn't a dead `mailto:` wrapper. Visitors submit inquiries to a live Express REST API (`/api/messages`) backed by client-side state synchronization, allowing messages to be inspected, marked as reviewed, or deleted on the spot.
3. **Zero-Latency Editorial UX** — Instant client-side navigation across **Home**, **About**, **Work**, **Notes**, and **Contact** views (including legacy `/index.php` and `/about.php` route compatibility), keyboard-accessible modals (`ESC` to close), and `prefers-reduced-motion` support.

---

## Visual Tour

### 1. Editorial Split-Screen Hero & Metrics Strip
Clean typographic hierarchy (`Fraunces` display serif + `Plus Jakarta Sans`), top-aligned studio portrait framing, and a 4-column tabular metrics strip.

![Hero Overview](docs/screenshots/hero-overview.jpg)

---

### 2. Filterable GitHub Showcase & Case Study Reader
Interactive discipline filters (`All`, `Security`, `AI Tools`, `Data & BI`, `Media & Web`) with resilient image framing and full case-study modals linking directly to each repository.

![Projects Showcase](docs/screenshots/projects-showcase.jpg)

---

### 3. Interactive Contact Form & Saved Messages Inbox
Validated inquiry submission wired to `/api/messages` alongside a real-time **Saved Messages** archive where inquiries can be reviewed (`New` / `Reviewed`) or removed cleanly.

![Contact and Saved Messages](docs/screenshots/contact-messages.jpg)

---

## Featured GitHub Projects

| Project | Domain | Stack | Highlight |
|---|---|---|---|
| [**isiSec**](https://github.com/IsmayilOfficial/isi_sec) | Security | Rust · Electron · React · TS | 4-layer antivirus prototype (SHA-256, YARA, heuristics, cloud lookup) + AES-256-GCM quarantine |
| [**Nigar**](https://github.com/IsmayilOfficial/Nigar-headhunter) | AI Tools | TypeScript · React · LLM | Multilingual AI career assistant in Azerbaijani & Russian with ATS-ready CV generation |
| [**Mini BI (FMdataA)**](https://github.com/IsmayilOfficial/FMdataA) | Data & BI | TypeScript | Lightweight Power BI-style CSV/Excel importer, cross-filtered charts, and bilingual insights |
| [**StarryWalls**](https://github.com/IsmayilOfficial/StarryWalls) | AI Tools | TypeScript | AI desktop wallpaper generator with Windows icon safe-zone grid & weather blending |
| [**KinoVault**](https://github.com/IsmayilOfficial/KinoVault) | Media & Web | TypeScript · React | Online cinema catalog web app used as a live responsive UI & regression testbed |
| [**YouTube Analysis Suite**](https://github.com/IsmayilOfficial/YouTube-Analysis) | Data & BI | Python · Jupyter · NLP | 15+ analytical notebooks covering trending prediction and aspect-based sentiment analysis |

---

## What's Inside

- **5 Dedicated Views** — `Home`, `About`, `Work`, `Notes`, and `Contact` via clean History API routing (`/`, `/about`, `/work`, `/notes`, `/contact`, plus `/about.php` and `/index.php`).
- **Interactive Experience & Skills Matrix** — Filter career history across `All`, `QA & Testing`, `IT Systems`, and `Builder` tracks, covering Playwright, Pytest, Postman, SQL verification, Active Directory, GPO, and 1C support.
- **Full-Article Reading Room (`Notes`)** — Filterable essays on QA methodology, SQL truth checks, AI-assisted prototyping, and lessons across 142 repositories.
- **Accessible Case Study & Article Modals** — Backdrop dismissal, `ESC` keyboard handling, `40px+` touch targets, and WCAG AA contrast ratios.

---

## Architecture & API

```mermaid
flowchart LR
    A[Browser / React 19 SPA] -->|History Routing| B[Home · About · Work · Notes · Contact]
    A -->|GET / POST / PATCH / DELETE| C[Express 5 Server :3000]
    C -->|Dev Mode| D[Vite Middleware HMR/ESM]
    C -->|Production| E[Static dist/ Bundle]
    C -->|Validates & Persists| F[In-Memory Message Store]
    A <-->|Mirrors Inquiries| G[Browser localStorage]
```

### REST Endpoints (`server.ts`)

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/messages` | Fetch all saved correspondence sorted newest-first |
| `POST` | `/api/messages` | Validate (`name`, `email`, `topic`, `message`) and store a new inquiry |
| `PATCH` | `/api/messages/:id` | Toggle `read` status (`New` ↔ `Reviewed`) |
| `DELETE` | `/api/messages/:id` | Delete a saved message entry |

---

## Project Structure

```text
.
├── docs/screenshots/          # README visual previews
├── public/assets/aistudio/    # Studio portrait asset
├── src/
│   ├── assets/images/         # Project editorial photography
│   ├── components/
│   │   ├── AboutSection.tsx   # Biography, filterable timeline & skills matrix
│   │   ├── ArticleModal.tsx   # Full-screen essay reader
│   │   ├── ContactSection.tsx # Validated contact form + Saved Messages inbox
│   │   ├── Footer.tsx         # Minimalist editorial footer
│   │   ├── Header.tsx         # 3-zone top navigation bar + mobile drawer
│   │   ├── MediaFrame.tsx     # Resilient image container with CSS fallback
│   │   ├── NotesSection.tsx   # Filterable QA & engineering articles
│   │   ├── ProjectModal.tsx   # Case study modal with direct GitHub link
│   │   └── ProjectsShowcase.tsx
│   ├── data/portfolioData.ts  # Typed profile, projects, timeline & notes
│   ├── App.tsx                # Route orchestration & hero layout
│   ├── index.css              # Tailwind v4 theme tokens & reduced-motion rules
│   └── main.tsx               # React root entry
├── server.ts                  # Express 5 server + /api/messages + Vite dev middleware
├── index.html                 # Google Fonts & OpenGraph metadata
├── package.json               # Scripts & dependencies
└── tsconfig.json              # Strict TypeScript config
```

---

## Quick Start

**Prerequisites:** Node.js 22+ and npm

```bash
# 1. Clone the repository
git clone https://github.com/IsmayilOfficial/newsite.git
cd newsite

# 2. Install dependencies
npm install

# 3. Start the development server on http://localhost:3000
npm run dev
```

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts Express + Vite middleware on `http://0.0.0.0:3000` |
| `npm run build` | Builds the production client bundle into `dist/` |
| `npm start` | Runs the production Express server on port `3000` |
| `npm run lint` | Runs strict TypeScript type checking (`tsc --noEmit`) |

---

## Let's Connect

**Ismayil Tahmazov** — QA Engineer · IT Specialist · AI & Web Builder (`Baku, Azerbaijan`)

- **GitHub:** [github.com/IsmayilOfficial](https://github.com/IsmayilOfficial)
- **LinkedIn:** [linkedin.com/in/ismayil-tahmazov-3bab17141](https://www.linkedin.com/in/ismayil-tahmazov-3bab17141/)
- **Email:** [tahmazov.ismayil@gmail.com](mailto:tahmazov.ismayil@gmail.com)

> *Open to full-time on-site QA roles in Baku and remote freelance QA, data, or web engagements.*
