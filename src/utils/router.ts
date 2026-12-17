import { AppRoute, CategorySlug } from '../types/store';

const VALID_CATEGORIES = new Set<string>([
  'cimento',
  'ferragens',
  'eletrico',
  'hidraulico',
  'ferramentas',
  'acabamento',
  'tintas',
  'mais-categorias',
]);

export function parseLocationToRoute(pathname: string, search: string): AppRoute {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/' || cleanPath === '/inicio') {
    return { view: 'home' };
  }
  if (cleanPath === '/produtos') {
    const cat = params.get('categoria') || undefined;
    const query = params.get('busca') || undefined;
    return {
      view: 'catalog',
      categorySlug: cat && VALID_CATEGORIES.has(cat) ? (cat as CategorySlug) : undefined,
      query,
      onlyOffers: false,
    };
  }
  if (cleanPath === '/ofertas') {
    return { view: 'catalog', onlyOffers: true };
  }
  if (cleanPath.startsWith('/produto/')) {
    const slug = decodeURIComponent(cleanPath.slice('/produto/'.length));
    return slug ? { view: 'product', slug } : { view: 'catalog' };
  }
  if (cleanPath === '/servicos') {
    return { view: 'services' };
  }
  if (cleanPath === '/sobre-nos') {
    return { view: 'about' };
  }
  if (cleanPath === '/contato') {
    return { view: 'contact' };
  }
  if (cleanPath.startsWith('/ajuda/')) {
    const topic = cleanPath.slice('/ajuda/'.length);
    if (
      topic === 'como-comprar' ||
      topic === 'pagamento' ||
      topic === 'entrega' ||
      topic === 'trocas'
    ) {
      return { view: 'help', topic };
    }
    return { view: 'help', topic: 'como-comprar' };
  }
  if (cleanPath === '/gerenciar') {
    return { view: 'admin' };
  }
  return { view: 'home' };
}

export function routeToUrl(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'catalog': {
      if (route.onlyOffers) return '/ofertas';
      const params = new URLSearchParams();
      if (route.categorySlug) params.set('categoria', route.categorySlug);
      if (route.query?.trim()) params.set('busca', route.query.trim());
      const qs = params.toString();
      return qs ? `/produtos?${qs}` : '/produtos';
    }
    case 'product':
      return `/produto/${encodeURIComponent(route.slug)}`;
    case 'services':
      return '/servicos';
    case 'about':
      return '/sobre-nos';
    case 'contact':
      return '/contato';
    case 'help':
      return `/ajuda/${route.topic}`;
    case 'admin':
      return '/gerenciar';
  }
}
