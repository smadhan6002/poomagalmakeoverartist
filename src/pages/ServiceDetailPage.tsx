import React from 'react';
import {Link, useParams} from 'react-router-dom';
import {ArrowLeft, Check, Clock, Quote} from 'lucide-react';
import {BUSINESS_INFO, SERVICES, TESTIMONIALS} from '../data/siteData';
import {formatINR, usePageMeta} from '../hooks/usePageMeta';
import {ImageWithFallback} from '../components/ImageWithFallback';
import {ServiceCard} from '../components/ServiceCard';

export const ServiceDetailPage: React.FC = () => {
  const {slug} = useParams<{slug: string}>();
  const service = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0];

  usePageMeta(
    `${service.name} in Coimbatore | Poomagal Makeover Artist`,
    `${service.shortDescription} Book ${service.name} at Poomagal Makeover Artist, Vadakovai, Coimbatore.`
  );

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );
  const matchingTestimonial =
    TESTIMONIALS.find((t) => t.serviceName === service.name) ?? TESTIMONIALS[0];

  return (
    <div className="bg-[#F8F3ED] min-h-screen py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C4D48] hover:text-[#302522] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Services
          </Link>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-[3/4] bg-[#E9D9CB] border border-[#E9D9CB] overflow-hidden">
              <ImageWithFallback
                src={service.image}
                alt={service.name}
                className={`w-full h-full object-cover ${service.imageFocus ?? 'object-center'}`}
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3 border-b border-[#E9D9CB] pb-6">
              <div className="flex items-center gap-2 text-xs text-[#8B4E4E]">
                <span>{service.category}</span>
                <span aria-hidden="true">·</span>
                <span>Coimbatore Studio &amp; Venue</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#302522]">
                {service.name}
              </h1>
              <p className="font-serif text-xl italic text-[#5C4D48]">
                {service.tagline}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-5 bg-[#FFFCF8] border border-[#E9D9CB]">
              <div>
                <p className="text-xs text-[#5C4D48]">Sample Starting Rate</p>
                <p className="text-2xl font-serif font-semibold tabular-nums text-[#302522] mt-1">
                  {formatINR(service.startingPrice)}
                </p>
                <p className="text-[11px] text-[#5C4D48] mt-0.5">
                  Configurable sample pricing
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5C4D48]">Estimated Session</p>
                <p className="text-lg font-medium tabular-nums text-[#302522] mt-1 inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#C6A16B]" />
                  {service.duration}
                </p>
                <p className="text-[11px] text-[#5C4D48] mt-0.5">
                  Includes skin prep &amp; styling
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#302522]">
                Artistry Overview
              </h2>
              <p className="text-sm sm:text-base text-[#5C4D48] leading-relaxed">
                {service.fullDescription}
              </p>
              <p className="text-xs text-[#5C4D48]">
                <strong className="text-[#302522] font-medium">Ideal For:</strong>{' '}
                {service.idealFor}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#302522]">
                Service Inclusions
              </h2>
              <ul className="space-y-2.5">
                {service.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-sm text-[#5C4D48]">
                    <Check className="w-4 h-4 text-[#C6A16B] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to={`/book?service=${service.slug}&look=${encodeURIComponent(service.name)}&image=${encodeURIComponent(service.image)}`}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center py-3.5 px-6 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors"
              >
                Book {service.name}
              </Link>
              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center py-3.5 px-6 border border-[#302522] text-[#302522] text-xs font-medium hover:bg-[#E9D9CB]/40 transition-colors"
              >
                Inquire via WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Client Reflection Adjacent */}
        <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-8 sm:p-10">
          <div className="max-w-3xl space-y-3">
            <Quote className="w-5 h-5 text-[#C6A16B]" />
            <p className="font-serif text-2xl text-[#302522] leading-relaxed">
              “{matchingTestimonial.quote}”
            </p>
            <p className="text-xs text-[#5C4D48]">
              {matchingTestimonial.clientName} · {matchingTestimonial.occasion} ·{' '}
              {matchingTestimonial.location}
            </p>
          </div>
        </div>

        {/* Related Services */}
        <div className="space-y-8">
          <h2 className="font-serif text-3xl text-[#302522]">
            Related Artistry Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.id} service={rel} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
