"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Code,
  File,
  Image as ImageIcon,
  Link as LinkIcon,
  Settings,
  Sparkles,
  Star,
  StickyNote,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  mockCollections,
  mockItemTypes,
  mockTypeCounts,
  mockUser,
} from "@/lib/mock-data";

const ICONS: Record<string, LucideIcon> = {
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  File,
  Image: ImageIcon,
  Link: LinkIcon,
};

type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  onMobileClose: () => void;
};

export function Sidebar({
  collapsed,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const [typesOpen, setTypesOpen] = useState(true);
  const [collectionsOpen, setCollectionsOpen] = useState(true);

  const favorites = mockCollections.filter((c) => c.isFavorite);
  const others = mockCollections.filter((c) => !c.isFavorite);
  const initials = mockUser.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <>
      <div
        className={cn(
          "fixed inset-x-0 top-14 bottom-0 z-30 bg-black/50 transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onMobileClose}
        aria-hidden="true"
      />

      <aside
        className={cn(
          "z-40 flex shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[transform,width] duration-200",
          "fixed top-14 bottom-0 left-0 w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "lg:static lg:inset-auto lg:translate-x-0",
          collapsed ? "lg:w-14" : "lg:w-60"
        )}
        aria-label="Sidebar"
      >
        <div className="flex items-center justify-between border-b border-sidebar-border px-3 py-2 lg:hidden">
          <span className="text-sm font-semibold">Navigation</span>
          <button
            onClick={onMobileClose}
            aria-label="Close sidebar"
            className="rounded-md p-1 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2">
          <SectionHeader
            title="Types"
            open={typesOpen}
            onToggle={() => setTypesOpen((o) => !o)}
            collapsed={collapsed}
          />
          {(typesOpen || collapsed) && (
            <ul className="mb-3 space-y-0.5">
              {mockItemTypes.map((t) => {
                const Icon = ICONS[t.icon] ?? Code;
                const count =
                  mockTypeCounts[t.name as keyof typeof mockTypeCounts];
                const label = `${t.name}s`;
                return (
                  <li key={t.id}>
                    <Link
                      href={`/items/${label}`}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        collapsed && "justify-center px-0"
                      )}
                      title={collapsed ? label : undefined}
                      onClick={onMobileClose}
                    >
                      <Icon
                        className="size-4 shrink-0"
                        style={{ color: t.color }}
                      />
                      {!collapsed && (
                        <>
                          <span className="flex-1 capitalize">{label}</span>
                          {count != null && (
                            <span className="text-xs text-muted-foreground">
                              {count}
                            </span>
                          )}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          <SectionHeader
            title="Collections"
            open={collectionsOpen}
            onToggle={() => setCollectionsOpen((o) => !o)}
            collapsed={collapsed}
          />
          {(collectionsOpen || collapsed) && (
            <>
              {favorites.length > 0 && (
                <>
                  {!collapsed && (
                    <p className="mt-1 mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Favorites
                    </p>
                  )}
                  <ul className="space-y-0.5">
                    {favorites.map((c) => (
                      <li key={c.id}>
                        <Link
                          href={`/collections/${c.id}`}
                          className={cn(
                            "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                            collapsed && "justify-center px-0"
                          )}
                          title={collapsed ? c.name : undefined}
                          onClick={onMobileClose}
                        >
                          <Star className="size-4 shrink-0 fill-yellow-400 text-yellow-400" />
                          {!collapsed && (
                            <span className="flex-1 truncate">{c.name}</span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {others.length > 0 && (
                <>
                  {!collapsed && (
                    <p className="mt-3 mb-1 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      All Collections
                    </p>
                  )}
                  <ul className="space-y-0.5">
                    {others.map((c) => (
                      <li key={c.id}>
                        <Link
                          href={`/collections/${c.id}`}
                          className={cn(
                            "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                            collapsed && "justify-center px-0"
                          )}
                          title={collapsed ? c.name : undefined}
                          onClick={onMobileClose}
                        >
                          <span className="size-4 shrink-0 rounded-sm border border-border" />
                          {!collapsed && (
                            <>
                              <span className="flex-1 truncate">{c.name}</span>
                              <span className="text-xs text-muted-foreground">
                                {c.itemCount}
                              </span>
                            </>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </nav>

        <div
          className={cn(
            "flex items-center gap-3 border-t border-sidebar-border p-3",
            collapsed && "justify-center px-0"
          )}
        >
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-sidebar-primary-foreground text-xs font-semibold">
            {initials}
          </div>
          {!collapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{mockUser.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {mockUser.email}
                </p>
              </div>
              <button
                aria-label="Settings"
                className="rounded-md p-1 text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              >
                <Settings className="size-4" />
              </button>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

function SectionHeader({
  title,
  open,
  onToggle,
  collapsed,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  collapsed: boolean;
}) {
  if (collapsed) return null;
  return (
    <button
      onClick={onToggle}
      className="flex w-full items-center gap-1 px-2 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
      aria-expanded={open}
    >
      {open ? (
        <ChevronDown className="size-3" />
      ) : (
        <ChevronRight className="size-3" />
      )}
      <span>{title}</span>
    </button>
  );
}
