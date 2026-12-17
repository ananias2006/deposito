import React, { useState } from 'react';
import { Check, Settings, User, X } from 'lucide-react';
import { CustomerAccount } from '../types/store';

interface AccountModalProps {
  open: boolean;
  customer: CustomerAccount;
  onClose: () => void;
  onSaveCustomer: (customer: CustomerAccount) => void;
  onOpenAdmin: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  customer,
  onClose,
  onSaveCustomer,
  onOpenAdmin,
}) => {
  const [form, setForm] = useState<CustomerAccount>(customer);
  const [saved, setSaved] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCustomer(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Minha Conta"
    >
      <div
        className="fixed inset-0 bg-[#061F49]/60 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md bg-white rounded-md shadow-2xl overflow-hidden z-10">
        <div className="bg-[#061F49] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <User className="w-5 h-5 text-[#F58220]" />
            <h2 className="font-display font-bold text-base uppercase">Minha Conta</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de conta"
            className="p-1 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <p className="text-xs text-neutral-600">
            Salve seus dados para agilizar seus próximos pedidos e orçamentos no Depósito Baratão.
          </p>

          <div>
            <label htmlFor="acc-name" className="block text-xs font-bold text-[#061F49] mb-1">
              Nome Completo
            </label>
            <input
              id="acc-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Seu nome"
              className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
            />
          </div>

          <div>
            <label htmlFor="acc-email" className="block text-xs font-bold text-[#061F49] mb-1">
              E-mail
            </label>
            <input
              id="acc-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="seu@email.com"
              className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
            />
          </div>

          <div>
            <label htmlFor="acc-phone" className="block text-xs font-bold text-[#061F49] mb-1">
              Telefone / WhatsApp
            </label>
            <input
              id="acc-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="(43) 99999-9999"
              className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
            />
          </div>

          <div>
            <label htmlFor="acc-address" className="block text-xs font-bold text-[#061F49] mb-1">
              Endereço para Entregas
            </label>
            <input
              id="acc-address"
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Rua, número, bairro - Londrina/PR"
              className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
            />
          </div>

          {saved && (
            <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              <span>Dados salvos com sucesso!</span>
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-xs uppercase tracking-wider py-2.5 rounded-sm cursor-pointer transition-colors"
          >
            Salvar Meus Dados
          </button>
        </form>

        <div className="bg-[#F5F5F5] border-t border-neutral-200 px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#061F49]">Área do Lojista</p>
            <p className="text-[11px] text-neutral-500">Cadastrar e editar produtos</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAdmin();
            }}
            className="bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Gerenciar Catálogo</span>
          </button>
        </div>
      </div>
    </div>
  );
};
