import React from 'react';
import { STORE_INFO } from '../data/seed';
import { ReviewSlot } from '../types/store';

interface AboutAndTestimonialsProps {
  reviews: ReviewSlot[];
  googlePlaceId: string;
  onKnowStore: () => void;
  onConfigureGoogle: () => void;
}

export const AboutAndTestimonials: React.FC<AboutAndTestimonialsProps> = ({
  reviews,
  googlePlaceId,
  onKnowStore,
  onConfigureGoogle,
}) => {
  const visibleReviews = reviews.slice(0, 2);

  return (
    <section
      aria-label="Sobre nós e avaliações de clientes"
      className="w-full bg-white py-12 lg:py-14"
    >
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Sobre Nós + Warehouse Photo */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-6 flex flex-col justify-between">
              <div>
                <h2 className="font-display font-extrabold text-xl tracking-wide text-[#061F49] uppercase mb-3">
                  Sobre Nós
                </h2>
                <p className="text-[13px] text-neutral-700 leading-relaxed mb-3">
                  {STORE_INFO.purpose}
                </p>
                <p className="text-[13px] text-neutral-700 leading-relaxed">
                  {STORE_INFO.aboutParagraphTwo}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={onKnowStore}
                  className="bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-[11px] tracking-wider uppercase px-5 py-2.5 rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F58220]"
                >
                  Conheça Nossa Loja
                </button>
              </div>
            </div>

            <div className="sm:col-span-6 h-full">
              <div className="w-full h-[280px] sm:h-[300px] rounded-md overflow-hidden border border-neutral-200 bg-[#061F49] relative">
                <video
                  className="w-full h-full object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  poster={STORE_INFO.storePhotoUrl}
                  aria-label="Tour pelo local de trabalho do Depósito Baratão"
                >
                  <source src={STORE_INFO.storeTourVideoUrl} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>

          {/* Right Column: O Que Nossos Clientes Dizem */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="font-display font-extrabold text-xl tracking-wide text-[#061F49] uppercase">
                  O Que Nossos Clientes Dizem
                </h2>
                {googlePlaceId ? (
                  <a
                    href={`https://search.google.com/local/reviews?placeid=${encodeURIComponent(
                      googlePlaceId,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#F58220] hover:underline whitespace-nowrap"
                  >
                    Ver no Google →
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onConfigureGoogle}
                    className="text-xs font-semibold text-[#061F49]/70 hover:text-[#F58220] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Integrar Google →
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {visibleReviews.map((review) => (
                  <article
                    key={review.id}
                    className="border border-neutral-200/90 rounded-md p-5 bg-white flex flex-col justify-between min-h-[168px]"
                  >
                    <div>
                      <span
                        className="font-display font-extrabold text-4xl leading-none text-[#061F49] block mb-2 select-none"
                        aria-hidden="true"
                      >
                        “
                      </span>
                      <p className="text-[13px] text-neutral-700 leading-relaxed">
                        {review.quote}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-neutral-100">
                      <p className="font-display font-bold text-xs text-[#061F49]">
                        {review.author}
                      </p>
                      <p className="text-[11px] text-neutral-500 mt-0.5">{review.source}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Pagination Indicator Dots matching reference */}
            <div className="flex items-center justify-center gap-2 mt-4" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F58220]" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
