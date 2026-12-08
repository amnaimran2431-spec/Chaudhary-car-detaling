import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface TransformationStudy {
  id: string;
  label: string;
  image: string;
  beforeCaption: string;
  afterCaption: string;
  metrics: { label: string; value: string }[];
}

const STUDIES: TransformationStudy[] = [
  {
    id: 'paint-gloss',
    label: 'Paint Correction & Ceramic Gloss',
    image: STUDIO_IMAGES.transformationGt,
    beforeCaption: 'Oxidized Clearcoat · Wash Swirls & Dull Haze',
    afterCaption: 'Multi-Stage Corrected · 9H Ceramic Mirror Depth',
    metrics: [
      { label: 'Swirl & Defect Removal', value: '90%+' },
      { label: 'Hydrophobic Contact Angle', value: '115°' },
      { label: 'Gloss Meter Reading', value: '96 GU' },
    ],
  },
  {
    id: 'cabin-revival',
    label: 'Interior Leather & Cabin Restoration',
    image: STUDIO_IMAGES.interiorDetail,
    beforeCaption: 'Weathered Bolsters · Glossy Oil & Crevice Dust',
    afterCaption: 'Steam Sanitized · OEM Matte Nourished Leather',
    metrics: [
      { label: 'Sanitization Steam', value: '140°C' },
      { label: 'Leather Finish', value: 'Matte OEM' },
      { label: 'UV Barrier Shield', value: '12 Months' },
    ],
  },
];

export function BeforeAfterSlider() {
  const [studyId, setStudyId] = useState<string>(STUDIES[0].id);
  const [position, setPosition] = useState<number>(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const activeStudy = STUDIES.find((s) => s.id === studyId) ?? STUDIES[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <section
      aria-labelledby="before-after-heading"
      className="py-20 lg:py-28 bg-[#0B0C0F] border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
              Before &amp; After Transformation
            </p>
            <h2
              id="before-after-heading"
              className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F7] text-balance"
            >
              Inspect the Studio Difference
            </h2>
          </div>

          {/* Interactive Study Switcher */}
          <div
            role="tablist"
            aria-label="Transformation comparison studies"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#14161D] border border-white/10 rounded-sm self-start lg:self-auto"
          >
            {STUDIES.map((study) => {
              const active = study.id === activeStudy.id;
              return (
                <button
                  key={study.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    setStudyId(study.id);
                    setPosition(52);
                  }}
                  className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#C8A45D] text-[#09090B]'
                      : 'text-[#D4D7DD] hover:text-[#F5F5F7]'
                  }`}
                >
                  {study.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-sm border border-white/15 bg-[#08080A] select-none touch-none cursor-ew-resize"
        >
          {/* AFTER Layer (Pristine Mirror Studio Finish) */}
          <div className="absolute inset-0">
            <StudioImage
              src={activeStudy.image}
              alt={`After detailing: ${activeStudy.afterCaption}`}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08080A]/75 via-transparent to-transparent"
            />
          </div>

          {/* BEFORE Layer (Clipped Left Side with Realistic Clearcoat Haze / Swirl Simulation) */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="absolute inset-0"
          >
            <StudioImage
              src={activeStudy.image}
              alt={`Before detailing: ${activeStudy.beforeCaption}`}
              className="w-full h-full object-cover brightness-[0.72] contrast-[0.78] saturate-[0.55] blur-[0.6px]"
            />
            {/* Subtle micro-swirl / oxidation overlay texture */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-45 mix-blend-screen"
              style={{
                backgroundImage:
                  'repeating-radial-gradient(circle at 38% 45%, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 11px), repeating-radial-gradient(circle at 65% 55%, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 14px)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-[#1E1C18]/15 to-transparent"
            />
          </div>

          {/* Before / After Corner Labels */}
          <div className="absolute top-4 left-4 z-10 pointer-events-none bg-[#08080A]/80 backdrop-blur-sm border border-white/15 px-3 py-1.5 rounded-sm">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#D4D7DD]">
              Before
            </p>
            <p className="hidden sm:block text-xs text-[#9398A3] mt-0.5">
              {activeStudy.beforeCaption}
            </p>
          </div>

          <div className="absolute top-4 right-4 z-10 pointer-events-none bg-[#08080A]/80 backdrop-blur-sm border border-[#C8A45D]/40 px-3 py-1.5 rounded-sm text-right">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F0D797]">
              After
            </p>
            <p className="hidden sm:block text-xs text-[#D4D7DD] mt-0.5">
              {activeStudy.afterCaption}
            </p>
          </div>

          {/* Hairline Metallic Gold Divider & Handle */}
          <div
            style={{ left: `${position}%` }}
            className="absolute inset-y-0 z-20 -translate-x-1/2 pointer-events-none flex flex-col items-center justify-center"
          >
            <div className="w-[2px] h-full bg-gradient-to-b from-[#C8A45D]/30 via-[#F0D797] to-[#C8A45D]/30 shadow-[0_0_18px_rgba(200,164,93,0.65)]" />
            <div className="absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0D0E12] border-2 border-[#E5C983] text-[#F0D797] flex items-center justify-center shadow-lg">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>

          {/* Keyboard-accessible range control */}
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label="Before and after transformation comparison slider"
            className="sr-only"
          />
        </div>

        {/* Study Readout Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-6">
          {activeStudy.metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex items-baseline justify-between border-b sm:border-b-0 sm:border-r last:border-0 border-white/10 pb-3 sm:pb-0 sm:pr-6"
            >
              <span className="text-xs text-[#9398A3]">{metric.label}</span>
              <span className="font-mono tabular-nums text-base font-medium text-[#F0D797]">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
