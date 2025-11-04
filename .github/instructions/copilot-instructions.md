# Project Overview

We are building a platform for university students to sign up with their student email, post ideas or interesting gigs they want collaborators for, and allow other students to join those collaborations. Think of it as a hybrid of “Tinder meets LinkedIn” for student project/collab matchmaking.

## Tech Stack & Tools

- Frontend / fullstack: Next.js v16 (App Router) with TypeScript
- UI: shadcn/ui for a minimal, clean, simple UI
- Forms & validation: TanStack Forms + Zod for schema validation
- State management: Zustand for global / shared state
- Backend data store & realtime/collaboration: Convex
- React version: React v19
- Architecture goals: scalable, maintainable, composable, production-grade code.
- Package management: pnpm

## UI & Code Style Guidelines

- UI should be minimal and clean: avoid unnecessary flourishes, keep to simple layouts, clear typography, intuitive forms. Proper visual hierarchy must be followed avoid inlining Tailwind colours while styling rely on defaults.
- Code should be production-grade and maintainable: modular, composable “small” components/utilities, clear separation of concerns, readable, well-typed.
- Comments: only when needed — prefer self-explanatory code; public methods should have TSDoc comments. avoid redundant comments and comments on things that have a self explanatory name.

## Architecture & Best Practices

- Use the App Router of Next.js and lean on server components when appropriate for performance.
- Use TanStack Forms + Zod, reuse validations for both API and UI.
- Use Zustand for client-side/shared state management: create small, domain-specific stores (e.g., `useUserStore`, `useCollabStore`) rather than one giant store. Select only the slices required in components to minimise re-renders.
- Backend with Convex: keep functions small, single responsibility, clear naming; avoid side-effects where possible.
- Security & validation: validate all inputs with Zod on server side as well as client side. Sanitize user inputs.
- Maintainability & scalability: use feature-folders, use consistent abstraction patterns (hooks, services, context providers). Avoid monolithic files. Prefer small functions.
- Performance: lazy load where appropriate, keep bundle size in mind. Use Next.js dynamic imports for heavy modules.

## IMPORTANT

- Avoid using `any` type in TypeScript; always prefer explicit types or generics. Use strict typing to catch errors early.
- Follow ESLint rules as defined in the project config. Consistent code style is crucial.
- Ensure code is optimal and as performant as possible, avoiding unnecessary re-renders, heavy computations on client, and large bundle sizes.
- Goal is to make the most performant and maintainable codebase possible.

## Collaboration & Code Review

- When generating code, assume it will be reviewed by peers; aim for readability, clarity, and maintainability.
- Avoid global state and side-effects unless clearly justified.
- Use descriptive names — avoid vague names like `data`, `handler`, `foo` when more descriptive name is better.
- For UI components: ensure accessibility (semantic HTML, properly labelled forms, keyboard navigation).
- For API routes/server-functions: ensure proper error handling and return meaningful error messages.

## Additional Notes

- This file (`.github/copilot-instructions.md`) is automatically used by GitHub Copilot Chat/Agent for this repository; you do _not_ need to repeat these rules in every prompt.
- Keep these instructions concise and focused — avoid huge text blocks which may degrade the model’s performance.
- If you ever need rules specific to only part of the codebase (e.g., tests, docs, backend) you can add `.instructions.md` files under `.github/instructions/` with `applyTo` front-matter to scope them.
