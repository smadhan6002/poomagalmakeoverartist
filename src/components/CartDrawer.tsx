import React from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion} from 'motion/react';
import {Gift, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {PRODUCTS} from '../data/siteData';
import {formatINR} from '../hooks/usePageMeta';
import {ProductMedia} from './ProductMedia';

const GIFT_THRESHOLD = 3500;

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    subtotal,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    addToCart,
  } = useStore();

  const remainingForGift = Math.max(0, GIFT_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / GIFT_THRESHOLD) * 100));

  const quickSuggest = PRODUCTS.filter(
    (p) => p.inStock && !cart.some((c) => c.productId === p.id)
  ).slice(0, 2);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 bg-[#302522]/50 backdrop-blur-xs"
          onClick={() => setCartOpen(false)}
        >
          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Bag"
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#FFFCF8] border-l border-[#E9D9CB] flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#E9D9CB] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl text-[#302522]">
                  Your Shopping Bag
                </h2>
                <p className="text-xs text-[#5C4D48] tabular-nums">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} · Illustrative Storefront
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="w-10 h-10 inline-flex items-center justify-center text-[#302522] hover:bg-[#F8F3ED] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3.5 bg-[#F8F3ED] border-b border-[#E9D9CB] space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#302522]">
                <Gift className="w-3.5 h-3.5 text-[#C6A16B] shrink-0" />
                {remainingForGift === 0 ? (
                  <span>Complimentary Bridal Keepsake Wrapping unlocked</span>
                ) : (
                  <span className="tabular-nums">
                    Add {formatINR(remainingForGift)} more for complimentary keepsake wrapping
                  </span>
                )}
              </div>
              <div className="h-1 w-full bg-[#E9D9CB] overflow-hidden">
                <div
                  className="h-full bg-[#C6A16B] transition-all duration-300"
                  style={{width: `${progressPct}%`}}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-full border border-[#E9D9CB] bg-[#F8F3ED] flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-[#C6A16B]" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1 max-w-xs">
                    <p className="font-serif text-2xl text-[#302522]">
                      Your bag is currently empty
                    </p>
                    <p className="text-sm text-[#5C4D48]">
                      Explore our illustrative bridal jewellery pieces and atelier beauty essentials.
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors"
                  >
                    Explore the Shop
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E9D9CB]">
                  {cart.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="py-5 first:pt-0 flex gap-4"
                    >
                      <Link
                        to={`/shop/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="w-20 h-24 bg-[#F8F3ED] shrink-0 overflow-hidden border border-[#E9D9CB]"
                      >
                        <ProductMedia
                          image={item.image}
                          name={item.name}
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              to={`/shop/${item.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-serif text-lg leading-snug text-[#302522] hover:text-[#8B4E4E] block truncate"
                            >
                              {item.name}
                            </Link>
                            <div className="flex items-center gap-2 mt-1 text-xs text-[#5C4D48]">
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-[#302522]/20 shrink-0"
                                style={{backgroundColor: item.swatchHex}}
                              />
                              <span className="truncate">{item.variantName}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.variantId)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#5C4D48] hover:text-[#302522] transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[#E9D9CB] bg-[#F8F3ED]">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium tabular-nums text-[#302522]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-8 h-8 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-medium tabular-nums text-[#302522]">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {quickSuggest.length > 0 && (
                <div className="pt-4 border-t border-[#E9D9CB] space-y-3">
                  <p className="text-xs font-medium text-[#8B4E4E]">
                    Pair With Your Trousseau
                  </p>
                  <div className="space-y-2.5">
                    {quickSuggest.map((prod) => (
                      <div
                        key={prod.id}
                        className="flex items-center justify-between gap-3 p-2.5 bg-[#F8F3ED] border border-[#E9D9CB]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 shrink-0 overflow-hidden bg-[#FFFCF8] border border-[#E9D9CB]">
                            <ProductMedia
                              image={prod.image}
                              name={prod.name}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-serif text-sm text-[#302522] truncate">
                              {prod.name}
                            </p>
                            <p className="text-xs tabular-nums text-[#5C4D48]">
                              {formatINR(prod.price)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart(prod, prod.variants[0]?.id, 1, false)
                          }
                          className="px-3 py-1.5 border border-[#302522] text-[11px] font-medium text-[#302522] hover:bg-[#302522] hover:text-[#FFFCF8] transition-colors shrink-0"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-[#E9D9CB] bg-[#F8F3ED] space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5C4D48]">Subtotal (Demo Pricing)</span>
                  <span className="text-base font-semibold tabular-nums text-[#302522]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-[#5C4D48]">
                  Apply demo codes POOMAGAL10 or BRIDAL15 inside the full bag view.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex items-center justify-center py-3 px-4 border border-[#302522] text-[#302522] text-xs font-medium tracking-wide hover:bg-[#E9D9CB]/50 transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setCartOpen(false)}
                    className="inline-flex items-center justify-center py-3 px-4 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors"
                  >
                    Checkout Preview
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
