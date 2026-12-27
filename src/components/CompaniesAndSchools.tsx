import { BookOpen, Briefcase, Check } from 'lucide-react';
import { IMAGES, PricingConfig, WaitlistProfile } from '../data/triassaData';
import { ResilientImage } from './ResilientImage';

interface CompaniesAndSchoolsProps {
  pricingConfig: PricingConfig;
  onSelectProfile: (profile: WaitlistProfile) => void;
}

export function CompaniesAndSchools({
  pricingConfig,
  onSelectProfile,
}: CompaniesAndSchoolsProps) {
  const corpWithVat = Math.round(
    pricingConfig.corporateDayNet * (1 + pricingConfig.servicesVatPct / 100)
  );
  const schoolWithVat = Math.round(
    pricingConfig.schoolOutingNet * (1 + pricingConfig.servicesVatPct / 100)
  );

  return (
    <section
      id="empreses-escoles"
      className="py-20 lg:py-28 bg-[#1C1A17] text-[#F4EFE6] scroll-mt-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono tracking-wider text-[#C8A97E] mb-3">
            Dies feiners · Dimarts a dijous
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.5vw,3.1rem)] font-medium leading-[1.1] text-white mb-4">
            Empreses i Escoles al Pasteral.
          </h2>
          <p className="text-[15px] text-[#CFC7B9] leading-relaxed">
            Entre setmana, les 12,9 hectàrees i els espais de la Triassa acullen equips directius i
            centres educatius amb programes concrets, tarifes transparents i zero improvisació.
          </p>
        </div>

        {/* 2-Column Split: B2B vs Escoles */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* EMPRESES (B2B) */}
          <article className="bg-[#25221E] border border-white/12 rounded-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/9] bg-[#14120F] overflow-hidden">
                <ResilientImage
                  src={IMAGES.bunkerGrupsJocs}
                  alt="Equip treballant sense pantalles al voltant de la taula del búnquer amb mapes topogràfics, brúixoles i ràdio"
                  fallbackTitle="Jornada Empresa B2B a la Triassa"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7 lg:p-9 pb-0">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-[#C8A97E]">
                    <Briefcase className="w-4 h-4" />
                    <span>Empreses · Programa B2B</span>
                  </span>
                  <span className="text-xs font-mono text-[#A39A8D]">Dimarts – Dijous</span>
                </div>

                <h3 className="font-serif text-3xl font-medium text-white mb-3">
                  Desconnexió i presa de decisions sense mòbils
                </h3>

                <p className="text-sm text-[#D6CFC2] leading-relaxed mb-6">
                  Una jornada de treball real sense pantalles ni interrupcions. Els equips afronten
                  reptes de decisió amb el bagul cooperatiu{' '}
                  <em className="not-italic text-white">L’Apagada del Pasteral</em> (mapes en paper
                  i ràdios), treballen prioritats de negoci i tanquen un acord de millora revisable
                  a 30 dies.
                </p>

                <ul className="space-y-2.5 text-sm text-[#E4DDD1] border-y border-white/10 py-5 mb-6">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                    <span>Fins a 12 persones en exclusiva · Urnes soterrades voluntàries</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                    <span>Acord de millora operatiu amb sessió de revisió a 30 dies</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                    <span>Opció d’off-site directiu en exclusiva amb pernoctació i rebost</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-7 lg:px-9 pb-7 lg:pb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-2xl font-medium text-white tabular-nums">
                  {pricingConfig.corporateDayNet.toLocaleString('ca-ES')} € nets
                  <span className="text-xs text-[#A39A8D] font-normal"> / jornada</span>
                </div>
                <div className="text-xs text-[#A39A8D] mt-0.5 tabular-nums">
                  + {pricingConfig.servicesVatPct} % IVA ({corpWithVat.toLocaleString('ca-ES')} €) ·
                  12 persones
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProfile('empresa')}
                className="px-5 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Sol·licitar data d’empresa
              </button>
            </div>
          </article>

          {/* ESCOLES («De la Feixa a la Cova») */}
          <article className="bg-[#25221E] border border-white/12 rounded-sm overflow-hidden flex flex-col justify-between">
            <div>
              <div className="aspect-[16/9] bg-[#14120F] overflow-hidden">
                <ResilientImage
                  src={IMAGES.entornPuigdefrou}
                  alt="Entorn natural de les Guilleries, el Pasteral i la Vall del Ter on es desenvolupa l'itinerari pedagògic De la Feixa a la Cova"
                  fallbackTitle="Sortida escolar De la Feixa a la Cova"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7 lg:p-9 pb-0">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-[#C8A97E]">
                    <BookOpen className="w-4 h-4" />
                    <span>Escoles · Sortida curricular de matí</span>
                  </span>
                  <span className="text-xs font-mono text-[#A39A8D]">Dimarts – Dijous</span>
                </div>

                <h3 className="font-serif text-3xl font-medium text-white mb-3">
                  «De la Feixa a la Cova»
                </h3>

                <p className="text-sm text-[#D6CFC2] leading-relaxed mb-6">
                  Itinerari pedagògic que connecta l’antiga estació del carrilet, la visita guiada a
                  les <strong className="font-medium text-white">Coves del Pasteral</strong>, una
                  caminada d’orientació pel territori i estacions pràctiques a la finca amb rúbrica
                  curricular.
                </p>

                <ul className="space-y-2.5 text-sm text-[#E4DDD1] border-y border-white/10 py-5 mb-5">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                    <span>Grup classe de 24 alumnes amb rúbrica pedagògica lliurada al centre</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                    <span>
                      Memòria històrica del Pasteral (1938) tractada amb rigor documental dins
                      l’activitat educativa, mai com a puntuació de joc
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                    <span>
                      Entrada municipal a les Coves del Pasteral facturada a part per l’Ajuntament de
                      la Cellera de Ter
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="px-7 lg:px-9 pb-7 lg:pb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="font-mono text-2xl font-medium text-white tabular-nums">
                  {pricingConfig.schoolOutingNet} € nets
                  <span className="text-xs text-[#A39A8D] font-normal"> / grup (24 alumnes)</span>
                </div>
                <div className="text-xs text-[#A39A8D] mt-0.5 tabular-nums">
                  + {pricingConfig.servicesVatPct} % IVA ({schoolWithVat} €) + entrada municipal
                  separada
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectProfile('escola')}
                className="px-5 py-2.5 text-xs font-medium text-[#1C1A17] bg-[#C8A97E] hover:bg-[#B8976A] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Sol·licitar dossier escolar
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
