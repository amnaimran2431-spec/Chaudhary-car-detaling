import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface AboutSectionProps {
  onBookClick: () => void;
}

export function AboutSection({ onBookClick }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0B0C0F] border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
                About Chaudhary Detailing Center
              </p>

              <h2 className="mt-4 font-display text-[clamp(1.85rem,3.2vw,2.9rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F7] text-balance">
                WE DON&apos;T JUST CLEAN CARS.{' '}
                <span className="text-gold-metallic">WE PERFECT THEM.</span>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#D4D7DD]">
                Located in the heart of Gulshan-e-Ravi, Lahore, Chaudhary Detailing Center is a
                dedicated automotive preservation studio built for owners who refuse compromises.
                Every vehicle entering our bay receives surgical surface evaluation, calibrated
                multi-stage correction, and durable protection tailored for Pakistan&apos;s intense
                sun, monsoon dust, and urban driving conditions.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#9398A3]">
                Whether preserving a brand-new delivery with 9H ceramic armor or reviving deep
                obsidian clearcoat dulled by years of improper washing, our specialists treat every
                emblem, leather bolster, and wheel barrel with measured studio discipline.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-mono tabular-nums text-sm font-medium text-[#F0D797]">
                  01 · Studio Bay
                </p>
                <p className="mt-1.5 text-sm text-[#D4D7DD] leading-snug">
                  Dust-controlled lighting &amp; filtered water lines
                </p>
              </div>
              <div>
                <p className="font-mono tabular-nums text-sm font-medium text-[#F0D797]">
                  02 · Safe Chemistry
                </p>
                <p className="mt-1.5 text-sm text-[#D4D7DD] leading-snug">
                  pH-neutral formulas &amp; matte OEM cabin finishes
                </p>
              </div>
              <div>
                <p className="font-mono tabular-nums text-sm font-medium text-[#F0D797]">
                  03 · Lahore Access
                </p>
                <p className="mt-1.5 text-sm text-[#D4D7DD] leading-snug">
                  {STUDIO_INFO.landmark}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase rounded-sm border border-[#C8A45D]/50 text-[#F0D797] hover:bg-[#C8A45D]/10 transition-colors duration-150 cursor-pointer"
              >
                Schedule Studio Inspection
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#9398A3]">
                Direct Desk · <span className="font-mono text-[#D4D7DD]">{STUDIO_INFO.phoneDisplay}</span>
              </span>
            </div>
          </motion.div>

          {/* Right Studio Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] lg:min-h-[480px] rounded-sm overflow-hidden border border-white/10 bg-[#111216] group">
              <StudioImage
                src={STUDIO_IMAGES.paintCorrection}
                alt="Master automotive detailer performing precision paint correction under warm studio inspection lighting"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08080A]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#E5C983]">
                    4-C Urdu Nagar · Gulshan-e-Ravi
                  </p>
                  <p className="mt-1 text-sm text-[#F5F5F7]">
                    Precision rotary &amp; dual-action finishing under calibrated CRI-95 lighting.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
