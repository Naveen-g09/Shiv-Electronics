# Shiv Electronics Website

Modern responsive React + Tailwind landing page for **Shiv Electronics**, designed as a local business portfolio and Google Ads landing page.

## Tech Stack
- React (Vite)
- TailwindCSS
- Mobile-first responsive design
- Vercel-ready deployment

## Project Structure

```
src/
  assets/
    images.js
  components/
    Navbar.jsx
    Hero.jsx
    StatsStrip.jsx
    OwnerSection.jsx
    ServicesSection.jsx
    BrandsSection.jsx
    WhyChooseSection.jsx
    ReviewsSection.jsx
    GallerySection.jsx
    FaqSection.jsx
    LocationSection.jsx
    ContactSection.jsx
    FloatingWhatsApp.jsx
    Footer.jsx
  pages/
    App.jsx
  styles/
    index.css
  main.jsx
```

## Add Real Images
Place your photos in `public/images` using these names:
- `shop-exterior.jpg`
- `owner-ramesh-purohit.jpg`
- `shop-interior.jpg`
- `product-shelves.jpg`
- `repair-work.jpg`

Brand logos:
`public/images/brands/*.svg`

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this repo to GitHub.
2. In Vercel, click **Add New Project** and import the repository.
3. Framework preset: **Vite** (auto-detected).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy**.

