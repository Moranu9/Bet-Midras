export interface SanctuaryZone {
  id: string;
  name: string;
  hebrew: string;
  dimensions: string;
  access: string;
  description: string;
  vessels: {
    name: string;
    hebrew: string;
    material: string;
    function: string;
    ref: string;
  }[];
}

export interface KorbanType {
  id: string;
  name: string;
  hebrew: string;
  meaning: string;
  purpose: string;
  whoEats: string;
  ref: string;
  note: string;
}

export interface RambamBookStat {
  bookNum: number;
  volume: 1 | 2 | 3;
  name: string;
  hebrew: string;
  range: string;
  total: number;
  vigentes: number;
  tema: string;
}

export interface SampleMitzva {
  id: number;
  type: 'Positivo' | 'Negativo';
  title: string;
  hebrew: string;
  bookName: string;
  torahRef: string;
  vigency: 'Vigente hoy' | 'Depende del Templo' | 'Tierra de Israel / Tribunal';
  explanation: string;
}

export interface ParashaItem {
  num: number;
  book: 'Bereshit' | 'Shemot' | 'Vayikrá' | 'Bamidbar' | 'Devarim';
  name: string;
  hebrew: string;
  torahRef: string;
  haftaraRef: string;
  theme: string;
  britRelation: string;
  combinedInNonLeap?: string;
}

export const SANCTUARY_ZONES: SanctuaryZone[] = [
  {
    id: 'atrio',
    name: 'Atrio Exterior · Hatzér',
    hebrew: 'חָצֵר הַמִּשְׁכָּן',
    dimensions: '100 × 50 codos (~45 × 22.5 m)',
    access: 'Israelitas ritualmente puros al acercar ofrendas; servicio sacerdotal diario',
    description:
      'Espacio cercado por cortinas de lino blanco que rodeaba la Tienda del Encuentro. Aquí ocurrían la presentación de los korbanot, la imposición de manos (semijá) y las purificaciones sacerdotales.',
    vessels: [
      {
        name: 'Altar de bronce (Holocausto)',
        hebrew: 'מִזְבֵּחַ הָעוֹלָה',
        material: 'Madera de acacia revestida de bronce (5 × 5 × 3 codos)',
        function: 'Fuego continuo encendido dos veces al día (Tamid) donde ascendían las ofrendas.',
        ref: 'Shemot 27:1–8',
      },
      {
        name: 'Lavacro de bronce (Kiyor)',
        hebrew: 'כִּיּוֹר נְחֹשֶׁת',
        material: 'Hecho con los espejos de bronce donados por las mujeres israelitas',
        function: 'Lavamiento obligatorio de manos y pies de los kohanim antes de entrar al Lugar Santo.',
        ref: 'Shemot 30:17–21; 38:8',
      },
    ],
  },
  {
    id: 'hejal',
    name: 'Lugar Santo · Hejal / Kódesh',
    hebrew: 'הֵיכָל · הַקֹּדֶשׁ',
    dimensions: '20 × 10 × 10 codos (~9 × 4.5 × 4.5 m)',
    access: 'Exclusivo para kohanim en turno de servicio diario',
    description:
      'Primera cámara cubierta de la tienda (Ohel Moed), iluminada únicamente por la luz del candelabro de oro, simbolizando luz, sustento de las 12 tribus y oración constante.',
    vessels: [
      {
        name: 'Menorá de oro puro',
        hebrew: 'מְנוֹרַת זָהָב',
        material: 'Un solo bloque de oro puro labrado a martillo con 7 lámparas',
        function: 'Alumbrar con aceite puro de oliva batido sin apagarse en la noche.',
        ref: 'Shemot 25:31–40',
      },
      {
        name: 'Mesa de los 12 panes',
        hebrew: 'שֻׁלְחַן לֶחֶם הַפָּנִים',
        material: 'Madera de acacia revestida de oro puro',
        function: 'Sostenía 12 panes renovados cada Shabat como señal del pacto con las 12 tribus.',
        ref: 'Shemot 25:23–30',
      },
      {
        name: 'Altar del incienso',
        hebrew: 'מִזְבֵּחַ הַקְּטֹרֶת',
        material: 'Madera de acacia cubierta de oro (1 × 1 × 2 codos)',
        function: 'Quema de incienso aromático mañana y tarde justo frente al velo (Parójet).',
        ref: 'Shemot 30:1–10',
      },
    ],
  },
  {
    id: 'devir',
    name: 'Lugar Santísimo · Kódesh HaKodashim',
    hebrew: 'קֹדֶשׁ הַקֳּדָשִׁים',
    dimensions: '10 × 10 × 10 codos (cubo perfecto)',
    access: 'Únicamente el Kohén Gadol una vez al año en Yom Kipur',
    description:
      'Separado por el grueso velo (Parójet), albergaba la Presencia moradora (Shejiná). En el Segundo Templo este recinto estaba vacío y en el suelo descansaba la «piedra fundamental».',
    vessels: [
      {
        name: 'Arca del Pacto (Aron HaBrit)',
        hebrew: 'אֲרוֹן הַבְּרִית',
        material: 'Acacia cubierta de oro por dentro y por fuera (2.5 × 1.5 × 1.5 codos)',
        function: 'Contenía las dos tablas del testimonio escritas por el dedo de Elohím.',
        ref: 'Shemot 25:10–16',
      },
      {
        name: 'Propiciatorio y Kerubim (Kapóret)',
        hebrew: 'כַּפֹּרֶת וּכְרוּבִים',
        material: 'Cubierta de oro macizo con dos querubines de alas extendidas',
        function: 'Punto de encuentro donde se rociaba la sangre de expiación en Yom Kipur (Rom 3:25: hilastérion).',
        ref: 'Shemot 25:17–22',
      },
    ],
  },
];

export const KORBANOT_TYPES: KorbanType[] = [
  {
    id: 'ola',
    name: 'Olá · Holocausto',
    hebrew: 'עוֹלָה',
    meaning: '«Lo que asciende» por completo',
    purpose: 'Entrega total, devoción voluntaria y expiación general; nada queda para el oferente.',
    whoEats: 'Se consume 100% en el fuego del altar.',
    ref: 'Vayikrá 1',
    note: 'Abarcaba desde toro o carnero hasta tórtola o palomino para quienes tenían menos recursos.',
  },
  {
    id: 'minha',
    name: 'Minhá · Ofrenda vegetal',
    hebrew: 'מִנְחָה',
    meaning: 'Presente o tributo de grano fino',
    purpose: 'Ofrenda económica accesible de flor de harina con aceite e incienso; sin levadura ni miel, pero siempre con sal.',
    whoEats: 'Una porción memorial arde; el resto corresponde a los kohanim.',
    ref: 'Vayikrá 2',
    note: 'Demuestra en la Torá que el acceso a la adoración nunca excluía al pobre sin ganado.',
  },
  {
    id: 'shelamim',
    name: 'Shelamim · Ofrenda de paz',
    hebrew: 'שְׁלָמִים',
    meaning: 'Comunión, gratitud y plenitud (shalom)',
    purpose: 'Celebrar votos, gratitud o paz espontánea compartiendo la mesa con el Creador.',
    whoEats: 'Porción al altar, pecho y muslo al sacerdote, y el resto en banquete del oferente y familia.',
    ref: 'Vayikrá 3; 7:11–36',
    note: 'Único sacrificio disfrutado en comida festiva familiar dentro de un estado de pureza ritual.',
  },
  {
    id: 'hatat',
    name: 'Hatat · Ofrenda por pecado involuntario',
    hebrew: 'חַטָּאת',
    meaning: 'Corrección de falta sin intención (bishgagá)',
    purpose: 'Purificar el Santuario y restaurar al pueblo o individuo tras un tropiezo involuntario.',
    whoEats: 'Los kohanim varones en el recinto santo (o quemada fuera en casos colectivos).',
    ref: 'Vayikrá 4:1–5:13',
    note: 'Dato clave: los sacrificios animales no cubrían pecados cometidos «con mano alzada» (rebeldía deliberada, Bamidbar 15:30).',
  },
  {
    id: 'asham',
    name: 'Asham · Ofrenda de culpa y restitución',
    hebrew: 'אָשָׁם',
    meaning: 'Reparación material y jurídica',
    purpose: 'Cuando se dañaba propiedad sagrada o del prójimo (hurto, fraude), primero se devolvía lo robado más un 20% (un quinto).',
    whoEats: 'Los kohanim tras completarse la restitución al afectado.',
    ref: 'Vayikrá 5:14–6:7',
    note: 'El perdón requería reparar primero el daño al hermano antes de acercar el carnero al altar.',
  },
];

export const RAMBAM_BOOKS_STATS: RambamBookStat[] = [
  { bookNum: 1, volume: 1, name: 'Séfer HaMadá', hebrew: 'סֵפֶר הַמַּדָּע', range: '1–75', total: 75, vigentes: 58, tema: 'Conocimiento de HaShem, idolatría, arrepentimiento' },
  { bookNum: 2, volume: 1, name: 'Séfer Ahavá', hebrew: 'סֵפֶר אַהֲבָה', range: '76–86', total: 11, vigentes: 9, tema: 'Amor a Dios, Shemá, oración, tefilín, mezuzá, tzitzit' },
  { bookNum: 3, volume: 1, name: 'Séfer Zemanim', hebrew: 'סֵפֶר זְמַנִּים', range: '87–121', total: 35, vigentes: 32, tema: 'Shabat, Pésah, Yom Kipur, Sucot, Shofar, Moadim' },
  { bookNum: 4, volume: 1, name: 'Séfer Nashim', hebrew: 'סֵפֶר נָשִׁים', range: '122–138', total: 17, vigentes: 8, tema: 'Matrimonio, familia, fidelidad conyugal' },
  { bookNum: 5, volume: 1, name: 'Séfer Kedushá', hebrew: 'סֵפֶר קְדֻשָּׁה', range: '139–208', total: 70, vigentes: 60, tema: 'Santidad familiar y alimentación (Cashrut)' },
  { bookNum: 6, volume: 2, name: 'Séfer Haflaá', hebrew: 'סֵפֶר הַפְלָאָה', range: '209–233', total: 25, vigentes: 7, tema: 'Juramentos, votos y voto de nazir' },
  { bookNum: 7, volume: 2, name: 'Séfer Zeraim', hebrew: 'סֵפֶר זְרָעִים', range: '234–300', total: 67, vigentes: 13, tema: 'Agricultura, diezmos, pobres, Shemitá y Jubileo' },
  { bookNum: 8, volume: 2, name: 'Séfer Avodá', hebrew: 'סֵפֶר עֲבוֹדָה', range: '301–403', total: 103, vigentes: 2, tema: 'Construcción y servicio continuo del Templo' },
  { bookNum: 9, volume: 3, name: 'Séfer Korbanot', hebrew: 'סֵפֶר קָרְבָּנוֹת', range: '404–442', total: 39, vigentes: 0, tema: 'Leyes de los sacrificios en el Templo (20 pos. · 19 neg.)' },
  { bookNum: 10, volume: 3, name: 'Séfer Tahará', hebrew: 'סֵפֶר טָהֳרָה', range: '443–462', total: 20, vigentes: 4, tema: 'Pureza e impureza ritual (tumá y tahará · 18 pos. · 2 neg.)' },
  { bookNum: 11, volume: 3, name: 'Séfer Nezikín', hebrew: 'סֵפֶר נְזִיקִין', range: '463–498', total: 36, vigentes: 23, tema: 'Daños, robo, pesas exactas y seguridad física (13 pos. · 23 neg.)' },
  { bookNum: 12, volume: 3, name: 'Séfer Kinyán', hebrew: 'סֵפֶר קִנְיָן', range: '499–516', total: 18, vigentes: 5, tema: 'Comercio justo, precios y siervos/propiedad (7 pos. · 11 neg.)' },
  { bookNum: 13, volume: 3, name: 'Séfer Mishpatím', hebrew: 'סֵפֶר מִשְׁפָּטִים', range: '517–539', total: 23, vigentes: 19, tema: 'Salarios puntuales, préstamos sin usura y herencias (10 pos. · 13 neg.)' },
  { bookNum: 14, volume: 3, name: 'Séfer Shoftím', hebrew: 'סֵפֶר שׁוֹפְטִים', range: '540–613', total: 74, vigentes: 15, tema: 'Tribunales, testigos veraces, reyes y ética de guerra (30 pos. · 44 neg.)' },
];

export const SAMPLE_MITZVOT: SampleMitzva[] = [
  {
    id: 1,
    type: 'Positivo',
    title: 'Saber que existe un Creador y Soberano',
    hebrew: 'יְדִיעַת הַשֵּׁם',
    bookName: '1 · Séfer HaMadá',
    torahRef: 'Shemot 20:2',
    vigency: 'Vigente hoy',
    explanation: 'Fundamento de todos los mandamientos: reconocer que existe una Causa Primera eterna de quien depende todo lo creado.',
  },
  {
    id: 76,
    type: 'Positivo',
    title: 'Recitar el Shemá cada mañana y noche',
    hebrew: 'קְרִיאַת שְׁמַע',
    bookName: '2 · Séfer Ahavá',
    torahRef: 'Devarim 6:7',
    vigency: 'Vigente hoy',
    explanation: '«Las hablarás cuando te acuestes y cuando te levantes», proclamando la unidad de HaShem.',
  },
  {
    id: 87,
    type: 'Positivo',
    title: 'Santificar el Shabat con palabras y reposo',
    hebrew: 'קִדּוּשׁ וְשְׁבִיתַת שַׁבָּת',
    bookName: '3 · Séfer Zemanim',
    torahRef: 'Shemot 20:8',
    vigency: 'Vigente hoy',
    explanation: 'Recordar el día séptimo al entrar y al salir, apartándolo como señal de la Creación y del Éxodo.',
  },
  {
    id: 139,
    type: 'Positivo',
    title: 'Examinar señales de animales permitidos (Cashrut)',
    hebrew: 'בְּדִיקַת סִימָנֵי בְּהֵמָה',
    bookName: '5 · Séfer Kedushá',
    torahRef: 'Vayikrá 11:2',
    vigency: 'Vigente hoy',
    explanation: 'Pezuña hendida y rumia en mamíferos terrestres; aletas y escamas en animales acuáticos.',
  },
  {
    id: 234,
    type: 'Positivo',
    title: 'Dejar las esquinas del campo (Peá) para el pobre',
    hebrew: 'מַתְּנוֹת עֲנִיִּים · פֵּאָה',
    bookName: '7 · Séfer Zeraim',
    torahRef: 'Vayikrá 19:9',
    vigency: 'Tierra de Israel / Tribunal',
    explanation: 'Dignidad social bíblica: no cosechar hasta el último rincón ni recoger espigas caídas para sostener al necesitado.',
  },
  {
    id: 301,
    type: 'Positivo',
    title: 'Construir el Santuario para Su Nombre',
    hebrew: 'בִּנְיַן בֵּית הַבְּחִירָה',
    bookName: '8 · Séfer Avodá',
    torahRef: 'Shemot 25:8',
    vigency: 'Depende del Templo',
    explanation: '«Me harán un Mikdash para que Yo habite en medio de ellos» — mandamiento colectivo vinculado a Yerushaláyim.',
  },
  {
    id: 404,
    type: 'Positivo',
    title: 'Matar el cordero de Pésah en su tiempo',
    hebrew: 'שְׁחִיטַת קָרְבַּן פֶּסַח',
    bookName: '9 · Séfer Korbanot',
    torahRef: 'Shemot 12:6',
    vigency: 'Depende del Templo',
    explanation: 'Sacrificio pascual en el atrio del Santuario el 14 de Nisán; requiere Altar y sacerdocio en funciones.',
  },
  {
    id: 462,
    type: 'Positivo',
    title: 'Toda persona impura debe sumergirse en un mikvé',
    hebrew: 'טְבִילָה בְּמִקְוֶה',
    bookName: '10 · Séfer Tahará',
    torahRef: 'Vayikrá 15:16',
    vigency: 'Vigente hoy',
    explanation: 'Inmersión ritual en aguas naturales (mikvé) como paso prescrito de purificación en la Torá.',
  },
  {
    id: 469,
    type: 'Positivo',
    title: 'Tener pesas y medidas exactas',
    hebrew: 'מֹאזְנֵי צֶדֶק',
    bookName: '11 · Séfer Nezikín',
    torahRef: 'Vayikrá 19:36',
    vigency: 'Vigente hoy',
    explanation: 'La santidad se demuestra en la balanza exacta del mercado y la honestidad comercial cotidiana.',
  },
  {
    id: 494,
    type: 'Positivo',
    title: 'Construir un pretil en el techo',
    hebrew: 'עֲשִׂיַּת מַעֲקֶה',
    bookName: '11 · Séfer Nezikín',
    torahRef: 'Devarim 22:8',
    vigency: 'Vigente hoy',
    explanation: 'Prevenir accidentes domésticos y proteger activamente la vida humana como responsabilidad ética diaria.',
  },
  {
    id: 500,
    type: 'Negativo',
    title: 'No engañar en el precio ni en la compraventa',
    hebrew: 'אִסּוּר אוֹנָאָה',
    bookName: '12 · Séfer Kinyán',
    torahRef: 'Vayikrá 25:14',
    vigency: 'Vigente hoy',
    explanation: 'Prohíbe aprovechar la ignorancia del comprador o vendedor alterando precios justos (onaá).',
  },
  {
    id: 518,
    type: 'Positivo',
    title: 'Pagar el salario el mismo día',
    hebrew: 'בְּיוֹמוֹ תִתֵּן שְׂכָרוֹ',
    bookName: '13 · Séfer Mishpatím',
    torahRef: 'Devarim 24:15',
    vigency: 'Vigente hoy',
    explanation: 'El trabajador debe recibir su paga puntualmente antes de que se ponga el sol porque su sustento depende de ello.',
  },
  {
    id: 563,
    type: 'Positivo',
    title: 'Juzgar con justicia sin acepción de personas',
    hebrew: 'בְּצֶדֶק תִּשְׁפֹּט עֲמִיתֶךָ',
    bookName: '14 · Séfer Shoftím',
    torahRef: 'Vayikrá 19:15',
    vigency: 'Tierra de Israel / Tribunal',
    explanation: 'Imparcialidad absoluta del juez tanto ante el poderoso como ante el pobre en causas judiciales.',
  },
  {
    id: 580,
    type: 'Negativo',
    title: 'No añadir ni quitar a los mandamientos de la Torá',
    hebrew: 'לֹא תֹסִיפוּ עַל הַדָּבָר',
    bookName: '14 · Séfer Shoftím',
    torahRef: 'Devarim 13:1 (4:2)',
    vigency: 'Vigente hoy',
    explanation: 'Principio fundacional de autoridad: ninguna tradición posterior puede elevar costumbres humanas al rango de ley bíblica.',
  },
];

export const PARASHOT_54: ParashaItem[] = [
  // BERESHIT (1-12)
  { num: 1, book: 'Bereshit', name: 'Bereshit', hebrew: 'בְּרֵאשִׁית', torahRef: 'Bereshit 1:1–6:8', haftaraRef: 'Yeshayahu 42:5–43:10', theme: 'Creación, Shabat, Edén, Caín y Abel', britRelation: 'Yohanán 1:1–5 comienza igual («En el principio era la Palabra») vinculando creación y luz.' },
  { num: 2, book: 'Bereshit', name: 'Noah', hebrew: 'נֹחַ', torahRef: 'Bereshit 6:9–11:32', haftaraRef: 'Yeshayahu 54:1–55:5', theme: 'Diluvio, pacto con Noah, Babel', britRelation: 'Mattityahu 24:37–39 y 1 Kefá 3:20–21 mencionan los días de Noah como advertencia y figura de salvación.' },
  { num: 3, book: 'Bereshit', name: 'Lej Lejá', hebrew: 'לֶךְ-לְךָ', torahRef: 'Bereshit 12:1–17:27', haftaraRef: 'Yeshayahu 40:27–41:16', theme: 'Llamado a Avraham, pacto, brit milá', britRelation: 'Romanos 4 y Gálatas 3 argumentan sobre la fe de Avraham antes de la circuncisión.' },
  { num: 4, book: 'Bereshit', name: 'Vayerá', hebrew: 'וַיֵּרָא', torahRef: 'Bereshit 18:1–22:24', haftaraRef: '2 Melajim 4:1–37', theme: 'Sodoma, nacimiento de Yitzhak, la akedá', britRelation: 'Yaakov 2:21–23 y Hebreos 11:17–19 citan la atadura de Yitzhak como modelo de fe.' },
  { num: 5, book: 'Bereshit', name: 'Hayé Sará', hebrew: 'חַיֵּי שָׂרָה', torahRef: 'Bereshit 23:1–25:18', haftaraRef: '1 Melajim 1:1–31', theme: 'Muerte de Sará, cueva de Majpelá, Rivká', britRelation: 'La búsqueda de esposa para el hijo heredero es leída tipológicamente respecto al Mesías.' },
  { num: 6, book: 'Bereshit', name: 'Toledot', hebrew: 'תּוֹלְדֹת', torahRef: 'Bereshit 25:19–28:9', haftaraRef: 'Malají 1:1–2:7', theme: 'Yaakov y Esav, la primogenitura', britRelation: 'Romanos 9:10–13 y Hebreos 12:16 comentan la elección soberana y el desprecio de Esav.' },
  { num: 7, book: 'Bereshit', name: 'Vayetzé', hebrew: 'וַיֵּצֵא', torahRef: 'Bereshit 28:10–32:3', haftaraRef: 'Hoshea 12:13–14:10', theme: 'Escalera de Yaakov, las 12 tribus en Harán', britRelation: 'Yohanán 1:51 alude a los ángeles subiendo y bajando sobre el Hijo del Hombre.' },
  { num: 8, book: 'Bereshit', name: 'Vayishlah', hebrew: 'וַיִּשְׁלַח', torahRef: 'Bereshit 32:4–36:43', haftaraRef: 'Hoshea 11:7–12:12 (sef. Ovadyá 1:1–21)', theme: 'Lucha con el ángel, nuevo nombre Israel', britRelation: 'La transformación de «suplantador» a «luchador con Elohím» marca la identidad del pueblo.' },
  { num: 9, book: 'Bereshit', name: 'Vayeshev', hebrew: 'וַיֵּשֶׁב', torahRef: 'Bereshit 37:1–40:23', haftaraRef: 'Amós 2:6–3:8', theme: 'Yosef vendido por sus hermanos, prisión', britRelation: 'Hechos 7:9–10 resume esta historia mostrando cómo Elohím estuvo con el justo rechazado.' },
  { num: 10, book: 'Bereshit', name: 'Mikétz', hebrew: 'מִקֵּץ', torahRef: 'Bereshit 41:1–44:17', haftaraRef: '1 Melajim 3:15–4:1', theme: 'Sueños de Faraón, Yosef gobierna en Egipto', britRelation: 'Hechos 7:10–12 destaca la sabiduría dada a Yosef para preservar muchas vidas.' },
  { num: 11, book: 'Bereshit', name: 'Vayigash', hebrew: 'וַיִּגַּשׁ', torahRef: 'Bereshit 44:18–47:27', haftaraRef: 'Yehezkel 37:15–28', theme: 'Yosef se revela, Yaakov baja a Egipto', britRelation: 'La Haftará profetiza la reunión de las casas de Israel (Yehudá y Yosef) bajo un solo rey.' },
  { num: 12, book: 'Bereshit', name: 'Vayehí', hebrew: 'וַיְחִי', torahRef: 'Bereshit 47:28–50:26', haftaraRef: '1 Melajim 2:1–12', theme: 'Bendiciones finales a las 12 tribus', britRelation: 'Bereshit 49:10 («no se apartará el cetro de Yehudá») se lee mesiánicamente en Apoc. 5:5.' },

  // SHEMOT (13-23)
  { num: 13, book: 'Shemot', name: 'Shemot', hebrew: 'שְׁמוֹת', torahRef: 'Shemot 1:1–6:1', haftaraRef: 'Yeshayahu 27:6–28:13; 29:22–23', theme: 'Esclavitud, zarza ardiente, llamado a Moshé', britRelation: 'Marcos 12:26 y Hechos 7:30–34 citan la zarza para afirmar que Dios es Dios de vivos.' },
  { num: 14, book: 'Shemot', name: 'Vaerá', hebrew: 'וָאֵרָא', torahRef: 'Shemot 6:2–9:35', haftaraRef: 'Yehezkel 28:25–29:21', theme: 'Las primeras siete plagas, promesa de redención', britRelation: 'Apocalipsis 16 retoma el lenguaje de las plagas sobre Egipto en la restauración final.' },
  { num: 15, book: 'Shemot', name: 'Bo', hebrew: 'בֹּא', torahRef: 'Shemot 10:1–13:16', haftaraRef: 'Yirmeyahu 46:13–28', theme: 'Últimas 3 plagas, institución de Pésah', britRelation: '1 Corintios 5:7 y Yohanán 19:36 aplican simbólicamente el cordero pascual a Yeshúa.' },
  { num: 16, book: 'Shemot', name: 'Beshalah', hebrew: 'בְּשַׁלַּח', torahRef: 'Shemot 13:17–17:16', haftaraRef: 'Shoftim 4:4–5:31', theme: 'Mar Rojo, cántico, maná, agua de la roca', britRelation: '1 Corintios 10:1–4 y Yohanán 6:31–35 leen el mar, el maná y la roca en clave espiritual.' },
  { num: 17, book: 'Shemot', name: 'Yitró', hebrew: 'יִתְרוֹ', torahRef: 'Shemot 18:1–20:23', haftaraRef: 'Yeshayahu 6:1–7:6; 9:5–6', theme: 'Revelación en Sinaí y Diez Mandamientos', britRelation: '1 Kefá 2:9 aplica «reino de sacerdotes y nación santa» (19:6) a los creyentes.' },
  { num: 18, book: 'Shemot', name: 'Mishpatim', hebrew: 'מִשְׁפָּטִים', torahRef: 'Shemot 21:1–24:18', haftaraRef: 'Yirmeyahu 34:8–22; 33:25–26', theme: 'Leyes civiles, pacto confirmado con sangre', britRelation: 'Hebreos 9:18–20 cita Shemot 24:8 («sangre del pacto») para comparar ambos pactos.' },
  { num: 19, book: 'Shemot', name: 'Terumá', hebrew: 'תְּרוּמָה', torahRef: 'Shemot 25:1–27:19', haftaraRef: '1 Melajim 5:26–6:13', theme: 'Instrucciones del Mishkán y sus muebles', britRelation: 'Yohanán 1:14 («tabernaculizó entre nosotros») y Hebreos 8:5 conectan el modelo del Sinaí.' },
  { num: 20, book: 'Shemot', name: 'Tetzavé', hebrew: 'תְּצַוֶּה', torahRef: 'Shemot 27:20–30:10', haftaraRef: 'Yehezkel 43:10–27', theme: 'Vestiduras sacerdotales, consagración', britRelation: 'Hebreos 5–7 desarrolla la teología del Sumo Sacerdote y Su consagración.' },
  { num: 21, book: 'Shemot', name: 'Ki Tisá', hebrew: 'כִּי תִשָּׂא', torahRef: 'Shemot 30:11–34:35', haftaraRef: '1 Melajim 18:1–39', theme: 'Becerro de oro, 13 atributos de misericordia', britRelation: '2 Corintios 3:7–18 contrasta el resplandor del rostro de Moshé con el ministerio del Espíritu.' },
  { num: 22, book: 'Shemot', name: 'Vayakhel', hebrew: 'וַיַּקְהֵל', torahRef: 'Shemot 35:1–38:20', haftaraRef: '1 Melajim 7:40–50', theme: 'Construcción práctica del Mishkán', britRelation: 'La ofrenda voluntaria y el Shabat muestran el equilibrio entre trabajo creativo y descanso.', combinedInNonLeap: 'Pekudé' },
  { num: 23, book: 'Shemot', name: 'Pekudé', hebrew: 'פְקוּדֵי', torahRef: 'Shemot 38:21–40:38', haftaraRef: '1 Melajim 7:51–8:21', theme: 'Rendición de cuentas y Shejiná en el Mishkán', britRelation: 'Apocalipsis 21:3 («el tabernáculo de Elohím está con los hombres») retoma el cierre de Shemot.', combinedInNonLeap: 'Vayakhel' },

  // VAYIKRÁ (24-33)
  { num: 24, book: 'Vayikrá', name: 'Vayikrá', hebrew: 'וַיִּקְרָא', torahRef: 'Vayikrá 1:1–5:26', haftaraRef: 'Yeshayahu 43:21–44:23', theme: 'Los cinco tipos de ofrendas (korbanot)', britRelation: 'Hebreos 10 contrasta el sistema repetitivo de ofrendas con la entrega única del Mesías.' },
  { num: 25, book: 'Vayikrá', name: 'Tzav', hebrew: 'צַו', torahRef: 'Vayikrá 6:1–8:36', haftaraRef: 'Yirmeyahu 7:21–8:3; 9:22–23', theme: 'Deberes sacerdotales y consagración', britRelation: 'La Haftará enfatiza que la obediencia pesa más que el rito mecánico del sacrificio.' },
  { num: 26, book: 'Vayikrá', name: 'Sheminí', hebrew: 'שְׁמִינִי', torahRef: 'Vayikrá 9:1–11:47', haftaraRef: '2 Shemuel 6:1–7:17', theme: 'Nadav y Avihú, animales puros e impuros', britRelation: 'Hechos 10:14 y Marcos 7:19 son textos centrales en el debate histórico sobre la Cashrut.' },
  { num: 27, book: 'Vayikrá', name: 'Tazría', hebrew: 'תַזְרִיעַ', torahRef: 'Vayikrá 12:1–13:59', haftaraRef: '2 Melajim 4:42–5:19', theme: 'Pureza tras parto y diagnóstico de tzaraat', britRelation: 'Lucas 2:22–24 registra cómo Miryam y Yosef cumplieron exactamente Vayikrá 12.', combinedInNonLeap: 'Metzorá' },
  { num: 28, book: 'Vayikrá', name: 'Metzorá', hebrew: 'מְּצֹרָע', torahRef: 'Vayikrá 14:1–15:33', haftaraRef: '2 Melajim 7:3–20', theme: 'Purificación de tzaraat y flujos corporales', britRelation: 'Mattityahu 8:4 muestra a Yeshúa enviando al leproso sanado a cumplir Vayikrá 14 ante el sacerdote.', combinedInNonLeap: 'Tazría' },
  { num: 29, book: 'Vayikrá', name: 'Aharé Mot', hebrew: 'אַחֲרֵי מוֹת', torahRef: 'Vayikrá 16:1–18:30', haftaraRef: 'Yehezkel 22:1–19', theme: 'Ritual de Yom Kipur y pureza sexual', britRelation: 'Hebreos 9:1–14 reinterpreta la entrada anual al Kódesh HaKodashim en clave mesiánica.', combinedInNonLeap: 'Kedoshim' },
  { num: 30, book: 'Vayikrá', name: 'Kedoshim', hebrew: 'קְדֹשִׁים', torahRef: 'Vayikrá 19:1–20:27', haftaraRef: 'Amós 9:7–15', theme: 'Santidad ética y amor al prójimo (19:18)', britRelation: 'Yeshúa (Marcos 12:31), Shaúl (Gál 5:14) y Yaakov (2:8) llaman a 19:18 el resumen de la Torá.', combinedInNonLeap: 'Aharé Mot' },
  { num: 31, book: 'Vayikrá', name: 'Emor', hebrew: 'אֱמֹר', torahRef: 'Vayikrá 21:1–24:23', haftaraRef: 'Yehezkel 44:15–31', theme: 'Reglas sacerdotales y calendario de Moadim', britRelation: 'Colosenses 2:16 y todo el evangelio de Yohanán estructuran su narrativa sobre las 7 fiestas.' },
  { num: 32, book: 'Vayikrá', name: 'Behar', hebrew: 'בְּהַר', torahRef: 'Vayikrá 25:1–26:2', haftaraRef: 'Yirmeyahu 32:6–27', theme: 'Año sabático (Shemitá) y Jubileo (Yovel)', britRelation: 'Lucas 4:18–19 conecta el inicio del ministerio de Yeshúa con el «año agradable» de liberación.', combinedInNonLeap: 'Behukotai' },
  { num: 33, book: 'Vayikrá', name: 'Behukotai', hebrew: 'בְּחֻקֹּתַי', torahRef: 'Vayikrá 26:3–27:34', haftaraRef: 'Yirmeyahu 16:19–17:14', theme: 'Bendiciones, advertencias y fidelidad al pacto', britRelation: 'Vayikrá 26:44–45 fundamenta la convicción de Romanos 11:29 de que el pacto no es desechado.', combinedInNonLeap: 'Behar' },

  // BAMIDBAR (34-43)
  { num: 34, book: 'Bamidbar', name: 'Bamidbar', hebrew: 'בְּמִדְבַּר', torahRef: 'Bamidbar 1:1–4:20', haftaraRef: 'Hoshea 2:1–22', theme: 'Censo tribal y campamento en el desierto', britRelation: 'Hoshea 2 anuncia que incluso donde se dijo «no sois mi pueblo», serán llamados hijos (Rom 9:25).' },
  { num: 35, book: 'Bamidbar', name: 'Nasó', hebrew: 'נָשֹׂא', torahRef: 'Bamidbar 4:21–7:89', haftaraRef: 'Shoftim 13:2–25', theme: 'Voto de nazir y Bendición Sacerdotal', britRelation: 'Hechos 21:23–24 registra el cumplimiento del voto de nazir de cuatro hombres junto con Shaúl.' },
  { num: 36, book: 'Bamidbar', name: 'Behaalotejá', hebrew: 'בְּהַעֲלֹתְךָ', torahRef: 'Bamidbar 8:1–12:16', haftaraRef: 'Zejaryá 2:14–4:7', theme: 'Menorá, Pésah Shení, 70 ancianos', britRelation: 'Pésah Shení (cap. 9) enseña que HaShem provee segunda oportunidad a quien quiere acercarse.' },
  { num: 37, book: 'Bamidbar', name: 'Shelah Lejá', hebrew: 'שְׁלַח-לְךָ', torahRef: 'Bamidbar 13:1–15:41', haftaraRef: 'Yehoshúa 2:1–24', theme: 'Los 12 espías, falta de fe, Tzitzit', britRelation: 'Hebreos 3:16–19 usa la incredulidad de Kadésh Barnea como advertencia para no quedarse fuera.' },
  { num: 38, book: 'Bamidbar', name: 'Kórah', hebrew: 'קֹרַח', torahRef: 'Bamidbar 16:1–18:32', haftaraRef: '1 Shemuel 11:14–12:22', theme: 'Rebelión contra Moshé y vara de Aharón', britRelation: 'Judas v. 11 y 2 Timoteo 2:19 citan la «contradicción de Kórah» y la firmeza del sello de Dios.' },
  { num: 39, book: 'Bamidbar', name: 'Hukat', hebrew: 'חֻקַּת', torahRef: 'Bamidbar 19:1–22:1', haftaraRef: 'Shoftim 11:1–33', theme: 'Vaca roja y serpiente de bronce', britRelation: 'Yohanán 3:14 y Hebreos 9:13 comparan la elevación de la serpiente y las cenizas de purificación.' },
  { num: 40, book: 'Bamidbar', name: 'Balak', hebrew: 'בָּלָק', torahRef: 'Bamidbar 22:2–25:9', haftaraRef: 'Mijá 5:6–6:8', theme: 'Oráculos de Bilam y «estrella de Yaakov»', britRelation: 'Apocalipsis 2:14 advierte contra la «doctrina de Bilam» y 22:16 retoma la imagen de la estrella.' },
  { num: 41, book: 'Bamidbar', name: 'Pinhás', hebrew: 'פִּינְחָס', torahRef: 'Bamidbar 25:10–30:1', haftaraRef: '1 Melajim 18:46–19:21', theme: 'Censo, hijas de Tzelofhad y ofrendas festivas', britRelation: 'El celo por la santidad y el calendario de ofrendas sostienen el ritmo litúrgico del siglo I.' },
  { num: 42, book: 'Bamidbar', name: 'Matot', hebrew: 'מַטּוֹת', torahRef: 'Bamidbar 30:2–32:42', haftaraRef: 'Yirmeyahu 1:1–2:3', theme: 'Votos, juramentos y tribus al este del Jordán', britRelation: 'Mattityahu 5:33–37 profundiza la exigencia bíblica de cumplir íntegra la palabra hablada.', combinedInNonLeap: 'Masé' },
  { num: 43, book: 'Bamidbar', name: 'Masé', hebrew: 'מַסְעֵי', torahRef: 'Bamidbar 33:1–36:13', haftaraRef: 'Yirmeyahu 2:4–28; 3:4', theme: '42 estaciones del desierto y ciudades de refugio', britRelation: 'Hebreos 6:18 («asirnos de la esperanza puesta delante») retoma la imagen del que huye al refugio.', combinedInNonLeap: 'Matot' },

  // DEVARIM (44-54)
  { num: 44, book: 'Devarim', name: 'Devarim', hebrew: 'דְּבָרִים', torahRef: 'Devarim 1:1–3:22', haftaraRef: 'Yeshayahu 1:1–27', theme: 'Repaso de Moshé desde el Sinaí al Jordán', britRelation: 'Recuerda los 40 años como aprendizaje fiel; se lee el Shabat previo a Tishá BeAv.' },
  { num: 45, book: 'Devarim', name: 'Vaethanán', hebrew: 'וָאֶתְחַנַּן', torahRef: 'Devarim 3:23–7:11', haftaraRef: 'Yeshayahu 40:1–26', theme: 'Diez Mandamientos y Shemá Israel (6:4–9)', britRelation: 'Marcos 12:29–30 cita Devarim 6:4–5 como el primero y más importante de todos los mandamientos.' },
  { num: 46, book: 'Devarim', name: 'Ekev', hebrew: 'עֵקֶב', torahRef: 'Devarim 7:12–11:25', haftaraRef: 'Yeshayahu 49:14–51:3', theme: '«No solo de pan vive el hombre» y Birkat HaMazón', britRelation: 'Yeshúa cita Devarim 8:3 en Mattityahu 4:4 y Lucas 4:4 ante la tentación en el desierto.' },
  { num: 47, book: 'Devarim', name: 'Reé', hebrew: 'רְאֵה', torahRef: 'Devarim 11:26–16:17', haftaraRef: 'Yeshayahu 54:11–55:5', theme: 'Lugar escogido, prueba del falso profeta, 3 fiestas', britRelation: 'Devarim 13 fija el criterio permanente de fidelidad a la Torá para discernir toda profecía.' },
  { num: 48, book: 'Devarim', name: 'Shoftim', hebrew: 'שׁוֹפְטִים', torahRef: 'Devarim 16:18–21:9', haftaraRef: 'Yeshayahu 51:12–52:12', theme: 'Justicia, reyes y el «Profeta como Moshé» (18:15)', britRelation: 'Hechos 3:22–23 y 7:37 aplican directamente la promesa del Profeta como Moshé a Yeshúa.' },
  { num: 49, book: 'Devarim', name: 'Ki Tetzé', hebrew: 'כִּי תֵצֵא', torahRef: 'Devarim 21:10–25:19', haftaraRef: 'Yeshayahu 54:1–10', theme: '74 mandamientos civiles, laborales y familiares', britRelation: '1 Corintios 9:9 («No pondrás bozal al buey que trilla») y Mattityahu 5:31–32 dialogan con esta parashá.' },
  { num: 50, book: 'Devarim', name: 'Ki Tavó', hebrew: 'כִּי תָבוֹא', torahRef: 'Devarim 26:1–29:8', haftaraRef: 'Yeshayahu 60:1–22', theme: 'Primicias (Bikurim), bendiciones y maldiciones', britRelation: 'Gálatas 3:13 cita Devarim 21/27 y Devarim 26:5–10 fundamenta la gratitud litúrgica en Pésah.' },
  { num: 51, book: 'Devarim', name: 'Nitzavim', hebrew: 'נִצָּבִים', torahRef: 'Devarim 29:9–30:20', haftaraRef: 'Yeshayahu 61:10–63:9', theme: '«No está lejos ni en el cielo...» (30:11–14) y Teshuvá', britRelation: 'Romanos 10:6–8 cita directamente Devarim 30:12–14 para explicar la cercanía de la palabra.', combinedInNonLeap: 'Vayelej' },
  { num: 52, book: 'Devarim', name: 'Vayelej', hebrew: 'וַיֵּלֶךְ', torahRef: 'Devarim 31:1–30', haftaraRef: 'Hoshea 14:2–10; Mijá 7:18–20', theme: 'Traspaso a Yehoshúa, Hakhel y rollo de la Torá', britRelation: 'El mandamiento de reunir a todo Israel cada 7 años (Hakhel) garantiza lectura pública inclusiva.', combinedInNonLeap: 'Nitzavim' },
  { num: 53, book: 'Devarim', name: 'Haazinu', hebrew: 'הַאֲזִינוּ', torahRef: 'Devarim 32:1–52', haftaraRef: '2 Shemuel 22:1–51', theme: 'Cántico profético de Moshé sobre la Roca e Israel', britRelation: 'Romanos 10:19, 15:10 y Hebreos 10:30 citan pasajes del cántico respecto a las naciones y justicia.' },
  { num: 54, book: 'Devarim', name: 'Vezot HaBerajá', hebrew: 'וְזֹאת הַבְּרָכָה', torahRef: 'Devarim 33:1–34:12', haftaraRef: 'Yehoshúa 1:1–18', theme: 'Bendición final a las 12 tribus y Simhat Torá', britRelation: 'Se lee en Simhat Torá reiniciando en Bereshit 1:1, subrayando la continuidad del estudio.' },
];

export const AMIDA_BLOCKS = [
  {
    block: 'Bloque 1 · Alabanza (Bendiciones 1–3)',
    hebrew: 'שֶׁבַח',
    count: '3 bendiciones iniciales',
    items: ['1. Avot (Dios de Avraham, Yitzhak y Yaakov)', '2. Guevurot (Poder soberano y resurrección de los muertos)', '3. Kedushá (Santidad del Nombre divino)'],
    note: 'Antes de pedir nada personal, el orante reconoce quién es el Creador.',
  },
  {
    block: 'Bloque 2 · Peticiones (Bendiciones 4–16)',
    hebrew: 'בַּקָּשָׁה',
    count: '13 peticiones diarias (omitidas en Shabat)',
    items: [
      'Sabiduría (Biná), Retorno (Teshuvá) y Perdón (Selihá)',
      'Redención (Geulá), Sanidad (Refuá) y Sustento del año',
      'Reunión de los dispersos, Justicia, Rectitud y Reconstrucción de Yerushaláyim',
      'Retoño de David (Tzemah David) y Escucha de la oración',
    ],
    note: 'En Shabat y fiestas se omiten las peticiones ordinarias y se inserta una sola bendición sobre la santidad del día.',
  },
  {
    block: 'Bloque 3 · Gratitud (Bendiciones 17–19)',
    hebrew: 'הוֹדָאָה',
    count: '3 bendiciones finales',
    items: ['17. Avodá (Aceptación del servicio y oración)', '18. Hodaá (Gratitud por los milagros diarios)', '19. Shalom (Oración por la paz plena sobre Israel y el mundo)'],
    note: 'Cierra en sintonía con la Bendición Sacerdotal de Bamidbar 6:26.',
  },
];

export const NATIONS_POSITIONS = [
  {
    title: 'Postura 1 · Una sola Torá para todos',
    summary: 'Basada en Shemot 12:49 y Bamidbar 15:15–16 («una misma ley habrá para el natural y para el extranjero»), junto a Hechos 21:24. Quienes la siguen procuran incorporar la Torá en su caminar como creyentes.',
  },
  {
    title: 'Postura 2 · Obligaciones distintas (Hechos 15)',
    summary: 'Según Hechos 15:19–21, 28–29, los apóstoles señalaron cuatro abstenciones esenciales iniciales para gentiles (idolatría, inmoralidad sexual, ahogado y sangre), aprendiendo a Moshé cada Shabat en la sinagoga.',
  },
  {
    title: 'Postura 3 · Libertad de conciencia (Romanos 14)',
    summary: 'Apoyada en Romanos 14:1–6 y Colosenses 2:16: exhorta a no juzgarse mutuamente en días o alimentos secundarios entre creyentes judíos y no judíos, priorizando el shalom.',
  },
  {
    title: 'Postura 4 · Voz judía clásica (7 mandamientos de Noaj)',
    summary: 'Postura rabínica clásica (Sanhedrín 56a–b): las naciones tienen deberes morales universales (sin idolatría, blasfemia, homicidio, inmoralidad, robo, crueldad animal y con tribunales justos).',
  },
];

export const BEGINNER_GLOSSARY = [
  { term: 'Tanaj · תַּנַ״ךְ', def: 'Acrónimo de Torá (Instrucción), Nevi’im (Profetas) y Ketuvim (Escritos): los 24 libros del canon hebreo.' },
  { term: 'Brit Hadashá · בְּרִית חֲדָשָׁה', def: '«Nuevo Pacto» anunciado en Yirmeyahu 31:31; escritos apostólicos del siglo I en su contexto judío.' },
  { term: 'PaRDeS · פַּרְדֵּס', def: 'Método de estudio en cuatro niveles: Peshat (literal), Remez (alusión), Derash (indagación) y Sod (misterio).' },
  { term: 'Shóresh · שֹׁרֶשׁ', def: 'Raíz de tres consonantes hebreas que agrupa familias enteras de palabras con sentido conectado.' },
  { term: 'Mishkán · מִשְׁכָּן', def: 'Tabernáculo portátil en el desierto («morada»); diseño base sobre el que luego se edificó el Templo.' },
  { term: 'Korbán · קָרְבָּן', def: 'Ofrenda en el Santuario, derivada de la raíz ק-ר-ב («acercarse»), no de «perder algo».' },
  { term: 'Taryag Mitzvot · תַּרְיַ״ג מִצְוֹת', def: 'Valor numérico 613 (ת=400, ר=200, י=10, ג=3) tradicionalmente atribuido a los mandamientos de la Torá.' },
  { term: 'Mishná y Talmud', def: 'Obras rabínicas pos-bíblicas (c. 200 e.c. y c. 500 e.c.) usadas en MORENU como testigo histórico-cultural, no ley suprema.' },
  { term: 'Parashat HaShavúa', def: 'Porción semanal de la Torá dentro del ciclo anual de 54 lecturas acompañado de una lectura profética (Haftará).' },
  { term: 'Pikuah Nefesh', def: 'Principio bíblico («vivirá por ellos», Vayikrá 18:5) según el cual preservar una vida humana prevalece sobre el Shabat.' },
];
