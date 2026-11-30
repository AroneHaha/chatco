"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { tripTerminals, type TripDirection } from "@/lib/shared/map/trip-direction";

interface HailRouteConfirmModalProps {
  route: TripDirection;
  onCancel: () => void;
  onConfirm: () => void;
}

/** Asked after every completed hold, before a hail is sent. */
export default function HailRouteConfirmModal({ route, onCancel, onConfirm }: HailRouteConfirmModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [from, to] = tripTerminals(route);

  // Focus the panel, not a button: the hold can still have Enter or Space
  // down, and its key repeat would press a focused button.
  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panelRef.current?.focus();
    return () => previous?.focus();
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") onCancel();
    if (event.key !== "Tab") return;
    const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
    const index = buttons.findIndex((button) => button === document.activeElement);
    event.preventDefault();
    const next = event.shiftKey ? (index <= 0 ? buttons.length - 1 : index - 1) : (index + 1) % buttons.length;
    buttons[next].focus();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="hail-route-title"
        aria-describedby="hail-route-message"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#071A2E] p-6 shadow-2xl outline-none animate-fade-in light:border-gray-200 light:bg-white light:shadow-black/10"
      >
        <h3 id="hail-route-title" className="text-lg font-bold text-white light:text-gray-900">Is this your route?</h3>
        <div id="hail-route-message">
          <p className="mt-3 text-base font-semibold text-white light:text-gray-900">{from} → {to}</p>
          <p className="mt-1 text-sm leading-relaxed text-white/55 light:text-gray-500">
            Only units on this route will get your hail. To change it, choose No and switch your route.
          </p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-11 rounded-xl border border-white/10 bg-[#131C2E] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1A2540] active:scale-[0.98] light:border-gray-200 light:bg-white light:text-gray-900 light:hover:bg-gray-100"
          >
            No
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-11 rounded-xl bg-[#1A5FB4] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#164A8F] active:scale-[0.98]"
          >
            Yes, hail
          </button>
        </div>
      </div>
    </div>
  );
}
