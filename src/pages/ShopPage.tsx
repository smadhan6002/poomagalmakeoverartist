import React, {useEffect, useMemo, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Heart, SlidersHorizontal, X} from 'lucide-react';
import {
  ALL_CRAFT_STYLES,
  ALL_PRODUCT_CATEGORIES,
  ASSETS,
  PRODUCTS,
} from '../data/siteData';
import {ProductCategory, ProductCraftStyle} from '../types';
import {formatINR, usePageMeta} from '../hooks/usePageMeta';
import {useStore} from '../context/StoreContext';
import {ProductCard} from '../components/ProductCard';
import {ImageWithFallback} from '../components/ImageWithFallback';

const SHOP_VISUAL_QUICKLINKS: {
  label: string;
  cat: 'All' | ProductCategory;
  craft?: ProductCraftStyle;
  image: string;
}[] = [
  {label: 'All Collection', cat: 'All', image: ASSETS.jewelleryTrousseauSuite},
  {label: 'Jadau Necklaces', cat: 'Necklaces', craft: 'Jadau Kundan', image: ASSETS.jewelleryKundanNecklace},
  {label: 'Beads & Pendants', cat: 'Necklaces', image: ASSETS.jewelleryBeadsMala},
  {label: 'Victorian Polki', cat: 'Necklaces', craft: 'Victorian Polki', image: ASSETS.jewelleryVictorianPolki},
  {label: 'Chandbali', cat: 'Earrings', craft: 'Chandbali', image: ASSETS.jewelleryChandbali},
  {label: 'Temple Jhumkas', cat: 'Earrings', craft: 'Jhumkas', image: ASSETS.jewelleryTempleJhumkas},
  {label: 'Floral Studs', cat: 'Earrings', craft: 'Studs', image: ASSETS.jewelleryKundanStuds},
  {label: 'Temple Chokers', cat: 'Chokers', image: ASSETS.jewelleryBridalChoker},
  {label: 'Bangles & Cuffs', cat: 'Bangles', image: ASSETS.jewelleryBridalHandpiece},
  {label: 'Maangtikka', cat: 'Maangtikka', image: ASSETS.jewelleryPolkiMaangtikka},
  {label: 'Bridal Vanity Kits', cat: 'Bridal Kits', image: ASSETS.productBridalKit},
];

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

export const ShopPage: React.FC = () => {
  usePageMeta(
    'Shop Bridal Jewellery & Beauty Essentials | Poomagal Makeover Artist',
    'Browse Jadau Kundan necklaces, Polki chandbalis, temple chokers, bangles, and atelier beauty products in the Poomagal Makeover Artist storefront.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const {wishlistIds} = useStore();

  const paramCat = searchParams.get('category');
  const paramCraft = searchParams.get('craft');
  const paramQuery = searchParams.get('q') ?? '';
  const paramSort = searchParams.get('sort');

  const [category, setCategory] = useState<'All' | ProductCategory>(
    paramCat && ALL_PRODUCT_CATEGORIES.includes(paramCat as ProductCategory)
      ? (paramCat as ProductCategory)
      : 'All'
  );
  const [selectedCrafts, setSelectedCrafts] = useState<ProductCraftStyle[]>(
    paramCraft && ALL_CRAFT_STYLES.includes(paramCraft as ProductCraftStyle)
      ? [paramCraft as ProductCraftStyle]
      : []
  );
  const [inStockOnly, setInStockOnly] = useState(false);
  const [outOfStockOnly, setOutOfStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [searchQuery, setSearchQuery] = useState(paramQuery);
  const [sortBy, setSortBy] = useState<SortOption>(
    paramSort === 'newest' ? 'newest' : 'featured'
  );
  const [wishlistOnly, setWishlistOnly] = useState(
    searchParams.get('wishlist') === '1'
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const urlCat = searchParams.get('category');
    if (urlCat && ALL_PRODUCT_CATEGORIES.includes(urlCat as ProductCategory)) {
      setCategory(urlCat as ProductCategory);
    } else if (!urlCat) {
      setCategory('All');
    }

    const urlCraft = searchParams.get('craft');
    if (urlCraft && ALL_CRAFT_STYLES.includes(urlCraft as ProductCraftStyle)) {
      setSelectedCrafts([urlCraft as ProductCraftStyle]);
    } else if (!urlCraft) {
      setSelectedCrafts([]);
    }

    const urlQ = searchParams.get('q');
    setSearchQuery(urlQ ?? '');

    if (searchParams.get('sort') === 'newest') {
      setSortBy('newest');
    }

    setWishlistOnly(searchParams.get('wishlist') === '1');
  }, [searchParams]);

  const handleSelectCategory = (cat: 'All' | ProductCategory) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, {replace: true});
  };

  const toggleCraft = (craft: ProductCraftStyle) => {
    setSelectedCrafts((prev) =>
      prev.includes(craft) ? prev.filter((c) => c !== craft) : [...prev, craft]
    );
  };

  const inStockCount = useMemo(
    () => PRODUCTS.filter((p) => p.inStock).length,
    []
  );
  const outOfStockCount = useMemo(
    () => PRODUCTS.filter((p) => !p.inStock).length,
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (selectedCrafts.length > 0 && !selectedCrafts.includes(p.craftStyle))
        return false;
      if (inStockOnly && !outOfStockOnly && !p.inStock) return false;
      if (outOfStockOnly && !inStockOnly && p.inStock) return false;
      if (p.price > maxPrice) return false;
      if (wishlistOnly && !wishlistIds.includes(p.id)) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.craftStyle.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [
    category,
    selectedCrafts,
    inStockOnly,
    outOfStockOnly,
    maxPrice,
    wishlistOnly,
    wishlistIds,
    searchQuery,
    sortBy,
  ]);

  const resetFilters = () => {
    setCategory('All');
    setSelectedCrafts([]);
    setInStockOnly(false);
    setOutOfStockOnly(false);
    setMaxPrice(15000);
    setSearchQuery('');
    setSortBy('featured');
    setWishlistOnly(false);
    setSearchParams({}, {replace: true});
  };

  const SidebarContent = (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[#E9D9CB] pb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#302522]">
          Filter Collection
        </span>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs text-[#8B4E4E] hover:text-[#302522] underline underline-offset-4"
        >
          Reset
        </button>
      </div>

      {/* Availability */}
      <div className="space-y-3 border-b border-[#E9D9CB] pb-6">
        <p className="text-xs font-medium text-[#302522]">Availability</p>
        <label className="flex items-center justify-between text-xs text-[#5C4D48] cursor-pointer">
          <span className="flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[#302522] w-4 h-4"
            />
            In stock
          </span>
          <span className="tabular-nums">({inStockCount})</span>
        </label>
        <label className="flex items-center justify-between text-xs text-[#5C4D48] cursor-pointer">
          <span className="flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={outOfStockOnly}
              onChange={(e) => setOutOfStockOnly(e.target.checked)}
              className="accent-[#302522] w-4 h-4"
            />
            Out of stock
          </span>
          <span className="tabular-nums">({outOfStockCount})</span>
        </label>
      </div>

      {/* Price Slider */}
      <div className="space-y-3 border-b border-[#E9D9CB] pb-6">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[#302522]">Max Price</span>
          <span className="tabular-nums font-semibold text-[#302522]">
            Up to {formatINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={1200}
          max={15000}
          step={250}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Filter by maximum price"
          className="w-full accent-[#302522] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#5C4D48] tabular-nums">
          <span>₹1,200</span>
          <span>₹15,000</span>
        </div>
      </div>

      {/* Craft & Finish */}
      <div className="space-y-3 border-b border-[#E9D9CB] pb-6">
        <p className="text-xs font-medium text-[#302522]">Craft &amp; Finish</p>
        <div className="space-y-2">
          {ALL_CRAFT_STYLES.map((craft) => (
            <label
              key={craft}
              className="flex items-center gap-2.5 text-xs text-[#5C4D48] cursor-pointer hover:text-[#302522]"
            >
              <input
                type="checkbox"
                checked={selectedCrafts.includes(craft)}
                onChange={() => toggleCraft(craft)}
                className="accent-[#302522] w-4 h-4"
              />
              <span>{craft}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Saved Wishlist Filter */}
      <div>
        <button
          type="button"
          onClick={() => setWishlistOnly((w) => !w)}
          className={`w-full h-10 px-3.5 inline-flex items-center justify-center gap-2 text-xs font-medium border transition-colors ${
            wishlistOnly
              ? 'border-[#8B4E4E] bg-[#FFFCF8] text-[#8B4E4E]'
              : 'border-[#E9D9CB] bg-[#FFFCF8] text-[#5C4D48] hover:text-[#302522]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={wishlistOnly ? 'currentColor' : 'none'} />
          Saved Wishlist ({wishlistIds.length})
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F8F3ED] min-h-screen py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Presentation Promo Notice */}
        <div className="bg-[#302522] text-[#F8F3ED] px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <p className="text-[#C6A16B] font-medium">
            Bridal Jewellery &amp; Beauty Storefront · Illustrative Retail Presentation Samples
          </p>
          <p>
            Apply demo codes <span className="text-[#FFFCF8] font-semibold">POOMAGAL10</span> or{' '}
            <span className="text-[#FFFCF8] font-semibold">BRIDAL15</span> in your bag
          </p>
        </div>

        {/* Editorial Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 py-2">
          <p className="text-xs tracking-widest uppercase text-[#8B4E4E]">
            {wishlistOnly
              ? 'Saved Bridal Wishlist'
              : category === 'All'
                ? 'Complete Collection'
                : category}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#302522]">
            {wishlistOnly
              ? 'Your Saved Pieces'
              : category === 'All'
                ? 'Bridal Jewellery & Beauty Edit'
                : category}
          </h1>
          <p className="text-sm text-[#5C4D48] leading-relaxed">
            Each handcrafted piece and cosmetic sample is curated for Indian bridal ensembles, celebrations, and studio styling—presented with interactive filters, quick view, and bag calculations.
          </p>
        </div>

        {/* Visual Subcategory Thumbnail Strip (Dulhan Jewels Inspired) */}
        <div className="flex items-center lg:justify-center gap-4 overflow-x-auto pb-2 no-scrollbar">
          {SHOP_VISUAL_QUICKLINKS.map((item) => {
            const isActive =
              !wishlistOnly &&
              category === item.cat &&
              (!item.craft ? selectedCrafts.length === 0 : selectedCrafts.includes(item.craft));
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setWishlistOnly(false);
                  setCategory(item.cat);
                  setSelectedCrafts(item.craft ? [item.craft] : []);
                  const next = new URLSearchParams();
                  if (item.cat !== 'All') next.set('category', item.cat);
                  if (item.craft) next.set('craft', item.craft);
                  setSearchParams(next, {replace: true});
                }}
                className="group flex flex-col items-center gap-2 shrink-0"
              >
                <div
                  className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full p-0.5 border-2 transition-all overflow-hidden bg-[#FFFCF8] ${
                    isActive
                      ? 'border-[#302522] scale-105'
                      : 'border-[#E9D9CB] group-hover:border-[#C6A16B]'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
                <span
                  className={`text-[11px] whitespace-nowrap ${
                    isActive ? 'font-semibold text-[#302522]' : 'text-[#5C4D48]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-[#E9D9CB] no-scrollbar">
          <button
            type="button"
            onClick={() => handleSelectCategory('All')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              category === 'All'
                ? 'bg-[#302522] text-[#FFFCF8]'
                : 'bg-[#FFFCF8] border border-[#E9D9CB] text-[#5C4D48] hover:text-[#302522]'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {ALL_PRODUCT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#302522] text-[#FFFCF8]'
                    : 'bg-[#FFFCF8] border border-[#E9D9CB] text-[#5C4D48] hover:text-[#302522]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Main Sidebar + Grid Layout (Matching Reference 00:11) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-[#FFFCF8] border border-[#E9D9CB] p-6 sticky top-24">
            {SidebarContent}
          </aside>

          {/* Product Column */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FFFCF8] border border-[#E9D9CB] px-4 py-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen((v) => !v)}
                  className="lg:hidden inline-flex items-center gap-2 px-3 py-2 border border-[#E9D9CB] text-xs font-medium text-[#302522]"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filters
                </button>
                <span className="text-xs text-[#5C4D48] tabular-nums">
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'product' : 'products'}
                </span>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center gap-1 text-xs text-[#8B4E4E] bg-[#F8F3ED] px-2.5 py-1 border border-[#E9D9CB]"
                  >
                    “{searchQuery}” <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-9 px-3 bg-[#F8F3ED] border border-[#E9D9CB] text-xs text-[#302522] focus:border-[#302522] focus:outline-none"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="newest">Sort by: New Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Alphabetically: A–Z</option>
              </select>
            </div>

            {mobileFiltersOpen && (
              <div className="lg:hidden bg-[#FFFCF8] border border-[#E9D9CB] p-5">
                {SidebarContent}
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-12 text-center space-y-4">
                <p className="font-serif text-2xl text-[#302522]">
                  No pieces match your current filter selection
                </p>
                <p className="text-sm text-[#5C4D48]">
                  Try widening your price range or resetting the craft filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
