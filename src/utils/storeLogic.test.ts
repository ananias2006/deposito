import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  filterProducts,
  formatBRL,
  slugify,
  validateEmail,
  validateProductInput,
} from './storeLogic';
import { INITIAL_PRODUCTS } from '../data/seed';

test('formatBRL formats currency in Brazilian Real', () => {
  const formatted = formatBRL(99.9);
  assert.match(formatted, /R\$\s?99,90/);
});

test('slugify normalizes Portuguese accents and spaces', () => {
  assert.equal(slugify('Cimento Estrutural Ação 50kg!'), 'cimento-estrutural-acao-50kg');
});

test('filterProducts filters by category, query, and offers', () => {
  const byCat = filterProducts(INITIAL_PRODUCTS, { categorySlug: 'cimento' });
  assert.equal(byCat.length, 1);
  assert.equal(byCat[0].id, 'demo-01');

  const byAll = filterProducts(INITIAL_PRODUCTS, { categorySlug: 'mais-categorias' });
  assert.equal(byAll.length, INITIAL_PRODUCTS.length);

  const byQuery = filterProducts(INITIAL_PRODUCTS, { query: 'DEMO-005' });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'demo-05');

  const offers = filterProducts(INITIAL_PRODUCTS, { onlyOffers: true });
  assert.equal(offers.length, 3);
});

test('calculateCartTotals computes accurate subtotal and item count', () => {
  const result = calculateCartTotals(
    [
      { productId: 'demo-01', quantity: 2 },
      { productId: 'demo-02', quantity: 1 },
      { productId: 'non-existent', quantity: 4 },
    ],
    INITIAL_PRODUCTS,
  );
  assert.equal(result.totalItems, 3);
  assert.equal(result.subtotal, 299.7);
  assert.equal(result.resolvedItems.length, 2);
});

test('buildWhatsAppOrderUrl builds encoded wa.me URL with customer and items', () => {
  const { resolvedItems, subtotal } = calculateCartTotals(
    [{ productId: 'demo-01', quantity: 2 }],
    INITIAL_PRODUCTS,
  );
  const url = buildWhatsAppOrderUrl('55439962957', resolvedItems, subtotal, {
    name: 'Carlos',
    phone: '43 99999-0000',
    address: 'Rua Teste, 100',
    deliveryType: 'entrega',
  });
  assert.ok(url.startsWith('https://wa.me/55439962957?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Carlos'));
  assert.ok(decoded.includes('2x Produto Demonstrativo 01'));
});

test('validateEmail and validateProductInput catch invalid entries', () => {
  assert.equal(validateEmail('cliente@londrina.com.br'), true);
  assert.equal(validateEmail('invalido'), false);

  const bad = validateProductInput({ name: 'A', price: -5 });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.price);

  const good = validateProductInput({
    name: 'Cimento Demo',
    shortDescription: 'Saco 50kg editável',
    price: 38.5,
    categorySlug: 'cimento',
  });
  assert.equal(good.valid, true);
});
