import { useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { IMAGES, RebostCategory, RebostProduct } from '../data/triassaData';
import { ResilientImage } from './ResilientImage';
import { ProvisionIllustration } from './ProvisionIllustration';

interface RebostSectionProps {
  products: RebostProduct[];
  cart: Record<string, number>;
  onUpdateQty: (productId: string, delta: number) => void;
  onGoToWaitlist: () => void;
}

type FilterTab = 'tots' | RebostCategory;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'tots', label: 'Tot el catàleg' },
  { id: 'kits', label: 'Kits de menjar i supervivència' },
  { id: 'rebost', label: 'Opció Rebost' },
  { id: 'experiencies', label: 'Cel i Rebost / Regals' },
];

export function RebostSection({
  products,
  cart,
  onUpdateQty,
  onGoToWaitlist,
}: RebostSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('tots');
  const [selectedProduct, setSelectedProduct] = useState<RebostProduct | null>(null);

  const visibleProducts =
    activeFilter === 'tots'
      ? products
      : products.filter((p) => p.category === activeFilter);

  const totalItems = Object.values(cart).reduce((acc, q) => acc + q, 0);
  const totalNet = products.reduce(
    (sum, item) => sum + (cart[item.id] || 0) * item.price,
    0
  );

  return (
    <section id="rebost" className="py-20 lg:py-28 bg-[#F4EFE6] scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Intro */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-wider text-[#A65D43] mb-3">
              Opció Rebost · Kits de menjar i supervivència 72 h
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.5vw,3.1rem)] font-medium leading-[1.1] text-[#1C1A17] [text-wrap:balance]">
              El Rebost del búnquer i els kits de provisions.
            </h2>
          </div>
          <div className="lg:col-span-5 text-[15px] text-[#4C473F] leading-relaxed">
            Cada estada inclou la{' '}
            <strong className="font-medium text-[#1C1A17]">Caixa de provisions artesanes</strong> i
            accés al rebost del refugi. A més, podeu completar l’experiència amb els nostres{' '}
            <strong className="font-medium text-[#1C1A17]">
              kits de menjar, racions de camp i kits temàtics de supervivència i orientació 72 h
            </strong>{' '}
            per gaudir a la finca o emportar-vos a casa.
          </div>
        </div>

        {/* Destacat Opció Rebost i Cuina soterrada */}
        <div className="mb-12 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm overflow-hidden grid lg:grid-cols-12 items-stretch">
          <figure className="lg:col-span-6 relative min-h-[260px] lg:min-h-[320px] bg-[#1C1A17]">
            <ResilientImage
              src={IMAGES.bunkerCuinaRebost}
              alt="Cuina i rebost soterrat del búnquer de la Triassa amb prestatges de conserves locals, pa de pagès, hortalisses i fogons equipats"
              fallbackTitle="Opció Rebost i cuina del refugi"
              className="w-full h-full lg:h-full object-cover"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14120F]/75 to-transparent"
              aria-hidden="true"
            />
            <figcaption className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-[#EFE9DF]">
              Recreació del projecte · Cuina i rebost de proximitat dins la volta del refugi
            </figcaption>
          </figure>

          <div className="lg:col-span-6 p-7 lg:p-9 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-mono text-[#4A5D4E] mb-2">
                Opció Rebost · Inclosa amb l’estada
              </p>
              <h3 className="font-serif text-3xl font-medium text-[#1C1A17] mb-3">
                Menjar bé sense sortir del silenci de la finca.
              </h3>
              <p className="text-sm text-[#4C473F] leading-relaxed mb-4">
                Tant al racó de rebost del mòdul doble com a la cuina equipada del búnquer trobareu
                pots de conserves locals, pa de forn del poble, oli verge extra, formatges, mel de
                les Guilleries i hortalisses de temporada.
              </p>
              <ul className="space-y-1.5 text-xs text-[#4C473F]">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                  <span>Caixa de provisions artesanes servida dins del refugi el primer vespre</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                  <span>Rebost d’autoservei obert durant l’estada + Lot de temporada (32 € nets)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                  <span>
                    Kits de menjar i supervivència 72 h temàtics (ús recreatiu; no són equips de
                    protecció civil)
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#E7DFD2]">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1C1A17] text-[#F4EFE6]'
                        : 'bg-[#EFE9DD] text-[#4C473F] hover:text-[#1C1A17]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProducts.map((product) => {
            const qty = cart[product.id] || 0;
            return (
              <article
                key={product.id}
                className="group bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="block w-full aspect-[4/3] overflow-hidden bg-[#EBE4D7] text-left cursor-pointer focus-visible:outline-none"
                    aria-label={`Veure contingut de ${product.name}`}
                  >
                    {product.image ? (
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ProvisionIllustration
                        variant={product.illustrationKey || 'breakfast'}
                        title={product.name}
                      />
                    )}
                  </button>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6B645A] mb-2">
                      <span>{product.availabilityLabel}</span>
                      <span className="font-mono text-[11px]">{product.sku}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#1C1A17] leading-snug mb-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="text-left hover:text-[#4A5D4E] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="text-sm text-[#4C473F] leading-relaxed mb-4">
                      {product.summary}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs font-medium text-[#4A5D4E] underline underline-offset-4 hover:text-[#1C1A17] cursor-pointer"
                    >
                      Veure què inclou ({product.contents.length})
                    </button>
                  </div>
                </div>

                {/* Aligned Price & Control Baseline */}
                <div className="px-6 py-4 border-t border-[#E7DFD2] bg-[#F1ECE2] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-lg font-medium text-[#1C1A17] tabular-nums">
                      {product.includedInStay ? 'Inclosa' : `${product.price} € nets`}
                    </div>
                    <div className="text-[11px] text-[#5C554B]">{product.vatNote}</div>
                  </div>

                  {product.includedInStay ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5D4E] whitespace-nowrap shrink-0">
                      <Check className="w-3.5 h-3.5" />
                      <span>Amb l’estada</span>
                    </span>
                  ) : qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onUpdateQty(product.id, 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Afegir</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center border border-[#4A5D4E] rounded-sm bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`Treure una unitat de ${product.name}`}
                        className="w-9 h-9 inline-flex items-center justify-center text-[#4A5D4E] hover:bg-[#F4EFE6] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono text-sm font-medium text-[#1C1A17] tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`Afegir una unitat de ${product.name}`}
                        className="w-9 h-9 inline-flex items-center justify-center text-[#4A5D4E] hover:bg-[#F4EFE6] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Selected Add-ons Summary Strip */}
        {totalItems > 0 && (
          <div className="mt-10 p-5 sm:p-6 bg-[#FAF7F1] border border-[#4A5D4E]/40 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="font-medium text-[#1C1A17]">
                {totalItems} {totalItems === 1 ? 'element afegit' : 'elements afegits'} (Kits i Rebost)
              </span>
              <span className="text-[#CFC6B6]" aria-hidden="true">|</span>
              <span className="font-mono text-[#4A5D4E] font-medium tabular-nums">
                +{totalNet} € nets (+ IVA)
              </span>
            </div>
            <button
              type="button"
              onClick={onGoToWaitlist}
              className="px-5 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Continuar a la llista d’espera
            </button>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rebost-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14120F]/70 backdrop-blur-[2px]"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-[#F4EFE6] border border-[#DDD4C5] rounded-sm max-w-2xl w-full overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDD4C5] bg-[#FAF7F1]">
              <div className="text-xs font-mono text-[#6B645A]">
                {selectedProduct.availabilityLabel} · {selectedProduct.sku}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tancar detall"
                className="w-9 h-9 inline-flex items-center justify-center text-[#524C43] hover:text-[#1C1A17] hover:bg-[#EBE4D7] rounded-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              <div className="aspect-[16/9] rounded-sm overflow-hidden bg-[#EBE4D7]">
                {selectedProduct.image ? (
                  <ResilientImage
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fallbackTitle={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ProvisionIllustration
                    variant={selectedProduct.illustrationKey || 'breakfast'}
                    title={selectedProduct.name}
                  />
                )}
              </div>

              <div>
                <h3
                  id="rebost-modal-title"
                  className="font-serif text-3xl font-medium text-[#1C1A17] mb-2"
                >
                  {selectedProduct.name}
                </h3>
                <p className="text-sm text-[#4C473F] leading-relaxed">
                  {selectedProduct.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DDD4C5]">
                <h4 className="text-xs font-mono text-[#6B645A] mb-3">Què inclou</h4>
                <ul className="space-y-2 text-sm text-[#1C1A17]">
                  {selectedProduct.contents.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#4A5D4E] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#DDD4C5] bg-[#FAF7F1] flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xl font-medium text-[#1C1A17] tabular-nums">
                  {selectedProduct.includedInStay ? 'Inclosa' : `${selectedProduct.price} € nets`}
                </div>
                <div className="text-xs text-[#6B645A]">{selectedProduct.vatNote}</div>
              </div>

              {!selectedProduct.includedInStay && (
                <button
                  type="button"
                  onClick={() => {
                    onUpdateQty(selectedProduct.id, 1);
                    setSelectedProduct(null);
                  }}
                  className="px-5 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  Afegir a la sol·licitud
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
