import Link from "next/link";
import { Star } from "lucide-react";

import { getItemType } from "@/lib/item-types";

type CollectionCardProps = {
  id: string;
  name: string;
  description: string | null;
  itemCount: number;
  isFavorite: boolean;
  defaultTypeId: string | null;
};

export function CollectionCard({
  id,
  name,
  description,
  itemCount,
  isFavorite,
  defaultTypeId,
}: CollectionCardProps) {
  const type = defaultTypeId ? getItemType(defaultTypeId) : null;
  const Icon = type?.icon;

  return (
    <Link
      href={`/collections/${id}`}
      className="group flex flex-col gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/20 hover:bg-accent/30"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <h3 className="truncate text-sm font-semibold">{name}</h3>
          {isFavorite && (
            <Star className="size-3.5 shrink-0 fill-yellow-400 text-yellow-400" />
          )}
        </div>
      </div>

      <p className="text-xs text-muted-foreground">{itemCount} items</p>

      {description && (
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {description}
        </p>
      )}

      {Icon && type && (
        <div className="mt-auto flex items-center gap-1.5 pt-2">
          <Icon className="size-4" style={{ color: type.color }} />
        </div>
      )}
    </Link>
  );
}
