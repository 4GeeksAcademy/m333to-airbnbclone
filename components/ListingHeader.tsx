type ListingHeaderProps = {
  title: string;
  rating: number;
  reviewCount: number;
  location: string;
};

/** ListingHeader spec: title, star rating, review count, and location above the room photo gallery. */
export const ListingHeader = ({ title, rating, reviewCount, location }: ListingHeaderProps) => (
  <header className="mb-5">
    <h1 className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">{title}</h1>
    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-700">
      <span><span aria-hidden="true">★</span> <span className="font-medium">{rating.toFixed(2)}</span></span>
      <span aria-hidden="true">·</span>
      <span className="underline underline-offset-2">{reviewCount.toLocaleString()} reviews</span>
      <span aria-hidden="true">·</span>
      <span className="underline underline-offset-2">{location}</span>
    </div>
  </header>
);
