# Giridhar Sri Anand Sai Vanama — Personal Portfolio

Personal engineering portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Lucide icons.

## Sections

- Navigation bar (desktop and responsive mobile menu)
- Hero section
- About me
- Projects (5 repositories with equal grid representation)
- Technical interests and skills
- Education (B.Tech AI & ML, VVITU, expected graduation 2029)
- Hackathons & Achievements
- Contact & Footer

## Local Development

```bash
npm install
npm run dev
```

## Production Build Verification

```bash
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

### Option 1: GitHub + Vercel Dashboard
1. Push this repository to GitHub (`git init`, `git add .`, `git commit -m "Initial portfolio"`, `git remote add origin <repo-url>`, `git push -u origin main`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New -> Project**.
3. Import the GitHub repository (Vercel automatically detects Next.js with `npm run build`).
4. Click **Deploy** (no environment variables or API keys are required).

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```
