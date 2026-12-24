"use client";

import { useState } from "react";
import type { Category } from "@/types/listing";

type CategoryNavProps = {
  categories: Category[];
  onSelect: (categoryId: string) => void;
};

/** CategoryNav spec: scrollable icon+label filter beneath navbar, with active selection state. */
export const CategoryNav = ({ categories, onSelect }: CategoryNavProps) => {
  const [activeId, setActiveId] = useState("all");

  const select = (id: string) => {
    setActiveId(id);
    onSelect(id);
  };

  return (
    <nav aria-label="Filter by category" className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] gap-8 overflow-x-auto px-5 scrollbar-none lg:px-10">
        {categories.map((category) => (
          <button key={category.id} type="button" onClick={() => select(category.id)} aria-pressed={activeId === category.id} className={`flex min-w-fit flex-col items-center gap-2 border-b-2 px-1 py-4 text-xs font-medium transition ${activeId === category.id ? "border-stone-800 text-stone-900" : "border-transparent text-stone-500 hover:border-stone-300 hover:text-stone-800"}`}>
            <span aria-hidden="true" className="text-xl leading-5">{category.icon}</span>
            <span>{category.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
