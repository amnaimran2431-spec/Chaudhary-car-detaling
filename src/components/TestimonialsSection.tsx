import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Edit3, Plus, RotateCcw, Star, Check, X } from 'lucide-react';
import { DEFAULT_TESTIMONIALS, TestimonialItem } from '../data/studioData';

const STORAGE_KEY = 'cdc_testimonials_v1';

export function TestimonialsSection() {
  const [reviews, setReviews] = useState<TestimonialItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as TestimonialItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_TESTIMONIALS;
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TestimonialItem | null>(null);
  const [addingNew, setAddingNew] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }, [reviews]);

  const startEditing = (item: TestimonialItem) => {
    setAddingNew(false);
    setEditingId(item.id);
    setDraft({ ...item });
  };

  const startAddNew = () => {
    setEditingId(null);
    setAddingNew(true);
    setDraft({
      id: `review-${Date.now()}`,
      clientName: '',
      vehicle: '',
      serviceUsed: 'Ceramic Coating',
      rating: 5,
      quote: '',
      isPlaceholder: false,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setAddingNew(false);
    setDraft(null);
  };

  const saveDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const cleaned: TestimonialItem = {
      ...draft,
      clientName: draft.clientName.trim() || 'Verified Studio Client',
      vehicle: draft.vehicle.trim() || 'Luxury Vehicle',
      serviceUsed: draft.serviceUsed.trim() || 'Full Detailing',
      quote:
        draft.quote.trim() ||
        'Sample placeholder — replace with verified client feedback after delivery.',
      isPlaceholder: false,
    };

    if (addingNew) {
      setReviews((prev) => [cleaned, ...prev]);
    } else {
      setReviews((prev) => prev.map((r) => (r.id === cleaned.id ? cleaned : r)));
    }
    cancelEdit();
  };

  const resetPlaceholders = () => {
    setReviews(DEFAULT_TESTIMONIALS);
    cancelEdit();
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-20 lg:py-28 bg-[#08080A] border-t border-white/10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A45D]">
              Client Testimonials
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-tight text-[#F5F5F7] text-balance"
            >
              Editable Studio Review Placeholders
            </h2>
            <p className="mt-3 text-sm text-[#9398A3] leading-relaxed">
              Verified client testimonials can be added or customized directly below and are saved
              automatically in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={startAddNew}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-sm border border-[#C8A45D]/50 text-[#F0D797] hover:bg-[#C8A45D]/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Client Review
            </button>
            <button
              type="button"
              onClick={resetPlaceholders}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-sm border border-white/15 text-[#9398A3] hover:text-[#F5F5F7] hover:border-white/30 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Placeholders
            </button>
          </div>
        </div>

        {/* Add New Review Inline Form */}
        {addingNew && draft && (
          <form
            onSubmit={saveDraft}
            className="mb-8 p-6 bg-[#111216] border border-[#C8A45D]/40 rounded-sm grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div>
              <label className="block text-xs font-medium text-[#D4D7DD] mb-1.5">
                Client Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Tariq Mahmood"
                value={draft.clientName}
                onChange={(e) => setDraft({ ...draft, clientName: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D4D7DD] mb-1.5">Vehicle</label>
              <input
                type="text"
                required
                placeholder="e.g. Mercedes-Benz E-Class"
                value={draft.vehicle}
                onChange={(e) => setDraft({ ...draft, vehicle: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D4D7DD] mb-1.5">
                Service Completed
              </label>
              <input
                type="text"
                required
                value={draft.serviceUsed}
                onChange={(e) => setDraft({ ...draft, serviceUsed: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#D4D7DD] mb-1.5">
                Client Feedback
              </label>
              <textarea
                rows={2}
                required
                placeholder="Write authentic customer review..."
                value={draft.quote}
                onChange={(e) => setDraft({ ...draft, quote: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
            <div className="flex flex-col justify-between gap-3">
              <div>
                <label className="block text-xs font-medium text-[#D4D7DD] mb-1.5">Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      aria-label={`Rate ${num} stars`}
                      onClick={() => setDraft({ ...draft, rating: num })}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          num <= draft.rating ? 'fill-[#C8A45D] text-[#C8A45D]' : 'text-white/20'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-sm btn-gold-metallic cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  Save Review
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm border border-white/15 text-[#D4D7DD] hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => {
            const isEditing = editingId === review.id && draft !== null;

            return (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between p-6 sm:p-7 bg-[#111216] border border-white/10 rounded-sm"
              >
                {isEditing ? (
                  <form onSubmit={saveDraft} className="space-y-3">
                    <input
                      type="text"
                      value={draft.clientName}
                      onChange={(e) => setDraft({ ...draft, clientName: e.target.value })}
                      placeholder="Client Name"
                      className="w-full px-3 py-2 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={draft.vehicle}
                      onChange={(e) => setDraft({ ...draft, vehicle: e.target.value })}
                      placeholder="Vehicle Model"
                      className="w-full px-3 py-2 text-xs bg-[#08080A] border border-white/15 rounded-sm text-[#D4D7DD] focus:border-[#C8A45D] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={draft.serviceUsed}
                      onChange={(e) => setDraft({ ...draft, serviceUsed: e.target.value })}
                      placeholder="Service Completed"
                      className="w-full px-3 py-2 text-xs bg-[#08080A] border border-white/15 rounded-sm text-[#D4D7DD] focus:border-[#C8A45D] focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={draft.quote}
                      onChange={(e) => setDraft({ ...draft, quote: e.target.value })}
                      placeholder="Client review text..."
                      className="w-full px-3 py-2 text-sm bg-[#08080A] border border-white/15 rounded-sm text-[#F5F5F7] focus:border-[#C8A45D] focus:outline-none"
                    />
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setDraft({ ...draft, rating: num })}
                            className="p-0.5 cursor-pointer"
                          >
                            <Star
                              className={`w-3.5 h-3.5 ${
                                num <= draft.rating
                                  ? 'fill-[#C8A45D] text-[#C8A45D]'
                                  : 'text-white/20'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          className="px-3 py-1.5 text-xs font-semibold rounded-sm btn-gold-metallic cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="px-2.5 py-1.5 text-xs text-[#9398A3] hover:text-white cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className={`w-3.5 h-3.5 ${
                                starIdx < review.rating
                                  ? 'fill-[#C8A45D] text-[#C8A45D]'
                                  : 'text-white/15'
                              }`}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => startEditing(review)}
                          className="inline-flex items-center gap-1 text-xs text-[#9398A3] hover:text-[#F0D797] transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                          Edit
                        </button>
                      </div>

                      <p className="text-sm sm:text-base leading-relaxed text-[#D4D7DD]">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10">
                      <p className="font-display text-sm font-semibold text-[#F5F5F7]">
                        {review.clientName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#9398A3]">
                        <span>{review.vehicle}</span>
                        <span aria-hidden="true" className="mx-2 text-white/25">
                          ·
                        </span>
                        <span className="text-[#C8A45D]">{review.serviceUsed}</span>
                      </p>
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
