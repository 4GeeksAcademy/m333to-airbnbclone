export type Listing = {
  id: string;
  title: string;
  location: string;
  pricePerNight: number;
  rating: number;
  category: string;
  photoPlaceholder: string;
  reviewCount: number;
  hostName: string;
  yearsHosting: number;
  maxGuests: number;
  amenities: { id: string; label: string; icon: string }[];
};

export type Category = {
  id: string;
  label: string;
  icon: string;
};
