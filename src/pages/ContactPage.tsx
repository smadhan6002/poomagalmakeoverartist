import React, {useState} from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {BUSINESS_INFO} from '../data/siteData';
import {usePageMeta} from '../hooks/usePageMeta';

export const ContactPage: React.FC = () => {
  usePageMeta(
    'Contact Poomagal Makeover Artist — Vadakovai, Coimbatore',
    'Visit Poomagal Makeover Artist at Yamuna Enclave, Vadakovai, Thiruvengada Street, Near Central Theatre, Coimbatore 641002. Call +91 90253 23679.'
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Bridal Makeup Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone number, and message.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8F3ED] min-h-screen py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs tracking-wide text-[#8B4E4E]">
            Studio Location &amp; Inquiries · Coimbatore
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#302522]">
            Visit Our Vadakovai Atelier
          </h1>
          <p className="text-base text-[#5C4D48] leading-relaxed">
            Reach us directly by phone or WhatsApp for bridal availability, or send a note using the inquiry form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Actual Studio Details & Location Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-6 sm:p-8 space-y-6">
              <div className="space-y-2 border-b border-[#E9D9CB] pb-4">
                <p className="text-xs text-[#8B4E4E]">Google Business Profile</p>
                <h2 className="font-serif text-2xl text-[#302522]">
                  {BUSINESS_INFO.brandName}
                </h2>
                <p className="text-xs text-[#5C4D48]">
                  {BUSINESS_INFO.googleProfileName}
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#5C4D48]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#C6A16B] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#302522]">Studio Address</p>
                    <p className="leading-relaxed mt-0.5">
                      {BUSINESS_INFO.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#C6A16B] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#302522]">Direct Phone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-[#302522] hover:text-[#8B4E4E] underline underline-offset-4 tabular-nums mt-0.5 inline-block"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C6A16B] shrink-0 mt-1" />
                  <div className="space-y-1 w-full">
                    <p className="font-medium text-[#302522]">
                      Studio Hours (Configurable Placeholder)
                    </p>
                    {BUSINESS_INFO.hoursPlaceholder.map((row) => (
                      <div
                        key={row.day}
                        className="flex justify-between gap-2 text-xs"
                      >
                        <span>{row.day}</span>
                        <span className="text-[#302522]">{row.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Studio
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#302522] text-[#302522] text-xs font-medium hover:bg-[#F8F3ED]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Now
                </a>
              </div>
            </div>

            {/* Configurable Social Links */}
            <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-6 space-y-3">
              <p className="text-xs font-medium text-[#302522]">
                Social &amp; Directory Profiles
              </p>
              <ul className="divide-y divide-[#E9D9CB] text-xs">
                {BUSINESS_INFO.socialLinks.map((soc) => (
                  <li
                    key={soc.label}
                    className="py-2.5 flex items-center justify-between gap-3"
                  >
                    <span className="text-[#5C4D48]">{soc.label}</span>
                    {soc.href.startsWith('http') ? (
                      <a
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#302522] font-medium inline-flex items-center gap-1 hover:underline"
                      >
                        {soc.handle}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-[#302522]">{soc.handle}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form + Architectural Map Card */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#C6A16B] shrink-0 mt-0.5" />
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#8B4E4E]">
                        Demonstration Inquiry Received
                      </p>
                      <h2 className="font-serif text-3xl text-[#302522]">
                        Thank You, {name}
                      </h2>
                      <p className="text-sm text-[#5C4D48]">
                        This presentation form confirms your message layout. To reach Poomagal Makeover Artist directly today, click below to send via WhatsApp.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/919025323679?text=${encodeURIComponent(
                        `Hello Poomagal Makeover Artist, ${subject} from ${name} (${phone}): ${message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#302522] text-[#FFFCF8] text-xs font-medium"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Inquiry on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="px-6 py-3 border border-[#302522]/30 text-xs font-medium text-[#302522]"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1">
                    <h2 className="font-serif text-2xl text-[#302522]">
                      Send an Inquiry (Demo Form)
                    </h2>
                    <p className="text-xs text-[#5C4D48]">
                      Share your event date or questions about bridal and occasion packages.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cnt-name" className="block text-xs text-[#5C4D48]">
                        Your Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Full name"
                        className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cnt-phone" className="block text-xs text-[#5C4D48]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cnt-email" className="block text-xs text-[#5C4D48]">
                        Email (Optional)
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cnt-subject" className="block text-xs text-[#5C4D48]">
                        Inquiry Topic
                      </label>
                      <select
                        id="cnt-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                      >
                        <option>Bridal Makeup Inquiry</option>
                        <option>Engagement / Reception Package</option>
                        <option>Party / Guest Makeup</option>
                        <option>Studio Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cnt-message" className="block text-xs text-[#5C4D48]">
                      Message &amp; Event Date *
                    </label>
                    <textarea
                      id="cnt-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      placeholder="Tell us your event date, venue in Coimbatore, and preferred makeup style..."
                      className="w-full p-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#8B4E4E]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors"
                  >
                    Submit Inquiry Preview
                  </button>
                </form>
              )}
            </div>

            {/* Bespoke Vadakovai Coimbatore Architectural Map Card */}
            <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#8B4E4E]">
                    Google Maps Location Section
                  </p>
                  <h3 className="font-serif text-2xl text-[#302522]">
                    Vadakovai · Near Central Theatre, Coimbatore
                  </h3>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Yamuna+Enclave+Vadakovai+Thiruvengada+Street+Near+Central+Theatre+Coimbatore+Tamil+Nadu+641002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium whitespace-nowrap self-start sm:self-auto"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Stylized Architectural Studio Map Illustration */}
              <div className="relative aspect-[16/9] sm:aspect-[21/9] bg-[#F8F3ED] border border-[#E9D9CB] overflow-hidden">
                <svg
                  viewBox="0 0 800 320"
                  className="w-full h-full"
                  role="img"
                  aria-label="Map illustration showing Poomagal Makeover Artist at Yamuna Enclave, Thiruvengada Street, Vadakovai, near Central Theatre, Coimbatore"
                >
                  <rect width="800" height="320" fill="#F8F3ED" />
                  {/* Architectural street grid */}
                  <g stroke="#E9D9CB" strokeWidth="1.5">
                    <line x1="0" y1="80" x2="800" y2="80" />
                    <line x1="0" y1="165" x2="800" y2="165" />
                    <line x1="0" y1="250" x2="800" y2="250" />
                    <line x1="160" y1="0" x2="160" y2="320" />
                    <line x1="390" y1="0" x2="390" y2="320" />
                    <line x1="610" y1="0" x2="610" y2="320" />
                  </g>
                  {/* Highlighted Roads */}
                  <line
                    x1="0"
                    y1="165"
                    x2="800"
                    y2="165"
                    stroke="#C6A16B"
                    strokeWidth="3"
                    strokeOpacity="0.45"
                  />
                  <line
                    x1="390"
                    y1="0"
                    x2="390"
                    y2="320"
                    stroke="#C6A16B"
                    strokeWidth="3"
                    strokeOpacity="0.45"
                  />
                  {/* Landmark: Central Theatre */}
                  <rect
                    x="510"
                    y="104"
                    width="145"
                    height="42"
                    fill="#FFFCF8"
                    stroke="#E9D9CB"
                  />
                  <text
                    x="582"
                    y="129"
                    textAnchor="middle"
                    fill="#5C4D48"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Near Central Theatre
                  </text>
                  {/* Street Labels */}
                  <text
                    x="220"
                    y="154"
                    fill="#5C4D48"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Thiruvengada Street, Vadakovai
                  </text>
                  <text
                    x="402"
                    y="45"
                    fill="#5C4D48"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Coimbatore · 641002
                  </text>
                  {/* Studio Pin */}
                  <circle cx="390" cy="165" r="24" fill="#B97878" fillOpacity="0.18" />
                  <circle cx="390" cy="165" r="8" fill="#302522" stroke="#C6A16B" strokeWidth="2.5" />
                  <rect
                    x="255"
                    y="196"
                    width="270"
                    height="58"
                    fill="#302522"
                  />
                  <text
                    x="390"
                    y="221"
                    textAnchor="middle"
                    fill="#FFFCF8"
                    fontSize="14"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    Poomagal Makeover Artist
                  </text>
                  <text
                    x="390"
                    y="240"
                    textAnchor="middle"
                    fill="#E9D9CB"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Second Floor, Yamuna Enclave, Vadakovai
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
