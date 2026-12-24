import type { Listing } from "@/types/listing";
import { ListingCard } from "@/components/ListingCard";

type ListingGridProps = {
  listings: Listing[];
  loading?: boolean;
  emptyMessage?: string;
};

/** ListingGrid spec: one column on mobile, responsive multi-column layout on desktop, with loading/empty states. */
export const ListingGrid = ({ listings, loading = false, emptyMessage = "No stays match your search." }: ListingGridProps) => {
  if (loading) return <p role="status" className="py-16 text-center text-sm text-stone-500">Finding lovely places to stay…</p>;
  if (listings.length === 0) return <p className="py-16 text-center text-sm text-stone-500">{emptyMessage}</p>;

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {listings.map((listing) => <ListingCard key={listing.id} listing={listing} />)}
    </div>
  );
};
