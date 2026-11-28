import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/bakeryData';

export function WhatsAppButton() {
  const url = buildWhatsAppUrl(
    'Olá Sabrina Cakes! Gostaria de consultar bolos e doces disponíveis.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Sabrina Cakes pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#1F6B43] hover:bg-[#175534] text-white shadow-lg transition-transform duration-150 hover:scale-[1.03]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-xs sm:text-sm font-medium whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
