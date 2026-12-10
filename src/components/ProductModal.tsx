import { useEffect, useState } from 'react';
import { Check, Ruler, X } from 'lucide-react';
import {
  SIZE_GUIDE_ROWS,
  type ClothingSize,
  type Product,
  type ProductColor,
} from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: ClothingSize, color: ProductColor) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<ClothingSize>('38');
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] ?? product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setShowSizeGuide(false);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = selectedColor ?? product.colors[0];

  const handleAdd = () => {
    onAddToCart(product, selectedSize, activeColor);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF9F7] border border-[#E5E4E0] shadow-xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-[#FAF9F7]/90 border border-[#E5E4E0] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F7] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
        </button>

        {/* Left Gallery Image */}
        <div
          className="md:col-span-6 min-h-[280px] md:min-h-[500px] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: product.studioBgHex ?? '#F3F2EF' }}
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className={`w-full h-full ${
              product.isStudioBlend
                ? 'object-contain radial-jacket-mask'
                : `object-cover ${product.imageFocus ?? 'object-center'}`
            }`}
          />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="text-[12px] text-[#666561]">
                {product.category}
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{product.sku}</span>
                <span aria-hidden="true"> · </span>
                <span>In Stock</span>
              </p>
              <div className="mt-2 flex items-baseline justify-between gap-4 pr-8">
                <h2
                  id="pdp-modal-title"
                  className="font-serif text-3xl font-normal text-[#141413] leading-tight"
                >
                  {product.name}
                </h2>
                <div className="flex items-baseline gap-2 shrink-0 tabular-nums">
                  <span className="text-lg font-medium text-[#141413]">
                    ${product.price}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm text-[#8C8A84] line-through">
                      ${product.compareAtPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <p className="text-[14px] leading-[1.65] text-[#575652]">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="pt-2 border-t border-[#E5E4E0]">
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <span className="font-medium text-[#141413]">Color</span>
                <span className="text-[#575652]">{activeColor.name}</span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((color) => {
                  const isSelected = activeColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={isSelected}
                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#141413] ring-1 ring-[#141413] ring-offset-2 ring-offset-[#FAF9F7]'
                          : 'border-black/20 hover:border-[#141413]'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between text-[13px] mb-2.5">
                <span className="font-medium text-[#141413]">Size</span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[12px] text-[#575652] hover:text-[#141413] underline underline-offset-4 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                  <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={isSelected}
                      className={`min-h-[42px] text-[13px] font-medium tabular-nums border transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[#141413] text-[#FAF9F7] border-[#141413]'
                          : 'bg-white text-[#141413] border-[#D4D2CC] hover:border-[#141413]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-3 p-3.5 bg-white border border-[#E5E4E0]">
                  <table className="w-full text-left text-[12px] tabular-nums">
                    <thead>
                      <tr className="border-b border-[#E5E4E0] text-[#666561]">
                        <th className="py-1.5 font-medium">Size</th>
                        <th className="py-1.5 font-medium">Chest</th>
                        <th className="py-1.5 font-medium">Waist</th>
                        <th className="py-1.5 font-medium">Shoulder</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F3F2EF] text-[#141413]">
                      {SIZE_GUIDE_ROWS.map((row) => (
                        <tr key={row.size}>
                          <td className="py-1.5 font-medium">{row.size}</td>
                          <td className="py-1.5">{row.chest}</td>
                          <td className="py-1.5">{row.waist}</td>
                          <td className="py-1.5">{row.shoulder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#E5E4E0] space-y-1.5 text-[13px] text-[#575652]">
              <p>
                <span className="font-medium text-[#141413]">Material:</span> {product.fabric}
              </p>
              <p>
                <span className="font-medium text-[#141413]">Provenance:</span> {product.origin}
              </p>
              <p>
                <span className="font-medium text-[#141413]">Fit:</span> {product.fit}
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full min-h-[46px] px-6 py-3 bg-[#141413] text-[#FAF9F7] text-[14px] font-medium hover:bg-[#2B2B29] transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>
                  Add to Bag — <span className="tabular-nums">${product.price}</span>
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
