import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  DEFAULT_OPENING_HOURS,
  OpeningHourRow,
  SERVICES,
  STUDIO_INFO,
  buildWhatsAppUrl,
} from '../data/studioData';
import { StudioMap } from './StudioMap';

const HOURS_STORAGE_KEY = 'cdc_opening_hours_v1';

interface ContactSectionProps {
  selectedService: string;
}

interface BookingFormState {
  name: string;
  phone: string;
  vehicle: string;
  service: string;
  preferredDate: string;
  notes: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [hours, setHours] = useState<OpeningHourRow[]>(() => {
    try {
      const saved = localStorage.getItem(HOURS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as OpeningHourRow[];
        if (Array.isArray(parsed) && parsed.length === 7) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_OPENING_HOURS;
  });

  const [editingHours, setEditingHours] = useState(false);

  const [form, setForm] = useState<BookingFormState>({
    name: '',
    phone: '',
    vehicle: '',
    service: selectedService || SERVICES[0].title,
    preferredDate: '',
    notes: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setSubmittedBooking(null);
    }
  }, [selectedService]);

  useEffect(() => {
    try {
      localStorage.setItem(HOURS_STORAGE_KEY, JSON.stringify(hours));
    } catch {
      // Ignore storage errors
    }
  }, [hours]);

  const handleHourChange = (id: string, value: string) => {
    setHours((prev) => prev.map((row) => (row.id === id ? { ...row, hours: value } : row)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = form.phone.replace(/[\s-]/g, '');
    if (form.name.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^\+?\d{10,15}$/.test(cleanedPhone)) {
      setFormError('Please enter a valid contact number (e.g. 0322 7200432).');
      return;
    }
    if (form.vehicle.trim().length < 2) {
      setFormError('Please specify your vehicle make and model.');
      return;
    }

    setFormError(null);
    setSubmittedBooking({ ...form });
  };

  const whatsappDirectHref = buildWhatsAppUrl(
    `Hello Chaudhary Detailing Center, I would like to book an appointment.`
  );

  const bookingWhatsAppHref = submittedBooking
    ? buildWhatsAppUrl(
        `Appointment Request — Chaudhary Detailing Center\nName: ${submittedBooking.name}\nPhone: ${submittedBooking.phone}\nVehicle: ${submittedBooking.vehicle}\nService: ${submittedBooking.service}${
          submittedBooking.preferredDate ? `\nPreferred Date: ${submittedBooking.preferredDate}` : ''
        }${submittedBooking.notes ? `\nNotes: ${submittedBooking.notes}` : ''}`
      )
    : whatsappDirectHref;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#0B0C0F] border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
            Contact &amp; Location
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F7] text-balance">
            Visit Our Gulshan-e-Ravi Studio or Reserve Your Bay
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Actions, Address, Map & Editable Opening Hours */}
          <div className="lg:col-span-6 space-y-8">
            {/* Studio Contact Card */}
            <div className="p-6 sm:p-7 bg-[#111216] border border-white/10 rounded-sm space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C8A45D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                    {STUDIO_INFO.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#D4D7DD] leading-relaxed">
                    {STUDIO_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-5 h-5 text-[#C8A45D] shrink-0" />
                <div>
                  <p className="text-xs text-[#9398A3]">Direct Studio Line</p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-mono tabular-nums text-base font-medium text-[#F5F5F7] hover:text-[#F0D797] transition-colors"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm btn-gold-metallic whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>

                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm border border-[#25D366]/45 bg-[#25D366]/10 text-[#D7FBE3] hover:bg-[#25D366]/20 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  WhatsApp
                </a>

                <a
                  href={STUDIO_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-medium rounded-sm border border-white/15 text-[#D4D7DD] hover:border-[#C8A45D] hover:text-[#F0D797] transition-colors whitespace-nowrap"
                >
                  Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9398A3]">
                  Google Maps · Gulshan-e-Ravi, Lahore
                </span>
                <a
                  href={STUDIO_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#E5C983] hover:underline"
                >
                  Open Full Map
                </a>
              </div>
              <StudioMap />
            </div>

            {/* Editable Business Opening Hours */}
            <div className="p-6 sm:p-7 bg-[#111216] border border-white/10 rounded-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#C8A45D]" />
                  <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                    Studio Opening Hours
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  {editingHours && (
                    <button
                      type="button"
                      onClick={() => setHours(DEFAULT_OPENING_HOURS)}
                      className="inline-flex items-center gap-1 text-xs text-[#9398A3] hover:text-[#F5F5F7] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditingHours((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5C983] hover:text-[#F8E7BA] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    {editingHours ? 'Done Editing' : 'Edit Hours'}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/5">
                {hours.map((row) => (
                  <div
                    key={row.id}
                    className="py-2.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-[#D4D7DD] font-medium">{row.day}</span>
                    {editingHours ? (
                      <input
                        type="text"
                        aria-label={`${row.day} opening hours`}
                        value={row.hours}
                        onChange={(e) => handleHourChange(row.id, e.target.value)}
                        className="w-48 px-2.5 py-1 text-xs font-mono text-right bg-[#08080A] border border-white/20 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
                      />
                    ) : (
                      <span className="font-mono tabular-nums text-xs sm:text-sm text-[#9398A3]">
                        {row.hours}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Appointment & Contact Form */}
          <div className="lg:col-span-6 p-6 sm:p-9 bg-[#111216] border border-white/10 rounded-sm">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
              Reserve Your Slot
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]">
              Book Your Detailing Appointment
            </h3>
            <p className="mt-2 text-sm text-[#9398A3]">
              Share your vehicle and preferred service below. Our studio coordinator will confirm
              your bay timing promptly.
            </p>

            {submittedBooking ? (
              <div className="mt-8 p-6 bg-[#08080A] border border-[#C8A45D]/40 rounded-sm space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C8A45D] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-[#F5F5F7]">
                      Appointment Request Ready
                    </h4>
                    <p className="mt-1 text-sm text-[#D4D7DD]">
                      Thank you, <strong>{submittedBooking.name}</strong>. Your request for{' '}
                      <strong className="text-[#F0D797]">{submittedBooking.service}</strong> on{' '}
                      <strong>{submittedBooking.vehicle}</strong> has been prepared.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={bookingWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm btn-gold-metallic whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Booking via WhatsApp
                  </a>

                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm border border-white/20 text-[#F5F5F7] hover:border-[#C8A45D] whitespace-nowrap"
                  >
                    Call {STUDIO_INFO.phoneDisplay}
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedBooking(null)}
                    className="text-xs text-[#9398A3] hover:text-[#F5F5F7] underline underline-offset-4 cursor-pointer"
                  >
                    Edit Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {formError && (
                  <div
                    role="alert"
                    className="px-4 py-3 text-xs font-medium bg-red-950/50 border border-red-500/40 text-red-200 rounded-sm"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#D4D7DD] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] placeholder:text-[#9398A3]/50 focus:border-[#C8A45D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-medium text-[#D4D7DD] mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      placeholder="03XX XXXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] placeholder:text-[#9398A3]/50 focus:border-[#C8A45D] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="booking-vehicle"
                      className="block text-xs font-medium text-[#D4D7DD] mb-2"
                    >
                      Vehicle Make &amp; Model *
                    </label>
                    <input
                      id="booking-vehicle"
                      type="text"
                      required
                      placeholder="e.g. Honda Civic RS / Prado"
                      value={form.vehicle}
                      onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] placeholder:text-[#9398A3]/50 focus:border-[#C8A45D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-[#D4D7DD] mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-medium text-[#D4D7DD] mb-2"
                  >
                    Select Detailing Service
                  </label>
                  <select
                    id="booking-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.index}. {s.title} ({s.duration})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-[#D4D7DD] mb-2"
                  >
                    Paint Condition or Special Requests
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="Mention swirl marks, stains, ceramic package preference, or drop-off time..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] placeholder:text-[#9398A3]/50 focus:border-[#C8A45D] focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-sm btn-gold-metallic transition-transform duration-150 active:scale-[0.99] cursor-pointer"
                  >
                    Confirm Appointment Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
