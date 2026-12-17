import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { AppRoute, Category, CategorySlug, CustomerAccount } from '../types/store';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  categories: Category[];
  cartCount: number;
  searchQuery: string;
  currentRoute: AppRoute;
  displayPhone: string;
  customer: CustomerAccount;
  onSearchSubmit: (query: string) => void;
  onNavigate: (route: AppRoute) => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  categories,
  cartCount,
  searchQuery,
  currentRoute,
  displayPhone,
  customer,
  onSearchSubmit,
  onNavigate,
  onOpenCart,
  onOpenAccount,
}) => {
  const [inputValue, setInputValue] = useState(searchQuery);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(inputValue);
    setMobileMenuOpen(false);
  };

  const handleSelectCategory = (slug: CategorySlug) => {
    setCategoriesOpen(false);
    setMobileMenuOpen(false);
    onNavigate({ view: 'catalog', categorySlug: slug });
  };

  const navItems: Array<{ label: string; route: AppRoute; active: boolean }> = [
    { label: 'Início', route: { view: 'home' }, active: currentRoute.view === 'home' },
    {
      label: 'Produtos',
      route: { view: 'catalog' },
      active: currentRoute.view === 'catalog' && !currentRoute.onlyOffers,
    },
    {
      label: 'Ofertas',
      route: { view: 'catalog', onlyOffers: true },
      active: currentRoute.view === 'catalog' && Boolean(currentRoute.onlyOffers),
    },
    { label: 'Serviços', route: { view: 'services' }, active: currentRoute.view === 'services' },
    { label: 'Sobre Nós', route: { view: 'about' }, active: currentRoute.view === 'about' },
    { label: 'Contato', route: { view: 'contact' }, active: currentRoute.view === 'contact' },
  ];

  const cartLabel = cartCount === 1 ? '1 item' : `${cartCount} itens`;

  return (
    <header className="w-full bg-white sticky top-0 z-40 shadow-sm">
      {/* Row 1: White Upper Header */}
      <div className="bg-white border-b border-neutral-200/80">
        <div className="max-w-[1260px] mx-auto px-4 lg:px-6 py-3 flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile menu button + Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#061F49] hover:text-[#F58220] rounded-md focus-visible:outline-2 focus-visible:outline-[#F58220]"
              aria-label="Abrir menu de navegação"
            >
              <Menu className="w-6 h-6" />
            </button>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'home' });
              }}
              aria-label="Depósito Baratão - Página inicial"
              className="focus-visible:outline-2 focus-visible:outline-[#F58220] rounded-sm"
            >
              <BrandLogo variant="header" />
            </a>
          </div>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="hidden md:flex flex-1 max-w-[480px] items-center bg-[#F5F5F5] border border-neutral-200 rounded-md overflow-hidden focus-within:border-[#061F49] focus-within:ring-1 focus-within:ring-[#061F49] transition-colors"
            role="search"
          >
            <label htmlFor="desktop-search-input" className="sr-only">
              Pesquisar produtos
            </label>
            <input
              id="desktop-search-input"
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="O que você está procurando?"
              className="w-full bg-transparent px-4 py-2.5 text-sm text-[#1A2433] placeholder:text-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Buscar produtos"
              className="px-4 py-2.5 text-[#061F49] hover:text-[#F58220] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Right Actions: Minha Conta & Meu Carrinho */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F58220] rounded-md p-1"
              aria-label="Minha Conta e Gerenciamento"
            >
              <User className="w-6 h-6 text-[#061F49] group-hover:text-[#F58220] transition-colors stroke-[1.75]" />
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-xs font-bold text-[#061F49] whitespace-nowrap">
                  Minha Conta
                </span>
                <span className="text-[11px] text-neutral-500 whitespace-nowrap max-w-[130px] truncate">
                  {customer.name ? customer.name : 'Entrar / Cadastrar'}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F58220] rounded-md p-1 relative"
              aria-label={`Meu Carrinho, ${cartLabel}`}
            >
              <div className="relative">
                <ShoppingCart className="w-6 h-6 text-[#061F49] group-hover:text-[#F58220] transition-colors stroke-[1.75]" />
                {cartCount > 0 && (
                  <span className="sm:hidden absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F58220] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-xs font-bold text-[#061F49] whitespace-nowrap">
                  Meu Carrinho
                </span>
                <span className="text-[11px] font-semibold text-[#F58220] tabular-nums whitespace-nowrap">
                  {cartLabel}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-3">
          <form
            onSubmit={handleSubmit}
            className="flex items-center bg-[#F5F5F5] border border-neutral-200 rounded-md overflow-hidden"
            role="search"
          >
            <label htmlFor="mobile-search-input" className="sr-only">
              Pesquisar produtos
            </label>
            <input
              id="mobile-search-input"
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="O que você está procurando?"
              className="w-full bg-transparent px-3.5 py-2 text-sm text-[#1A2433] placeholder:text-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Buscar produtos"
              className="px-3.5 py-2 text-[#061F49] hover:text-[#F58220]"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Row 2: Deep Navy Navigation Bar */}
      <nav
        aria-label="Navegação principal"
        className="hidden lg:block bg-[#061F49] text-white"
      >
        <div className="max-w-[1260px] mx-auto px-4 lg:px-6 flex items-center justify-between h-12">
          <div className="flex items-center">
            {/* Orange All Categories Dropdown Button */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                aria-expanded={categoriesOpen}
                aria-haspopup="true"
                className="h-12 px-5 bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs tracking-wider uppercase flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Menu className="w-4 h-4" />
                <span>Todas as Categorias</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    categoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {categoriesOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full w-64 bg-white text-[#061F49] shadow-xl border border-neutral-200 rounded-b-md py-1.5 z-50"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectCategory(cat.slug)}
                      className="w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-[#F5F5F5] hover:text-[#F58220] flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-neutral-400">→</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Primary Nav Links */}
            <ul className="flex items-center gap-6 xl:gap-7 ml-7">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className={`font-display text-[13px] font-semibold tracking-wide uppercase whitespace-nowrap transition-colors py-1 border-b-2 ${
                      item.active
                        ? 'text-[#F58220] border-[#F58220]'
                        : 'text-white border-transparent hover:text-[#F58220]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Highlighted Phone Number */}
          <a
            href={`tel:${displayPhone.replace(/\D/g, '')}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'contact' });
            }}
            className="flex items-center gap-2.5 shrink-0 group py-1"
            aria-label={`Atendimento por telefone ${displayPhone}`}
          >
            <span className="w-8 h-8 rounded-full border border-[#F58220]/60 flex items-center justify-center text-[#F58220] group-hover:bg-[#F58220] group-hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-[15px] tracking-wide text-white tabular-nums whitespace-nowrap">
                {displayPhone}
              </span>
              <span className="text-[10px] font-bold tracking-wider uppercase text-[#F58220] mt-0.5">
                Atendimento
              </span>
            </div>
          </a>
        </div>
      </nav>

      {/* Mobile Slide-Over Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
        >
          <div
            className="fixed inset-0 bg-[#061F49]/60 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col overflow-y-auto">
            <div className="bg-[#061F49] text-white px-5 py-4 flex items-center justify-between">
              <BrandLogo variant="footer" compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="p-2 text-white hover:text-[#F58220]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-neutral-200">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Navegação
              </p>
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate(item.route);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-md font-display font-semibold text-sm ${
                        item.active
                          ? 'bg-[#061F49] text-white'
                          : 'text-[#061F49] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigate({ view: 'admin' });
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-md font-display font-semibold text-sm text-[#F58220] hover:bg-[#F5F5F5]"
                  >
                    Gerenciar Catálogo
                  </button>
                </li>
              </ul>
            </div>

            <div className="p-4 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Categorias
              </p>
              <div className="grid grid-cols-1 gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleSelectCategory(cat.slug)}
                    className="w-full text-left px-3 py-2 rounded-md text-sm text-neutral-700 hover:bg-[#F5F5F5] hover:text-[#061F49] font-medium"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-[#061F49] text-white">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F58220]" />
                <span className="font-display font-bold text-sm tabular-nums">
                  {displayPhone}
                </span>
              </div>
              <p className="text-xs text-white/75 mt-1">
                Avenida Saul Elkind, 4005 · Londrina - PR
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
