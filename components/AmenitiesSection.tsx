import type { Listing } from "@/types/listing";

type AmenitiesSectionProps = { amenities: Listing["amenities"] };

/** AmenitiesSection spec: responsive grid of icon-and-label pairs within room details. */
export const AmenitiesSection = ({ amenities }: AmenitiesSectionProps) => (
  <section aria-labelledby="amenities-heading" className="border-b border-stone-200 py-8">
    <h2 id="amenities-heading" className="mb-5 text-xl font-semibold text-stone-900">What this place offers</h2>
    <ul className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
      {amenities.map((amenity) => (
        <li key={amenity.id} className="flex items-center gap-4 text-stone-800">
          <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center text-lg">{amenity.icon}</span>
          <span>{amenity.label}</span>
        </li>
      ))}
    </ul>
  </section>
);
