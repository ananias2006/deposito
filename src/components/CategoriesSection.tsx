import React from 'react';
import {
  Droplets,
  Hammer,
  LayoutGrid,
  Layers,
  Lightbulb,
  Package,
  PaintBucket,
  Wrench,
} from 'lucide-react';
import { Category, CategorySlug } from '../types/store';
import { SectionHeading } from './SectionHeading';

interface CategoriesSectionProps {
  categories: Category[];
  onSelectCategory: (slug: CategorySlug) => void;
}

const CATEGORY_ICON_MAP: Record<CategorySlug, React.ComponentType<{ className?: string }>> = {
  cimento: Package,
  ferragens: Wrench,
  eletrico: Lightbulb,
  hidraulico: Droplets,
  ferramentas: Hammer,
  acabamento: Layers,
  tintas: PaintBucket,
  'mais-categorias': LayoutGrid,
};

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  categories,
  onSelectCategory,
}) => {
  return (
    <section aria-label="Categorias de produtos" className="w-full bg-white py-10 lg:py-12">
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        <SectionHeading title="Categorias" />

        {/* Horizontal scroll on mobile, 8-column uniform row on desktop */}
        <div className="flex lg:grid lg:grid-cols-8 gap-3.5 overflow-x-auto no-scrollbar pb-2 lg:pb-0 snap-x">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICON_MAP[cat.slug] ?? Package;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onSelectCategory(cat.slug)}
                className="group min-w-[128px] lg:min-w-0 snap-start bg-white border border-neutral-200/90 hover:border-[#F58220] rounded-md py-5 px-2.5 flex flex-col items-center justify-center gap-3 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F58220]"
              >
                <div className="w-12 h-12 rounded-md flex items-center justify-center text-[#061F49] group-hover:text-[#F58220] transition-colors">
                  <Icon className="w-8 h-8 stroke-[1.5]" aria-hidden="true" />
                </div>
                <span className="font-display font-bold text-[11px] tracking-wider uppercase text-[#061F49] group-hover:text-[#F58220] transition-colors text-center whitespace-nowrap">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
