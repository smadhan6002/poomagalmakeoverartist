import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {ServiceItem} from '../types';
import {formatINR} from '../hooks/usePageMeta';
import {ImageWithFallback} from './ImageWithFallback';

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  arched?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  index,
  arched = false,
}) => {
  const indexPrefix =
    typeof index === 'number'
      ? `${String(index + 1).padStart(2, '0')}. `
      : '';

  return (
    <article
      className={`group flex flex-col bg-[#FFFCF8] border border-[#E9D9CB] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-18px_rgba(48,37,34,0.12)] ${
        arched ? 'rounded-t-[180px] overflow-hidden' : ''
      }`}
    >
      <Link
        to={`/services/${service.slug}`}
        className={`block bg-[#E9D9CB]/40 overflow-hidden relative ${
          arched ? 'aspect-[4/4.2] m-3 mb-0 rounded-t-[170px]' : 'aspect-[4/3]'
        }`}
      >
        <ImageWithFallback
          src={service.image}
          alt={`${service.name} — Poomagal Makeover Artist Coimbatore`}
          fallbackTitle={service.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
            service.imageFocus ?? 'object-center'
          }`}
        />
        <div className="pointer-events-none absolute inset-2 border border-[#FFFCF8]/25 rounded-t-[inherit]" />
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs text-[#8B4E4E]">
            <span>{service.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums text-[#5C4D48]">{service.duration}</span>
          </div>

          <h3 className="font-serif text-2xl font-medium text-[#302522] leading-snug">
            <Link
              to={`/services/${service.slug}`}
              className="hover:text-[#8B4E4E] transition-colors"
            >
              {indexPrefix}
              {service.name}
            </Link>
          </h3>

          <p className="text-sm text-[#5C4D48] leading-relaxed line-clamp-2">
            {service.shortDescription}
          </p>
        </div>

        <div className="pt-4 border-t border-[#E9D9CB] space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-[#5C4D48]">Sample Starting Rate</span>
            <span className="text-base font-semibold tabular-nums text-[#302522]">
              {formatINR(service.startingPrice)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={`/services/${service.slug}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#302522]/25 text-xs font-medium text-[#302522] hover:border-[#302522] transition-colors whitespace-nowrap"
            >
              Explore Details
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to={`/book?service=${service.slug}&look=${encodeURIComponent(service.name)}&image=${encodeURIComponent(service.image)}`}
              className="flex-1 inline-flex items-center justify-center py-2.5 px-3 bg-[#302522] text-[#FFFCF8] text-xs font-medium hover:bg-[#463632] transition-colors whitespace-nowrap"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
