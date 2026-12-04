import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ASSETS, BUSINESS_INFO} from '../data/siteData';
import {usePageMeta} from '../hooks/usePageMeta';
import {ImageWithFallback} from '../components/ImageWithFallback';

const APPROACH_PILLARS = [
  {
    number: '01.',
    title: 'Skin-First Preparation',
    description:
      'Every look begins with calm cleansing, barrier hydration, and targeted primer layering so makeup sits weightlessly rather than masking natural texture.',
  },
  {
    number: '02.',
    title: 'Harmonized With Silk & Gold',
    description:
      'We calibrate eye tones, blush warmth, and lip depth to complement Kanjivaram silk weaves, temple jewellery, and floral mallipoo strands.',
  },
  {
    number: '03.',
    title: 'Precision Hygiene & Comfort',
    description:
      'Brushes are sanitized between every appointment, applicators for eyes and lips are single-use, and schedules are paced to keep wedding mornings serene.',
  },
];

export const AboutPage: React.FC = () => {
  usePageMeta(
    'About Poomagal Makeover Artist — Bridal Beauty Studio, Coimbatore',
    'Discover the beauty philosophy, thoughtful skin-first approach, and South Indian bridal artistry at Poomagal Makeover Artist in Coimbatore.'
  );

  return (
    <div className="bg-[#F8F3ED] min-h-screen">
      {/* Editorial Intro */}
      <section className="py-12 lg:py-20 border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs tracking-wide text-[#8B4E4E]">
              Our Story &amp; Philosophy · Vadakovai, Coimbatore
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#302522]">
              Beauty Crafted Around Who You Already Are
            </h1>
            <p className="text-base text-[#5C4D48] leading-relaxed">
              {BUSINESS_INFO.brandName} is a Coimbatore-based bridal and occasion makeup studio founded on a simple conviction: bridal artistry should amplify poise and warmth without ever feeling heavy or unrecognizable.
            </p>
            <p className="text-sm sm:text-base text-[#5C4D48] leading-relaxed">
              From early morning Muhurtham ceremonies to candlelit receptions and intimate portraits, our studio pairs thoughtful skin preparation with measured colour balance tailored to South Asian complexions.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-[#302522] text-[#302522] text-xs font-medium hover:bg-[#E9D9CB]/50 transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] bg-[#E9D9CB] border border-[#E9D9CB] overflow-hidden">
              <ImageWithFallback
                src={ASSETS.atelierStudio}
                alt="Poomagal Makeover Artist studio vanity in Vadakovai, Coimbatore"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Beauty Philosophy */}
      <section className="py-16 lg:py-24 bg-[#FFFCF8] border-b border-[#E9D9CB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-wide text-[#8B4E4E]">
              Beauty Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#302522]">
              Restraint, Luminosity &amp; Cultural Attunement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {APPROACH_PILLARS.map((item) => (
              <div
                key={item.number}
                className="p-7 bg-[#F8F3ED] border border-[#E9D9CB] space-y-3"
              >
                <span className="font-serif text-2xl text-[#C6A16B] block">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl text-[#302522]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C4D48] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Editorial Photographs */}
      <section className="py-16 lg:py-24 bg-[#F8F3ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 aspect-[3/4] bg-[#E9D9CB] border border-[#E9D9CB] overflow-hidden">
            <ImageWithFallback
              src={ASSETS.bridalHero}
              alt="Traditional Kanjivaram bridal look"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7 space-y-6 lg:pl-6">
            <div className="aspect-[4/3] bg-[#E9D9CB] border border-[#E9D9CB] overflow-hidden">
              <ImageWithFallback
                src={ASSETS.hdCloseup}
                alt="Close-up luminous skin finish"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3 pt-2">
              <h2 className="font-serif text-3xl text-[#302522]">
                Designed for Memory &amp; Daylight Alike
              </h2>
              <p className="text-sm sm:text-base text-[#5C4D48] leading-relaxed">
                Whether greeting family in soft morning daylight or stepping onto a grand reception stage, we craft finishes that photograph effortlessly without feeling mask-like in person.
              </p>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#302522] border-b border-[#302522]/40 pb-1 hover:border-[#302522]"
              >
                View the Lookbook Gallery
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
