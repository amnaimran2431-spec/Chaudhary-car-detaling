import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SERVICES, STUDIO_IMAGES, STUDIO_INFO, buildWhatsAppUrl } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface FinalCtaFooterProps {
  onBookClick: () => void;
  onSelectService: (serviceTitle: string) => void;
}

export function FinalCtaFooter({ onBookClick, onSelectService }: FinalCtaFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* 10. Final Call To Action */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-[#08080A] border-t border-white/10">
        <div className="absolute inset-0">
          <StudioImage
            src={STUDIO_IMAGES.transformationGt}
            alt="Ceramic coated black grand tourer in Chaudhary Detailing Center studio"
            className="w-full h-full object-cover opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/75 to-[#08080A]/85"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 text-center">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A45D]">
            Chaudhary Detailing Center · Lahore
          </p>
          <h2 className="mt-4 mx-auto max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-[#F5F5F7] text-balance">
            LET YOUR CAR EXPERIENCE{' '}
            <span className="text-gold-metallic">TRUE PERFECTION.</span>
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-sm sm:text-base text-[#D4D7DD]">
            Reserve your studio bay in Gulshan-e-Ravi for swirl-free paint correction, ceramic
            protection, and interior restoration.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2.5 px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-sm btn-gold-metallic transition-transform duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              BOOK YOUR DETAILING NOW
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="bg-[#060608] border-t border-white/10 pt-16 pb-10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <a href="#home" className="inline-flex items-center gap-3">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="text-[#C8A45D]"
                >
                  <path
                    d="M32 8L54 20.5V43.5L32 56L10 43.5V20.5L32 8Z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M38 24C34.8 21.5 29.2 22 26 25.5C22.8 29 22.8 35 26 38.5C29.2 42 34.8 42.5 38 40"
                    stroke="#F0D797"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-display text-base font-semibold tracking-wide text-[#F5F5F7]">
                  {STUDIO_INFO.name}
                </span>
              </a>
              <p className="text-sm text-[#9398A3] leading-relaxed max-w-sm">
                Dedicated luxury automotive detailing, ceramic coating, paint correction, and
                interior restoration destination in Lahore.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl('Hello Chaudhary Detailing Center, I have an inquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-sm border border-white/15 text-[#D4D7DD] hover:border-[#C8A45D] hover:text-[#F0D797] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  WhatsApp
                </a>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-sm border border-white/15 text-[#D4D7DD] hover:border-[#C8A45D] hover:text-[#F0D797] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C8A45D]" />
                  Call Studio
                </a>
                <a
                  href={STUDIO_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-sm border border-white/15 text-[#D4D7DD] hover:border-[#C8A45D] hover:text-[#F0D797] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C8A45D]" />
                  Google Maps
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F7] mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[#9398A3]">
                <li>
                  <a href="#home" className="hover:text-[#F0D797] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F0D797] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#F0D797] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#F0D797] transition-colors">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F0D797] transition-colors">
                    Contact &amp; Map
                  </a>
                </li>
              </ul>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F7] mb-4">
                Detailing Services
              </h3>
              <ul className="grid grid-cols-1 gap-2 text-sm text-[#9398A3]">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="text-left hover:text-[#F0D797] transition-colors cursor-pointer"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F7] mb-4">
                Studio Address
              </h3>
              <p className="text-sm text-[#D4D7DD] leading-relaxed">{STUDIO_INFO.address}</p>
              <p className="mt-4 text-xs text-[#9398A3]">Appointments &amp; Inquiries</p>
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-block mt-1 font-mono tabular-nums text-base font-medium text-[#F0D797] hover:underline"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9398A3]">
            <p>
              &copy; {currentYear} {STUDIO_INFO.name}. All rights reserved.
            </p>
            <p>4-C, Urdu Nagar, Gulshan-e-Ravi · Lahore, Pakistan</p>
          </div>
        </div>
      </footer>
    </>
  );
}
