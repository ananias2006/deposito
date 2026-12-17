import React from 'react';
import { Banknote, CreditCard, MapPin, ShieldCheck } from 'lucide-react';
import { STORE_INFO } from '../data/seed';

export const BenefitsBar: React.FC = () => {
  const benefits = [
    {
      icon: ShieldCheck,
      title: 'COMPRA SEGURA',
      line1: 'Ambiente confiável e protegido',
    },
    {
      icon: CreditCard,
      title: 'FACILIDADE NO PAGAMENTO',
      line1: 'Consulte nossas condições de pagamento',
    },
    {
      icon: Banknote,
      title: 'PREÇOS COMPETITIVOS',
      line1: 'Qualidade e economia para sua construção',
    },
    {
      icon: MapPin,
      title: 'LOJA FÍSICA',
      line1: `${STORE_INFO.addressLine} · ${STORE_INFO.cityState}`,
    },
  ];

  return (
    <section
      aria-label="Benefícios do Depósito Baratão"
      className="w-full bg-white border-b border-neutral-200/80"
    >
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6 py-6 md:py-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 sm:justify-start lg:justify-center"
              >
                <div className="w-11 h-11 rounded-md border border-[#061F49]/15 bg-[#F5F5F5] flex items-center justify-center shrink-0 text-[#061F49]">
                  <Icon className="w-6 h-6 stroke-[1.6]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-[13px] tracking-wide text-[#061F49]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-neutral-600 leading-snug mt-0.5">
                    {item.line1}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
