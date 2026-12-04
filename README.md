# Akash Portfolio

Personal portfolio website for Akash, an AI Developer based in Tamil Nadu, India. The site presents his experience, technical skills, AI projects, career timeline, resume, and contact details in a dark, gold-accented single-page interface.

## Features

- Responsive single-page portfolio with React Router and a fallback 404 page
- Hero, About, Experience, Tech Stack, Projects, Timeline, and Contact sections
- GSAP and ScrollTrigger animations with reduced-motion support
- Interactive project cards with project links and a Three.js 3D gallery
- Client-side contact form validation with optional Google Apps Script delivery
- Runtime SEO metadata, Open Graph/Twitter tags, canonical URL, and Person JSON-LD
- Static assets for the profile image, section artwork, project previews, icons, and resume
- SPA deployment configuration for Vercel and Netlify

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | React 18, TypeScript, Vite 5 |
| Styling | Tailwind CSS, custom CSS variables, shadcn/ui conventions |
| Animation | GSAP, ScrollTrigger, Framer Motion |
| 3D | Three.js |
| Routing | React Router 6 |
| Icons | Lucide React, Devicon and Simple Icons CDN assets |
| Contact delivery | Google Apps Script web app |
| Hosting | Any static host that supports SPA fallback rewrites |

## Requirements

- Node.js 18 or newer
- npm

## Getting started

Install dependencies and start the development server:

    npm install
    npm run dev

The development server runs at [http://localhost:8080](http://localhost:8080).

Available scripts:

    npm run dev       # Start the Vite development server
    npm run build     # Create a production build in dist/
    npm run build:dev # Create a development-mode production build
    npm run preview   # Preview the production build locally
    npm run lint      # Run ESLint

## Environment variables

The contact form works with the configured endpoint by default. To use a different Google Apps Script deployment, create .env.local in the project root:

    VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/<deployment-id>/exec

The .env.local file is ignored by Git. The form submits with no-cors, so the browser cannot verify whether the remote script stored the submission successfully.

## Project structure

    .
    +-- index.html                 # Static document shell and SEO/social metadata
    +-- public/                    # Files served directly from the site root
    |   +-- project_demo/          # Project preview images
    |   +-- icons/                 # Local technology icons
    |   +-- akash_profile.jpeg     # Profile and social preview image
    |   +-- akash_resume.pdf       # Resume linked from the navigation
    |   +-- robots.txt
    |   +-- sitemap.xml
    |   +-- _redirects             # Netlify SPA fallback
    +-- src/
    |   +-- app/App.tsx            # Router and shared timeline visibility state
    |   +-- pages/                 # Home and not-found routes
    |   +-- features/              # Portfolio sections
    |   +-- components/            # Shared layout and UI components
    |   +-- config/site.ts         # Site metadata and contact information
    |   +-- services/              # Contact submission and SEO helpers
    |   +-- lib/                   # Shared utilities and motion helpers
    |   +-- styles/index.css       # Theme tokens and custom effects
    +-- tailwind.config.ts
    +-- vite.config.ts
    +-- vercel.json                # Vercel SPA rewrite

## Updating portfolio content

Most content is stored in typed data files next to the relevant section:

| Content | File |
| --- | --- |
| About information | src/features/about/about.data.ts |
| Work experience | src/features/experience/experience.data.ts |
| Skills and technology logos | src/features/tech-stacks/techStacks.data.ts |
| Projects, links, and preview images | src/features/projects/projects.data.ts |
| Education and career timeline | src/features/timeline/timeline.data.ts |
| Contact form purposes | src/features/contact/contact.data.ts |
| Site metadata and contact details | src/config/site.ts |
| Navigation items | src/components/layout/Navbar.tsx |
| Resume | Replace public/akash_resume.pdf or update SITE.resumePath |

Project preview images belong in public/project_demo/ and should be referenced with a root-relative path such as /project_demo/example.webp.

## Deployment

Build the static site with:

    npm run build

The generated files are placed in dist/. Because the application uses client-side routing, the hosting provider must rewrite unknown routes to index.html.

- **Vercel:** vercel.json provides the rewrite.
- **Netlify:** public/_redirects provides the rewrite.
- **Other static hosts:** configure an equivalent SPA fallback and set VITE_GOOGLE_APPS_SCRIPT_URL in the build environment if a custom contact endpoint is required.

## License

This repository contains personal portfolio content and assets. Contact the repository owner before reusing photographs, branding, resume files, or project media.
