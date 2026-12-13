export interface HistoricalEra {
  id: string;
  eraLabel: string;
  range: string;
  stages: {
    step: string;
    title: string;
    hebrew?: string;
    ref: string;
    summary: string;
  }[];
}

export interface BiblicalCovenant {
  number: number;
  name: string;
  hebrew: string;
  mediator: string;
  sign: string;
  scope: string;
  ref: string;
  corePromise: string;
}

export interface SecondTempleGroup {
  name: string;
  hebrew: string;
  identity: string;
  scriptures: string;
  keyFocus: string;
  relationToYeshua: string;
}

export interface MoedFeast {
  id: string;
  name: string;
  hebrew: string;
  calendarDate: string;
  season: 'Primavera' | 'Otoño' | 'Pos-exílica';
  torahRef: string;
  historicalMeaning: string;
  theologicalReadings: string;
  pilgrimage: boolean;
}

export interface MessianicProphecy {
  theme: string;
  tanajRef: string;
  tanajText: string;
  jewishReading: string;
  britHadashaReading: string;
}

export const HISTORICAL_ERAS: HistoricalEra[] = [
  {
    id: 'origenes',
    eraLabel: '1 · Orígenes y Patriarcas',
    range: 'Etapas 1–5',
    stages: [
      { step: '01–03', title: 'Creación, Noah y Babel', hebrew: 'בְּרֵאשִׁית', ref: 'Bereshit 1–11', summary: 'Propósito cósmico del ser humano, pacto universal del arco iris y dispersión de las naciones.' },
      { step: '04', title: 'Los Patriarcas: Avraham, Yitzhak y Yaakov', hebrew: 'אָבוֹת', ref: 'Bereshit 12–36', summary: 'Llamado a ser bendición para todas las familias de la tierra, promesa de descendencia y la Tierra.' },
      { step: '05', title: 'Las 12 Tribus y el descenso a Egipto', hebrew: 'יְהוּדָה וְיוֹסֵף', ref: 'Bereshit 37–50', summary: 'Yosef preserva a la familia en Egipto; profecía del cetro en Yehudá (Bereshit 49:10).' },
    ],
  },
  {
    id: 'exodo-reino',
    eraLabel: '2 · Éxodo, Sinaí y Monarquía',
    range: 'Etapas 6–12',
    stages: [
      { step: '06–07', title: 'Éxodo, Sinaí y el Desierto', hebrew: 'יְצִיאַת מִצְרַיִם', ref: 'Shemot – Devarim', summary: 'Liberación mediante Pésah, entrega de la Torá en el Sinaí, construcción del Mishkán y transición hacia Kenaán.' },
      { step: '08–09', title: 'Conquista y Jueces', hebrew: 'שׁוֹפְטִים', ref: 'Yehoshúa – Rut', summary: 'Asentamiento tribal, ciclos de apostasía y liberación, y genealogía de Rut hacia la casa de David.' },
      { step: '10–12', title: 'Monarquía Unida, División y Profetas', hebrew: 'מַלְכוּת דָּוִד', ref: 'Shemuel – Melajim', summary: 'Shaúl, David (Yerushaláyim capital y pacto eterno) y Shlomó (Primer Templo ~960 a.e.c.), seguidos de la división en 2 reinos (~930 a.e.c.).' },
    ],
  },
  {
    id: 'exilio-segundo-templo',
    eraLabel: '3 · Exilios y Segundo Templo',
    range: 'Etapas 13–19',
    stages: [
      { step: '13–14', title: 'Caída de Israel (722 a.e.c.) y Yehudá (586 a.e.c.)', hebrew: 'חֻרְבָּן וְגָלוּת', ref: 'Melajim II 17 · 25', summary: 'Asiria deporta el reino norteño y Babilonia destruye el Primer Templo; nacen sinagogas de exilio.' },
      { step: '15–16', title: 'Retorno Persa y Reconstrucción', hebrew: 'שִׁיבַת צִיּוֹן', ref: 'Ezra · Nehemyá · Ester', summary: 'Edicto de Kóresh (538 a.e.c.), Segundo Templo terminado en 516 a.e.c. y preservación del pueblo en Purim.' },
      { step: '17–19', title: 'Helenismo, Macabeos y Asmoneos', hebrew: 'חֲנֻכָּה וְחַשְׁמוֹנָאִים', ref: 'Daniel 8; 11 · Fuentes históricas', summary: 'Antíoco IV profana el Templo (167 a.e.c.); revuelta macabea y rededicación (Hanuká, 164 a.e.c.); independencia asmonea.' },
    ],
  },
  {
    id: 'roma-siglo-i',
    eraLabel: '4 · Roma, Yeshúa y 70 e.c.',
    range: 'Etapas 20–22',
    stages: [
      { step: '20', title: 'Dominio de Roma y Herodes el Grande', hebrew: 'הוֹרְדוֹס', ref: 'Investigación histórica (63–4 a.e.c.)', summary: 'Pompeyo toma Judea (63 a.e.c.). Herodes amplía monumentalmente el Segundo Templo desde c. 20 a.e.c.' },
      { step: '21', title: 'Ministerio de Yeshúa y naciente Brit Hadashá', hebrew: 'יֵשׁוּעַ הַמָּשִׁיחַ', ref: 'Evangelios y Hechos', summary: 'Enseñanza judía en Galilea y Yerushaláyim; debate dentro de las corrientes del judaísmo del siglo I.' },
      { step: '22', title: 'Destrucción del Segundo Templo (70 e.c.)', hebrew: 'ט׳ בְּאָב', ref: 'Yohanán 2 · Flavio Josefo', summary: 'Tito incendia el Templo; el judaísmo se reconfigura en Yavné alrededor de la Torá, la oración y la sinagoga.' },
    ],
  },
];

export const BIBLICAL_COVENANTS: BiblicalCovenant[] = [
  {
    number: 1,
    name: 'Pacto con Noah',
    hebrew: 'בְּרִית נֹחַ',
    mediator: 'Noah y toda la creación',
    sign: 'Arco iris en las nubes',
    scope: 'Universal (toda carne)',
    ref: 'Bereshit 9:8–17',
    corePromise: 'Estabilidad cósmica y preservación de la vida humana; prohibición de destruir el mundo por diluvio.',
  },
  {
    number: 2,
    name: 'Pacto con Avraham',
    hebrew: 'בְּרִית אַבְרָהָם',
    mediator: 'Avraham y su descendencia',
    sign: 'Circuncisión (Brit Milá)',
    scope: 'Israel para bendición de todas las naciones',
    ref: 'Bereshit 12:1–3; 15; 17',
    corePromise: 'Tierra prometida, descendencia numerosa y bendición universal mediante su linaje.',
  },
  {
    number: 3,
    name: 'Pacto del Sinaí',
    hebrew: 'בְּרִית סִינַי',
    mediator: 'Moshé e Israel',
    sign: 'El Shabat y las tablas del pacto',
    scope: 'Pueblo nacional («reino de sacerdotes»)',
    ref: 'Shemot 19–24; 31:16–17',
    corePromise: 'Israel recibe la Torá como constitución de santidad, justicia y adoración ante las naciones.',
  },
  {
    number: 4,
    name: 'Pacto con David',
    hebrew: 'בְּרִית דָּוִד',
    mediator: 'David y su linaje real',
    sign: 'Trono eterno y casa en Tzion',
    scope: 'Dinastía mesiánica',
    ref: 'Shemuel II 7:12–16; Tehilim 89',
    corePromise: 'Reinado firme de un descendiente de David que establece justicia y paz duraderas.',
  },
  {
    number: 5,
    name: 'Nuevo Pacto (Brit Hadashá)',
    hebrew: 'בְּרִית חֲדָשָׁה',
    mediator: 'Prometido a Israel y Yehudá',
    sign: 'Torá escrita en el corazón',
    scope: 'Renovación interior y perdón pleno',
    ref: 'Yirmeyahu 31:31–34; Yehezkel 36:26–27',
    corePromise: 'No reemplaza la instrucción divina, sino que escribe la Torá en el interior humano mediante un corazón nuevo.',
  },
];

export const FIRST_CENTURY_GROUPS: SecondTempleGroup[] = [
  {
    name: 'Perushim · Fariseos',
    hebrew: 'פְּרוּשִׁים',
    identity: 'Maestros populares cercanos a las sinagogas; casas de Hilel y Shamai.',
    scriptures: 'Tanaj completo + Tradición oral de los ancianos',
    keyFocus: 'Resurrección de los muertos, ángeles, pureza cotidiana y aplicación de la Torá a la vida diaria.',
    relationToYeshua: 'Muy cercanos en teología (resurrección, reino venidero), con intensos debates sobre autoridad y tradiciones.',
  },
  {
    name: 'Tzedukim · Saduceos',
    hebrew: 'צְדוּקִים',
    identity: 'Aristocracia sacerdotal ligada al control del Templo y alianza con Roma.',
    scriptures: 'Únicamente la Torá escrita',
    keyFocus: 'Ritual del Templo; negaban la resurrección y la tradición oral.',
    relationToYeshua: 'Desaparecieron tras la destrucción del Templo en el año 70 e.c.',
  },
  {
    name: 'Esenios · Comunidad de Qumrán',
    hebrew: 'אִסִּיִּים',
    identity: 'Comunidad apartada en el desierto de Judea que copió ~900 manuscritos.',
    scriptures: 'Tanaj + escritos propios; calendario solar de 364 días',
    keyFocus: 'Pureza estricta, baños diarios (mikvaot) y espera de dos figuras ungidas (sacerdotal y real).',
    relationToYeshua: 'Muestran la diversidad real del judaísmo del siglo I y el uso de vocabulario como «hijos de luz».',
  },
  {
    name: 'Kanaim (Zelotes) y Shomronim',
    hebrew: 'קַנָּאִים · שׁוֹמְרוֹנִים',
    identity: 'Zelotes: resistencia armada contra Roma. Samaritanos: culto propio en el monte Guerizim.',
    scriptures: 'Zelotes: Tanaj · Samaritanos: solo su versión del Pentateuco',
    keyFocus: 'Independencia política inmediata (Zelotes) vs. identidad norteña alterna (Samaritanos).',
    relationToYeshua: 'Yeshúa dialogó con samaritanos (Yohanán 4) y rechazó la insurrección militar violenta.',
  },
];

export const MOADIM_FEASTS: MoedFeast[] = [
  {
    id: 'pesah',
    name: 'Pésah y Matzot',
    hebrew: 'פֶּסַח וּמַצּוֹת',
    calendarDate: '14–21 de Nisán',
    season: 'Primavera',
    torahRef: 'Shemot 12 · Vayikrá 23:5–8',
    historicalMeaning: 'Salida apresurada de Egipto; cordero protector y pan sin levadura.',
    theologicalReadings: 'En la Brit Hadashá (1 Corintios 5:7), lectura de Yeshúa como cordero de Pésah; en la tradición judía, redención nacional perpetua.',
    pilgrimage: true,
  },
  {
    id: 'bikurim',
    name: 'Omer / Primeros Frutos',
    hebrew: 'רֵאשִׁית קְצִיר',
    calendarDate: 'Día después del Shabat de Pésah',
    season: 'Primavera',
    torahRef: 'Vayikrá 23:9–14',
    historicalMeaning: 'Ofrenda mecida de la primera gavilla de cebada y comienzo de la cuenta de 49 días.',
    theologicalReadings: 'Asociada en 1 Corintios 15:20 con la resurrección como primicia de una cosecha mayor.',
    pilgrimage: false,
  },
  {
    id: 'shavuot',
    name: 'Shavuot (Semanas)',
    hebrew: 'שָׁבוּעוֹת',
    calendarDate: 'Día 50 (6 de Siván)',
    season: 'Primavera',
    torahRef: 'Shemot 23:16 · Vayikrá 23:15–21',
    historicalMeaning: 'Cosecha de trigo y memoria tradicional de la entrega de la Torá en el Sinaí.',
    theologicalReadings: 'En Hechos 2, derramamiento del Espíritu (Rúah HaKódesh) en Yerushaláyim ante peregrinos de las naciones.',
    pilgrimage: true,
  },
  {
    id: 'yom-terua',
    name: 'Yom Teruá (Trompetas)',
    hebrew: 'יוֹם תְּרוּעָה',
    calendarDate: '1 de Tishréi',
    season: 'Otoño',
    torahRef: 'Vayikrá 23:23–25 · Bamidbar 29:1',
    historicalMeaning: 'Día de aclamación con shofar que abre los diez días de arrepentimiento; llamado también Rosh HaShaná.',
    theologicalReadings: 'Lectura escatológica de despertar, convocación real y sonido del último shofar.',
    pilgrimage: false,
  },
  {
    id: 'yom-kipur',
    name: 'Yom Kipur (Expiación)',
    hebrew: 'יוֹם הַכִּפֻּרִים',
    calendarDate: '10 de Tishréi',
    season: 'Otoño',
    torahRef: 'Vayikrá 16 · 23:26–32',
    historicalMeaning: 'Ayuno solemne anual; único día en que el Kohén Gadol entraba al Lugar Santísimo con los dos machos cabríos.',
    theologicalReadings: 'En Ivrim (Hebreos) 9, lectura del ministerio celestial del Mesías; en el judaísmo post-Templo, teshuvá y oración sincera.',
    pilgrimage: false,
  },
  {
    id: 'sucot',
    name: 'Sucot (Tabernáculos)',
    hebrew: 'סֻכּוֹת',
    calendarDate: '15–22 de Tishréi',
    season: 'Otoño',
    torahRef: 'Vayikrá 23:33–43 · Zejaryá 14:16',
    historicalMeaning: 'Habitar siete días en cabañas recordando las nubes de gloria y celebrar la cosecha final con alegría.',
    theologicalReadings: 'Proyección profética universal de las naciones subiendo a Yerushaláyim en la era mesiánica.',
    pilgrimage: true,
  },
  {
    id: 'hanuka-purim',
    name: 'Purim y Hanuká',
    hebrew: 'פּוּרִים · חֲנֻכָּה',
    calendarDate: '14 Adar · 25 Kislev',
    season: 'Pos-exílica',
    torahRef: 'Meguilat Ester · Yohanán 10:22',
    historicalMeaning: 'Celebraciones históricas pos-mosaicas: liberación del decreto de Hamán (Persia) y rededicación del Templo macabeo (164 a.e.c.).',
    theologicalReadings: 'Demuestran el marco litúrgico que Yeshúa mismo transitaba (Yohanán 10:22 menciona Su asistencia en Hanuká).',
    pilgrimage: false,
  },
];

export const MESSIANIC_PROPHECIES: MessianicProphecy[] = [
  {
    theme: 'Cetro en la tribu de Yehudá',
    tanajRef: 'Bereshit 49:10',
    tanajText: '«No será quitado el cetro de Yehudá hasta que venga Shiló...»',
    jewishReading: 'Targum Onkelos y Talmud Sanedrín 98b identifican «Shiló» como título del Rey Mesías.',
    britHadashaReading: 'Aplicado al linaje davídico de Yeshúa (Hitgalut / Apocalipsis 5:5: León de Yehudá).',
  },
  {
    theme: 'Profeta semejante a Moshé',
    tanajRef: 'Devarim 18:15–18',
    tanajText: '«Profeta de en medio de ti, de tus hermanos, como yo, te levantará HaShem...»',
    jewishReading: 'Lecturas que lo ven como la sucesión profética general de Israel o como un profeta escatológico especial.',
    britHadashaReading: 'Citado directamente en Hechos 3:22 y Yohanán 6:14 respecto a Yeshúa.',
  },
  {
    theme: 'Siervo sufriente',
    tanajRef: 'Yeshayahu 52:13–53:12',
    tanajText: '«Llevó nuestras enfermedades... herido por nuestras transgresiones»',
    jewishReading: 'Rashí y comentaristas medievales lo aplican al pueblo sufriente de Israel; Targum Yonatán ve al Mesías glorificado.',
    britHadashaReading: 'Lectura fundacional en Hechos 8:32–35 y 1 Kefa 2:24 para el Mesías sufriente.',
  },
  {
    theme: 'Gobernante de Bet Léhem',
    tanajRef: 'Mijá 5:1 (5:2)',
    tanajText: '«De ti me saldrá el que será Señor en Israel; sus orígenes son desde tiempos antiguos»',
    jewishReading: 'Targum Yonatán confirma explícitamente que «de Bet Léhem saldrá ante Mí el Mesías».',
    britHadashaReading: 'Citado por los escribas en Mattityahu 2:5–6 sobre el nacimiento en Bet Léhem.',
  },
  {
    theme: 'Rey humilde sobre asno',
    tanajRef: 'Zejaryá 9:9',
    tanajText: '«He aquí tu rey vendrá a ti, justo y salvador, humilde y cabalgando sobre un asno»',
    jewishReading: 'Talmud Sanedrín 98a contrasta este versículo con Daniel 7:13 (mérito vs. tiempo fijado).',
    britHadashaReading: 'Entrada en Yerushaláyim narrada en Mattityahu 21:4–9 y Yohanán 12:14–15.',
  },
];
