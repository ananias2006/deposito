import React from 'react';
import { Award, Boxes, Handshake, Headset } from 'lucide-react';

export const WhyBuyBanner: React.FC = () => {
  const differentials = [
    {
      icon: Handshake,
      label: 'Tradição e confiança',
    },
    {
      icon: Boxes,
      label: 'Variedade de materiais',
    },
    {
      icon: Award,
      label: 'Qualidade e boas marcas',
    },
    {
      icon: Headset,
      label: 'Atendimento especializado',
    },
  ];

  return (
    <section
      aria-label="Diferenciais do Depósito Baratão"
      className="w-full bg-[#061F49] text-white py-8 lg:py-10"
    >
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          <div className="shrink-0 lg:max-w-[300px]">
            <h2 className="font-display font-extrabold text-2xl sm:text-[26px] leading-[1.12] uppercase tracking-tight">
              POR QUE COMPRAR NO{' '}
              <span className="text-[#F58220]">DEPÓSITO BARATÃO?</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-0 flex-1 lg:divide-x lg:divide-white/15">
            {differentials.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center text-center px-3 lg:px-5"
                >
                  <Icon className="w-9 h-9 text-white stroke-[1.5] mb-2.5" aria-hidden="true" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-white/95 leading-snug max-w-[150px]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
