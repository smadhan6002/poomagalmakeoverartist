import React, {useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {ASSETS, SERVICES} from '../data/siteData';
import {ServiceCategory} from '../types';
import {usePageMeta} from '../hooks/usePageMeta';
import {ServiceCard} from '../components/ServiceCard';

const CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Bridal',
  'Technique',
  'Occasion',
  'Editorial',
];

export const ServicesPage: React.FC = () => {
  usePageMeta(
    'Makeup Services — Bridal, HD, Airbrush & Occasion | Poomagal Coimbatore',
    'Explore all 10 professional makeup services in Coimbatore including Bridal, Engagement, Reception, HD, Airbrush, Pre-Wedding, and Party Makeup.'
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return SERVICES;
    return SERVICES.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#F8F3ED] min-h-screen">
      {/* Editorial Services Hero */}
      <section className="relative bg-[#302522] text-[#FFFCF8] overflow-hidden border-b border-[#C6A16B]/25">
        <div className="absolute inset-0">
          <img
            src={ASSETS.heroCinematic}
            alt="Bridal artistry by Poomagal Makeover Artist"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#302522]/95 via-[#302522]/75 to-[#302522]/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-widest uppercase text-[#C6A16B]">
              Professional Makeup Services · Coimbatore
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#FFFCF8] leading-tight">
              Bespoke Artistry for{' '}
              <span className="italic font-normal text-[#E9D9CB]">
                Weddings &amp; Milestones
              </span>
            </h1>
            <p className="text-sm sm:text-base text-[#F8F3ED]/85 leading-relaxed max-w-2xl">
              Every booking includes undertone matching, hygienic skin preparation, and styling tailored to your attire. Pricing shown below represents configurable sample starting rates for client presentation.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Category Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E9D9CB]">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#302522] text-[#FFFCF8]'
                      : 'bg-[#FFFCF8] border border-[#E9D9CB] text-[#5C4D48] hover:text-[#302522] hover:border-[#302522]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#5C4D48] tabular-nums">
            Showing {filteredServices.length} of {SERVICES.length} services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {filteredServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              arched={service.category === 'Bridal'}
            />
          ))}
        </div>

        {/* Studio Consultation Banner */}
        <div className="bg-[#302522] text-[#F8F3ED] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#C6A16B]/30">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs text-[#C6A16B]">Multi-Ceremony Packages</p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#FFFCF8]">
              Planning Muhurtham, Engagement &amp; Reception Styling?
            </h2>
            <p className="text-sm text-[#E9D9CB]/85">
              Combine multiple wedding looks into a customized Coimbatore bridal itinerary during your consultation.
            </p>
          </div>
          <Link
            to="/book"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#FFFCF8] text-[#302522] text-xs font-medium tracking-wide hover:bg-[#E9D9CB] transition-colors whitespace-nowrap shrink-0"
          >
            Request Bridal Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};
