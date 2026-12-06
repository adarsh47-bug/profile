# Adarsh Kadam — Portfolio

A responsive personal portfolio for Adarsh Kadam, built with React and Vite. Its visual direction is warm and editorial, with a mobile-first introduction, project and recognition filters, dedicated archive pages, and a light/dark theme.

## Features

- Responsive layouts with a mobile-specific hero composition. On mobile, the header wordmark is hidden while the hero name is visible and returns after the name scrolls above the sticky header.
- Light and dark themes, accessible navigation, keyboard skip link, and reduced-motion support.
- Homepage sections for introduction, about, projects, experience, education, achievements, skills, and contact.
- Homepage project filters and achievement tabs; project and recognition previews show up to four entries per filter, and education shows up to four records. Archive pages retain their complete lists.
- Clickable project, achievement, education, and experience images that open the existing detail sidebar.
- Contact form powered by EmailJS, plus profile and resume links.
- Route-level code splitting, page metadata, and structured data.

## Pages

| Path | Content |
| --- | --- |
| `/` | Homepage and section links |
| `/projects` | Complete project list with category filters |
| `/achievements` | Achievements, activities, and certifications |
| `/experience` | Experience archive |
| `/education` | Education archive |
| `/resume/Adarsh_Kadam_v2.pdf` | Resume PDF |

## Technology

- React 19
- Vite 7
- Tailwind CSS 4
- React Router DOM 7
- Framer Motion 12
- React Icons 5
- EmailJS Browser SDK

## Getting started

Use a Node.js version supported by Vite 7, then install dependencies and start the development server:

```bash
npm install
npm run dev
```

The local site is available at `http://localhost:3000`.

### EmailJS configuration

Copy `.env.example` to `.env` and set the EmailJS values to enable contact-form delivery:

```text
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

These `VITE_` values are included in the client build; use only the EmailJS client-side identifiers and public key here. Do not put private credentials in client-side environment variables or commit `.env`.

## Commands

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Content and assets

Portfolio content is maintained in JSON files under `src/data/`. Common sources include:

- `profile.json` — name, role, location, avatar, links, and resume path
- `projects.json` — project descriptions, categories, technology, images, and links
- `achievements.json`, `activities.json`, and `certifications.json` — recognition entries
- `education.json` and `experience.json` — academic and professional history
- `skills.json` — skill groups
- `site.json` — site metadata

Place image files in the relevant folder under `public/images/` and reference them with a root-relative path such as `/images/projects/...`. Resume PDFs belong in `public/resume/`.

## Project layout

```text
public/                  Static images, favicon, and resume files
src/
  components/
    common/              Navigation, layout, SEO, and shared links
    sections/            Homepage sections
    ui/                  Reusable controls and image-preview UI
  constants/             Navigation, contact, and UI configuration
  context/               Theme context
  data/                  Portfolio content in JSON
  hooks/                 Shared React hooks
  pages/                 Route-level pages
  utils/                 Formatting and image helpers
  App.jsx                Router and application composition
  index.css              Global and responsive styles
```

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to a static hosting provider. Configure the provider to serve `index.html` for client-side routes such as `/projects` and `/education`. Set the EmailJS environment values in the provider's build environment if the contact form should send messages.
