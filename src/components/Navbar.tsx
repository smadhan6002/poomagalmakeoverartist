import React, {useMemo, useState} from 'react';
import {Link, NavLink, useLocation, useNavigate} from 'react-router-dom';
import {ChevronDown, Heart, Menu, Search, ShoppingBag, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useStore} from '../context/StoreContext';
import {ASSETS, BUSINESS_INFO, CATEGORY_RIBBON, PRODUCTS, SERVICES} from '../data/siteData';
import {formatINR} from '../hooks/usePageMeta';
import {ImageWithFallback} from './ImageWithFallback';
import {ProductMedia} from './ProductMedia';

const NAV_LINKS = [
  {label: 'Services', to: '/services', hasMenu: 'services' as const},
  {label: 'Shop', to: '/shop', hasMenu: 'shop' as const},
  {label: 'Gallery', to: '/gallery', hasMenu: null},
  {label: 'About', to: '/about', hasMenu: null},
  {label: 'Contact', to: '/contact', hasMenu: null},
];

export const Navbar: React.FC = () => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'services' | 'shop' | null>(
    null
  );
  const [inlineSearch, setInlineSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const {cartCount, wishlistIds, setCartOpen, setSearchOpen} = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setSearchFocused(false);
  }, [location.pathname, location.search]);

  const inlineResults = useMemo(() => {
    const q = inlineSearch.trim().toLowerCase();
    if (!q) return {products: [], services: []};
    return {
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.craftStyle.toLowerCase().includes(q)
      ).slice(0, 4),
      services: SERVICES.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [inlineSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineSearch.trim()) return;
    setSearchFocused(false);
    navigate(`/shop?q=${encodeURIComponent(inlineSearch.trim())}`);
  };

  return (
    <>
      {showAnnouncement && (
        <div className="bg-[#302522] text-[#F8F3ED] text-xs py-2 px-4 border-b border-[#C6A16B]/25">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <span className="hidden sm:inline text-[#C6A16B] whitespace-nowrap shrink-0">
              Vadakovai, Coimbatore
            </span>
            <p className="text-center flex-1 truncate tracking-wide">
              Bridal Jewellery, Makeup Artistry &amp; Beauty Edit · Complimentary Keepsake Wrap Over ₹3,500 (Demo)
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="p-1 text-[#E9D9CB] hover:text-[#FFFCF8] transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className="sticky top-0 z-40 h-16 bg-[#FFFCF8]/95 backdrop-blur-md border-b border-[#E9D9CB]"
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-2xl sm:text-[28px] font-semibold tracking-tight text-[#302522] whitespace-nowrap shrink-0"
          >
            {BUSINESS_INFO.shortName}
          </Link>

          {/* Zone 2: 5 concise single-line links with luxury Mega-Menu */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5C4D48] h-full"
          >
            {NAV_LINKS.map((item) => (
              <div
                key={item.to}
                onMouseEnter={() => setActiveDropdown(item.hasMenu)}
                className="h-full flex items-center"
              >
                <NavLink
                  to={item.to}
                  className={({isActive}) =>
                    `relative py-1 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#302522] ${
                      isActive
                        ? 'text-[#302522] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-px after:bg-[#C6A16B]'
                        : ''
                    }`
                  }
                >
                  {item.label}
                  {item.hasMenu && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        activeDropdown === item.hasMenu ? 'rotate-180 text-[#C6A16B]' : ''
                      }`}
                    />
                  )}
                </NavLink>
              </div>
            ))}
          </nav>

          {/* Zone 3: Search, Wishlist, Shopping Bag & Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search services and products"
              className="w-10 h-10 inline-flex items-center justify-center text-[#302522] hover:bg-[#F8F3ED] transition-colors shrink-0"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/shop?wishlist=1"
              aria-label={`View wishlist (${wishlistIds.length} saved)`}
              className="relative w-10 h-10 inline-flex items-center justify-center text-[#302522] hover:bg-[#F8F3ED] transition-colors shrink-0"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#8B4E4E] text-[#FFFCF8] text-[10px] font-semibold tabular-nums flex items-center justify-center">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative w-10 h-10 inline-flex items-center justify-center text-[#302522] hover:bg-[#F8F3ED] transition-colors shrink-0"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#302522] text-[#FFFCF8] text-[10px] font-semibold tabular-nums flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide bg-[#302522] text-[#FFFCF8] hover:bg-[#463632] transition-colors whitespace-nowrap shrink-0"
            >
              Book Trial
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile menu"
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center text-[#302522] hover:bg-[#F8F3ED] transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Desktop Editorial Mega-Menu Dropdown */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              initial={{opacity: 0, y: -6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className="hidden lg:block absolute left-0 right-0 top-16 bg-[#FFFCF8] border-b border-[#E9D9CB] shadow-[0_24px_48px_-16px_rgba(48,37,34,0.14)]"
            >
              {activeDropdown === 'services' ? (
                <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
                  <div className="col-span-3 space-y-3">
                    <p className="text-xs font-medium text-[#8B4E4E]">
                      Bridal &amp; Wedding Artistry
                    </p>
                    <ul className="space-y-2 text-sm text-[#302522]">
                      <li>
                        <Link to="/services/bridal-makeup" className="hover:text-[#8B4E4E]">
                          Muhurtham Bridal Makeup
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/engagement-makeup" className="hover:text-[#8B4E4E]">
                          Engagement Makeup
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/reception-makeup" className="hover:text-[#8B4E4E]">
                          Evening Reception Glam
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/pre-wedding-makeup" className="hover:text-[#8B4E4E]">
                          Pre-Wedding Portraits
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-span-3 space-y-3">
                    <p className="text-xs font-medium text-[#8B4E4E]">
                      Techniques &amp; Occasions
                    </p>
                    <ul className="space-y-2 text-sm text-[#302522]">
                      <li>
                        <Link to="/services/hd-makeup" className="hover:text-[#8B4E4E]">
                          4K HD Skin Artistry
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/airbrush-makeup" className="hover:text-[#8B4E4E]">
                          Airbrush Precision Mist
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/party-makeup" className="hover:text-[#8B4E4E]">
                          Party &amp; Cocktail Styling
                        </Link>
                      </li>
                      <li>
                        <Link to="/services/wedding-guest-makeup" className="hover:text-[#8B4E4E]">
                          Bridesmaid &amp; Guest Looks
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-span-6 bg-[#F8F3ED] border border-[#E9D9CB] p-4 grid grid-cols-12 gap-5 items-center">
                    <div className="col-span-5 aspect-[4/3] overflow-hidden bg-[#E9D9CB]">
                      <ImageWithFallback
                        src={ASSETS.bridalDraping}
                        alt="South Indian bridal artistry"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="col-span-7 space-y-2.5">
                      <p className="text-xs text-[#8B4E4E]">Coimbatore Studio</p>
                      <p className="font-serif text-2xl text-[#302522]">
                        Reserve Your Bridal Date
                      </p>
                      <p className="text-xs text-[#5C4D48] leading-relaxed">
                        Explore all 10 customizable makeup packages or schedule a sample consultation.
                      </p>
                      <Link
                        to="/services"
                        className="inline-block text-xs font-medium text-[#302522] underline underline-offset-4 pt-1"
                      >
                        Explore All 10 Services
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
                  <div className="col-span-3 space-y-3">
                    <p className="text-xs font-medium text-[#8B4E4E]">
                      Bridal Jewellery Collections
                    </p>
                    <ul className="space-y-2 text-sm text-[#302522]">
                      <li>
                        <Link to="/shop?category=Necklaces" className="hover:text-[#8B4E4E]">
                          Jadau &amp; Polki Necklaces
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Earrings" className="hover:text-[#8B4E4E]">
                          Chandbali, Jhumkas &amp; Studs
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Chokers" className="hover:text-[#8B4E4E]">
                          Temple Kemp Chokers
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Bangles" className="hover:text-[#8B4E4E]">
                          Bridal Kundan Bangles
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Maangtikka" className="hover:text-[#8B4E4E]">
                          Polki Maangtikka
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Bridal%20Sets" className="hover:text-[#8B4E4E]">
                          Complete Jewellery Suites
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-span-3 space-y-3">
                    <p className="text-xs font-medium text-[#8B4E4E]">
                      Atelier Beauty &amp; Cosmetics
                    </p>
                    <ul className="space-y-2 text-sm text-[#302522]">
                      <li>
                        <Link to="/shop?category=Skincare%20%26%20Prep" className="hover:text-[#8B4E4E]">
                          Skincare &amp; Prep Elixirs
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Complexion" className="hover:text-[#8B4E4E]">
                          Complexion &amp; Luminizers
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Lips%20%26%20Cheeks" className="hover:text-[#8B4E4E]">
                          Velvet Lip Couture &amp; Blush
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Eyes" className="hover:text-[#8B4E4E]">
                          Temple Gold Eye Palettes
                        </Link>
                      </li>
                      <li>
                        <Link to="/shop?category=Bridal%20Kits" className="hover:text-[#8B4E4E]">
                          Bridal Vanity Sets
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-span-6 bg-[#F8F3ED] border border-[#E9D9CB] p-4 grid grid-cols-12 gap-5 items-center">
                    <div className="col-span-5 aspect-[4/3] overflow-hidden bg-[#E9D9CB]">
                      <ImageWithFallback
                        src={ASSETS.jewelleryTrousseauSuite}
                        alt="Bridal Jewellery and Atelier Beauty Collection"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="col-span-7 space-y-2.5">
                      <p className="text-xs text-[#8B4E4E]">Illustrative Storefront</p>
                      <p className="font-serif text-2xl text-[#302522]">
                        Bridal Jewellery &amp; Beauty Edit
                      </p>
                      <p className="text-xs text-[#5C4D48] leading-relaxed">
                        Apply demo code BRIDAL15 in your shopping bag for a 15% storefront preview discount.
                      </p>
                      <Link
                        to="/shop"
                        className="inline-block text-xs font-medium text-[#302522] underline underline-offset-4 pt-1"
                      >
                        Shop All {PRODUCTS.length} Sample Pieces
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Non-sticky Prominent Search Bar + Visual Category Ribbon (Dulhan Jewels Reference Rhythm) */}
      <div className="bg-[#FFFCF8] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3.5 pb-4 space-y-4">
          {/* Full-width Search Bar */}
          <div className="relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-[#8B4E4E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={inlineSearch}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setInlineSearch(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search Jadau Necklaces, Polki Chandbali, Bridal Makeup, Velvet Lip Couture..."
                aria-label="Search bridal jewellery, beauty products, and makeup services"
                className="w-full h-11 pl-11 pr-24 bg-[#F8F3ED]/75 border border-[#C6A16B]/45 text-xs sm:text-sm text-[#302522] placeholder:text-[#5C4D48]/75 focus:bg-[#FFFCF8] focus:border-[#302522] focus:outline-none transition-colors"
              />
              {inlineSearch ? (
                <button
                  type="button"
                  onClick={() => setInlineSearch('')}
                  aria-label="Clear search"
                  className="absolute right-20 top-1/2 -translate-y-1/2 p-1 text-[#5C4D48] hover:text-[#302522]"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 px-4 bg-[#302522] text-[#FFFCF8] text-[11px] font-medium tracking-wide hover:bg-[#463632]"
              >
                Search
              </button>
            </form>

            {/* Instant Search Dropdown */}
            {searchFocused && inlineSearch.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-12 z-30 bg-[#FFFCF8] border border-[#E9D9CB] shadow-xl p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#8B4E4E]">
                      Storefront Matches
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchFocused(false)}
                      className="text-xs text-[#5C4D48] hover:text-[#302522]"
                    >
                      Close
                    </button>
                  </div>
                  {inlineResults.products.length === 0 ? (
                    <p className="text-xs text-[#5C4D48]">No matching products found.</p>
                  ) : (
                    <div className="space-y-2">
                      {inlineResults.products.map((prod) => (
                        <Link
                          key={prod.id}
                          to={`/shop/${prod.slug}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center gap-3 p-2 hover:bg-[#F8F3ED] transition-colors"
                        >
                          <div className="w-11 h-11 shrink-0 border border-[#E9D9CB] overflow-hidden bg-[#F8F3ED]">
                            <ProductMedia
                              image={prod.image}
                              name={prod.name}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-base text-[#302522] truncate">
                              {prod.name}
                            </p>
                            <p className="text-xs text-[#5C4D48] tabular-nums">
                              {prod.category} · {formatINR(prod.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#8B4E4E]">
                    Makeup Services
                  </p>
                  {inlineResults.services.length === 0 ? (
                    <p className="text-xs text-[#5C4D48]">No matching services found.</p>
                  ) : (
                    <div className="space-y-2">
                      {inlineResults.services.map((srv) => (
                        <Link
                          key={srv.id}
                          to={`/services/${srv.slug}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center gap-3 p-2 hover:bg-[#F8F3ED] transition-colors"
                        >
                          <div className="w-11 h-11 shrink-0 border border-[#E9D9CB] overflow-hidden bg-[#E9D9CB]">
                            <ImageWithFallback
                              src={srv.image}
                              alt={srv.name}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-base text-[#302522] truncate">
                              {srv.name}
                            </p>
                            <p className="text-xs text-[#5C4D48] tabular-nums">
                              From {formatINR(srv.startingPrice)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Horizontal Scrollable Visual Category Ribbon */}
          <div className="flex items-center xl:justify-center gap-3.5 sm:gap-5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORY_RIBBON.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group flex flex-col items-center gap-1.5 shrink-0 min-w-[66px]"
              >
                <div className="w-14 h-14 sm:w-[66px] sm:h-[66px] rounded-xl p-0.5 border border-[#C6A16B]/55 bg-[#FFFCF8] shadow-[0_6px_16px_-8px_rgba(48,37,34,0.18)] overflow-hidden transition-all duration-300 group-hover:border-[#302522] group-hover:-translate-y-0.5">
                  <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#F8F3ED]">
                    <ProductMedia
                      image={item.image}
                      name={item.label}
                      imageFocus={
                        item.label === 'Makeup Studio' ? 'object-top' : 'object-center'
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
                <span className="text-[11px] font-medium text-[#5C4D48] group-hover:text-[#302522] whitespace-nowrap">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 lg:hidden bg-[#302522]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{x: '100%'}}
              animate={{x: 0}}
              exit={{x: '100%'}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-[#FFFCF8] border-l border-[#E9D9CB] flex flex-col justify-between p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E9D9CB]">
                  <span className="font-serif text-2xl font-semibold text-[#302522]">
                    {BUSINESS_INFO.brandName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close mobile menu"
                    className="w-10 h-10 inline-flex items-center justify-center text-[#302522]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="py-6 flex flex-col gap-1">
                  <NavLink
                    to="/"
                    className={({isActive}) =>
                      `py-3 px-2 text-base font-medium border-b border-[#E9D9CB]/60 ${
                        isActive ? 'text-[#8B4E4E]' : 'text-[#302522]'
                      }`
                    }
                  >
                    Home
                  </NavLink>
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({isActive}) =>
                        `py-3 px-2 text-base font-medium border-b border-[#E9D9CB]/60 ${
                          isActive ? 'text-[#8B4E4E]' : 'text-[#302522]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                  <NavLink
                    to="/cart"
                    className={({isActive}) =>
                      `py-3 px-2 text-base font-medium border-b border-[#E9D9CB]/60 flex items-center justify-between ${
                        isActive ? 'text-[#8B4E4E]' : 'text-[#302522]'
                      }`
                    }
                  >
                    <span>Shopping Bag</span>
                    <span className="text-sm tabular-nums text-[#5C4D48]">
                      {cartCount}
                    </span>
                  </NavLink>
                </nav>

                <div className="pt-2 space-y-3">
                  <Link
                    to="/book"
                    className="w-full inline-flex items-center justify-center py-3 px-4 bg-[#302522] text-[#FFFCF8] text-sm font-medium"
                  >
                    Book Your Appointment
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setSearchOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#302522]/25 text-[#302522] text-sm font-medium"
                  >
                    <Search className="w-4 h-4" />
                    Search Jewellery, Beauty &amp; Services
                  </button>
                </div>
              </div>

              <div className="pt-8 border-t border-[#E9D9CB] text-xs text-[#5C4D48] space-y-1.5">
                <p className="font-medium text-[#302522]">Coimbatore Studio</p>
                <p>{BUSINESS_INFO.addressLine1}</p>
                <p>{BUSINESS_INFO.cityStatePin}</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-block pt-1 text-[#302522] font-medium underline underline-offset-4"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
