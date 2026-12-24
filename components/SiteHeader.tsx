import Link from "next/link";

/** SiteHeader spec: logo left, search center, host/profile actions right. */
export const SiteHeader = () => (
  <header className="border-b border-stone-200 bg-white">
    <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-10">
      <Link href="/" aria-label="Stayfinder home" className="flex shrink-0 items-center gap-2 text-rose-600">
        <span className="text-3xl" aria-hidden="true">⌂</span>
        <span className="hidden text-xl font-bold tracking-tight sm:inline">stayfinder</span>
      </Link>
      <form action="/catalog" className="flex w-full max-w-[420px] items-center rounded-full border border-stone-200 bg-white py-1 pl-5 pr-2 shadow-sm transition hover:shadow-md">
        <label htmlFor="header-search" className="sr-only">Search stays</label>
        <input id="header-search" name="q" placeholder="Where to?" className="min-w-0 flex-1 bg-transparent py-2 text-sm text-stone-800 outline-none placeholder:text-stone-500" />
        <button className="grid size-9 shrink-0 place-items-center rounded-full bg-rose-500 text-lg text-white hover:bg-rose-600" aria-label="Search">⌕</button>
      </form>
      <nav aria-label="User menu" className="flex shrink-0 items-center gap-2">
        <Link href="/catalog" className="hidden rounded-full px-4 py-3 text-sm font-medium hover:bg-stone-100 md:block">Explore stays</Link>
        <button type="button" className="hidden rounded-full px-4 py-3 text-sm font-medium hover:bg-stone-100 lg:block">Become a host</button>
        <button type="button" aria-label="Open user menu" className="flex items-center gap-3 rounded-full border border-stone-300 py-1.5 pl-3 pr-1.5 hover:shadow-md">
          <span aria-hidden="true" className="text-lg">☰</span>
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-stone-600 text-white">♙</span>
        </button>
      </nav>
    </div>
  </header>
);
