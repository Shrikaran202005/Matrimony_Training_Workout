# Repository Guidelines

## Project Structure & Module Organization

This repository is a Node.js command-line inventory and ordering tool written in TypeScript. Application code is in `src/`: `index.ts` handles the CLI, with inventory, pricing, reporting, data models, and storage split into focused modules. JSON catalog and sales data live in `data/` (`products.json` and `sales.json`). Put automated tests in `tests/` using the `*.test.ts` naming pattern. TypeScript build output is configured for `dist/`.

## Build, Test, and Development Commands

Run `npm install` to install dependencies.

- `npm start -- <command>` runs the CLI through `tsx`; for example, `npm start -- list` or `npm start -- order P001:2`.
- `npm run build` compiles TypeScript into `dist/`.
- `npm run typecheck` checks types without emitting files.
- `npm test` runs Node's test runner with `tsx` for TypeScript tests.

## Coding Style & Naming Conventions

Use TypeScript with the strict compiler settings in `tsconfig.json`. Match the existing two-space indentation, double-quoted strings, semicolons, and trailing commas where multiline. Use `PascalCase` for types and classes, `camelCase` for functions, variables, and methods, and descriptive kebab-free filenames such as `inventory.ts`. Keep module imports using the `.js` extension as required by the current NodeNext setup. Avoid adding formatting or lint dependencies unless the project adopts them explicitly.

## Testing Guidelines

Add tests under `tests/` as `*.test.ts` files and use Node's built-in `node:test` and assertions. Cover pricing boundaries, stock validation, and CLI behavior when changing those areas. Run `npm test` and `npm run typecheck` before submitting changes. No coverage threshold or separate coverage tool is configured.

## Commit & Pull Request Guidelines

Git history contains mixed commit styles, so use a concise imperative subject that states the change (for example, `fix: reject orders with invalid quantities`). In pull requests, summarize behavior changes, list verification commands and results, and link a related issue when one exists. Include CLI examples or output when they help reviewers understand a user-visible change.

## Security & Configuration Tips

Treat files in `data/` as application data, not credentials. Do not commit secrets; keep any future local configuration out of version control and document required settings in the README.
