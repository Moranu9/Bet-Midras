export interface HebrewLetter {
  order: number;
  letter: string;
  sofit?: string;
  name: string;
  translit: string;
  sound: string;
  gematria: number;
  sofitGematria?: number;
  originPictograph: string;
  rootExample: string;
}

export interface ShorashRoot {
  root: string;
  translit: string;
  coreMeaning: string;
  derivatives: { word: string; translit: string; meaning: string }[];
  biblicalVerse: string;
}

export interface GuematriaNote {
  expression: string;
  hebrew: string;
  value: number;
  explanation: string;
  caution?: string;
}

export interface ShabatMelajaGroup {
  group: string;
  count: number;
  examples: string;
  mishkanConnection: string;
}

export interface ShabatNorm {
  term: string;
  hebrew?: string;
  meaning: string;
  note: string;
}

export interface DivineNameItem {
  id: string;
  hebrew: string;
  translit: string;
  meaning: string;
  usage: string;
  biblicalRef: string;
  detail: string;
}

export const TRANSLITERATION_RULE = {
  title: 'Convención ortográfica MORENU: ח = h · כ / ך = j',
  description:
    'En toda la serie, la consonante ח (Het) se translitera con h (Hadashá, Hanuká, Mashíah, Hayim), y la consonante כ / ך suave (Kaf) con j (Melej, Shejiná, Baruj).',
};

export const HEBREW_ALPHABET: HebrewLetter[] = [
  { order: 1, letter: 'א', name: 'Alef', translit: 'silenciosa', sound: 'Silenciosa (sostén de vocal)', gematria: 1, originPictograph: 'Cabeza de buey', rootExample: 'אָב (av: padre)' },
  { order: 2, letter: 'ב', name: 'Bet', translit: 'b / v', sound: 'B (con punto daguesh) / V suave', gematria: 2, originPictograph: 'Casa o tienda', rootExample: 'בְּרֵאשִׁית (bereshit: en el principio)' },
  { order: 3, letter: 'ג', name: 'Guimel', translit: 'g', sound: 'G suave (como «gato»)', gematria: 3, originPictograph: 'Camello (¿palo arrojadizo?)', rootExample: 'גָּדוֹל (gadol: grande)' },
  { order: 4, letter: 'ד', name: 'Dalet', translit: 'd', sound: 'D (como «dado»)', gematria: 4, originPictograph: 'Puerta', rootExample: 'דָּבָר (davar: palabra)' },
  { order: 5, letter: 'ה', name: 'He', translit: 'h', sound: 'H aspirada suave', gematria: 5, originPictograph: 'Ventana o alabanza (?)', rootExample: 'הַלְלוּיָהּ (Haleluyah)' },
  { order: 6, letter: 'ו', name: 'Vav', translit: 'v / o / u', sound: 'V / vocal o, u (mater lectionis)', gematria: 6, originPictograph: 'Gancho, clavija', rootExample: 'וְאָהַבְתָּ (veahavtá: y amarás)' },
  { order: 7, letter: 'ז', name: 'Zayin', translit: 'z', sound: 'Z sonora (como abeja)', gematria: 7, originPictograph: 'Arma o grillete (?)', rootExample: 'זָכוֹר (zajor: recuerda)' },
  { order: 8, letter: 'ח', name: 'Het', translit: 'h', sound: 'H fuerte, gutural (transliterada siempre como h)', gematria: 8, originPictograph: 'Valla, cercado', rootExample: 'חֶסֶד (hésed: bondad leal) · חַיִּים (hayim: vida)' },
  { order: 9, letter: 'ט', name: 'Tet', translit: 't', sound: 'T limpia', gematria: 9, originPictograph: 'Rueda o cesta (?)', rootExample: 'טוֹב (tov: bueno)' },
  { order: 10, letter: 'י', name: 'Yod', translit: 'y / i', sound: 'Y suave / vocal i', gematria: 10, originPictograph: 'Mano', rootExample: 'יְרוּשָׁלַיִם (Yerushaláyim)' },
  { order: 11, letter: 'כ', sofit: 'ך', name: 'Kaf', translit: 'k / j', sound: 'K fuerte / J suave (siempre «j» al transliterar)', gematria: 20, sofitGematria: 500, originPictograph: 'Palma de la mano', rootExample: 'מֶלֶךְ (melej: rey · final ך = 500)' },
  { order: 12, letter: 'ל', name: 'Lamed', translit: 'l', sound: 'L (única letra que sobresale arriba)', gematria: 30, originPictograph: 'Aguijada', rootExample: 'לֵב (lev: corazón)' },
  { order: 13, letter: 'מ', sofit: 'ם', name: 'Mem', translit: 'm', sound: 'M labial', gematria: 40, sofitGematria: 600, originPictograph: 'Agua', rootExample: 'שָׁלוֹם (shalom: paz · final ם = 600)' },
  { order: 14, letter: 'נ', sofit: 'ן', name: 'Nun', translit: 'n', sound: 'N alveolar', gematria: 50, sofitGematria: 700, originPictograph: 'Pez o serpiente', rootExample: 'אָמֵן (amén: firmeza · final ן = 700)' },
  { order: 15, letter: 'ס', name: 'Samej', translit: 's', sound: 'S sorda', gematria: 60, originPictograph: 'Apoyo', rootExample: 'סוֹף (sof: fin) · סֵפֶר (séfer: libro)' },
  { order: 16, letter: 'ע', name: 'Ayin', translit: 'silenciosa / gutural', sound: 'Silenciosa o gutural profunda', gematria: 70, originPictograph: 'Ojo', rootExample: 'עוֹלָם (olam: eternidad)' },
  { order: 17, letter: 'פ', sofit: 'ף', name: 'Pe', translit: 'p / f', sound: 'P (con daguesh) / F suave', gematria: 80, sofitGematria: 800, originPictograph: 'Boca', rootExample: 'סוֹף (sof: fin · final ף = 800)' },
  { order: 18, letter: 'צ', sofit: 'ץ', name: 'Tzadi', translit: 'ts', sound: 'TS rápida (como «tsunami»)', gematria: 90, sofitGematria: 900, originPictograph: 'Anzuelo o planta (?)', rootExample: 'אֶרֶץ (éretz: tierra · final ץ = 900)' },
  { order: 19, letter: 'ק', name: 'Kof', translit: 'k', sound: 'K profunda', gematria: 100, originPictograph: 'Aguja o mono (?)', rootExample: 'קָדוֹשׁ (kadosh: santo)' },
  { order: 20, letter: 'ר', name: 'Resh', translit: 'r', sound: 'R suave o uvular', gematria: 200, originPictograph: 'Cabeza', rootExample: 'רוּחַ (rúah: aliento/espíritu)' },
  { order: 21, letter: 'ש', name: 'Shin', translit: 'sh / s', sound: 'SH (punto derecho) / S (punto izquierdo)', gematria: 300, originPictograph: 'Diente', rootExample: 'שָׁלוֹם (shalom: plenitud)' },
  { order: 22, letter: 'ת', name: 'Tav', translit: 't', sound: 'T limpia', gematria: 400, originPictograph: 'Señal, marca', rootExample: 'תּוֹרָה (Torá: instrucción)' },
];

export const SHORESH_ROOTS: ShorashRoot[] = [
  {
    root: 'שׁ-ל-ם',
    translit: 'Sh-L-M',
    coreMeaning: 'Integridad, plenitud, estar completo y pagar/restituir',
    derivatives: [
      { word: 'שָׁלוֹם', translit: 'Shalom', meaning: 'Paz como bienestar completo e integridad' },
      { word: 'שָׁלֵם', translit: 'Shalem', meaning: 'Completo, íntegro, sin fisuras' },
      { word: 'לְשַׁלֵּם', translit: 'Leshalem', meaning: 'Pagar o restituir por completo' },
      { word: 'שְׁלֹמֹה', translit: 'Shelomó / Shlomó', meaning: 'Salomón («su paz / hombre de plenitud»)' },
    ],
    biblicalVerse: 'Bamidbar 6:26 · «Ponga en ti Shalom»',
  },
  {
    root: 'ק-ד-שׁ',
    translit: 'K-D-Sh',
    coreMeaning: 'Apartar, consagrar para un propósito único',
    derivatives: [
      { word: 'קָדוֹשׁ', translit: 'Kadosh', meaning: 'Santo / apartado' },
      { word: 'מִקְדָּשׁ', translit: 'Mikdash', meaning: 'Santuario (prefijo מ־ = lugar)' },
      { word: 'קִדּוּשׁ', translit: 'Kidush', meaning: 'Santificación del Shabat sobre la copa' },
      { word: 'קַדִּישׁ', translit: 'Kadish', meaning: 'Oración aramea de santificación del Nombre' },
    ],
    biblicalVerse: 'Vayikrá 19:2 · «Kedoshim tihiyú (Santos seréis)»',
  },
  {
    root: 'י-שׁ-ע',
    translit: 'Y-Sh-Ayin',
    coreMeaning: 'Amplitud, rescate, liberación, salvación',
    derivatives: [
      { word: 'יְשׁוּעָה', translit: 'Yeshuá', meaning: 'Salvación o liberación amplia' },
      { word: 'יֵשׁוּעַ', translit: 'Yeshúa', meaning: 'Nombre personal: HaShem salva' },
      { word: 'יְהוֹשֻׁעַ', translit: 'Yehoshúa', meaning: 'Josué (HaShem es salvación)' },
      { word: 'הוֹשִׁיעָה נָּא', translit: 'Hoshía na', meaning: '«¡Salva, por favor!» (Tehilim 118:25)' },
    ],
    biblicalVerse: 'Mattityahu 1:21 · «Llamarás su nombre Yeshúa, porque salvará...»',
  },
  {
    root: 'כ-פ-ר',
    translit: 'K-P-R',
    coreMeaning: 'Cubrir, expiar, limpiar una falta y reconciliar',
    derivatives: [
      { word: 'כַּפָּרָה', translit: 'Kapará', meaning: 'Expiación o cobertura' },
      { word: 'כִּפּוּר', translit: 'Kipur', meaning: 'Perdón y purificación (Yom Kipur)' },
      { word: 'כַּפֹּרֶת', translit: 'Kapóret', meaning: 'Propiciatorio sobre el Arca del Pacto' },
    ],
    biblicalVerse: 'Vayikrá 16:30 · «En este día se hará expiación (yejaper) por vosotros»',
  },
  {
    root: 'ק-ר-ב',
    translit: 'K-R-V',
    coreMeaning: 'Acercarse, proximidad relacional',
    derivatives: [
      { word: 'קָרְבָּן', translit: 'Korbán', meaning: 'Ofrenda (medio para acercarse, no mero «sacrificio»)' },
      { word: 'קָרוֹב', translit: 'Karov', meaning: 'Cercano, prójimo o pariente' },
      { word: 'לְהַקְרִיב', translit: 'Lehakriv', meaning: 'Acercar una ofrenda al altar' },
    ],
    biblicalVerse: 'Vayikrá 1:2 · «Cuando alguien de vosotros acerque (yakriv) un korbán...»',
  },
  {
    root: 'שׁ-מ-ע',
    translit: 'Sh-M-Ayin',
    coreMeaning: 'Oír con atención, comprender y obedecer activamente',
    derivatives: [
      { word: 'שְׁמַע', translit: 'Shemá', meaning: '¡Escucha y responde con obediencia!' },
      { word: 'שְׁמוּעָה', translit: 'Shemuá', meaning: 'Noticia, informe o enseñanza recibida' },
      { word: 'שְׁמוּאֵל', translit: 'Shemuel', meaning: '«Oído por Elohím»' },
    ],
    biblicalVerse: 'Devarim 6:4 · «Shemá Yisrael...»',
  },
  {
    root: 'י-ר-ה',
    translit: 'Y-R-H',
    coreMeaning: 'Lanzar, apuntar la flecha, enseñar e instruir el camino',
    derivatives: [
      { word: 'תּוֹרָה', translit: 'Torá', meaning: 'Instrucción viva (prefijo ת־ forma sustantivos abstractos)' },
      { word: 'מוֹרֶה / מוֹרֵנוּ', translit: 'Moré / Morenu', meaning: 'Maestro / Nuestro maestro' },
      { word: 'הוֹרָאָה', translit: 'Horaá', meaning: 'Orientación o enseñanza práctica' },
    ],
    biblicalVerse: 'Mishlé 6:23 · «Porque el mandamiento es lámpara y la Torá es luz»',
  },
  {
    root: 'ח-י-ה',
    translit: 'H-Y-H',
    coreMeaning: 'Vivir, reavivar, sostener la vida',
    derivatives: [
      { word: 'חַיִּים', translit: 'Hayim', meaning: 'Vida (sustantivo siempre en plural)' },
      { word: 'חַי', translit: 'Hai', meaning: 'Vivo (valor numérico 18)' },
      { word: 'חַוָּה', translit: 'Havá', meaning: 'Eva («madre de todo ser viviente»)' },
    ],
    biblicalVerse: 'Devarim 30:19 · «Elige la vida (bahayim) para que vivas»',
  },
];

export const GUEMATRIA_EXAMPLES: GuematriaNote[] = [
  {
    expression: 'חַי · Hai (Vivo)',
    hebrew: 'חַי',
    value: 18,
    explanation: '8 (ח) + 10 (י) = 18. Por eso el 18 simboliza «vida» en el judaísmo (donativos y brindis «Lehayim»).',
  },
  {
    expression: 'אֶחָד (Uno) = אַהֲבָה (Amor)',
    hebrew: 'אֶחָד = אַהֲבָה',
    value: 13,
    explanation: 'Ambas palabras suman 13; la tradición las conecta con la unidad y el amor en Devarim 6:4–5.',
  },
  {
    expression: 'תּוֹרָה · Torá (+ 2 mandamientos)',
    hebrew: 'תּוֹרָה',
    value: 611,
    explanation: '400+6+200+5 = 611. El Talmud (Makkot 23b–24a) suma los 2 primeros mandamientos oídos directo en el Sinaí = 613.',
  },
  {
    expression: 'מָשִׁיחַ (Mashíah) y נָחָשׁ (Náhash)',
    hebrew: 'מָשִׁיחַ / נָחָשׁ',
    value: 358,
    explanation: 'Coincidencia numérica clásica (358) citada en el comentario homilético.',
    caution: 'Pirké Avot 3:18 llama a la guematria «postres de la sabiduría»: ayuda a memorizar, pero nunca reemplaza el Peshat ni constituye prueba teológica.',
  },
];

export const SHABAT_MELAJOT_GROUPS: ShabatMelajaGroup[] = [
  {
    group: 'Preparación del pan',
    count: 11,
    examples: 'Sembrar, arar, cosechar, atar gavillas, trillar, aventar, seleccionar, moler, cernir, amasar, hornear',
    mishkanConnection: 'Cultivo y preparación de tintes vegetales y ofrendas de grano del Santuario.',
  },
  {
    group: 'Textiles',
    count: 13,
    examples: 'Esquilar, lavar lana, golpear, teñir, hilar, tejer, hacer 2 lazos, tejer/separar 2 hilos, atar, desatar, coser/rasgar 2 puntadas',
    mishkanConnection: 'Confección de las cortinas de lino, lana azul (tejelet) y vestiduras del Mishkán.',
  },
  {
    group: 'Cuero y escritura',
    count: 9,
    examples: 'Cazar un ciervo, degollar, desollar, salar, curtir piel, raspar, cortar, escribir dos letras, borrar para escribir',
    mishkanConnection: 'Cubiertas de pieles del Tabernáculo y marcado numérico de tablones.',
  },
  {
    group: 'Construcción y fuego',
    count: 4,
    examples: 'Edificar, demoler, apagar un fuego, encender un fuego',
    mishkanConnection: 'Armado de la estructura portátil del Santuario y fundición de metales.',
  },
  {
    group: 'Cierre',
    count: 2,
    examples: 'Dar el golpe final con el martillo (terminar una obra), llevar de un dominio a otro',
    mishkanConnection: 'Acabado de los utensilios sagrados y traslado de ofrendas entre espacios.',
  },
];

export const SHABAT_NORMS: ShabatNorm[] = [
  {
    term: 'Shevut',
    hebrew: 'שְׁבוּת',
    meaning: 'Cercos rabínicos preventivos',
    note: 'Incluye no manejar dinero ni comercio para proteger la atmósfera sabática (criterio rabínico posterior, inspirado en Neh 13 y Amós 8:5).',
  },
  {
    term: 'Tejum (2.000 codos)',
    hebrew: 'תְּחוּם שַׁבָּת',
    meaning: 'Límite de caminata (~900–1.000 m)',
    note: 'Norma rabínica basada en Yehoshúa 3:4 y Bamidbar 35:5; mencionada en Hechos 1:12 como «camino de un Shabat».',
  },
  {
    term: 'Muktzé',
    hebrew: 'מֻקְצֶה',
    meaning: 'Objetos apartados de uso',
    note: 'Herramientas de trabajo, dinero o piedras que no se manipulan durante el Shabat según la halajá rabínica.',
  },
  {
    term: 'Eruv',
    hebrew: 'עֵרוּב',
    meaning: 'Ficción legal comunitaria',
    note: 'Delimita simbólicamente un vecindario como dominio compartido para poder cargar objetos necesarios el sábado.',
  },
  {
    term: 'Pikuah nefesh',
    hebrew: 'פִּקּוּחַ נֶפֶשׁ',
    meaning: 'Preservar una vida prevalece',
    note: 'Principio de Yoma 85b («vivirá por ellos», Vayikrá 18:5): salvar o sanar a alguien anula las restricciones sabáticas.',
  },
];

export const SHABAT_BRIT_PASSAGES = [
  { ref: 'Hebreos 4:9', summary: '«Queda un reposo sabático (sabbatismós) para el pueblo de Elohím».' },
  { ref: 'Colosenses 2:16–17', summary: '«Nadie os juzgue en comida... o días de Shabat, sombra de lo que ha de venir» (lecturas diversas: vigencia vs. abolición).' },
  { ref: 'Romanos 14:5–6', summary: 'Respeto de conciencia entre quien distingue un día sobre otro y quien estima iguales todos los días.' },
  { ref: 'Hechos 20:7 · Apoc. 1:10', summary: 'Reunión del primer día de la semana («Día del Señor»); debatido históricamente respecto al cambio hacia el domingo.' },
];

export const DIVINE_NAMES: DivineNameItem[] = [
  {
    id: 'yhwh',
    hebrew: 'יְהוָה',
    translit: 'HaShem / Adonai (Tetragrámaton)',
    meaning: 'El Eterno · El que es, fue y será en fidelidad activa',
    usage: 'Aparece ~6.800 veces en el Tanaj',
    biblicalRef: 'Shemot 3:14–15 · «Ehyé asher ehyé»',
    detail:
      'La forma híbrida «Yehová» surgió en Europa (siglo XVI) al combinar las consonantes YHWH con las vocales de «Adonai». En la lectura judía se pronuncia Adonai («mi Señor») o HaShem («El Nombre») por reverencia.',
  },
  {
    id: 'elohim',
    hebrew: 'אֱלֹהִים',
    translit: 'Elohím',
    meaning: 'Creador, Juez soberano y fuente de todo poder',
    usage: 'Usado desde Bereshit 1:1',
    biblicalRef: 'Bereshit 1:1 · «En el principio creó Elohím...» · Devarim 6:4 (Ejad)',
    detail:
      'Aunque tiene terminación plural majestática (-im), rige verbos en singular cuando designa al Único Dios de Israel. Devarim 6:4 usa אֶחָד (ejad: unidad) frente al tardío יָחִיד (yajid: único aislado); ambas lecturas judías y mesiánicas se analizan en el tomo.',
  },
  {
    id: 'shaddai',
    hebrew: 'אֵל שַׁדַּי',
    translit: 'El Shaddai',
    meaning: 'Dios Todopoderoso y Todo-Suficiente',
    usage: 'Asociado al pacto con los patriarcas',
    biblicalRef: 'Shemot 6:3 · «Me aparecí a Avraham... como El Shaddai»',
    detail:
      'Nombre con el que se sostuvo a Avraham, Yitzhak y Yaakov antes de la revelación redentora plena del Tetragrámaton en Egipto.',
  },
  {
    id: 'compuestos',
    hebrew: 'ח׳ שְׁמוֹת מֻרְכָּבִים',
    translit: '8 Nombres compuestos de HaShem',
    meaning: 'Yireh · Rofejá · Nisí · Mekadishjem · Shalom · Roí · Tzidkenu · Shamá',
    usage: 'Expresan facetas redentoras en la narrativa bíblica',
    biblicalRef: 'Ber 22:14 · Shem 15:26; 17:15; 31:13 · Shof 6:24 · Teh 23:1 · Yir 23:6 · Yeh 48:35',
    detail:
      'Proveerá (Yireh), Sanador (Rofejá), Estandarte (Nisí), Quien os santifica (Mekadishjem, Shemot 31:13), Paz (Shalom), Pastor (Roí), Justicia nuestra (Tzidkenu) y Allí está (Shamá).',
  },
  {
    id: 'no-se-borran',
    hebrew: 'ז׳ שֵׁמוֹת שֶׁאֵינָם נִמְחָקִים',
    translit: 'Los 7 nombres que no se borran',
    meaning: 'El · Elohím · Adonai · YHWH · Shaddai · Tzevaot · Ehyé',
    usage: 'Tradición halájica de escribas (Sofrim)',
    biblicalRef: 'Talmud Shevuot 35a · Rambam Yesodé HaTorá 6:2',
    detail:
      'Según la tradición rabínica, una vez escritos con intención sagrada sobre pergamino o papel, estos siete nombres no pueden destruirse ni borrarse; se resguardan en una Guenizá.',
  },
  {
    id: 'atributos',
    hebrew: 'י״ג מִדּוֹת',
    translit: 'Los 13 Atributos de Misericordia',
    meaning: 'Compasivo, clemente, lento para la ira, grande en bondad leal y verdad',
    usage: 'Revelados a Moshé tras el becerro de oro',
    biblicalRef: 'Shemot 34:5–7',
    detail:
      'Núcleo teológico de toda la Torá sobre el carácter paciente y perdonador del Creador, citado repetidamente en Profetas y Salmos.',
  },
];
