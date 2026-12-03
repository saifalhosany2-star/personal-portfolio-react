# Personal Portfolio Website — Noor Imran

A responsive personal portfolio built with **React, Vite, React Router, and CSS** for Homework Assignment 1: *Building a Personal Portfolio Website*.

> **Important:** This is a separate repository/project from SmartStore. It references SmartStore as one example of past work; it does not modify or depend on SmartStore's source code.

## Pages and features

| Route | Content |
| --- | --- |
| `/` | Home: introduction, interests, featured work |
| `/about` | About Me: education, technical skills, experience |
| `/projects` | Projects: three projects, descriptions, technologies, filters, links where available |
| `/contact` | Contact: controlled React form (name, email, message, submit) with client-side validation |

- Shared, reusable Navbar, Footer, PageHeader, and ProjectCard React components.
- React Router navigation without full-page reloads.
- Responsive layouts using CSS Grid and Flexbox.
- Cohesive color palette, typography, hover states, transitions, and keyboard focus states.
- Semantic HTML, basic accessibility labels, and feedback for form validation.
- A `vercel.json` SPA rewrite so direct URLs like `/projects` can be opened/refreshed after deployment.
- Small-screen mobile navigation and a 404 page.

## Technology stack

- React 19
- Vite 7
- React Router 7 (`react-router-dom`)
- JavaScript (JSX), HTML5, CSS3
- Git / GitHub

## Run locally

You need Node.js **20.19+ or 22.12+** and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Production build and preview

```bash
npm run build
npm run preview
```

The production assets are generated in the `dist/` directory. Don't commit `dist/` or `node_modules/` to Git.

## Personalize before submitting

**Required:** Review `src/data/site.js` (name, public GitHub profile URL, education, biography, skills, project details). The email field is intentionally `your.email@example.com`; replace it only if you want to publish a public email address. Review the project links: one GitHub link is included for SmartStore, while other notebook/repository links were not provided.

- Update `index.html` page title/description if you change the name.
- Update `src/App.jsx` document title suffix if you change the name.
- Update the contact page disclosure if you add a real backend/service.
- Ensure projects and achievements accurately reflect your actual work.

## Contact form — scope and limitations

The Contact page uses controlled React fields, validates a name, email, and message on submit, displays clear errors, and shows a confirmation notice on valid submission. **It does not transmit, store, or email a message.** This is intentional: the assignment states that no backend is required. The UI clearly discloses this to visitors.

## GitHub repository and meaningful commits

Create a **new** GitHub repository named `personal-portfolio-react` (not the SmartStore repository). From your local project folder:

```bash
git init
git add .
git commit -m "feat: scaffold React portfolio with routing"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/personal-portfolio-react.git
git push -u origin main
```

The code package is a finished starting version, so **do not fabricate past commit history**. Make real commits while personalizing and testing it, for example:

```bash
git add .
git commit -m "docs: personalize profile and project information"
git push
```

Then another when you test and improve mobile styles, and another when you update deployment instructions. Each commit should represent an actual change.

## Deploy publicly using Vercel (recommended)

1. Push the project to your new GitHub repository.
2. Sign in to Vercel and import the GitHub repository.
3. Choose **Vite** as the framework preset if it isn't auto-detected.
4. Use **Build Command:** `npm run build`; **Output Directory:** `dist`.
5. Deploy, then visit `/`, `/about`, `/projects`, `/contact`.
6. **Refresh each route directly**. The included `vercel.json` rewrites all app paths to `index.html`, allowing React Router to resolve them.
7. Check navigation and layout at desktop, tablet, and phone widths.

**Alternative:** Netlify can be used if you configure an equivalent SPA redirect/fallback. GitHub Pages needs extra configuration to make `BrowserRouter` deep links survive page refresh; Vercel is the simplest deployment path for the project as configured.

## Assignment submission

Submit these **two public links**:

1. GitHub repository URL containing all source code and this README.
2. Deployed website URL where the portfolio can be accessed publicly.

Confirm the instructor can open both links, use all four pages, refresh direct page URLs, and navigate on mobile.

## Testing checklist

- [ ] Run `npm install`, `npm run dev` and `npm run build` successfully.
- [ ] Confirm all four routes load and link correctly.
- [ ] Confirm Projects shows three cards, technologies, description, status, and links where available.
- [ ] Test project filters.
- [ ] Submit empty and invalid contact fields; confirm clear validation errors.
- [ ] Submit valid contact fields; confirm demo-only/no-email message.
- [ ] Resize to common phone and tablet widths and test mobile menu.
- [ ] Push to a new GitHub repository with descriptive, authentic commits.
- [ ] Deploy and refresh every direct route.
- [ ] Supply the two required URLs.
