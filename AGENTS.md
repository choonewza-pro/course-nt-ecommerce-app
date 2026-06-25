<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Development Guidelines
For TypeScript code style and best practices: @docs/typescript-guidelines.md

# Next.js v16 App + MariaDB + better-auth + Prisma v7

## Dev commands
- `npm run dev` — development server at `http://localhost:3000`
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint (no typecheck or test scripts configured)

## Framework quirks
- **Next.js v16.2.7 / React 19.2.7** — read `node_modules/next/dist/docs/` before writing code; APIs may differ from your training data
- **Tailwind v4** — uses `@import "tailwindcss"` syntax; NOT v3 `@tailwind` directives
- **PostCSS** uses `@tailwindcss/postcss` (Tailwind v4 PostCSS plugin)
- **shadcn/ui** (Radix Luma style) — components in `src/components/ui/`, aliased via `@/components/ui`
- **Remixicon** icon library — not lucide-react

## Database & Prisma
- **MariaDB 11.8** via Docker — `docker compose up -d` (docker-compose.yml)
- **Prisma v7** with `@prisma/adapter-mariadb` driver adapter — NOT `prisma-client`
  - Client generated to `generated/prisma/` (gitignored, run `npx prisma generate`)
  - Uses `prisma.config.ts` with `dotenv/config` import
- Required env vars (see `.env.example`): `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`

## Auth
- **better-auth 1.6.11** — email+password, Prisma adapter (MariaDB)
- Server: `src/lib/auth.ts`, Client: `src/lib/auth-client.ts`
- API route: `src/app/api/auth/[...all]/route.ts`

## Project structure
- Route groups: `(auth)` — login/signup (separate layout w/ Google Fonts); `(front)` — main public pages (home, products, courses, cart, about)
- Entrypoints: `src/app/(front)/page.tsx` (home), `src/app/(front)/layout.tsx` (root layout w/ navbar)
- Components: `src/components/` (shared) + `src/app/(front)/components/` (route-specific)
- Cart state: Zustand store with `persist` middleware in `src/lib/cart-store.ts` (localStorage key: `skill-cart`)
- CSS theme: OKLCH design tokens in `src/app/globals.css` with light/dark mode

## Style & conventions
- Path alias: `@/*` maps to `src/*`
- CSS utility: `cn()` from `src/lib/utils.ts` (clsx + tailwind-merge)
- Forms: `react-hook-form` + `zod` validation via `@hookform/resolvers`
- No test framework or test scripts are configured
