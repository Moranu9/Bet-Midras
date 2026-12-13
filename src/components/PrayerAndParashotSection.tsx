import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpenCheck, Search, Sparkles, Utensils, CalendarDays } from 'lucide-react';
import {
  AMIDA_BLOCKS,
  NATIONS_POSITIONS,
  PARASHOT_54,
  type ParashaItem,
} from '../data/mishkanMitzvotParashot';

type PrayerTab = 'shema-amida' | 'senales-vida' | 'naciones';
type BookFilter = 'Todas' | ParashaItem['book'];

const BOOKS: BookFilter[] = ['Todas', 'Bereshit', 'Shemot', 'Vayikrá', 'Bamidbar', 'Devarim'];

export default function PrayerAndParashotSection() {
  const [prayerTab, setPrayerTab] = useState<PrayerTab>('shema-amida');
  const [bookFilter, setBookFilter] = useState<BookFilter>('Bereshit');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParasha, setSelectedParasha] = useState<ParashaItem>(PARASHOT_54[0]);

  const filteredParashot = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PARASHOT_54.filter((p) => {
      const matchesBook = q ? true : bookFilter === 'Todas' || p.book === bookFilter;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.theme.toLowerCase().includes(q) ||
        p.torahRef.toLowerCase().includes(q) ||
        String(p.num) === q;
      return matchesBook && matchesSearch;
    });
  }, [bookFilter, searchQuery]);

  return (
    <section id="oracion-parashot" className="py-24 bg-[#0A0A0B] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        {/* PART 1: LA ORACIÓN Y LA VIDA DIARIA JUDÍA (TOMO 10) */}
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
                TOMO 10 · ORACIÓN Y VIDA DIARIA JUDÍA
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Del corazón al Siddur: Shemá, Amidá, señales y Cashrut
              </h2>
              <p className="text-[#CFCFCF] text-base leading-relaxed">
                En el Tanaj, orar era hablar con HaShem desde la vida real (Avraham, Hannah, David, Daniel tres veces al día). Con el paso de los siglos surgieron marcos comunitarios como el Siddur, distinguiendo con claridad qué proviene directamente de la Torá y qué nació como costumbre rabínica posterior.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { id: 'shema-amida' as const, label: 'El Shemá y las 19 de la Amidá', icon: Sparkles },
                  { id: 'senales-vida' as const, label: 'Tefilín, Tzitzit, Cashrut y Ciclo Vital', icon: Utensils },
                  { id: 'naciones' as const, label: '¿Y los creyentes de las naciones?', icon: BookOpenCheck },
                ].map((t) => {
                  const Icon = t.icon;
                  const active = prayerTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPrayerTab(t.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
                        active
                          ? 'bg-[#3D8BFF] border-[#3D8BFF] text-white'
                          : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#141416]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/src/assets/images/parashat_study_table_1796728678838.jpg"
                    alt="Tanaj abierto sobre escritorio oscuro de madera junto a talit con hilo azul tejélet y puntero yad"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CFCFCF]">
                  <span>Bamidbar 15:38 · Hilo azul tejélet en los tzitzit</span>
                  <span className="font-mono-tabular text-[#3D8BFF]">Devarim 6:4–9</span>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {prayerTab === 'shema-amida' && (
              <motion.div
                key="shema-amida"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="bg-[#141416] border border-white/10 rounded-xl p-6 space-y-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="font-mono-tabular text-xs text-[#3D8BFF]">
                        NÚCLEO DIARIO · DEVARIM 6:4–9; 11:13–21 · BAMIDBAR 15:37–41
                      </div>
                      <h3 className="text-xl font-bold text-white">El Shemá Israel (שְׁמַע יִשְׂרָאֵל) y Marco Litúrgico</h3>
                      <p className="text-sm text-[#CFCFCF] leading-relaxed">
                        Abarca tres párrafos bíblicos rodeados en la liturgia por bendiciones (Yotzer Or, Ahavá Rabá, Emet VeYatziv / Geulá). Yeshúa lo unió a Vayikrá 19:18 («amarás a tu prójimo») como centro de toda la Torá (Marcos 12:29–31).
                      </p>
                    </div>
                    <div className="bg-[#0A0A0B] border border-white/10 rounded-lg p-4 text-right shrink-0">
                      <p className="font-hebrew text-xl sm:text-2xl text-white font-bold" dir="rtl">
                        שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד
                      </p>
                      <p className="font-mono-tabular text-[11px] text-[#8DB8FF] mt-1.5">
                        Shemá Yisrael Adonai Eloheinu Adonai Ehad
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-white/10 text-xs">
                    <div className="p-3.5 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-1">
                      <div className="font-mono-tabular text-[#3D8BFF]">SHAHARIT · MINHÁ · ARVIT · MUSAF</div>
                      <p className="text-[#CFCFCF] leading-relaxed">
                        Tres rezos diarios (Daniel 6:10; Berajot 26b) con Minyán de 10 adultos (Megilá 23b) y Birkat Kohanim conservada desde Ketef Hinom (s. VII a.e.c.).
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-1">
                      <div className="font-mono-tabular text-[#8DB8FF]">BIRKAT HAMAZÓN (DEVARIM 8:10)</div>
                      <p className="text-[#CFCFCF] leading-relaxed">
                        Cuatro bendiciones tras comer pan (Hamotzí leJem min haáretz): HaZán, Haáretz, Boné Yerushaláyim y HaTov VeHametiv.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-1">
                      <div className="font-mono-tabular text-white">EL KADISH (ARAMEO)</div>
                      <p className="text-[#CFCFCF] leading-relaxed">
                        Santifica el Nombre divino sin mencionar la muerte («Yitgadal veyitkadash shemé rabá»); su uso como rezo de duelo surgió en la Edad Media.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {AMIDA_BLOCKS.map((b) => (
                    <div
                      key={b.block}
                      className="p-5 rounded-xl bg-[#141416] border border-white/10 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tabular text-xs text-[#3D8BFF]">{b.count}</span>
                        <span className="font-hebrew text-lg text-[#8DB8FF]" dir="rtl">{b.hebrew}</span>
                      </div>
                      <h4 className="font-bold text-white text-base">{b.block}</h4>
                      <ul className="space-y-1.5 text-xs text-[#CFCFCF]">
                        {b.items.map((it) => (
                          <li key={it}>· {it}</li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-[#CFCFCF]/75 pt-2 border-t border-white/10">
                        {b.note}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {prayerTab === 'senales-vida' && (
              <motion.div
                key="senales-vida"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <div className="p-5 rounded-xl bg-[#141416] border border-white/10 space-y-2.5">
                  <div className="font-mono-tabular text-xs text-[#3D8BFF]">SEÑALES EN CUERPO Y HOGAR</div>
                  <h4 className="font-bold text-white">Tefilín, Tzitzit, Mezuzá y Kipá</h4>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                    Tefilín (hallados en Qumrán y Murabbaat) y Mezuzá admiten lectura literal o figurativa (Ibn Ezra / caraítas). El Tzitzit llevaba hilo azul <span className="text-white">tejelet</span> del caracol marino <span className="italic">Murex trunculus</span> (investigado por Radzyner Rebbe 1887 y Rabino Herzog 1913) y Yeshúa lo portaba (Mat. 9:20). La Kipá es costumbre medieval posterior.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#141416] border border-white/10 space-y-2.5">
                  <div className="font-mono-tabular text-xs text-[#8DB8FF]">CASHRUT · VAYIKRÁ 11 Y DEVARIM 14</div>
                  <h4 className="font-bold text-white">Torá escrita vs. cerca (seyag) en Julín</h4>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                    Criterios bíblicos: pezuña partida y rumia en mamíferos, aletas y escamas en peces, aves permitidas, ciertos saltamontes, sin sangre ni grasa del altar (Vay. 7:23) ni animal muerto solo, y no cocer cabrito en leche de su madre. La separación total carne/lácteos proviene de <span className="italic">Julín</span>. Marcos 7:19, Hechos 10 y Romanos 14 presentan diversas lecturas.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#141416] border border-white/10 space-y-2.5">
                  <div className="font-mono-tabular text-xs text-white">CICLO DE VIDA</div>
                  <h4 className="font-bold text-white">Nacimiento, Pacto, Boda y Duelo</h4>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                    Brit milá al 8.º día y Pidyón haben; Bar/Bat mitzvá (13/12, posterior) frente al censo bíblico de 20 años (Bamidbar 1:3). Matrimonio con Ketubá, Huppá, Sheva Berajot y copa rota. Duelo con Shivá (7 días), Shloshim (30 días) y Kadish medieval.
                  </p>
                </div>
              </motion.div>
            )}

            {prayerTab === 'naciones' && (
              <motion.div
                key="naciones"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {NATIONS_POSITIONS.map((pos) => (
                  <div
                    key={pos.title}
                    className="p-5 rounded-xl bg-[#141416] border border-white/10 space-y-2"
                  >
                    <h4 className="font-bold text-white text-base">{pos.title}</h4>
                    <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">{pos.summary}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PART 2: PARASHAT HASHAVÚA — LAS 54 PORCIONES (TOMO 11) */}
        <div className="space-y-8 pt-6 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
                TOMO 11 · פָּרָשַׁת הַשָּׁבוּעַ · CICLO ANUAL COMPLETO
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Explorador de las 54 Parashot de la Torá
              </h2>
              <p className="text-[#CFCFCF] text-base leading-relaxed">
                Cada semana, comunidades de todo el mundo leen la misma porción de la Torá junto a su lectura profética (Haftará), completando los cinco libros en un año hasta celebrar <span className="text-white font-semibold">Simhat Torá</span>. Selecciona cualquier libro o busca por nombre o tema.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#CFCFCF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar parashá, cita o tema..."
                aria-label="Buscar parashá"
                className="w-full pl-10 pr-4 py-2.5 bg-[#141416] border border-white/15 rounded-lg text-sm text-white placeholder:text-[#CFCFCF]/50 focus:outline-none focus:border-[#3D8BFF]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {BOOKS.map((book) => (
              <button
                key={book}
                type="button"
                onClick={() => {
                  setBookFilter(book);
                  setSearchQuery('');
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                  bookFilter === book && !searchQuery
                    ? 'bg-[#3D8BFF] border-[#3D8BFF] text-white'
                    : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:text-white'
                }`}
              >
                {book === 'Todas' ? 'Todas (54)' : book}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[440px] overflow-y-auto pr-1">
              {filteredParashot.length === 0 ? (
                <div className="sm:col-span-2 p-8 text-center rounded-xl bg-[#141416] border border-white/10 text-sm text-[#CFCFCF]">
                  No se encontraron porciones para «{searchQuery}». Prueba con «Shemá», «Yom Kipur» o «Bereshit».
                </div>
              ) : (
                filteredParashot.map((p) => {
                  const isSelected = selectedParasha.num === p.num;
                  return (
                    <button
                      key={p.num}
                      type="button"
                      onClick={() => setSelectedParasha(p)}
                      className={`text-left p-3.5 rounded-lg border transition-colors ${
                        isSelected
                          ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] text-white'
                          : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tabular text-[11px] text-[#3D8BFF]">
                          #{String(p.num).padStart(2, '0')} · {p.book}
                        </span>
                        <span className="font-hebrew text-sm text-[#8DB8FF]" dir="rtl">
                          {p.hebrew}
                        </span>
                      </div>
                      <div className="font-bold text-sm text-white mt-0.5">{p.name}</div>
                      <div className="text-[11px] text-[#CFCFCF]/75 truncate mt-0.5">{p.torahRef}</div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#141416] border border-white/10 rounded-xl p-6 space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="font-mono-tabular text-xs text-[#3D8BFF]">
                      PARASHÁ #{String(selectedParasha.num).padStart(2, '0')} · LIBRO DE {selectedParasha.book.toUpperCase()}
                    </div>
                    <h3 className="text-2xl font-bold text-white mt-1">{selectedParasha.name}</h3>
                  </div>
                  <span className="font-hebrew text-2xl text-white shrink-0" dir="rtl">
                    {selectedParasha.hebrew}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-[#0A0A0B] border border-white/10">
                    <span className="text-[#CFCFCF]/75 block">Lectura de Torá</span>
                    <span className="font-mono-tabular text-white font-semibold">{selectedParasha.torahRef}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#0A0A0B] border border-white/10">
                    <span className="text-[#CFCFCF]/75 block">Haftará (Profetas)</span>
                    <span className="font-mono-tabular text-[#8DB8FF] font-semibold">{selectedParasha.haftaraRef}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#CFCFCF]/75">
                    Tema central
                  </span>
                  <p className="text-sm text-white leading-relaxed">{selectedParasha.theme}</p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#3D8BFF]">
                    Relación con la Brit Hadashá (lectura teológica)
                  </span>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                    {selectedParasha.britRelation}
                  </p>
                </div>

                {selectedParasha.combinedInNonLeap && (
                  <p className="text-[11px] font-mono-tabular text-[#8DB8FF]">
                    Nota de calendario: En años no bisiestos se lee unida junto a {selectedParasha.combinedInNonLeap}.
                  </p>
                )}
              </div>

              <div className="bg-[#141416] border border-white/10 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono-tabular text-[#3D8BFF] uppercase tracking-wider">
                  <CalendarDays className="w-4 h-4" />
                  <span>Plan semanal recomendado (Tomo 11)</span>
                </div>
                <p className="text-xs text-[#CFCFCF] leading-relaxed">
                  Dom: leer la parashá completa · Lun: primera sección + mandamientos · Mar: Haftará profética · Mié: vínculos Brit Hadashá · Jue: preguntas en grupo (Hevrutá) · Vie: preparar el Shabat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
