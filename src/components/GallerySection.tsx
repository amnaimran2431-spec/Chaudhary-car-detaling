import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const navigateLightbox = (dir: -1 | 1) => {
    if (!lightboxItem) return;
    const idx = filteredItems.findIndex((item) => item.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#08080A] border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
              Our Gallery
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F7]">
              Studio Craft in Focus
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Gallery category filters"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#111216] border border-white/10 rounded-sm"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#C8A45D] text-[#09090B] font-semibold'
                      : 'text-[#D4D7DD] hover:text-[#F5F5F7] hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredItems.map((item) => {
            const colSpan =
              selectedCategory === 'All' && item.aspect === 'wide'
                ? 'md:col-span-8'
                : selectedCategory === 'All'
                  ? 'md:col-span-4'
                  : 'md:col-span-6';

            return (
              <motion.figure
                layout
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpan} group relative rounded-sm overflow-hidden border border-white/10 bg-[#111216]`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A45D]"
                >
                  <div className="relative h-[280px] sm:h-[340px] w-full overflow-hidden">
                    <StudioImage
                      src={item.image}
                      alt={`${item.title} — ${item.category}`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#08080A]/90 via-[#08080A]/20 to-transparent"
                    />
                    <span className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-[#08080A]/75 border border-white/15 text-[#D4D7DD] group-hover:text-[#F0D797] group-hover:border-[#C8A45D]/60 flex items-center justify-center transition-colors">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-xs font-medium tracking-wider uppercase text-[#E5C983]">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#D4D7DD] line-clamp-2">
                      {item.caption}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#111216] border border-white/15 rounded-sm overflow-hidden"
            >
              <button
                type="button"
                aria-label="Close gallery viewer"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-sm bg-[#08080A]/80 border border-white/15 text-[#F5F5F7] hover:border-[#C8A45D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[16/10] bg-[#08080A]">
                <StudioImage
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous gallery photo"
                      onClick={() => navigateLightbox(-1)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#08080A]/80 border border-white/15 text-[#F5F5F7] hover:border-[#C8A45D] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next gallery photo"
                      onClick={() => navigateLightbox(1)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-[#08080A]/80 border border-white/15 text-[#F5F5F7] hover:border-[#C8A45D] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10">
                <div>
                  <p className="text-xs font-medium tracking-wider uppercase text-[#C8A45D]">
                    {lightboxItem.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7]">
                    {lightboxItem.title}
                  </h3>
                </div>
                <p className="text-sm text-[#9398A3] max-w-md">{lightboxItem.caption}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
