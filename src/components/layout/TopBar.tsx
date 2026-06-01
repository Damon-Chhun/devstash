"use client";

import {
  FolderPlus,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type TopBarProps = {
  collapsed?: boolean;
  mobileOpen?: boolean;
  onMenuClick?: () => void;
};

export function TopBar({
  collapsed = false,
  mobileOpen = false,
  onMenuClick,
}: TopBarProps) {
  const DesktopIcon = collapsed ? PanelLeftOpen : PanelLeftClose;
  const MobileIcon = mobileOpen ? PanelLeftClose : PanelLeftOpen;
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background px-3 sm:gap-4 sm:px-4">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
          S
        </div>
        <span className="hidden font-semibold tracking-tight sm:inline">
          DevStash
        </span>
      </div>

      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Toggle sidebar"
        onClick={onMenuClick}
        className="shrink-0"
      >
        <DesktopIcon className="hidden size-4 lg:block" />
        <MobileIcon className="size-4 lg:hidden" />
      </Button>

      <div className="relative min-w-0 flex-1 sm:max-w-2xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search items..."
          className="h-9 pl-9 pr-3 sm:pr-16"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-block">
          ⌘ K
        </kbd>
      </div>

      <div className="ml-auto flex shrink-0 items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="gap-2"
          aria-label="New Collection"
        >
          <FolderPlus className="size-4" />
          <span className="hidden md:inline">New Collection</span>
        </Button>
        <Button size="sm" className="gap-2" aria-label="New Item">
          <Plus className="size-4" />
          <span className="hidden sm:inline">New Item</span>
        </Button>
      </div>
    </header>
  );
}
