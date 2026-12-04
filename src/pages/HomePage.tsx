import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Quote,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ASSETS,
  BUSINESS_INFO,
  GALLERY_ITEMS,
  PRODUCTS,
  SERVICES,
  TESTIMONIALS,
} from '../data/siteData';
import {formatINR, usePageMeta} from '../hooks/usePageMeta';
import {useStore} from '../context/StoreContext';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {ProductMedia} from '../components/ProductMedia';
import {ServiceCard} from '../components/ServiceCard';
import {ProductCard} from '../components/ProductCard';
import {BeforeAfterSlider} from '../components/BeforeAfterSlider';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    kicker: 'Poomagal Bridal Atelier · Vadakovai, Coimbatore',
    headlineLine1: 'The Art of',
    headlineItalic: 'Becoming Beautiful.',
    description:
      'South Indian bridal makeup artistry paired with curated Jadau Kundan, Victorian Polki jewellery, and luminous skin essentials.',
    image: ASSETS.heroCinematic,
    imageAlt:
      'South Indian bride seated in a sunlit heritage archway in champagne Kanjivaram silk and temple gold',
    ctaText: 'Shop the Collection',
    ctaTo: '/shop',
    secondaryText: 'Book Makeup Trial',
    secondaryTo: `/book?service=airbrush-makeup&look=${encodeURIComponent('Archway Muhurtham Couture')}&image=${encodeURIComponent(ASSETS.heroCinematic)}`,
    spotlightCard: {
      eyebrow: 'Featured Trousseau',
      title: 'Complete Muhurtham Jewellery Suite',
      price: '₹14,900',
      image: ASSETS.jewelleryTrousseauSuite,
      to: '/shop/complete-muhurtham-bridal-jewellery-trousseau',
    },
  },
  {
    id: 'slide-2',
    kicker: 'Discover Your Heritage · Bridal Jewellery & Couture',
    headlineLine1: 'Jadau Kundan &',
    headlineItalic: 'Victorian Collections.',
    description:
      'Handcrafted bridal harams, statement chandbalis, antique temple chokers, and reception-ready Polki suites curated for modern weddings.',
    image: ASSETS.bridalKundanPortrait,
    imageAlt:
      'South Indian couture bride in ivory-rose silk saree styled with emerald Polki choker and temple jewellery',
    ctaText: 'Explore Bridal Jewellery',
    ctaTo: '/shop?category=Necklaces',
    secondaryText: 'View Makeup Services',
    secondaryTo: '/services',
    spotlightCard: {
      eyebrow: 'Heritage Signature',
      title: 'Traditional Long Jadau Kundan Haram',
      price: '₹4,900',
      image: ASSETS.jewelleryKundanNecklace,
      to: '/shop/traditional-long-jadau-kundan-haram',
    },
  },
  {
    id: 'slide-3',
    kicker: 'Evening Couture · Reception & HD Artistry',
    headlineLine1: 'Sculpted Glow,',
    headlineItalic: 'Crafted to Shine.',
    description:
      'Pair 4K skin-true reception makeup with rose-quartz Victorian drops, velvet lip couture, and emerald Polki adornments.',
    image: ASSETS.receptionGlam,
    imageAlt:
      'Evening reception couture makeup with warm bronze eyes and muted rose lips',
    ctaText: 'Book Reception Look',
    ctaTo: `/book?service=reception-makeup&look=${encodeURIComponent('Evening Couture Reception')}&image=${encodeURIComponent(ASSETS.receptionGlam)}`,
    secondaryText: 'Shop Lip & Skin Edit',
    secondaryTo: '/shop?category=Lips%20%26%20Cheeks',
    spotlightCard: {
      eyebrow: 'Atelier Beauty',
      title: 'The Bridal Vanity Keepsake Box',
      price: '₹5,900',
      image: ASSETS.productBridalKit,
      to: '/shop/bridal-vanity-curated-edit',
    },
  },
];

const SHOP_BY_TYPE: {
  label: string;
  to: string;
  image: string;
}[] = [
  {label: 'Necklace', to: '/shop?category=Necklaces', image: ASSETS.jewelleryKundanNecklace},
  {label: 'Earrings', to: '/shop?category=Earrings', image: ASSETS.jewelleryTempleJhumkas},
  {label: 'Bangles', to: '/shop?category=Bangles', image: ASSETS.jewelleryKundanBangles},
  {label: 'Choker', to: '/shop?category=Chokers', image: ASSETS.jewelleryBridalChoker},
  {label: 'Maangtikka', to: '/shop?category=Maangtikka', image: ASSETS.jewelleryPolkiMaangtikka},
  {label: 'Beauty Prep', to: '/shop?category=Skincare%20%26%20Prep', image: ASSETS.radianceElixir},
];

const EARRING_SUBCATEGORIES: {
  label: string;
  subtitle: string;
  image: string;
  to: string;
}[] = [
  {
    label: 'Jadau Studs',
    subtitle: 'Pearl-Halo Florals',
    image: ASSETS.jewelleryKundanStuds,
    to: '/shop?category=Earrings&craft=Studs',
  },
  {
    label: 'Victorian Drops',
    subtitle: 'Rose-Quartz & Polki',
    image: ASSETS.jewelleryVictorianDrops,
    to: '/shop?category=Earrings&craft=Victorian%20Polki',
  },
  {
    label: 'Chandbali',
    subtitle: 'Emerald & Ruby Crescents',
    image: ASSETS.jewelleryChandbali,
    to: '/shop?category=Earrings&craft=Chandbali',
  },
  {
    label: 'Temple Jhumkas',
    subtitle: 'Antique Bell Drops',
    image: ASSETS.jewelleryTempleJhumkas,
    to: '/shop?category=Earrings&craft=Jhumkas',
  },
];

const NECKLACE_SHOWCASE: {
  title: string;
  subtitle: string;
  image: string;
  to: string;
}[] = [
  {
    title: 'Jadau Kundan Harams',
    subtitle: 'Heirloom Ruby & Pearl',
    image: ASSETS.jewelleryKundanNecklace,
    to: '/shop?category=Necklaces&craft=Jadau%20Kundan',
  },
  {
    title: 'Victorian Polki Sets',
    subtitle: 'Emerald & Uncut Stones',
    image: ASSETS.jewelleryVictorianPolki,
    to: '/shop?category=Necklaces&craft=Victorian%20Polki',
  },
  {
    title: 'Layered Beads Malas',
    subtitle: 'Ruby & Emerald Hydro Strands',
    image: ASSETS.jewelleryBeadsMala,
    to: '/shop?category=Necklaces&q=Mala',
  },
  {
    title: 'Royal Pendant & Choker Edits',
    subtitle: 'Kemp, Lotus & Pearl Framing',
    image: ASSETS.jewelleryRoyalPendant,
    to: '/shop?category=Chokers',
  },
];

const STATEMENT_BANNERS = [
  {
    id: 'stmt-1',
    eyebrow: 'Signature Craftsmanship',
    title: 'Statement Chandbali',
    subtitle: 'Crafted to shine. Born to stand out.',
    cta: 'Shop Chandbali',
    to: '/shop?category=Earrings&craft=Chandbali',
    image: ASSETS.jewelleryChandbali,
    accentImage: ASSETS.bridalDraping,
  },
  {
    id: 'stmt-2',
    eyebrow: 'Muhurtham Heirlooms',
    title: 'Heritage Long Harams',
    subtitle: 'Tailored for Kanjivaram silks and temple lamps.',
    cta: 'Shop Necklaces',
    to: '/shop?category=Necklaces',
    image: ASSETS.jewelleryKundanNecklace,
    accentImage: ASSETS.bridalHero,
  },
  {
    id: 'stmt-3',
    eyebrow: 'Atelier Beauty Collection',
    title: 'Bridal Vanity & Lip Couture',
    subtitle: 'Long-wear matte shades and velvet vanity sets.',
    cta: 'Shop Beauty Edit',
    to: '/shop?category=Bridal%20Kits',
    image: ASSETS.productBridalKit,
    accentImage: ASSETS.bridalGlamCloseup,
  },
];

const COMPLETE_LOOK_EDITS = [
  {
    id: 'look-muhurtham',
    tabLabel: '01. Muhurtham Heritage',
    lookTitle: 'Kanjivaram Ivory Muhurtham Edit',
    lookSubtitle:
      'Luminous humidity-resilient HD bridal complexion paired with temple kemp gold, bell jhumkas, and fresh jasmine styling.',
    portrait: ASSETS.bridalHero,
    serviceSlug: 'bridal-makeup',
    serviceName: 'Signature Bridal Makeup',
    serviceRate: 22000,
    productIds: ['jwl-9', 'jwl-7', 'prod-2'],
  },
  {
    id: 'look-reception',
    tabLabel: '02. Reception Couture',
    lookTitle: 'Sculpted Evening Reception Edit',
    lookSubtitle:
      'Bronze-smoked eyes and velvet couture lips unified with uncut Victorian Polki emeralds and rose-quartz droplet earrings.',
    portrait: ASSETS.receptionGlam,
    serviceSlug: 'reception-makeup',
    serviceName: 'Reception Couture Makeup',
    serviceRate: 18500,
    productIds: ['jwl-3', 'jwl-5', 'prod-3'],
  },
  {
    id: 'look-engagement',
    tabLabel: '03. Engagement Radiance',
    lookTitle: 'Sunlit Betrothal & Sangeet Edit',
    lookSubtitle:
      'Soft-focus petal blush draping complemented by crescent chandbali earrings, pearl maangtikka, and dewy botanical prep.',
    portrait: ASSETS.bridalDraping,
    serviceSlug: 'engagement-makeup',
    serviceName: 'Engagement Soft-Glam Makeup',
    serviceRate: 14500,
    productIds: ['jwl-6', 'jwl-11', 'prod-1'],
  },
];

const WHY_CHOOSE_PILLARS = [
  {
    title: '01. Bespoke Undertone Calibration',
    detail:
      'Every foundation and concealer shade is custom-blended for warm, neutral, and olive South Asian undertones—zero ashiness or oxidation.',
  },
  {
    title: '02. Curated Jewellery & Attire Harmony',
    detail:
      'Whether wearing Jadau Kundan, Victorian Polki, or antique temple gold, we balance eye and lip depth around your jewellery.',
  },
  {
    title: '03. Clinical Brush & Skin Hygiene',
    detail:
      'Single-use disposables for mascara and lips, thorough brush sanitization between every client, and barrier-kind skincare prep.',
  },
  {
    title: '04. Calm Bridal Morning Pacing',
    detail:
      'Structured timelines for jewellery setting, Kanjivaram saree pleating, and floral styling so you step into your ceremony unhurried.',
  },
];

export const HomePage: React.FC = () => {
  usePageMeta(
    'Poomagal Makeover Artist — Bridal Jewellery, Beauty Shop & Makeup Studio, Coimbatore',
    'Shop sample Jadau Kundan necklaces, Polki chandbalis, and beauty essentials or book bespoke South Indian bridal makeup at Poomagal Makeover Artist, Coimbatore.'
  );

  const {addToCart, toggleWishlist, isWishlisted, setCartOpen, showToast} = useStore();
  const [heroIdx, setHeroIdx] = useState(0);
  const [latestPage, setLatestPage] = useState(0);
  const [royalIdx, setRoyalIdx] = useState(0);
  const [stmtIdx, setStmtIdx] = useState(0);
  const [activeLookIdx, setActiveLookIdx] = useState(0);

  const heroSlide = HERO_SLIDES[heroIdx];
  const latestProducts = PRODUCTS.filter(
    (p) =>
      p.category === 'Necklaces' ||
      p.category === 'Chokers' ||
      p.category === 'Bridal Sets' ||
      p.category === 'Earrings'
  );
  const totalLatestPages = Math.max(1, Math.ceil(latestProducts.length / 4));
  const visibleLatest = latestProducts.slice(latestPage * 4, latestPage * 4 + 4);

  const royalEditItems = PRODUCTS.filter((p) => p.isNewArrival);
  const activeRoyalItem = royalEditItems[royalIdx % royalEditItems.length] ?? PRODUCTS[0];
  const curatedSideList = royalEditItems.slice(0, 4);

  const activeLook = COMPLETE_LOOK_EDITS[activeLookIdx];
  const activeLookProducts = activeLook.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const activeLookBundleTotal = activeLookProducts.reduce((sum, p) => sum + p.price, 0);

  const beautyProducts = PRODUCTS.filter((p) => p.craftStyle === 'Atelier Beauty').slice(0, 4);
  const featuredServices = SERVICES.filter((s) => s.featured);
  const previewGallery = GALLERY_ITEMS.slice(0, 4);
  const activeStatement = STATEMENT_BANNERS[stmtIdx];

  const handleAddCompleteLook = () => {
    activeLookProducts.forEach((prod) => {
      if (prod.inStock) {
        addToCart(prod, prod.variants[0]?.id, 1, false);
      }
    });
    showToast(`Added ${activeLookProducts.length} pieces from ${activeLook.lookTitle} to bag`);
    setCartOpen(true);
  };

  return (
    <div className="bg-[#F8F3ED] text-[#302522]">
      {/* 1. Full-Bleed Architectural Hero Campaign */}
      <section className="relative min-h-[72vh] lg:min-h-[82vh] flex items-end lg:items-center bg-[#302522] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroSlide.id}
            initial={{opacity: 0.4, scale: 1.03}}
            animate={{opacity: 1, scale: 1}}
            exit={{opacity: 0.4}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="absolute inset-0"
          >
            <img
              src={heroSlide.image}
              alt={heroSlide.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#302522]/85 via-[#302522]/38 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#302522]/75 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none hidden sm:block absolute inset-4 lg:inset-6 border border-[#C6A16B]/30" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#C6A16B]">
                {heroSlide.kicker}
              </p>
              <h1 className="font-serif text-[clamp(2.65rem,5.2vw,4.95rem)] font-medium leading-[1.02] text-[#FFFCF8]">
                {heroSlide.headlineLine1}{' '}
                <span className="italic font-normal text-[#E9D9CB]">
                  {heroSlide.headlineItalic}
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#F8F3ED]/90 leading-relaxed max-w-xl">
                {heroSlide.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to={heroSlide.ctaTo}
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#FFFCF8] text-[#302522] text-xs font-semibold tracking-wider uppercase hover:bg-[#E9D9CB] transition-colors whitespace-nowrap"
                >
                  {heroSlide.ctaText}
                </Link>
                <Link
                  to={heroSlide.secondaryTo}
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#C6A16B]/75 bg-[#302522]/40 backdrop-blur-xs text-[#FFFCF8] text-xs font-medium tracking-wider uppercase hover:bg-[#C6A16B]/25 transition-colors whitespace-nowrap"
                >
                  {heroSlide.secondaryText}
                </Link>
              </div>
            </div>

            {/* Desktop Editorial Floating Look Inset */}
            <div className="hidden lg:flex lg:col-span-5 justify-end">
              <Link
                to={heroSlide.spotlightCard.to}
                className="group w-80 bg-[#FFFCF8]/95 backdrop-blur-md border border-[#C6A16B]/55 p-3.5 flex items-center gap-4 shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-20 h-20 shrink-0 overflow-hidden bg-[#F8F3ED] border border-[#E9D9CB]">
                  <ImageWithFallback
                    src={heroSlide.spotlightCard.image}
                    alt={heroSlide.spotlightCard.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-[10px] tracking-[0.16em] uppercase text-[#8B4E4E]">
                    {heroSlide.spotlightCard.eyebrow}
                  </p>
                  <p className="font-serif text-base leading-snug text-[#302522] line-clamp-2">
                    {heroSlide.spotlightCard.title}
                  </p>
                  <div className="flex items-center justify-between pt-0.5 text-xs">
                    <span className="font-semibold tabular-nums text-[#302522]">
                      {heroSlide.spotlightCard.price}
                    </span>
                    <span className="text-[#8B4E4E] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      View <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-10 pt-5 border-t border-[#FFFCF8]/15 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="font-serif text-base text-[#E9D9CB] tabular-nums">
                {String(heroIdx + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setHeroIdx(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    className={`h-1.5 transition-all ${
                      idx === heroIdx
                        ? 'w-10 bg-[#C6A16B]'
                        : 'w-3 bg-[#FFFCF8]/35 hover:bg-[#FFFCF8]/75'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setHeroIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous hero slide"
                className="w-9 h-9 bg-[#302522]/75 border border-[#C6A16B]/45 text-[#FFFCF8] inline-flex items-center justify-center hover:bg-[#302522]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length)}
                aria-label="Next hero slide"
                className="w-9 h-9 bg-[#302522]/75 border border-[#C6A16B]/45 text-[#FFFCF8] inline-flex items-center justify-center hover:bg-[#302522]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* House Manifesto Ribbon */}
      <div className="bg-[#302522] text-[#E9D9CB] border-y border-[#C6A16B]/25 py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-1.5 text-[11px] tracking-[0.14em] uppercase">
          <span>Vadakovai Atelier, Coimbatore</span>
          <span className="text-[#C6A16B]" aria-hidden="true">✦</span>
          <span>22K Gold-Tone Jadau &amp; Polki</span>
          <span className="text-[#C6A16B]" aria-hidden="true">✦</span>
          <span>4K Skin-True Bridal Makeup</span>
          <span className="text-[#C6A16B]" aria-hidden="true">✦</span>
          <span>Bespoke Trousseau Curation</span>
        </div>
      </div>

      {/* 2. Split "LATEST Designs" Showcase + Interactive 4-Card Carousel */}
      <section className="py-14 lg:py-20 bg-[#FFFCF8] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Editorial Poster Card with Crisp Stationery Inset */}
            <div className="lg:col-span-4 relative min-h-[340px] overflow-hidden border border-[#C6A16B]/45 bg-[#F8F3ED] flex flex-col justify-end p-5">
              <img
                src={ASSETS.bridalDraping}
                alt="Latest Bridal Jewellery and Kanjivaram Styling"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="relative z-10 bg-[#FFFCF8]/94 backdrop-blur-xs border border-[#C6A16B]/50 p-5 space-y-2 luxury-shadow">
                <p className="text-[11px] italic font-serif text-[#8B4E4E]">
                  Timeless bridal silhouettes curated for silk
                </p>
                <h2 className="font-serif text-3xl font-medium tracking-wide text-[#302522]">
                  LATEST <span className="italic font-normal text-[#8B4E4E]">Designs</span>
                </h2>
                <Link
                  to="/shop?sort=newest"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#302522] underline underline-offset-4 pt-1"
                >
                  Browse All New Arrivals <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 4-Card Interactive Carousel */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {visibleLatest.map((item) => {
                  const wishlisted = isWishlisted(item.id);
                  return (
                    <article
                      key={item.id}
                      className="group bg-[#FFFCF8] border border-[#E9D9CB] flex flex-col overflow-hidden hover:border-[#C6A16B] hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <div className="relative aspect-square bg-[#F8F3ED] overflow-hidden">
                        <Link to={`/shop/${item.slug}`} className="block w-full h-full">
                          <ProductMedia
                            image={item.image}
                            name={item.name}
                            imageFocus={item.imageFocus}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </Link>
                        {item.discountLabel && (
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#FFFCF8]/95 border border-[#C6A16B]/45 text-[10px] font-medium text-[#302522]">
                            {item.discountLabel}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.id, item.name)}
                          aria-label={`Save ${item.name} to wishlist`}
                          className={`absolute top-2.5 right-2.5 w-7 h-7 inline-flex items-center justify-center bg-[#FFFCF8]/95 border border-[#E9D9CB] ${
                            wishlisted ? 'text-[#8B4E4E]' : 'text-[#302522]'
                          }`}
                        >
                          <Heart className="w-3.5 h-3.5" fill={wishlisted ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                        <div className="space-y-1">
                          <Link
                            to={`/shop/${item.slug}`}
                            className="font-serif text-[15px] leading-snug text-[#302522] hover:text-[#8B4E4E] line-clamp-1 block"
                          >
                            {item.name}
                          </Link>
                          <div className="flex items-baseline gap-2">
                            <p className="text-xs font-semibold tabular-nums text-[#302522]">
                              {formatINR(item.price)}
                            </p>
                            {item.originalPrice && (
                              <p className="text-[11px] text-[#5C4D48] line-through tabular-nums">
                                {formatINR(item.originalPrice)}
                              </p>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(item, item.variants[0]?.id, 1, true)}
                          className="w-full py-1.5 bg-[#F8F3ED] border border-[#E9D9CB] text-[11px] font-medium text-[#302522] hover:bg-[#302522] hover:text-[#FFFCF8] transition-colors"
                        >
                          + Add to Bag
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLatestPage((p) => (p - 1 + totalLatestPages) % totalLatestPages)
                    }
                    aria-label="Previous latest designs"
                    className="w-9 h-9 rounded-full border border-[#E9D9CB] bg-[#F8F3ED] inline-flex items-center justify-center text-[#302522] hover:border-[#302522]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLatestPage((p) => (p + 1) % totalLatestPages)}
                    aria-label="Next latest designs"
                    className="w-9 h-9 rounded-full border border-[#E9D9CB] bg-[#F8F3ED] inline-flex items-center justify-center text-[#302522] hover:border-[#302522]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-[#5C4D48] ml-2 tabular-nums">
                    Page {latestPage + 1} of {totalLatestPages}
                  </span>
                </div>

                <Link
                  to="/shop?category=Necklaces"
                  className="px-6 py-2.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wider uppercase hover:bg-[#463632] transition-colors"
                >
                  Shop Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NEW ARRIVALS · Royal Edit 3-Column Interactive Showcase */}
      <section className="py-16 lg:py-24 bg-[#F8F3ED] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Info & Royal Edit Controls */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                  New Arrivals · Illustrative Retail
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522] leading-tight">
                  Jadau Kundan &amp; Polki Spotlight
                </h2>
              </div>

              <div className="pt-4 border-t border-[#E9D9CB] space-y-3.5">
                <p className="text-xs font-medium tracking-wider text-[#5C4D48] tabular-nums">
                  ROYAL EDIT{' '}
                  <span className="font-serif text-2xl text-[#302522] ml-2">
                    {String((royalIdx % royalEditItems.length) + 1).padStart(2, '0')}
                  </span>{' '}
                  / {String(royalEditItems.length).padStart(2, '0')}
                </p>

                <h3 className="font-serif text-2xl text-[#302522]">
                  {activeRoyalItem.name}
                </h3>

                <p className="text-xs text-[#5C4D48] leading-relaxed line-clamp-2">
                  {activeRoyalItem.description}
                </p>

                <div className="flex items-baseline gap-3">
                  <span className="text-lg font-semibold tabular-nums text-[#302522]">
                    {formatINR(activeRoyalItem.price)}
                  </span>
                  {activeRoyalItem.originalPrice && (
                    <span className="text-xs text-[#5C4D48] line-through tabular-nums">
                      {formatINR(activeRoyalItem.originalPrice)}
                    </span>
                  )}
                  {activeRoyalItem.discountLabel && (
                    <span className="bg-[#8B4E4E] text-[#FFFCF8] px-2.5 py-0.5 text-[10px] font-medium">
                      {activeRoyalItem.discountLabel}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRoyalIdx(
                        (i) => (i - 1 + royalEditItems.length) % royalEditItems.length
                      )
                    }
                    aria-label="Previous Royal Edit piece"
                    className="w-10 h-10 rounded-full border border-[#E9D9CB] bg-[#FFFCF8] inline-flex items-center justify-center text-[#302522] hover:border-[#302522]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRoyalIdx((i) => (i + 1) % royalEditItems.length)
                    }
                    aria-label="Next Royal Edit piece"
                    className="w-10 h-10 rounded-full border border-[#E9D9CB] bg-[#FFFCF8] inline-flex items-center justify-center text-[#302522] hover:border-[#302522]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <Link
                    to={`/shop/${activeRoyalItem.slug}`}
                    className="px-5 py-2.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632]"
                  >
                    Explore Piece
                  </Link>
                </div>
              </div>
            </div>

            {/* Center Animated Double-Framed Spotlight */}
            <div className="lg:col-span-4">
              <Link
                to={`/shop/${activeRoyalItem.slug}`}
                className="block p-3 bg-[#FFFCF8] border border-[#C6A16B]/55 luxury-shadow group"
              >
                <div className="aspect-square overflow-hidden border border-[#E9D9CB] relative bg-[#F8F3ED]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeRoyalItem.id}
                      initial={{opacity: 0.3, scale: 0.98}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0.3}}
                      transition={{duration: 0.35}}
                      className="w-full h-full"
                    >
                      <ProductMedia
                        image={activeRoyalItem.image}
                        name={activeRoyalItem.name}
                        imageFocus={activeRoyalItem.imageFocus}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </Link>
            </div>

            {/* Right Curated Edit Quick-Add Stack */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between text-xs pb-2 border-b border-[#E9D9CB]">
                <span className="font-medium tracking-wider uppercase text-[#8B4E4E]">
                  Curated Edit
                </span>
                <span className="text-[#5C4D48]">Tap piece to preview or add</span>
              </div>

              <div className="space-y-3">
                {curatedSideList.map((item) => {
                  const listIndex = royalEditItems.findIndex((r) => r.id === item.id);
                  const isFocused = item.id === activeRoyalItem.id;
                  return (
                    <div
                      key={item.id}
                      className={`p-3 flex items-center gap-3.5 border transition-colors ${
                        isFocused
                          ? 'bg-[#FFFCF8] border-[#C6A16B] shadow-sm'
                          : 'bg-[#FFFCF8]/80 border-[#E9D9CB] hover:border-[#C6A16B]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => listIndex >= 0 && setRoyalIdx(listIndex)}
                        aria-label={`Preview ${item.name}`}
                        className="w-16 h-16 shrink-0 bg-[#F8F3ED] border border-[#E9D9CB] overflow-hidden"
                      >
                        <ProductMedia
                          image={item.image}
                          name={item.name}
                          imageFocus={item.imageFocus}
                        />
                      </button>
                      <div className="flex-1 min-w-0 space-y-1">
                        <Link
                          to={`/shop/${item.slug}`}
                          className="font-serif text-base text-[#302522] hover:text-[#8B4E4E] block truncate"
                        >
                          {item.name}
                        </Link>
                        <div className="flex items-baseline gap-2 text-xs tabular-nums">
                          <span className="font-semibold text-[#302522]">
                            {formatINR(item.price)}
                          </span>
                          {item.originalPrice && (
                            <span className="text-[#5C4D48] line-through text-[11px]">
                              {formatINR(item.originalPrice)}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(item, item.variants[0]?.id, 1, true)}
                          className="mt-1 w-full py-1.5 px-3 bg-[#302522] text-[#FFFCF8] text-[11px] font-medium tracking-wide hover:bg-[#463632] inline-flex items-center justify-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> Add to Bag
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs">
                <span className="text-[#5C4D48]">Insured Bridal Packaging</span>
                <Link
                  to="/shop"
                  className="font-medium text-[#302522] underline underline-offset-4"
                >
                  View Full Collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE Poomagal Experience: Shop & Book the Complete Bridal Look */}
      <section className="py-16 lg:py-24 bg-[#FFFCF8] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E9D9CB] pb-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C6A16B]" />
                The Complete Atelier Styling System
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
                Shop &amp; Book the Complete Bridal Look
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {COMPLETE_LOOK_EDITS.map((look, idx) => {
                const active = idx === activeLookIdx;
                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => setActiveLookIdx(idx)}
                    className={`px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#302522] text-[#FFFCF8]'
                        : 'bg-[#F8F3ED] border border-[#E9D9CB] text-[#5C4D48] hover:text-[#302522]'
                    }`}
                  >
                    {look.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Portrait & Makeup Booking Link */}
            <div className="lg:col-span-6 relative">
              <Link
                to={`/book?service=${activeLook.serviceSlug}&look=${encodeURIComponent(activeLook.lookTitle)}&image=${encodeURIComponent(activeLook.portrait)}`}
                className="group block aspect-[4/4.3] bg-[#F8F3ED] border border-[#C6A16B]/55 p-3 luxury-shadow hover:border-[#302522] transition-colors"
              >
                <div className="w-full h-full overflow-hidden relative">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeLook.id}
                      src={activeLook.portrait}
                      alt={activeLook.lookTitle}
                      referrerPolicy="no-referrer"
                      initial={{opacity: 0.4, scale: 1.02}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0.4}}
                      transition={{duration: 0.4}}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#302522]/90 via-[#302522]/45 to-transparent text-[#FFFCF8]">
                    <p className="text-[11px] uppercase tracking-wider text-[#C6A16B]">
                      Paired Makeup Session · From {formatINR(activeLook.serviceRate)} (Sample)
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl mt-1">
                      {activeLook.lookTitle}
                    </h3>
                    <p className="text-xs text-[#E9D9CB] mt-2 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                      Book this exact look <ArrowRight className="w-3.5 h-3.5" />
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            {/* Right Curated Jewellery & Beauty Breakdown */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-[#302522]">
                  {activeLook.serviceName} &amp; Coordinated Adornments
                </h3>
                <p className="text-sm text-[#5C4D48] leading-relaxed">
                  {activeLook.lookSubtitle}
                </p>
              </div>

              <div className="space-y-3">
                {activeLookProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="p-3.5 bg-[#F8F3ED] border border-[#E9D9CB] flex items-center gap-4 hover:border-[#C6A16B] transition-colors"
                  >
                    <Link
                      to={`/shop/${prod.slug}`}
                      className="w-20 h-20 shrink-0 bg-[#FFFCF8] border border-[#E9D9CB] overflow-hidden"
                    >
                      <ImageWithFallback
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-[#8B4E4E]">
                        {prod.category} · {prod.craftStyle}
                      </p>
                      <Link
                        to={`/shop/${prod.slug}`}
                        className="font-serif text-lg text-[#302522] hover:text-[#8B4E4E] block truncate"
                      >
                        {prod.name}
                      </Link>
                      <p className="text-xs font-semibold tabular-nums text-[#302522] mt-0.5">
                        {formatINR(prod.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(prod, prod.variants[0]?.id, 1, true)}
                      className="px-3.5 py-2 border border-[#302522] text-xs font-medium text-[#302522] hover:bg-[#302522] hover:text-[#FFFCF8] transition-colors shrink-0"
                    >
                      + Bag
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E9D9CB] flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleAddCompleteLook}
                  className="flex-1 py-3.5 px-5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C6A16B]" />
                  Add Complete 3-Piece Edit ({formatINR(activeLookBundleTotal)})
                </button>
                <Link
                  to={`/book?service=${activeLook.serviceSlug}&look=${encodeURIComponent(activeLook.lookTitle)}&image=${encodeURIComponent(activeLook.portrait)}`}
                  className="py-3.5 px-6 border border-[#302522] text-[#302522] text-xs font-medium tracking-wide hover:bg-[#F8F3ED] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Book This Makeup Look
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Visual Discovery Grids: Shop By Type, Earrings, Necklaces & Spotlight */}
      <section className="py-16 lg:py-24 bg-[#F8F3ED] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-18">
          {/* Shop By Type */}
          <div className="space-y-8">
            <div className="text-center space-y-1.5">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                Curated Categories
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
                Shop By Type
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
              {SHOP_BY_TYPE.map((tile) => (
                <Link
                  key={tile.label}
                  to={tile.to}
                  className="group text-center space-y-3"
                >
                  <div className="aspect-square bg-[#FFFCF8] border border-[#E9D9CB] overflow-hidden p-1.5 transition-all duration-300 group-hover:border-[#C6A16B] group-hover:-translate-y-1 luxury-shadow">
                    <div className="w-full h-full overflow-hidden">
                      <ImageWithFallback
                        src={tile.image}
                        alt={tile.label}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <p className="font-serif text-lg text-[#302522] group-hover:text-[#8B4E4E]">
                    {tile.label}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Shop Our Earrings (4 distinct silhouettes) */}
          <div className="space-y-8">
            <div className="flex items-end justify-between border-b border-[#E9D9CB] pb-4">
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#8B4E4E]">
                  Signature Silhouettes
                </p>
                <h2 className="font-serif text-3xl text-[#302522]">
                  Shop Our Earrings
                </h2>
              </div>
              <Link
                to="/shop?category=Earrings"
                className="text-xs font-medium text-[#302522] underline underline-offset-4"
              >
                All Earrings
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {EARRING_SUBCATEGORIES.map((ear) => (
                <Link
                  key={ear.label}
                  to={ear.to}
                  className="group relative aspect-[4/3] border border-[#E9D9CB] overflow-hidden bg-[#FFFCF8] hover:border-[#C6A16B] transition-colors"
                >
                  <ImageWithFallback
                    src={ear.image}
                    alt={ear.label}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#302522]/85 via-[#302522]/35 to-transparent text-[#FFFCF8]">
                    <p className="text-[10px] tracking-wider uppercase text-[#C6A16B]">
                      {ear.subtitle}
                    </p>
                    <p className="font-serif text-xl">{ear.label}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Shop By Necklaces & Chokers (4 distinct styles) */}
          <div className="space-y-8">
            <div className="flex items-end justify-between border-b border-[#E9D9CB] pb-4">
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#8B4E4E]">
                  Discover Our Collection
                </p>
                <h2 className="font-serif text-3xl text-[#302522]">
                  Shop By Necklaces &amp; Chokers
                </h2>
              </div>
              <Link
                to="/shop?category=Necklaces"
                className="text-xs font-medium text-[#302522] underline underline-offset-4"
              >
                All Necklaces
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {NECKLACE_SHOWCASE.map((neck) => (
                <Link
                  key={neck.title}
                  to={neck.to}
                  className="group relative aspect-[3/4] border border-[#E9D9CB] overflow-hidden bg-[#FFFCF8] hover:border-[#C6A16B] transition-colors"
                >
                  <ImageWithFallback
                    src={neck.image}
                    alt={neck.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#302522]/88 via-[#302522]/40 to-transparent text-[#FFFCF8]">
                    <p className="text-[11px] text-[#C6A16B]">{neck.subtitle}</p>
                    <p className="font-serif text-xl">{neck.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Dual-Frame Statement Spotlight Carousel */}
          <div className="bg-gradient-to-r from-[#FFFCF8] via-[#FFFCF8] to-[#E9D9CB]/55 border border-[#C6A16B]/55 p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center luxury-shadow">
            <div className="md:col-span-5 space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                {activeStatement.eyebrow}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
                {activeStatement.title}
              </h3>
              <p className="text-base italic font-serif text-[#5C4D48]">
                {activeStatement.subtitle}
              </p>
              <div className="pt-2 flex items-center gap-4">
                <Link
                  to={activeStatement.to}
                  className="px-6 py-3 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wider uppercase hover:bg-[#463632]"
                >
                  {activeStatement.cta}
                </Link>
                <div className="flex items-center gap-2">
                  {STATEMENT_BANNERS.map((b, idx) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setStmtIdx(idx)}
                      aria-label={`Spotlight slide ${idx + 1}`}
                      className={`h-1.5 transition-all ${
                        idx === stmtIdx ? 'w-7 bg-[#302522]' : 'w-2.5 bg-[#E9D9CB]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-8 aspect-[4/3] bg-[#F8F3ED] border border-[#E9D9CB] overflow-hidden">
                <ImageWithFallback
                  src={activeStatement.image}
                  alt={activeStatement.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="col-span-4 aspect-[3/4] bg-[#F8F3ED] border border-[#C6A16B]/45 overflow-hidden">
                <ImageWithFallback
                  src={activeStatement.accentImage}
                  alt={`${activeStatement.title} styled look`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bridal Makeup Artistry Services (Arched 3-Column Showcase) */}
      <section className="py-16 lg:py-24 bg-[#FFFCF8] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                Poomagal Bridal &amp; Occasion Studio · Coimbatore
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-tight text-[#302522]">
                Bespoke Makeup Artistry for{' '}
                <span className="italic font-normal">Every Ceremony</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#302522] border-b border-[#302522]/40 pb-1 hover:border-[#302522] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              View All 10 Makeup Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
            {featuredServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} arched />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Dark Espresso Couture Chapter: Before/After Transformation & Beauty Edit */}
      <section className="py-16 lg:py-24 bg-[#302522] text-[#F8F3ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs tracking-[0.18em] uppercase text-[#C6A16B]">
                Before &amp; After Artistry Study
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#FFFCF8]">
                Skin That Looks Like Skin—<span className="italic font-normal">Elevated</span>
              </h2>
              <p className="text-sm text-[#E9D9CB]/85 leading-relaxed max-w-lg">
                Drag across the frame to compare hydrated bare-skin prep with our luminous HD bridal finish calibrated for warm South Indian celebrations.
              </p>
              <div className="pt-2">
                <Link
                  to={`/book?service=hd-makeup&look=${encodeURIComponent('Luminous HD Bridal Finish')}&image=${encodeURIComponent(ASSETS.bridalGlamCloseup)}`}
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#FFFCF8] text-[#302522] text-xs font-medium tracking-wider uppercase hover:bg-[#E9D9CB]"
                >
                  Book Your Bridal Session
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <BeforeAfterSlider darkSurface />
            </div>
          </div>

          <div className="space-y-8 pt-10 border-t border-[#E9D9CB]/20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C6A16B]">
                  Atelier Beauty Edit · Illustrative Sample Cosmetics
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFCF8] mt-1">
                  Skincare Prep, Lips &amp; Eye Palettes
                </h2>
              </div>
              <Link
                to="/shop?category=Skincare%20%26%20Prep"
                className="text-xs font-medium text-[#FFFCF8] border-b border-[#C6A16B] pb-1 hover:text-[#C6A16B] self-start sm:self-auto"
              >
                Explore All Beauty Products
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-[#302522]">
              {beautyProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Why Choose Poomagal + Client Reflections */}
      <section className="py-16 lg:py-24 bg-[#FFFCF8] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                  Why Choose Poomagal
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
                  Intentional Craftsmanship on Every Bride
                </h2>
              </div>

              <div className="divide-y divide-[#E9D9CB] border-y border-[#E9D9CB]">
                {WHY_CHOOSE_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="py-5 space-y-1.5">
                    <h3 className="font-serif text-xl font-medium text-[#302522]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#5C4D48] leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                  Loved by Our Clients (Sample Testimonials)
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
                  Words from Coimbatore Celebrations
                </h2>
              </div>

              <div className="space-y-4">
                {TESTIMONIALS.map((t) => (
                  <blockquote
                    key={t.id}
                    className="p-6 bg-[#F8F3ED] border border-[#E9D9CB] space-y-3"
                  >
                    <Quote className="w-5 h-5 text-[#C6A16B]" strokeWidth={1.5} />
                    <p className="font-serif text-xl leading-relaxed text-[#302522]">
                      “{t.quote}”
                    </p>
                    <footer className="pt-2 flex flex-wrap items-center gap-2 text-xs text-[#5C4D48]">
                      <span className="font-medium text-[#302522]">
                        {t.clientName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t.serviceName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.location}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Lookbook Gallery Strip + Coimbatore Location & Booking Banner */}
      <section className="py-16 lg:py-24 bg-[#F8F3ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                  Atelier Journal &amp; Gallery
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522] mt-1">
                  Portraits &amp; Studio Moments
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#302522] border-b border-[#302522]/40 pb-1 hover:border-[#302522] self-start sm:self-auto"
              >
                Explore Gallery
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {previewGallery.map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group relative aspect-[3/4] overflow-hidden bg-[#E9D9CB] border border-[#E9D9CB]"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      item.imageFocus ?? 'object-center'
                    }`}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#302522]/85 via-[#302522]/35 to-transparent text-[#FFFCF8]">
                    <p className="text-[11px] text-[#E9D9CB]">{item.category}</p>
                    <p className="font-serif text-lg leading-snug">{item.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E9D9CB] bg-[#FFFCF8] luxury-shadow">
            <div className="lg:col-span-7 p-8 sm:p-12 bg-[#E9D9CB]/45 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                  Private Reservations
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522] leading-tight">
                  Reserve Your Muhurtham or Occasion Date
                </h2>
                <p className="text-sm sm:text-base text-[#5C4D48] max-w-xl leading-relaxed">
                  Select your makeup service, preferred date, and venue details through our interactive booking preview, or reach our Vadakovai studio directly.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wider uppercase hover:bg-[#463632] transition-colors whitespace-nowrap"
                >
                  Start Booking Preview
                </Link>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#302522] text-[#302522] text-xs font-medium hover:bg-[#302522] hover:text-[#FFFCF8] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Concierge
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#E9D9CB]">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.18em] uppercase text-[#8B4E4E]">
                  Visit the Studio
                </p>
                <h3 className="font-serif text-2xl text-[#302522]">
                  {BUSINESS_INFO.brandName}
                </h3>
                <div className="space-y-3 text-sm text-[#5C4D48]">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C6A16B] shrink-0 mt-1" />
                    <span>{BUSINESS_INFO.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C6A16B] shrink-0" />
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-[#302522] font-medium hover:underline underline-offset-4 tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E9D9CB] flex items-center justify-between gap-4">
                <Link
                  to="/contact"
                  className="text-xs font-medium text-[#302522] underline underline-offset-4"
                >
                  Studio Map &amp; Directions
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-xs font-medium text-[#8B4E4E] hover:text-[#302522]"
                >
                  Call Studio
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
