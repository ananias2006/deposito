import React, { useState } from 'react';
import { Image as ImageIcon, ShoppingCart } from 'lucide-react';
import { Product } from '../types/store';
import { formatBRL } from '../utils/storeLogic';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (slug: string) => void;
  onAddToCart: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenProduct,
  onAddToCart,
}) => {
  const [imgError, setImgError] = useState(false);
  const hasValidImage = Boolean(product.imageUrl?.trim()) && !imgError;

  return (
    <article className="bg-white border border-neutral-200/90 rounded-md p-3.5 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <div>
        {/* Product Media Frame */}
        <a
          href={`/produto/${encodeURIComponent(product.slug)}`}
          onClick={(e) => {
            e.preventDefault();
            onOpenProduct(product.slug);
          }}
          aria-label={`Ver detalhes de ${product.name}`}
          className="block w-full aspect-[4/3] bg-[#EAECEF] rounded-sm overflow-hidden mb-3 relative group focus-visible:outline-2 focus-visible:outline-[#F58220]"
        >
          {hasValidImage ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400">
              <ImageIcon className="w-10 h-10 stroke-[1.4]" aria-hidden="true" />
            </div>
          )}
        </a>

        {/* Title & Short Description */}
        <a
          href={`/produto/${encodeURIComponent(product.slug)}`}
          onClick={(e) => {
            e.preventDefault();
            onOpenProduct(product.slug);
          }}
          className="block text-center group focus-visible:outline-2 focus-visible:outline-[#F58220] rounded-sm"
        >
          <h3 className="font-display font-bold text-[12.5px] leading-tight text-[#061F49] group-hover:text-[#F58220] transition-colors line-clamp-2 min-h-[32px] flex items-center justify-center">
            {product.name}
          </h3>
          <p className="text-[11px] leading-tight text-neutral-500 mt-1 line-clamp-2 min-h-[28px]">
            {product.shortDescription}
          </p>
        </a>
      </div>

      {/* Price & Buy Button */}
      <div className="mt-3 pt-1 flex flex-col items-center gap-2.5">
        <p className="font-display font-extrabold text-[17px] text-[#F58220] tabular-nums">
          {formatBRL(product.price)}
        </p>

        <button
          type="button"
          onClick={() => onAddToCart(product.id)}
          aria-label={`Comprar ${product.name}`}
          className="w-full bg-[#061F49] hover:bg-[#082D63] active:scale-[0.99] text-white font-display font-bold text-[11px] tracking-wider uppercase py-2.5 px-3 rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F58220]"
        >
          <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Comprar</span>
        </button>
      </div>
    </article>
  );
};
