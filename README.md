# Madhav eServices CSC

**Your Trusted Digital Service Partner** — Barpeta Road, Assam, India – 781315.

A modern, responsive, privacy-first static website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide Icons**, configured for deployment on **GitHub + Cloudflare Pages**.

---

## Quick Configuration

All editable business details (WhatsApp number, phone number, email, full shop address, business hours, Google Maps embed URL, social links, and canonical site URL) are stored in one central file:

- [`src/config/business.ts`](src/config/business.ts)

Service categories and individual service details are configured in:

- [`src/data/services.ts`](src/data/services.ts)

> **Important:** Before going live, update the placeholder phone number, WhatsApp number (`91XXXXXXXXXX`), email, full shop address, and `siteUrl` in `src/config/business.ts` (and update `public/sitemap.xml` and `public/robots.txt` if using a custom domain).

---

## Local Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Deploying to Cloudflare Pages via GitHub

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Madhav eServices CSC website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages**
   - Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
   - Select your GitHub repository.
   - Configure the build settings:
     - **Framework preset:** `Vite` (or `None`)
     - **Build command:** `npm run build`
     - **Build output directory:** `dist`
   - Click **Save and Deploy**.

3. **SPA Routing**
   - `public/_redirects` is included (`/* /index.html 200`) so all client-side routes (`/services`, `/about`, `/contact`, etc.) work seamlessly on direct visits and page refreshes.

---

## Project Structure

```text
src/
  components/   # Reusable UI components (Header, Footer, ServiceCard, WhatsAppButton, etc.)
  config/       # Central business configuration (src/config/business.ts)
  data/         # Service categories & service items (src/data/services.ts)
  hooks/        # Theme & per-page SEO metadata hooks
  layouts/      # MainLayout with accessible skip link, header, footer, floating WhatsApp
  pages/        # Route pages (Home, About, Services, ServiceDetail, Contact, Policies, 404)
  sections/     # Homepage & shared sections (Hero, Trust, ServicesPreview, HowItWorks, Contact)
  styles/       # Tailwind CSS v4 theme & design tokens
  utils/        # WhatsApp URL builder
```
