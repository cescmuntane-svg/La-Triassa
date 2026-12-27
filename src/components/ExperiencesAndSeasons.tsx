import { Check, Compass, LockOpen, Telescope } from 'lucide-react';
import {
  IMAGES,
  LOCAL_OPERATORS,
  PricingConfig,
  SEASONAL_WORKSHOPS,
  TRUNK_GAMES,
} from '../data/triassaData';
import { ResilientImage } from './ResilientImage';

interface ExperiencesAndSeasonsProps {
  pricingConfig: PricingConfig;
  selectedGameId: string;
  digitalDisconnectOptIn: boolean;
  challenge72h: boolean;
  onSelectGame: (gameId: string) => void;
  onToggleDigitalDisconnect: () => void;
  onToggleChallenge72h: () => void;
  onJumpToWaitlist: () => void;
}

export function ExperiencesAndSeasons({
  pricingConfig,
  selectedGameId,
  digitalDisconnectOptIn,
  challenge72h,
  onSelectGame,
  onToggleDigitalDisconnect,
  onToggleChallenge72h,
  onJumpToWaitlist,
}: ExperiencesAndSeasonsProps) {
  const challenge3NightsNet = pricingConfig.baseNightlyNet * 3;
  const tastingWithVat =
    Math.round(pricingConfig.celRebostNet * (1 + pricingConfig.servicesVatPct / 100) * 100) / 100;

  return (
    <>
      {/* 4. OPCIÓ DESCONNEXIÓ DIGITAL (URNES SOTERRADES) I CARTA DE 4 JOCS */}
      <section
        id="experiencies"
        className="py-20 lg:py-28 bg-[#F4EFE6] border-y border-[#DDD4C5] scroll-mt-16"
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-20">
          {/* Opció Desconnexió Digital · Urnes soterrades amb codi + Repte 72 h */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <figure className="lg:col-span-6 relative min-h-[340px] lg:min-h-[440px] rounded-sm overflow-hidden bg-[#1C1A17]">
              <ResilientImage
                src={IMAGES.urnesDesconnexio}
                alt="Hoste dipositant el telèfon mòbil dins les urnes soterrades de vidre amb codi personal al jardí d'oliveres i romaní de la Triassa"
                fallbackTitle="Urnes soterrades de desconnexió digital"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#14120F]/82 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-4 left-5 right-5 text-xs text-[#EFE9DF]">
                <span className="block font-medium">
                  Repte Desconnexió · Urnes soterrades amb codi al jardí de la finca
                </span>
                <span className="font-mono text-[11px] text-[#DFD7C8]">
                  Recreació del projecte · Sempre voluntària i amb accés immediat
                </span>
              </figcaption>
            </figure>

            <div className="lg:col-span-6 bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-7 lg:p-9 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  <p className="text-xs font-mono tracking-wider text-[#4A5D4E]">
                    Opció de Desconnexió Digital · 100 % voluntària
                  </p>
                  <LockOpen className="w-4 h-4 text-[#4A5D4E] shrink-0" strokeWidth={1.5} />
                </div>

                <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-medium leading-[1.1] text-[#1C1A17] mb-4 [text-wrap:balance]">
                  Deixar el mòbil sota vidre i recuperar la calma.
                </h2>

                <p className="text-[15px] text-[#4C473F] leading-relaxed mb-4">
                  Al camí d’entrada, sota una pèrgola de fusta i pedra seca envoltada d’oliveres,
                  trobareu les nostres <strong className="font-medium text-[#1C1A17]">urnes soterrades transparents amb codi propi</strong>.
                  Hi podeu desar el telèfon en arribar o activar el{' '}
                  <strong className="font-medium text-[#1C1A17]">Repte voluntari de 72 hores</strong>{' '}
                  (divendres a dilluns, 3 nits a tarifa íntegra:{' '}
                  <span className="font-mono text-[#1C1A17] tabular-nums">
                    {challenge3NightsNet} € nets + IVA
                  </span>
                  ).
                </p>

                <ul className="space-y-2 text-xs text-[#4C473F] border-y border-[#E7DFD2] py-4">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                    <span>Elecció sempre voluntària: el telèfon queda visible sota vidre</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                    <span>Codi numèric triat per vosaltres, accés immediat i zero penalitzacions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#4A5D4E] shrink-0" />
                    <span>Compatible tant amb estades de 2 nits com amb el Repte 72 h (3 nits)</span>
                  </li>
                </ul>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={onToggleDigitalDisconnect}
                  className={`py-3 px-4 text-xs font-medium rounded-sm border transition-colors cursor-pointer text-center ${
                    digitalDisconnectOptIn
                      ? 'bg-[#4A5D4E] text-white border-[#4A5D4E]'
                      : 'bg-white text-[#1C1A17] border-[#CFC6B6] hover:border-[#4A5D4E]'
                  }`}
                >
                  {digitalDisconnectOptIn
                    ? 'Urna de desconnexió activada (0 €)'
                    : 'Activar Opció Desconnexió Digital'}
                </button>

                <button
                  type="button"
                  onClick={onToggleChallenge72h}
                  className={`py-3 px-4 text-xs font-medium rounded-sm border transition-colors cursor-pointer text-center ${
                    challenge72h
                      ? 'bg-[#1C1A17] text-[#F4EFE6] border-[#1C1A17]'
                      : 'bg-white text-[#1C1A17] border-[#CFC6B6] hover:border-[#1C1A17]'
                  }`}
                >
                  {challenge72h
                    ? 'Repte 72 h marcat (3 nits)'
                    : 'Ampliar a Repte 72 h (3 nits)'}
                </button>
              </div>
            </div>
          </div>

          {/* Carta de 4 jocs intercanviables (sistema de baguls) amb foto real de la sala del búnquer */}
          <div className="pt-14 border-t border-[#DDD4C5]">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
              <div className="lg:col-span-6 space-y-3">
                <p className="text-xs font-mono tracking-wider text-[#A65D43]">
                  Sistema de baguls · 100 % mecànics i sense pantalles
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1A17] leading-[1.1]">
                  Carta de 4 jocs intercanviables al búnquer i a les feixes
                </h3>
                <p className="text-[15px] text-[#4C473F] leading-relaxed">
                  Cada reserva inclou l’elecció d’un bagul físic preparat sobre la taula de roure
                  abans de la vostra arribada: mapes topogràfics en paper, brúixoles de llautó,
                  panys mecànics i ràdios de curt abast. Sense aplicacions ni pantalles.
                </p>
                <p className="text-xs font-mono text-[#6B645A]">
                  Trieu el bagul que preferiu per preomplir la vostra sol·licitud:
                </p>
              </div>

              <figure className="lg:col-span-6 relative aspect-[16/10] rounded-sm overflow-hidden bg-[#1C1A17]">
                <ResilientImage
                  src={IMAGES.bunkerGrupsJocs}
                  alt="Grup resolent un joc de bagul mecànic amb mapes topogràfics, brúixoles, peces de fusta i ràdio dins el búnquer de volta de formigó"
                  fallbackTitle="Sala de jocs mecànics del búnquer"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14120F]/80 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-[#EFE9DF]">
                  Recreació del projecte · Jocs cooperatius amb mapes, brúixola i bagul mecànic dins el búnquer
                </figcaption>
              </figure>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {TRUNK_GAMES.map((game) => {
                const isSelected = selectedGameId === game.id;
                return (
                  <article
                    key={game.id}
                    className={`p-6 lg:p-7 rounded-sm border transition-colors flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#1C1A17] text-[#F4EFE6] border-[#1C1A17]'
                        : 'bg-[#FAF7F1] text-[#1C1A17] border-[#DDD4C5] hover:border-[#4A5D4E]'
                    }`}
                  >
                    <div>
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-3 ${
                          isSelected ? 'text-[#C8A97E]' : 'text-[#6B645A]'
                        }`}
                      >
                        <span>
                          {game.number} {game.audience}
                        </span>
                        <span>{game.duration}</span>
                      </div>

                      <h4 className="font-serif text-2xl font-medium mb-2.5">{game.title}</h4>
                      <p
                        className={`text-sm leading-relaxed mb-5 ${
                          isSelected ? 'text-[#DCD4C6]' : 'text-[#4C473F]'
                        }`}
                      >
                        {game.summary}
                      </p>
                    </div>

                    <div
                      className={`pt-4 border-t flex items-center justify-between gap-4 ${
                        isSelected ? 'border-white/15' : 'border-[#E7DFD2]'
                      }`}
                    >
                      <span
                        className={`text-xs font-mono ${
                          isSelected ? 'text-[#DFD7C8]' : 'text-[#4A5D4E]'
                        }`}
                      >
                        {game.mechanic}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectGame(game.id)}
                        className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'bg-[#C8A97E] text-[#1C1A17]'
                            : 'bg-white border border-[#CFC6B6] text-[#1C1A17] hover:border-[#1C1A17]'
                        }`}
                      >
                        {isSelected ? 'Bagul escollit' : 'Escollir aquest joc'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. LA CÚPULA D'OBSERVACIÓ ASTRONÒMICA, CEL I REBOST, TALLERS I OPERADORS */}
      <section className="py-20 lg:py-28 bg-[#EBE4D7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-20">
          {/* Cúpula d'Observació Astronòmica (foto real del projecte) */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between bg-[#1C1A17] text-[#F4EFE6] rounded-sm p-7 lg:p-10">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#C8A97E] mb-3">
                  <Telescope className="w-4 h-4" />
                  <span>Observatori astronòmic · Terrassa de pedra seca</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-white mb-4 leading-[1.1] [text-wrap:balance]">
                  La cúpula d’observació astronòmica.
                </h2>
                <p className="text-[15px] text-[#DCD4C6] leading-relaxed mb-6">
                  Coronada sobre una feixa alta sense contaminació lumínica directa, la{' '}
                  <strong className="font-medium text-white">cúpula astronòmica de la Triassa</strong>{' '}
                  —en acer reblat, vidre i llum vermella de visió nocturna— converteix cada nit en
                  una finestra oberta a la Via Làctia, les constel·lacions i els planetes.
                </p>

                <dl className="divide-y divide-white/12 border-y border-white/12 text-sm mb-6">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#A39A8D]">Equipament</dt>
                    <dd className="text-[#F4EFE6] text-right">
                      Cúpula practicable, llum vermella nocturna i telescopis d’observació
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#A39A8D]">Ús a l’estada</dt>
                    <dd className="text-[#F4EFE6] text-right">
                      Sessions nocturnes privades, cartes estel·lars i «La Carta del Cel Perduda»
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-[#A39A8D]">Calendari d’obra</dt>
                    <dd className="font-mono text-xs text-[#C8A97E] text-right">
                      16 setmanes d’execució (G4 → G6) · Obertura primavera 2028
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="text-[11px] font-mono text-[#A39A8D]">
                Recreació arquitectònica del projecte · Durant la fase pilot, les sessions de «Cel i
                Rebost» es realitzen amb equip astronòmic portàtil.
              </p>
            </div>

            <figure className="lg:col-span-6 relative min-h-[360px] rounded-sm overflow-hidden bg-[#1C1A17]">
              <ResilientImage
                src={IMAGES.cupulaObservatori}
                alt="Cúpula d'observació astronòmica de la Triassa a la nit amb llum vermella interior, guia amb carta celeste i telescopis sota la Via Làctia"
                fallbackTitle="Cúpula d’Observació Astronòmica"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14120F]/82 to-transparent"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-3 left-4 right-4 text-[11px] font-mono text-[#EFE9DF]">
                Recreació del projecte · Observació guiada a la cúpula astronòmica del Pasteral
              </figcaption>
            </figure>
          </div>

          {/* Cel i Rebost de la Triassa */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-14 border-t border-[#D8CEBE]">
            <figure className="lg:col-span-6 relative min-h-[340px] rounded-sm overflow-hidden bg-[#1C1A17]">
              <ResilientImage
                src={IMAGES.celRebostTast}
                alt="Observació astronòmica amb telescopi portàtil i tast de formatges, embotits, pa, oli i vins a la feixa de la Triassa"
                fallbackTitle="Cel i Rebost de la Triassa"
                className="w-full h-full lg:h-full object-cover"
              />
            </figure>

            <div className="lg:col-span-6 flex flex-col justify-between bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-7 lg:p-9">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#A65D43] mb-3">
                  <Telescope className="w-4 h-4" />
                  <span>Activitat oberta · Fase Pilot i Temporada</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1A17] mb-4">
                  Cel i Rebost de la Triassa
                </h2>
                <p className="text-[15px] text-[#4C473F] leading-relaxed mb-6">
                  Sessió de capvespre en grups reduïts que combina observació astronòmica guiada amb
                  equip portàtil des de les feixes del Pasteral i un tast comentat de formatges,
                  embotits, pa de forn, oli verge extra i vins locals.
                </p>

                <dl className="divide-y divide-[#E7DFD2] border-y border-[#E7DFD2] text-sm mb-6">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B645A]">Tarifa transparent</dt>
                    <dd className="font-mono font-medium text-[#1C1A17] tabular-nums">
                      {pricingConfig.celRebostNet} € nets/persona (+ {pricingConfig.servicesVatPct}{' '}
                      % IVA · {tastingWithVat.toFixed(2).replace('.', ',')} €)
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B645A]">Mínim d’inscripcions</dt>
                    <dd className="text-[#1C1A17]">8 places · Avís confirmat 7 dies abans</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#6B645A]">Mal temps i cancel·lació</dt>
                    <dd className="text-[#1C1A17]">
                      Pla B garantit o devolució íntegra sense comissions
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={onJumpToWaitlist}
                className="w-full sm:w-auto self-start px-6 py-3 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer"
              >
                Sol·licitar places per a Cel i Rebost
              </button>
            </div>
          </div>

          {/* 4 Tallers de temporada de la finca */}
          <div className="pt-14 border-t border-[#D8CEBE]">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-mono tracking-wider text-[#4A5D4E] mb-2">
                Ritme agrari · Les 4 estacions de la finca
              </p>
              <h3 className="font-serif text-3xl font-medium text-[#1C1A17]">
                Tallers de temporada a les 12,9 hectàrees
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SEASONAL_WORKSHOPS.map((w) => (
                <article
                  key={w.season}
                  className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#A65D43] mb-3">
                      <span>{w.season}</span>
                      <span className="text-[#6B645A]">{w.months}</span>
                    </div>
                    <h4 className="font-serif text-2xl font-medium text-[#1C1A17] mb-2.5">
                      {w.title}
                    </h4>
                    <p className="text-sm text-[#4C473F] leading-relaxed">{w.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Operadors locals del territori (derivació transparent) */}
          <div className="pt-14 border-t border-[#D8CEBE]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-mono tracking-wider text-[#6B645A] mb-2">
                  Activitats de dia · Derivació transparent al territori
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1A17]">
                  Operadors locals de la Cellera de Ter i el riu Ter
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-[#5C554B]">
                <Compass className="w-4 h-4 text-[#4A5D4E]" />
                <span>Prestació directa per socis externs identificats</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {LOCAL_OPERATORS.map((op) => (
                <article
                  key={op.title}
                  className="bg-[#FAF7F1] border border-[#DDD4C5] rounded-sm p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-[#4A5D4E] mb-2">{op.location}</div>
                    <h4 className="font-serif text-xl font-medium text-[#1C1A17] mb-2">
                      {op.title}
                    </h4>
                    <p className="text-sm text-[#4C473F] leading-relaxed mb-4">{op.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E7DFD2] text-[11px] font-mono text-[#6B645A]">
                    Prestador: {op.provider}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
