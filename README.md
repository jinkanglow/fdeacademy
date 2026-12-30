<div align="center">

# 🎓 FDE Academy

### The Open Curriculum for Forward Deployed Engineers

**Learn the craft of shipping software where it matters most — at the customer's side.**

[![Live Site](https://img.shields.io/badge/🌐_Live_Site-fdeacademy-blue?style=for-the-badge)](https://fdeacademy-tau.vercel.app/en)
[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Bilingual](https://img.shields.io/badge/🌏_EN_|_中文-Bilingual-green?style=for-the-badge)]()


</div>

---

## What is FDE Academy?

FDE Academy is a free, bilingual learning platform for **forward deployed engineers** — the people who sit between product, engineering, and the customer to make complex software work in the real world.

Whether you're building data pipelines at a client site, deploying AI models into enterprise workflows, or translating stakeholder needs into running systems, this curriculum was built for you.

> 🇺🇸 English and 🇨🇳 Simplified Chinese — every lesson, both languages.

---

## ✨ What's Inside

| | Track | What You'll Learn |
|---|---|---|
| 🤖 | **AI Engineering** | Agents, RAG, model deployment, voice systems, evaluation |
| 🏗️ | **Data Architecture** | Pipelines, ontologies, knowledge graphs, data modeling |
| 🏢 | **Enterprise Delivery** | Stakeholder mapping, change management, production readiness |
| 💼 | **Business & Strategy** | Scope management, client engagement, technical debt |
| 🚀 | **Software Deployment** | CI/CD, feature flags, observability, SRE patterns |

**Plus:**
- 🔍 **Full-text search** across all lessons and glossary terms
- 📖 **Engineering glossary** with cross-linked definitions
- ⚖️ **Engineering judgments** — real decision frameworks, not just theory
- 🤝 **Agent-friendly** — structured `llms.txt` endpoints for AI consumption

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Astro 5](https://astro.build/) + MDX |
| Interactive UI | React + TypeScript |
| Search | [Pagefind](https://pagefind.app/) (static, client-side) |
| Testing | Vitest (unit) + Playwright (e2e) |
| Hosting | Vercel |

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/jinkanglow/fdeacademy.git
cd fdeacademy

# Install dependencies
npm install

# Start developing
npm run dev
```

Open **http://localhost:4321** and start exploring.

---

## 📂 Project Structure

```
src/
├── components/    UI and interactive components
├── content/       Lessons, tracks, and glossary (EN + ZH)
├── data/          Navigation, tools, curriculum data
├── layouts/       Page layouts
├── pages/         Astro routes with i18n
└── styles/        Global and feature styles
scripts/           Content validation and utilities
tests/             Unit and browser tests
benchmarks/        Engineering judgment evaluation suite
```

---

## 📋 Available Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start local dev server |
| `npm run build` | Production build + search index |
| `npm run preview` | Preview the production build |
| `npm run check` | Astro + TypeScript diagnostics |
| `npm run lint` | ESLint |
| `npm run validate:content` | Validate lesson frontmatter and content |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Browser tests (Playwright) |

---

## 🤝 Contributing

Contributions are welcome! Whether it's fixing a typo, adding a lesson, or improving the UI.

**Before opening a PR:**

```bash
npm run validate:content   # Content schema checks
npm run check              # Type checks
npm run lint               # Linting
npm test                   # Unit tests
npm run build              # Full build
```

> **Note:** Content changes should include both English and Simplified Chinese versions. Follow the existing content schemas under `src/content/`.

---

## 📄 License

FDE Academy is licensed under the [MIT License](LICENSE). You may use, copy, modify, distribute, sublicense, and sell copies of the software, subject to the license terms.

---

<div align="center">

**Built for the engineers who ship where it matters most.**

[Explore FDE Academy →](https://fdeacademy-tau.vercel.app/en)

</div>
