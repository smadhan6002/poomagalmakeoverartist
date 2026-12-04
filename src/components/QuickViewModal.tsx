import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion} from 'motion/react';
import {Heart, Minus, Plus, X} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {formatINR} from '../hooks/usePageMeta';
import {ProductMedia} from './ProductMedia';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariantId(quickViewProduct.variants[0]?.id ?? '');
      setQuantity(1);
    }
  }, [quickViewProduct]);

  const activeVariant =
    quickViewProduct?.variants.find((v) => v.id === selectedVariantId) ??
    quickViewProduct?.variants[0];

  const activePrice = quickViewProduct
    ? quickViewProduct.price + (activeVariant?.priceDelta ?? 0)
    : 0;

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 bg-[#302522]/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <motion.div
            initial={{opacity: 0, scale: 0.98, y: 8}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.98, y: 8}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#FFFCF8] border border-[#E9D9CB] grid grid-cols-1 md:grid-cols-2 overflow-hidden max-h-[90vh]"
          >
            <div className="bg-[#F8F3ED] aspect-square md:aspect-auto md:h-full relative overflow-hidden">
              <ProductMedia
                image={quickViewProduct.image}
                name={quickViewProduct.name}
                imageFocus={quickViewProduct.imageFocus}
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs text-[#5C4D48]">
                    {quickViewProduct.category} · {quickViewProduct.craftStyle}
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label="Close quick view"
                    className="w-8 h-8 inline-flex items-center justify-center text-[#5C4D48] hover:text-[#302522]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl text-[#302522] mt-2">
                  {quickViewProduct.name}
                </h2>

                <div className="flex items-baseline gap-3 mt-3">
                  <span className="text-lg font-semibold tabular-nums text-[#302522]">
                    {formatINR(activePrice)}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm text-[#5C4D48] line-through tabular-nums">
                      {formatINR(quickViewProduct.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#5C4D48] leading-relaxed mt-4">
                  {quickViewProduct.description}
                </p>

                <div className="mt-6 space-y-2.5">
                  <p className="text-xs font-medium text-[#302522]">
                    Edition / Finish: <span className="text-[#5C4D48]">{activeVariant?.name}</span>
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {quickViewProduct.variants.map((variant) => {
                      const selected = variant.id === activeVariant?.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs border transition-colors ${
                            selected
                              ? 'border-[#302522] bg-[#F8F3ED] text-[#302522] font-medium'
                              : 'border-[#E9D9CB] text-[#5C4D48] hover:border-[#302522]/40'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-[#302522]/20"
                            style={{backgroundColor: variant.swatchHex}}
                          />
                          {variant.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E9D9CB] space-y-3">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-[#E9D9CB] bg-[#F8F3ED]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-10 h-11 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-10 h-11 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!quickViewProduct.inStock}
                    onClick={() => {
                      addToCart(quickViewProduct, activeVariant?.id, quantity, true);
                      setQuickViewProduct(null);
                    }}
                    className={`flex-1 h-11 text-xs font-medium tracking-wide transition-colors ${
                      quickViewProduct.inStock
                        ? 'bg-[#302522] text-[#FFFCF8] hover:bg-[#463632]'
                        : 'bg-[#E9D9CB] text-[#5C4D48] cursor-not-allowed'
                    }`}
                  >
                    {quickViewProduct.inStock ? 'Add to Bag' : 'Out of Stock (Demo)'}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      toggleWishlist(quickViewProduct.id, quickViewProduct.name)
                    }
                    aria-label="Toggle wishlist"
                    className={`w-11 h-11 inline-flex items-center justify-center border transition-colors ${
                      isWishlisted(quickViewProduct.id)
                        ? 'border-[#8B4E4E] bg-[#F8F3ED] text-[#8B4E4E]'
                        : 'border-[#E9D9CB] text-[#302522] hover:border-[#302522]/40'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isWishlisted(quickViewProduct.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <Link
                  to={`/shop/${quickViewProduct.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="block text-center text-xs text-[#5C4D48] hover:text-[#302522] underline underline-offset-4 pt-1"
                >
                  View Full Piece Details
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
