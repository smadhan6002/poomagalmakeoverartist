import React, {useEffect, useState} from 'react';
import {Link, useNavigate, useParams} from 'react-router-dom';
import {ArrowLeft, Heart, Minus, Plus, Star, ZoomIn} from 'lucide-react';
import {PRODUCTS} from '../data/siteData';
import {formatINR, usePageMeta} from '../hooks/usePageMeta';
import {useStore} from '../context/StoreContext';
import {ProductMedia} from '../components/ProductMedia';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {ProductCard} from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const {slug} = useParams<{slug: string}>();
  const navigate = useNavigate();
  const {addToCart, toggleWishlist, isWishlisted} = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  usePageMeta(
    `${product.name} — Atelier Shop | Poomagal Makeover Artist`,
    `${product.description} Illustrative sample product showcase at Poomagal Makeover Artist.`
  );

  const [activeView, setActiveView] = useState<'primary' | 'secondary'>('primary');
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({x: 50, y: 50});

  useEffect(() => {
    setActiveView('primary');
    setSelectedVariantId(product.variants[0]?.id ?? '');
    setQuantity(1);
    setIsZoomed(false);
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const finalPrice = product.price + (activeVariant?.priceDelta ?? 0);
  const wishlisted = isWishlisted(product.id);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.craftStyle === product.craftStyle)
  ).slice(0, 3);
  const fallbackRelated =
    relatedProducts.length >= 3
      ? relatedProducts
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({x, y});
  };

  const handleBuyNow = () => {
    addToCart(product, activeVariant?.id, quantity, false);
    navigate('/checkout');
  };

  return (
    <div className="bg-[#F8F3ED] min-h-screen py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C4D48] hover:text-[#302522] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Storefront
          </Link>
        </div>

        {/* Sticky Gallery Left + Sticky Purchase Module Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            <div
              onClick={() => setIsZoomed((z) => !z)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setIsZoomed(false)}
              className={`relative aspect-square bg-[#FFFCF8] border border-[#E9D9CB] overflow-hidden ${
                isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <div
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transform: isZoomed ? 'scale(1.75)' : 'scale(1)',
                }}
                className="w-full h-full transition-transform duration-200"
              >
                {activeView === 'primary' ? (
                  <ProductMedia
                    image={product.image}
                    name={product.name}
                    imageFocus={product.imageFocus}
                  />
                ) : (
                  <ImageWithFallback
                    src={product.secondaryImage}
                    alt={`${product.name} styled portrait view`}
                    className="w-full h-full object-cover object-top"
                  />
                )}
              </div>
              <span className="absolute bottom-3 right-3 bg-[#FFFCF8]/92 border border-[#E9D9CB] px-3 py-1.5 text-[11px] font-medium text-[#302522] inline-flex items-center gap-1.5 pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5" />
                {isZoomed ? 'Click to Reset' : 'Click to Zoom'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveView('primary');
                  setIsZoomed(false);
                }}
                className={`aspect-square border overflow-hidden bg-[#FFFCF8] ${
                  activeView === 'primary'
                    ? 'border-[#302522]'
                    : 'border-[#E9D9CB] opacity-75 hover:opacity-100'
                }`}
              >
                <ProductMedia
                  image={product.image}
                  name={`${product.name} studio view`}
                />
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveView('secondary');
                  setIsZoomed(false);
                }}
                className={`aspect-square border overflow-hidden bg-[#FFFCF8] ${
                  activeView === 'secondary'
                    ? 'border-[#302522]'
                    : 'border-[#E9D9CB] opacity-75 hover:opacity-100'
                }`}
              >
                <ImageWithFallback
                  src={product.secondaryImage}
                  alt={`${product.name} editorial styling`}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            </div>
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-6 bg-[#FFFCF8] border border-[#E9D9CB] p-6 sm:p-10 space-y-6">
            <div className="space-y-2 border-b border-[#E9D9CB] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8B4E4E]">
                <span>
                  {product.category} · {product.craftStyle}
                </span>
                {product.sku && (
                  <span className="text-[#5C4D48] tabular-nums">
                    SKU: {product.sku}
                  </span>
                )}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
                {product.name}
              </h1>
              {product.rating && (
                <div className="flex items-center gap-2 text-xs text-[#5C4D48] pt-0.5">
                  <span className="inline-flex items-center gap-1 font-medium text-[#302522] tabular-nums">
                    <Star className="w-3.5 h-3.5 text-[#C6A16B]" fill="#C6A16B" />
                    {product.rating.toFixed(1)}
                  </span>
                  {product.reviewCount && (
                    <span className="tabular-nums">
                      ({product.reviewCount} sample client reviews)
                    </span>
                  )}
                </div>
              )}
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-2xl font-semibold tabular-nums text-[#302522]">
                  {formatINR(finalPrice)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#5C4D48] line-through tabular-nums">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                {product.discountLabel && (
                  <span className="text-xs font-medium text-[#8B4E4E]">
                    ({product.discountLabel})
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#5C4D48] leading-relaxed">
              {product.description}
            </p>

            {product.specs && product.specs.length > 0 && (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#F8F3ED]/70 border border-[#E9D9CB] text-xs">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="space-y-0.5">
                    <dt className="text-[#5C4D48]">{spec.label}</dt>
                    <dd className="font-medium text-[#302522]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Variants */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#302522]">
                  Selected Finish / Size
                </span>
                <span className="text-[#5C4D48]">{activeVariant?.name}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const selected = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`inline-flex items-center gap-2.5 px-4 py-2 text-xs border transition-colors ${
                        selected
                          ? 'border-[#302522] bg-[#F8F3ED] text-[#302522] font-medium'
                          : 'border-[#E9D9CB] text-[#5C4D48] hover:border-[#302522]/40'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#302522]/25"
                        style={{backgroundColor: variant.swatchHex}}
                      />
                      {variant.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#E9D9CB] bg-[#F8F3ED]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-12 inline-flex items-center justify-center text-[#302522] hover:bg-[#E9D9CB]/60"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => addToCart(product, activeVariant?.id, quantity, true)}
                  className={`flex-1 h-12 text-xs font-medium tracking-wide transition-colors ${
                    product.inStock
                      ? 'bg-[#302522] text-[#FFFCF8] hover:bg-[#463632]'
                      : 'bg-[#E9D9CB] text-[#5C4D48] cursor-not-allowed'
                  }`}
                >
                  {product.inStock ? 'Add to Bag' : 'Out of Stock (Demo)'}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label="Toggle wishlist"
                  className={`w-12 h-12 inline-flex items-center justify-center border transition-colors ${
                    wishlisted
                      ? 'border-[#8B4E4E] bg-[#F8F3ED] text-[#8B4E4E]'
                      : 'border-[#E9D9CB] text-[#302522] hover:border-[#302522]'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              {product.inStock && (
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full h-12 border border-[#302522] text-[#302522] text-xs font-medium tracking-wide hover:bg-[#F8F3ED] transition-colors"
                >
                  Buy Now (Checkout Preview)
                </button>
              )}
            </div>

            {/* Styling / Ritual Note */}
            <div className="p-4 bg-[#F8F3ED] border border-[#E9D9CB] space-y-1">
              <p className="text-xs font-medium text-[#302522]">
                Atelier Styling &amp; Care Note
              </p>
              <p className="text-xs text-[#5C4D48] leading-relaxed">
                {product.ritualNote}
              </p>
            </div>

            <p className="text-[11px] text-[#5C4D48]">
              Illustrative product listing created for client presentation only.
            </p>
          </div>
        </div>

        {/* Related Products */}
        <div className="space-y-8 pt-4 border-t border-[#E9D9CB]">
          <h2 className="font-serif text-3xl text-[#302522]">
            Complete Your Bridal Trousseau
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fallbackRelated.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
