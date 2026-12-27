import { useState } from 'react';
import { ArrowDownRight, Check } from 'lucide-react';
import {
  BUNKER_MODULES,
  ESTATE_FACTS,
  IMAGES,
  NATURE_CALM_PILLARS,
  PricingConfig,
} from '../data/triassaData';
import { ResilientImage } from './ResilientImage';

interface HeroAndPhilosophyProps {
  pricingConfig: PricingConfig;
  onWaitlistClick: (profile?: 'parella' | 'grup') => void;
}

export function HeroAndPhilosophy({
  pricingConfig,
  onWaitlistClick,
}: HeroAndPhilosophyProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<Record<'doble' | 'grup', number>>({
    doble: 0,
    grup: 0,
  });

  const twoNightsNet = pricingConfig.baseNightlyNet * 2;
  const twoNightsWithVat = Math.round(twoNightsNet * (1 + pricingConfig.lodgingVatPct / 100));

  return (
    <>
      {/* 1. PORTADA (HERO): Búnquer real integrat dins la feixa i l'alzinar */}
      <section id="top" className="relative bg-[#1C1A17] text-[#F4EFE6] overflow-hidden">
        <div className="relative min-h-[84vh] lg:min-h-[88vh] flex items-end">
          <ResilientImage
            src={IMAGES.bunkerPortalFeixa}
            alt="Recreació del portal del búnquer soterrat de la Triassa integrat a la feixa de pedra seca entre alzinars i llum càlida"
            fallbackTitle="la Triassa · el Pasteral"
            priority
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#14120F]/94 via-[#14120F]/56 to-[#14120F]/20"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 lg:px-10 pt-28 pb-16 lg:pb-20">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm text-[#E4DDD1] tracking-wide mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>la Cellera de Ter · el Pasteral</span>
                <span aria-hidden="true">·</span>
                <span>12,9 hectàrees de calma i bosc</span>
                <span aria-hidden="true">·</span>
                <span>Refugi soterrat i observatori</span>
              </p>

              <h1 className="font-serif font-medium text-[#F4EFE6] leading-[1.04] tracking-tight text-[clamp(2.5rem,5.2vw,4.5rem)] mb-5 [text-wrap:balance]">
                Només 2 búnquers. 13 hectàrees de silenci.
              </h1>

              <p className="font-serif italic text-xl sm:text-2xl text-[#C8A97E] mb-6">
                Dormir sota la feixa, descobrir el cel del Pasteral.
              </p>

              <p className="text-sm sm:text-base text-[#E7E0D5] leading-relaxed max-w-2xl mb-9">
                Un refugi de calma i desconnexió a tocar del riu Ter: dos búnquers arquitectònics
                soterrats en volta de formigó —<strong className="font-medium text-white">Opció Parelles</strong>{' '}
                i <strong className="font-medium text-white">Opció Grups</strong>— envoltats
                d’alzinars, feixes i cúpula astronòmica. A partir de{' '}
                <span className="font-mono text-white tabular-nums">
                  {pricingConfig.baseNightlyNet} €/nit (+ IVA)
                </span>{' '}
                en estades de 2 nits (
                <span className="font-mono text-white tabular-nums">{twoNightsNet} € nets</span>),
                amb Caixa de provisions del Rebost i joc mecànic inclosos.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onWaitlistClick('parella')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Apuntar-me a la llista d’espera</span>
                  <span className="font-mono text-xs opacity-80">48 h prioritat</span>
                </button>

                <a
                  href="#refugis"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4DDD1] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Veure els 2 búnquers</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>

              <p className="mt-7 text-[11px] font-mono text-[#C7BEB0]">
                Recreació arquitectònica del projecte · Inscripció gratuïta a la llista d’espera
                sense reserva ni cobrament fins a l’habilitació definitiva (G6).
              </p>
            </div>
          </div>
        </div>

        {/* Franja de 4 fets concrets sota la portada */}
        <div className="bg-[#1C1A17] border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {ESTATE_FACTS.map((fact, idx) => (
              <div key={fact.label} className="space-y-1">
                <div className="font-serif text-2xl sm:text-3xl font-medium text-[#F4EFE6] tabular-nums">
                  {idx === 2 ? `${pricingConfig.baseNightlyNet} €/nit` : fact.value}
                </div>
                <div className="text-sm font-medium text-[#DFD7C8]">{fact.label}</div>
                <div className="text-xs text-[#A39A8D]">
                  {idx === 2
                    ? `Estades de 2 nits (${twoNightsNet} € nets · ${twoNightsWithVat} € IVA incl.)`
                    : fact.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. NATURA, ENTORN I REFUGI DE CALMA (12,9 ha al Pasteral) */}
      <section className="py-20 lg:py-28 bg-[#F4EFE6] border-b border-[#DDD4C5]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-wider text-[#4A5D4E] mb-3">
                Natura i entorn de desconnexió · El Pasteral · Les Guilleries
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.1] text-[#1C1A17] [text-wrap:balance]">
                Un refugi de calma envoltat de bosc, pedra seca i silenci.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3 text-[15px] text-[#4C473F] leading-relaxed">
              <p>
                Abans de baixar al búnquer, el que us rep és el paisatge: 12,9 hectàrees de finca
                agrària familiar d’alzinars, pastures i marges de pedra seca, entre el curs del riu
                Ter, els cingles de Puigdefrou i les Coves del Pasteral.
              </p>
              <p className="text-sm text-[#6B645A]">
                Un lloc concebut per respirar lentament, caminar sense rutes massificades, deixar el
                telèfon de banda i recuperar el ritme natural del dia i la nit.
              </p>
            </div>
          </div>

          {/* Composició fotogràfica asimètrica: Natura de dia + Quietud nocturna */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch mb-14">
            <figure className="lg:col-span-7 relative min-h-[320px] lg:min-h-[420px] rounded-sm overflow-hidden bg-[#1C1A17]">
              <ResilientImage
                src={IMAGES.entornPuigdefrou}
                alt="Paisatge d'alzinars, pastures i carenes de les Guilleries i Puigdefrou al capvespre des de la finca de la Triassa"
                fallbackTitle="Alzinars i pastures de les Guilleries"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#14120F]/80 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#EFE9DF]">
                <span className="font-medium">
                  12,9 hectàrees d’alzinar, feixes i camins privats
                </span>
                <span className="font-mono text-[11px] text-[#DFD7C8]">
                  la Cellera de Ter · Vall del Ter
                </span>
              </figcaption>
            </figure>

            <figure className="lg:col-span-5 relative min-h-[300px] lg:min-h-[420px] rounded-sm overflow-hidden bg-[#1C1A17]">
              <ResilientImage
                src={IMAGES.heroFeixaNit}
                alt="Quietud nocturna de la feixa de pedra seca de la Triassa sota la Via Làctia amb accés soterrat i telescopi"
                fallbackTitle="Silenci nocturn al Pasteral"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#14120F]/82 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-4 left-5 right-5 text-xs text-[#EFE9DF]">
                <span className="block font-medium">Quan cau la nit, només silenci i estrelles</span>
                <span className="font-mono text-[11px] text-[#C8A97E]">
                  Recreació del projecte · Cel fosc sense contaminació lumínica
                </span>
              </figcaption>
            </figure>
          </div>

          {/* 3 Pilars de calma i territori */}
          <div className="grid md:grid-cols-3 gap-8 pt-10 border-t border-[#DDD4C5]">
            {NATURE_CALM_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2.5">
                <span className="font-mono text-xs text-[#4A5D4E]">{pillar.index}</span>
                <h3 className="font-serif text-2xl font-medium text-[#1C1A17] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#4C473F] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ELS 2 BÚNQUERS SOTERRATS: OPCIÓ PARELLES I OPCIÓ GRUPS */}
      <section id="refugis" className="py-20 lg:py-28 bg-[#EFE9DD] scroll-mt-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono tracking-wider text-[#A65D43] mb-3">
                Arquitectura soterrada d’autor · Volta de formigó i llum zenital
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.1] text-[#1C1A17] [text-wrap:balance]">
                Dos búnquers reals. Opció Parelles i Opció Grups.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-3 text-[15px] text-[#4C473F] leading-relaxed">
              <p>
                Conservem l’autenticitat constructiva del búnquer —volta de formigó encofrat, porta
                reblada i escotilla superior practicada a la feixa— però transformada en un refugi
                càlid i habitable: fusta de roure, lli natural, llum solar directa des de dalt i
                silenci absolut.
              </p>
              <p className="text-xs text-[#6B645A]">
                Exploreu les vistes interiors de cada mòdul: dormitori, escotilla de llum, bany,
                sala de jocs i racó de rebost.
              </p>
            </div>
          </div>

          {/* Els 2 Refugis (Opció Parelles i Opció Grups) amb galeria interactiva */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
            {BUNKER_MODULES.map((mod) => {
              const currentIdx = activePhotoIndex[mod.id] || 0;
              const currentPhoto = mod.gallery[currentIdx] || mod.gallery[0];

              return (
                <article
                  key={mod.id}
                  className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Galeria principal del búnquer */}
                    <div className="relative aspect-[4/3] bg-[#1C1A17] overflow-hidden">
                      <ResilientImage
                        src={currentPhoto.src}
                        alt={currentPhoto.caption}
                        fallbackTitle={mod.name}
                        className="w-full h-full object-cover transition-opacity duration-200"
                      />
                      <div
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#14120F]/85 via-[#14120F]/35 to-transparent"
                        aria-hidden="true"
                      />
                      <p className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-[#EFE9DF]">
                        {currentPhoto.caption}
                      </p>
                    </div>

                    {/* Selector de vistes del búnquer */}
                    <div className="grid grid-cols-4 gap-2 p-3 bg-[#EFE9DD] border-b border-[#DDD4C5]">
                      {mod.gallery.map((photo, idx) => {
                        const isActive = idx === currentIdx;
                        return (
                          <button
                            key={photo.label}
                            type="button"
                            onClick={() =>
                              setActivePhotoIndex((prev) => ({ ...prev, [mod.id]: idx }))
                            }
                            aria-pressed={isActive}
                            className={`group text-left rounded-sm overflow-hidden border transition-colors cursor-pointer ${
                              isActive
                                ? 'border-[#1C1A17] bg-[#1C1A17] text-[#F4EFE6]'
                                : 'border-[#D5CCB9] bg-[#FAF7F1] text-[#524C43] hover:border-[#4A5D4E]'
                            }`}
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#1C1A17]">
                              <ResilientImage
                                src={photo.src}
                                alt={photo.label}
                                fallbackTitle={photo.label}
                                className={`w-full h-full object-cover transition-opacity ${
                                  isActive ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                                }`}
                              />
                            </div>
                            <span className="block px-2 py-1.5 text-[11px] font-medium truncate">
                              {photo.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Contingut del mòdul */}
                    <div className="p-7 lg:p-8">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <span className="text-xs font-mono text-[#A65D43] font-medium">
                          {mod.optionLabel} · {mod.capacity}
                        </span>
                        <span className="text-xs text-[#6B645A]">{mod.audience}</span>
                      </div>

                      <h3 className="font-serif text-3xl font-medium text-[#1C1A17] mb-3">
                        {mod.name}
                      </h3>

                      <p className="text-[15px] text-[#4C473F] leading-relaxed mb-6">
                        {mod.description}
                      </p>

                      <dl className="divide-y divide-[#E7DFD2] border-y border-[#E7DFD2] text-sm">
                        {mod.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="py-3 grid sm:grid-cols-12 gap-1 sm:gap-4"
                          >
                            <dt className="sm:col-span-4 text-xs font-mono text-[#6B645A]">
                              {spec.label}
                            </dt>
                            <dd className="sm:col-span-8 text-[#1C1A17] text-[13px] leading-snug">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  <div className="px-7 lg:px-8 py-5 bg-[#E6DFD2] border-t border-[#DDD4C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#4C473F] leading-snug">
                      {mod.id === 'doble'
                        ? `A partir de ${pricingConfig.baseNightlyNet} €/nit (+ IVA) · 2 nits: ${twoNightsNet} € nets amb Caixa de provisions`
                        : `A partir de ${
                            pricingConfig.baseNightlyNet + pricingConfig.groupModuleSupplementNet
                          } €/nit (+ IVA) fins a 6 places · Caixa de provisions inclosa`}
                    </p>
                    <button
                      type="button"
                      onClick={() => onWaitlistClick(mod.id === 'doble' ? 'parella' : 'grup')}
                      className="px-4 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {mod.id === 'doble' ? 'Triar Opció Parelles' : 'Triar Opció Grups'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Transparència de tarifa i paquet tot inclòs (sense sobrecàrrecs ni rebaixes) */}
          <div className="mt-14 p-7 lg:p-9 bg-[#1C1A17] text-[#F4EFE6] rounded-sm grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-[#C8A97E] mb-2">
                Tarifa clara · Sense sobrecàrrecs ni promocions de descompte
              </p>
              <h3 className="font-serif text-3xl font-medium text-white mb-2">
                {pricingConfig.baseNightlyNet} €/nit (+ {pricingConfig.lodgingVatPct} % IVA)
              </h3>
              <p className="text-sm text-[#CFC7B9] leading-relaxed">
                Estada mínima de 2 nits ({twoNightsNet} € nets · {twoNightsWithVat} € IVA inclòs).
                Accés per obertura trimestral amb 48 hores de prioritat per a la llista d’espera.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 text-sm text-[#E4DDD1]">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                <span>Opció Rebost: Caixa de provisions artesanes servida al búnquer</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                <span>Opció Desconnexió Digital: urna soterrada amb codi propi (voluntària)</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                <span>Un bagul de joc mecànic sense pantalles preparat a l’arribada</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                <span>Devolució íntegra sense comissions i pla B garantit per mal temps</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
