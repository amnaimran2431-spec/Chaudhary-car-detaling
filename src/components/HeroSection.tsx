import { motion } from 'motion/react';
import { ArrowDownRight, CalendarCheck } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[92svh] flex items-end lg:items-center pt-24 pb-14 lg:pb-20 overflow-hidden bg-[#08080A]"
    >
      {/* Full-Screen Cinematic Studio Background */}
      <div className="absolute inset-0">
        <StudioImage
          src={STUDIO_IMAGES.heroStudio}
          alt="Obsidian black luxury sports coupe inside Chaudhary Detailing Center studio"
          loading="eager"
          className="w-full h-full object-cover object-center lg:object-[70%_center]"
        />
        {/* Measured scrims ensuring >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08080A]/95 via-[#08080A]/70 to-[#08080A]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-transparent to-[#08080A]/60"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#D4D7DD] mb-4"
          >
            Gulshan-e-Ravi · Lahore · {STUDIO_INFO.phoneDisplay}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(2.25rem,4.5vw,4.15rem)] font-bold leading-[1.06] tracking-tight text-[#F5F5F7] text-balance"
          >
            YOUR CAR. OUR PASSION.{' '}
            <span className="text-gold-metallic block sm:inline">PERFECTION.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base sm:text-lg leading-relaxed text-[#D4D7DD] max-w-xl"
          >
            Premium Car Detailing, Protection &amp; Restoration — Experience Excellence at
            Chaudhary Detailing Center.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider rounded-sm btn-gold-metallic transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0D797]"
            >
              <CalendarCheck className="w-4 h-4" />
              BOOK YOUR APPOINTMENT
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider rounded-sm border border-white/25 bg-[#0D0E12]/70 text-[#F5F5F7] hover:border-[#C8A45D] hover:text-[#F0D797] backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A45D]"
            >
              EXPLORE OUR SERVICES
              <ArrowDownRight className="w-4 h-4 text-[#C8A45D]" />
            </a>
          </motion.div>

          {/* Studio Craft Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-12 pt-7 border-t border-white/10 grid grid-cols-3 gap-6 max-w-lg"
          >
            <div>
              <p className="font-mono tabular-nums text-lg sm:text-xl font-medium text-[#F0D797]">
                9H SiO2
              </p>
              <p className="mt-1 text-xs text-[#9398A3]">Ceramic Armor</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-lg sm:text-xl font-medium text-[#F5F5F7]">
                CRI-95
              </p>
              <p className="mt-1 text-xs text-[#9398A3]">Defect Inspection</p>
            </div>
            <div>
              <p className="font-mono tabular-nums text-lg sm:text-xl font-medium text-[#F5F5F7]">
                8 Stages
              </p>
              <p className="mt-1 text-xs text-[#9398A3]">Bespoke Care</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
