import type { Category, Listing } from "@/types/listing";

export const categories: Category[] = [
  { id: "all", label: "All stays", icon: "⌂" },
  { id: "beach", label: "Beach", icon: "☼" },
  { id: "mansions", label: "Mansions", icon: "♜" },
  { id: "trending", label: "Trending", icon: "↗" },
  { id: "cabins", label: "Cabins", icon: "⌂" },
  { id: "design", label: "Design", icon: "◇" },
  { id: "countryside", label: "Countryside", icon: "⌁" },
];

export const listings: Listing[] = [
  { id: "coastal-retreat", title: "Coastal retreat with ocean views", location: "Malibu, California", pricePerNight: 245, rating: 4.96, category: "beach", photoPlaceholder: "from-sky-200 via-cyan-100 to-blue-300", reviewCount: 124, hostName: "Alex Morgan", yearsHosting: 5, maxGuests: 4, amenities: [{ id: "wifi", label: "Wifi", icon: "⌁" }, { id: "kitchen", label: "Kitchen", icon: "⌂" }, { id: "ocean", label: "Ocean view", icon: "≈" }, { id: "parking", label: "Free parking", icon: "P" }] },
  { id: "modern-mansion", title: "Modern mansion with a private pool", location: "Beverly Hills, California", pricePerNight: 680, rating: 4.91, category: "mansions", photoPlaceholder: "from-stone-200 via-neutral-100 to-amber-200", reviewCount: 86, hostName: "Jordan Lee", yearsHosting: 8, maxGuests: 8, amenities: [{ id: "pool", label: "Private pool", icon: "≋" }, { id: "wifi", label: "Wifi", icon: "⌁" }, { id: "kitchen", label: "Chef's kitchen", icon: "⌂" }, { id: "parking", label: "Free parking", icon: "P" }] },
  { id: "forest-cabin", title: "Quiet cabin tucked in the forest", location: "Big Bear, California", pricePerNight: 174, rating: 4.88, category: "cabins", photoPlaceholder: "from-emerald-200 via-lime-100 to-green-300", reviewCount: 203, hostName: "Sam Rivera", yearsHosting: 3, maxGuests: 5, amenities: [{ id: "wifi", label: "Wifi", icon: "⌁" }, { id: "fireplace", label: "Fireplace", icon: "♨" }, { id: "kitchen", label: "Kitchen", icon: "⌂" }, { id: "parking", label: "Free parking", icon: "P" }] },
  { id: "desert-design", title: "Architectural desert hideaway", location: "Joshua Tree, California", pricePerNight: 312, rating: 4.99, category: "design", photoPlaceholder: "from-orange-200 via-rose-100 to-amber-300", reviewCount: 156, hostName: "Taylor Kim", yearsHosting: 6, maxGuests: 6, amenities: [{ id: "pool", label: "Plunge pool", icon: "≋" }, { id: "wifi", label: "Wifi", icon: "⌁" }, { id: "view", label: "Desert view", icon: "☼" }, { id: "parking", label: "Free parking", icon: "P" }] },
  { id: "city-penthouse", title: "Bright penthouse above the city", location: "New York, New York", pricePerNight: 395, rating: 4.93, category: "trending", photoPlaceholder: "from-violet-200 via-slate-100 to-sky-200", reviewCount: 97, hostName: "Casey Brooks", yearsHosting: 4, maxGuests: 3, amenities: [{ id: "wifi", label: "Wifi", icon: "⌁" }, { id: "view", label: "City view", icon: "▤" }, { id: "kitchen", label: "Kitchen", icon: "⌂" }, { id: "ac", label: "Air conditioning", icon: "❄" }] },
  { id: "farmhouse-stay", title: "Restored farmhouse in wine country", location: "Sonoma, California", pricePerNight: 228, rating: 4.87, category: "countryside", photoPlaceholder: "from-yellow-200 via-lime-100 to-emerald-200", reviewCount: 74, hostName: "Morgan Ellis", yearsHosting: 7, maxGuests: 6, amenities: [{ id: "wifi", label: "Wifi", icon: "⌁" }, { id: "garden", label: "Garden", icon: "❀" }, { id: "kitchen", label: "Kitchen", icon: "⌂" }, { id: "parking", label: "Free parking", icon: "P" }] },
];
