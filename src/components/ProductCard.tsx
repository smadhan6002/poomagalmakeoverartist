import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {Eye, Heart, ShoppingBag} from 'lucide-react';
import {ProductItem} from '../types';
import {useStore} from '../context/StoreContext';
import {formatINR} from '../hooks/usePageMeta';
import {ProductMedia} from './ProductMedia';

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({product}) => {
  const {addToCart, setQuickViewProduct, toggleWishlist, isWishlisted} = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ''
  );
  const wishlisted = isWishlisted(product.id);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const displayPrice = product.price + (activeVariant?.priceDelta ?? 0);

  return (
    <article className="group flex flex-col bg-[#FFFCF8] border border-[#E9D9CB] transition-all duration-300 hover:-translate-y-1 hover:border-[#C6A16B] hover:shadow-[0_24px_48px_-18px_rgba(48,37,34,0.14)]">
      <div className="relative aspect-square bg-[#F8F3ED] overflow-hidden">
        <Link to={`/shop/${product.slug}`} className="block w-full h-full relative">
          <ProductMedia
            image={product.image}
            name={`${product.name} — ${product.subtitle}`}
            imageFocus={product.imageFocus}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </Link>

        {/* Quiet Single Text Tag */}
        {(!product.inStock || product.discountLabel || product.tag) && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase border ${
              !product.inStock
                ? 'bg-[#302522] text-[#FFFCF8] border-[#302522]'
                : 'bg-[#FFFCF8]/95 text-[#302522] border-[#C6A16B]/50'
            }`}
          >
            {!product.inStock
              ? 'Out of Stock (Demo)'
              : product.discountLabel ?? product.tag}
          </span>
        )}

        {/* Top-Right Wishlist & Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className={`w-9 h-9 inline-flex items-center justify-center bg-[#FFFCF8]/95 border border-[#E9D9CB] transition-colors ${
              wishlisted ? 'text-[#8B4E4E]' : 'text-[#302522] hover:bg-[#FFFCF8]'
            }`}
          >
            <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 inline-flex items-center justify-center bg-[#FFFCF8]/95 border border-[#E9D9CB] text-[#302522] hover:bg-[#FFFCF8] transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Desktop Slide-Up Quick Add Bar */}
        {product.inStock && (
          <div className="hidden md:block absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
            <button
              type="button"
              onClick={() => addToCart(product, activeVariant?.id, 1, true)}
              className="w-full py-2.5 px-4 bg-[#302522]/95 backdrop-blur-xs text-[#FFFCF8] text-xs font-medium tracking-wide inline-flex items-center justify-center gap-2 hover:bg-[#302522]"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#C6A16B]" />
              + Add to Bag · {activeVariant?.name}
            </button>
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#5C4D48]">
            <span>{product.category}</span>
            <span className="truncate text-[#8B4E4E]">{product.craftStyle}</span>
          </div>

          <Link
            to={`/shop/${product.slug}`}
            className="block mt-1.5 font-serif text-xl font-medium leading-snug text-[#302522] hover:text-[#8B4E4E] transition-colors"
          >
            {product.name}
          </Link>

          <div className="flex items-center justify-between gap-3 mt-3 pt-3 border-t border-[#E9D9CB]/70">
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] font-semibold tabular-nums text-[#302522]">
                {formatINR(displayPrice)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#5C4D48] line-through tabular-nums">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Select edition">
              {product.variants.map((variant) => {
                const selected = variant.id === activeVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    title={variant.name}
                    aria-label={`Select ${variant.name}`}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      selected
                        ? 'scale-115 ring-1 ring-[#302522] ring-offset-1 border-[#302522]'
                        : 'border-[#302522]/25 hover:scale-105'
                    }`}
                    style={{backgroundColor: variant.swatchHex}}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="button"
          disabled={!product.inStock}
          onClick={() => addToCart(product, activeVariant?.id, 1, true)}
          className={`md:hidden w-full py-2.5 px-4 text-xs font-medium tracking-wide transition-colors whitespace-nowrap ${
            product.inStock
              ? 'bg-[#302522] text-[#FFFCF8]'
              : 'bg-[#E9D9CB] text-[#5C4D48] cursor-not-allowed'
          }`}
        >
          {product.inStock ? 'Add to Bag' : 'Out of Stock (Demo)'}
        </button>
      </div>
    </article>
  );
};
