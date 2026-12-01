# Repository Guidelines

This repository is intended for a Next.js portfolio that presents the owner’s projects, background, skills, and contact information. The layout and commands below apply once the Next.js app is scaffolded.

## Project Structure

- Use `src/app/` for App Router pages, layouts, and global styles. Keep the portfolio entry point in `src/app/page.tsx`.
- Put reusable UI in `src/components/` and editable portfolio content in `src/content/`. Keep project descriptions, skills, and contact links together so they can be updated without editing layout code.
- Store public images and downloadable assets in `public/`. Consult `design.md` and the supplied inspiration image when they are available. Use GPT Taste for design work when the skill is available.

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package.json`.
- `npm run dev` starts the local development server, normally at `http://localhost:3000`.
- `npm run build` checks the production build. `npm start` serves that build locally.
- `npm run lint` runs lint checks once an ESLint script is configured in `package.json`.

## Coding Style and Naming

Use TypeScript, two-space indentation, and PascalCase component names such as `ProjectCard.tsx`. Use lowercase, hyphenated route segments and asset names. Prefer Server Components and add client components where browser APIs or interaction require them. Use semantic headings, descriptive links, and alternative text for meaningful images.

## Testing Guidelines

Before opening a pull request, build the app and check project links, contact links, keyboard navigation, and the mobile and desktop layouts. No automated test runner or coverage threshold is established. If tests are added, use colocated `*.test.ts` or `*.test.tsx` files and document the test command.

## Commits and Pull Requests

Use short, imperative commit subjects such as `Add featured projects section`. In pull requests, summarize the change, list the checks performed, link related issues when available, and include screenshots for visible changes.
