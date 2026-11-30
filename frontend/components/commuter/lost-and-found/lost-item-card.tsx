import { LostItem, ClaimStatus } from "@/app/(commuter)/lost-and-found/types";
import { getClaimDeadline } from "@/app/(commuter)/lost-and-found/claim-deadline";
import { ItemKindIcon, itemKindLabel } from "@/components/commuter/lost-and-found/item-kind";
import {
  Bookmark,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  XCircle,
} from "lucide-react";

interface LostItemCardProps {
  item: LostItem;
  isWatched: boolean;
  claimStatus: ClaimStatus;
  onToggleWatchlist: (id: string) => void;
  onOpenClaimModal: (item: LostItem) => void;
  /** Opens the cancel-claim confirmation modal for this item. */
  onCancelClaim: (id: string) => void;
  onOpenDetails: (item: LostItem) => void;
}

/**
 * Item tile inside a trip group (see TripLedger), shaped like the paper tag a
 * found item carries: the kind of item (with the claim deadline or claim
 * status) and its name, then a tear line above the claim stub (claim action
 * + bookmark). No photo or time lost: commuters don't see those. The whole
 * tile opens the detail view through the stretched title button; the stub's
 * buttons sit above it (z-10).
 */
export default function LostItemCard({
  item,
  isWatched,
  claimStatus,
  onToggleWatchlist,
  onOpenClaimModal,
  onCancelClaim,
  onOpenDetails,
}: LostItemCardProps) {
  const claimLabel =
    claimStatus === "PENDING"
      ? "Pending"
      : claimStatus === "VALIDATED"
        ? "Validated"
        : claimStatus === "RELEASED"
          ? "Released"
          : claimStatus === "REJECTED"
            ? "Rejected"
            : null;

  // Only unclaimed items run the expiry clock (the backend sends null otherwise).
  const deadline = claimStatus === "NONE" ? getClaimDeadline(item.claimableUntil) : null;

  const claimAction =
    claimStatus === "PENDING"
      ? { label: "Cancel Claim", onClick: () => onCancelClaim(item.id), className: "border-[#1E3A5C] bg-[#13283F] text-white hover:bg-[#1A3550] light:border-gray-200 light:bg-white light:text-gray-700 light:hover:bg-gray-100" }
      : claimStatus === "REJECTED" || claimStatus === "NONE"
        ? { label: claimStatus === "REJECTED" ? "Claim Again" : "Claim Item", onClick: () => onOpenClaimModal(item), className: "border-[#1A5FB4] bg-[#1A5FB4] text-white hover:bg-[#164A8F]" }
        : null;

  return (
    // `isolate` keeps the z-10 buttons layered within the tile only, so they
    // scroll under the sticky day header instead of painting over it.
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-lg border border-[#1E3A5C] bg-[#0B1E33] transition-colors hover:border-[#62A0EA] focus-within:border-[#62A0EA] light:border-gray-200 light:bg-white light:hover:border-[#1A5FB4] light:focus-within:border-[#1A5FB4]">
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <ItemKindIcon category={item.category} className="h-8 w-8" />
          {deadline ? (
            <span
              className={`text-right text-xs tabular-nums ${deadline.isUrgent ? "font-bold text-white light:text-gray-900" : "font-medium text-white/60 light:text-gray-500"}`}
              title={`Claim by ${deadline.dateLabel}`}
            >
              {deadline.label}
            </span>
          ) : claimLabel ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 light:text-gray-700">
              {claimStatus === "PENDING" && <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />}
              {claimStatus === "VALIDATED" && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
              {claimStatus === "RELEASED" && <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />}
              {claimStatus === "REJECTED" && <XCircle className="h-3.5 w-3.5" aria-hidden="true" />}
              {claimLabel}
            </span>
          ) : null}
        </div>

        <p className="mt-4 truncate text-xs font-medium text-white/60 light:text-gray-500">{itemKindLabel(item.category)}</p>
        <h3 className="mt-0.5">
          <button
            type="button"
            onClick={() => onOpenDetails(item)}
            className="line-clamp-2 break-words text-left text-base font-semibold leading-6 text-white light:text-gray-900 after:absolute after:inset-0 after:content-[''] focus:outline-none"
          >
            {item.itemName}
          </button>
        </h3>
      </div>

      {/* Tear line with tag notches, then the claim stub. */}
      <div aria-hidden="true" className="relative">
        <div className="mx-3 border-t border-dashed border-white/15 light:border-gray-300" />
        <span className="pointer-events-none absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-white/10 bg-[#050F1A] light:border-gray-200 light:bg-[#F8FAFC]" />
        <span className="pointer-events-none absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-white/10 bg-[#050F1A] light:border-gray-200 light:bg-[#F8FAFC]" />
      </div>

      <div className="flex items-center gap-2 p-3">
        {claimAction ? (
          <button
            type="button"
            onClick={claimAction.onClick}
            className={`relative z-10 h-9 min-w-0 flex-1 rounded-md border text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62A0EA] ${claimAction.className}`}
          >
            {claimAction.label}
          </button>
        ) : (
          <div className="flex h-9 min-w-0 flex-1 items-center gap-1.5 text-xs font-semibold text-white/80 light:text-gray-700">
            <ShieldCheck className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="truncate">{claimStatus === "RELEASED" ? "Claim completed" : "Ready for release"}</span>
          </div>
        )}
        <button
          type="button"
          onClick={() => onToggleWatchlist(item.id)}
          aria-label={isWatched ? "Remove bookmark" : "Bookmark item"}
          aria-pressed={isWatched}
          className={`relative z-10 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#62A0EA] ${
            isWatched
              ? "border-[#1A5FB4] bg-[#1A5FB4] text-white hover:bg-[#164A8F]"
              : "border-[#1E3A5C] bg-[#13283F] text-white hover:bg-[#1A3550] light:border-gray-200 light:bg-white light:text-gray-700 light:hover:bg-gray-100"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isWatched ? "fill-current" : ""}`} />
        </button>
      </div>
    </article>
  );
}
