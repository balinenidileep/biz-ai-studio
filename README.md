# BIZ AI Studio — Website Starter

A premium dark-mode digital agency website built with Next.js App Router, React, TypeScript, GSAP ScrollTrigger and React Three Fiber.

## Included
- Cinematic BIZ AI landing page with an animated procedural 3D sculpture.
- GSAP reveal animations triggered by scrolling.
- Services, positioning, portfolio and contact sections.
- Three responsive demo microsites: EstateX, AutoVerse and MediSphere.
- SEO metadata, Open Graph defaults, reduced-motion support and responsive layouts.

## Requirements
- Node.js 20.9+ (use a current supported LTS release)
- npm 10+

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm run start
```

## Before launch
1. Confirm legal business name, registered address and contact details.
2. Replace `hello@bizai.in` with the monitored business inbox.
3. Set `NEXT_PUBLIC_SITE_URL` to the real domain.
4. Add real project photography / licensed 3D assets; current demo visuals are procedural CSS/3D concept art.
5. Implement a server-side contact endpoint and connect CRM/email delivery with spam protection and consent text.
6. Add analytics, cookie/privacy notice as required for target markets, sitemap, robots, favicon and social preview artwork.
7. Configure domain DNS, HTTPS, deployment environment variables, monitoring and backups.

## Suggested deployment
Vercel is the fastest path for this Next.js marketing site. AWS Amplify or a containerized AWS deployment are alternatives if you want the marketing site closer to your existing AWS environment. Do not put API keys in `NEXT_PUBLIC_*` variables.

## Routes
- `/` — BIZ AI agency site
- `/demos/estatex` — real estate concept
- `/demos/autoverse` — automotive concept
- `/demos/medisphere` — healthcare concept

## Architecture direction
Keep the agency marketing site frontend-first and fast. Add Spring Boot services only for real business workflows such as lead management, client portals, quoting, authentication or CRM integrations. Avoid adding a backend before those workflows are defined.

## Production deployment (GitHub + Vercel)
1. Create a **private** GitHub repository named `biz-ai-studio`.
2. Push this project to the repository's `main` branch.
3. In Vercel, choose **Add New → Project**, import `biz-ai-studio`, and keep the detected Next.js defaults.
4. Set `NEXT_PUBLIC_SITE_URL=https://bizai.ai` for Production, Preview, and Development as appropriate.
5. Deploy a preview first; verify the homepage and all three `/demos/*` routes.
6. Add `bizai.ai` and `www.bizai.ai` in Vercel → Project → Settings → Domains. Use the exact DNS records Vercel displays for this project; DNS targets can vary by account and configuration.
7. Configure the apex domain as canonical and redirect `www` to the apex (or choose the reverse consistently).
8. Verify HTTPS, `https://bizai.ai/robots.txt`, and `https://bizai.ai/sitemap.xml` after DNS propagation.

## Git setup
```bash
git init
git add .
git commit -m "Initial BIZ AI website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/biz-ai-studio.git
git push -u origin main
```

## DNS and email safety
The website uses `bizai.ai`; the supplied mailbox is `hello@bizai.in`. These are separate domains. Do not replace or delete the existing MX, SPF, DKIM, or DMARC records for `bizai.in`. Website DNS changes belong only to `bizai.ai`. Keep the mail provider's current records intact.

## Launch gates
- Run `npm install`, `npm run lint`, `npm run typecheck`, and `npm run build` locally and in CI.
- Add licensed final imagery, social share artwork, favicon and brand assets.
- Confirm legal entity details, privacy notice, terms, cookie/analytics choices and contact consent text.
- Implement a server-side lead form with validation, rate limiting, spam protection and monitored email/CRM delivery before advertising lead capture.
- Test keyboard navigation, reduced motion, mobile layouts, Core Web Vitals and 404/500 handling.
- Configure Vercel deployment protection for previews, team access and rollback procedure.
