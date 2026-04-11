# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Whisker Budget** — an annual cat care cost estimator for cat owners in Quebec. Users input cat details (life stage, sex, lifestyle, insurance) and get an expense breakdown from pre-configured Supabase tables. Authenticated users can save and manage estimates.

Live site: https://www.whiskerbudget.ca/

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
```

No test runner or lint script is configured.

## Environment Setup

Copy `.env.example` to `.env.local` and fill in Supabase credentials (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`).

## Architecture

### Routing (Next.js App Router)

- `/` — Landing page
- `/(auth-pages)/` — Route group: sign-up, sign-in, forgot-password
- `/estimate` — Cat cost form (main feature, works without auth)
- `/protected/` — Authenticated routes: estimates dashboard, reset-password
- `/auth/callback` — Supabase OAuth callback

### Key Files

- `app/actions.ts` — Server actions for auth (sign-up, sign-in, password reset)
- `lib/calculateAnnualCosts.ts` — Core logic: queries Supabase cost tables, builds expense breakdown, CRUD for user estimates
- `utils/supabase/` — Client, server, and middleware Supabase instances
- `hooks/useUser.ts` — Auth state hook
- `types/database.types.ts` — Auto-generated Supabase TypeScript types

### Data Flow

1. User fills `CatCostForm` at `/estimate`
2. `getAnnualExpenseBreakdown()` queries Supabase: `life_stages` → `sexes` → `annual_costs` → `expenses` (with special handling for `sterilization_costs` and optional insurance)
3. Results render as a cost breakdown with tooltips
4. Saving requires auth → `createUserEstimate()` → redirects to `/protected/estimates`
5. Estimate management uses `getUserEstimates()` / `getUserExpenses()` with modal CRUD forms

### Database Tables

`annual_costs`, `expenses`, `life_stages`, `sexes`, `sterilization_costs`, `user_estimates`, `user_expenses`

## Coding Conventions

- **TypeScript:** strict mode; prefer `interface` over `type`; avoid `any`
- **Components:** named exports; functional with TypeScript interfaces; PascalCase file names
- **Styling:** Tailwind CSS + `tailwind-merge` + `clsx`; Shadcn UI + Radix UI for components
- **Forms:** React Hook Form + Zod validation
- **Data fetching:** TanStack Query for client-side; server actions for mutations
- **Server vs. client components:** default to server; add `"use client"` only when needed (interactivity, hooks, browser APIs)
