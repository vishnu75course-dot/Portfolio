# Vishnu Prasath S — AI/ML Portfolio

A responsive React and TypeScript portfolio featuring an interactive Three.js scene, résumé-backed projects and experience, and a public GitHub repository dashboard.

## Run locally

Use Node.js 22.12 or newer and npm.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. The React application requires a development or production server. Opening `index.html` directly from the filesystem will not run it.

To verify a production build

```bash
npm run build
npm run preview
```

## Contact form

The current contact section provides a direct email link and a copy-address button. The optional EmailJS endpoint remains available in the source, but the contact form is not displayed in the current layout.

The visible email link opens the visitor's email application.

To enable the optional endpoint for a future form, create an EmailJS service and template addressed to `s.vishnuprasath75@gmail.com`. Use `from_name`, `reply_to`, `subject`, and `message` in the template. Copy `.env.example` to `.env.local` and set the service ID, template ID, public key, and private key. Restart the server after changing the values. The server-side `/api/contact` endpoint returns success only after EmailJS accepts the request.

The endpoint validates submissions, checks a honeypot field, and limits repeated requests per running instance. Instance memory is not shared across serverless instances, so the limit is best-effort. Use the email provider's usage limits for additional protection.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository into Vercel as a Vite project.
3. Use `npm run build` as the build command and `dist` as the output directory. The included `vercel.json` supplies these settings.
4. Add the four `EMAILJS_*` environment variables from `.env.example` if direct form delivery is desired.
5. Deploy and open the URL returned by Vercel. Redeploy after changing environment values.

The Vercel CLI can also deploy the project after signing in and linking it to a Vercel project.

```bash
npx vercel
npx vercel --prod
```

## Project structure

- `src/data/portfolio.ts` contains the profile, projects, skills, experience, education, and certifications.
- `src/sections/` contains the portfolio sections.
- `src/components/` contains navigation, dialogs, the loader, and the lazy scene wrapper.
- `src/three/Scene.tsx` contains the React Three Fiber scenes and lighting.
- `src/styles/globals.css` contains the design system and responsive styles.
- `public/images/` and `public/resume/` contain the supplied portrait and original résumé PDF.
- `legacy/` preserves the previous static implementation.

## Content and integrations

Project interface previews and architecture diagrams are conceptual illustrations. Actual screenshots and certificate images were not supplied. Missing repository, demo, and certificate verification links remain unavailable until real URLs are added. The GitHub dashboard fetches public repositories and falls back to a saved public snapshot when the API is unavailable.

The 3D scene is lazy-loaded and falls back to a visual placeholder if WebGL cannot render. Motion is reduced when the visitor requests reduced motion. Fonts are bundled locally.
