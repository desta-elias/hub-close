import { useMemo, useState } from 'react';
import { Check, Heart, Plus, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  type Category,
  type ClothingSize,
  type Product,
} from '../data/products';
import { ProductImage } from './ProductImage';

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: Category;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onSelectCategory: (category: Category) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product, size: ClothingSize) => void;
}

export function CatalogSection({
  products,
  activeCategory,
  wishlistIds,
  onToggleWishlist,
  onSelectCategory,
  onOpenProduct,
  onQuickAdd,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortOrder]);

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes[1] ?? product.sizes[0];
    onQuickAdd(product, defaultSize);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  };

  return (
    <section id="collection" className="border-b border-[#E5E4E0] bg-[#FAF9F7]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E5E4E0]">
          <div>
            <p className="text-[12px] tracking-[0.06em] text-[#666561] mb-2">
              All Products · {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-[#141413]">
              Winter Collection
            </h2>
          </div>

          <p className="text-[14px] text-[#575652] max-w-sm">
            750-fill recycled down puffers paired with minimalist merino knitwear, tailoring, and outerwear.
          </p>
        </div>

        {/* Filter, Search, and Sort Toolbar */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter collection by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 min-h-[40px] text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] ${
                    isActive
                      ? 'bg-[#141413] text-[#FAF9F7]'
                      : 'bg-[#F3F2EF] text-[#575652] hover:text-[#141413] hover:bg-[#EAE8E3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#7C7A74] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search garment or fabric"
                aria-label="Search garments"
                className="w-full min-h-[40px] pl-10 pr-9 py-2 text-[13px] bg-white border border-[#E5E4E0] text-[#141413] placeholder:text-[#8C8A84] focus:outline-none focus:border-[#141413] transition-colors duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#666561] hover:text-[#141413] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-[12px] text-[#666561] whitespace-nowrap">
                Sort by
              </label>
              <select
                id="catalog-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="min-h-[40px] px-3 py-2 text-[13px] bg-white border border-[#E5E4E0] text-[#141413] focus:outline-none focus:border-[#141413] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#E5E4E0] bg-white">
            <p className="font-serif text-2xl text-[#141413] mb-2">
              No garments match your filter
            </p>
            <p className="text-[14px] text-[#666561] mb-6">
              Try clearing your search query or viewing the complete collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('All');
              }}
              className="px-5 py-2.5 min-h-[40px] text-[13px] font-medium bg-[#141413] text-[#FAF9F7] hover:bg-[#2B2B29] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 pt-2">
            {filteredProducts.map((product) => {
              const isJustAdded = recentlyAddedId === product.id;
              const isSaved = wishlistIds.includes(product.id);
              const defaultSize = product.sizes[1] ?? product.sizes[0];

              return (
                <article
                  key={product.id}
                  className="group flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Uniform 4:3 Image Container */}
                  <div
                    className="relative aspect-[4/3] w-full overflow-hidden"
                    style={{
                      backgroundColor: product.studioBgHex ?? '#F3F2EF',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                      aria-label={`View details for ${product.name}`}
                    >
                      <ProductImage
                        src={product.image}
                        alt={`${product.name} — ${product.fabric}`}
                        fallbackTitle={product.name}
                        className={`w-full h-full ${
                          product.isStudioBlend
                            ? 'object-contain radial-jacket-mask'
                            : `object-cover ${product.imageFocus ?? 'object-center'}`
                        } transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
                      aria-pressed={isSaved}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/85 backdrop-blur-sm border border-black/10 flex items-center justify-center text-[#141413] hover:bg-white transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 stroke-[1.6] ${
                          isSaved ? 'fill-[#141413] text-[#141413]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Uniform Product Metadata */}
                  <div className="pt-4 flex flex-col flex-1 justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#666561]">
                        <span className="truncate">
                          {product.category}
                          {product.note ? ` · ${product.note}` : ''}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {product.colors.map((color) => (
                            <span
                              key={color.name}
                              title={color.name}
                              className="w-2.5 h-2.5 rounded-full border border-black/15"
                              style={{ backgroundColor: color.hex }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="mt-1.5 flex items-baseline justify-between gap-3">
                        <h3 className="text-[15px] font-semibold text-[#141413] leading-snug">
                          <button
                            type="button"
                            onClick={() => onOpenProduct(product)}
                            className="text-left hover:underline underline-offset-4 cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>
                        <div className="flex items-baseline gap-1.5 shrink-0 tabular-nums">
                          <span className="text-[15px] font-medium text-[#141413]">
                            ${product.price}
                          </span>
                          {product.compareAtPrice && (
                            <span className="text-[12px] text-[#8C8A84] line-through">
                              ${product.compareAtPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E5E4E0] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="text-[12px] font-medium text-[#575652] hover:text-[#141413] transition-colors min-h-[40px] py-2 whitespace-nowrap cursor-pointer"
                      >
                        Details & Sizing
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-[12px] font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isJustAdded
                            ? 'bg-[#141413] text-[#FAF9F7] border-[#141413]'
                            : 'bg-transparent text-[#141413] border-[#D4D2CC] hover:border-[#141413] hover:bg-[#141413] hover:text-[#FAF9F7]'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                            <span>Added ({defaultSize})</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                            <span>Quick Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
