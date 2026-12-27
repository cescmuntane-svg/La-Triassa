export const IMAGES = {
  // User-supplied authentic project images (/public/assets/aistudio/...)
  bunkerPortalFeixa: '/assets/aistudio/Gemini_Generated_Image_dt0nbjdt0nbjdt0n_17b7d468.jpeg',
  bunkerParellesSuite: '/assets/aistudio/Gemini_Generated_Image_wmtfnrwmtfnrwmtf_b7617b1f.jpeg',
  bunkerParellesLluerna: '/assets/aistudio/Gemini_Generated_Image_131ksx131ksx131k_891369dc.jpeg',
  bunkerGrupsLliteres: '/assets/aistudio/Gemini_Generated_Image_o0ii7lo0ii7lo0ii_bdfdcaee.jpeg',
  bunkerGrupsJocs: '/assets/aistudio/Gemini_Generated_Image_kjl09ykjl09ykjl0_61ae7761.jpeg',
  bunkerBany: '/assets/aistudio/Gemini_Generated_Image_p55sf3p55sf3p55s_a464e90e.jpeg',
  bunkerCuinaRebost: '/assets/aistudio/Gemini_Generated_Image_w31jr2w31jr2w31j__2__b9999507.jpeg',
  cupulaObservatori: '/assets/aistudio/Gemini_Generated_Image_ntfxb0ntfxb0ntfx_f5eb9abd.jpeg',
  urnesDesconnexio: '/assets/aistudio/Gemini_Generated_Image_9fa71e50a8119c64_d9314786.jpeg',
  kitSupervivencia72h: '/assets/aistudio/Gemini_Generated_Image_w31jr2w31jr2w31j__1__f9bf84e9.jpeg',
  kitMenjarLona: '/assets/aistudio/Gemini_Generated_Image_w5w6lgw5w6lgw5w6_b3d57ba3.jpeg',
  kitProveimentMetal: '/assets/aistudio/Gemini_Generated_Image_o4pirio4pirio4pi_c5991076.jpeg',
  // Nature, surroundings & tasting photography
  entornPuigdefrou: '/src/assets/images/surroundings_puigdefrou_ridge_1798357694253.jpg',
  heroFeixaNit: '/src/assets/images/bunker_hero_feixa_nit_1798358902727.jpg',
  celRebostTast: '/src/assets/images/bunker_cel_rebost_tast_1798358903963.jpg',
  caixaProvisions: '/src/assets/images/product_local_food_pack_1798357696740.jpg',
  ganttPdf: '/assets/aistudio/La_Triassa_-_Gantt_R7.5_2da91ad1.pdf',
} as const;

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export const ESTATE_FACTS: HeroMetric[] = [
  {
    value: '2 búnquers',
    label: 'Refugis soterrats d’autor',
    detail: 'Opció Parelles (2 pl.) i Opció Grups (fins a 6)',
  },
  {
    value: '12,9 ha',
    label: 'Refugi de calma i natura',
    detail: 'Alzinar, pastures i feixes a tocar del riu Ter',
  },
  {
    value: '260 €/nit',
    label: 'Tarifa neta (+ IVA)',
    detail: 'Estades de 2 nits (520 € nets) tot inclòs',
  },
  {
    value: '48 h abans',
    label: 'Obertura trimestral',
    detail: 'Accés prioritari per a la llista d’espera',
  },
];

export interface NatureCalmPillar {
  index: string;
  title: string;
  detail: string;
}

export const NATURE_CALM_PILLARS: NatureCalmPillar[] = [
  {
    index: '01.',
    title: '12,9 hectàrees d’alzinar, pastures i pedra seca',
    detail:
      'Una finca agrària familiar intacta al Pasteral, envoltada de boscos mediterranis, camins rurals i el murmuri llunyà del riu Ter.',
  },
  {
    index: '02.',
    title: 'Silenci acústic i zero vistes creuades',
    detail:
      'Només dos refugis soterrats en gairebé 13 hectàrees, amb accessos separats i orientacions independents per garantir calma absoluta.',
  },
  {
    index: '03.',
    title: 'Del bosc de dia al cel fosc de la nit',
    detail:
      'Passejades sense presses cap a Puigdefrou i les Coves del Pasteral, lectura sota les oliveres i observació astronòmica a la cúpula.',
  },
];

export interface ModuleGalleryItem {
  src: string;
  label: string;
  caption: string;
}

export interface BunkerModuleSpec {
  id: 'doble' | 'grup';
  optionLabel: string;
  name: string;
  capacity: string;
  audience: string;
  gallery: ModuleGalleryItem[];
  description: string;
  specs: { label: string; value: string }[];
  rateNote: string;
}

export const BUNKER_MODULES: BunkerModuleSpec[] = [
  {
    id: 'doble',
    optionLabel: 'Opció Parelles',
    name: 'Búnquer · Mòdul Doble',
    capacity: '2 places',
    audience: 'Parelles o retir individual de calma',
    gallery: [
      {
        src: IMAGES.bunkerParellesSuite,
        label: 'Suite i rebost',
        caption:
          'Recreació del projecte · Volta de formigó encofrat, lluerna amb escala, bany i racó de rebost integrat',
      },
      {
        src: IMAGES.bunkerParellesLluerna,
        label: 'Lluerna natural',
        caption:
          'Recreació del projecte · Escotilla blindada oberta al cel que omple el dormitori de llum natural',
      },
      {
        src: IMAGES.bunkerBany,
        label: 'Bany soterrat',
        caption:
          'Recreació del projecte · Formigó vist, dutxa sota claraboia de llum natural i moble de roure',
      },
      {
        src: IMAGES.bunkerPortalFeixa,
        label: 'Accés a la feixa',
        caption:
          'Recreació del projecte · Portal del búnquer integrat en pedra seca dins l’alzinar de la finca',
      },
    ],
    description:
      'Un búnquer arquitectònic soterrat d’autor pensat per aturar el temps en parella. Volta de formigó càlid encofrat, escotilla zenital que omple l’interior de llum natural, porta metàl·lica reblada, fusta de roure, lli, racó de rebost propi i bany complet amb claraboia.',
    specs: [
      { label: 'Arquitectura', value: 'Volta de formigó vist, porta de búnquer i escotilla de llum natural' },
      { label: 'Privacitat', value: 'Accés independent dins la feixa i sense vistes creuades' },
      { label: 'Rebost i confort', value: 'Racó de rebost integrat, bany amb claraboia i climatització silenciosa' },
      { label: 'Desconnexió', value: 'Urna soterrada amb codi propi · 100 % voluntària i accés immediat' },
      { label: 'Seguretat', value: 'Refugi arquitectònic d’hospitalitat (no promet protecció civil)' },
    ],
    rateNote: 'A partir de 260 €/nit (+ IVA) · Estada de 2 nits: 520 € nets amb Caixa de provisions',
  },
  {
    id: 'grup',
    optionLabel: 'Opció Grups',
    name: 'Búnquer · Mòdul de Grup',
    capacity: 'Fins a 6 places',
    audience: 'Famílies, grups d’amics o petits equips',
    gallery: [
      {
        src: IMAGES.bunkerGrupsLliteres,
        label: 'Lliteres i volta',
        caption:
          'Recreació del projecte · Mòdul de grup en volta de formigó amb lliteres de roure i escotilla de llum',
      },
      {
        src: IMAGES.bunkerGrupsJocs,
        label: 'Sala de jocs i mapes',
        caption:
          'Recreació del projecte · Taula de roure del búnquer per als jocs de bagul, mapes topogràfics i ràdios',
      },
      {
        src: IMAGES.bunkerCuinaRebost,
        label: 'Cuina i rebost',
        caption:
          'Recreació del projecte · Cuina i rebost del refugi equipats amb producte local de proximitat',
      },
      {
        src: IMAGES.bunkerBany,
        label: 'Bany complet',
        caption:
          'Recreació del projecte · Bany de formigó càlid i roure natural amb entrada de llum zenital',
      },
    ],
    description:
      'Dissenyat per compartir calma, taula i descoberta sense pantalles. Volta de formigó soterrada amb lliteres integrades de roure natural i lli per fins a 6 persones, sala per desplegar mapes i baguls mecànics, accés a la cuina-rebost del refugi i escotilla superior de llum.',
    specs: [
      { label: 'Distribució', value: 'Lliteres de roure integrades (fins a 6 places) i sala comuna de taula ampla' },
      { label: 'Privacitat', value: 'Entrada separada i envoltada d’alzinar dins les 12,9 ha' },
      { label: 'Cuina i rebost', value: 'Accés a cuina equipada, rebost d’autoservei i kits de provisions' },
      { label: 'Desconnexió', value: 'Urnes soterrades amb codi individual · voluntàries i sense penalitzacions' },
      { label: 'Seguretat', value: 'Refugi singular d’estada rural (sense promesa de supervivència real)' },
    ],
    rateNote: 'Tarifa escalable segons ocupació (fins a 6 places) · Caixa de provisions i joc inclosos',
  },
];

export interface TrunkGame {
  id: string;
  number: string;
  title: string;
  audience: string;
  duration: string;
  mechanic: string;
  summary: string;
}

export const TRUNK_GAMES: TrunkGame[] = [
  {
    id: 'rebost-can-becdeju',
    number: '01.',
    title: 'El Rebost Secret de Can Becdejú',
    audience: 'Parelles',
    duration: '60–90 min · Al refugi',
    mechanic: 'Enigma gastronòmic mecànic',
    summary:
      'Un bagul de fusta amb panys mecànics, receptes antigues i pistes tàctils que condueixen a desbloquejar la Caixa de provisions artesanes del sopar.',
  },
  {
    id: 'apagada-pasteral',
    number: '02.',
    title: 'L’Apagada del Pasteral',
    audience: 'Empreses i grups',
    duration: '90–120 min · Refugi i finca',
    mechanic: 'Gestió de recursos, mapes i ràdios',
    summary:
      'Simulació cooperativa de presa de decisions sense pantalles: gestió de torns, priorització de recursos, cartografia en paper i comunicació per ràdio de curt abast.',
  },
  {
    id: 'carta-cel-perduda',
    number: '03.',
    title: 'La Carta del Cel Perduda',
    audience: 'Capvespre · Tots els públics',
    duration: '75 min · Cúpula i feixa',
    mechanic: 'Planisferi, brúixola i coordenades',
    summary:
      'Quan cau el sol sobre el Ter, reconstruïu unes coordenades astronòmiques amb planisferi mecànic i brúixola per apuntar el telescopi cap als objectes del cel nocturn.',
  },
  {
    id: 'misteri-feixes',
    number: '04.',
    title: 'El Misteri de les Feixes',
    audience: 'Famílies i grups',
    duration: '90–120 min · 12,9 hectàrees',
    mechanic: 'Orientació per la finca fins al cofre',
    summary:
      'Recorregut a peu pels marges de pedra seca, l’alzinar i les pastures de la Triassa seguint fites físiques i brúixola fins a trobar el cofre final.',
  },
];

export interface SeasonalWorkshop {
  season: string;
  title: string;
  months: string;
  summary: string;
}

export const SEASONAL_WORKSHOPS: SeasonalWorkshop[] = [
  {
    season: 'Primavera',
    title: 'Hort i aigua',
    months: 'Març – Maig',
    summary:
      'Plantació de temporada, gestió de l’aigua de les feixes i lectura del paisatge agrícola de la finca.',
  },
  {
    season: 'Estiu',
    title: 'Mel i cel',
    months: 'Juny – Agost',
    summary:
      'Tast de mels del territori al capvespre i sessió d’observació del cel d’estiu des de les feixes del Pasteral.',
  },
  {
    season: 'Tardor',
    title: 'Bolets i conserves',
    months: 'Setembre – Novembre',
    summary:
      'Sortida pels alzinars de les Guilleries per reconèixer espècies de tardor i taller d’elaboració de conserves de rebost.',
  },
  {
    season: 'Hivern',
    title: 'Pa i orientació',
    months: 'Desembre – Febrer',
    summary:
      'Elaboració de pa de forn de pedra i pràctica d’orientació amb mapa topogràfic i brúixola pels camins del Pasteral.',
  },
];

export interface LocalOperatorActivity {
  title: string;
  provider: string;
  location: string;
  summary: string;
}

export const LOCAL_OPERATORS: LocalOperatorActivity[] = [
  {
    title: 'Caiac pel riu Ter',
    provider: 'Operador local d’activitats aquàtiques del Ter (derivació externa)',
    location: 'El Pasteral · Tram baix del Ter',
    summary:
      'Descens tranquil en caiac per les aigües del riu Ter. La Triassa en facilita el contacte directe; el servei i l’assegurança són prestats per l’operador titular.',
  },
  {
    title: 'Rutes a cavall per les Guilleries',
    provider: 'Hípica col·laboradora de la comarca (derivació externa)',
    location: 'Entorn de la Cellera de Ter',
    summary:
      'Passejades guiades a cavall per pistes forestals i camins rurals. Contractació directa amb el centre hípic local.',
  },
  {
    title: 'Ioga i moviment al territori',
    provider: 'Instructora independent local (prestació externa sota demanda)',
    location: 'Feixes de la finca o espai cobert',
    summary:
      'Sessions matinals de respiració i moviment en grups reduïts, impartides per professionals independents de la zona.',
  },
];

export type RebostCategory = 'rebost' | 'kits' | 'experiencies';

export interface RebostProduct {
  id: string;
  sku: string;
  category: RebostCategory;
  name: string;
  price: number; // Net EUR (+ IVA)
  vatNote: string;
  availabilityLabel: string;
  includedInStay?: boolean;
  summary: string;
  contents: string[];
  image?: string;
  illustrationKey?: 'breakfast' | 'brasa' | 'stargazing' | 'guide';
}

export const DEFAULT_REBOST_PRODUCTS: RebostProduct[] = [
  {
    id: 'caixa-provisions',
    sku: 'TRI-REB-01',
    category: 'rebost',
    name: 'Opció Rebost · Caixa de provisions artesanes',
    price: 0,
    vatNote: 'Inclosa en cada estada de 2 nits',
    availabilityLabel: 'Rebost del refugi · Inclosa',
    includedInStay: true,
    summary:
      'Sopar de producte del territori servit directament al búnquer, amb detall de benvinguda i accés lliure al rebost d’autoservei i cuina del refugi.',
    contents: [
      'Pa de forn del poble i oli d’oliva verge extra de la comarca',
      'Formatges, embotits de proximitat i conserves de temporada',
      'Accés al racó de rebost i cuina equipada del refugi',
      'Vi local o beguda artesanal del territori',
    ],
    image: IMAGES.caixaProvisions,
  },
  {
    id: 'kit-menjar-camp',
    sku: 'TRI-KIT-02',
    category: 'kits',
    name: 'Kit de Menjar · Ració de Camp (Maleta de lona)',
    price: 42,
    vatNote: '42 € nets (+ IVA) · Per a l’estada o excursió',
    availabilityLabel: 'Kit de menjar del refugi',
    summary:
      'Maleta de lona del refugi amb plat calent de cuina catalana, pa de pagès, cantimplora, fruits secs, manta de llana i llanterna per menjar a la feixa o al búnquer.',
    contents: [
      'Plat calent en conserva artesana (estofat tradicional) i pa de pagès',
      'Fruits secs, fruita deshidratada i cantimplora metàl·lica',
      'Manta de llana, llanterna i fanalet de camp',
      'Full de provisions i instruccions de ruta per la finca',
    ],
    image: IMAGES.kitMenjarLona,
  },
  {
    id: 'kit-supervivencia-72h',
    sku: 'TRI-KIT-03',
    category: 'kits',
    name: 'Kit de Supervivència i Orientació 72 h',
    price: 68,
    vatNote: '68 € nets (+ IVA) · Motxilla + ració local',
    availabilityLabel: 'Kit temàtic recreatiu',
    summary:
      'Motxilla completa d’experiència i orientació amb ràdio de manovella, llanterna, farmaciola, manta tèrmica i ració seca catalana. Material lúdic d’excursió (no promet protecció civil).',
    contents: [
      'Motxilla tècnica, ràdio de manovella, llanterna i manta tèrmica',
      'Farmaciola bàsica d’excursió, multiusos, cantimplora i brúixola',
      'Ració local: fuet, sardines, mongetes amb botifarra, mel, fruits secs i xocolata',
      'Equipament recreatiu i educatiu per a les rutes de les 12,9 ha',
    ],
    image: IMAGES.kitSupervivencia72h,
  },
  {
    id: 'lot-proveiment-metal',
    sku: 'TRI-KIT-04',
    category: 'kits',
    name: 'Lot d’Ajuda i Proveïment (Cofre metàl·lic)',
    price: 54,
    vatNote: '54 € nets (+ IVA) · Per gaudir o emportar',
    availabilityLabel: 'Kit de menjar i camp',
    summary:
      'Cofre d’alumini inspirat en l’arquitectura del búnquer amb guisat calent, pa artesanal, fruits secs, aigua, llanterna i manta tèrmica.',
    contents: [
      'Cofre metàl·lic reutilitzable de la Triassa',
      'Ració calenta artesanal, pa de forn i fruits secs del territori',
      'Cantimplora d’acer, llanterna, fanalet i manta tèrmica',
    ],
    image: IMAGES.kitProveimentMetal,
  },
  {
    id: 'lot-temporada',
    sku: 'TRI-REB-05',
    category: 'rebost',
    name: 'Lot de temporada del Rebost per emportar',
    price: 32,
    vatNote: '32 € nets (+ IVA) · Recollida a la sortida',
    availabilityLabel: 'Rebost de proximitat',
    summary:
      'Una selecció tancada del nostre rebost de proximitat preparada perquè us l’emporteu a casa en acabar l’estada.',
    contents: [
      'Pot de mel de muntanya o melmelada de temporada',
      'Formatge curat de productor veí',
      'Embotit artesanal de la comarca',
      'Fitxa de productors locals del Pasteral i la Cellera',
    ],
    image: IMAGES.bunkerCuinaRebost,
  },
  {
    id: 'tast-cel-rebost',
    sku: 'TRI-ACT-06',
    category: 'experiencies',
    name: 'Cel i Rebost de la Triassa',
    price: 39,
    vatNote: '39 € nets/persona (+ IVA) · Mín. 8 places',
    availabilityLabel: 'Sessió guiada de capvespre',
    summary:
      'Observació astronòmica guiada i tast comentat de formatges, embotits, pa, oli i vins del territori. Pla B garantit per mal temps.',
    contents: [
      'Observació amb telescopi i guia del cel del Pasteral',
      'Tast complet de formatges, embotits, pa de forn, oli i vins',
      'Avís de confirmació 7 dies abans · Devolució íntegra sense comissions',
    ],
    image: IMAGES.celRebostTast,
  },
  {
    id: 'xec-regal',
    sku: 'TRI-REG-07',
    category: 'experiencies',
    name: 'Xec regal · Estada o Cel i Rebost',
    price: 520,
    vatNote: 'Pròxima obertura · Reserva d’interès',
    availabilityLabel: 'Actiu després de G6',
    summary:
      'Properament disponible en format físic en paper de cotó: regaleu una estada de 2 nits (520 € nets + IVA) o places per a Cel i Rebost.',
    contents: [
      'Sense data tancada fins a la finestra trimestral escollida',
      'Presentació física impresa a mà en paper mineral',
      'Validesa de 12 mesos des de l’obertura oficial (post-G6)',
    ],
    illustrationKey: 'stargazing',
  },
];

// ---- QUARTERLY OPENING WINDOWS (No massified calendar / no discounts) ----

export interface QuarterlyWindow {
  id: string;
  quarterLabel: string;
  datesRange: string;
  seasonFocus: string;
  priorityOpenDate: string;
  statusLabel: string;
  seasonalFactor: number;
}

export const QUARTERLY_WINDOWS: QuarterlyWindow[] = [
  {
    id: 'pilot-2027-q1',
    quarterLabel: 'Pilot Web · T1 2027',
    datesRange: '11 gen. – 10 abr. 2027',
    seasonFocus: 'Empreses, Escoles, Cel i Rebost + Estades soci habilitat',
    priorityOpenDate: 'Llista d’interès activa ara',
    statusLabel: 'Fase Pilot (G1–G3)',
    seasonalFactor: 1.0,
  },
  {
    id: 'obertura-2028-q2',
    quarterLabel: 'Finestra Primavera · T2 2028',
    datesRange: '7 abr. – 30 jun. 2028',
    seasonFocus: 'Primera nit possible als 2 refugis (post-G6) · Hort i aigua',
    priorityOpenDate: 'Reconfirmació 25 febr. 2028 · Accés 48 h abans',
    statusLabel: 'Llista d’espera oberta',
    seasonalFactor: 1.0,
  },
  {
    id: 'obertura-2028-q3',
    quarterLabel: 'Finestra Estiu · T3 2028',
    datesRange: '1 jul. – 30 set. 2028',
    seasonFocus: 'Mel i cel · Nits càlides d’observació astronòmica a la cúpula',
    priorityOpenDate: 'Obertura 48 h abans per inscrits',
    statusLabel: 'Llista d’espera oberta',
    seasonalFactor: 1.08,
  },
  {
    id: 'obertura-2028-q4',
    quarterLabel: 'Finestra Tardor · T4 2028',
    datesRange: '1 oct. – 20 des. 2028',
    seasonFocus: 'Bolets i conserves · Alzinars de tardor i silenci',
    priorityOpenDate: 'Obertura 48 h abans per inscrits',
    statusLabel: 'Llista d’espera oberta',
    seasonalFactor: 1.05,
  },
];

// ---- GANTT R7.5 EXACT DATA (from /public/assets/aistudio/La_Triassa_-_Gantt_R7.5_2da91ad1.pdf) ----

export interface ProjectGate {
  code: string;
  name: string;
  date: string;
  budgetOrCondition: string;
  criteria: string[];
  phaseColor: 'terracotta' | 'gold' | 'olive';
}

export const GANTT_R75_GATES: ProjectGate[] = [
  {
    code: 'G1',
    name: 'Interès',
    date: '24.01.2027',
    budgetOrCondition: 'Dia 14 · 350 €',
    criteria: ['150 visites i 12 peticions', 'Conversió mínima del 8 %'],
    phaseColor: 'terracotta',
  },
  {
    code: 'G2',
    name: 'Pagament',
    date: '14.02.2027',
    budgetOrCondition: 'Dia 35 · 900 €',
    criteria: ['1 empresa amb data pagada', '8 places en un mateix tast'],
    phaseColor: 'terracotta',
  },
  {
    code: 'G3',
    name: 'Demanda',
    date: '10.04.2027',
    budgetOrCondition: 'Dia 90 · 1.800 €',
    criteria: [
      '6 estades i 2 empreses (a 1.200 €)',
      '2 tastos (≥ 8 places) i marge ≥ 2.800 €',
    ],
    phaseColor: 'terracotta',
  },
  {
    code: 'G4',
    name: "Ordre d'obra",
    date: '04.10.2027',
    budgetOrCondition: 'Permisos i finançament',
    criteria: ['VAN positiu i caixa suficient', 'DSCR ≥ 1,25 amb deute'],
    phaseColor: 'gold',
  },
  {
    code: 'G5',
    name: 'Inspecció',
    date: '17.01.2028',
    budgetOrCondition: 'Abans de la grua',
    criteria: ['Validar els dos mòduls', 'Validar fonaments i accessos'],
    phaseColor: 'olive',
  },
  {
    code: 'G6',
    name: 'Habilitació',
    date: '03.04.2028',
    budgetOrCondition: 'Recepció i permisos',
    criteria: ['Verificar les instal·lacions', 'Autoritzar les vendes'],
    phaseColor: 'olive',
  },
];

export interface GanttTaskBar {
  id: string;
  activity: string;
  weeks: number;
  startWeek: number;
  endWeek: number;
  tone: 'terracotta' | 'olive' | 'slate' | 'stone';
}

export const GANTT_R75_PHASE2_TASKS: GanttTaskBar[] = [
  { id: 'eng', activity: 'Enginyeria final', weeks: 3, startWeek: 1, endWeek: 3, tone: 'terracotta' },
  { id: 'mod', activity: 'Fabricació dels dos mòduls', weeks: 12, startWeek: 4, endWeek: 15, tone: 'olive' },
  { id: 'ter', activity: 'Terreny i fonaments', weeks: 8, startWeek: 4, endWeek: 11, tone: 'olive' },
  { id: 'obs', activity: 'Observatori', weeks: 16, startWeek: 4, endWeek: 19, tone: 'slate' },
  { id: 'tra', activity: 'Transport i grua', weeks: 1, startWeek: 16, endWeek: 16, tone: 'terracotta' },
  { id: 'seg', activity: 'Segellat, serveis i interiors', weeks: 5, startWeek: 17, endWeek: 21, tone: 'terracotta' },
  { id: 'pro', activity: 'Proves i formació', weeks: 2, startWeek: 22, endWeek: 23, tone: 'olive' },
  { id: 'mar', activity: 'Marge per incidències', weeks: 3, startWeek: 24, endWeek: 26, tone: 'stone' },
];

export const PILOT_COMMERCIAL_RULES = [
  {
    title: 'Durant el pilot (90 dies)',
    detail: 'El soci habilitat ven les seves nits. Als mòduls, només llista d’interès gratuïta.',
  },
  {
    title: '25 de febrer de 2028',
    detail: 'Reconfirmació de dates sense cobrar ni garantir plaça als inscrits.',
  },
  {
    title: '7 d’abril de 2028 · Primera nit possible',
    detail: 'Obertura de reserves només després de superar G6. Si hi ha retard, s’avisa i es manté el bloqueig.',
  },
];

// ---- PRICING & ELASTICITY MODEL (Anchored strictly to 260 € net/nit) ----

export interface PricingTierPreset {
  id: string;
  label: string;
  positioning: string;
  baseNightlyNet: number;
  groupModuleSupplementNet: number;
  weekendPremiumPct: number;
  description: string;
}

export const PRICING_PRESETS: PricingTierPreset[] = [
  {
    id: 'base-tfm',
    label: 'Referència TFM (260 €)',
    positioning: 'Tarifa oficial del projecte',
    baseNightlyNet: 260,
    groupModuleSupplementNet: 120,
    weekendPremiumPct: 0,
    description: '260 €/nit (+ IVA) en estada de 2 nits (520 € nets), Caixa de provisions inclosa.',
  },
  {
    id: 'ajust-alt',
    label: 'Escenari +15 % (300 €)',
    positioning: 'Test de marge superior',
    baseNightlyNet: 300,
    groupModuleSupplementNet: 140,
    weekendPremiumPct: 10,
    description: 'Avalua la sensibilitat de la demanda quan l’estada de 2 nits puja a 600 € nets.',
  },
  {
    id: 'singular',
    label: 'Escenari Singular (360 €)',
    positioning: 'Exclusivitat màxima',
    baseNightlyNet: 360,
    groupModuleSupplementNet: 160,
    weekendPremiumPct: 15,
    description: 'Testa el sostre de disposició a pagar d’un públic d’arquitectura i disseny.',
  },
  {
    id: 'entrada',
    label: 'Escenari Entrada (220 €)',
    positioning: 'Volum i conversió ràpida',
    baseNightlyNet: 220,
    groupModuleSupplementNet: 100,
    weekendPremiumPct: 0,
    description: 'Avalua si baixar el preu d’entrada accelera la conversió per sobre del 8 % (G1).',
  },
];

export type BookingStageMode = 'pilot_interest' | 'open_bookings';

export interface PricingConfig {
  presetId: string;
  baseNightlyNet: number;
  groupModuleSupplementNet: number;
  weekendPremiumPct: number;
  corporateDayNet: number;
  schoolOutingNet: number;
  celRebostNet: number;
  lodgingVatPct: number;
  servicesVatPct: number;
  bookingStageMode: BookingStageMode;
}

export const DEFAULT_PRICING_CONFIG: PricingConfig = {
  presetId: 'base-tfm',
  baseNightlyNet: 260,
  groupModuleSupplementNet: 120,
  weekendPremiumPct: 0,
  corporateDayNet: 1200,
  schoolOutingNet: 360,
  celRebostNet: 39,
  lodgingVatPct: 10,
  servicesVatPct: 21,
  bookingStageMode: 'pilot_interest',
};

export type WaitlistProfile = 'parella' | 'grup' | 'empresa' | 'escola';
export type RequestStatus = 'Llista d’espera' | 'Reconfirmat' | 'Pagat';

export type PricePerception =
  | 'Preu molt adequat per tot el que inclou'
  | 'Raonable per l’exclusivitat i la privacitat'
  | 'Una mica alt, però m’hi apuntaria'
  | 'Massa elevat per al meu pressupost';

export interface WaitlistSubmission {
  id: string;
  createdAt: string;
  profile: WaitlistProfile;
  status: RequestStatus;
  fullName: string;
  email: string;
  phone: string;
  organizationName?: string;
  windowId: string;
  windowLabel: string;
  preferredDates: string;
  nights: number;
  digitalDisconnectOptIn: boolean;
  challenge72h: boolean;
  selectedGameId: string;
  selectedGameTitle: string;
  pricingTierLabel: string;
  baseRateTestedNet: number;
  netStayOrProgram: number;
  netAddons: number;
  estimatedTotalNet: number;
  estimatedTotalWithVat: number;
  addons: { id: string; name: string; qty: number; unitPrice: number }[];
  acceptedIndicativePrice: boolean;
  pricePerception: PricePerception;
  notes: string;
}

export interface ElasticityPoint {
  priceNet: number;
  occupancyPct: number;
  bookedModuleNights: number;
  stayRevenueNet: number;
  ancillaryRevenueNet: number;
  totalRevenueNet: number;
  revParNet: number;
  pointElasticity: number;
}

export function evaluateDemandAtPrice(
  baseNightlyNet: number,
  weekendPremiumPct: number
): ElasticityPoint {
  const effectiveRate = baseNightlyNet * (1 + (weekendPremiumPct / 100) * 0.45);
  const midpoint = 325;
  const steepness = 0.011;
  const maxOcc = 0.86;
  const minOcc = 0.08;
  const occ =
    minOcc + (maxOcc - minOcc) / (1 + Math.exp(steepness * (baseNightlyNet - midpoint)));

  const totalAvailableModuleNights = 60;
  const bookedModuleNights = occ * totalAvailableModuleNights;
  const avgStayNights = 2.2;
  const staysPerMonth = bookedModuleNights / avgStayNights;

  const ancillaryPerStay = 68;
  const stayRevenueNet = bookedModuleNights * effectiveRate;
  const ancillaryRevenueNet = staysPerMonth * ancillaryPerStay;
  const totalRevenueNet = stayRevenueNet + ancillaryRevenueNet;
  const revParNet = totalRevenueNet / totalAvailableModuleNights;

  const dp = 1;
  const occPlus =
    minOcc + (maxOcc - minOcc) / (1 + Math.exp(steepness * (baseNightlyNet + dp - midpoint)));
  const dQdP = (occPlus - occ) / dp;
  const pointElasticity = (dQdP * baseNightlyNet) / occ;

  return {
    priceNet: baseNightlyNet,
    occupancyPct: Math.round(occ * 1000) / 10,
    bookedModuleNights: Math.round(bookedModuleNights * 10) / 10,
    stayRevenueNet: Math.round(stayRevenueNet),
    ancillaryRevenueNet: Math.round(ancillaryRevenueNet),
    totalRevenueNet: Math.round(totalRevenueNet),
    revParNet: Math.round(revParNet),
    pointElasticity: Math.round(pointElasticity * 100) / 100,
  };
}

export function buildElasticityCurve(weekendPremiumPct: number): ElasticityPoint[] {
  const points: ElasticityPoint[] = [];
  for (let p = 180; p <= 480; p += 15) {
    points.push(evaluateDemandAtPrice(p, weekendPremiumPct));
  }
  return points;
}
