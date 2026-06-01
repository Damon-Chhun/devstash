import { FolderHeart, FolderOpen, Layers, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { mockCollections, mockItems } from "@/lib/mock-data";

type Stat = {
  label: string;
  value: number;
  Icon: LucideIcon;
  color: string;
};

export function StatsCards() {
  const stats: Stat[] = [
    {
      label: "Total Items",
      value: mockItems.length,
      Icon: Layers,
      color: "#3b82f6",
    },
    {
      label: "Collections",
      value: mockCollections.length,
      Icon: FolderOpen,
      color: "#8b5cf6",
    },
    {
      label: "Favorite Items",
      value: mockItems.filter((i) => i.isFavorite).length,
      Icon: Star,
      color: "#f59e0b",
    },
    {
      label: "Favorite Collections",
      value: mockCollections.filter((c) => c.isFavorite).length,
      Icon: FolderHeart,
      color: "#ec4899",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map(({ label, value, Icon, color }) => (
        <div
          key={label}
          className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full opacity-10 blur-2xl transition-opacity group-hover:opacity-20"
            style={{ backgroundColor: color }}
          />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {label}
              </p>
              <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
                {value}
              </p>
            </div>
            <div
              className="flex size-10 shrink-0 items-center justify-center rounded-lg"
              style={{ backgroundColor: `${color}1f`, color }}
            >
              <Icon className="size-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
