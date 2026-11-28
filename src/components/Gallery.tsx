import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

interface GalleryProps {
  onSelectInspiration: (serviceTitle: string) => void;
}

export function Gallery({ onSelectInspiration }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section id="galeria" className="bg-white border-b border-[#2A1E1B]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E354A] mb-2">
              Portfólio &amp; Vitrine
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1E1B]">
              Galeria de Criações
            </h2>
          </div>
          <p className="text-sm text-[#594843] max-w-md">
            Clique em qualquer foto para ampliar os detalhes ou usar como referência para a sua
            próxima encomenda.
          </p>
        </div>

        {/* Curated Editorial Masonry/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative overflow-hidden rounded-sm bg-[#F3EFEA] text-left cursor-pointer ${
                idx === 0 ? 'md:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
              }`}
            >
              <SafeImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#2A1E1B]/80 via-[#2A1E1B]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#2A1E1B] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs text-white/80 mb-1">{item.category}</p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/85 mt-1 line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#2A1E1B]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={handleClose}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF8F6] rounded-sm overflow-hidden border border-white/15 grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar ampliação"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white/95 text-[#2A1E1B] hover:bg-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 bg-[#F3EFEA] aspect-[4/3] md:aspect-auto md:min-h-[420px] relative">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto anterior"
                  className="w-10 h-10 rounded-full bg-white/95 text-[#2A1E1B] hover:bg-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próxima foto"
                  className="w-10 h-10 rounded-full bg-white/95 text-[#2A1E1B] hover:bg-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#8E354A] mb-2">{selectedItem.category}</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E1B]">
                  {selectedItem.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#594843]">
                  {selectedItem.subtitle}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#2A1E1B]/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedItem.serviceName;
                    handleClose();
                    onSelectInspiration(target);
                  }}
                  className="w-full py-3 px-5 text-sm font-medium text-white bg-[#8E354A] hover:bg-[#712638] rounded-sm transition-colors cursor-pointer"
                >
                  Solicitar neste estilo
                </button>
                <p className="text-xs text-center text-[#594843]">
                  Atendimento para Pinhalzinho e região
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
