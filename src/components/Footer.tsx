import React, { useState } from 'react';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/seed';
import { AppRoute } from '../types/store';
import { validateEmail } from '../utils/storeLogic';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  displayPhone: string;
  whatsappDigits: string;
  onNavigate: (route: AppRoute) => void;
  onSubscribeNewsletter: (email: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  displayPhone,
  whatsappDigits,
  onNavigate,
  onSubscribeNewsletter,
}) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setStatus('error');
      setFeedback('Digite um e-mail válido.');
      return;
    }
    onSubscribeNewsletter(email);
    setStatus('success');
    setFeedback('E-mail cadastrado para receber novidades!');
    setEmail('');
  };

  return (
    <footer className="w-full bg-[#061F49] text-white pt-12 pb-6">
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Coluna 1 — Identidade */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'home' });
              }}
              aria-label="Depósito Baratão - Início"
              className="inline-block"
            >
              <BrandLogo variant="footer" compact />
            </a>
            <p className="text-xs text-white/80 leading-relaxed mt-3.5 max-w-[230px]">
              Facilitando a construção do seu sonho com variedade, atendimento dedicado e economia em Londrina.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href={`https://wa.me/${whatsappDigits.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Depósito Baratão"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#F58220] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'contact' });
                }}
                aria-label="Instagram Depósito Baratão"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#F58220] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'contact' });
                }}
                aria-label="Facebook Depósito Baratão"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#F58220] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Coluna 2 — Institucional */}
          <div>
            <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-4">
              Institucional
            </h3>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'about' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'catalog' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Produtos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'services' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'contact' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Contato
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'admin' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Gerenciar Catálogo
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 3 — Ajuda */}
          <div>
            <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-4">
              Ajuda
            </h3>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'help', topic: 'como-comprar' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Como Comprar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'help', topic: 'pagamento' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Formas de Pagamento
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'help', topic: 'entrega' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Entrega
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'help', topic: 'trocas' })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer"
                >
                  Trocas e Devoluções
                </button>
              </li>
            </ul>
          </div>

          {/* Coluna 4 — Atendimento */}
          <div>
            <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-4">
              Atendimento
            </h3>
            <ul className="space-y-3 text-xs text-white/85">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="font-bold tabular-nums">{displayPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="leading-relaxed">
                  <p>{STORE_INFO.addressLine}</p>
                  <p>{STORE_INFO.cityStateFull}</p>
                  <p className="tabular-nums">CEP {STORE_INFO.cep}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Coluna 5 — Newsletter */}
          <div>
            <h3 className="font-display font-bold text-xs tracking-wider uppercase text-white mb-2">
              Newsletter
            </h3>
            <p className="text-xs text-white/80 mb-3">Receba nossas novidades!</p>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Seu melhor e-mail
              </label>
              <div className="flex rounded-sm overflow-hidden bg-white">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Seu melhor e-mail"
                  className="w-full px-3 py-2 text-xs text-[#1A2433] placeholder:text-neutral-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-[11px] tracking-wider uppercase px-3.5 py-2 shrink-0 transition-colors cursor-pointer"
                >
                  Enviar
                </button>
              </div>
              {status !== 'idle' && (
                <p
                  role="status"
                  className={`mt-2 text-[11px] flex items-center gap-1.5 ${
                    status === 'error' ? 'text-amber-300' : 'text-emerald-300'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="border-t border-white/15 mt-10 pt-5 text-center text-xs text-white/70">
          © {new Date().getFullYear()} {STORE_INFO.name} - Todos os direitos reservados. ·{' '}
          {STORE_INFO.addressLine}, {STORE_INFO.cityState}
        </div>
      </div>
    </footer>
  );
};
