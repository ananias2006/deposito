import { Category, Product, StoreSettings } from '../types/store';

export const STORE_INFO = {
  name: 'Depósito Baratão',
  tagline: 'Materiais p/ Construção',
  phoneDisplay: '43 9962957',
  whatsappDigits: '55439962957',
  addressLine: 'Avenida Saul Elkind, 4005',
  cityState: 'Londrina - PR',
  cityStateFull: 'Londrina - Paraná',
  cep: '86082-000',
  purpose:
    'Nosso propósito é facilitar a você construir o seu sonho, o seu cantinho de aconchego ou de trabalho, proporcionando alegria e satisfação.',
  aboutParagraphTwo:
    'No Depósito Baratão, buscamos oferecer soluções para quem está construindo, reformando ou transformando seus espaços.',
  storePhotoUrl: '/src/assets/images/store_warehouse_aisle_1797529314590.jpg',
  storeTourVideoUrl:
    '/assets/aistudio/SaveClip.App_AQM23azmvX3-47TWhZK3J3XiNImgd_Z7PjgALSF_ZpW1nFlqH_rhDtZ8dECTVP37ih17o5UKicov3pHWQ-T78E9cwzhD6vXsq4HBMF8_a894f386.mp4',
};

export const INITIAL_CATEGORIES: Category[] = [
  {
    slug: 'cimento',
    name: 'Cimento',
    description: 'Estrutura e alvenaria para a base da sua obra.',
  },
  {
    slug: 'ferragens',
    name: 'Ferragens',
    description: 'Fixadores, pregos, parafusos, dobradiças e conexões metálicas.',
  },
  {
    slug: 'eletrico',
    name: 'Elétrico',
    description: 'Fios, cabos, disjuntores, tomadas e iluminação.',
  },
  {
    slug: 'hidraulico',
    name: 'Hidráulico',
    description: 'Tubos, conexões, registros e soluções para água e esgoto.',
  },
  {
    slug: 'ferramentas',
    name: 'Ferramentas',
    description: 'Ferramentas manuais e equipamentos para construção e reforma.',
  },
  {
    slug: 'acabamento',
    name: 'Acabamento',
    description: 'Revestimentos, argamassas, rejuntes e itens de acabamento.',
  },
  {
    slug: 'tintas',
    name: 'Tintas',
    description: 'Tintas, texturas, solventes e acessórios para pintura.',
  },
  {
    slug: 'mais-categorias',
    name: 'Mais Categorias',
    description: 'Confira todo o catálogo completo disponível na loja.',
  },
];

/**
 * Produtos demonstrativos editáveis pelo painel de gerenciamento (/gerenciar).
 * Nenhum produto, marca ou preço real inventado foi adicionado.
 */
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'demo-01',
    slug: 'produto-demonstrativo-01',
    sku: 'DEMO-001',
    name: 'Produto Demonstrativo 01',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro do produto real. Edite título, categoria, descrição técnica, preço e imagem diretamente no painel de gerenciamento de catálogo.',
    categorySlug: 'cimento',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: false,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-001' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
  {
    id: 'demo-02',
    slug: 'produto-demonstrativo-02',
    sku: 'DEMO-002',
    name: 'Produto Demonstrativo 02',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro do produto real. Ideal para materiais de ferragens e fixação com controle de estoque e orçamento via WhatsApp.',
    categorySlug: 'ferragens',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: true,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-002' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
  {
    id: 'demo-03',
    slug: 'produto-demonstrativo-03',
    sku: 'DEMO-003',
    name: 'Produto Demonstrativo 03',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro do produto real na linha elétrica. Permite inserção de imagem, descrição completa e preço atualizado.',
    categorySlug: 'eletrico',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: false,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-003' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
  {
    id: 'demo-04',
    slug: 'produto-demonstrativo-04',
    sku: 'DEMO-004',
    name: 'Produto Demonstrativo 04',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro do produto real na seção hidráulica. Prontidão para venda direta no carrinho ou solicitação de orçamento.',
    categorySlug: 'hidraulico',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: true,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-004' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
  {
    id: 'demo-05',
    slug: 'produto-demonstrativo-05',
    sku: 'DEMO-005',
    name: 'Produto Demonstrativo 05',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro do produto real de ferramentas. Personalize especificações técnicas e foto do produto no painel administrativo.',
    categorySlug: 'ferramentas',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: false,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-005' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
  {
    id: 'demo-06',
    slug: 'produto-demonstrativo-06',
    sku: 'DEMO-006',
    name: 'Produto Demonstrativo 06',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro do produto real na linha de acabamento. Estrutura pronta para receber fotos reais e variações.',
    categorySlug: 'acabamento',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: true,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-006' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
  {
    id: 'demo-07',
    slug: 'produto-demonstrativo-07',
    sku: 'DEMO-007',
    name: 'Produto Demonstrativo 07',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro do produto real na seção de tintas e pintura. Editável diretamente na área administrativa.',
    categorySlug: 'tintas',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: false,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-007' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
  {
    id: 'demo-08',
    slug: 'produto-demonstrativo-08',
    sku: 'DEMO-008',
    name: 'Produto Demonstrativo 08',
    shortDescription: 'Descrição curta do produto editável',
    fullDescription:
      'Item demonstrativo preparado para cadastro de materiais diversos. Utilize o painel Gerenciar Catálogo para substituir pelos dados oficiais do estoque.',
    categorySlug: 'mais-categorias',
    price: 99.9,
    unitLabel: 'unidade',
    imageUrl: '',
    featured: true,
    isOffer: false,
    inStock: true,
    specs: [
      { label: 'Código (SKU)', value: 'DEMO-008' },
      { label: 'Unidade de venda', value: 'Editável' },
      { label: 'Disponibilidade', value: 'Configurável no catálogo' },
    ],
  },
];

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  heroDesktopVideoUrl: '/assets/aistudio/sem_dar_zoom_1833a2c4_7fa7d269.mp4',
  heroMobileVideoUrl:
    '/assets/aistudio/SaveClip.App_AQM23azmvX3-47TWhZK3J3XiNImgd_Z7PjgALSF_ZpW1nFlqH_rhDtZ8dECTVP37ih17o5UKicov3pHWQ-T78E9cwzhD6vXsq4HBMF8_a894f386.mp4',
  heroPosterUrl: '/src/assets/images/hero_poster_fallback_1797529315032.jpg',
  whatsappDigits: STORE_INFO.whatsappDigits,
  displayPhone: STORE_INFO.phoneDisplay,
  googlePlaceId: '',
  gaMeasurementId: '',
  reviews: [
    {
      id: 'rev-slot-1',
      author: 'Avaliação Google · Espaço reservado',
      source: 'Integração Google Avaliações',
      quote:
        'Espaço preparado para exibir avaliações reais de clientes verificados via Google Perfil da Empresa.',
      isPlaceholder: true,
    },
    {
      id: 'rev-slot-2',
      author: 'Avaliação Google · Espaço reservado',
      source: 'Integração Google Avaliações',
      quote:
        'Espaço preparado para novos depoimentos reais após conexão com a conta oficial do Google.',
      isPlaceholder: true,
    },
  ],
  brands: [
    { id: 'brand-1', name: 'Marca Parceira 01', logoUrl: '', isPlaceholder: true },
    { id: 'brand-2', name: 'Marca Parceira 02', logoUrl: '', isPlaceholder: true },
    { id: 'brand-3', name: 'Marca Parceira 03', logoUrl: '', isPlaceholder: true },
    { id: 'brand-4', name: 'Marca Parceira 04', logoUrl: '', isPlaceholder: true },
    { id: 'brand-5', name: 'Marca Parceira 05', logoUrl: '', isPlaceholder: true },
    { id: 'brand-6', name: 'Marca Parceira 06', logoUrl: '', isPlaceholder: true },
  ],
};
