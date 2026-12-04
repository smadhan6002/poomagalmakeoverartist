import React, {useEffect, useMemo, useState} from 'react';
import {Link, useSearchParams} from 'react-router-dom';
import {Calendar, CheckCircle2, Clock, MapPin, MessageCircle, Sparkles} from 'lucide-react';
import {BUSINESS_INFO, SERVICES} from '../data/siteData';
import {formatINR, usePageMeta} from '../hooks/usePageMeta';
import {ImageWithFallback} from '../components/ImageWithFallback';

const DEMO_TIME_SLOTS = [
  {time: '05:30 AM (Early Muhurtham)', status: 'Available (Demo)'},
  {time: '07:30 AM (Morning Ceremony)', status: 'Available (Demo)'},
  {time: '10:30 AM (Studio Session)', status: 'Available (Demo)'},
  {time: '02:00 PM (Afternoon Prep)', status: 'Limited (Demo)'},
  {time: '04:30 PM (Evening Reception)', status: 'Available (Demo)'},
];

const EVENT_TYPES = [
  'Muhurtham Wedding',
  'Engagement Ceremony',
  'Evening Reception',
  'Party / Festive Celebration',
  'Pre-Wedding / Photoshoot',
  'Other Special Occasion',
];

function sanitizeAssetImage(raw: string | null): string | null {
  if (!raw) return null;
  return raw.startsWith('/src/assets/images/') ? raw : null;
}

function defaultEventTypeForService(slug: string): string {
  if (slug.includes('engagement')) return EVENT_TYPES[1];
  if (slug.includes('reception')) return EVENT_TYPES[2];
  if (slug.includes('party') || slug.includes('guest')) return EVENT_TYPES[3];
  if (slug.includes('pre-wedding') || slug.includes('photoshoot')) return EVENT_TYPES[4];
  if (slug.includes('special')) return EVENT_TYPES[5];
  return EVENT_TYPES[0];
}

export const BookingPage: React.FC = () => {
  usePageMeta(
    'Book Makeup Appointment — Coimbatore Bridal Studio | Poomagal Makeover Artist',
    'Schedule a bridal, engagement, reception, or party makeup consultation at Poomagal Makeover Artist in Vadakovai, Coimbatore.'
  );

  const [searchParams] = useSearchParams();
  const paramService = searchParams.get('service') ?? '';
  const initialServiceSlug = SERVICES.some((s) => s.slug === paramService)
    ? paramService
    : SERVICES[0].slug;

  const [selectedServiceSlug, setSelectedServiceSlug] = useState(initialServiceSlug);
  const [lockedLookTitle, setLockedLookTitle] = useState<string | null>(
    searchParams.get('look')
  );
  const [lockedLookImage, setLockedLookImage] = useState<string | null>(
    sanitizeAssetImage(searchParams.get('image'))
  );
  const [preferredDate, setPreferredDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState(DEMO_TIME_SLOTS[0].time);
  const [eventType, setEventType] = useState(() =>
    defaultEventTypeForService(initialServiceSlug)
  );
  const [eventLocation, setEventLocation] = useState(
    'Poomagal Studio — Vadakovai, Coimbatore'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [step, setStep] = useState<'form' | 'review' | 'confirmed'>('form');
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    const nextSvcParam = searchParams.get('service');
    const resolvedSlug =
      nextSvcParam && SERVICES.some((s) => s.slug === nextSvcParam)
        ? nextSvcParam
        : SERVICES[0].slug;
    setSelectedServiceSlug(resolvedSlug);
    setEventType(defaultEventTypeForService(resolvedSlug));
    setLockedLookTitle(searchParams.get('look'));
    setLockedLookImage(sanitizeAssetImage(searchParams.get('image')));
  }, [searchParams]);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.slug === selectedServiceSlug) ?? SERVICES[0],
    [selectedServiceSlug]
  );

  const previewImage = lockedLookImage ?? selectedService.image;
  const previewTitle = lockedLookTitle ?? selectedService.name;

  const handleServiceSelectChange = (newSlug: string) => {
    setSelectedServiceSlug(newSlug);
    setEventType(defaultEventTypeForService(newSlug));
    setLockedLookImage(null);
    setLockedLookTitle(null);
  };

  const handleFillSampleClient = () => {
    setCustomerName('Ananya Ramesh (Sample)');
    setCustomerPhone('+91 90000 00000');
    setCustomerEmail('sample.client@example.com');
    setEventLocation('Sankaran Mahal, RS Puram, Coimbatore');
    setRequirements(
      'Ivory & gold Kanjivaram saree pleating, mallipoo jasmine hair setting, and subtle skin-true glow.'
    );
    setErrorMessage(null);
  };

  const handleContinueToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage('Please enter your full name and mobile number to review.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 10) {
      setErrorMessage('Please enter a valid 10-digit contact number.');
      return;
    }
    setErrorMessage(null);
    setStep('review');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleConfirmDemo = () => {
    const ref = `PM-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(ref);
    setStep('confirmed');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="bg-[#F8F3ED] min-h-screen py-12 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 border-b border-[#E9D9CB] pb-8">
          <p className="text-xs tracking-wide text-[#8B4E4E]">
            Appointment Concierge · Sample Availability Preview
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#302522]">
            Book Your Appointment
          </h1>
          <p className="text-sm sm:text-base text-[#5C4D48] max-w-2xl">
            Select your service, preferred date, and celebration details. This presentation prototype generates an instant demonstration booking summary without storing personal data.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div
            className={`p-3 border ${
              step === 'form'
                ? 'border-[#302522] bg-[#FFFCF8] text-[#302522] font-medium'
                : 'border-[#E9D9CB] bg-[#F8F3ED] text-[#5C4D48]'
            }`}
          >
            01. Service &amp; Details
          </div>
          <div
            className={`p-3 border ${
              step === 'review'
                ? 'border-[#302522] bg-[#FFFCF8] text-[#302522] font-medium'
                : 'border-[#E9D9CB] bg-[#F8F3ED] text-[#5C4D48]'
            }`}
          >
            02. Review Summary
          </div>
          <div
            className={`p-3 border ${
              step === 'confirmed'
                ? 'border-[#302522] bg-[#FFFCF8] text-[#302522] font-medium'
                : 'border-[#E9D9CB] bg-[#F8F3ED] text-[#5C4D48]'
            }`}
          >
            03. Demo Confirmation
          </div>
        </div>

        {step === 'form' && (
          <form
            onSubmit={handleContinueToReview}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-8 bg-[#FFFCF8] border border-[#E9D9CB] p-6 sm:p-8 space-y-8">
              {/* 1. Service */}
              <div className="space-y-3">
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-medium uppercase tracking-wider text-[#302522]"
                >
                  1. Select Makeup Service
                </label>
                <select
                  id="booking-service"
                  value={selectedServiceSlug}
                  onChange={(e) => handleServiceSelectChange(e.target.value)}
                  className="w-full h-12 px-4 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.slug}>
                      {service.name} — From {formatINR(service.startingPrice)} ({service.duration})
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. Date & Demo Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-medium uppercase tracking-wider text-[#302522]"
                  >
                    2. Preferred Date
                  </label>
                  <div className="relative">
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      required
                      className="w-full h-12 px-4 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="booking-event-type"
                    className="block text-xs font-medium uppercase tracking-wider text-[#302522]"
                  >
                    3. Event Type
                  </label>
                  <select
                    id="booking-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full h-12 px-4 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-[#302522]">
                  4. Select Time Slot (Sample Availability)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DEMO_TIME_SLOTS.map((slot) => {
                    const active = selectedSlot === slot.time;
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`p-3 text-left border transition-colors ${
                          active
                            ? 'border-[#302522] bg-[#302522] text-[#FFFCF8]'
                            : 'border-[#E9D9CB] bg-[#F8F3ED] text-[#302522] hover:border-[#302522]/40'
                        }`}
                      >
                        <p className="text-xs font-medium">{slot.time}</p>
                        <p
                          className={`text-[11px] mt-0.5 ${
                            active ? 'text-[#C6A16B]' : 'text-[#5C4D48]'
                          }`}
                        >
                          {slot.status}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Customer Details */}
              <div className="space-y-4 pt-2 border-t border-[#E9D9CB]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#302522]">
                    5. Your Contact &amp; Venue Details
                  </p>
                  <button
                    type="button"
                    onClick={handleFillSampleClient}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F8F3ED] border border-[#C6A16B]/60 text-[11px] font-medium text-[#302522] hover:border-[#302522] transition-colors"
                  >
                    <Sparkles className="w-3 h-3 text-[#C6A16B]" />
                    Fill Sample Client Data (Demo)
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="cust-name" className="block text-xs text-[#5C4D48]">
                      Full Name *
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ananya Ramesh"
                      required
                      className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cust-phone" className="block text-xs text-[#5C4D48]">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      required
                      className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="cust-email" className="block text-xs text-[#5C4D48]">
                      Email Address (Optional)
                    </label>
                    <input
                      id="cust-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="cust-location" className="block text-xs text-[#5C4D48]">
                      Event Location / Venue
                    </label>
                    <input
                      id="cust-location"
                      type="text"
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="Studio or Mandapam address in Coimbatore"
                      className="w-full h-11 px-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="cust-notes" className="block text-xs text-[#5C4D48]">
                    Additional Requirements (Saree Draping, Guest Looks, Skin Sensitivity)
                  </label>
                  <textarea
                    id="cust-notes"
                    rows={3}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Share outfit colours, floral preferences, or number of family members..."
                    className="w-full p-3.5 bg-[#F8F3ED] border border-[#E9D9CB] text-sm text-[#302522] focus:border-[#302522] focus:outline-none"
                  />
                </div>
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs font-medium text-[#8B4E4E]">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632] transition-colors"
              >
                Review Appointment Request
              </button>
            </div>

            {/* Summary Sidebar */}
            <aside className="lg:col-span-4 bg-[#FFFCF8] border border-[#E9D9CB] p-6 space-y-5 lg:sticky lg:top-24">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8F3ED] border border-[#E9D9CB]">
                <ImageWithFallback
                  src={previewImage}
                  alt={previewTitle}
                  className={`w-full h-full object-cover ${
                    lockedLookImage ? 'object-top' : selectedService.imageFocus ?? 'object-top'
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <p className="text-xs text-[#8B4E4E]">
                  {lockedLookTitle ? 'Selected Look & Trial' : 'Selected Summary'}
                </p>
                <h2 className="font-serif text-2xl text-[#302522]">
                  {previewTitle}
                </h2>
                {lockedLookTitle && lockedLookTitle !== selectedService.name && (
                  <p className="text-xs font-medium text-[#5C4D48]">
                    Service Package: {selectedService.name}
                  </p>
                )}
                <p className="text-xs text-[#5C4D48] leading-relaxed">
                  {selectedService.shortDescription}
                </p>
              </div>
              <div className="pt-4 border-t border-[#E9D9CB] space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#5C4D48]">Sample Starting Rate</span>
                  <span className="font-semibold tabular-nums text-[#302522]">
                    {formatINR(selectedService.startingPrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C4D48]">Duration</span>
                  <span className="tabular-nums text-[#302522]">
                    {selectedService.duration}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C4D48]">Date</span>
                  <span className="tabular-nums text-[#302522]">{preferredDate}</span>
                </div>
              </div>
              <div className="pt-4 border-t border-[#E9D9CB] text-xs text-[#5C4D48] space-y-1">
                <p className="font-medium text-[#302522]">Need immediate assistance?</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="block text-[#8B4E4E] hover:underline tabular-nums"
                >
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </aside>
          </form>
        )}

        {step === 'review' && (
          <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-8 space-y-8 max-w-3xl">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-[#E9D9CB] pb-6">
              <div className="w-24 h-24 shrink-0 overflow-hidden bg-[#F8F3ED] border border-[#E9D9CB]">
                <ImageWithFallback
                  src={previewImage}
                  alt={previewTitle}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs text-[#8B4E4E]">Step 02 · Review Details</p>
                <h2 className="font-serif text-3xl text-[#302522]">
                  Verify Your Demonstration Request
                </h2>
                <p className="text-xs text-[#5C4D48]">
                  Look Reference: <span className="font-medium text-[#302522]">{previewTitle}</span>
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <dt className="text-xs text-[#5C4D48]">Selected Service</dt>
                <dd className="font-serif text-xl text-[#302522] mt-0.5">
                  {selectedService.name} ({formatINR(selectedService.startingPrice)} sample)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C4D48]">Preferred Date &amp; Slot</dt>
                <dd className="font-medium text-[#302522] mt-0.5 tabular-nums">
                  {preferredDate} · {selectedSlot}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C4D48]">Client Name</dt>
                <dd className="text-[#302522] mt-0.5">{customerName}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C4D48]">Phone / WhatsApp</dt>
                <dd className="text-[#302522] mt-0.5 tabular-nums">{customerPhone}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C4D48]">Event Type</dt>
                <dd className="text-[#302522] mt-0.5">{eventType}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C4D48]">Event Location</dt>
                <dd className="text-[#302522] mt-0.5">{eventLocation}</dd>
              </div>
              {requirements && (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#5C4D48]">Additional Notes</dt>
                  <dd className="text-[#302522] mt-0.5">{requirements}</dd>
                </div>
              )}
            </dl>

            <div className="p-4 bg-[#F8F3ED] border border-[#E9D9CB] text-xs text-[#5C4D48]">
              Presentation Prototype Notice: Confirming displays a demonstration confirmation screen only. No real appointment is booked in a live calendar until connected in a production phase.
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setStep('form')}
                className="px-6 py-3 border border-[#302522]/30 text-xs font-medium text-[#302522] hover:border-[#302522]"
              >
                Edit Details
              </button>
              <button
                type="button"
                onClick={handleConfirmDemo}
                className="px-8 py-3 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632]"
              >
                Confirm Demonstration Booking
              </button>
            </div>
          </div>
        )}

        {step === 'confirmed' && (
          <div className="bg-[#FFFCF8] border border-[#E9D9CB] p-8 sm:p-12 space-y-8 max-w-3xl">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-8 h-8 text-[#C6A16B] shrink-0 mt-1" />
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#8B4E4E]">
                  Demonstration Booking Confirmed · Ref {bookingRef}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#302522]">
                  We Look Forward to Welcoming You, {customerName}
                </h2>
                <p className="text-sm text-[#5C4D48]">
                  This is a demonstration confirmation for client presentation. To send a real inquiry directly to Poomagal Makeover Artist, use the WhatsApp button below.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-[#F8F3ED] border border-[#E9D9CB] text-xs">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#C6A16B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#5C4D48]">Date</p>
                  <p className="font-medium text-[#302522] tabular-nums">{preferredDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C6A16B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#5C4D48]">Time Slot</p>
                  <p className="font-medium text-[#302522]">{selectedSlot}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C6A16B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#5C4D48]">Venue</p>
                  <p className="font-medium text-[#302522]">{eventLocation}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={`https://wa.me/919025323679?text=${encodeURIComponent(
                  `Hello Poomagal Makeover Artist, I would like to inquire about ${selectedService.name} on ${preferredDate} (${selectedSlot}) for ${eventType} at ${eventLocation}. Name: ${customerName}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#302522] text-[#FFFCF8] text-xs font-medium tracking-wide hover:bg-[#463632]"
              >
                <MessageCircle className="w-4 h-4" />
                Send Real Inquiry on WhatsApp
              </a>
              <Link
                to="/shop"
                className="inline-flex items-center justify-center px-6 py-3 border border-[#302522] text-xs font-medium text-[#302522] hover:bg-[#F8F3ED]"
              >
                Browse Beauty Essentials
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
