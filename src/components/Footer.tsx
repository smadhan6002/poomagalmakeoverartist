import React from 'react';
import {Link} from 'react-router-dom';
import {MapPin, MessageCircle, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/siteData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#302522] text-[#F8F3ED] border-t border-[#C6A16B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-serif text-3xl font-medium tracking-tight text-[#FFFCF8]">
              {BUSINESS_INFO.brandName}
            </Link>
            <p className="text-sm text-[#E9D9CB]/85 leading-relaxed max-w-sm">
              A luxury bridal makeup studio and curated beauty experience in Vadakovai, Coimbatore—dedicated to luminous skin, timeless South Indian bridal artistry, and calm celebration mornings.
            </p>
            <p className="text-xs text-[#C6A16B]">
              {BUSINESS_INFO.googleProfileName}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-lg text-[#FFFCF8]">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#E9D9CB]/85">
              <li>
                <Link to="/services" className="hover:text-[#FFFCF8] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#FFFCF8] transition-colors">
                  Beauty Shop
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#FFFCF8] transition-colors">
                  Lookbook Gallery
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFFCF8] transition-colors">
                  About Poomagal
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#FFFCF8] transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-lg text-[#FFFCF8]">Signature Artistry</h3>
            <ul className="space-y-2.5 text-sm text-[#E9D9CB]/85">
              <li>
                <Link to="/services/bridal-makeup" className="hover:text-[#FFFCF8] transition-colors">
                  Bridal Makeup
                </Link>
              </li>
              <li>
                <Link to="/services/engagement-makeup" className="hover:text-[#FFFCF8] transition-colors">
                  Engagement Makeup
                </Link>
              </li>
              <li>
                <Link to="/services/reception-makeup" className="hover:text-[#FFFCF8] transition-colors">
                  Reception Makeup
                </Link>
              </li>
              <li>
                <Link to="/services/hd-makeup" className="hover:text-[#FFFCF8] transition-colors">
                  HD &amp; Airbrush Makeup
                </Link>
              </li>
              <li>
                <Link to="/services/party-makeup" className="hover:text-[#FFFCF8] transition-colors">
                  Party &amp; Guest Styling
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-lg text-[#FFFCF8]">Coimbatore Studio</h3>
            <address className="not-italic text-sm text-[#E9D9CB]/85 leading-relaxed space-y-2">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A16B] shrink-0 mt-1" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C6A16B] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#FFFCF8] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C6A16B] shrink-0" />
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFFCF8] transition-colors"
                >
                  WhatsApp Studio Concierge
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#E9D9CB]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E9D9CB]/70">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName}. Client Presentation Edition prepared by Dominova.
          </p>
          <p>
            Illustrative product pricing &amp; demo booking flows shown for client review.
          </p>
        </div>
      </div>
    </footer>
  );
};
