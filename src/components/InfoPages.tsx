import React, { useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Clock,
  CreditCard,
  Headset,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  RefreshCw,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { STORE_INFO } from '../data/seed';
import { AppRoute } from '../types/store';

interface InfoPagesProps {
  route: Extract<AppRoute, { view: 'services' | 'about' | 'contact' | 'help' }>;
  displayPhone: string;
  whatsappDigits: string;
  onNavigate: (route: AppRoute) => void;
}

export const InfoPages: React.FC<InfoPagesProps> = ({
  route,
  displayPhone,
  whatsappDigits,
  onNavigate,
}) => {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSentUrl, setContactSentUrl] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) {
      setContactError('Preencha seu nome e sua mensagem para enviar o atendimento.');
      return;
    }
    setContactError('');
    const text = `*CONTATO VIA SITE - DEPÓSITO BARATÃO*\nNome: ${contactName.trim()}\nTelefone: ${
      contactPhone.trim() || 'Não informado'
    }\nMensagem: ${contactMessage.trim()}`;
    const url = `https://wa.me/${whatsappDigits.replace(/\D/g, '')}?text=${encodeURIComponent(
      text,
    )}`;
    setContactSentUrl(url);
  };

  if (route.view === 'services') {
    const services = [
      {
        icon: Calculator,
        title: 'Orçamento Completo para sua Obra',
        desc: 'Envie sua lista de materiais do alicerce ao acabamento e receba atendimento personalizado da nossa equipe.',
      },
      {
        icon: Truck,
        title: 'Entrega Programada em Londrina e Região',
        desc: 'Logística organizada para que seus materiais cheguem no prazo certo na sua construção ou reforma.',
      },
      {
        icon: PackageCheck,
        title: 'Retirada Rápida na Loja',
        desc: 'Compre ou reserve seus materiais pelo WhatsApp e retire diretamente em nosso depósito na Av. Saul Elkind, 4005.',
      },
      {
        icon: Headset,
        title: 'Orientação Especializada no Balcão',
        desc: 'Apoio técnico na escolha correta de cimento, ferragens, elétrica, hidráulica, ferramentas e tintas.',
      },
    ];

    return (
      <section className="w-full bg-[#F5F5F5] py-10">
        <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061F49] hover:text-[#F58220] mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao início</span>
          </button>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#061F49] uppercase">
            Nossos Serviços
          </h1>
          <p className="text-sm text-neutral-700 mt-2 max-w-2xl">
            {STORE_INFO.purpose}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.title}
                  className="bg-white border border-neutral-200 rounded-md p-6 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-md bg-[#061F49] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-base text-[#061F49]">
                      {s.title}
                    </h2>
                    <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed">{s.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (route.view === 'about') {
    return (
      <section className="w-full bg-white py-10 lg:py-14">
        <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061F49] hover:text-[#F58220] mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao início</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#061F49] uppercase">
                Sobre o Depósito Baratão
              </h1>
              <p className="text-base text-neutral-700 leading-relaxed mt-4">
                {STORE_INFO.purpose}
              </p>
              <p className="text-base text-neutral-700 leading-relaxed mt-3">
                {STORE_INFO.aboutParagraphTwo}
              </p>

              <div className="mt-6 p-5 bg-[#F5F5F5] border border-neutral-200 rounded-md space-y-2 text-sm text-[#061F49]">
                <p className="font-display font-bold uppercase text-xs tracking-wider text-[#F58220]">
                  Nossa Loja Física
                </p>
                <p className="font-semibold">{STORE_INFO.addressLine}</p>
                <p>
                  {STORE_INFO.cityStateFull} · CEP {STORE_INFO.cep}
                </p>
                <p className="font-bold tabular-nums">Telefone: {displayPhone}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'catalog' })}
                  className="bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-sm cursor-pointer"
                >
                  Explorar Produtos
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'contact' })}
                  className="bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-sm cursor-pointer"
                >
                  Falar com a Loja
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-md overflow-hidden border border-neutral-200 bg-[#061F49] h-[420px] sm:h-[480px]">
                <video
                  className="w-full h-full object-contain"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  poster={STORE_INFO.storePhotoUrl}
                  aria-label="Conheça o Depósito Baratão por dentro"
                >
                  <source src={STORE_INFO.storeTourVideoUrl} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (route.view === 'contact') {
    return (
      <section className="w-full bg-[#F5F5F5] py-10">
        <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061F49] hover:text-[#F58220] mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao início</span>
          </button>

          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#061F49] uppercase mb-6">
            Atendimento e Contato
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#061F49] text-white rounded-md p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-bold text-lg uppercase text-[#F58220]">
                    {STORE_INFO.name}
                  </h2>
                  <p className="text-sm text-white/80 mt-1">{STORE_INFO.purpose}</p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#F58220] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Telefone / WhatsApp</p>
                      <p className="text-white/85 tabular-nums">{displayPhone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#F58220] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Endereço da Loja Física</p>
                      <p className="text-white/85">{STORE_INFO.addressLine}</p>
                      <p className="text-white/85">
                        {STORE_INFO.cityStateFull} · CEP {STORE_INFO.cep}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#F58220] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Horário de Atendimento</p>
                      <p className="text-white/85">Consulte nossos horários pelo WhatsApp</p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={`https://wa.me/${whatsappDigits.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs uppercase tracking-wider py-3.5 px-5 rounded-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chamar no WhatsApp Agora</span>
              </a>
            </div>

            <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-md p-6 sm:p-8">
              <h2 className="font-display font-bold text-lg text-[#061F49] uppercase mb-1">
                Enviar Mensagem ou Lista de Materiais
              </h2>
              <p className="text-xs text-neutral-500 mb-5">
                Preencha seus dados para iniciar o atendimento direto com nossa equipe via WhatsApp.
              </p>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#061F49] mb-1">
                    Seu Nome *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ex.: Maria Oliveira"
                    className="w-full border border-neutral-300 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#061F49]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-bold text-[#061F49] mb-1">
                    Telefone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="(43) 99999-9999"
                    className="w-full border border-neutral-300 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#061F49]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-bold text-[#061F49] mb-1">
                    Como podemos ajudar? *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Informe os materiais desejados ou sua dúvida..."
                    className="w-full border border-neutral-300 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#061F49]"
                  />
                </div>

                {contactError && (
                  <p className="text-xs font-semibold text-red-600" role="alert">
                    {contactError}
                  </p>
                )}

                <button
                  type="submit"
                  className="bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-sm cursor-pointer transition-colors"
                >
                  Preparar Envio no WhatsApp
                </button>

                {contactSentUrl && (
                  <div className="p-4 bg-[#F5F5F5] border border-emerald-300 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#061F49]">
                      Mensagem pronta para envio!
                    </span>
                    <a
                      href={contactSentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs uppercase px-4 py-2 rounded-sm text-center"
                    >
                      Abrir WhatsApp
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Help Topic Pages
  const helpMap = {
    'como-comprar': {
      icon: ShoppingBag,
      title: 'Como Comprar',
      body: 'Navegue pelas categorias ou utilize a barra de pesquisa para encontrar seus materiais. Adicione os itens ao carrinho e finalize seu pedido com nossa equipe pelo WhatsApp ou retire diretamente em nossa loja física na Avenida Saul Elkind, 4005.',
    },
    pagamento: {
      icon: CreditCard,
      title: 'Formas de Pagamento',
      body: 'Oferecemos condições facilitadas para sua obra. Consulte nossas opções de pagamento à vista, Pix, cartões de débito e crédito diretamente com nossos vendedores no balcão ou via WhatsApp.',
    },
    entrega: {
      icon: Truck,
      title: 'Entrega e Retirada',
      body: 'Realizamos entregas programadas em Londrina - PR e região, além da opção de retirada rápida em nosso depósito na Avenida Saul Elkind, 4005, CEP 86082-000.',
    },
    trocas: {
      icon: RefreshCw,
      title: 'Trocas e Devoluções',
      body: 'Caso precise trocar algum material sem uso e em sua embalagem original, entre em contato pelo telefone 43 9962957 ou visite nossa loja física com o comprovante de compra.',
    },
  };

  const activeHelp = helpMap[route.topic];
  const HelpIcon = activeHelp.icon;

  return (
    <section className="w-full bg-[#F5F5F5] py-10">
      <div className="max-w-3xl mx-auto px-4 lg:px-6">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061F49] hover:text-[#F58220] mb-4 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar ao início</span>
        </button>

        <div className="bg-white border border-neutral-200 rounded-md p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-md bg-[#061F49] text-white flex items-center justify-center">
              <HelpIcon className="w-5 h-5" />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-[#061F49] uppercase">
              {activeHelp.title}
            </h1>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">{activeHelp.body}</p>

          <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-wrap gap-2">
            {(Object.keys(helpMap) as Array<keyof typeof helpMap>).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => onNavigate({ view: 'help', topic: key })}
                className={`px-3 py-1.5 rounded-sm text-xs font-bold cursor-pointer ${
                  route.topic === key
                    ? 'bg-[#061F49] text-white'
                    : 'bg-[#F5F5F5] text-[#061F49] hover:bg-neutral-200'
                }`}
              >
                {helpMap[key].title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
