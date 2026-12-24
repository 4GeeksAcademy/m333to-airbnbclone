"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, listings as initialListings } from "@/data/listings";
import { CategoryNav } from "@/components/CategoryNav";
import { ListingGrid } from "@/components/ListingGrid";
import type { Listing } from "@/types/listing";

/** HomePageContent spec: delayed local listing load, live query/category filtering, responsive card grid. */
export const HomePageContent = () => {
  const [allListings, setAllListings] = useState<Listing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAllListings(initialListings);
      setIsLoading(false);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const visibleListings = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return allListings.filter((listing) => {
      const matchesQuery = `${listing.title} ${listing.location}`.toLowerCase().includes(normalizedQuery);
      const matchesCategory = activeCategory === "all" || listing.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [allListings, query, activeCategory]);

  return (
    <>
      <CategoryNav categories={categories} onSelect={setActiveCategory} />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 pb-10 pt-8 lg:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-stone-900">Find your place in the world</h1>
            <p className="mt-1 text-sm text-stone-500">Unique stays, handpicked for your next trip.</p>
          </div>
          <label className="w-full sm:max-w-xs">
            <span className="sr-only">Filter stays</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search homes or destinations" className="w-full rounded-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-700" />
          </label>
        </div>
        <p className="mb-4 text-sm text-stone-600">{isLoading ? "Loading stays…" : `${visibleListings.length} stays to explore`}</p>
        <ListingGrid listings={visibleListings} loading={isLoading} />
      </main>
    </>
  );
};
