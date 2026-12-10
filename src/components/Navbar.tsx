import { Heart, ShoppingBag } from 'lucide-react';
import type { Category } from '../data/products';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: Category) => void;
}

export function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onSelectCategory,
}: NavbarProps) {
  const scrollToSection = (id: string, category?: Category) => {
    if (category) {
      onSelectCategory(category);
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#141413]/92 backdrop-blur-md border-b border-white/10 text-[#FAF9F7]">
      <div className="max-w-[1360px] mx-auto h-full px-6 lg:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark + Wordmark (Single Line) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 bg-[#FAF9F7] text-[#141413] text-[11px] font-bold tracking-tight">
            JM
          </span>
          <span className="font-serif text-[17px] tracking-[0.14em] font-medium text-[#FAF9F7] uppercase">
            JACKET MASTERS
          </span>
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 bg-white/8 border border-white/12 rounded-full p-1 text-[12px] font-medium"
        >
          <button
            type="button"
            onClick={() => scrollToSection('top', 'Puffer Jackets')}
            className="px-4 py-1.5 rounded-full bg-[#FAF9F7] text-[#141413] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Puffer Jacket
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('collection', 'All')}
            className="px-4 py-1.5 rounded-full text-white/80 hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            All Products
          </button>
          <a
            href="#atelier"
            className="px-4 py-1.5 rounded-full text-white/80 hover:text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            About Us
          </a>
          <a
            href="#contact"
            className="px-4 py-1.5 rounded-full text-white/80 hover:text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary Action (Shopping Bag + Saved indicator) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollToSection('collection', 'All')}
            aria-label={`Saved items: ${wishlistCount}`}
            title={`${wishlistCount} saved pieces`}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Heart
              className={`w-4 h-4 stroke-[1.5] ${
                wishlistCount > 0 ? 'fill-white text-white' : ''
              }`}
              aria-hidden="true"
            />
            {wishlistCount > 0 && (
              <span className="text-[12px] tabular-nums">{wishlistCount}</span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full text-[13px] font-medium bg-[#FAF9F7] text-[#141413] hover:bg-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums text-[#575652]">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
