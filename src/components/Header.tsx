import React from 'react';
import {ShoppingBag} from 'lucide-react';
import type {ProductCategory} from '../types/store';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onNavigateCategory: (category: ProductCategory) => void;
}

const NAV_ITEMS: {label: string; href: string; category?: ProductCategory}[] = [
  {label: 'Dresses', href: '#collection', category: 'All'},
  {label: 'Evening', href: '#collection', category: 'Evening Gowns'},
  {label: 'Daywear', href: '#collection', category: 'Daywear'},
  {label: 'Accessories', href: '#collection', category: 'Accessories'},
  {label: 'Atelier', href: '#story'},
];

export const Header: React.FC<HeaderProps> = ({
  bagCount,
  onOpenBag,
  onNavigateCategory,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E6E4E0]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={() => onNavigateCategory('All')}
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#171614] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5A1E30]"
        >
          Queen Studio
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#625E58]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                if (item.category) {
                  onNavigateCategory(item.category);
                }
              }}
              className="hover:text-[#171614] border-b border-transparent hover:border-[#171614] pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5A1E30]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action button */}
        <button
          type="button"
          onClick={onOpenBag}
          className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium bg-[#171614] text-[#FAFAFA] hover:bg-[#5A1E30] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1E30]"
          aria-label={`Open shopping bag with ${bagCount} items`}
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">Bag ({bagCount})</span>
        </button>
      </div>
    </header>
  );
};
