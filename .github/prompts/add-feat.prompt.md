---
mode: agent
---

## Task

I want you to implement: **<describe feature/bug/request>**

## Phase 1: Planning

1. Provide a detailed step-by-step plan for how to implement the task using our tech stack:
   - Next.js v16 (App Router) with React v19
   - UI: shadcn/ui
   - State management: Zustand for global/shared state
   - Data fetching & caching: TanStack React Query
   - Forms & validation: TanStack Forms + Zod
   - Backend & realtime: Convex
   - Authentication: WorkOS (student email sign-in)
2. Specify which files need creation or modification (use **kebab-case** for filenames, e.g., `upload-component.tsx`, `use-demo-hook.ts`)
3. For each file, describe its responsibility, dependencies, and any associated test file (`.spec.ts` or similar)
4. Indicate which documentation or external references will need to be fetched via MCP (e.g., WorkOS auth docs, Convex SDK docs, TanStack React Query guide)
5. Output just the plan and wait for user approval before moving to the next phase.

## Phase 2: Fetch Documentation (via MCP)

After plan approval:

1. Use the configured MCP servers to fetch the latest relevant documentation/resources. For example:
   - WorkOS authentication API docs
   - Convex SDK usage examples for realtime/collab
   - TanStack React Query best practices
2. Summarize the key relevant points from each documentation source (e.g., required parameters, typical patterns, constraints, usage examples)
3. Wait for user approval of the documentation summary before proceeding.

## Phase 3: Implementation & Testing

Once documentation is approved:

1. Create or modify files as per the plan. Follow our style conventions:
   - Filenames in kebab-case
   - Components/hooks clearly named (e.g., `idea-card.tsx`, `use-idea-store.ts`)
   - Two-space indentation, single quotes for strings
   - Modular, composable, maintainable, scalable code
2. Implement state management using Zustand, data fetching with TanStack React Query, forms with TanStack Forms + Zod, backend logic with Convex, auth with WorkOS.
3. Write unit tests for the new/modified code. Use the naming pattern `<filename>.spec.ts` and keep filenames kebab-case.
4. Add TSDoc comments for public methods and ensure component props are well-typed.
5. At the end, provide instructions for how to test/run your changes (e.g., dev command, build command, how to verify behavior).
6. Suggest next steps or potential improvements.

---

**Note:** After you approve each phase, respond with “Proceed to Phase X” (where X = 2 or 3) so we stay aligned.
