import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types/store';
import { ProductCard } from './ProductCard';
import { SectionHeading } from './SectionHeading';

interface FeaturedProductsCarouselProps {
  products: Product[];
  onOpenProduct: (slug: string) => void;
  onAddToCart: (productId: string) => void;
  onViewAllProducts: () => void;
}

export const FeaturedProductsCarousel: React.FC<FeaturedProductsCarouselProps> = ({
  products,
  onOpenProduct,
  onAddToCart,
  onViewAllProducts,
}) => {
  const featuredList = useMemo(() => {
    const marked = products.filter((p) => p.featured);
    return marked.length > 0 ? marked : products;
  }, [products]);

  const [startIndex, setStartIndex] = useState(0);
  const windowSize = 6;

  const visibleProducts = useMemo(() => {
    if (featuredList.length <= windowSize) return featuredList;
    const slice: Product[] = [];
    for (let i = 0; i < windowSize; i++) {
      slice.push(featuredList[(startIndex + i) % featuredList.length]);
    }
    return slice;
  }, [featuredList, startIndex]);

  const handlePrev = () => {
    if (featuredList.length <= 1) return;
    setStartIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const handleNext = () => {
    if (featuredList.length <= 1) return;
    setStartIndex((prev) => (prev + 1) % featuredList.length);
  };

  return (
    <section
      aria-label="Produtos em destaque"
      className="w-full bg-[#F5F5F5] py-10 lg:py-12 border-y border-neutral-200/60"
    >
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6 relative">
        <SectionHeading title="Produtos em Destaque" />

        <div className="relative flex items-center">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Produtos anteriores"
            className="hidden sm:flex absolute -left-3 lg:-left-4 z-10 w-9 h-9 rounded-full bg-[#061F49] hover:bg-[#F58220] text-white items-center justify-center shadow-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F58220]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Product Grid / Carousel Row */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:px-3">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={onOpenProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximos produtos"
            className="hidden sm:flex absolute -right-3 lg:-right-4 z-10 w-9 h-9 rounded-full bg-[#061F49] hover:bg-[#F58220] text-white items-center justify-center shadow-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F58220]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Carousel Controls + View All link */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Produtos anteriores"
            className="sm:hidden w-9 h-9 rounded-full bg-[#061F49] text-white flex items-center justify-center"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onViewAllProducts}
            className="text-xs font-display font-bold uppercase tracking-wider text-[#061F49] hover:text-[#F58220] transition-colors cursor-pointer"
          >
            Ver catálogo completo →
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximos produtos"
            className="sm:hidden w-9 h-9 rounded-full bg-[#061F49] text-white flex items-center justify-center"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
