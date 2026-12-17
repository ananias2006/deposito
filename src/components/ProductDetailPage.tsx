import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Image as ImageIcon,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
} from 'lucide-react';
import { STORE_INFO } from '../data/seed';
import { AppRoute, Category, Product } from '../types/store';
import { formatBRL } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  slug: string;
  products: Product[];
  categories: Category[];
  whatsappDigits: string;
  onNavigate: (route: AppRoute) => void;
  onAddToCart: (productId: string, quantity: number) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  products,
  categories,
  whatsappDigits,
  onNavigate,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  const product = useMemo(
    () => products.find((p) => p.slug === slug) ?? null,
    [products, slug],
  );

  const category = useMemo(() => {
    if (!product) return null;
    return categories.find((c) => c.slug === product.categorySlug) ?? null;
  }, [categories, product]);

  const related = useMemo(() => {
    if (!product) return [];
    return products.filter((p) => p.id !== product.id).slice(0, 5);
  }, [products, product]);

  if (!product) {
    return (
      <section className="w-full bg-[#F5F5F5] py-16">
        <div className="max-w-lg mx-auto bg-white border border-neutral-200 rounded-md p-8 text-center">
          <h1 className="font-display font-bold text-xl text-[#061F49]">
            Produto não encontrado
          </h1>
          <p className="text-sm text-neutral-600 mt-2 mb-5">
            Este item pode ter sido removido ou alterado no catálogo.
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'catalog' })}
            className="bg-[#061F49] text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-sm cursor-pointer"
          >
            Voltar ao Catálogo
          </button>
        </div>
      </section>
    );
  }

  const hasImage = Boolean(product.imageUrl?.trim()) && !imgError;
  const whatsappUrl = `https://wa.me/${whatsappDigits.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Olá! Gostaria de mais informações / orçamento sobre: ${product.name} (${product.sku}) - Qtd: ${quantity}.`,
  )}`;

  return (
    <section className="w-full bg-[#F5F5F5] py-8 lg:py-10">
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Caminho do produto" className="flex flex-wrap items-center gap-2 text-xs text-neutral-600 mb-6">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="hover:text-[#061F49] font-medium cursor-pointer"
          >
            Início
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() =>
              onNavigate({ view: 'catalog', categorySlug: product.categorySlug })
            }
            className="hover:text-[#061F49] font-medium cursor-pointer"
          >
            {category?.name ?? 'Produtos'}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#061F49] font-semibold">{product.name}</span>
        </nav>

        {/* Contiguous Purchase Module */}
        <div className="bg-white border border-neutral-200 rounded-md p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full bg-[#EAECEF] rounded-md overflow-hidden flex items-center justify-center border border-neutral-200/70">
              {hasImage ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-neutral-400">
                  <ImageIcon className="w-16 h-16 stroke-[1.3]" aria-hidden="true" />
                  <span className="text-xs font-medium">Imagem demonstrativa editável</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Purchase Details */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-3 text-xs text-neutral-500">
              <span className="uppercase tracking-wider font-semibold text-[#061F49]">
                {category?.name ?? 'Catálogo'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">SKU {product.sku}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                {product.inStock ? 'Disponível na loja' : 'Sob encomenda'}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#061F49] mt-2">
              {product.name}
            </h1>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              {product.shortDescription}
            </p>

            <div className="mt-6 pt-5 border-t border-neutral-200">
              <p className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">
                Valor demonstrativo ({product.unitLabel})
              </p>
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#F58220] tabular-nums mt-1">
                {formatBRL(product.price)}
              </p>
            </div>

            {/* Quantity & Primary Actions */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center justify-between border border-neutral-300 rounded-sm bg-white px-2 py-1.5 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuir quantidade"
                  className="p-1.5 text-[#061F49] hover:text-[#F58220] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-display font-bold text-sm text-[#061F49] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar quantidade"
                  className="p-1.5 text-[#061F49] hover:text-[#F58220] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(product.id, quantity)}
                className="flex-1 bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Comprar Agora</span>
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full border border-[#061F49] text-[#061F49] hover:bg-[#F5F5F5] font-display font-bold text-xs tracking-wider uppercase py-3 px-5 rounded-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#F58220]" />
              <span>Solicitar Orçamento via WhatsApp</span>
            </a>

            <div className="mt-5 p-3.5 rounded-sm bg-[#F5F5F5] flex items-start gap-3 text-xs text-neutral-700">
              <Truck className="w-4 h-4 text-[#061F49] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#061F49]">
                  Retirada na loja ou entrega em Londrina e região
                </p>
                <p className="mt-0.5">
                  {STORE_INFO.addressLine} · {STORE_INFO.cityState} · Tel: {STORE_INFO.phoneDisplay}
                </p>
              </div>
            </div>

            {/* Description & Specs */}
            <div className="mt-6 pt-5 border-t border-neutral-200">
              <h2 className="font-display font-bold text-sm uppercase tracking-wide text-[#061F49] mb-2">
                Descrição do Produto
              </h2>
              <p className="text-sm text-neutral-700 leading-relaxed">
                {product.fullDescription}
              </p>

              {product.specs.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-display font-bold text-xs uppercase tracking-wider text-[#061F49] mb-2">
                    Especificações
                  </h3>
                  <dl className="divide-y divide-neutral-200 border border-neutral-200 rounded-sm text-xs">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between px-3 py-2 bg-white"
                      >
                        <dt className="text-neutral-500 font-medium">{spec.label}</dt>
                        <dd className="text-[#061F49] font-semibold tabular-nums">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Back & Related Products */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-extrabold text-lg uppercase text-[#061F49]">
              Veja Também
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'catalog' })}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#061F49] hover:text-[#F58220] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Todo o catálogo</span>
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onOpenProduct={(s) => onNavigate({ view: 'product', slug: s })}
                onAddToCart={(id) => onAddToCart(id, 1)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
