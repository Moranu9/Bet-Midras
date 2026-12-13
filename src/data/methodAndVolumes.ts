export interface EpistemologicalSource {
  id: 'texto-biblico' | 'investigacion-historica' | 'tradicion-rabinica' | 'interpretacion-teologica';
  label: string;
  hebrew: string;
  role: string;
  authorityLevel: string;
  description: string;
  exampleCitation: string;
  exampleText: string;
  accentColor: string;
}

export interface HebrewNamingPair {
  hebrew: string;
  translit: string;
  spanishRef: string;
  category: 'Personas' | 'Libros y Pactos' | 'Lugares y Fiestas';
  explanation: string;
}

export interface VolumeSummary {
  number: number;
  title: string;
  hebrewTitle: string;
  pages: number;
  summary: string;
  highlights: string[];
  targetSectionId: string;
}

export interface PardesLevel {
  letter: string;
  hebrew: string;
  name: string;
  meaning: string;
  description: string;
  example: string;
}

export interface TextualWitness {
  name: string;
  hebrew?: string;
  date: string;
  origin: string;
  significance: string;
}

export const EPISTEMOLOGICAL_SOURCES: EpistemologicalSource[] = [
  {
    id: 'texto-biblico',
    label: 'Texto bíblico',
    hebrew: 'כָּתוּב',
    role: 'Autoridad suprema y norma directa',
    authorityLevel: 'Nivel 1 · Fuente primaria (Devarim 4:2; 29:28)',
    description:
      'Versículos directos de la Torá, el Tanaj y la Brit Hadashá con su cita exacta. Ninguna fuente posterior anula ni añade mandamientos sobre el texto revelado.',
    exampleCitation: 'Devarim (Deuteronomio) 6:4',
    exampleText: '«Oye, Israel: HaShem nuestro Elohím, HaShem uno es» (שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד).',
    accentColor: '#3D8BFF',
  },
  {
    id: 'investigacion-historica',
    label: 'Investigación histórica',
    hebrew: 'הִיסְטוֹרְיָה וְאַרְכֵאוֹלוֹגְיָה',
    role: 'Contexto material, lingüístico y arqueológico',
    authorityLevel: 'Nivel 2 · Evidencia verificable',
    description:
      'Hallazgos como los Rollos del Mar Muerto en Qumrán, inscripciones de piedra del Templo, amuletos de plata de Ketef Hinom o registros romanos que iluminan la época.',
    exampleCitation: 'Ketef Hinom · Siglo VII a.e.c.',
    exampleText: 'Láminas de plata con la bendición sacerdotal de Bamidbar 6:24–26, el texto bíblico conservado más antiguo hallado en excavación.',
    accentColor: '#8DB8FF',
  },
  {
    id: 'tradicion-rabinica',
    label: 'Tradición rabínica',
    hebrew: 'מָסוֹרֶת חֲזַ״ל',
    role: 'Referencia cultural e histórica, no ley vinculante',
    authorityLevel: 'Nivel 3 · Testimonio histórico de debate judío',
    description:
      'Citas de la Mishná (c. 200 e.c.), Talmud, Midrash o Rambam presentadas para comprender cómo debatían y vivían los sabios, distinguiéndolas siempre de la ley bíblica.',
    exampleCitation: 'Mishná Shabat 7:2 · Referencia histórica',
    exampleText: 'Sistematiza 39 categorías de labor (avot melajá) inspiradas en la construcción del Mishkán para orientar el descanso sabático.',
    accentColor: '#FFFFFF',
  },
  {
    id: 'interpretacion-teologica',
    label: 'Interpretación teológica',
    hebrew: 'פַּרְשָׁנוּת תֵּאוֹלוֹגִית',
    role: 'Lecturas comparadas sin dogmatismo único',
    authorityLevel: 'Nivel 4 · Conclusiones abiertas al análisis',
    description:
      'Conexiones mesiánicas o aplicaciones prácticas donde se muestran abiertamente tanto la lectura judía clásica como la de la Brit Hadashá para que cada estudiante razone.',
    exampleCitation: 'Mattityahu 5:17 · Lekayem vs. Levatel',
    exampleText: 'Lectura de «cumplir» (dar plenitud e interpretación fiel) frente a lecturas que ven abolición parcial; ambas se exponen con transparencia.',
    accentColor: '#CFCFCF',
  },
];

export const HEBREW_NAMING_PAIRS: HebrewNamingPair[] = [
  {
    hebrew: 'יֵשׁוּעַ',
    translit: 'Yeshúa',
    spanishRef: 'Jesús',
    category: 'Personas',
    explanation: 'Forma abreviada hebrea/aramea de Yehoshúa («HaShem salva»), nombre cotidiano en Judea del siglo I.',
  },
  {
    hebrew: 'מֹשֶׁה',
    translit: 'Moshé',
    spanishRef: 'Moisés',
    category: 'Personas',
    explanation: 'Relacionado en Shemot 2:10 con el verbo «sacar de las aguas» (מָשָׁה).',
  },
  {
    hebrew: 'מַתִּתְיָהוּ · שָׁאוּל',
    translit: 'Mattityahu · Shaúl',
    spanishRef: 'Mateo · Pablo',
    category: 'Personas',
    explanation: 'Autores judíos de la Brit Hadashá; «Mattityahu» significa «regalo de HaShem».',
  },
  {
    hebrew: 'בְּרִית חֲדָשָׁה',
    translit: 'Brit Hadashá',
    spanishRef: 'Nuevo Pacto',
    category: 'Libros y Pactos',
    explanation: 'Expresión tomada directamente de Yirmeyahu (Jeremías) 31:31 para el pacto renovado.',
  },
  {
    hebrew: 'תַּנַ״ךְ',
    translit: 'Tanaj',
    spanishRef: 'Antiguo Testamento',
    category: 'Libros y Pactos',
    explanation: 'Acrónimo de sus tres divisiones hebreas: Torá (Instrucción), Nevi’im (Profetas) y Ketuvim (Escritos).',
  },
  {
    hebrew: 'יְרוּשָׁלַיִם · פֶּסַח',
    translit: 'Yerushaláyim · Pésah',
    spanishRef: 'Jerusalén · Pascua',
    category: 'Lugares y Fiestas',
    explanation: 'Topónimos y tiempos sagrados se mantienen en fonética original con referencia hispana para orientar al lector.',
  },
];

export const PARDES_LEVELS: PardesLevel[] = [
  {
    letter: 'P',
    hebrew: 'פְּשָׁט',
    name: 'Peshat · Sentido literal',
    meaning: 'Base gramatical e histórica',
    description:
      'El significado llano y directo del texto en su contexto original hebreo. Es la base obligatoria: ninguna lectura posterior puede contradecir el Peshat.',
    example: 'En Shemot 12, Pésah es literalmente la conmemoración histórica de la salida de Egipto con cordero, matzá y hierbas amargas.',
  },
  {
    letter: 'R',
    hebrew: 'רֶמֶז',
    name: 'Remez · Alusión o pista',
    meaning: 'Conexión sutil entre pasajes',
    description:
      'Señales lingüísticas, repeticiones de palabras clave o paralelismos temáticos que apuntan a verdades más amplias dentro de las Escrituras.',
    example: 'El término «cordero sin defecto» en Shemot 12 alude temáticamente al lenguaje de pureza retomado en los Profetas y en Yohanán 1:29.',
  },
  {
    letter: 'D',
    hebrew: 'דְּרָשׁ',
    name: 'Derash · Indagación práctica',
    meaning: 'Aplicación ética y comunitaria',
    description:
      'Búsqueda comparativa (como Kal vahómer «de menor a mayor» y Guezerá shavá «analogía verbal») para extraer principios aplicables a la vida.',
    example: 'Comparar las leyes de descanso del buey para deducir principios de misericordia hacia los trabajadores y los animales.',
  },
  {
    letter: 'S',
    hebrew: 'סוֹד',
    name: 'Sod · Misterio revelado',
    meaning: 'Dimensión profunda con cautela',
    description:
      'Aspectos proféticos o velados del plan de HaShem. MORENU trata este nivel con reserva y no recomienda textos místicos tardíos (Zohar/Kabalá) a principiantes.',
    example: 'El misterio anunciado por Shaúl en Efesios 3 sobre la incorporación de las naciones en las promesas de Israel.',
  },
];

export const TANAJ_DIVISIONS = [
  {
    id: 'tora',
    name: 'Torá · תּוֹרָה',
    spanish: 'Instrucción o Enseñanza (5 libros)',
    booksCount: 5,
    chapters: '187 capítulos · 54 parashot',
    books: ['Bereshit (Génesis)', 'Shemot (Éxodo)', 'Vayikrá (Levítico)', 'Bamidbar (Números)', 'Devarim (Deuteronomio)'],
    note: 'Fundamento absoluto del canon hebreo; no significa simplemente «código penal», sino «dirección o enseñanza paternal».',
  },
  {
    id: 'neviim',
    name: 'Nevi’im · נְבִיאִים',
    spanish: 'Profetas (8 rollos)',
    booksCount: 8,
    chapters: 'Anteriores (4) + Posteriores (4)',
    books: ['Yehoshúa', 'Shoftim', 'Shemuel (I–II)', 'Melajim (I–II)', 'Yeshayahu', 'Yirmeyahu', 'Yehezkel', 'Trei Asar (12 Profetas Menores)'],
    note: 'Los 12 profetas menores se agrupan en un solo rollo (Trei Asar) dentro de los 24 libros del Tanaj.',
  },
  {
    id: 'ketuvim',
    name: 'Ketuvim · כְּתוּבִים',
    spanish: 'Escritos (11 libros)',
    booksCount: 11,
    chapters: 'Poéticos + 5 Meguilot + Históricos',
    books: ['Tehilim (Salmos)', 'Mishlé (Proverbios)', 'Iyov (Job)', '5 Meguilot (Shir, Rut, Eijá, Kohélet, Ester)', 'Daniel', 'Ezra–Nehemyá', 'Divré HaYamim (Crónicas)'],
    note: 'Incluye las cinco Meguilot leídas públicamente en fiestas clave (Pésah, Shavuot, 9 de Av, Sucot y Purim).',
  },
];

export const TEXTUAL_WITNESSES: TextualWitness[] = [
  {
    name: 'Rollos del Mar Muerto (Qumrán)',
    hebrew: 'מְגִלּוֹת יָם הַמֶּלַח',
    date: 'Siglo III a.e.c. – I e.c.',
    origin: 'Cuevas de Qumrán, Judea',
    significance: 'Confirman la asombrosa estabilidad del texto hebreo mil años antes de los códices medievales.',
  },
  {
    name: 'Septuaginta (LXX)',
    hebrew: 'תַּרְגּוּם הַשִּׁבְעִים',
    date: 'Siglo III–II a.e.c.',
    origin: 'Alejandría, Egipto',
    significance: 'Primera traducción del Tanaj al griego koiné; muy citada por los autores judíos de la Brit Hadashá.',
  },
  {
    name: 'Targumim (Onkelos y Yonatán)',
    hebrew: 'תַּרְגּוּם',
    date: 'Siglos I–IV e.c.',
    origin: 'Judea y Babilonia',
    significance: 'Paráfrasis explicativas en arameo utilizadas en la sinagoga cuando el pueblo hablaba arameo cotidianamente.',
  },
  {
    name: 'Masoretas · Alepo y Leningrado',
    hebrew: 'בַּעֲלֵי הַמָּסוֹרָה',
    date: 'Siglos VII–XI e.c. (~930 / ~1008)',
    origin: 'Tiberíades, Tierra de Israel',
    significance: 'Fijaron las vocales (niqud) y notas marginales de control para preservar con precisión cada consonante del Tanaj.',
  },
];

export const ALL_VOLUMES: VolumeSummary[] = [
  {
    number: 1,
    title: 'Fundamentos del Estudio Hebreo',
    hebrewTitle: 'יְסוֹדוֹת לִמּוּד הָעִבְרִית',
    pages: 36,
    summary: 'Metodología de 4 fuentes, anatomía del Tanaj, transmisión manuscrita, cronología rabínica y método PaRDeS.',
    highlights: ['Torá como autoridad base', '4 etiquetas epistemológicas', 'PaRDeS y estudio en Hevrutá'],
    targetSectionId: 'metodo',
  },
  {
    number: 2,
    title: 'Alef-Bet, Shabat y Nombres de HaShem',
    hebrewTitle: 'אָלֶף-בֵּית, שַׁבָּת וּשְׁמוֹת הַשֵּׁם',
    pages: 31,
    summary: '22 letras (regla ח=h / כ=j), guematria, 25 raíces shóresh, 5 grupos de melajot del Shabat y nombres divinos.',
    highlights: ['22 consonantes y 5 letras finales (sofit)', '5 grupos de 39 melajot y Pikuah nefesh', '8 nombres compuestos y 7 que no se borran'],
    targetSectionId: 'alef-bet',
  },
  {
    number: 3,
    title: 'Historia Bíblica y Plan Mesiánico',
    hebrewTitle: 'הִיסְטוֹרְיָה מִקְרָאִית וְתָכְנִית מְשִׁיחִית',
    pages: 52,
    summary: 'Las 22 etapas históricas desde Bereshit hasta el siglo I y el hilo conductor de los cinco grandes pactos.',
    highlights: ['22 etapas cronológicas', '5 pactos bíblicos progresivos', 'Del exilio babilónico a Roma'],
    targetSectionId: 'historia',
  },
  {
    number: 4,
    title: 'Entre Malají y Yeshúa: El Segundo Templo',
    hebrewTitle: 'בֵּין מַלְאָכִי לְיֵשׁוּעַ: בַּיִת שֵׁנִי',
    pages: 22,
    summary: 'Los 400 años intertestamentarios: Helenismo, Macabeos, Fariseos, Saduceos, Esenios y expectación mesiánica.',
    highlights: ['Grupos judíos del siglo I', 'Sinagogas, Mikvé y Sanedrín', 'Tres lenguas y esperanzas mesiánicas'],
    targetSectionId: 'historia',
  },
  {
    number: 5,
    title: 'Yeshúa en su Contexto Judío',
    hebrewTitle: 'יֵשׁוּעַ בְּהֶקְשֵׁרוֹ הַיְּהוּדִי',
    pages: 53,
    summary: 'Yeshúa como rabí observante, las 6 antítesis del Sermón del Monte, los Moadim de Vayikrá 23 y 15 profecías.',
    highlights: ['Tzitzit, Shabat y peregrinaje', '7 fiestas bíblicas + Hanuká/Purim', 'Matriz de 15 profecías comparadas'],
    targetSectionId: 'historia',
  },
  {
    number: 6,
    title: 'Mishkán y Templo, Sacrificios y Sacerdocio',
    hebrewTitle: 'מִשְׁכָּן, מִקְדָּשׁ, קָרְבָּנוֹת וּכְהֻנָּה',
    pages: 22,
    summary: 'Arquitectura y mobiliario del Tabernáculo, los 5 tipos de ofrendas (korbanot), el Sumo Sacerdote y pureza ritual.',
    highlights: ['7 objetos sagrados y medidas', '5 ofrendas de Vayikrá 1–7', 'Tumá vs. Tahará sin confusión moral'],
    targetSectionId: 'santuario',
  },
  {
    number: 7,
    title: 'Los 613 Mandamientos · Vol. I (1–208)',
    hebrewTitle: 'תַּרְיַ״ג מִצְוֹת · חֵלֶק א׳',
    pages: 44,
    summary: 'Clasificación del Rambam: Libros 1 al 5 (Conocimiento, Amor, Tiempos, Mujeres y Santidad). 167 vigentes hoy.',
    highlights: ['63 positivos · 145 negativos', 'Principios de selección del Rambam', 'Contexto y vigencia actual'],
    targetSectionId: 'mitzvot',
  },
  {
    number: 8,
    title: 'Los 613 Mandamientos · Vol. II (209–403)',
    hebrewTitle: 'תַּרְיַ״ג מִצְוֹת · חֵלֶק ב׳',
    pages: 38,
    summary: 'Libros 6 al 8 (Juramentos, Agricultura en Israel/Shemitá y Servicio del Templo). Solo 22 vigentes sin Templo.',
    highlights: ['87 positivos · 108 negativos', 'Leyes agrícolas ligadas a la Tierra', 'Dependencia directa del Beit HaMikdash'],
    targetSectionId: 'mitzvot',
  },
  {
    number: 9,
    title: 'Los 613 Mandamientos · Vol. III (404–613)',
    hebrewTitle: 'תַּרְיַ״ג מִצְוֹת · חֵלֶק ג׳',
    pages: 43,
    summary: 'Libros 9 al 14 (Sacrificios, Pureza, Daños civiles, Adquisición, Juicios y Reyes/Jueces). 66 vigentes hoy.',
    highlights: ['98 positivos · 112 negativos', 'Justicia social, salarios y tribunales', 'Resumen Hafetz Hayim: 271 vigentes'],
    targetSectionId: 'mitzvot',
  },
  {
    number: 10,
    title: 'La Oración y la Vida Diaria Judía',
    hebrewTitle: 'הַתְּפִלָּה וְחַיֵּי הַיּוֹם-יוֹם',
    pages: 25,
    summary: 'Del rezo bíblico al Siddur: Shemá, Amidá, Birkat HaMazón, Kadish, señales, Cashrut y ciclo vital.',
    highlights: ['Tefilín (Qumrán), Tzitzit (tejelet) y Mezuzá', 'Cashrut (Vayikrá 11), ayunos y ciclo vital', '4 posturas sobre creyentes de las naciones'],
    targetSectionId: 'oracion-parashot',
  },
  {
    number: 11,
    title: 'Parashat HaShavúa: Las 54 Porciones',
    hebrewTitle: 'פָּרָשַׁת הַשָּׁבוּעַ · נ״ד פָּרָשִׁיּוֹת',
    pages: 34,
    summary: 'Ciclo anual completo de lectura semanal de la Torá con Haftará profética, lecturas teológicas y plan en 5 días.',
    highlights: ['54 porciones en 5 libros', 'Ciclo anual vs. trienal antiguo', 'Plan práctico de estudio en 5 días'],
    targetSectionId: 'oracion-parashot',
  },
];
