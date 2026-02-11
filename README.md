# Premium Developer Portfolio

A highly interactive, modern portfolio website built with **React**, **TypeScript**, and **Vanilla CSS**. This project features a gamified home screen, fluid background animations, and a sleek glassmorphism UI.

## Key Features

- **Gamified Experience:** A fully functional **Snake game** integrated into the "Hello" page. Complete the challenge to unlock the developer's GitHub profile.
- **Modern Aesthetic:**
  - **Glassmorphism:** High-end translucent panels with deep blurs and subtle borders.
  - **Interactive Background:** Dynamic "blobs" that track mouse movement globally for an immersive feel.
  - **Fluid Animations:** Morphing shapes and smooth transitions throughout the site.
- **Code-Themed Design:** UI inspired by high-quality code editors, including line numbers and syntax highlighting.
- **Custom 404 Page:** A unique "Code Editor Error" page with neon glitch effects and sequential typing animations.
- **Modular Architecture:** Content is strictly separated from logic, making it easy to customize via a single data file.

## Tech Stack

- **Framework:** [React 18+](https://reactjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Bundler:** [Vite](https://vitejs.dev/)
- **Styling:** Custom Vanilla CSS (No frameworks for maximum control)
- **Routing:** [React Router 6](https://reactrouter.com/)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   ```
2. Navigate to the project directory:
   ```bash
   cd portfolio-website
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Customization

Most of the content (name, role, social links, projects) is managed in a single configuration file:

- **Edit Content:** `/src/data/portfolio.ts`
- **Global Styles:** `/src/index.css`
- **Component Styles:** `/src/App.css`

## Build & Deployment

To generate a production build:

```bash
npm run build
```

The output will be in the `/dist` folder, ready for deployment to platforms like Netlify, Vercel, or GitHub Pages.

---

Built with ❤️ by **[Asliddin GOYIBNAZAROV](https://github.com/goyibnazarovasliddin)**
