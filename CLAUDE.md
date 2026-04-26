# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Expense tracker app built with React 19 and Vite 7. This is a course starter project that intentionally contains bugs, poor UI, and messy code to be fixed as exercises.

## Commands

- `npm run dev` — start dev server at http://localhost:5173
- `npm run build` — production build to `dist/`
- `npm run lint` — ESLint check (flat config, JS/JSX files)
- `npm run preview` — preview production build

No test framework is configured.

## Architecture

Entry point is `src/main.jsx` which renders `<App>` inside `<StrictMode>`. The app is split into four components:

- **`App.jsx`** — Root component. Owns the `transactions` state array and passes it down to children.
- **`Summary.jsx`** — Computes and displays total income, expenses, and balance from `transactions` prop.
- **`TransactionForm.jsx`** — Owns form state (description, amount, type, category). Calls `onAddTransaction` callback to add new transactions.
- **`TransactionList.jsx`** — Owns filter state (type, category). Filters and displays the transactions table.

Categories are defined locally in both `TransactionForm` and `TransactionList`.

## Known Bugs

- "Freelance Work" transaction is typed as `"expense"` but should be `"income"`.

## Lint Rules

- ESLint flat config with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`
- `no-unused-vars` ignores variables starting with uppercase or underscore (`varsIgnorePattern: '^[A-Z_]'`)