"use client";

import { useState } from "react";

type BookingCardProps = {
  pricePerNight: number;
  minGuests?: number;
  maxGuests: number;
  onReserve: (guestCount: number) => void;
};

/** BookingCard spec: nightly price, bounded local guest counter, and reservation CTA. */
export const BookingCard = ({ pricePerNight, minGuests = 1, maxGuests, onReserve }: BookingCardProps) => {
  const [guestCount, setGuestCount] = useState(minGuests);
  const formatPrice = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(pricePerNight);

  return (
    <aside className="rounded-xl border border-stone-200 bg-white p-6 shadow-lg">
      <p className="text-stone-900"><span className="text-2xl font-semibold">{formatPrice}</span><span className="text-stone-600"> night</span></p>
      <div className="mt-6 flex items-center justify-between rounded-lg border border-stone-300 p-4">
        <div><p className="font-medium text-stone-900">Guests</p><p aria-live="polite" className="text-sm text-stone-600">{guestCount}</p></div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setGuestCount((count) => Math.max(minGuests, count - 1))} disabled={guestCount <= minGuests} aria-label="Decrease guests" className="grid size-9 place-items-center rounded-full border border-stone-400 disabled:opacity-40">−</button>
          <button type="button" onClick={() => setGuestCount((count) => Math.min(maxGuests, count + 1))} disabled={guestCount >= maxGuests} aria-label="Increase guests" className="grid size-9 place-items-center rounded-full border border-stone-400 disabled:opacity-40">+</button>
        </div>
      </div>
      <button type="button" onClick={() => onReserve(guestCount)} className="mt-5 w-full rounded-lg bg-rose-600 px-5 py-3 font-semibold text-white transition hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700">Reserve</button>
      <p className="mt-4 text-center text-xs text-stone-500">You won’t be charged yet</p>
    </aside>
  );
};
