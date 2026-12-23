# therama.dev

Personal website and landing page for Rama Subba Reddy, live at [therama.dev](https://therama.dev).

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (Pages Router with static export)
- **UI:** [React](https://react.dev/) 19, [Tailwind CSS](https://tailwindcss.com/) v4
- **Animation:** [Motion](https://motion.dev/) (`motion/react`)
- **Icons:** [Font Awesome](https://fontawesome.com/)
- **Deployment:** Static export (`out/`) deployed to Vercel via GitHub Actions

## Features

- Home, About, Privacy, and Terms pages with smooth route transitions
- Light and dark theme support with `localStorage` persistence and pre-hydration bootstrap
- External links to [portfolio.therama.dev](https://portfolio.therama.dev), [apps.therama.dev](https://apps.therama.dev), and social profiles
- Fully static build (`output: 'export'`)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v22 recommended, matching CI)
- `npm`

### Installation & Local Development

```bash
git clone https://github.com/therama-dev/therama.dev.git
cd therama.dev
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the static site into `out/`
- `npm run preview` — Preview the exported `out/` directory locally

## Project Structure

```text
therama.dev/
├── .github/workflows/deploy.yml  # CI/CD deployment to Vercel
├── components/                   # Layout, header, footer, theme, and transition components
├── lib/site.js                   # Site metadata, navigation items, and social links
├── pages/                        # Next.js Pages Router routes (_app, _document, index, about, privacy, terms)
├── public/                       # Static assets and Open Graph images
├── styles/globals.css            # Tailwind CSS v4 theme variables and global styles
├── next.config.js                # Next.js static export configuration
├── postcss.config.js             # PostCSS configuration
└── package.json                  # Dependencies and scripts
```

## License

MIT
