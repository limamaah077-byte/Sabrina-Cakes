import { ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '../data/bakeryData';

export function Testimonials() {
  return (
    <section id="avaliacoes" className="bg-[#F3EFEA] border-b border-[#2A1E1B]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E354A] mb-2">
              Prova Social
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1E1B]">
              Aprovada por quem celebra em Pinhalzinho
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-left md:text-right">
              <div className="flex items-center md:justify-end gap-1.5">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-4 h-4 fill-[#A67C52] text-[#A67C52]"
                    />
                  ))}
                </div>
                <span className="text-base font-semibold text-[#2A1E1B] tabular-nums">
                  {BUSINESS_INFO.rating}
                </span>
              </div>
              <p className="text-xs text-[#594843] mt-0.5 tabular-nums">
                Baseado em {BUSINESS_INFO.reviewCount} avaliações no Google
              </p>
            </div>

            <a
              href={BUSINESS_INFO.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#2A1E1B] bg-white border border-[#2A1E1B]/15 hover:border-[#8E354A] hover:text-[#8E354A] rounded-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>Avaliar no Google</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#2A1E1B]/10 rounded-sm p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} de 5 estrelas`}>
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star
                        key={index}
                        className="w-3.5 h-3.5 fill-[#A67C52] text-[#A67C52]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#594843]">{item.serviceOrdered}</span>
                </div>

                <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#2A1E1B]">
                  “{item.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#2A1E1B]/8">
                <p className="text-sm font-semibold text-[#2A1E1B]">{item.name}</p>
                <p className="text-xs text-[#594843] mt-0.5">{item.context}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
