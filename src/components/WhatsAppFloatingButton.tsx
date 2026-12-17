import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatingButtonProps {
  whatsappDigits: string;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  whatsappDigits,
}) => {
  const url = `https://wa.me/${whatsappDigits.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Olá! Gostaria de solicitar um orçamento no Depósito Baratão.',
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Atendimento via WhatsApp Depósito Baratão"
      className="fixed bottom-5 right-5 z-30 bg-[#F58220] hover:bg-[#DF7112] text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 font-display font-bold text-xs uppercase tracking-wider transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#061F49]"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};
