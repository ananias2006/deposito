import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  Trash2,
} from 'lucide-react';
import { INITIAL_PRODUCTS, INITIAL_STORE_SETTINGS } from '../data/seed';
import {
  AppRoute,
  Category,
  CategorySlug,
  Product,
  StoreSettings,
} from '../types/store';
import { formatBRL, slugify, validateProductInput } from '../utils/storeLogic';

interface AdminManagerPageProps {
  products: Product[];
  categories: Category[];
  settings: StoreSettings;
  onSaveProducts: (products: Product[]) => void;
  onSaveSettings: (settings: StoreSettings) => void;
  onNavigate: (route: AppRoute) => void;
}

export const AdminManagerPage: React.FC<AdminManagerPageProps> = ({
  products,
  categories,
  settings,
  onSaveProducts,
  onSaveSettings,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'store'>('products');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [categorySlug, setCategorySlug] = useState<CategorySlug>('cimento');
  const [price, setPrice] = useState('99.90');
  const [unitLabel, setUnitLabel] = useState('unidade');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [featured, setFeatured] = useState(true);
  const [isOffer, setIsOffer] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedBanner, setSavedBanner] = useState('');

  const [storeForm, setStoreForm] = useState<StoreSettings>(settings);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSku('');
    setCategorySlug('cimento');
    setPrice('99.90');
    setUnitLabel('unidade');
    setShortDescription('');
    setFullDescription('');
    setImageUrl('');
    setFeatured(true);
    setIsOffer(false);
    setErrors({});
  };

  const handleEditClick = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setSku(product.sku);
    setCategorySlug(product.categorySlug);
    setPrice(String(product.price));
    setUnitLabel(product.unitLabel);
    setShortDescription(product.shortDescription);
    setFullDescription(product.fullDescription);
    setImageUrl(product.imageUrl);
    setFeatured(product.featured);
    setIsOffer(product.isOffer);
    setErrors({});
    setActiveTab('products');
  };

  const handleDeleteProduct = (id: string) => {
    onSaveProducts(products.filter((p) => p.id !== id));
    if (editingId === id) resetForm();
    setSavedBanner('Produto removido do catálogo.');
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(price.replace(',', '.'));
    const check = validateProductInput({
      name,
      shortDescription,
      price: parsedPrice,
      categorySlug,
    });
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    const cleanName = name.trim();
    const cleanSku = sku.trim() || `BAR-${String(products.length + 1).padStart(3, '0')}`;
    const generatedSlug = slugify(cleanName) || `produto-${Date.now()}`;

    if (editingId) {
      const updated = products.map((p) =>
        p.id === editingId
          ? {
              ...p,
              name: cleanName,
              sku: cleanSku,
              slug: generatedSlug,
              categorySlug,
              price: parsedPrice,
              unitLabel: unitLabel.trim() || 'unidade',
              shortDescription: shortDescription.trim(),
              fullDescription: fullDescription.trim() || shortDescription.trim(),
              imageUrl: imageUrl.trim(),
              featured,
              isOffer,
            }
          : p,
      );
      onSaveProducts(updated);
      setSavedBanner(`Produto "${cleanName}" atualizado com sucesso.`);
      resetForm();
    } else {
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        slug: `${generatedSlug}-${Date.now().toString().slice(-4)}`,
        sku: cleanSku,
        name: cleanName,
        shortDescription: shortDescription.trim(),
        fullDescription: fullDescription.trim() || shortDescription.trim(),
        categorySlug,
        price: parsedPrice,
        unitLabel: unitLabel.trim() || 'unidade',
        imageUrl: imageUrl.trim(),
        featured,
        isOffer,
        inStock: true,
        specs: [
          { label: 'Código (SKU)', value: cleanSku },
          { label: 'Unidade de venda', value: unitLabel.trim() || 'unidade' },
        ],
      };
      onSaveProducts([newProduct, ...products]);
      setSavedBanner(`Produto "${cleanName}" cadastrado com sucesso.`);
      resetForm();
    }
  };

  const handleSaveStoreForm = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(storeForm);
    setSavedBanner('Configurações da loja e integrações atualizadas.');
  };

  return (
    <section className="w-full bg-[#F5F5F5] py-8 lg:py-10 min-h-[600px]">
      <div className="max-w-[1260px] mx-auto px-4 lg:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'home' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#061F49] hover:text-[#F58220] mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar para a loja</span>
            </button>
            <h1 className="font-display font-extrabold text-2xl text-[#061F49] uppercase">
              Gerenciamento de Catálogo e Loja
            </h1>
            <p className="text-xs text-neutral-600 mt-1">
              Cadastre produtos reais, substitua os itens demonstrativos e configure vídeos, Google Avaliações, WhatsApp e marcas parceiras.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-sm font-display font-bold text-xs uppercase tracking-wider cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-[#061F49] text-white'
                  : 'bg-white text-[#061F49] border border-neutral-300'
              }`}
            >
              Produtos ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('store')}
              className={`px-4 py-2 rounded-sm font-display font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'store'
                  ? 'bg-[#061F49] text-white'
                  : 'bg-white text-[#061F49] border border-neutral-300'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Vídeos & Integrações</span>
            </button>
          </div>
        </div>

        {savedBanner && (
          <div
            role="status"
            className="mb-5 px-4 py-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-sm text-xs font-semibold flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-700" />
              {savedBanner}
            </span>
            <button
              type="button"
              onClick={() => setSavedBanner('')}
              className="underline cursor-pointer"
            >
              Fechar
            </button>
          </div>
        )}

        {activeTab === 'products' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Product Form */}
            <form
              onSubmit={handleProductSubmit}
              className="lg:col-span-5 bg-white border border-neutral-200 rounded-md p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <h2 className="font-display font-bold text-base text-[#061F49] uppercase">
                  {editingId ? 'Editar Produto' : 'Novo Produto'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs font-semibold text-[#F58220] hover:underline cursor-pointer"
                  >
                    Cancelar edição
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="adm-name" className="block text-xs font-bold text-[#061F49] mb-1">
                  Nome do Produto *
                </label>
                <input
                  id="adm-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Cimento CP II 50kg"
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="adm-cat" className="block text-xs font-bold text-[#061F49] mb-1">
                    Categoria *
                  </label>
                  <select
                    id="adm-cat"
                    value={categorySlug}
                    onChange={(e) => setCategorySlug(e.target.value as CategorySlug)}
                    className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#061F49]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="adm-price" className="block text-xs font-bold text-[#061F49] mb-1">
                    Preço (R$) *
                  </label>
                  <input
                    id="adm-price"
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="99.90"
                    className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm tabular-nums focus:outline-none focus:border-[#061F49]"
                  />
                  {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="adm-sku" className="block text-xs font-bold text-[#061F49] mb-1">
                    Código SKU
                  </label>
                  <input
                    id="adm-sku"
                    type="text"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    placeholder="BAR-001"
                    className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
                  />
                </div>
                <div>
                  <label htmlFor="adm-unit" className="block text-xs font-bold text-[#061F49] mb-1">
                    Unidade
                  </label>
                  <input
                    id="adm-unit"
                    type="text"
                    value={unitLabel}
                    onChange={(e) => setUnitLabel(e.target.value)}
                    placeholder="saco 50kg / unidade"
                    className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adm-short" className="block text-xs font-bold text-[#061F49] mb-1">
                  Descrição Curta *
                </label>
                <input
                  id="adm-short"
                  type="text"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Resumo exibido no card do produto"
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
                />
                {errors.shortDescription && (
                  <p className="text-xs text-red-600 mt-1">{errors.shortDescription}</p>
                )}
              </div>

              <div>
                <label htmlFor="adm-full" className="block text-xs font-bold text-[#061F49] mb-1">
                  Descrição Completa
                </label>
                <textarea
                  id="adm-full"
                  rows={3}
                  value={fullDescription}
                  onChange={(e) => setFullDescription(e.target.value)}
                  placeholder="Detalhes técnicos exibidos na página do produto"
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
                />
              </div>

              <div>
                <label htmlFor="adm-img" className="block text-xs font-bold text-[#061F49] mb-1">
                  URL da Imagem do Produto
                </label>
                <input
                  id="adm-img"
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... (opcional)"
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[#061F49]"
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#061F49] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="accent-[#061F49]"
                  />
                  <span>Exibir em Destaques</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#F58220] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isOffer}
                    onChange={(e) => setIsOffer(e.target.checked)}
                    className="accent-[#F58220]"
                  />
                  <span>Marcar como Oferta</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F58220] hover:bg-[#DF7112] text-white font-display font-bold text-xs uppercase tracking-wider py-3 rounded-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{editingId ? 'Salvar Alterações' : 'Cadastrar Produto'}</span>
              </button>
            </form>

            {/* Product List */}
            <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-md p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4">
                <h2 className="font-display font-bold text-base text-[#061F49] uppercase">
                  Produtos Cadastrados
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    onSaveProducts(INITIAL_PRODUCTS);
                    resetForm();
                    setSavedBanner('Catálogo restaurado para os itens demonstrativos.');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-[#061F49] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restaurar Padrão</span>
                </button>
              </div>

              <div className="divide-y divide-neutral-200">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-[#061F49] truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {product.sku} · {product.categorySlug} ·{' '}
                        <span className="font-bold text-[#F58220] tabular-nums">
                          {formatBRL(product.price)}
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditClick(product)}
                        aria-label={`Editar ${product.name}`}
                        className="px-3 py-1.5 border border-neutral-300 hover:border-[#061F49] rounded-sm text-xs font-semibold text-[#061F49] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Editar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(product.id)}
                        aria-label={`Excluir ${product.name}`}
                        className="px-3 py-1.5 border border-red-200 hover:bg-red-50 rounded-sm text-xs font-semibold text-red-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Excluir</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSaveStoreForm}
            className="bg-white border border-neutral-200 rounded-md p-6 max-w-3xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="font-display font-bold text-base text-[#061F49] uppercase">
                Vídeos da Hero e Integrações Oficiais
              </h2>
              <button
                type="button"
                onClick={() => {
                  setStoreForm(INITIAL_STORE_SETTINGS);
                  onSaveSettings(INITIAL_STORE_SETTINGS);
                  setSavedBanner('Configurações restauradas.');
                }}
                className="text-xs font-semibold text-neutral-500 hover:text-[#061F49] cursor-pointer"
              >
                Restaurar padrão
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-wa" className="block text-xs font-bold text-[#061F49] mb-1">
                  WhatsApp (DDI + DDD + Número)
                </label>
                <input
                  id="set-wa"
                  type="text"
                  value={storeForm.whatsappDigits}
                  onChange={(e) =>
                    setStoreForm({ ...storeForm, whatsappDigits: e.target.value })
                  }
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="set-phone" className="block text-xs font-bold text-[#061F49] mb-1">
                  Telefone exibido no site
                </label>
                <input
                  id="set-phone"
                  type="text"
                  value={storeForm.displayPhone}
                  onChange={(e) =>
                    setStoreForm({ ...storeForm, displayPhone: e.target.value })
                  }
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm tabular-nums"
                />
              </div>
            </div>

            <div>
              <label htmlFor="set-vid-desk" className="block text-xs font-bold text-[#061F49] mb-1">
                URL do Vídeo Hero (Desktop)
              </label>
              <input
                id="set-vid-desk"
                type="text"
                value={storeForm.heroDesktopVideoUrl}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, heroDesktopVideoUrl: e.target.value })
                }
                className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label htmlFor="set-vid-mob" className="block text-xs font-bold text-[#061F49] mb-1">
                URL do Vídeo Hero (Mobile Vertical)
              </label>
              <input
                id="set-vid-mob"
                type="text"
                value={storeForm.heroMobileVideoUrl}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, heroMobileVideoUrl: e.target.value })
                }
                className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-gplace" className="block text-xs font-bold text-[#061F49] mb-1">
                  Google Place ID (Avaliações)
                </label>
                <input
                  id="set-gplace"
                  type="text"
                  value={storeForm.googlePlaceId}
                  onChange={(e) =>
                    setStoreForm({ ...storeForm, googlePlaceId: e.target.value })
                  }
                  placeholder="Ex.: ChIJ..."
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="set-ga" className="block text-xs font-bold text-[#061F49] mb-1">
                  Google Analytics ID (GA4)
                </label>
                <input
                  id="set-ga"
                  type="text"
                  value={storeForm.gaMeasurementId}
                  onChange={(e) =>
                    setStoreForm({ ...storeForm, gaMeasurementId: e.target.value })
                  }
                  placeholder="G-XXXXXXXXXX"
                  className="w-full border border-neutral-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#061F49] hover:bg-[#082D63] text-white font-display font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-sm cursor-pointer"
            >
              Salvar Configurações
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
