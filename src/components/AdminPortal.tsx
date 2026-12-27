import { ChangeEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  GANTT_R75_GATES,
  GANTT_R75_PHASE2_TASKS,
  IMAGES,
  PILOT_COMMERCIAL_RULES,
  PricingConfig,
  RebostProduct,
  RequestStatus,
  WaitlistSubmission,
} from '../data/triassaData';
import { PriceElasticityLab } from './PriceElasticityLab';
import { TriassaLogo } from './TriassaLogo';

type AdminTab = 'gantt' | 'elasticity' | 'requests' | 'brand';

interface AdminPortalProps {
  logoDataUrl: string | null;
  pricingConfig: PricingConfig;
  products: RebostProduct[];
  submissions: WaitlistSubmission[];
  pilotVisits: number;
  contactEmail: string;
  contactPhone: string;
  onChangePricing: (next: PricingConfig) => void;
  onUpdateProductPrice: (id: string, price: number) => void;
  onUpdateStatus: (id: string, status: RequestStatus) => void;
  onDeleteSubmission: (id: string) => void;
  onAdjustVisits: (delta: number) => void;
  onUploadLogo: (dataUrl: string | null) => void;
  onUpdateContact: (email: string, phone: string) => void;
  onResetAll: () => void;
  onExitAdmin: () => void;
}

const ADMIN_TABS: { id: AdminTab; label: string }[] = [
  { id: 'gantt', label: 'Pilot i Gantt R7.5' },
  { id: 'elasticity', label: 'Elasticitat de preus' },
  { id: 'requests', label: 'Llista d’espera' },
  { id: 'brand', label: 'Logotip i Rebost' },
];

export function AdminPortal({
  logoDataUrl,
  pricingConfig,
  products,
  submissions,
  pilotVisits,
  contactEmail,
  contactPhone,
  onChangePricing,
  onUpdateProductPrice,
  onUpdateStatus,
  onDeleteSubmission,
  onAdjustVisits,
  onUploadLogo,
  onUpdateContact,
  onResetAll,
  onExitAdmin,
}: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('gantt');
  const [uploadError, setUploadError] = useState<string | null>(null);

  const pilotMetrics = useMemo(() => {
    const totalRequests = submissions.length;
    const conversionPct =
      pilotVisits > 0 ? Math.round((totalRequests / pilotVisits) * 1000) / 10 : 0;

    const stayRequests = submissions.filter(
      (s) => s.profile === 'parella' || s.profile === 'grup'
    ).length;
    const corpList = submissions.filter((s) => s.profile === 'empresa');
    const paidCorp = corpList.filter((s) => s.status === 'Pagat').length;
    const schoolCount = submissions.filter((s) => s.profile === 'escola').length;
    const celRebostCount = submissions.filter((s) =>
      s.addons.some((a) => a.id === 'tast-cel-rebost')
    ).length;

    const pipelineNet = submissions.reduce((sum, s) => sum + s.estimatedTotalNet, 0);
    const paidOrConfirmedNet = submissions
      .filter((s) => s.status === 'Reconfirmat' || s.status === 'Pagat')
      .reduce((sum, s) => sum + s.estimatedTotalNet, 0);
    const estimatedMargin = Math.round(paidOrConfirmedNet * 0.65);

    return {
      totalRequests,
      conversionPct,
      stayRequests,
      corpCount: corpList.length,
      paidCorp,
      schoolCount,
      celRebostCount,
      pipelineNet,
      estimatedMargin,
    };
  }, [submissions, pilotVisits]);

  function handleLogoFileChange(e: ChangeEvent<HTMLInputElement>) {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Seleccioneu un fitxer d’imatge vàlid (PNG, SVG, JPG o WebP).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('La mida màxima del fitxer és de 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function handleExportCsv() {
    const headers = [
      'Ref',
      'DataRegistre',
      'Perfil',
      'Estat',
      'Nom',
      'Organitzacio',
      'Correu',
      'Telefon',
      'Finestra',
      'DatesInteres',
      'Nits',
      'DesconnexioDigital',
      'Repte72h',
      'BagulJoc',
      'EscenariPreu',
      'BaseTestadaNet',
      'EstadaProgramaNet',
      'AddicionalsNet',
      'TotalNet',
      'TotalAmbIVA',
      'AcceptaPreu',
      'PercepcioPreu',
      'Addicionals',
    ];
    const escape = (v: string | number | boolean | undefined) =>
      `"${String(v ?? '').replace(/"/g, '""')}"`;

    const rows = submissions.map((s) =>
      [
        s.id,
        s.createdAt,
        s.profile,
        s.status,
        s.fullName,
        s.organizationName || '',
        s.email,
        s.phone,
        s.windowLabel,
        s.preferredDates,
        s.nights,
        s.digitalDisconnectOptIn ? 'Sí' : 'No',
        s.challenge72h ? 'Sí' : 'No',
        s.selectedGameTitle,
        s.pricingTierLabel,
        s.baseRateTestedNet,
        s.netStayOrProgram,
        s.netAddons,
        s.estimatedTotalNet,
        s.estimatedTotalWithVat,
        s.acceptedIndicativePrice ? 'Sí' : 'No',
        s.pricePerception,
        s.addons.map((a) => `${a.name} x${a.qty}`).join('; '),
      ]
        .map(escape)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `la-triassa-llista-espera-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#1C1A17] flex flex-col">
      {/* 3-Zone Administrator Header */}
      <header className="sticky top-0 z-40 bg-[#1C1A17] text-[#F4EFE6] border-b border-white/12">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <div className="font-serif text-xl font-medium tracking-tight whitespace-nowrap shrink-0">
            la Triassa · Administració
          </div>

          <nav
            aria-label="Seccions d'administració"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C5BDB0]"
          >
            {ADMIN_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'text-[#C8A97E] underline underline-offset-8'
                    : 'hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Vista Client</span>
          </button>
        </div>

        {/* Mobile Admin Tabs */}
        <div className="md:hidden border-t border-white/10 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          {ADMIN_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#C8A97E] text-[#1C1A17]'
                  : 'text-[#C5BDB0] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 lg:px-10 py-10 space-y-8">
        {/* TAB 1: PILOT I GANTT R7.5 */}
        {activeTab === 'gantt' && (
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DDD4C5]">
              <div>
                <p className="text-xs font-mono tracking-wider text-[#A65D43] mb-1">
                  Calendari Condicionat 2027–2028 · Escenari Central R7.5
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1A17]">
                  Del pilot web a la primera nit a la Triassa
                </h1>
              </div>

              <a
                href={IMAGES.ganttPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#FAF7F1] border border-[#CFC6B6] hover:border-[#4A5D4E] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Obrir PDF Gantt R7.5 original</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Live G1-G3 Pilot KPI Tracker */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                <h2 className="font-serif text-2xl font-medium text-[#1C1A17]">
                  Seguiment del pilot web (portes G1–G3)
                </h2>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#6B645A] font-mono tabular-nums">
                    Visites registrades: {pilotVisits}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAdjustVisits(10)}
                    className="px-2.5 py-1 bg-[#FAF7F1] border border-[#DDD4C5] hover:border-[#4A5D4E] rounded-sm text-[#1C1A17] cursor-pointer"
                  >
                    +10 visites
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
                  <div className="text-xs font-mono text-[#A65D43] mb-1">
                    G1 · Conversió (mín. 8 %)
                  </div>
                  <div className="font-mono text-2xl font-medium text-[#1C1A17] tabular-nums">
                    {pilotMetrics.conversionPct} %
                  </div>
                  <div className="text-xs text-[#6B645A] mt-1 tabular-nums">
                    {pilotMetrics.totalRequests} / 12 peticions · {pilotVisits} / 150 visites
                  </div>
                </div>

                <div className="p-5 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
                  <div className="text-xs font-mono text-[#A65D43] mb-1">
                    G2–G3 · Empreses (1.200 €)
                  </div>
                  <div className="font-mono text-2xl font-medium text-[#1C1A17] tabular-nums">
                    {pilotMetrics.paidCorp} pagades / {pilotMetrics.corpCount} sol·l.
                  </div>
                  <div className="text-xs text-[#6B645A] mt-1">
                    G2: 1 empresa pagada · G3: 2 empreses · Escoles: {pilotMetrics.schoolCount}
                  </div>
                </div>

                <div className="p-5 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
                  <div className="text-xs font-mono text-[#A65D43] mb-1">
                    G3 · Estades i Cel i Rebost
                  </div>
                  <div className="font-mono text-2xl font-medium text-[#1C1A17] tabular-nums">
                    {pilotMetrics.stayRequests} / 6 estades
                  </div>
                  <div className="text-xs text-[#6B645A] mt-1 tabular-nums">
                    Sol·licituds amb Cel i Rebost: {pilotMetrics.celRebostCount} (obj. 2 tastos ≥ 8
                    pl.)
                  </div>
                </div>

                <div className="p-5 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
                  <div className="text-xs font-mono text-[#4A5D4E] mb-1">
                    G3 · Marge estimat (≥ 2.800 €)
                  </div>
                  <div className="font-mono text-2xl font-medium text-[#4A5D4E] tabular-nums">
                    {pilotMetrics.estimatedMargin.toLocaleString('ca-ES')} €
                  </div>
                  <div className="text-xs text-[#6B645A] mt-1 tabular-nums">
                    Pipeline net acumulat: {pilotMetrics.pipelineNet.toLocaleString('ca-ES')} €
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Portes G1-G6 */}
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#1C1A17] mb-3">
                Portes condicionades de decisió (G1–G6)
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3">
                {GANTT_R75_GATES.map((gate) => {
                  const headerBg =
                    gate.phaseColor === 'terracotta'
                      ? 'bg-[#A65D43]'
                      : gate.phaseColor === 'gold'
                      ? 'bg-[#8E6F45]'
                      : 'bg-[#4A5D4E]';
                  return (
                    <div
                      key={gate.code}
                      className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm overflow-hidden flex flex-col"
                    >
                      <div className={`${headerBg} text-white px-3.5 py-2.5`}>
                        <div className="text-xs font-mono opacity-90">{gate.code}</div>
                        <div className="font-medium text-sm">{gate.name}</div>
                      </div>
                      <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="font-mono text-xs font-semibold text-[#1C1A17] tabular-nums">
                            {gate.date}
                          </div>
                          <div className="text-[11px] font-medium text-[#A65D43] mt-0.5">
                            {gate.budgetOrCondition}
                          </div>
                        </div>
                        <ul className="space-y-1 text-[11px] text-[#4C473F] pt-2 border-t border-[#E7DFD2]">
                          {gate.criteria.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fase 02: Gantt 26 setmanes */}
            <div className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#1C1A17]">
                    02. Fabricació i instal·lació (26 setmanes des de G4)
                  </h2>
                  <p className="text-xs text-[#6B645A]">
                    Inici simulat: 4 d’octubre de 2027 · Si canvia G4, es recalcula tot el
                    calendari.
                  </p>
                </div>
                <span className="text-xs font-mono text-[#4A5D4E]">
                  7 d’abril de 2028 · Primera nit possible
                </span>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[840px]">
                  <div className="grid grid-cols-[220px_56px_1fr] gap-2 items-center pb-2 border-b border-[#E7DFD2] text-[11px] font-mono text-[#6B645A]">
                    <div>Activitat</div>
                    <div className="text-center">Setm.</div>
                    <div className="grid grid-cols-26 text-center">
                      {Array.from({ length: 26 }, (_, i) => (
                        <span key={i + 1}>{i + 1}</span>
                      ))}
                    </div>
                  </div>

                  <div className="divide-y divide-[#EFE9DD]">
                    {GANTT_R75_PHASE2_TASKS.map((task) => {
                      const barColor =
                        task.tone === 'terracotta'
                          ? 'bg-[#A65D43]'
                          : task.tone === 'olive'
                          ? 'bg-[#4A5D4E]'
                          : task.tone === 'slate'
                          ? 'bg-[#58727E]'
                          : 'bg-[#76726A]';

                      const leftPct = ((task.startWeek - 1) / 26) * 100;
                      const widthPct = ((task.endWeek - task.startWeek + 1) / 26) * 100;

                      return (
                        <div
                          key={task.id}
                          className="grid grid-cols-[220px_56px_1fr] gap-2 items-center py-2.5 text-xs"
                        >
                          <div className="font-medium text-[#1C1A17] pr-2">{task.activity}</div>
                          <div className="text-center font-mono text-[#6B645A] tabular-nums">
                            {task.weeks}
                          </div>
                          <div className="relative h-7 bg-[#F0EAE0] rounded-[2px] overflow-hidden">
                            <div
                              className="absolute top-0 bottom-0 border-l border-dashed border-[#A65D43]/60 z-10"
                              style={{ left: `${(15 / 26) * 100}%` }}
                              title="G5 Inspecció abans de la grua"
                            />
                            <div
                              className={`absolute top-1 bottom-1 ${barColor} text-white rounded-[2px] flex items-center justify-center font-mono text-[10px] tabular-nums`}
                              style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                            >
                              {task.startWeek === task.endWeek
                                ? `${task.startWeek}`
                                : `${task.startWeek}–${task.endWeek}`}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E7DFD2] grid md:grid-cols-3 gap-4 text-xs">
                {PILOT_COMMERCIAL_RULES.map((r) => (
                  <div key={r.title} className="p-3.5 bg-[#F4EFE6] rounded-sm">
                    <div className="font-semibold text-[#1C1A17] mb-1">{r.title}</div>
                    <div className="text-[#4C473F] leading-relaxed">{r.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ELASTICITAT DE PREUS */}
        {activeTab === 'elasticity' && (
          <div className="space-y-6">
            <div className="pb-6 border-b border-[#DDD4C5]">
              <p className="text-xs font-mono tracking-wider text-[#A65D43] mb-1">
                Laboratori de tarifes · Sincronització immediata amb el web públic
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1A17]">
                Elasticitat de preus i validació de tarifa
              </h1>
            </div>

            <PriceElasticityLab
              pricingConfig={pricingConfig}
              onChangePricing={onChangePricing}
            />
          </div>
        )}

        {/* TAB 3: REGISTRE DE LLISTA D'ESPERA I SOL·LICITUDS */}
        {activeTab === 'requests' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DDD4C5]">
              <div>
                <p className="text-xs font-mono tracking-wider text-[#A65D43] mb-1">
                  Demanda capturada i percepció de preu ({submissions.length} registres)
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1A17]">
                  Llista d’espera i sol·licituds de clients
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={submissions.length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] disabled:opacity-40 rounded-sm cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exportar CSV</span>
                </button>
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#FAF7F1] border border-[#CFC6B6] hover:border-[#A65D43] rounded-sm cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar dades</span>
                </button>
              </div>
            </div>

            {submissions.length === 0 ? (
              <div className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-12 text-center space-y-3">
                <p className="font-serif text-2xl text-[#1C1A17]">
                  Encara no hi ha cap sol·licitud registrada.
                </p>
                <p className="text-sm text-[#5C554B] max-w-md mx-auto">
                  Canvieu a la Vista Client i ompliu la llista d’espera (parella, grup, empresa o
                  escola) per comprovar el registre real d’elasticitat i demanda.
                </p>
                <button
                  type="button"
                  onClick={onExitAdmin}
                  className="mt-2 px-5 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm cursor-pointer"
                >
                  Provar com a Client
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
                <table className="w-full text-left border-collapse min-w-[940px]">
                  <thead>
                    <tr className="border-b border-[#DDD4C5] text-[11px] font-mono text-[#6B645A] bg-[#EFE9DD]">
                      <th className="py-3.5 px-4 font-medium">Ref</th>
                      <th className="py-3.5 px-4 font-medium">Perfil</th>
                      <th className="py-3.5 px-4 font-medium">Persona / Entitat</th>
                      <th className="py-3.5 px-4 font-medium">Finestra i dates</th>
                      <th className="py-3.5 px-4 font-medium">Bagul i Rebost</th>
                      <th className="py-3.5 px-4 font-medium text-right">Import net</th>
                      <th className="py-3.5 px-4 font-medium">Percepció</th>
                      <th className="py-3.5 px-4 font-medium">Estat</th>
                      <th className="py-3.5 px-4 font-medium text-right">Esborrar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7DFD2] text-xs">
                    {submissions.map((s) => (
                      <tr key={s.id} className="hover:bg-white/60">
                        <td className="py-3.5 px-4 font-mono text-[#A65D43] whitespace-nowrap">
                          {s.id}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#1C1A17] capitalize whitespace-nowrap">
                          {s.profile}
                          {s.challenge72h
                            ? ' · 72 h'
                            : s.digitalDisconnectOptIn
                            ? ' · Urna digital'
                            : ''}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium text-[#1C1A17]">
                            {s.fullName}
                            {s.organizationName ? ` · ${s.organizationName}` : ''}
                          </div>
                          <div className="text-[#6B645A]">
                            {s.email}
                            {s.phone ? ` · ${s.phone}` : ''}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-[#4C473F]">
                          <div className="font-mono text-[11px]">{s.windowLabel}</div>
                          <div className="text-[#6B645A]">{s.preferredDates}</div>
                        </td>
                        <td className="py-3.5 px-4 text-[#4C473F]">
                          <div className="truncate max-w-[180px]">{s.selectedGameTitle}</div>
                          <div className="text-[#6B645A] truncate max-w-[180px]">
                            {s.addons.length === 0
                              ? 'Sense addicionals'
                              : s.addons.map((a) => `${a.name} ×${a.qty}`).join(', ')}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-medium text-[#4A5D4E] tabular-nums whitespace-nowrap">
                          {s.estimatedTotalNet} €
                        </td>
                        <td className="py-3.5 px-4 text-[#4C473F]">{s.pricePerception}</td>
                        <td className="py-3.5 px-4">
                          <select
                            aria-label={`Estat de ${s.id}`}
                            value={s.status}
                            onChange={(e) =>
                              onUpdateStatus(s.id, e.target.value as RequestStatus)
                            }
                            className="px-2.5 py-1.5 text-xs bg-white border border-[#D7CEC0] rounded-sm text-[#1C1A17]"
                          >
                            <option value="Llista d’espera">Llista d’espera</option>
                            <option value="Reconfirmat">Reconfirmat</option>
                            <option value="Pagat">Pagat</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => onDeleteSubmission(s.id)}
                            aria-label={`Esborrar ${s.id}`}
                            className="p-1.5 text-[#7D756A] hover:text-[#8C3725] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: LOGOTIP I PREUS DEL REBOST */}
        {activeTab === 'brand' && (
          <div className="space-y-8">
            <div className="pb-6 border-b border-[#DDD4C5]">
              <p className="text-xs font-mono tracking-wider text-[#A65D43] mb-1">
                Identitat i catàleg
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1A17]">
                Logotip oficial, contacte i preus del Rebost
              </h1>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6 space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#1C1A17] mb-1">
                    Logotip de la Triassa
                  </h2>
                  <p className="text-xs text-[#5C554B] leading-relaxed">
                    El vector fidel del vostre logotip (triangle invertit amb arrels des de la «i»)
                    ja està integrat per defecte. Si voleu, podeu carregar aquí el fitxer original
                    en PNG/SVG.
                  </p>
                </div>

                <div className="p-6 bg-[#F4EFE6] border border-dashed border-[#C7BEAE] rounded-sm flex items-center justify-center min-h-[140px]">
                  <TriassaLogo logoDataUrl={logoDataUrl} size="lg" />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Carregar fitxer de logotip</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoFileChange}
                      className="sr-only"
                    />
                  </label>

                  {logoDataUrl && (
                    <button
                      type="button"
                      onClick={() => onUploadLogo(null)}
                      className="px-4 py-2.5 text-xs font-medium text-[#8C3725] border border-[#E5C5C2] hover:bg-[#FDF2EF] rounded-sm cursor-pointer"
                    >
                      Tornar al vector integrat
                    </button>
                  )}
                </div>

                {uploadError && <p className="text-xs text-[#8C3725]">{uploadError}</p>}

                <div className="pt-5 border-t border-[#E7DFD2] space-y-3">
                  <h3 className="text-xs font-mono text-[#6B645A]">
                    Contacte al peu de pàgina del web públic
                  </h3>
                  <div>
                    <label
                      htmlFor="admin-email"
                      className="block text-xs font-medium text-[#1C1A17] mb-1"
                    >
                      Correu oficial
                    </label>
                    <input
                      id="admin-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => onUpdateContact(e.target.value, contactPhone)}
                      placeholder="Ex. hola@latriassa.cat"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D7CEC0] rounded-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-phone"
                      className="block text-xs font-medium text-[#1C1A17] mb-1"
                    >
                      Telèfon oficial
                    </label>
                    <input
                      id="admin-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => onUpdateContact(contactEmail, e.target.value)}
                      placeholder="+34 ..."
                      className="w-full px-3 py-2 text-sm bg-white border border-[#D7CEC0] rounded-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6 space-y-4">
                <div>
                  <h2 className="font-serif text-2xl font-medium text-[#1C1A17] mb-1">
                    Preus del Rebost i addicionals (nets, + IVA)
                  </h2>
                  <p className="text-xs text-[#5C554B]">
                    Qualsevol canvi s’aplica a l’instant al catàleg públic i al resum de la llista
                    d’espera.
                  </p>
                </div>

                <div className="divide-y divide-[#E7DFD2]">
                  {products
                    .filter((p) => !p.includedInStay)
                    .map((item) => (
                      <div key={item.id} className="py-3.5 flex items-center justify-between gap-4">
                        <div>
                          <div className="text-sm font-medium text-[#1C1A17]">{item.name}</div>
                          <div className="text-xs text-[#6B645A]">
                            {item.sku} · {item.availabilityLabel}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-mono text-[#6B645A]">€ nets</span>
                          <input
                            type="number"
                            min={1}
                            max={2000}
                            step={1}
                            aria-label={`Preu de ${item.name}`}
                            value={item.price}
                            onChange={(e) =>
                              onUpdateProductPrice(
                                item.id,
                                Math.max(1, Number(e.target.value) || 0)
                              )
                            }
                            className="w-24 px-3 py-1.5 font-mono text-sm text-right bg-white border border-[#D7CEC0] rounded-sm tabular-nums"
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
