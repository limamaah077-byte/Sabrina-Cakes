import { MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/bakeryData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2A1E1B] text-[#FAF8F6]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="font-display text-3xl font-semibold tracking-tight text-white"
            >
              Sabrina Cakes
            </a>
            <p className="mt-3 text-sm leading-relaxed text-white/75 max-w-sm">
              Confeitaria artesanal em Pinhalzinho – SP. Bolos personalizados, bolos festivos,
              bolo de cenoura, docinhos para festa e cheesecakes preparados com dedicação.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs text-white/85">
              <Star className="w-3.5 h-3.5 fill-[#A67C52] text-[#A67C52]" aria-hidden="true" />
              <span className="tabular-nums font-medium">{BUSINESS_INFO.rating}</span>
              <span className="text-white/50">·</span>
              <span>{BUSINESS_INFO.reviewCount} avaliações no Google</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-wider uppercase text-white/60 mb-4">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  Sobre a Confeitaria
                </a>
              </li>
              <li>
                <a href="#cardapio" className="hover:text-white transition-colors">
                  Cardápio &amp; Serviços
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-white transition-colors">
                  Galeria de Fotos
                </a>
              </li>
              <li>
                <a href="#avaliacoes" className="hover:text-white transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-white transition-colors">
                  Encomendas &amp; Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-medium tracking-wider uppercase text-white/60 mb-4">
              Atendimento &amp; Endereço
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A67C52] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A67C52] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#A67C52] shrink-0" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl('Olá Sabrina Cakes! Vim pelo site e gostaria de fazer um pedido.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Atendimento pelo WhatsApp
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-white/60">
              {BUSINESS_INFO.hoursStatus} · {BUSINESS_INFO.closingTime}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {year} Sabrina Cakes · Confeitaria Artesanal. Todos os direitos reservados.</p>
          <p>Centro, Pinhalzinho – SP</p>
        </div>
      </div>
    </footer>
  );
}
