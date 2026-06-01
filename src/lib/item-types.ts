import {
  Code,
  File,
  Image as ImageIcon,
  Link as LinkIcon,
  Sparkles,
  StickyNote,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export const ITEM_TYPE_ICONS: Record<string, LucideIcon> = {
  Code,
  Sparkles,
  Terminal,
  StickyNote,
  File,
  Image: ImageIcon,
  Link: LinkIcon,
};

import { mockItemTypes } from "@/lib/mock-data";

export type ItemTypeMeta = {
  name: string;
  color: string;
  icon: LucideIcon;
};

const TYPE_BY_ID = new Map<string, ItemTypeMeta>(
  mockItemTypes.map((t) => [
    t.id,
    { name: t.name, color: t.color, icon: ITEM_TYPE_ICONS[t.icon] ?? Code },
  ])
);

export function getItemType(id: string): ItemTypeMeta {
  return (
    TYPE_BY_ID.get(id) ?? { name: "unknown", color: "#6b7280", icon: Code }
  );
}
