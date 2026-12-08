import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, Clock, Shield, X } from 'lucide-react';
import { SERVICES, ServiceItem, buildWhatsAppUrl } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeService]);

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#08080A] border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
              Our Premium Services
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F7] text-balance">
              Tailored Restoration, Protection &amp; Studio Detailing
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#9398A3] max-w-md leading-relaxed">
            Eight specialized automotive care disciplines engineered to restore factory brilliance
            and shield your vehicle inside and out.
          </p>
        </div>

        {/* 8-Service Editorial Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between bg-[#111216] border border-white/10 hover:border-[#C8A45D]/45 rounded-sm overflow-hidden transition-colors duration-200"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0C0F]">
                  <StudioImage
                    src={service.image}
                    alt={`${service.title} at Chaudhary Detailing Center`}
                    objectPosition={service.imagePosition}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111216] via-[#111216]/20 to-transparent"
                  />
                  <span className="absolute top-3.5 left-4 font-mono tabular-nums text-xs font-medium tracking-wider text-[#F0D797]">
                    {service.index}
                  </span>
                </div>

                <div className="p-6 pb-4">
                  <p className="text-xs text-[#9398A3] mb-2">
                    <span>{service.category}</span>
                    <span aria-hidden="true" className="mx-2 text-white/25">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#D4D7DD]">{service.duration}</span>
                  </p>

                  <h3 className="font-display text-lg font-semibold text-[#F5F5F7] group-hover:text-[#F0D797] transition-colors duration-150">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9398A3]">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E5C983] hover:text-[#F8E7BA] transition-colors cursor-pointer py-1.5 whitespace-nowrap"
                >
                  Service Details
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.title)}
                  className="text-xs font-medium text-[#D4D7DD] hover:text-[#F5F5F7] underline underline-offset-4 decoration-white/25 hover:decoration-[#C8A45D] transition-colors cursor-pointer py-1.5 whitespace-nowrap"
                >
                  Book
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#111216] border border-white/15 rounded-sm overflow-hidden my-auto max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setActiveService(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-sm bg-[#08080A]/80 border border-white/15 text-[#F5F5F7] hover:border-[#C8A45D] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 relative min-h-[220px] bg-[#08080A]">
                  <StudioImage
                    src={activeService.image}
                    alt={activeService.title}
                    objectPosition={activeService.imagePosition}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111216] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#111216]/30"
                  />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8">
                  <p className="text-xs font-mono text-[#C8A45D]">
                    {activeService.index} · {activeService.category}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-[#F5F5F7]"
                  >
                    {activeService.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#D4D7DD] leading-relaxed">
                    {activeService.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-5 py-3 border-y border-white/10 text-xs text-[#D4D7DD]">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#C8A45D]" />
                      Bay Time: <strong className="font-mono">{activeService.duration}</strong>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Shield className="w-3.5 h-3.5 text-[#C8A45D]" />
                      Studio Inspected
                    </span>
                  </div>

                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9398A3]">
                      Included Treatments
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {activeService.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D7DD]">
                          <Check className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9398A3]">
                      Studio Process
                    </h4>
                    <ol className="mt-2.5 space-y-1.5 text-xs text-[#9398A3]">
                      {activeService.processSteps.map((step, i) => (
                        <li key={step}>
                          <span className="font-mono text-[#E5C983] mr-2">0{i + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <p className="mt-5 text-xs text-[#9398A3] leading-relaxed">
                    <strong className="text-[#D4D7DD]">Ideal For:</strong>{' '}
                    {activeService.recommendedFor}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const title = activeService.title;
                        setActiveService(null);
                        onSelectServiceForBooking(title);
                      }}
                      className="px-6 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm btn-gold-metallic cursor-pointer whitespace-nowrap"
                    >
                      Book {activeService.title}
                    </button>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Chaudhary Detailing Center, I would like pricing and availability for ${activeService.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 text-xs font-semibold uppercase tracking-wider rounded-sm border border-white/20 text-[#F5F5F7] hover:border-[#C8A45D] transition-colors whitespace-nowrap"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
