# Project Guide: Node.js (TypeScript) Backend

## 🚀 Commands
- **Install:** `npm install`
- **Build:** `npm run build` (uses `tsc`)
- **Dev:** `npm run dev` (uses `tsx` or `nodemon`)
- **Test:** `npm test` (uses `vitest`)
- **Lint:** `npm run lint` (uses `eslint`)

## 🏗️ Architecture & Patterns
- **Standard:** Use **ES Modules** (import/export) over CommonJS.
- **Pattern:** Favor **Functional Programming** and **Dependency Injection** (pass services/loggers into functions). Avoid heavy Class hierarchies.
- **Async:** Always use `async/await` with `try/catch` blocks at the controller level.
- **Types:** Strict TypeScript. No `any`. Use `zod` for runtime schema validation.
- **Error Handling:** Use a centralized error-handling middleware. Define custom error classes (e.g., `AppError`).

## 📁 Directory Structure
- `src/index.ts`: Entry point.
- `src/api/`: Express routes and controllers.
- `src/services/`: Business logic and external integrations.
- `src/middleware/`: Auth, logging, and error handlers.
- `src/types/`: Shared TypeScript interfaces/types.

## ✍️ Coding Style
- **Formatting:** Prettier (2-space tabs, semi-colons).
- **Naming:** CamelCase for variables/functions, PascalCase for Types.
- **Logging:** Use `winston` or `pino`. No `console.log` in production code.