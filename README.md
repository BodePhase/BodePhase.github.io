<div align="center">
  <img alt="Massimiliano Favetta Logo" src="./static/favicon.svg" width="88" />
  <h1>Massimiliano Favetta — Portfolio</h1>
  <p>
    Personal engineering portfolio built with <strong>Gatsby v5</strong>, <strong>React 18</strong>, <strong>Styled Components</strong>, and <strong>Framer Motion</strong> — hosted on <a href="https://BodePhase.github.io" target="_blank" rel="noopener noreferrer">GitHub Pages</a>.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Node.js-24_LTS-2ecc71?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 24 LTS" />
    <img src="https://img.shields.io/badge/Gatsby-v5-663399?style=flat-square&logo=gatsby&logoColor=white" alt="Gatsby v5" />
    <img src="https://img.shields.io/badge/React-18.3-61dafb?style=flat-square&logo=react&logoColor=black" alt="React 18" />
    <img src="https://img.shields.io/badge/Lighthouse-100%2F100-2ecc71?style=flat-square&logo=lighthouse&logoColor=white" alt="Lighthouse 100" />
  </p>
</div>

---

## Highlights & Features

- **Cyber-Glass Design System:** Dark charcoal surfaces (`#1e1f1e`) with emerald accents (`#2ecc71`), SVG isometric monogram (`MF`), engineering blueprint grid, ambient orbs, and a 60 FPS pointer-tracked spotlight (automatically disabled on touch devices and when `prefers-reduced-motion` is enabled).
- **Interactive Hero Terminal (`bash`):** Built-in command-line shell supporting `neofetch` (ASCII art + system specs), `whoami`, `skills`, `chess`, `demo`, `projects`, `github`, `contact`, `resume`, `clear`, **`Tab` autocompletion**, and **`↑`/`↓` command history**.
- **In-Page Project Sandboxes:** Live interactive modals directly inside the portfolio to test featured projects without leaving the page:
  - **Torchfish:** Playable chessboard with real-time move history, captured pieces, and Kasparov policy move demo.
  - **whodontfollowyou:** Local-only Instagram JSON analytics dashboard with whitelist filtering, `.txt` export, and live `.json` upload support.
  - **Exam Schedule:** Sapienza exam tracker with `localStorage` session persistence and Google Calendar sync toggle.
- **Smooth Navigation & Micro-Interactions:** Scroll-spy desktop navbar and experience tabs animated via Framer Motion `layoutId`, mobile slide-out drawer with focus/keyboard handling, and clipboard terminal action in the contact section.
- **Performance & Architecture:** Production bundle under ~350 KiB, Gatsby v5 native `Head` API (zero `react-helmet` overhead), SSR hydration-safe React 18 hooks, GPU-composited animations, and full Lighthouse scores (**100** Performance, Accessibility, Best Practices, SEO).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Gatsby v5 (SSG + Native Head API) |
| **UI Library** | React 18.3 |
| **Styling** | Styled Components v5 (`Inter`, `Space Grotesk`, `JetBrains Mono`, `VT323`) |
| **Animations** | Framer Motion v11 |
| **Data & Media** | GraphQL, Markdown (`gatsby-transformer-remark`), `gatsby-plugin-image` / `sharp` |
| **Runtime** | Node.js v24 LTS (`.nvmrc`) |

---

## Local Development

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/BodePhase/BodePhase.github.io.git](https://github.com/BodePhase/BodePhase.github.io.git)
   cd BodePhase.github.io
   ```

2. **Activate Node.js 24 LTS via NVM:**
   ```bash
   nvm use
   ```

3. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

4. **Run the development server (`http://localhost:8000`):**
   ```bash
   npm start
   ```

5. **Build and preview the production bundle (`http://localhost:9000`):**
   ```bash
   npm run clean && npm run build && npm run serve
   ```

---

## License

MIT License — see [LICENSE](./LICENSE) for details.
