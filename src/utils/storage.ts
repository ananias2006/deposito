import {
  INITIAL_PRODUCTS,
  INITIAL_STORE_SETTINGS,
} from '../data/seed';
import {
  CartItem,
  CustomerAccount,
  NewsletterEntry,
  Product,
  StoreSettings,
} from '../types/store';

const KEYS = {
  products: 'db_baratao_products_v1',
  cart: 'db_baratao_cart_v1',
  settings: 'db_baratao_settings_v1',
  account: 'db_baratao_account_v1',
  newsletter: 'db_baratao_newsletter_v1',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota/storage errors in restricted contexts
  }
}

export function loadProducts(): Product[] {
  return safeRead<Product[]>(KEYS.products, INITIAL_PRODUCTS);
}

export function saveProducts(products: Product[]): void {
  safeWrite(KEYS.products, products);
}

export function loadCart(): CartItem[] {
  return safeRead<CartItem[]>(KEYS.cart, []);
}

export function saveCart(cart: CartItem[]): void {
  safeWrite(KEYS.cart, cart);
}

export function loadSettings(): StoreSettings {
  const stored = safeRead<Partial<StoreSettings>>(KEYS.settings, {});
  return {
    ...INITIAL_STORE_SETTINGS,
    ...stored,
    reviews: stored.reviews?.length ? stored.reviews : INITIAL_STORE_SETTINGS.reviews,
    brands: stored.brands?.length ? stored.brands : INITIAL_STORE_SETTINGS.brands,
  };
}

export function saveSettings(settings: StoreSettings): void {
  safeWrite(KEYS.settings, settings);
}

export function loadAccount(): CustomerAccount {
  return safeRead<CustomerAccount>(KEYS.account, {
    name: '',
    email: '',
    phone: '',
    address: '',
  });
}

export function saveAccount(account: CustomerAccount): void {
  safeWrite(KEYS.account, account);
}

export function loadNewsletterList(): NewsletterEntry[] {
  return safeRead<NewsletterEntry[]>(KEYS.newsletter, []);
}

export function saveNewsletterEntry(email: string): NewsletterEntry[] {
  const list = loadNewsletterList();
  const normalized = email.trim().toLowerCase();
  if (!list.some((item) => item.email.toLowerCase() === normalized)) {
    const updated = [{ email: normalized, subscribedAt: new Date().toISOString() }, ...list];
    safeWrite(KEYS.newsletter, updated);
    return updated;
  }
  return list;
}
