import React, {useState} from 'react';
import {Check, Heart, Plus} from 'lucide-react';
import type {Product} from '../types/store';
import {AtelierCardVisual} from './AtelierCardVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenDetail: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickAdd,
  onOpenDetail,
}) => {
  const [imageError, setImageError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product.id);
  };

  return (
    <article
      className="group flex flex-col bg-white border border-[#E6E4E0] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(23,22,20,0.06)] cursor-pointer"
      onClick={() => onOpenDetail(product)}
    >
      {/* Image Container — uniform 4:3 aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F2F0]">
        {product.isAtelierCard || !product.image || imageError ? (
          <AtelierCardVisual />
        ) : (
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}

        {/* Wishlist affordance button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isWishlisted ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1E30] ${
            isWishlisted
              ? 'bg-[#5A1E30] text-white'
              : 'bg-white/90 text-[#171614] hover:bg-white'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        {/* Quiet single text availability tag (no pill cluster) */}
        {product.availability !== 'In Stock' && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/95 text-[#171614] text-[11px] font-medium tracking-wide">
            {product.availability}
          </span>
        )}
      </div>

      {/* Product Metadata — uniform field order */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[12px] text-[#625E58] mb-1 truncate">
              {product.category}
            </p>
            <h3 className="font-display text-[22px] leading-snug font-semibold text-[#171614] group-hover:text-[#5A1E30] transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="text-right shrink-0 tabular-nums">
            <p className="text-[15px] font-semibold text-[#171614]">
              ${product.price}
            </p>
            {product.compareAtPrice && (
              <p className="text-[12px] text-[#625E58] line-through">
                ${product.compareAtPrice}
              </p>
            )}
          </div>
        </div>

        <p className="text-[13px] text-[#625E58] leading-relaxed line-clamp-2">
          {product.tagline}
        </p>

        {/* Color swatches + Quick Add pinned cleanly to bottom */}
        <div className="mt-auto pt-3 border-t border-[#E6E4E0] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-label="Available shades">
            {product.colors.map((swatch) => (
              <span
                key={swatch.name}
                title={swatch.name}
                className="w-3.5 h-3.5 rounded-full border border-black/15"
                style={{backgroundColor: swatch.hex}}
              />
            ))}
            <span className="text-[12px] text-[#625E58] ml-1">
              {product.colors.length} {product.colors.length === 1 ? 'shade' : 'shades'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[12px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1E30] ${
              justAdded
                ? 'bg-[#5A1E30] text-white'
                : 'bg-[#F3F2F0] text-[#171614] hover:bg-[#171614] hover:text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{product.isAtelierCard ? 'Book' : 'Add to Bag'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
