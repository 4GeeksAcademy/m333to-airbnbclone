import Link from "next/link";

/** SiteFooter spec: shared minimal footer with travel/support/hosting/company groups and locale. */
export const SiteFooter = () => (
  <footer className="mt-20 border-t border-stone-200 bg-stone-50">
    <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
      {[["Support", "Help Center", "Cancellation options"], ["Hosting", "Host your home", "Host resources"], ["Company", "About", "Careers"]].map(([heading, ...links]) => (
        <section key={heading}>
          <h2 className="text-sm font-semibold text-stone-900">{heading}</h2>
          <ul className="mt-3 space-y-2 text-sm text-stone-600">
            {links.map((label) => <li key={label}><Link href="/catalog" className="hover:underline">{label}</Link></li>)}
          </ul>
        </section>
      ))}
      <p className="text-sm text-stone-600">© 2026 Stayfinder · English (US) · USD</p>
    </div>
  </footer>
);
