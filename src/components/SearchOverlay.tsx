import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Search, X} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {PRODUCTS, SERVICES} from '../data/siteData';
import {formatINR} from '../hooks/usePageMeta';
import {ImageWithFallback} from './ImageWithFallback';
import {ProductMedia} from './ProductMedia';

export const SearchOverlay: React.FC = () => {
  const {isSearchOpen, setSearchOpen} = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const {matchedServices, matchedProducts} = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        matchedServices: SERVICES.slice(0, 4),
        matchedProducts: PRODUCTS.slice(0, 6),
      };
    }
    return {
      matchedServices: SERVICES.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q)
      ),
      matchedProducts: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.craftStyle.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 bg-[#302522]/50 backdrop-blur-xs flex items-start justify-center pt-10 sm:pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{opacity: 0, y: -12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -12}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#FFFCF8] border border-[#E9D9CB] shadow-xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E9D9CB]">
              <Search className="w-5 h-5 text-[#5C4D48] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Jadau Kundan, Chandbali, Bridal Makeup, Velvet Lip..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#302522] placeholder:text-[#5C4D48]/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-9 h-9 inline-flex items-center justify-center text-[#5C4D48] hover:text-[#302522]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[68vh] overflow-y-auto p-6 space-y-8">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-medium tracking-wider uppercase text-[#5C4D48]">
                    {query ? 'Matching Jewellery & Beauty' : 'Featured Storefront Pieces (Sample)'}
                  </h3>
                  <Link
                    to="/shop"
                    onClick={() => setSearchOpen(false)}
                    className="text-xs text-[#8B4E4E] hover:text-[#302522] inline-flex items-center gap-1"
                  >
                    Visit Shop <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                {matchedProducts.length === 0 ? (
                  <p className="text-sm text-[#5C4D48]">No products matched "{query}".</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedProducts.map((product) => (
                      <Link
                        key={product.id}
                        to={`/shop/${product.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 p-2.5 border border-[#E9D9CB] bg-[#F8F3ED]/60 hover:bg-[#F8F3ED] transition-colors"
                      >
                        <div className="w-12 h-12 shrink-0 overflow-hidden bg-[#FFFCF8] border border-[#E9D9CB]">
                          <ProductMedia
                            image={product.image}
                            name={product.name}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-base text-[#302522] truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#5C4D48] truncate tabular-nums">
                            {product.category} · {formatINR(product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-medium tracking-wider uppercase text-[#5C4D48]">
                    {query ? 'Matching Makeup Services' : 'Popular Makeup Services'}
                  </h3>
                  <Link
                    to="/services"
                    onClick={() => setSearchOpen(false)}
                    className="text-xs text-[#8B4E4E] hover:text-[#302522] inline-flex items-center gap-1"
                  >
                    All Services <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                {matchedServices.length === 0 ? (
                  <p className="text-sm text-[#5C4D48]">No services matched "{query}".</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedServices.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 p-2.5 border border-[#E9D9CB] bg-[#F8F3ED]/60 hover:bg-[#F8F3ED] transition-colors"
                      >
                        <div className="w-12 h-12 shrink-0 overflow-hidden bg-[#E9D9CB]">
                          <ImageWithFallback
                            src={service.image}
                            alt={service.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-base text-[#302522] truncate">
                            {service.name}
                          </p>
                          <p className="text-xs text-[#5C4D48] truncate tabular-nums">
                            {service.category} · From {formatINR(service.startingPrice)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
