# Simplified Survey Campaign Builder

A React + Vite survey campaign builder created for the AppVersal frontend intern assignment.

## Features

- Content and Styling editor tabs
- Introduction content and dynamic question count (1–20)
- Editable question title, subtitle and answer options
- Add/delete options (minimum two options enforced)
- Additional comments toggle per question
- Mock conditional logic rules
- Optional Thank You page with title, subtitle, CTA, redirect setting and uploaded image/GIF
- Real-time interactive mobile preview
- Styling controls for backgrounds, colors, typography, option layout, dimensions, radius, CTA and close button
- Export/import campaign configuration as JSON
- Responsive layout for desktop, tablet and mobile

## Tech stack

- React 18
- JavaScript
- CSS
- Vite
- Lucide React icons

## Setup

Install Node.js (LTS) first.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The production-ready static output is created in `dist/`.

## Deploy

### Vercel
1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

### Netlify
1. Connect the GitHub repository.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy.

## Folder structure

```text
survey-campaign-builder/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    └── components/   # ready for component extraction as project grows
```

## Assignment deliverables

- GitHub repository URL (create and push the repository)
- Live deployment URL (deploy using Vercel/Netlify)
- This README with setup, stack, structure and deployment steps

## Notes

- Conditional logic is a UI mock as permitted in the assignment.
- Lottie JSON can be selected as a file, but the preview media display is intended for image/GIF assets.
- Export creates a local JSON configuration file; publishing is not connected to a backend API.
