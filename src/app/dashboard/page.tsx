import Link from "next/link";
import { Pin } from "lucide-react";

import { CollectionCard } from "@/components/dashboard/CollectionCard";
import { ItemCard } from "@/components/dashboard/ItemCard";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { mockCollections, mockItems } from "@/lib/mock-data";

export default function DashboardPage() {
  const recentCollections = mockCollections.slice(0, 6);
  const pinnedItems = mockItems.filter((i) => i.isPinned);
  const recentItems = [...mockItems]
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 10);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Your developer knowledge hub
        </p>
      </header>

      <StatsCards />

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent Collections</h2>
          <Link
            href="/collections"
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {recentCollections.map((c) => (
            <CollectionCard
              key={c.id}
              id={c.id}
              name={c.name}
              description={c.description}
              itemCount={c.itemCount}
              isFavorite={c.isFavorite}
              defaultTypeId={c.defaultTypeId}
            />
          ))}
        </div>
      </section>

      {pinnedItems.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <Pin className="size-4" />
            Pinned
          </h2>
          <div className="flex flex-col gap-2">
            {pinnedItems.map((item) => (
              <ItemCard
                key={item.id}
                title={item.title}
                description={item.description}
                isFavorite={item.isFavorite}
                isPinned={item.isPinned}
                tags={item.tags}
                itemTypeId={item.itemTypeId}
                createdAt={item.createdAt}
              />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-lg font-semibold">Recent Items</h2>
        <div className="flex flex-col gap-2">
          {recentItems.map((item) => (
            <ItemCard
              key={item.id}
              title={item.title}
              description={item.description}
              isFavorite={item.isFavorite}
              isPinned={item.isPinned}
              tags={item.tags}
              itemTypeId={item.itemTypeId}
              createdAt={item.createdAt}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
