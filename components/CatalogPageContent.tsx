"use client";

import { useMemo, useState } from "react";
import { listings } from "@/data/listings";
import { CatalogMap } from "@/components/CatalogMap";
import { ListingGrid } from "@/components/ListingGrid";
import { ResultsHeader, type SortOrder } from "@/components/ResultsHeader";

/** CatalogPageContent spec: sortable listing grid and responsive map placeholder. */
export const CatalogPageContent = () => {
  const [order, setOrder] = useState<SortOrder>("ascending");
  const sortedListings = useMemo(() => [...listings].sort((first, second) => {
    const difference = first.pricePerNight - second.pricePerNight;
    return order === "ascending" ? difference : -difference;
  }), [order]);

  return (
    <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 pb-12 pt-8 lg:px-10">
      <h1 className="mb-5 text-2xl font-semibold tracking-tight text-stone-900">Stays for your next trip</h1>
      <ResultsHeader count={sortedListings.length} onSortChange={setOrder} />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)]">
        <ListingGrid listings={sortedListings} />
        <CatalogMap />
      </div>
    </main>
  );
};
