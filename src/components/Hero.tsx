import { ArrowRight, MapPin, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOrderClick: () => void;
}

export function Hero({ onOrderClick }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative bg-[#FAF8F6] border-b border-[#2A1E1B]/10 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#594843] mb-6">
              <span className="inline-flex items-center gap-1 text-[#2A1E1B]">
                <Star className="w-3.5 h-3.5 fill-[#A67C52] text-[#A67C52]" aria-hidden="true" />
                <span className="tabular-nums font-semibold">{BUSINESS_INFO.rating}</span>
                <span>({BUSINESS_INFO.reviewCount} avaliações)</span>
              </span>
              <span aria-hidden="true" className="text-[#2A1E1B]/30">·</span>
              <span>Confeitaria Artesanal</span>
              <span aria-hidden="true" className="text-[#2A1E1B]/30">·</span>
              <span>{BUSINESS_INFO.hoursStatus} até 19:00</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,4.4vw,4.15rem)] leading-[1.06] font-semibold tracking-tight text-[#2A1E1B] text-balance">
              Festa de Aniversário é Aqui.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#594843] max-w-xl">
              Na Sabrina Cakes, cada celebração ganha sabor inesquecível com bolos personalizados,
              docinhos finos, tortas cremosas e opções à pronta entrega no Centro de Pinhalzinho.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOrderClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-white bg-[#8E354A] hover:bg-[#712638] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Solicitar Encomenda</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#cardapio"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#2A1E1B] hover:text-[#8E354A] border-b border-[#2A1E1B]/30 hover:border-[#8E354A] transition-colors whitespace-nowrap shrink-0"
              >
                Explorar Cardápio
              </a>
            </div>

            {/* Quiet Location & Contact Metadata Strip */}
            <div className="mt-12 pt-7 border-t border-[#2A1E1B]/10 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
              <div>
                <span className="block text-xs text-[#594843] mb-1">Ateliê &amp; Loja</span>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-1.5 font-medium text-[#2A1E1B] hover:text-[#8E354A] transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#8E354A]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.addressLine1}, Pinhalzinho – SP</span>
                </a>
              </div>
              <div>
                <span className="block text-xs text-[#594843] mb-1">Atendimento Direto</span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-medium text-[#2A1E1B] hover:text-[#8E354A] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <span className="block text-xs text-[#594843] mt-0.5">
                  Bolos a pronta entrega até às 19:00
                </span>
              </div>
            </div>
          </div>

          {/* Right Photographic Focal Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px] overflow-hidden rounded-sm bg-[#F3EFEA]">
              <SafeImage
                src="/src/assets/images/hero_sabrina_cake_1795882687142.jpg"
                alt="Bolo artesanal festivo da Sabrina Cakes com buttercream claro, amoras, figos frescos e toque dourado"
                loading="eager"
                fallbackTitle="Sabrina Cakes — Pinhalzinho"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A1E1B]/35 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <p className="text-xs sm:text-sm font-medium tracking-wide drop-shadow-sm">
                  Bolos Festivos · Pronta Entrega · Confeitaria Fina
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
