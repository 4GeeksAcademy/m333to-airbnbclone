# Airbnb Clone Context

## Target user

The primary user is a traveler who wants to find, compare, and reserve a place
to stay. They need to search by destination and dates, evaluate properties,
and complete a reservation confidently.

## Pages

### Home and search

The entry point for discovering available stays.

Main components:
- Navigation, logo, profile menu, and host link.
- Destination, date, and guest search controls.
- Category filters.
- Listing cards with photos, location, price, rating, and favorite button.
- Map toggle and footer.

The provided mobile reference also shows a prominent search button,
horizontally scrolling category chips, destination cards and listing
carousels, a price-information notice, and bottom navigation for Explore,
Wishlists, and Log in. Its footer includes travel inspiration, support,
hosting, company, language, and currency links.

### Listing details

A detailed view to help travelers evaluate a property.

Main components:
- Title, location, rating, and share/save actions.
- Photo gallery.
- Host and property summary.
- Description and amenities.
- Reviews and location map.
- Reservation card with dates, guests, pricing, and booking button.

### Reservation and checkout

A page for reviewing and confirming the selected stay.

Main components:
- Trip summary and editing controls.
- Listing summary.
- Price and fee breakdown.
- Payment details form.
- Cancellation policy.
- Confirmation button.

## Planned project setup

When implementation is requested, scaffold a Next.js 16 project using
`create-next-app`, TypeScript, Tailwind CSS, and the App Router. Organize it
with:

- `app/` for routes.
- `components/` for reusable UI pieces.
- `types/` for TypeScript interfaces and shared types.

The project has not yet been scaffolded.

## Implementation specifications

### Global implementation constraints

- Use custom React components and Tailwind utility classes only. Do not add a
	pre-built UI component library (including shadcn, MUI, Ant Design, or Chakra).
- Use Next.js `<Link>` for all internal page navigation; never use a plain
	`<a href>` for an internal route. Use buttons for actions and state changes.
- Put each component in its own file under `components/`.
- Define all components as `const` arrow-function components; do not use class
	components.
- Keep each component to approximately 80 lines of JSX and logic. Split larger
	components into smaller components.
- Document each view's component spec here before implementing that view.

### Home page component spec

Layout: `HomePage` contains `SiteHeader`, the category row, and listing content.
The listing cards are a responsive grid, one column on mobile and multiple
columns on desktop. `SiteFooter` and `MobileBottomNav` may follow the content.

- `SiteHeader`: logo, search input, host action, and user-menu icons. Props:
	`logoHref`, `searchValue`, `onSearchChange`, `onBecomeHost`, `userMenuItems`.
	Arrange logo left, search centrally, and user actions right; adapt for mobile.
- `HeaderSearch`: controlled text input. Track typed query with `useState` and
	filter the local listing state in real time on every keystroke.
- `CategoryNav`: horizontal icon+label filter row directly below the navbar
	(e.g. Beach, Mansions, Trending). Props: `categories`, `activeCategoryId`,
	`onSelect`. Track the active category with `useState` and visibly highlight it.
- `ListingGrid`: responsive `grid-cols-1` on mobile, expanding to multiple
	columns on desktop. Render the filtered listings and loading state.
- `ListingCard`: reusable card showing photo placeholder, title, nightly price,
	and star rating. Clicking it navigates to `/rooms/[id]` via Next.js `<Link>`.
- `HomePage` data behavior: start listings as an empty local state and loading
	as true. On mount, use `useEffect` and a roughly one-second `setTimeout` to
	populate data and clear loading. Show a loading indicator until then; clean up
	the timeout. Search and category selection filter displayed cards.

### Catalog page component spec

Layout: `CatalogPage` places `ResultsHeader` above a two-column desktop content
area, with listing cards/grid on the left and a map area on the right. On mobile,
stack the map below the cards.

- `ResultsHeader`: show result count and a price sort control. Use `useState` for
	ascending/descending order and render cards ordered by price accordingly.
- `ListingGrid` / `ListingCard`: reuse the Home page components and card data.
	Card selection navigates to the matching Room Detail route via `<Link>`.
- `CatalogMap`: default styled gray placeholder with the text “Map”. Optional
	later challenge: replace with a real interactive map and pin listings using
	coordinates, only after required features are complete.

### Room Detail page component spec

Layout: `RoomDetailPage` includes a Catalog breadcrumb/back link, listing header,
photo gallery, host information, amenities, and a booking card. On desktop,
details and booking card may sit in a two-column layout; stack on mobile.

- `RoomDetailPage`: get room `id` from URL. Use `useEffect` on mount/id change
	to simulate fetching with `setTimeout`; start loading and show a loading state
	until room data is available. Clean up timeout. Include a Next.js `<Link>` back
	to the Catalog (not a plain anchor).
- `ListingHeader`: props `title`, `rating`, `reviewCount`, `location`; show title,
	star rating, review count, and location above the gallery.
- `RoomPhotoGallery`: hardcoded photo placeholders; use `useState` for current
	index and Previous/Next buttons to cycle through photos.
- `HostInfoRow`: avatar placeholder, host name, and years hosting.
- `AmenitiesSection`: responsive grid of icon+label amenity pairs.
- `BookingCard`: nightly price, guest counter bounded by min/max using
	`useState`, and CTA button. Optional challenge after required work: add native
	check-in/check-out date fields and calculate total as price per night times
	selected nights; no date picker dependency is required.

### Shared data shape suggestions

```ts
type Listing = {
	id: string;
	title: string;
	location: string;
	pricePerNight: number;
	rating: number;
	photoPlaceholder?: string;
	category: string;
	coordinates?: { latitude: number; longitude: number };
};

type Room = Listing & {
	reviewCount: number;
	hostName: string;
	yearsHosting: number;
	maxGuests: number;
	amenities: { id: string; label: string; icon: string }[];
};
```

### Reservation and checkout page component spec

Layout: `CheckoutPage` presents a trip/listing summary and editable trip details
beside the payment and price breakdown on desktop; stack sections on mobile.

- `CheckoutPage`: reads selected room and guest/date details, composes the
	checkout sections, and handles confirmation state.
- `TripSummary`: listing thumbnail/placeholder, title, location, and trip edit
	action. Props: `room`, `checkIn`, `checkOut`, `guests`, `onEditTrip`.
- `PriceBreakdown`: nightly subtotal, fees, taxes, and total. Props: `pricePerNight`,
	`nights`, `cleaningFee`, `serviceFee`, `taxes`.
- `PaymentDetailsForm`: custom controlled form fields for payment details and
	billing information; report valid submission through `onSubmit`.
- `CancellationPolicy`: readable policy summary for the selected room.
- `ConfirmReservationButton`: CTA that submits and presents success/error state.

The checkout view should follow the same constraints above: separate files under
`components/`, functional const components, Tailwind-only custom UI, and Next.js
`<Link>` for internal navigation. Implement only when checkout is requested.
