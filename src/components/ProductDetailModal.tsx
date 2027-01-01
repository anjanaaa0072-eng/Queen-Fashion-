import React, {useEffect, useState} from 'react';
import {Check, Heart, Ruler, ShoppingBag, X} from 'lucide-react';
import {SIZE_GUIDE_ROWS} from '../data/products';
import type {Product, SizeOption} from '../types/store';
import {AtelierCardVisual} from './AtelierCardVisual';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, size: SizeOption, color: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}) => {
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(
        product.sizes.includes('M') ? 'M' : product.sizes[0] ?? 'One Size'
      );
      setSelectedColor(product.colors[0]?.name ?? '');
      setShowSizeGuide(false);
      setImageError(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="relative w-full max-w-[1040px] max-h-[90vh] overflow-y-auto bg-[#FAFAFA] border border-[#E6E4E0] shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-white/95 border border-[#E6E4E0] text-[#171614] hover:bg-[#171614] hover:text-white transition-colors rounded-sm cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Left: Product Image */}
        <div className="lg:col-span-6 bg-[#F3F2F0] min-h-[320px] lg:min-h-[560px]">
          {product.isAtelierCard || !product.image || imageError ? (
            <AtelierCardVisual />
          ) : (
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-top"
            />
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-2 text-[12px] text-[#625E58] mb-2">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>
            <h2
              id="pdp-title"
              className="font-display text-3xl sm:text-[34px] leading-tight font-semibold text-[#171614] text-balance"
            >
              {product.name}
            </h2>
            <div className="mt-2 flex items-baseline gap-3 tabular-nums">
              <span className="text-xl font-semibold text-[#171614]">
                ${product.price}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[#625E58] line-through">
                  ${product.compareAtPrice}
                </span>
              )}
              <span className="text-xs text-[#625E58]">
                Complimentary shipping over $250
              </span>
            </div>
          </div>

          <p className="text-[14px] text-[#625E58] leading-relaxed">
            {product.description}
          </p>

          {/* Shade Selector */}
          <div className="pt-4 border-t border-[#E6E4E0]">
            <div className="flex items-center justify-between text-[13px] mb-2.5">
              <span className="font-medium text-[#171614]">Shade</span>
              <span className="text-[#625E58]">{selectedColor}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.colors.map((swatch) => {
                const active = selectedColor === swatch.name;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => setSelectedColor(swatch.name)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 text-[12px] border rounded-sm transition-colors cursor-pointer ${
                      active
                        ? 'border-[#171614] bg-white text-[#171614] font-medium'
                        : 'border-[#E6E4E0] bg-transparent text-[#625E58] hover:border-[#171614]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15"
                      style={{backgroundColor: swatch.hex}}
                    />
                    <span>{swatch.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between text-[13px] mb-2.5">
              <span className="font-medium text-[#171614]">Size</span>
              {product.sizes[0] !== 'One Size' && (
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[12px] text-[#5A1E30] hover:underline cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showSizeGuide ? 'Hide size guide' : 'Size guide'}</span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] px-3.5 py-2 text-[13px] font-medium border rounded-sm transition-colors cursor-pointer ${
                      active
                        ? 'border-[#5A1E30] bg-[#5A1E30] text-white'
                        : 'border-[#E6E4E0] bg-white text-[#171614] hover:border-[#171614]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {showSizeGuide && (
              <div className="mt-3 p-3 bg-white border border-[#E6E4E0] overflow-x-auto">
                <p className="text-[11px] font-medium text-[#625E58] mb-2">
                  Body measurements in centimeters
                </p>
                <table className="w-full text-[12px] tabular-nums text-left">
                  <thead>
                    <tr className="border-b border-[#E6E4E0] text-[#625E58]">
                      <th className="py-1.5 pr-3 font-medium">Size</th>
                      <th className="py-1.5 pr-3 font-medium">Bust</th>
                      <th className="py-1.5 pr-3 font-medium">Waist</th>
                      <th className="py-1.5 pr-3 font-medium">Hip</th>
                      <th className="py-1.5 font-medium">US</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.size} className="border-b border-[#E6E4E0]/60 last:border-b-0">
                        <td className="py-1.5 pr-3 font-medium text-[#171614]">{row.size}</td>
                        <td className="py-1.5 pr-3 text-[#625E58]">{row.bust}</td>
                        <td className="py-1.5 pr-3 text-[#625E58]">{row.waist}</td>
                        <td className="py-1.5 pr-3 text-[#625E58]">{row.hip}</td>
                        <td className="py-1.5 text-[#625E58]">{row.us}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedSize, selectedColor);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#5A1E30] text-white text-[14px] font-medium hover:bg-[#461625] transition-colors rounded-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>
                {product.isAtelierCard ? 'Reserve Consultation' : 'Add to Bag'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`px-4 py-3 border rounded-sm transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-[#5A1E30] bg-[#5A1E30]/10 text-[#5A1E30]'
                  : 'border-[#E6E4E0] bg-white text-[#171614] hover:border-[#171614]'
              }`}
            >
              <Heart
                className="w-4 h-4"
                fill={isWishlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Craftsmanship & Care Details */}
          <div className="pt-4 border-t border-[#E6E4E0] space-y-2.5 text-[13px]">
            <div>
              <span className="font-medium text-[#171614]">Fabric: </span>
              <span className="text-[#625E58]">{product.fabric}</span>
            </div>
            <div>
              <span className="font-medium text-[#171614]">Fit: </span>
              <span className="text-[#625E58]">{product.fitNote}</span>
            </div>
            <div>
              <span className="font-medium text-[#171614]">Care: </span>
              <span className="text-[#625E58]">{product.care}</span>
            </div>
            <ul className="pt-2 space-y-1.5">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2 text-[#625E58]">
                  <Check
                    className="w-3.5 h-3.5 mt-1 text-[#5A1E30] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
