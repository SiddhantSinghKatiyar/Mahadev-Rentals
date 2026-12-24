# Mahadev Rentals — Mahadev Unipessoal Lda

A modern, bilingual web application for **Mahadev Unipessoal Lda**, a vehicle rental service based in Almeirim, Portugal. Built with React, Vite, Tailwind CSS, and Framer Motion to deliver a smooth, responsive browsing and booking inquiry experience.

- **Live Website:** [https://www.mahadevrentals.online/](https://www.mahadevrentals.online/)
- **Repository:** [https://github.com/SiddhantSinghKatiyar/Mahadev-Rentals.git](https://github.com/SiddhantSinghKatiyar/Mahadev-Rentals.git)

---

## Features

- **Bilingual Interface (PT / EN):** Instant toggle between Portuguese (default) and English using React Context, persisted in `localStorage`.
- **Filterable Vehicle Fleet (`/cars`):** Browse vehicles by category (`All`, `Vans`, `Hatchbacks & Wagons`, `Electric`) with specifications and an interactive multi-image gallery modal loaded dynamically via `import.meta.glob`.
- **Vehicle Inquiry & Catalog (`/contact`):** Embedded Google Forms inquiry section (supports pre-selecting a vehicle via `?vehicle=` query parameter), direct support actions, and a downloadable PDF fleet catalog (`mahadev-rentals-catalog.pdf`).
- **Location & Directions:** Interactive location section highlighting headquarters in Almeirim, Portugal with a direct Google Maps directions link.
- **Floating WhatsApp Support:** Quick-access WhatsApp contact button across pages.
- **Mobile App Showcase (`/app`):** Overview of planned/companion mobile app features.
- **Legal Pages (`/privacy`, `/terms`):** Dedicated Privacy Policy and Terms of Service routes.
- **Smooth Animations & Responsive Design:** Powered by Framer Motion, Tailwind CSS v4, and Lucide icons.
- **SPA Deployment Ready:** Includes Vercel rewrites (`vercel.json`), Netlify-style `_redirects`, and a post-build script (`scripts/postbuild.js`) that generates `404.html` and static route fallbacks for direct URL refreshes.

---

## Available Fleet

| Vehicle | Category | Seats | Fuel | Transmission | Color |
| :--- | :--- | :---: | :--- | :--- | :--- |
| Fiat Talento | Vans | 9 | Diesel | Manual | Black |
| Fiat Tipo | Hatchbacks & Wagons | 5 | Petrol | Manual | White |
| Hyundai H-1 | Vans | 9 | Diesel | Automatic | White |
| Mercedes-Benz Vito Tourer | Vans | 9 | Diesel | Automatic | Black |
| Mercedes-Benz Vito | Vans | 3 | Diesel | Manual | Black |
| MG 4 Electric | Electric | 5 | 100% Electric | Automatic | White |
| Peugeot 308 SW | Hatchbacks & Wagons | 5 | Petrol | Automatic | Black |

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`, `clsx`, `tailwind-merge`)
- **Routing:** [React Router DOM v7](https://reactrouter.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting:** [Oxlint](https://oxc.rs/)

---

## Project Structure

```text
MAHADEV-RENTALS/
├── public/
│   ├── _redirects
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── icons.svg
│   ├── logo.jpg
│   └── mahadev-rentals-catalog.pdf
├── scripts/
│   └── postbuild.js          # Generates 404.html & static SPA route fallbacks
├── src/
│   ├── assets/               # Vehicle galleries, hero images, logos, app previews
│   ├── components/
│   │   ├── About.jsx
│   │   ├── AppDownload.jsx
│   │   ├── Cars.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MapSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── Services.jsx
│   │   ├── TermsOfService.jsx
│   │   └── WhatsAppButton.jsx
│   ├── context/
│   │   └── LanguageContext.jsx
│   ├── hooks/
│   │   └── useCountUp.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- `npm`

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SiddhantSinghKatiyar/Mahadev-Rentals.git
   cd Mahadev-Rentals
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server with hot module replacement. |
| `npm run build` | Builds the production bundle and runs `scripts/postbuild.js` to create SPA route fallbacks. |
| `npm run preview` | Locally previews the production build from `dist/`. |
| `npm run lint` | Runs Oxlint across the project. |

---

## Deployment

The project is configured for static SPA hosting:

- **Vercel:** Handled via `vercel.json`, which rewrites all routes to `/index.html`.
- **Netlify / Static Hosts:** Handled via `public/_redirects` and `scripts/postbuild.js`, which copies `dist/index.html` to `dist/404.html` and creates route-level `index.html` files for `/cars`, `/about`, `/services`, `/app`, `/contact`, `/privacy`, and `/terms`.

Live deployment: [https://www.mahadevrentals.online/](https://www.mahadevrentals.online/)

---

## License

This project is maintained by **Mahadev Unipessoal Lda** (Almeirim, Portugal). All rights reserved.
