# Giridhar Sri Anand Sai Vanama — Personal Portfolio

Personal engineering portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Lucide icons.

## Sections

- Responsive Navigation (`Home`, `About`, `Skills`, `Projects`, `Education`, `Contact`) with active-section tracking and GitHub/LinkedIn shortcuts
- Editorial Hero with `PORTFOLIO` masthead, profile portrait, and quick actions
- About Me
- Selected Projects (5 equal-priority GitHub repositories synced with server-side fallback)
- Skills & Expertise (distinguishing verified repository technologies from B.Tech AI & ML coursework)
- Education (B.Tech in Artificial Intelligence and Machine Learning, VVITU, expected graduation 2029)
- Contact (configurable direct channels, GitHub QR code, and server-validated `/api/contact` form)
- Footer with navigation shortcuts

## Configuration & Environment Variables

Copy `.env.example` to `.env.local` (or set in Vercel Project Settings -> Environment Variables):

- `NEXT_PUBLIC_CONTACT_EMAIL` — Optional public contact email displayed in Contact and Footer
- `NEXT_PUBLIC_CONTACT_PHONE` — Optional public phone number displayed in Contact
- `NEXT_PUBLIC_LOCATION` — Optional public location displayed in Contact
- `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (and optional `RESEND_FROM_EMAIL`) — Enables live email delivery from the contact form via Resend
- `CONTACT_WEBHOOK_URL` — Alternative live delivery via Formspree or a JSON webhook
- `GITHUB_TOKEN` — Optional server-side token to raise GitHub API rate limits (never prefix with `NEXT_PUBLIC_`)

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

### Option 1: GitHub + Vercel Dashboard
1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New -> Project**.
3. Import the repository (Vercel automatically detects Next.js with `npm run build`).
4. Add your environment variables from `.env.example` in **Settings -> Environment Variables**.
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```
