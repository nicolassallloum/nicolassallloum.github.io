# NixoTech Portfolio — Nicolas Salloum

Professional personal portfolio website for **Nicolas Salloum** under the **NixoTech** brand.

Production domain: `https://nicolassalloum.me`

## Tech Stack

- Vue 3
- TypeScript
- Vite
- Tailwind CSS
- Vue Router
- Pinia-ready structure
- Nginx + VPS deployment-ready

## Pages Included

1. Home
2. About Me
3. Experience
4. Projects
5. Project Details
6. Applications
7. Services
8. Skills
9. Certificates
10. Architecture Diagrams
11. Screenshots
12. Case Studies
13. Database Engineering
14. API Documentation
15. Blog / Technical Articles
16. Contact

## Install Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

Production build output:

```text
dist/
```

## Environment Variables

Copy `.env.example` to `.env` and update links:

```bash
cp .env.example .env
```

## Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
├── src/
│   ├── assets/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── router/
│   ├── data/
│   ├── App.vue
│   └── main.ts
├── deploy/
│   ├── nginx.conf
│   └── deploy-vps.md
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial NixoTech portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nixotech-portfolio.git
git push -u origin main
```

## Deployment Summary

1. Create VPS with Ubuntu 22.04 LTS or 24.04 LTS.
2. Point Cloudflare DNS A records for `@` and `www` to VPS IP.
3. Install Nginx, Node.js LTS, npm/pnpm, Git, Certbot, and UFW.
4. Clone repo into `/var/www/nicolassalloum.me`.
5. Run `npm install` and `npm run build`.
6. Configure Nginx using `deploy/nginx.conf`.
7. Enable SSL using Let’s Encrypt Certbot.
8. Test `https://nicolassalloum.me`.

## Branding Assets To Replace

- Professional portrait image
- CV PDF at `public/assets/Nicolas-Salloum-CV.pdf`
- Open Graph image
- Screenshots
- Architecture diagrams
- Certificate images
- Social profile links

## Contact Form Note

The current contact page is static and includes validation-ready fields. Connect it later to one of:

- Node.js / Express.js contact API
- Formspree
- Netlify Forms
- Serverless API endpoint
- PostgreSQL-backed message storage

## Real Portfolio Content Included

This updated package includes Nicolas Salloum / NixoTech real portfolio content from the provided profile notes, including VALOORES experience, expanded services, detailed skills, real certificate names, future applications, project descriptions, and technical blog topics.

Before publishing, replace placeholder social links with the final LinkedIn, GitHub, Instagram, and TikTok URLs, and replace `public/assets/Nicolas-Salloum-CV.pdf` with the real CV file.
