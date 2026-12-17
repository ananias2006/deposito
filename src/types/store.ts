export type CategorySlug =
  | 'cimento'
  | 'ferragens'
  | 'eletrico'
  | 'hidraulico'
  | 'ferramentas'
  | 'acabamento'
  | 'tintas'
  | 'mais-categorias';

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  categorySlug: CategorySlug;
  price: number;
  unitLabel: string;
  imageUrl: string;
  featured: boolean;
  isOffer: boolean;
  inStock: boolean;
  specs: Array<{ label: string; value: string }>;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface ResolvedCartItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export interface ReviewSlot {
  id: string;
  author: string;
  source: string;
  quote: string;
  isPlaceholder: boolean;
}

export interface BrandSlot {
  id: string;
  name: string;
  logoUrl: string;
  isPlaceholder: boolean;
}

export interface StoreSettings {
  heroDesktopVideoUrl: string;
  heroMobileVideoUrl: string;
  heroPosterUrl: string;
  whatsappDigits: string;
  displayPhone: string;
  googlePlaceId: string;
  gaMeasurementId: string;
  reviews: ReviewSlot[];
  brands: BrandSlot[];
}

export interface CustomerAccount {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface NewsletterEntry {
  email: string;
  subscribedAt: string;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'catalog'; categorySlug?: CategorySlug; query?: string; onlyOffers?: boolean }
  | { view: 'product'; slug: string }
  | { view: 'services' }
  | { view: 'about' }
  | { view: 'contact' }
  | { view: 'help'; topic: 'como-comprar' | 'pagamento' | 'entrega' | 'trocas' }
  | { view: 'admin' };
