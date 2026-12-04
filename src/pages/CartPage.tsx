import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft, Minus, Plus, Tag, Trash2, X} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {formatINR, usePageMeta} from '../hooks/usePageMeta';
import {ProductMedia} from '../components/ProductMedia';

export const CartPage: React.FC = () => {
  usePageMeta(
    'Shopping Bag | Poomagal Makeover Artist',
    'Review items, apply sample coupon codes, and proceed to the checkout presentation prototype.'
  );

  const {
    cart,
    subtotal,
    discountAmount,
    total,
    couponCode,
    couponLabel,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  return (
    <div className="bg-[#F8F3ED] min-h-screen py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E9D9CB] pb-6">
          <div>
            <p className="text-xs text-[#8B4E4E]">Storefront Bag · Presentation Demo</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#302522] mt-1">
              Shopping Bag
            </h1>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#302522] hover:text-[#8B4E4E]"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-12 text-center space-y-4">
            <h2 className="font-serif text-3xl text-[#302522]">
              Your shopping bag is empty
            </h2>
            <p className="text-sm text-[#5C4D48] max-w-md mx-auto">
              Add sample bridal jewellery or beauty products from our Atelier Shop to experience the interactive cart and checkout prototype.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center px-7 py-3 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632]"
            >
              Explore the Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 bg-[#FFFCF8] border border-[#E9D9CB] divide-y divide-[#E9D9CB]">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={`/shop/${item.slug}`}
                    className="w-full sm:w-28 aspect-[4/3] sm:aspect-[3/4] bg-[#F8F3ED] border border-[#E9D9CB] shrink-0 overflow-hidden"
                  >
                    <ProductMedia
                      image={item.image}
                      name={item.name}
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/shop/${item.slug}`}
                          className="font-serif text-2xl text-[#302522] hover:text-[#8B4E4E]"
                        >
                          {item.name}
                        </Link>
                        <div className="flex items-center gap-2 mt-1 text-xs text-[#5C4D48]">
                          <span
                            className="w-3 h-3 rounded-full border border-[#302522]/20"
                            style={{backgroundColor: item.swatchHex}}
                          />
                          <span>{item.variantName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{formatINR(item.price)} each</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-[#5C4D48] hover:text-[#302522]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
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
                          className="w-9 h-9 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-xs font-medium tabular-nums">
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
                          className="w-9 h-9 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-base font-semibold tabular-nums text-[#302522]">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 bg-[#FFFCF8] border border-[#E9D9CB] p-6 space-y-6 lg:sticky lg:top-24">
              <h2 className="font-serif text-2xl text-[#302522] border-b border-[#E9D9CB] pb-4">
                Order Summary
              </h2>

              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label
                  htmlFor="coupon-input"
                  className="block text-xs font-medium text-[#302522]"
                >
                  Promo Code (Demo: POOMAGAL10 or BRIDAL15)
                </label>
                <div className="flex gap-2">
                  <input
                    id="coupon-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter demo code"
                    className="flex-1 h-10 px-3 bg-[#F8F3ED] border border-[#E9D9CB] text-xs text-[#302522] uppercase focus:border-[#302522] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 h-10 border border-[#302522] text-xs font-medium text-[#302522] hover:bg-[#302522] hover:text-[#FFFCF8] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    className={`text-xs ${
                      couponFeedback.ok ? 'text-[#302522]' : 'text-[#8B4E4E]'
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
              </form>

              {couponCode && (
                <div className="flex items-center justify-between bg-[#F8F3ED] border border-[#C6A16B]/40 px-3 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#302522] font-medium">
                    <Tag className="w-3.5 h-3.5 text-[#C6A16B]" />
                    {couponCode} ({couponLabel})
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    aria-label="Remove coupon"
                    className="text-[#5C4D48] hover:text-[#302522]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <div className="space-y-3 pt-2 border-t border-[#E9D9CB] text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5C4D48]">Subtotal</span>
                  <span className="tabular-nums text-[#302522]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#8B4E4E]">
                    <span>Promo Savings</span>
                    <span className="tabular-nums">−{formatINR(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#5C4D48]">Delivery (Demo)</span>
                  <span className="text-[#302522]">Complimentary</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#E9D9CB] text-base font-semibold">
                  <span className="text-[#302522]">Estimated Total</span>
                  <span className="tabular-nums text-[#302522]">
                    {formatINR(total)}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full inline-flex items-center justify-center py-3.5 px-6 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors"
              >
                Proceed to Checkout Preview
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
