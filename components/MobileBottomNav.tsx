import Link from "next/link";

/** MobileBottomNav spec: fixed mobile Explore, Wishlists, and Log in navigation. */
export const MobileBottomNav = () => (
  <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 border-t border-stone-200 bg-white px-4 py-2 text-[11px] text-stone-500 md:hidden">
    <Link href="/" className="flex flex-col items-center gap-1 text-rose-600"><span aria-hidden="true" className="text-xl">⌕</span>Explore</Link>
    <Link href="/catalog" className="flex flex-col items-center gap-1"><span aria-hidden="true" className="text-xl">♡</span>Wishlists</Link>
    <Link href="/catalog" className="flex flex-col items-center gap-1"><span aria-hidden="true" className="text-xl">♙</span>Log in</Link>
  </nav>
);
