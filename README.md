# Kim Liên — IT Business Analyst Intern Portfolio

Responsive React + TypeScript portfolio built with Vite, Framer Motion, Lucide icons, and CSS.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Personalize the portfolio

1. Edit `profile` in `src/data/profile.ts` to update the name, email, GitHub, and LinkedIn URL.
2. Add a real CV PDF at `public/Kim-Lien-CV.pdf`, then set `profile.cvPath` to `/Kim-Lien-CV.pdf`. The download link stays in an explanatory state while no file is configured.
3. Update `skillGroups` and `learningPath` in `src/data/skills.ts` to reflect topics actually practiced, currently being learned, or planned. Do not list a tool as used until that is accurate.
4. Replace the EcoBook example in `src/data/projects.ts` with verified project details. Its process steps and requirements are explicitly presented as questions or proposed analysis until confirmed against the real student project.
5. Add completed BA artifacts under `public/` when ready. The current document cards open outline previews only; to publish a real document, add its file path to the matching entry in `src/data/documents.ts` and update `src/components/DocumentCard.tsx` to open or download that file.
6. Replace the CSS avatar illustration in `src/sections/HeroSection.tsx` if a personal photo is preferred. No external portrait image is currently required.

Routes are declared in `src/routes/AppRoutes.tsx`; shared navigation/layout live under `src/components/` and `src/layouts/`.

Contact and profile links are intentionally left blank until real details are provided.
