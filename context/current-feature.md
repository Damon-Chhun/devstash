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
