type HostInfoRowProps = { hostName: string; yearsHosting: number };

/** HostInfoRow spec: avatar initials placeholder, host name, and hosting tenure. */
export const HostInfoRow = ({ hostName, yearsHosting }: HostInfoRowProps) => {
  const initials = hostName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <div className="flex items-center gap-4 border-b border-stone-200 py-6">
      <div aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-stone-200 text-sm font-semibold text-stone-700">{initials || "H"}</div>
      <div>
        <p className="font-medium text-stone-900">Hosted by {hostName}</p>
        <p className="mt-1 text-sm text-stone-600">{yearsHosting} {yearsHosting === 1 ? "year" : "years"} hosting</p>
      </div>
    </div>
  );
};
