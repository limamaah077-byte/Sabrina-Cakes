import { useState, useEffect, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { BAKERY_SERVICES, BUSINESS_INFO, buildWhatsAppUrl } from '../data/bakeryData';

interface ContactAndOrderProps {
  preselectedService: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export function ContactAndOrder({ preselectedService }: ContactAndOrderProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || 'Bolos Personalizados');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmittedSummary(null);
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Informe um WhatsApp ou telefone válido com DDD.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Selecione o tipo de serviço.';
    }
    if (message.trim().length < 8) {
      nextErrors.message = 'Descreva brevemente o sabor, tamanho ou ideia desejada.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const dateText = eventDate ? `Data prevista: ${eventDate}. ` : '';
    const fullSummary = `Olá Sabrina Cakes! Meu nome é ${name.trim()} (${phone.trim()}). Gostaria de solicitar orçamento para: ${service}. ${dateText}Detalhes: ${message.trim()}`;
    setSubmittedSummary(fullSummary);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Sabrina Cakes — Confeitaria Artesanal em Pinhalzinho',
      text: `${BUSINESS_INFO.tagline} ${BUSINESS_INFO.subtagline} Endereço: ${BUSINESS_INFO.fullAddress}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareFeedback('Link compartilhado!');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `Sabrina Cakes — ${BUSINESS_INFO.fullAddress} · WhatsApp: ${BUSINESS_INFO.phoneDisplay} · ${window.location.href}`
        );
        setShareFeedback('Informações copiadas!');
      }
    } catch {
      setShareFeedback('Copiado para compartilhar!');
    }

    setTimeout(() => setShareFeedback(null), 3000);
  };

  return (
    <section id="contato" className="bg-[#FAF8F6]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Location, Hours & Direct Actions */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E354A] mb-2">
              Contato &amp; Localização
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2A1E1B] text-balance">
              Visite nossa confeitaria ou faça seu pedido
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#594843]">
              Atendemos encomendas personalizadas e retiradas de bolos a pronta entrega e doces de
              vitrine diretamente no Centro de Pinhalzinho.
            </p>

            {/* Structured Info List */}
            <div className="mt-8 space-y-5 border-t border-[#2A1E1B]/10 pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8E354A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#594843]">Endereço</p>
                  <p className="text-sm sm:text-base font-medium text-[#2A1E1B] mt-0.5">
                    {BUSINESS_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-[#594843]">{BUSINESS_INFO.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#8E354A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#594843]">Horário de Funcionamento</p>
                  <p className="text-sm sm:text-base font-medium text-[#2A1E1B] mt-0.5">
                    {BUSINESS_INFO.hoursStatus} · {BUSINESS_INFO.closingTime}
                  </p>
                  <p className="text-xs text-[#594843] mt-0.5">
                    Consulte disponibilidade de pronta entrega pelo WhatsApp
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8E354A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#594843]">Telefone &amp; WhatsApp</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-sm sm:text-base font-medium text-[#2A1E1B] hover:text-[#8E354A] transition-colors tabular-nums mt-0.5 inline-block"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Utility Action Buttons: Rotas, Ligar, Compartilhar */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#2A1E1B] hover:bg-[#3f2e29] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Ver Rotas</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#2A1E1B] bg-white border border-[#2A1E1B]/15 hover:border-[#8E354A] hover:text-[#8E354A] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Ligar Agora</span>
              </a>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#2A1E1B] bg-white border border-[#2A1E1B]/15 hover:border-[#8E354A] hover:text-[#8E354A] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>{shareFeedback || 'Compartilhar'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Functional Order & Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#2A1E1B]/10 rounded-sm p-6 sm:p-10">
              {submittedSummary ? (
                <div className="py-6">
                  <div className="w-12 h-12 rounded-full bg-[#F3EFEA] text-[#8E354A] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E1B]">
                    Solicitação preparada com sucesso
                  </h3>
                  <p className="mt-2 text-sm text-[#594843]">
                    Conclua o envio direto para o nosso WhatsApp para confirmar disponibilidade de
                    data, sabores e valores com a equipe Sabrina Cakes.
                  </p>

                  <div className="mt-6 p-4 bg-[#FAF8F6] border border-[#2A1E1B]/10 rounded-sm text-sm text-[#2A1E1B] leading-relaxed">
                    {submittedSummary}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={buildWhatsAppUrl(submittedSummary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#8E354A] hover:bg-[#712638] rounded-sm transition-colors whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Enviar pelo WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSummary(null);
                        setName('');
                        setPhone('');
                        setEventDate('');
                        setMessage('');
                      }}
                      className="px-4 py-3 text-sm font-medium text-[#594843] hover:text-[#2A1E1B] transition-colors cursor-pointer"
                    >
                      Fazer outra solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-7">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E1B]">
                      Solicitar Orçamento ou Reserva
                    </h3>
                    <p className="text-sm text-[#594843] mt-1">
                      Preencha os dados abaixo para gerar seu pedido direto para nossa confeitaria.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="order-name"
                        className="block text-xs font-medium text-[#2A1E1B] mb-1.5"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Seu nome"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F6] border border-[#2A1E1B]/15 rounded-sm text-[#2A1E1B] placeholder:text-[#594843]/60 focus:border-[#8E354A] focus:bg-white transition-colors"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#8E354A]" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs font-medium text-[#2A1E1B] mb-1.5"
                      >
                        WhatsApp / Telefone *
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="(11) 99999-9999"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F6] border border-[#2A1E1B]/15 rounded-sm text-[#2A1E1B] placeholder:text-[#594843]/60 focus:border-[#8E354A] focus:bg-white transition-colors tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#8E354A]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="order-service"
                        className="block text-xs font-medium text-[#2A1E1B] mb-1.5"
                      >
                        O que você procura? *
                      </label>
                      <select
                        id="order-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F6] border border-[#2A1E1B]/15 rounded-sm text-[#2A1E1B] focus:border-[#8E354A] focus:bg-white transition-colors"
                      >
                        {BAKERY_SERVICES.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="order-date"
                        className="block text-xs font-medium text-[#2A1E1B] mb-1.5"
                      >
                        Data do evento ou retirada
                      </label>
                      <input
                        id="order-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F6] border border-[#2A1E1B]/15 rounded-sm text-[#2A1E1B] focus:border-[#8E354A] focus:bg-white transition-colors tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="order-message"
                      className="block text-xs font-medium text-[#2A1E1B] mb-1.5"
                    >
                      Sabores, quantidade de pessoas ou detalhes *
                    </label>
                    <textarea
                      id="order-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Ex.: Bolo para 25 pessoas, massa branca com ninho e morangos, ou reserva de bolo de cenoura para hoje..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F6] border border-[#2A1E1B]/15 rounded-sm text-[#2A1E1B] placeholder:text-[#594843]/60 focus:border-[#8E354A] focus:bg-white transition-colors resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#8E354A]" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-white bg-[#8E354A] hover:bg-[#712638] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Preparar Pedido</span>
                    </button>
                    <span className="text-xs text-[#594843]">
                      Retorno rápido via WhatsApp {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
