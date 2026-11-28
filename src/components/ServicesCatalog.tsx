import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  BAKERY_SERVICES,
  SERVICE_CATEGORIES,
  buildWhatsAppUrl,
  type BakeryService,
  type ServiceCategory,
} from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface ServicesCatalogProps {
  onSelectServiceForOrder: (serviceName: string) => void;
}

function EditorialServiceVisual({ type, title }: { type: 'cake' | 'home' | 'ready'; title: string }) {
  return (
    <div className="w-full h-full bg-[#F3EFEA] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      <div className="w-16 h-16 rounded-full border border-[#A67C52]/35 flex items-center justify-center mb-4 text-[#8E354A]">
        {type === 'home' ? (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path
              d="M5 14C5 9.5 9 6 14 6C19 6 23 9.5 23 14"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            <path
              d="M6 14H22L20.5 22H7.5L6 14Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <path
              d="M11 10.5C12.2 11.5 13 11.5 14 10.5C15 9.5 15.8 9.5 17 10.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.35" />
            <path
              d="M14 9V14L17.5 16"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M9 24H19" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <p className="font-display text-2xl font-semibold text-[#2A1E1B]">{title}</p>
      <p className="mt-1.5 text-xs tracking-wide text-[#594843]">
        {type === 'ready' ? 'Disponível na loja até às 19:00' : 'Receitas frescas de forno diário'}
      </p>
    </div>
  );
}

export function ServicesCatalog({ onSelectServiceForOrder }: ServicesCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');

  const filteredServices: BakeryService[] =
    activeCategory === 'todos'
      ? BAKERY_SERVICES
      : BAKERY_SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="cardapio" className="bg-[#FAF8F6] border-b border-[#2A1E1B]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Section Header + Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E354A] mb-2">
              Cardápio &amp; Serviços
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1E1B] text-balance">
              Criações artesanais para celebrar ou saborear hoje
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filtrar serviços por categoria"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EFEA] rounded-sm border border-[#2A1E1B]/8"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#2A1E1B] text-white'
                      : 'text-[#594843] hover:text-[#2A1E1B]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-[#2A1E1B]/10 rounded-sm overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* Visual Frame */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3EFEA] border-b border-[#2A1E1B]/8">
                {service.image ? (
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt || service.name}
                    fallbackTitle={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <EditorialServiceVisual
                    type={service.illustrationType || 'cake'}
                    title={service.name}
                  />
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-medium text-[#8E354A] mb-1.5">
                  {service.categoryLabel}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#2A1E1B]">
                  {service.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#594843]">
                  {service.description}
                </p>

                {/* Highlights */}
                <ul className="mt-5 pt-4 border-t border-[#2A1E1B]/8 space-y-1.5 text-xs text-[#594843] flex-1">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#A67C52] shrink-0" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-[#2A1E1B]/8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForOrder(service.name)}
                    className="px-4 py-2 text-xs font-medium text-white bg-[#8E354A] hover:bg-[#712638] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Solicitar Orçamento
                  </button>
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#2A1E1B] hover:text-[#8E354A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
