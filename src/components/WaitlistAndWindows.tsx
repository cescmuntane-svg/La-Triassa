import { FormEvent, useMemo, useState } from 'react';
import { Check, LockOpen, Minus, Plus, ShieldCheck } from 'lucide-react';
import {
  PRICING_PRESETS,
  PricePerception,
  PricingConfig,
  QUARTERLY_WINDOWS,
  RebostProduct,
  TRUNK_GAMES,
  WaitlistProfile,
  WaitlistSubmission,
} from '../data/triassaData';

interface WaitlistAndWindowsProps {
  pricingConfig: PricingConfig;
  products: RebostProduct[];
  profile: WaitlistProfile;
  selectedGameId: string;
  digitalDisconnectOptIn: boolean;
  challenge72h: boolean;
  cart: Record<string, number>;
  onChangeProfile: (p: WaitlistProfile) => void;
  onSelectGame: (gameId: string) => void;
  onToggleDigitalDisconnect: () => void;
  onToggleChallenge72h: () => void;
  onUpdateAddonQty: (productId: string, delta: number) => void;
  onSubmitWaitlist: (entry: WaitlistSubmission) => void;
}

const PROFILE_TABS: { id: WaitlistProfile; label: string; hint: string }[] = [
  { id: 'parella', label: 'Opció Parelles', hint: 'Mòdul doble · 2 places' },
  { id: 'grup', label: 'Opció Grups (fins a 6)', hint: 'Mòdul de grup' },
  { id: 'empresa', label: 'Empreses', hint: 'Dimarts–dijous · 12 pers.' },
  { id: 'escola', label: 'Escoles', hint: 'De la Feixa a la Cova · 24 al.' },
];

const PERCEPTION_OPTIONS: PricePerception[] = [
  'Preu molt adequat per tot el que inclou',
  'Raonable per l’exclusivitat i la privacitat',
  'Una mica alt, però m’hi apuntaria',
  'Massa elevat per al meu pressupost',
];

export function WaitlistAndWindows({
  pricingConfig,
  products,
  profile,
  selectedGameId,
  digitalDisconnectOptIn,
  challenge72h,
  cart,
  onChangeProfile,
  onSelectGame,
  onToggleDigitalDisconnect,
  onToggleChallenge72h,
  onUpdateAddonQty,
  onSubmitWaitlist,
}: WaitlistAndWindowsProps) {
  const [selectedWindowId, setSelectedWindowId] = useState<string>(QUARTERLY_WINDOWS[1].id);
  const [preferredDates, setPreferredDates] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [acceptedPrice, setAcceptedPrice] = useState(false);
  const [pricePerception, setPricePerception] = useState<PricePerception>(
    'Raonable per l’exclusivitat i la privacitat'
  );
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedEntry, setSubmittedEntry] = useState<WaitlistSubmission | null>(null);

  const activeWindow =
    QUARTERLY_WINDOWS.find((w) => w.id === selectedWindowId) || QUARTERLY_WINDOWS[1];
  const activePreset = PRICING_PRESETS.find((p) => p.id === pricingConfig.presetId);
  const activeTierLabel = activePreset ? activePreset.label : 'Tarifa personalitzada';
  const selectedGame = TRUNK_GAMES.find((g) => g.id === selectedGameId) || TRUNK_GAMES[0];

  const isLodgingProfile = profile === 'parella' || profile === 'grup';
  const stayNights = isLodgingProfile ? (challenge72h ? 3 : 2) : 1;

  // Dynamic indicative calculation driven live by Admin Price Elasticity config
  const calculation = useMemo(() => {
    let baseNightOrProgram = 0;
    let netStayOrProgram = 0;
    let vatPct = pricingConfig.lodgingVatPct;

    if (profile === 'parella') {
      baseNightOrProgram = Math.round(pricingConfig.baseNightlyNet * activeWindow.seasonalFactor);
      netStayOrProgram = baseNightOrProgram * stayNights;
      vatPct = pricingConfig.lodgingVatPct;
    } else if (profile === 'grup') {
      baseNightOrProgram = Math.round(
        (pricingConfig.baseNightlyNet + pricingConfig.groupModuleSupplementNet) *
          activeWindow.seasonalFactor
      );
      netStayOrProgram = baseNightOrProgram * stayNights;
      vatPct = pricingConfig.lodgingVatPct;
    } else if (profile === 'empresa') {
      baseNightOrProgram = pricingConfig.corporateDayNet;
      netStayOrProgram = pricingConfig.corporateDayNet;
      vatPct = pricingConfig.servicesVatPct;
    } else {
      baseNightOrProgram = pricingConfig.schoolOutingNet;
      netStayOrProgram = pricingConfig.schoolOutingNet;
      vatPct = pricingConfig.servicesVatPct;
    }

    const selectedAddons = products
      .filter((p) => !p.includedInStay && (cart[p.id] || 0) > 0)
      .map((p) => ({
        id: p.id,
        name: p.name,
        qty: cart[p.id],
        unitPrice: p.price,
        lineNet: p.price * cart[p.id],
      }));

    const netAddons = selectedAddons.reduce((sum, a) => sum + a.lineNet, 0);
    const vatStay = netStayOrProgram * (vatPct / 100);
    const vatAddons = netAddons * (pricingConfig.servicesVatPct / 100);
    const estimatedTotalNet = netStayOrProgram + netAddons;
    const estimatedTotalWithVat = Math.round(estimatedTotalNet + vatStay + vatAddons);

    return {
      baseNightOrProgram,
      netStayOrProgram,
      vatPct,
      selectedAddons,
      netAddons,
      estimatedTotalNet,
      estimatedTotalWithVat,
    };
  }, [profile, pricingConfig, activeWindow, stayNights, products, cart]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    if (fullName.trim().length < 2) {
      setFormError('Indiqueu el vostre nom complet.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Introduïu una adreça de correu electrònic vàlida.');
      return;
    }
    if ((profile === 'empresa' || profile === 'escola') && organizationName.trim().length < 2) {
      setFormError(
        profile === 'empresa'
          ? 'Indiqueu el nom de l’empresa.'
          : 'Indiqueu el nom del centre educatiu.'
      );
      return;
    }
    if (!acceptedPrice) {
      setFormError(
        'Cal confirmar que coneixeu el preu orientatiu i les condicions de la llista d’espera.'
      );
      return;
    }

    const prefix =
      profile === 'empresa'
        ? 'EMP'
        : profile === 'escola'
        ? 'ESC'
        : profile === 'grup'
        ? 'GRP'
        : 'PAR';
    const refId = `TRI-${prefix}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    const entry: WaitlistSubmission = {
      id: refId,
      createdAt: new Date().toISOString(),
      profile,
      status: 'Llista d’espera',
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      organizationName:
        profile === 'empresa' || profile === 'escola' ? organizationName.trim() : undefined,
      windowId: activeWindow.id,
      windowLabel: activeWindow.quarterLabel,
      preferredDates: preferredDates.trim() || activeWindow.datesRange,
      nights: stayNights,
      digitalDisconnectOptIn: (isLodgingProfile || profile === 'empresa') && (digitalDisconnectOptIn || challenge72h),
      challenge72h: isLodgingProfile && challenge72h,
      selectedGameId: selectedGame.id,
      selectedGameTitle: selectedGame.title,
      pricingTierLabel: activeTierLabel,
      baseRateTestedNet: calculation.baseNightOrProgram,
      netStayOrProgram: calculation.netStayOrProgram,
      netAddons: calculation.netAddons,
      estimatedTotalNet: calculation.estimatedTotalNet,
      estimatedTotalWithVat: calculation.estimatedTotalWithVat,
      addons: calculation.selectedAddons.map((a) => ({
        id: a.id,
        name: a.name,
        qty: a.qty,
        unitPrice: a.unitPrice,
      })),
      acceptedIndicativePrice: acceptedPrice,
      pricePerception,
      notes: notes.trim(),
    };

    onSubmitWaitlist(entry);
    setSubmittedEntry(entry);
    setFullName('');
    setEmail('');
    setPhone('');
    setOrganizationName('');
    setPreferredDates('');
    setAcceptedPrice(false);
    setNotes('');
  }

  return (
    <section
      id="llista-espera"
      className="py-20 lg:py-28 bg-[#EBE4D7] border-t border-[#DDD4C5] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#A65D43] mb-3">
              Obertura trimestral per finestres · Accés prioritari 48 h abans
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.5vw,3.1rem)] font-medium leading-[1.1] text-[#1C1A17] mb-3">
              Llista d’espera i configurador d’estada.
            </h2>
            <p className="text-[15px] text-[#4C473F] leading-relaxed">
              Amb només 2 búnquers soterrats en 12,9 hectàrees, no obrim un calendari massiu ni fem
              descomptes. Trieu Opció Parelles, Opció Grups, la desconnexió digital i els kits de
              menjar o rebost per rebre avís 48 hores abans de l’obertura.
            </p>
          </div>

          {/* 4-Profile Segmented Control */}
          <div
            role="tablist"
            aria-label="Seleccionar modalitat"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#DFD6C6] rounded-sm shrink-0"
          >
            {PROFILE_TABS.map((tab) => {
              const isActive = profile === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    onChangeProfile(tab.id);
                    setSubmittedEntry(null);
                  }}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#1C1A17] text-[#F4EFE6]'
                      : 'text-[#4C473F] hover:text-[#1C1A17]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            {/* 01. Finestra trimestral + Estada + Desconnexió Digital */}
            <div className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <h3 className="font-serif text-2xl font-medium text-[#1C1A17]">
                  01. Finestra trimestral i opcions del refugi
                </h3>
                <span className="text-xs font-mono text-[#4A5D4E]">
                  Inscripció gratuïta · Sense compromís
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {QUARTERLY_WINDOWS.map((win) => {
                  const isSelected = selectedWindowId === win.id;
                  const winNightNet = Math.round(
                    (profile === 'grup'
                      ? pricingConfig.baseNightlyNet + pricingConfig.groupModuleSupplementNet
                      : pricingConfig.baseNightlyNet) * win.seasonalFactor
                  );

                  return (
                    <button
                      key={win.id}
                      type="button"
                      onClick={() => {
                        setSelectedWindowId(win.id);
                        setSubmittedEntry(null);
                      }}
                      className={`text-left p-4 rounded-sm border transition-colors cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#1C1A17] text-[#F4EFE6] border-[#1C1A17]'
                          : 'bg-white text-[#1C1A17] border-[#DFD7C8] hover:border-[#4A5D4E]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1.5">
                          <span className={isSelected ? 'text-[#C8A97E]' : 'text-[#A65D43]'}>
                            {win.statusLabel}
                          </span>
                          <span className={isSelected ? 'text-[#B7AEA0]' : 'text-[#6B645A]'}>
                            {win.datesRange}
                          </span>
                        </div>
                        <div className="font-serif text-xl font-medium mb-1">
                          {win.quarterLabel}
                        </div>
                        <p
                          className={`text-xs leading-relaxed mb-3 ${
                            isSelected ? 'text-[#D6CFC2]' : 'text-[#5C554B]'
                          }`}
                        >
                          {win.seasonFocus}
                        </p>
                      </div>

                      <div
                        className={`pt-2.5 border-t flex items-center justify-between gap-2 text-[11px] font-mono ${
                          isSelected
                            ? 'border-white/15 text-[#E4DDD1]'
                            : 'border-[#ECE5D8] text-[#4A5D4E]'
                        }`}
                      >
                        <span className="truncate">{win.priorityOpenDate}</span>
                        {isLodgingProfile && (
                          <span className="shrink-0 tabular-nums">{winNightNet} €/nit</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Stay Length, Digital Disconnection Option & Game Trunk */}
              {(isLodgingProfile || profile === 'empresa') && (
                <div className="mt-6 pt-5 border-t border-[#E7DFD2] space-y-4">
                  {/* Opció Desconnexió Digital */}
                  <div className="p-4 bg-[#F4EFE6] border border-[#DDD4C5] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#4A5D4E]">
                        <LockOpen className="w-3.5 h-3.5" />
                        <span>Opció de Desconnexió Digital · Urna soterrada amb codi</span>
                      </div>
                      <p className="text-xs text-[#4C473F] leading-relaxed">
                        Sempre voluntària (0 €): deixeu el mòbil visible sota vidre amb el vostre
                        codi personal, amb accés immediat i zero penalitzacions.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onToggleDigitalDisconnect}
                      className={`px-4 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        digitalDisconnectOptIn || challenge72h
                          ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]'
                          : 'bg-white text-[#1C1A17] border-[#CFC6B6] hover:border-[#4A5D4E]'
                      }`}
                    >
                      {digitalDisconnectOptIn || challenge72h
                        ? 'Activada (0 €)'
                        : 'Activar urna digital'}
                    </button>
                  </div>

                  {isLodgingProfile && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-xs font-medium text-[#1C1A17] mb-2">
                          Durada de l’estada
                        </span>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => challenge72h && onToggleChallenge72h()}
                            className={`py-2.5 px-3 text-xs font-medium rounded-sm border cursor-pointer transition-colors ${
                              !challenge72h
                                ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]'
                                : 'bg-white text-[#4C473F] border-[#D7CEC0]'
                            }`}
                          >
                            2 nits (estàndard)
                          </button>
                          <button
                            type="button"
                            onClick={() => !challenge72h && onToggleChallenge72h()}
                            className={`py-2.5 px-3 text-xs font-medium rounded-sm border cursor-pointer transition-colors ${
                              challenge72h
                                ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]'
                                : 'bg-white text-[#4C473F] border-[#D7CEC0]'
                            }`}
                          >
                            3 nits · Repte 72 h
                          </button>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="waitlist-game-select"
                          className="block text-xs font-medium text-[#1C1A17] mb-2"
                        >
                          Bagul de joc mecànic inclòs
                        </label>
                        <select
                          id="waitlist-game-select"
                          value={selectedGameId}
                          onChange={(e) => onSelectGame(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none"
                        >
                          {TRUNK_GAMES.map((g) => (
                            <option key={g.id} value={g.id}>
                              {g.title} ({g.audience})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 02. Opció Rebost i Kits de Menjar / Supervivència */}
            <div className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h3 className="font-serif text-xl font-medium text-[#1C1A17]">
                  02. Opció Rebost, Kits de menjar o supervivència i Cel i Rebost
                </h3>
                <span className="text-xs text-[#6B645A]">Preus nets (+ IVA)</span>
              </div>

              {isLodgingProfile && (
                <div className="mb-4 p-3.5 bg-[#EFE9DD] border border-[#DDD4C5] rounded-sm flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-medium text-[#1C1A17]">
                      Opció Rebost · Caixa de provisions artesanes i cuina del refugi
                    </div>
                    <div className="text-[#5C554B]">
                      Sopar de producte del territori servit al búnquer + rebost d’autoservei
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[#4A5D4E] shrink-0">
                    <Check className="w-3.5 h-3.5" />
                    <span>Inclosa</span>
                  </span>
                </div>
              )}

              <div className="divide-y divide-[#E7DFD2]">
                {products
                  .filter((p) => !p.includedInStay)
                  .map((item) => {
                    const qty = cart[item.id] || 0;
                    return (
                      <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#1C1A17] truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#6B645A]">{item.vatNote}</div>
                        </div>

                        <div className="flex items-center gap-3.5 shrink-0">
                          <span className="font-mono text-sm font-medium text-[#1C1A17] tabular-nums">
                            {item.price} €
                          </span>
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onUpdateAddonQty(item.id, 1)}
                              className="px-3 py-1.5 text-xs font-medium text-[#1C1A17] border border-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#F4EFE6] rounded-sm transition-colors cursor-pointer"
                            >
                              + Afegir
                            </button>
                          ) : (
                            <div className="inline-flex items-center border border-[#4A5D4E] rounded-sm bg-white">
                              <button
                                type="button"
                                onClick={() => onUpdateAddonQty(item.id, -1)}
                                aria-label={`Treure ${item.name}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#4A5D4E] hover:bg-[#F4EFE6] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center font-mono text-xs font-medium tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateAddonQty(item.id, 1)}
                                aria-label={`Afegir un altre ${item.name}`}
                                className="w-7 h-7 inline-flex items-center justify-center text-[#4A5D4E] hover:bg-[#F4EFE6] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Transparència i garanties (Fase de validació) */}
            <div className="bg-[#F4EFE6] border border-[#DDD4C5] rounded-sm p-6 space-y-3 text-xs text-[#4C473F] leading-relaxed">
              <div className="flex items-center gap-2 font-mono text-[#4A5D4E] font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Compromís de transparència (fase de validació)</span>
              </div>
              <ul className="space-y-2">
                <li>
                  • <strong>Recreacions del projecte:</strong> les imatges dels 2 búnquers, la
                  cúpula i les urnes són recreacions arquitectòniques del projecte en curs.
                </li>
                <li>
                  • <strong>Sense promesa de protecció civil:</strong> la Triassa és un refugi rural
                  d’arquitectura singular i els kits de supervivència/orientació tenen ús recreatiu.
                </li>
                <li>
                  • <strong>Llista d’espera gratuïta:</strong> inscriure’s no comporta cap cobrament
                  ni garanteix plaça fins a l’habilitació definitiva (G6, primera nit prevista 7
                  d’abril de 2028; reconfirmació sense cobrament el 25 de febrer de 2028).
                </li>
                <li>
                  • <strong>Garanties:</strong> pla B garantit en cas de mal temps, mínim de 8
                  places als tastos (amb avís 7 dies abans) i devolució íntegra sense comissions.
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: Waitlist Form & Transparent Price Summary */}
          <div className="lg:col-span-5 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6 sm:p-7">
            {submittedEntry ? (
              <div className="space-y-6">
                <div className="pb-5 border-b border-[#E7DFD2]">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#4A5D4E] mb-2">
                    <Check className="w-4 h-4" />
                    <span>Inscripció registrada · {submittedEntry.id}</span>
                  </div>
                  <h3 className="font-serif text-3xl font-medium text-[#1C1A17]">
                    Ja formeu part de la llista d’espera.
                  </h3>
                  <p className="text-sm text-[#4C473F] mt-2 leading-relaxed">
                    Gràcies, {submittedEntry.fullName}. Rebreu l’avís amb 48 hores de prioritat
                    abans d’obrir la finestra <strong>{submittedEntry.windowLabel}</strong>. No s’ha
                    efectuat cap cobrament.
                  </p>
                </div>

                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B645A]">Modalitat</dt>
                    <dd className="font-medium text-[#1C1A17] capitalize">
                      {submittedEntry.profile === 'parella'
                        ? 'Opció Parelles (2 pl.)'
                        : submittedEntry.profile === 'grup'
                        ? 'Opció Grups (fins a 6)'
                        : submittedEntry.profile}
                      {submittedEntry.organizationName
                        ? ` · ${submittedEntry.organizationName}`
                        : ''}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B645A]">Finestra / Dates</dt>
                    <dd className="font-medium text-[#1C1A17] text-right">
                      {submittedEntry.preferredDates}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6B645A]">Desconnexió digital</dt>
                    <dd className="text-[#1C1A17] text-right">
                      {submittedEntry.challenge72h
                        ? 'Urna soterrada + Repte 72 h'
                        : submittedEntry.digitalDisconnectOptIn
                        ? 'Urna soterrada activada (voluntària)'
                        : 'Opcional a l’arribada'}
                    </dd>
                  </div>
                  {submittedEntry.profile !== 'escola' && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6B645A]">Bagul escollit</dt>
                      <dd className="text-[#1C1A17] text-right">
                        {submittedEntry.selectedGameTitle}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between pt-3 border-t border-[#E7DFD2] text-base font-medium">
                    <dt className="text-[#1C1A17]">Import orientatiu</dt>
                    <dd className="font-mono text-[#1C1A17] tabular-nums">
                      {submittedEntry.estimatedTotalNet} € nets ({submittedEntry.estimatedTotalWithVat} € IVA incl.)
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setSubmittedEntry(null)}
                  className="w-full py-3 px-4 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer"
                >
                  Registrar una altra sol·licitud
                </button>
              </div>
            ) : (
              <div>
                <div className="pb-4 mb-5 border-b border-[#E7DFD2]">
                  <h3 className="font-serif text-2xl font-medium text-[#1C1A17]">
                    Inscripció a la llista d’espera
                  </h3>
                  <p className="text-xs text-[#6B645A] mt-0.5">
                    {activeWindow.quarterLabel} · {activeWindow.datesRange}
                  </p>
                </div>

                {/* Transparent Price Breakdown */}
                <div className="space-y-2 pb-5 mb-5 border-b border-[#E7DFD2] text-sm">
                  <div className="flex justify-between gap-3 text-[#1C1A17]">
                    <span>
                      {profile === 'parella'
                        ? `Opció Parelles · Mòdul Doble (${stayNights} nits · ${calculation.baseNightOrProgram} €/nit)`
                        : profile === 'grup'
                        ? `Opció Grups · Mòdul Grup (${stayNights} nits · ${calculation.baseNightOrProgram} €/nit)`
                        : profile === 'empresa'
                        ? 'Jornada Empresa B2B (12 persones)'
                        : 'Sortida escolar «De la Feixa a la Cova» (24 alumnes)'}
                    </span>
                    <span className="font-mono tabular-nums shrink-0">
                      {calculation.netStayOrProgram} €
                    </span>
                  </div>

                  {isLodgingProfile && (
                    <div className="text-xs text-[#4A5D4E]">
                      Inclou Opció Rebost (Caixa de provisions), cuina equipada i bagul mecànic
                    </div>
                  )}

                  {(digitalDisconnectOptIn || challenge72h) && profile !== 'escola' && (
                    <div className="flex justify-between text-xs text-[#4A5D4E]">
                      <span>
                        Opció Desconnexió Digital (Urna soterrada{challenge72h ? ' · 72 h' : ''})
                      </span>
                      <span className="font-mono">0 €</span>
                    </div>
                  )}

                  {profile === 'escola' && (
                    <div className="text-xs text-[#6B645A]">
                      + Entrada municipal a les Coves del Pasteral (facturada a part per l’Ajuntament)
                    </div>
                  )}

                  {calculation.selectedAddons.map((a) => (
                    <div key={a.id} className="flex justify-between text-xs text-[#5C554B]">
                      <span>
                        {a.name} × {a.qty}
                      </span>
                      <span className="font-mono tabular-nums">+{a.lineNet} €</span>
                    </div>
                  ))}

                  <div className="pt-3 mt-2 border-t border-[#E7DFD2] flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-medium text-[#1C1A17]">Total orientatiu net</span>
                      <span className="block text-[11px] text-[#6B645A] tabular-nums">
                        Amb IVA ({calculation.vatPct} % / 21 % addicionals):{' '}
                        <strong>{calculation.estimatedTotalWithVat} €</strong>
                      </span>
                    </div>
                    <span className="font-mono text-2xl font-medium text-[#1C1A17] tabular-nums">
                      {calculation.estimatedTotalNet} €
                    </span>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {(profile === 'empresa' || profile === 'escola') && (
                    <div>
                      <label
                        htmlFor="wl-org"
                        className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                      >
                        {profile === 'empresa' ? 'Nom de l’empresa' : 'Nom del centre educatiu'}
                      </label>
                      <input
                        id="wl-org"
                        type="text"
                        required
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        placeholder={profile === 'empresa' ? 'Empresa S.L.' : 'Escola / Institut'}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="wl-name"
                      className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                    >
                      Nom i cognoms
                    </label>
                    <input
                      id="wl-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="El vostre nom"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="wl-email"
                        className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                      >
                        Correu electrònic
                      </label>
                      <input
                        id="wl-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nom@correu.cat"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wl-phone"
                        className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                      >
                        Telèfon (opcional)
                      </label>
                      <input
                        id="wl-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+34 600 000 000"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="wl-dates"
                      className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                    >
                      Dates o mesos d’interès
                    </label>
                    <input
                      id="wl-dates"
                      type="text"
                      value={preferredDates}
                      onChange={(e) => setPreferredDates(e.target.value)}
                      placeholder={
                        profile === 'empresa' || profile === 'escola'
                          ? 'Ex. Dimarts o dijous d’abril / maig'
                          : 'Ex. Cap de setmana d’abril o pont de maig'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none"
                    />
                  </div>

                  {/* Percepció del preu */}
                  <div>
                    <span className="block text-xs font-medium text-[#1C1A17] mb-1.5">
                      Com valoreu aquesta tarifa orientativa?
                    </span>
                    <div className="space-y-1.5">
                      {PERCEPTION_OPTIONS.map((option) => (
                        <label
                          key={option}
                          className={`flex items-center gap-2.5 px-3 py-2 text-xs border rounded-sm cursor-pointer transition-colors ${
                            pricePerception === option
                              ? 'bg-[#E6ECE7] border-[#4A5D4E] text-[#1C1A17] font-medium'
                              : 'bg-white border-[#E4DCCE] text-[#4C473F] hover:border-[#B9B0A0]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="pricePerception"
                            checked={pricePerception === option}
                            onChange={() => setPricePerception(option)}
                            className="accent-[#4A5D4E]"
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="wl-notes"
                      className="block text-xs font-medium text-[#1C1A17] mb-1.5"
                    >
                      Comentaris o intoleràncies per al Rebost i Kits (opcional)
                    </label>
                    <textarea
                      id="wl-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Opcions vegetarianes, dubtes sobre kits o tallers..."
                      className="w-full px-3.5 py-2 text-sm bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17] focus:border-[#4A5D4E] focus:outline-none resize-none"
                    />
                  </div>

                  {/* Explicit acceptance of indicative price & waitlist transparency */}
                  <label className="flex items-start gap-2.5 text-xs text-[#4C473F] cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={acceptedPrice}
                      onChange={(e) => setAcceptedPrice(e.target.checked)}
                      className="mt-0.5 accent-[#4A5D4E]"
                    />
                    <span>
                      Entenc i accepto el preu orientatiu de{' '}
                      <strong>
                        {calculation.estimatedTotalNet} € nets ({calculation.estimatedTotalWithVat}{' '}
                        € IVA incl.)
                      </strong>{' '}
                      i que aquesta inscripció gratuïta a la llista d’espera dona accés prioritari
                      48 h abans sense reservar plaça fins a l’habilitació definitiva.
                    </span>
                  </label>

                  {formError && (
                    <p
                      role="alert"
                      className="p-3 text-xs text-[#8C3725] bg-[#FDF2EF] border border-[#EBC7BE] rounded-sm"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 text-sm font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors duration-150 cursor-pointer"
                  >
                    Apuntar-me a la llista d’espera (gratuït)
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
