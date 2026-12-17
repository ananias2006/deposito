import React, { useMemo, useState } from 'react';
import { ArrowLeft, SearchX, SlidersHorizontal } from 'lucide-react';
import { AppRoute, Category, CategorySlug, Product } from '../types/store';
import { filterProducts } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';

interface CatalogPageProps {
  products: Product[];
  categories: Category[];
  initialCategory?: CategorySlug;
  initialQuery?: string;
  onlyOffers?: boolean;
  onNavigate: (route: AppRoute) => void;
  onOpenProduct: (slug: string) => void;
  onAddToCart: (productId: string) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  products,
  categories,
  initialCategory,
  initialQuery = '',
  onlyOffers = false,
  onNavigate,
  onOpenProduct,
  onAddToCart,
}) => {
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>('default');

  const filtered = useMemo(() => {
    const base = filterProducts(products, {
      categorySlug: initialCategory,
      query: initialQuery,
      onlyOffers,
    });
    const copy = [...base];
    if (sortBy === 'price-asc') copy.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') copy.sort((a, b) => b.price - a.price);
    if (sortBy === 'name') copy.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    return copy;
  }, [products, initialCategory, initialQuery, onlyOffers, sortBy]);

  const activeCategoryName = useMemo(() => {
    if (onlyOffers) return 'Ofertas';
    if (!initialCategory || initialCategory === 'mais-categorias') return 'Todos os Produtos';
    return categories.find((c) => c.slug === initialCategory)?.name ?? 'Produtos';
  }, [categories, initialCategory, onlyOffers]);

  return (
    <section className="w-full bg-[#F5F5F5] py-8 lg:py-10 min-h-[540px]">
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        {/* Breadcrumb & Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'home' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061F49] hover:text-[#F58220] mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar ao início</span>
            </button>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#061F49] uppercase">
              {activeCategoryName}
            </h1>
            {initialQuery && (
              <p className="text-sm text-neutral-600 mt-1">
                Resultados para: <strong className="text-[#061F49]">“{initialQuery}”</strong>
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="text-xs font-semibold text-neutral-600 tabular-nums whitespace-nowrap">
              {filtered.length} {filtered.length === 1 ? 'produto' : 'produtos'}
            </span>
            <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-md px-3 py-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#061F49]" aria-hidden="true" />
              <label htmlFor="catalog-sort" className="sr-only">
                Ordenar produtos
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="text-xs font-semibold text-[#061F49] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="default">Ordenação padrão</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="name">Ordem alfabética</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'catalog' })}
            className={`px-3.5 py-2 rounded-md text-xs font-display font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              !initialCategory && !onlyOffers
                ? 'bg-[#061F49] text-white'
                : 'bg-white text-[#061F49] border border-neutral-200 hover:border-[#F58220]'
            }`}
          >
            Todos
          </button>
          {categories
            .filter((c) => c.slug !== 'mais-categorias')
            .map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onNavigate({ view: 'catalog', categorySlug: cat.slug })}
                className={`px-3.5 py-2 rounded-md text-xs font-display font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  initialCategory === cat.slug && !onlyOffers
                    ? 'bg-[#061F49] text-white'
                    : 'bg-white text-[#061F49] border border-neutral-200 hover:border-[#F58220]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          <button
            type="button"
            onClick={() => onNavigate({ view: 'catalog', onlyOffers: true })}
            className={`px-3.5 py-2 rounded-md text-xs font-display font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              onlyOffers
                ? 'bg-[#F58220] text-white'
                : 'bg-white text-[#F58220] border border-[#F58220]/40 hover:bg-[#F58220] hover:text-white'
            }`}
          >
            Ofertas
          </button>
        </div>

        {/* Product Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-neutral-200 rounded-md p-10 text-center max-w-lg mx-auto my-8">
            <SearchX className="w-10 h-10 text-[#061F49]/40 mx-auto mb-3" />
            <h2 className="font-display font-bold text-lg text-[#061F49]">
              Nenhum produto encontrado
            </h2>
            <p className="text-sm text-neutral-600 mt-1 mb-5">
              Não encontramos itens para o filtro selecionado. Você pode limpar os filtros ou cadastrar novos produtos no painel da loja.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'catalog' })}
                className="bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-sm cursor-pointer"
              >
                Ver Todos os Produtos
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'admin' })}
                className="border border-[#061F49] text-[#061F49] hover:bg-[#F5F5F5] font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-sm cursor-pointer"
              >
                Cadastrar Produto
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={onOpenProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
