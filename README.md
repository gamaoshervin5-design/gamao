# Shervin Gamao — Personal Developer Portfolio

Personal portfolio website for **Shervin Gamao**, Information Technology student and aspiring software developer.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4** (with `@custom-variant dark` class-based Light/Dark mode)
- **Motion** (`motion/react` with `prefers-reduced-motion` support)
- **Lucide React**

## Project Structure

```text
public/
  certificates/   # Place verified certificate images here
  images/         # Place custom project thumbnails or portrait images here
  resume.pdf      # Replace this placeholder with your official CV PDF
src/
  assets/images/  # Built-in generated visual assets
  components/     # Reusable UI components (Navbar, Modals, Footer, etc.)
  data/           # Editable content modules (profile, skills, projects, education, certificates)
  hooks/          # Custom hooks (useTheme, useActiveSection)
  sections/       # Page sections (Hero, About, Skills, Projects, Education, Certificates, Contact)
  App.tsx         # Main layout and section assembly
  main.tsx        # React entry point
```

## Customizing Content

1. **Profile & Contact Info (`src/data/profile.ts`)**: Update your bio blocks, GitHub/LinkedIn URLs, email, and portrait image path.
2. **Technical Skills (`src/data/skills.ts`)**: Add, remove, or edit skill categories and items.
3. **Projects (`src/data/projects.ts`)**: Update the five placeholder project entries with your completed repositories and screenshots in `public/images/`.
4. **Education (`src/data/education.ts`)**: Replace the placeholder brackets with your verified degree program, academic year, coursework, and distinctions.
5. **Certificates (`src/data/certificates.ts`)**: Place certificate images inside `public/certificates/` and update the entries.
6. **Downloadable CV (`public/resume.pdf`)**: Replace `public/resume.pdf` with your actual PDF resume.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```
