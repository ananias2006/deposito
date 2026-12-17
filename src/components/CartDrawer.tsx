import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_INFO } from '../data/seed';
import { CustomerAccount, ResolvedCartItem } from '../types/store';
import { buildWhatsAppOrderUrl, formatBRL } from '../utils/storeLogic';

interface CartDrawerProps {
  open: boolean;
  items: ResolvedCartItem[];
  subtotal: number;
  whatsappDigits: string;
  customer: CustomerAccount;
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  subtotal,
  whatsappDigits,
  customer,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [address, setAddress] = useState(customer.address);
  const [deliveryType, setDeliveryType] = useState<'entrega' | 'retirada'>('entrega');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    whatsappUrl: string;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (customer.name && !name) setName(customer.name);
    if (customer.phone && !phone) setPhone(customer.phone);
    if (customer.address && !address) setAddress(customer.address);
  }, [customer, name, phone, address]);

  if (!open) return null;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Informe seu nome para finalizar o pedido.');
      return;
    }
    if (!phone.trim()) {
      setError('Informe um telefone ou WhatsApp para contato.');
      return;
    }
    if (deliveryType === 'entrega' && !address.trim()) {
      setError('Informe o endereço de entrega em Londrina ou região.');
      return;
    }
    setError('');
    const url = buildWhatsAppOrderUrl(whatsappDigits, items, subtotal, {
      name,
      phone,
      address,
      deliveryType,
      notes,
    });
    const orderNumber = `#DB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({ orderNumber, whatsappUrl: url, total: subtotal });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Meu Carrinho"
    >
      <div
        className="fixed inset-0 bg-[#061F49]/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        {/* Drawer Header */}
        <div className="bg-[#061F49] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F58220]" />
            <h2 className="font-display font-bold text-base uppercase tracking-wide">
              Meu Carrinho
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="p-1.5 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {confirmedOrder ? (
            <div className="bg-[#F5F5F5] border border-emerald-300 rounded-md p-6 text-center my-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <h3 className="font-display font-extrabold text-lg text-[#061F49]">
                Pedido {confirmedOrder.orderNumber} Registrado!
              </h3>
              <p className="text-sm text-neutral-600 mt-2">
                Total estimado:{' '}
                <strong className="text-[#F58220] tabular-nums">
                  {formatBRL(confirmedOrder.total)}
                </strong>
              </p>
              <p className="text-xs text-neutral-600 mt-2 mb-5">
                Clique abaixo para enviar seu pedido diretamente para a equipe do Depósito Baratão no WhatsApp.
              </p>
              <a
                href={confirmedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-sm flex items-center justify-center gap-2 mb-3"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar Pedido no WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="text-xs font-bold text-[#061F49] hover:underline cursor-pointer"
              >
                Continuar navegando
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-14">
              <ShoppingBag className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
              <p className="font-display font-bold text-base text-[#061F49]">
                Seu carrinho está vazio
              </p>
              <p className="text-xs text-neutral-500 mt-1 mb-5">
                Adicione materiais de construção para calcular o total e solicitar entrega ou retirada.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-sm cursor-pointer"
              >
                Explorar Produtos
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Item List */}
              <ul className="divide-y divide-neutral-200">
                {items.map(({ product, quantity, lineTotal }) => (
                  <li key={product.id} className="py-3.5 flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-display font-bold text-sm text-[#061F49] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-neutral-500 tabular-nums mt-0.5">
                        {formatBRL(product.price)} cada · {product.sku}
                      </p>

                      <div className="flex items-center gap-2 mt-2.5">
                        <div className="inline-flex items-center border border-neutral-300 rounded-sm">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            aria-label={`Diminuir quantidade de ${product.name}`}
                            className="p-1 text-[#061F49] hover:text-[#F58220] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold tabular-nums text-[#061F49]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            aria-label={`Aumentar quantidade de ${product.name}`}
                            className="p-1 text-[#061F49] hover:text-[#F58220] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remover ${product.name}`}
                          className="p-1.5 text-neutral-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <span className="font-display font-extrabold text-sm text-[#F58220] tabular-nums shrink-0">
                      {formatBRL(lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Checkout Details Form */}
              <form
                id="cart-checkout-form"
                onSubmit={handleCheckout}
                className="bg-[#F5F5F5] border border-neutral-200 rounded-md p-4 space-y-3"
              >
                <p className="font-display font-bold text-xs uppercase tracking-wider text-[#061F49]">
                  Dados para Entrega ou Retirada
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('entrega')}
                    className={`py-2 px-2.5 rounded-sm text-xs font-bold border cursor-pointer ${
                      deliveryType === 'entrega'
                        ? 'bg-[#061F49] text-white border-[#061F49]'
                        : 'bg-white text-[#061F49] border-neutral-300'
                    }`}
                  >
                    Entrega
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('retirada')}
                    className={`py-2 px-2.5 rounded-sm text-xs font-bold border cursor-pointer ${
                      deliveryType === 'retirada'
                        ? 'bg-[#061F49] text-white border-[#061F49]'
                        : 'bg-white text-[#061F49] border-neutral-300'
                    }`}
                  >
                    Retirar na Loja
                  </button>
                </div>

                {deliveryType === 'retirada' && (
                  <p className="text-[11px] text-neutral-600 bg-white px-3 py-2 rounded-sm border border-neutral-200">
                    Retirada em: <strong>{STORE_INFO.addressLine}</strong> · {STORE_INFO.cityState}
                  </p>
                )}

                <div>
                  <label htmlFor="cart-name" className="block text-[11px] font-bold text-[#061F49] mb-1">
                    Nome Completo *
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full bg-white border border-neutral-300 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-[#061F49]"
                  />
                </div>

                <div>
                  <label htmlFor="cart-phone" className="block text-[11px] font-bold text-[#061F49] mb-1">
                    WhatsApp / Telefone *
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(43) 99999-9999"
                    className="w-full bg-white border border-neutral-300 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-[#061F49]"
                  />
                </div>

                {deliveryType === 'entrega' && (
                  <div>
                    <label htmlFor="cart-address" className="block text-[11px] font-bold text-[#061F49] mb-1">
                      Endereço de Entrega *
                    </label>
                    <input
                      id="cart-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, número e bairro"
                      className="w-full bg-white border border-neutral-300 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-[#061F49]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="cart-notes" className="block text-[11px] font-bold text-[#061F49] mb-1">
                    Observações (opcional)
                  </label>
                  <input
                    id="cart-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Horário preferido ou dúvida"
                    className="w-full bg-white border border-neutral-300 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-[#061F49]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-red-600">
                    {error}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !confirmedOrder && (
          <div className="border-t border-neutral-200 p-5 bg-white shrink-0 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-neutral-600">Subtotal estimado</span>
              <span className="font-display font-extrabold text-xl text-[#F58220] tabular-nums">
                {formatBRL(subtotal)}
              </span>
            </div>
            <button
              type="submit"
              form="cart-checkout-form"
              className="w-full bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs uppercase tracking-wider py-3.5 rounded-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Finalizar Pedido via WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
