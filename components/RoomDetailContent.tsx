"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listings } from "@/data/listings";
import { AmenitiesSection } from "@/components/AmenitiesSection";
import { BookingCard } from "@/components/BookingCard";
import { HostInfoRow } from "@/components/HostInfoRow";
import { ListingHeader } from "@/components/ListingHeader";
import { RoomPhotoGallery } from "@/components/RoomPhotoGallery";
import type { Listing } from "@/types/listing";

type RoomDetailContentProps = { id: string };

/** RoomDetailContent spec: URL-id simulated load, catalog breadcrumb, gallery, host/amenities, and desktop booking sidebar. */
export const RoomDetailContent = ({ id }: RoomDetailContentProps) => {
  const [room, setRoom] = useState<Listing | null>(null);
  const [loadedId, setLoadedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setRoom(listings.find((listing) => listing.id === id) ?? null);
      setLoadedId(id);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [id]);

  if (loadedId !== id) return <main role="status" className="mx-auto w-full max-w-6xl flex-1 px-5 py-24 text-center text-stone-500">Loading this lovely stay…</main>;
  if (!room) return <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-24 text-center"><p className="text-lg font-medium">We couldn’t find that stay.</p><Link href="/catalog" className="mt-4 inline-block underline">Back to Catalog</Link></main>;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-14 pt-6">
      <Link href="/catalog" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-stone-900"><span aria-hidden="true">←</span> Back to Catalog</Link>
      <ListingHeader title={room.title} rating={room.rating} reviewCount={room.reviewCount} location={room.location} />
      <RoomPhotoGallery />
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section>
          <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-5">
            <div><h2 className="text-xl font-semibold">Entire place hosted by {room.hostName}</h2><p className="mt-1 text-sm text-stone-600">Up to {room.maxGuests} guests · A welcoming place to stay</p></div>
            <div aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-stone-200 font-semibold">{room.hostName.split(" ").map((part) => part[0]).join("")}</div>
          </div>
          <HostInfoRow hostName={room.hostName} yearsHosting={room.yearsHosting} />
          <p className="border-b border-stone-200 py-6 leading-7 text-stone-700">Enjoy a thoughtful, comfortable stay in {room.location}. This welcoming home is ready for your next getaway, with space to relax and everything you need nearby.</p>
          <AmenitiesSection amenities={room.amenities} />
        </section>
        <div className="lg:sticky lg:top-6 lg:self-start"><BookingCard pricePerNight={room.pricePerNight} maxGuests={room.maxGuests} onReserve={() => window.alert("Your stay is ready to reserve!")} /></div>
      </div>
    </main>
  );
};
