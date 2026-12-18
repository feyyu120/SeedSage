# SeedSage

**Understand Your Soil. Grow Smarter.**

SeedSage is an agri-tech platform that brings portable soil analysis and intelligent crop recommendations directly to farmers.

## Repository Structure

```text
seedsage/
├── web/        # React + TypeScript + Vite + Tailwind CSS v4 frontend
├── backend/    # Backend directory (reserved for API and services)
├── .gitignore  # Shared ignore rules for both web/ and backend/
└── README.md
```

## Web Application (`web/`)

The frontend is built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4** (`@tailwindcss/vite`), with custom brand tokens defined in `web/src/theme/colors.ts` and `web/src/index.css`.

### Key Highlights
- **Soil Analysis:** Measure key soil nutrients and parameters.
- **Smart Recommendations:** Surface top crop options (e.g., Maize, Wheat, Teff) on a handheld screen.
- **Works Offline:** Designed for reliable field usage without internet access.
- **Affordable & Portable:** Built for everyday growers and agricultural cooperatives.

### Running Locally

```bash
cd web
npm install
npm run dev
```

### Other Scripts

- `npm run build` — Type-check (`tsc -b`) and create a production build in `web/dist/`
- `npm run lint` — Run ESLint across the web codebase
- `npm run preview` — Preview the production build locally

## Backend (`backend/`)

The `backend/` directory is currently empty and ready for server-side API and data services.
