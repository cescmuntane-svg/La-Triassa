import { useMemo } from 'react';
import { TrendingUp } from 'lucide-react';
import {
  PRICING_PRESETS,
  PricingConfig,
  buildElasticityCurve,
  evaluateDemandAtPrice,
} from '../data/triassaData';

interface PriceElasticityLabProps {
  pricingConfig: PricingConfig;
  onChangePricing: (next: PricingConfig) => void;
}

export function PriceElasticityLab({
  pricingConfig,
  onChangePricing,
}: PriceElasticityLabProps) {
  const curve = useMemo(
    () => buildElasticityCurve(pricingConfig.weekendPremiumPct),
    [pricingConfig.weekendPremiumPct]
  );

  const currentPoint = useMemo(
    () =>
      evaluateDemandAtPrice(
        pricingConfig.baseNightlyNet,
        pricingConfig.weekendPremiumPct
      ),
    [pricingConfig.baseNightlyNet, pricingConfig.weekendPremiumPct]
  );

  const optimalPoint = useMemo(() => {
    return curve.reduce(
      (best, pt) => (pt.totalRevenueNet > best.totalRevenueNet ? pt : best),
      curve[0]
    );
  }, [curve]);

  const absPed = Math.abs(currentPoint.pointElasticity);
  const elasticityRegime =
    absPed < 0.85
      ? 'Inelàstic · Marge per apujar tarifa'
      : absPed <= 1.15
      ? 'Elasticitat unitària · Prop de l’òptim'
      : 'Elàstic · La demanda cau més ràpid que el preu';

  const chartW = 720;
  const chartH = 260;
  const padL = 56;
  const padR = 46;
  const padT = 24;
  const padB = 38;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;

  const minPrice = curve[0].priceNet;
  const maxPrice = curve[curve.length - 1].priceNet;
  const maxRevenue = Math.max(...curve.map((c) => c.totalRevenueNet)) * 1.12;

  const xForPrice = (p: number) => padL + ((p - minPrice) / (maxPrice - minPrice)) * innerW;
  const yForRev = (rev: number) => padT + innerH - (rev / maxRevenue) * innerH;
  const yForOcc = (occ: number) => padT + innerH - (occ / 100) * innerH;

  const revPath = curve
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'} ${xForPrice(pt.priceNet).toFixed(1)} ${yForRev(
          pt.totalRevenueNet
        ).toFixed(1)}`
    )
    .join(' ');

  const revAreaPath = `${revPath} L ${xForPrice(maxPrice).toFixed(1)} ${(
    padT + innerH
  ).toFixed(1)} L ${xForPrice(minPrice).toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

  const occPath = curve
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'} ${xForPrice(pt.priceNet).toFixed(1)} ${yForOcc(
          pt.occupancyPct
        ).toFixed(1)}`
    )
    .join(' ');

  const activeX = xForPrice(
    Math.min(maxPrice, Math.max(minPrice, pricingConfig.baseNightlyNet))
  );
  const activeRevY = yForRev(currentPoint.totalRevenueNet);
  const activeOccY = yForOcc(currentPoint.occupancyPct);
  const optX = xForPrice(optimalPoint.priceNet);
  const optRevY = yForRev(optimalPoint.totalRevenueNet);

  function handlePresetSelect(presetId: string) {
    const preset = PRICING_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    onChangePricing({
      ...pricingConfig,
      presetId: preset.id,
      baseNightlyNet: preset.baseNightlyNet,
      groupModuleSupplementNet: preset.groupModuleSupplementNet,
      weekendPremiumPct: preset.weekendPremiumPct,
    });
  }

  return (
    <div className="space-y-8">
      {/* 1. Escenaris de preu */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 className="font-serif text-2xl font-medium text-[#1C1A17]">
            01. Escenaris de preu (sincronitzats en directe amb el web públic)
          </h3>
          <span className="text-xs font-mono text-[#6B645A]">
            Base del model: 2 refugis soterrats (60 nits disponibles / mes)
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRICING_PRESETS.map((preset) => {
            const isSelected = pricingConfig.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetSelect(preset.id)}
                className={`text-left p-5 rounded-sm border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C1A17] border-[#1C1A17] text-[#F4EFE6]'
                    : 'bg-[#FAF7F1] border-[#DDD4C5] text-[#1C1A17] hover:border-[#4A5D4E]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="font-serif text-xl font-medium">{preset.label}</span>
                  <span
                    className={`font-mono text-sm tabular-nums ${
                      isSelected ? 'text-[#C8A97E]' : 'text-[#A65D43]'
                    }`}
                  >
                    {preset.baseNightlyNet} €
                  </span>
                </div>
                <div
                  className={`text-xs font-medium mb-2 ${
                    isSelected ? 'text-[#DFD7C8]' : 'text-[#4A5D4E]'
                  }`}
                >
                  {preset.positioning}
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isSelected ? 'text-[#B7AEA0]' : 'text-[#6B645A]'
                  }`}
                >
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Controls + Corba interactiva d'elasticitat */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6 space-y-5">
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="slider-base-net" className="text-[#1C1A17] font-medium">
                Tarifa base Mòdul Doble (neta / nit)
              </label>
              <span className="font-mono text-sm text-[#4A5D4E] font-medium tabular-nums">
                {pricingConfig.baseNightlyNet} € (+ IVA)
              </span>
            </div>
            <input
              id="slider-base-net"
              type="range"
              min={180}
              max={480}
              step={10}
              value={pricingConfig.baseNightlyNet}
              onChange={(e) =>
                onChangePricing({
                  ...pricingConfig,
                  presetId: 'custom',
                  baseNightlyNet: Number(e.target.value),
                })
              }
              className="w-full accent-[#4A5D4E] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-[#6B645A] mt-1">
              <span>180 €</span>
              <span>Òptim: {optimalPoint.priceNet} €</span>
              <span>480 €</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="slider-group-supp" className="text-[#1C1A17] font-medium">
                Suplement Mòdul de Grup (fins a 6)
              </label>
              <span className="font-mono text-sm text-[#1C1A17] tabular-nums">
                +{pricingConfig.groupModuleSupplementNet} €/nit
              </span>
            </div>
            <input
              id="slider-group-supp"
              type="range"
              min={60}
              max={240}
              step={10}
              value={pricingConfig.groupModuleSupplementNet}
              onChange={(e) =>
                onChangePricing({
                  ...pricingConfig,
                  presetId: 'custom',
                  groupModuleSupplementNet: Number(e.target.value),
                })
              }
              className="w-full accent-[#4A5D4E] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="slider-wknd" className="text-[#1C1A17] font-medium">
                Diferencial cap de setmana (test)
              </label>
              <span className="font-mono text-sm text-[#1C1A17] tabular-nums">
                +{pricingConfig.weekendPremiumPct} %
              </span>
            </div>
            <input
              id="slider-wknd"
              type="range"
              min={0}
              max={30}
              step={5}
              value={pricingConfig.weekendPremiumPct}
              onChange={(e) =>
                onChangePricing({
                  ...pricingConfig,
                  presetId: 'custom',
                  weekendPremiumPct: Number(e.target.value),
                })
              }
              className="w-full accent-[#4A5D4E] cursor-pointer"
            />
          </div>

          {/* Tarifes B2B, Escoles i Cel i Rebost */}
          <div className="pt-4 border-t border-[#E7DFD2] grid grid-cols-3 gap-2.5">
            <div>
              <label
                htmlFor="in-corp-net"
                className="block text-[11px] font-medium text-[#5C554B] mb-1"
              >
                Empresa (€)
              </label>
              <input
                id="in-corp-net"
                type="number"
                step={50}
                value={pricingConfig.corporateDayNet}
                onChange={(e) =>
                  onChangePricing({
                    ...pricingConfig,
                    corporateDayNet: Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-2.5 py-2 font-mono text-xs bg-white border border-[#D7CEC0] rounded-sm tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="in-school-net"
                className="block text-[11px] font-medium text-[#5C554B] mb-1"
              >
                Escola (€)
              </label>
              <input
                id="in-school-net"
                type="number"
                step={10}
                value={pricingConfig.schoolOutingNet}
                onChange={(e) =>
                  onChangePricing({
                    ...pricingConfig,
                    schoolOutingNet: Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-2.5 py-2 font-mono text-xs bg-white border border-[#D7CEC0] rounded-sm tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="in-cel-net"
                className="block text-[11px] font-medium text-[#5C554B] mb-1"
              >
                Cel/p (€)
              </label>
              <input
                id="in-cel-net"
                type="number"
                step={1}
                value={pricingConfig.celRebostNet}
                onChange={(e) =>
                  onChangePricing({
                    ...pricingConfig,
                    celRebostNet: Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full px-2.5 py-2 font-mono text-xs bg-white border border-[#D7CEC0] rounded-sm tabular-nums"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onChangePricing({
                ...pricingConfig,
                presetId: 'custom',
                baseNightlyNet: optimalPoint.priceNet,
              })
            }
            className="w-full py-2.5 px-4 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Aplicar tarifa òptima ({optimalPoint.priceNet} €/nit)</span>
          </button>
        </div>

        {/* Gràfic i KPIs economètrics */}
        <div className="lg:col-span-8 space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
              <div className="text-[11px] font-mono text-[#6B645A] mb-1">Elasticitat (PED)</div>
              <div className="font-mono text-2xl font-medium text-[#1C1A17] tabular-nums">
                {currentPoint.pointElasticity.toFixed(2)}
              </div>
              <div className="text-[11px] text-[#A65D43] mt-1">{elasticityRegime}</div>
            </div>

            <div className="p-4 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
              <div className="text-[11px] font-mono text-[#6B645A] mb-1">Ocupació estimada</div>
              <div className="font-mono text-2xl font-medium text-[#1C1A17] tabular-nums">
                {currentPoint.occupancyPct} %
              </div>
              <div className="text-[11px] text-[#6B645A] mt-1 tabular-nums">
                ~{currentPoint.bookedModuleNights} nits-mòdul / mes
              </div>
            </div>

            <div className="p-4 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
              <div className="text-[11px] font-mono text-[#6B645A] mb-1">
                Ingressos nets / mes
              </div>
              <div className="font-mono text-2xl font-medium text-[#4A5D4E] tabular-nums">
                {currentPoint.totalRevenueNet.toLocaleString('ca-ES')} €
              </div>
              <div className="text-[11px] text-[#6B645A] mt-1 tabular-nums">
                Inclou {currentPoint.ancillaryRevenueNet.toLocaleString('ca-ES')} € Rebost
              </div>
            </div>

            <div className="p-4 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm">
              <div className="text-[11px] font-mono text-[#6B645A] mb-1">RevPAR net</div>
              <div className="font-mono text-2xl font-medium text-[#1C1A17] tabular-nums">
                {currentPoint.revParNet} €
              </div>
              <div className="text-[11px] text-[#6B645A] mt-1 tabular-nums">
                Pic: {optimalPoint.revParNet} € a {optimalPoint.priceNet} €
              </div>
            </div>
          </div>

          <div className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-5">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h4 className="font-serif text-xl font-medium text-[#1C1A17]">
                  Corba de demanda i ingressos mensuals (2 refugis soterrats)
                </h4>
                <p className="text-xs text-[#6B645A]">
                  Feu clic sobre qualsevol punt de la corba per aplicar aquesta tarifa al web
                  públic.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#5C554B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#4A5D4E]" />
                  <span>Ingressos nets (€)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 border-t border-dashed border-[#A65D43]" />
                  <span>Ocupació (%)</span>
                </span>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="w-full h-auto min-w-[540px]"
                role="img"
                aria-label="Corba d'elasticitat de preus de la Triassa"
              >
                <defs>
                  <linearGradient id="revFillTriassa" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4A5D4E" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#4A5D4E" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = padT + innerH * (1 - frac);
                  const revTick = Math.round((maxRevenue * frac) / 1000) * 1000;
                  const occTick = Math.round(frac * 100);
                  return (
                    <g key={frac}>
                      <line
                        x1={padL}
                        x2={chartW - padR}
                        y1={y}
                        y2={y}
                        stroke="#E7DFD2"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="#6B645A"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {(revTick / 1000).toFixed(0)}k €
                      </text>
                      <text
                        x={chartW - padR + 8}
                        y={y + 4}
                        textAnchor="start"
                        fill="#A65D43"
                        fontSize="10"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {occTick} %
                      </text>
                    </g>
                  );
                })}

                {[180, 240, 300, 360, 420, 480].map((tick) => (
                  <text
                    key={tick}
                    x={xForPrice(tick)}
                    y={chartH - 12}
                    textAnchor="middle"
                    fill="#6B645A"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {tick} €
                  </text>
                ))}

                <path d={revAreaPath} fill="url(#revFillTriassa)" />
                <path d={revPath} fill="none" stroke="#4A5D4E" strokeWidth="2.2" />
                <path
                  d={occPath}
                  fill="none"
                  stroke="#A65D43"
                  strokeWidth="1.75"
                  strokeDasharray="5 4"
                />

                <line
                  x1={optX}
                  x2={optX}
                  y1={padT}
                  y2={padT + innerH}
                  stroke="#A65D43"
                  strokeOpacity="0.4"
                  strokeDasharray="2 3"
                />
                <circle cx={optX} cy={optRevY} r="4" fill="#A65D43" />
                <text
                  x={optX}
                  y={padT - 8}
                  textAnchor="middle"
                  fill="#A65D43"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  Òptim {optimalPoint.priceNet} €
                </text>

                <line
                  x1={activeX}
                  x2={activeX}
                  y1={padT}
                  y2={padT + innerH}
                  stroke="#1C1A17"
                  strokeWidth="1.25"
                  strokeOpacity="0.55"
                />
                <circle
                  cx={activeX}
                  cy={activeRevY}
                  r="5.5"
                  fill="#FAF7F1"
                  stroke="#4A5D4E"
                  strokeWidth="2.2"
                />
                <circle
                  cx={activeX}
                  cy={activeOccY}
                  r="4"
                  fill="#A65D43"
                  stroke="#FAF7F1"
                  strokeWidth="1.5"
                />

                {curve.map((pt) => (
                  <circle
                    key={pt.priceNet}
                    cx={xForPrice(pt.priceNet)}
                    cy={yForRev(pt.totalRevenueNet)}
                    r="10"
                    fill="transparent"
                    className="cursor-pointer"
                    onClick={() =>
                      onChangePricing({
                        ...pricingConfig,
                        presetId: 'custom',
                        baseNightlyNet: pt.priceNet,
                      })
                    }
                  >
                    <title>
                      {pt.priceNet} €/nit · Ocupació {pt.occupancyPct}% · Ingressos{' '}
                      {pt.totalRevenueNet} € · PED {pt.pointElasticity}
                    </title>
                  </circle>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
