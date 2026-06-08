# Current Feature

## Status

Not Started

## Goals

## Notes

## History

- **2026-03-22** — Initial Next.js 16 project setup with React 19, TypeScript, and Tailwind CSS v4
- **2026-05-31** — Dashboard UI Phase 1: shadcn/ui initialized, button/input installed, dark-mode default, /dashboard route with responsive top bar (search + New Collection + New Item) and Sidebar/Main placeholders
- **2026-05-31** — Dashboard UI Phase 2: dashboard shell with collapsible desktop sidebar (icon rail) and mobile drawer, Types section linking to /items/[type], Favorites + All Collections lists, user avatar footer, PanelLeft toggle icon that swaps per state
- **2026-05-31** — Dashboard UI Phase 3: main area with 4 stats cards (Total Items, Collections, Favorite Items, Favorite Collections — color-tinted icons + corner glow), Recent Collections grid, Pinned items list, and 10 Recent Items list, all wired from mock data. Shared `getItemType` helper added. Global font swapped from Geist to Inter + JetBrains Mono (and `--font-sans` properly wired in `globals.css`).
- **2026-06-07** — Database layer: Prisma 7 + Neon PostgreSQL. Initial schema (User, Item, ItemType, Collection, ItemCollection, Tag, ContentType enum + NextAuth models) with indexes and cascade deletes; initial migration applied to the Neon dev branch; 7 system item types seeded. Prisma 7 setup uses the new `prisma-client` generator (output to `src/generated/prisma`), a mandatory `@prisma/adapter-pg` driver adapter, and `prisma.config.ts` with explicit dotenv loading. Added `db:migrate`/`db:deploy`/`db:seed`/`db:studio` scripts, a `postinstall` generate step, and `scripts/test-db.ts`. Full write-up in `context/features/database-implementation.md`.
