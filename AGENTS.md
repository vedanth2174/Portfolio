# Repository Guidelines

This Next.js portfolio presents projects, background, skills, and contact information. The site uses the App Router and TypeScript.

## Project Structure

- Use `src/app/` for App Router pages, layouts, and global styles. Keep the portfolio entry point in `src/app/page.tsx`.
- Edit profile details, project descriptions, skills, and contact information in `src/content/portfolio.ts`. Put shared UI in `src/components/` when multiple pages need it.
- Store public images and downloads in `public/`. For design changes, use the supplied references and the Taste Skill (`design-taste-frontend`).

## Build, Test, and Development Commands

- `npm install` installs dependencies from `package.json`.
- `npm run dev` starts the local development server, normally at `http://localhost:3000`.
- `npm run build` checks the production build. `npm start` serves that build locally.
- `npm run lint` runs ESLint with the Next.js and TypeScript rules.

## Coding Style and Naming

Use TypeScript, two-space indentation, and PascalCase component names such as `ProjectCard.tsx`. Use lowercase, hyphenated route segments and asset names. Prefer Server Components and add client components where browser APIs or interaction require them. Use semantic headings, descriptive links, and alternative text for meaningful images.

## Testing Guidelines

Before opening a pull request, build the app and check project links, contact links, keyboard navigation, and the mobile and desktop layouts. No automated test runner or coverage threshold is established. If tests are added, use colocated `*.test.ts` or `*.test.tsx` files and document the test command.

## Contact Inbox

Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` in the hosting provider’s server environment to deliver contact messages to the portfolio email. Use a Resend-authorized sender. Replies go to the visitor’s email address. Without either email setting, the form writes to `.portfolio-inbox/messages.jsonl`. Set `CONTACT_INBOX_DIR` to a private, writable directory on persistent storage if using the file inbox after deployment.

## Commits and Pull Requests

Use short, imperative commit subjects such as `Add featured projects section`. In pull requests, summarize the change, list the checks performed, link related issues when available, and include screenshots for visible changes.
