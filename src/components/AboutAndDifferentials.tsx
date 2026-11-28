import { DIFFERENTIALS } from '../data/bakeryData';
import { SafeImage } from './SafeImage';

export function AboutAndDifferentials() {
  return (
    <section id="sobre" className="bg-white border-b border-[#2A1E1B]/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {/* Top Asymmetric About Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[320px] lg:min-h-[440px] rounded-sm overflow-hidden bg-[#F3EFEA]">
              <SafeImage
                src="/src/assets/images/about_artisan_patisserie_1795882687209.jpg"
                alt="Confeiteira finalizando camadas de creme e frutas vermelhas no ateliê Sabrina Cakes"
                fallbackTitle="Ateliê Sabrina Cakes"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8E354A] mb-3">
              Nossa História &amp; Essência
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] font-semibold text-[#2A1E1B] text-balance">
              Os melhores bolos e doces da região, feitos à mão no coração de Pinhalzinho.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#594843]">
              A Sabrina Cakes nasceu da paixão por transformar encontros familiares, aniversários e
              momentos cotidianos em memórias afetivas. Localizada na Rua Cruzeiro do Sul, no Centro
              de Pinhalzinho, nossa confeitaria une técnicas refinadas de patisserie ao sabor genuíno
              das receitas caseiras brasileiras.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#594843]">
              Do bolo de cenoura ainda morno com calda de brigadeiro aos bolos de andar personalizados
              para grandes celebrações, cada preparo respeita o tempo certo do forno, a seleção
              criteriosa de ingredientes frescos e o cuidado minucioso com a apresentação.
            </p>

            {/* Quiet Fact Line */}
            <div className="mt-8 pt-6 border-t border-[#2A1E1B]/10 grid grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E1B] tabular-nums">
                  4,9
                </p>
                <p className="text-xs text-[#594843] mt-1">Nota média no Google</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E1B] tabular-nums">
                  83
                </p>
                <p className="text-xs text-[#594843] mt-1">Avaliações de clientes</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E1B] tabular-nums">
                  19h
                </p>
                <p className="text-xs text-[#594843] mt-1">Atendimento até às 19:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Differentials Editorial Grid */}
        <div className="mt-16 sm:mt-20 pt-14 border-t border-[#2A1E1B]/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#8E354A] mb-2">
                Diferenciais
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#2A1E1B]">
                Por que escolher a Sabrina Cakes
              </h3>
            </div>
            <p className="text-sm text-[#594843] max-w-md">
              Compromisso real com frescor diário, atendimento próximo e pontualidade em cada encomenda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.number}
                className="pt-5 border-t border-[#2A1E1B]/15 flex flex-col"
              >
                <span className="font-display text-xl font-semibold text-[#8E354A] tabular-nums">
                  {item.number}.
                </span>
                <h4 className="mt-3 text-base font-semibold text-[#2A1E1B]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#594843]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
