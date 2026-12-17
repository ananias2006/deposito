import { CartItem, CategorySlug, Product, ResolvedCartItem } from '../types/store';

export function formatBRL(value: number): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(safe);
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface FilterProductsOptions {
  query?: string;
  categorySlug?: CategorySlug | 'all';
  onlyOffers?: boolean;
}

export function filterProducts(products: Product[], options: FilterProductsOptions): Product[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const category = options.categorySlug;

  return products.filter((product) => {
    if (options.onlyOffers && !product.isOffer) {
      return false;
    }
    if (category && category !== 'all' && category !== 'mais-categorias' && product.categorySlug !== category) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${product.name} ${product.shortDescription} ${product.sku} ${product.categorySlug}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
): { totalItems: number; subtotal: number; resolvedItems: ResolvedCartItem[] } {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const resolvedItems: ResolvedCartItem[] = [];
  let totalItems = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || item.quantity <= 0) continue;
    const qty = Math.floor(item.quantity);
    const lineTotal = Math.round(product.price * qty * 100) / 100;
    resolvedItems.push({ product, quantity: qty, lineTotal });
    totalItems += qty;
    subtotal = Math.round((subtotal + lineTotal) * 100) / 100;
  }

  return { totalItems, subtotal, resolvedItems };
}

export interface WhatsAppCustomerInfo {
  name: string;
  phone: string;
  address: string;
  deliveryType: 'entrega' | 'retirada';
  notes?: string;
}

export function buildWhatsAppOrderUrl(
  storePhoneDigits: string,
  items: ResolvedCartItem[],
  subtotal: number,
  customer: WhatsAppCustomerInfo,
): string {
  const cleanDigits = storePhoneDigits.replace(/\D/g, '');
  const lines: string[] = [
    '*NOVO PEDIDO / ORÇAMENTO - DEPÓSITO BARATÃO*',
    '',
    `*Cliente:* ${customer.name.trim()}`,
    `*Telefone:* ${customer.phone.trim()}`,
    `*Modalidade:* ${
      customer.deliveryType === 'retirada'
        ? 'Retirada na loja (Av. Saul Elkind, 4005)'
        : `Entrega em: ${customer.address.trim()}`
    }`,
    '',
    '*Itens selecionados:*',
  ];

  for (const item of items) {
    lines.push(
      `• ${item.quantity}x ${item.product.name} (${item.product.sku}) — ${formatBRL(item.lineTotal)}`,
    );
  }

  lines.push('');
  lines.push(`*Total estimado:* ${formatBRL(subtotal)}`);

  if (customer.notes?.trim()) {
    lines.push(`*Observações:* ${customer.notes.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateProductInput(input: Partial<Product>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Informe o nome do produto (mínimo 2 caracteres).';
  }
  if (!input.shortDescription || input.shortDescription.trim().length < 3) {
    errors.shortDescription = 'Informe uma descrição curta.';
  }
  if (input.price === undefined || Number.isNaN(Number(input.price)) || Number(input.price) < 0) {
    errors.price = 'Informe um preço válido maior ou igual a zero.';
  }
  if (!input.categorySlug) {
    errors.categorySlug = 'Selecione uma categoria.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
