import type { Category } from '../data/products';

interface FooterProps {
  onSelectCategory: (category: Category) => void;
  onOpenCart: () => void;
}

export function Footer({ onSelectCategory, onOpenCart }: FooterProps) {
  const handleJumpCategory = (category: Category) => {
    onSelectCategory(category);
    const el = document.getElementById('collection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#FAF9F7]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E5E4E0]">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-6 h-6 bg-[#141413] text-[#FAF9F7] text-[11px] font-bold tracking-tight">
                JM
              </span>
              <span className="font-serif text-lg tracking-[0.14em] font-medium text-[#141413] uppercase">
                JACKET MASTERS
              </span>
            </div>
            <p className="text-[14px] text-[#575652] max-w-xs leading-relaxed">
              Confidence, wrapped in warmth. Technical down outerwear and minimalist wardrobe foundations engineered for cold climates.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-[13px]">
            <p className="font-semibold text-[#141413]">Collection</p>
            <ul className="space-y-2 text-[#575652]">
              {(
                ['All', 'Puffer Jackets', 'Outerwear', 'Knitwear', 'Tailoring'] as Category[]
              ).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => handleJumpCategory(cat)}
                    className="hover:text-[#141413] transition-colors cursor-pointer"
                  >
                    {cat === 'All' ? 'All Products' : cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5 text-[13px]">
            <p className="font-semibold text-[#141413]">Contact & Service</p>
            <p className="text-[#575652] leading-relaxed">
              Client care: studio@jacketmasters.com · Complimentary express shipping on orders over $350 and 30-day returns.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenCart}
                className="text-[#141413] font-medium underline underline-offset-4 cursor-pointer"
              >
                Open Shopping Bag
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#666561]">
          <p>© 2026 JACKET MASTERS. All rights reserved.</p>
          <p>Milan · Stockholm · Tokyo</p>
        </div>
      </div>
    </footer>
  );
}
