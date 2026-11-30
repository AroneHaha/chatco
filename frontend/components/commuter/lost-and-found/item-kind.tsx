import { Backpack, FileText, Package, Shirt, Smartphone, Wallet, Watch, type LucideIcon } from "lucide-react";
import type { LostItem } from "@/app/(commuter)/lost-and-found/types";

const ITEM_KINDS: Record<LostItem["category"], { label: string; icon: LucideIcon }> = {
  ACCESSORY: { label: "Accessory", icon: Watch },
  BAG: { label: "Bag", icon: Backpack },
  WALLET: { label: "Wallet", icon: Wallet },
  GADGET: { label: "Gadget", icon: Smartphone },
  CLOTHING: { label: "Clothing", icon: Shirt },
  DOCUMENT: { label: "Document", icon: FileText },
  OTHER: { label: "Other item", icon: Package },
};

/** The backend stores category as free text, so a value outside the list keeps its own name. */
export function itemKindLabel(category: LostItem["category"]): string {
  return ITEM_KINDS[category]?.label ?? category;
}

/** What kind of item it is, in place of a photo (commuters don't see item photos). */
export function ItemKindIcon({ category, className }: { category?: LostItem["category"]; className: string }) {
  const Icon = (category && ITEM_KINDS[category]?.icon) || Package;
  return <Icon aria-hidden="true" strokeWidth={1.5} className={`flex-shrink-0 text-white/70 light:text-gray-600 ${className}`} />;
}
