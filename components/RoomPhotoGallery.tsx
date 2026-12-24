"use client";

import { useState } from "react";

const photos = [
  { label: "Living room", color: "from-stone-300 to-stone-500" },
  { label: "Bedroom", color: "from-slate-300 to-slate-500" },
  { label: "Kitchen", color: "from-amber-200 to-orange-400" },
  { label: "Outdoor space", color: "from-emerald-300 to-teal-600" },
];

/** RoomPhotoGallery spec: top-of-page photo placeholder carousel with stateful previous/next controls. */
export const RoomPhotoGallery = () => {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const previous = () => setIndex((current) => (current - 1 + photos.length) % photos.length);
  const next = () => setIndex((current) => (current + 1) % photos.length);

  return (
    <section aria-label="Room photos" className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-200 sm:aspect-[16/8]">
      <div role="img" aria-label={`${photo.label} photo placeholder`} className={`grid h-full place-items-center bg-gradient-to-br ${photo.color}`}>
        <span className="rounded-full bg-black/30 px-4 py-2 text-sm font-medium text-white">{photo.label}</span>
      </div>
      <button type="button" onClick={previous} aria-label="Show previous photo" className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-xl shadow">‹</button>
      <button type="button" onClick={next} aria-label="Show next photo" className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white text-xl shadow">›</button>
      <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2.5 py-1 text-xs text-white">{index + 1} / {photos.length}</span>
    </section>
  );
};
