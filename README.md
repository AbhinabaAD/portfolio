# Abhinaba Dey: Developer Portfolio

A dark, minimal, responsive portfolio built with React, Vite and Tailwind CSS. It is a static frontend with no backend.

## Features
- Sticky navbar with active-section highlighting, smooth scrolling and a mobile menu
- Hero, About, Skills, Projects (expandable details), Education, Certifications, Currently Learning, Contact, Footer
- Subtle scroll animations that respect `prefers-reduced-motion`
- All personal content lives in one file: `src/data/portfolio.js`
- Accessible: semantic HTML, skip link, visible focus states, labelled form fields

## Tech stack
React 18, Vite 5, Tailwind CSS 3, Framer Motion, Lucide React

## Project structure
```
index.html            page shell, SEO tags, fonts
vercel.json           Vercel build settings and SPA rewrite
public/               favicon.svg and resume.pdf (you add this)
src/data/portfolio.js  ALL editable content
src/components/       Navbar, Hero, About, Skills, Projects, Education, Certifications, Contact, Footer, ui
```

## Installation and local development
Requires Node.js 18 or newer.
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build
```bash
npm run build      # outputs to dist/
npm run preview    # serves the production build locally
```

## Before you deploy
1. Add your resume as `public/resume.pdf` (the Download Resume button links to `/resume.pdf`).
2. Edit `src/data/portfolio.js` if anything needs changing.
3. Contact form: with no setup it opens the visitor's email app (mailto). To send messages directly, create a free form endpoint (for example at Formspree), then set `VITE_FORM_ENDPOINT` (see `.env.example`) locally and in Vercel.

## Deploy to GitHub and Vercel
1. Create an empty repository on GitHub (for example `portfolio`), no README.
2. Push the project:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/AbhinabaAD/portfolio.git
   git push -u origin main
   ```
3. Go to https://vercel.com, sign in with GitHub, click **Add New > Project** and import the repository.
4. Vercel detects Vite. Keep: Build Command `npm run build`, Output Directory `dist`. (`vercel.json` already sets these.)
5. Optional: add `VITE_FORM_ENDPOINT` under Environment Variables.
6. Click **Deploy**. In about a minute you get a URL like `https://portfolio-xxxx.vercel.app`.
7. Optional: rename the project under Settings > General for a cleaner URL, or add a custom domain under Settings > Domains.
8. Every `git push` to `main` redeploys automatically.

Use the final URL on your resume, LinkedIn and GitHub profile.
