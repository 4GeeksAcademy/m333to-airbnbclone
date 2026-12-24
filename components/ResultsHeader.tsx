"use client";

import { useState } from "react";

export type SortOrder = "ascending" | "descending";

type ResultsHeaderProps = {
  count: number;
  onSortChange: (order: SortOrder) => void;
};

/** ResultsHeader spec: shows result count and useState-driven price sort control. */
export const ResultsHeader = ({ count, onSortChange }: ResultsHeaderProps) => {
  const [order, setOrder] = useState<SortOrder>("ascending");

  const changeOrder = (next: SortOrder) => {
    setOrder(next);
    onSortChange(next);
  };

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-stone-600"><span className="font-semibold text-stone-900">{count}</span> places to stay</p>
      <label className="flex items-center gap-2 text-sm text-stone-600">
        <span>Sort by price</span>
        <select value={order} onChange={(event) => changeOrder(event.target.value as SortOrder)} className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-800 outline-none focus:border-stone-600">
          <option value="ascending">Price: low to high</option>
          <option value="descending">Price: high to low</option>
        </select>
      </label>
    </div>
  );
};
