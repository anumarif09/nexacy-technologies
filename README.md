# Nexacy Technologies — Website

"Building the Future with Intelligent Software."

A premium, animated marketing site built with React + Vite, Tailwind CSS, and Framer Motion.

## 1. Install

```bash
npm install
```

## 2. Configure the API (optional, for the contact form)

Copy `.env.example` to `.env` and point it at your ASP.NET Core Web API:

```bash
cp .env.example .env
```

```
VITE_API_BASE_URL=https://localhost:5001/api
```

The contact form posts to `POST {VITE_API_BASE_URL}/contact`. See `src/utils/api.js`
for the exact request shape and a suggested C# DTO.

## 3. Run locally

```bash
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

## 4. Build for production

```bash
npm run build
npm run preview   # optional local preview of the production build
```

The optimized static site is generated in `dist/`.

## 5. Deploy to a domain

Any static host works since this is a fully static Vite build:

- **Vercel / Netlify**: connect the repo, build command `npm run build`, output directory `dist`.
- **Your own server / cPanel / IIS**: run `npm run build` and upload the contents of `dist/`
  to your web root, then point your domain's DNS (A or CNAME record) at that host.
- **Azure Static Web Apps**: pairs naturally with an ASP.NET Core Web API backend.

## Project Structure

```
src/
  components/   Reusable UI building blocks (Navbar, Footer, Button, GlassCard, etc.)
  sections/     Page sections (Hero, About, Services, CEO, Process, Portfolio, ...)
  pages/        Route-level composition (Home.jsx)
  hooks/        Custom hooks (scroll progress, count-up, on-screen detection)
  utils/        Static content (data.js) and the API client (api.js)
```
