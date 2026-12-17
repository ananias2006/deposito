import React from 'react';
import { Building2 } from 'lucide-react';
import { BrandSlot } from '../types/store';
import { SectionHeading } from './SectionHeading';

interface BrandsStripProps {
  brands: BrandSlot[];
  onConfigureBrands: () => void;
}

export const BrandsStrip: React.FC<BrandsStripProps> = ({
  brands,
  onConfigureBrands,
}) => {
  return (
    <section
      aria-label="Marcas parceiras e fornecedores"
      className="w-full bg-white border-t border-neutral-100 py-10 lg:py-12"
    >
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        <SectionHeading title="As Melhores Marcas Você Encontra Aqui" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className={`h-16 rounded-md flex items-center justify-center px-3 transition-colors ${
                brand.logoUrl
                  ? 'bg-white border border-neutral-200/80'
                  : 'bg-[#F5F5F5] border border-dashed border-neutral-300'
              }`}
            >
              {brand.logoUrl ? (
                <img
                  src={brand.logoUrl}
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                  className="max-h-10 max-w-full object-contain grayscale hover:grayscale-0 transition-all"
                />
              ) : (
                <button
                  type="button"
                  onClick={onConfigureBrands}
                  className="flex items-center gap-2 text-neutral-400 hover:text-[#061F49] transition-colors cursor-pointer text-center"
                  title="Inserir logo de fornecedor no painel"
                >
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-display font-semibold text-[11px] uppercase tracking-wider truncate">
                    {brand.name}
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
