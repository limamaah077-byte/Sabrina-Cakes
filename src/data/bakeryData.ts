export type ServiceCategory =
  | 'todos'
  | 'festas'
  | 'caseiros'
  | 'doces'
  | 'tortas';

export interface BakeryService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'todos'>;
  categoryLabel: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  illustrationType?: 'cake' | 'home' | 'ready';
  whatsappMessage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  serviceName: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  rating: number;
  quote: string;
  serviceOrdered: string;
}

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

export const BUSINESS_INFO = {
  name: 'Sabrina Cakes',
  tagline: 'Festa de Aniversário é Aqui.',
  subtagline: 'Os melhores bolos e doces da região, preparados artesanalmente em Pinhalzinho.',
  rating: '4,9',
  reviewCount: 83,
  phoneDisplay: '(11) 97166-3045',
  phoneRaw: '5511971663045',
  phoneHref: 'tel:+5511971663045',
  addressLine1: 'R. Cruzeiro do Sul, 32 - Centro',
  addressLine2: 'Pinhalzinho - SP, 12995-000',
  fullAddress: 'R. Cruzeiro do Sul, 32 - Centro, Pinhalzinho - SP, 12995-000',
  hoursStatus: 'Aberto',
  closingTime: 'Fecha às 19:00',
  hoursFull: 'Atendimento até às 19:00',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sabrina+Cakes+R.+Cruzeiro+do+Sul,+32+-+Centro,+Pinhalzinho+-+SP,+12995-000',
  googleBusinessUrl:
    'https://www.google.com/maps/search/?api=1&query=Sabrina+Cakes+Pinhalzinho+SP',
  instagramUrl: 'https://www.instagram.com/',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os Serviços' },
  { id: 'festas', label: 'Bolos de Festa' },
  { id: 'caseiros', label: 'Caseiros & Pronta Entrega' },
  { id: 'doces', label: 'Doces & Vitrine' },
  { id: 'tortas', label: 'Tortas & Cheesecakes' },
];

export const BAKERY_SERVICES: BakeryService[] = [
  {
    id: 'bolos-personalizados',
    name: 'Bolos Personalizados',
    category: 'festas',
    categoryLabel: 'Sob Encomenda',
    description:
      'Projetos exclusivos desenvolvidos para o tema da sua comemoração, com massas aeradas, recheios equilibrados e acabamento refinado.',
    highlights: ['Andares estruturados', 'Flores naturais ou espatulado', 'Massas e recheios à escolha'],
    image: '/src/assets/images/gallery_bolo_personalizado_1795882689837.jpg',
    imageAlt: 'Bolo personalizado de dois andares com flores em tons rosados e acabamento em buttercream',
    whatsappMessage: 'Olá Sabrina Cakes! Gostaria de solicitar um orçamento para um Bolo Personalizado.',
  },
  {
    id: 'bolos-de-festa',
    name: 'Bolos de Festa',
    category: 'festas',
    categoryLabel: 'Aniversários & Eventos',
    description:
      'O centro da mesa de aniversário com receitas consagradas, camadas generosas e apresentação impecável para celebrar sem preocupações.',
    highlights: ['Tamanhos de 1 kg a grandes eventos', 'Frutas frescas selecionadas', 'Retirada programada'],
    image: '/src/assets/images/hero_sabrina_cake_1795882687142.jpg',
    imageAlt: 'Bolo festivo artesanal decorado com amoras, figos frescos e toque dourado',
    whatsappMessage: 'Olá Sabrina Cakes! Quero consultar disponibilidade e sabores para Bolo de Festa.',
  },
  {
    id: 'bolo-de-cenoura',
    name: 'Bolo de Cenoura',
    category: 'caseiros',
    categoryLabel: 'Clássico da Casa',
    description:
      'Receita afetiva de massa fofinha e úmida preparada com cenouras frescas, finalizada com cobertura brilhante e intensa de chocolate.',
    highlights: ['Cobertura generosa de brigadeiro', 'Assado diariamente', 'Ideal para café ou presente'],
    image: '/src/assets/images/service_bolo_cenoura_1795882688212.jpg',
    imageAlt: 'Bolo de cenoura artesanal fatiado com calda cremosa de chocolate',
    whatsappMessage: 'Olá Sabrina Cakes! Gostaria de reservar um Bolo de Cenoura.',
  },
  {
    id: 'docinhos-para-festa',
    name: 'Docinhos para Festa',
    category: 'doces',
    categoryLabel: 'Mesa de Doces',
    description:
      'Brigadeiros gourmet, beijinhos, ninho com creme de avelã e doces finos enrolados à mão para compor mesas memoráveis.',
    highlights: ['Caixa com 25, 50 ou cento', 'Cacau nobre e pistache', 'Forminhas padronizadas'],
    image: '/src/assets/images/service_docinhos_vitrine_1795882688282.jpg',
    imageAlt: 'Seleção de docinhos artesanais e brigadeiros gourmet dispostos em bandeja de mármore',
    whatsappMessage: 'Olá Sabrina Cakes! Gostaria de encomendar Docinhos para Festa.',
  },
  {
    id: 'tortas-e-cheesecakes',
    name: 'Tortas e Cheesecakes',
    category: 'tortas',
    categoryLabel: 'Confeitaria Fina',
    description:
      'Cheesecakes assadas lentamente com fava de baunilha e calda rústica de frutas vermelhas, além de tortas cremosas de chocolate e limão.',
    highlights: ['Base amanteigada crocante', 'Frutas vermelhas frescas', 'Opções inteiras ou fatias'],
    image: '/src/assets/images/service_torta_cheesecake_1795882689345.jpg',
    imageAlt: 'Cheesecake assada com calda artesanal de framboesas e amoras frescas',
    whatsappMessage: 'Olá Sabrina Cakes! Quero saber os sabores disponíveis de Tortas e Cheesecakes.',
  },
  {
    id: 'doces-de-vitrine',
    name: 'Doces de Vitrine',
    category: 'doces',
    categoryLabel: 'Vitrine do Dia',
    description:
      'Pequenas porções preparadas frescas todos os dias no Centro de Pinhalzinho: fatias recheadas, bombons artesanais e verrines cremosas.',
    highlights: ['Prontos para retirar até 19h', 'Embalagem presenteável', 'Renovação diária'],
    image: '/src/assets/images/about_artisan_patisserie_1795882687209.jpg',
    imageAlt: 'Confeiteira finalizando bolo com frutas frescas na bancada da confeitaria',
    whatsappMessage: 'Olá Sabrina Cakes! O que há hoje nos Doces de Vitrine?',
  },
  {
    id: 'bolos-caseiros',
    name: 'Bolos Caseiros',
    category: 'caseiros',
    categoryLabel: 'Receitas de Forno',
    description:
      'Bolos simples e reconfortantes com aroma de cozinha artesanal — fubá cremoso, laranja, chocolate, milho e mesclado para o dia a dia.',
    highlights: ['Ingredientes naturais', 'Sem conservantes', 'Textura macia e fresca'],
    illustrationType: 'home',
    whatsappMessage: 'Olá Sabrina Cakes! Quais sabores de Bolos Caseiros vocês têm hoje?',
  },
  {
    id: 'bolos-pronta-entrega',
    name: 'Bolos a Pronta Entrega',
    category: 'caseiros',
    categoryLabel: 'Retirada Imediata',
    description:
      'Comemoração de última hora? Mantemos uma seleção diária de bolos confeitados e recheados prontos para retirar na loja até às 19h.',
    highlights: ['Pronto na hora', 'Tamanhos para 10 a 20 pessoas', 'Consulte estoque via WhatsApp'],
    illustrationType: 'ready',
    whatsappMessage: 'Olá Sabrina Cakes! Preciso de um Bolo a Pronta Entrega hoje. Quais opções estão disponíveis?',
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    number: '01',
    title: 'Produção Artesanal Diária',
    description:
      'Cada massa, calda e recheio é feito na hora com chocolate nobre, manteiga de verdade e frutas selecionadas — sem misturas prontas ou conservantes.',
  },
  {
    number: '02',
    title: 'Pronta Entrega até às 19h',
    description:
      'Além das encomendas personalizadas, nossa vitrine no Centro de Pinhalzinho oferece bolos confeitados, bolo de cenoura e doces frescos todos os dias.',
  },
  {
    number: '03',
    title: 'Projetos Sob Medida para Festas',
    description:
      'Atendimento consultivo pelo WhatsApp para definir peso ideal por convidado, combinações de recheio e estética alinhada ao seu evento.',
  },
  {
    number: '04',
    title: 'Nota 4,9 no Google em Pinhalzinho',
    description:
      'Reconhecida por 83 avaliações de clientes da região pela pontualidade na entrega, apresentação cuidadosa e sabor marcante em cada fatia.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Bolo Festivo com Frutas & Ouro',
    subtitle: 'Buttercream suave, amoras, figos frescos e folha de ouro comestível',
    category: 'Bolos de Festa',
    serviceName: 'Bolos de Festa',
    image: '/src/assets/images/hero_sabrina_cake_1795882687142.jpg',
    alt: 'Bolo artesanal festivo com buttercream claro, figos e amoras',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gal-2',
    title: 'Dois Andares Floral Romântico',
    subtitle: 'Espatulado rústico e rosas frescas para aniversários e casamentos',
    category: 'Bolos Personalizados',
    serviceName: 'Bolos Personalizados',
    image: '/src/assets/images/gallery_bolo_personalizado_1795882689837.jpg',
    alt: 'Bolo personalizado de dois andares decorado com rosas naturais',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-3',
    title: 'Cheesecake de Frutas Vermelhas',
    subtitle: 'Creme assado de baunilha com compota artesanal de framboesa e amora',
    category: 'Tortas e Cheesecakes',
    serviceName: 'Tortas e Cheesecakes',
    image: '/src/assets/images/service_torta_cheesecake_1795882689345.jpg',
    alt: 'Cheesecake artesanal fatiada com frutas vermelhas',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Bolo de Cenoura com Brigadeiro',
    subtitle: 'Clássico caseiro com calda espessa de chocolate ao leite e meio amargo',
    category: 'Bolo de Cenoura',
    serviceName: 'Bolo de Cenoura',
    image: '/src/assets/images/service_bolo_cenoura_1795882688212.jpg',
    alt: 'Bolo de cenoura caseiro com cobertura de chocolate escorrendo',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Vitrine de Doces Finos',
    subtitle: 'Brigadeiros de cacau, pistache crocante e trufas feitas à mão',
    category: 'Docinhos para Festa',
    serviceName: 'Docinhos para Festa',
    image: '/src/assets/images/service_docinhos_vitrine_1795882688282.jpg',
    alt: 'Docinhos gourmet e brigadeiros variados em bandeja de mármore',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: 'Montagem Artesanal no Ateliê',
    subtitle: 'Camadas frescas de creme e frutas silvestres montadas sob encomenda',
    category: 'Doces de Vitrine',
    serviceName: 'Doces de Vitrine',
    image: '/src/assets/images/about_artisan_patisserie_1795882687209.jpg',
    alt: 'Confeiteira finalizando camadas de creme e frutas vermelhas em bolo',
    aspectClass: 'aspect-[4/3]',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Mariana Oliveira',
    context: 'Aniversário de 30 anos · Pinhalzinho',
    rating: 5,
    serviceOrdered: 'Bolo Personalizado + Docinhos',
    quote:
      'Encomendei um bolo espatulado com frutas vermelhas e cem docinhos para minha festa. A massa estava extremamente leve, o recheio equilibrado sem ser enjoativo e todos os convidados perguntaram de onde era.',
  },
  {
    id: 'dep-2',
    name: 'Rafael Mendes',
    context: 'Cliente frequente · Centro',
    rating: 5,
    serviceOrdered: 'Bolo de Cenoura & Pronta Entrega',
    quote:
      'Precisei de um bolo de aniversário de última hora no fim da tarde e fui salvo pela pronta entrega da Sabrina Cakes. Saí com o bolo impecável em minutos — e o bolo de cenoura com chocolate é imbatível na região.',
  },
  {
    id: 'dep-3',
    name: 'Camila Ferreira',
    context: 'Festa Infantil · Pinhalzinho e região',
    rating: 5,
    serviceOrdered: 'Bolo de Festa & Cheesecake',
    quote:
      'Atendimento atencioso do primeiro contato no WhatsApp até a retirada na loja da Cruzeiro do Sul. Além do bolo temático perfeito, a cheesecake de frutas vermelhas virou tradição nos nossos almoços de domingo.',
  },
];
