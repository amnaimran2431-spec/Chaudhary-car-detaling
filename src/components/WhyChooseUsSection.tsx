import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/studioData';

export function WhyChooseUsSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#0B0C0F] border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Lead */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F7] text-balance">
              The Chaudhary Detailing Standard
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#9398A3] leading-relaxed">
              Every appointment is built around unhurried studio discipline, transparent surface
              reporting, and materials trusted by international detailing houses.
            </p>
          </div>

          {/* Right 5-Pillar Architectural List */}
          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {WHY_CHOOSE_US.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline group"
              >
                <div className="sm:col-span-1 font-mono tabular-nums text-sm font-medium text-[#C8A45D]">
                  {pillar.index}
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-lg font-semibold text-[#F5F5F7] group-hover:text-[#F0D797] transition-colors duration-150">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#C8A45D]/90">{pillar.summary}</p>
                </div>
                <div className="sm:col-span-7">
                  <p className="text-sm sm:text-base text-[#9398A3] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
