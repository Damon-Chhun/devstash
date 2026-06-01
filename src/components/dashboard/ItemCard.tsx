import { Pin, Star } from "lucide-react";

import { getItemType } from "@/lib/item-types";

type ItemCardProps = {
  title: string;
  description: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  tags: string[];
  itemTypeId: string;
  createdAt: Date;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export function ItemCard({
  title,
  description,
  isFavorite,
  isPinned,
  tags,
  itemTypeId,
  createdAt,
}: ItemCardProps) {
  const type = getItemType(itemTypeId);
  const Icon = type.icon;

  return (
    <div
      className="flex gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent/30"
      style={{ borderLeftColor: type.color, borderLeftWidth: 3 }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Icon
              className="size-4 shrink-0"
              style={{ color: type.color }}
            />
            <h4 className="truncate text-sm font-medium">{title}</h4>
            {isPinned && (
              <Pin className="size-3.5 shrink-0 text-muted-foreground" />
            )}
            {isFavorite && (
              <Star className="size-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
            )}
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">
            {dateFormatter.format(createdAt)}
          </span>
        </div>

        {description && (
          <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
            {description}
          </p>
        )}

        {tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
