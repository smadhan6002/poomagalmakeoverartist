import React, {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/siteData';
import {GalleryCategory, GalleryItem} from '../types';
import {usePageMeta} from '../hooks/usePageMeta';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {BeforeAfterSlider} from '../components/BeforeAfterSlider';

const GALLERY_TABS: ('All' | GalleryCategory)[] = [
  'All',
  'Bridal',
  'Engagement',
  'Reception',
  'Party',
  'Transformations',
];

export const GalleryPage: React.FC = () => {
  usePageMeta(
    'Bridal Makeup Gallery & Transformations | Poomagal Makeover Artist Coimbatore',
    'Browse bridal, engagement, reception, party makeup looks and interactive transformations by Poomagal Makeover Artist in Coimbatore.'
  );

  const [activeTab, setActiveTab] = useState<'All' | GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeTab === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const currentIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const showPrev = () => {
    if (currentIndex < 0) return;
    const prevIdx =
      (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[prevIdx]);
  };

  const showNext = () => {
    if (currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <div className="bg-[#F8F3ED] min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs tracking-wide text-[#8B4E4E]">
            Visual Lookbook · Presentation Portfolio
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#302522]">
            Curated Bridal &amp; Occasion Looks
          </h1>
          <p className="text-base text-[#5C4D48] leading-relaxed">
            Explore bridal portraits, evening reception couture, and luminous skin transformations. Click any frame for full-screen look details.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E9D9CB]">
          <div className="flex flex-wrap items-center gap-2">
            {GALLERY_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#302522] text-[#FFFCF8]'
                      : 'bg-[#FFFCF8] border border-[#E9D9CB] text-[#5C4D48] hover:text-[#302522] hover:border-[#302522]/40'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#5C4D48] tabular-nums">
            {filteredItems.length} {filteredItems.length === 1 ? 'look' : 'looks'}
          </span>
        </div>

        {/* Featured Transformation Comparison when All or Transformations */}
        {(activeTab === 'All' || activeTab === 'Transformations') && (
          <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <BeforeAfterSlider darkSurface={false} />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs text-[#8B4E4E]">
                Interactive Transformation Study
              </p>
              <h2 className="font-serif text-3xl text-[#302522]">
                Bare-Skin Prep to Luminous Artistry
              </h2>
              <p className="text-sm text-[#5C4D48] leading-relaxed">
                Drag the slider across the frame to preview how micro-diffused HD complexion work evens tone and brightens under-eyes while preserving natural skin texture.
              </p>
              <Link
                to={`/book?service=hd-makeup&look=${encodeURIComponent('Luminous HD Bridal Artistry')}&image=${encodeURIComponent(filteredItems.find((i) => i.isTransformation)?.image ?? '')}`}
                className="inline-flex items-center justify-center px-6 py-3 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632]"
              >
                Book HD Artistry
              </Link>
            </div>
          </div>
        )}

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group bg-[#FFFCF8] border border-[#E9D9CB] overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative aspect-[4/3] bg-[#E9D9CB] overflow-hidden text-left cursor-zoom-in"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    item.imageFocus ?? 'object-center'
                  }`}
                />
                <span className="absolute top-3 right-3 w-9 h-9 bg-[#FFFCF8]/90 border border-[#E9D9CB] text-[#302522] inline-flex items-center justify-center opacity-90 group-hover:opacity-100">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#8B4E4E]">{item.category}</p>
                <h3 className="font-serif text-2xl text-[#302522]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5C4D48] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-50 bg-[#302522]/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{opacity: 0, scale: 0.97}}
              animate={{opacity: 1, scale: 1}}
              exit={{opacity: 0, scale: 0.97}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#FFFCF8] border border-[#E9D9CB] grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[90vh]"
            >
              <div className="md:col-span-7 bg-[#302522] aspect-[4/3] md:aspect-auto relative">
                <ImageWithFallback
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className={`w-full h-full object-cover ${
                    lightboxItem.imageFocus ?? 'object-center'
                  }`}
                />
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous look"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FFFCF8]/90 text-[#302522] flex items-center justify-center hover:bg-[#FFFCF8]"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next look"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#FFFCF8]/90 text-[#302522] flex items-center justify-center hover:bg-[#FFFCF8]"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs text-[#8B4E4E]">
                      {lightboxItem.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(null)}
                      aria-label="Close lightbox"
                      className="w-8 h-8 inline-flex items-center justify-center text-[#5C4D48] hover:text-[#302522]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <h2 className="font-serif text-3xl text-[#302522]">
                    {lightboxItem.title}
                  </h2>

                  <p className="text-sm text-[#5C4D48] leading-relaxed">
                    {lightboxItem.caption}
                  </p>

                  <div className="p-4 bg-[#F8F3ED] border border-[#E9D9CB] space-y-1">
                    <p className="text-xs font-medium text-[#302522]">
                      Artistry Notes
                    </p>
                    <p className="text-xs text-[#5C4D48]">
                      {lightboxItem.lookNotes}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#E9D9CB]">
                  <Link
                    to={`/book?service=${lightboxItem.serviceSlug ?? 'bridal-makeup'}&look=${encodeURIComponent(lightboxItem.title)}&image=${encodeURIComponent(lightboxItem.image)}`}
                    onClick={() => setLightboxItem(null)}
                    className="w-full inline-flex items-center justify-center py-3 px-5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632]"
                  >
                    Book a Similar Look
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
