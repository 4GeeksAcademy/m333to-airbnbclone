import Link from "next/link";
import type { Listing } from "@/types/listing";

type ListingCardProps = { listing: Listing };

/** ListingCard spec: reusable photo placeholder, title, nightly price, rating; links to room detail. */
export const ListingCard = ({ listing }: ListingCardProps) => (
  <article className="group min-w-0">
    <Link href={`/rooms/${listing.id}`} aria-label={`${listing.title}, ${listing.location}`} className="block">
      <div className={`relative aspect-square overflow-hidden rounded-xl bg-gradient-to-br ${listing.photoPlaceholder}`}>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-stone-800">Guest favorite</span>
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-5xl text-white/80">⌂</span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-stone-900">{listing.title}</h2>
          <p className="mt-1 truncate text-sm text-stone-500">{listing.location}</p>
          <p className="mt-2 text-sm text-stone-900"><span className="font-semibold">${listing.pricePerNight}</span> night</p>
        </div>
        <span className="shrink-0 text-sm text-stone-800"><span aria-hidden="true">★</span> {listing.rating.toFixed(2)}</span>
      </div>
    </Link>
  </article>
);
