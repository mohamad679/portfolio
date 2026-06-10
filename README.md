# Mohammad Asgari — Portfolio Website

A production-grade Next.js 16 portfolio for Mohammad Asgari. Features custom dynamic static UI components, Framer Motion animations, Lenis smooth scrolling, and a Three.js neural network interactive hero background.

## Features

- **Dynamic Showcase**: Responsive UI with dark background theme (`bg-[#050505]`) and glassmorphism cards (`backdrop-blur-sm`).
- **Interactive Three.js Background**: High-performance interactive neural network visualization on the Hero section.
- **Project Detail & Demos**: Structured project pages with interactive sandboxes embedded in iframes.
- **Technical Blog**: Integrated MDX blog support.
- **Secure Contact Form**: Bot trap honeypot protection, HTML-escaping to prevent XSS, and server-side rate limiting (combining memory fallback and Upstash Redis).
- **SEO & Performance**: Configured sitemap, robots.txt, semantic HTML structures, and responsive layouts.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Smooth Scroll**: Lenis
- **3D Graphics**: Three.js, React Three Fiber (R3F)
- **Forms**: React Hook Form, Zod
- **Backend Service**: Resend (email delivery), Upstash Redis (rate limiting)

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone or copy the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Open `.env.local` and populate the required keys.

### Running Locally

To run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the portfolio.

### Build and Lint

To verify TypeScript compilation, Next.js build correctness, and ESLint conformity:

```bash
# Run linting
npm run lint

# Build production bundle
npm run build
```

## Setup & Configuration

### Site Customizations (`data/site.ts`)

Centralized configurations for social links, universities, and asset availabilities are defined in [site.ts](file:///Users/mohsenshamsijazeb/.gemini/antigravity-ide/scratch/portfolio/data/site.ts).
- Update `email`, `githubUrl`, and `linkedinUrl`.
- Configure `cvAvailable` to `true` once your resume is placed inside the `public/` directory (e.g., `public/cv.pdf`).
- Define your BSc university name in `university.bsc`.

### Contact Form Rates and Limits

The contact form uses **Upstash Redis** for persistent rate limiting across request instances. 
- Populate `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in `.env.local` to leverage this.
- If these keys are not set, the contact form automatically falls back to an **in-memory IP-based limiter**.

## Deployment

Refer to [DEPLOY.md](file:///Users/mohsenshamsijazeb/.gemini/antigravity-ide/scratch/portfolio/DEPLOY.md) for full, step-by-step instructions on deploying the portfolio on Vercel, linking custom domains on Namecheap, and registering with Google Search Console.
