import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Landmark, ShieldAlert, CheckCircle2 } from 'lucide-react';
import {
  SANCTUARY_ZONES,
  KORBANOT_TYPES,
  RAMBAM_BOOKS_STATS,
  SAMPLE_MITZVOT,
} from '../data/mishkanMitzvotParashot';
import { MenorahSymbol } from './BrandMark';

type SanctuarySubTab = 'planos' | 'korbanot' | 'sacerdocio';
type VigencyFilter = 'Todos' | 'Vigente hoy' | 'Depende del Templo' | 'Tierra de Israel / Tribunal';

export default function MishkanAndMitzvotSection() {
  const [sanctuaryTab, setSanctuaryTab] = useState<SanctuarySubTab>('planos');
  const [activeZoneId, setActiveZoneId] = useState(SANCTUARY_ZONES[1].id);
  const [activeKorbanId, setActiveKorbanId] = useState(KORBANOT_TYPES[2].id);

  const [selectedVol, setSelectedVol] = useState<1 | 2 | 3>(1);
  const [vigencyFilter, setVigencyFilter] = useState<VigencyFilter>('Todos');

  const selectedZone = SANCTUARY_ZONES.find((z) => z.id === activeZoneId) ?? SANCTUARY_ZONES[0];
  const selectedKorban = KORBANOT_TYPES.find((k) => k.id === activeKorbanId) ?? KORBANOT_TYPES[0];
  const filteredBooks = RAMBAM_BOOKS_STATS.filter((b) => b.volume === selectedVol);
  const filteredMitzvot =
    vigencyFilter === 'Todos'
      ? SAMPLE_MITZVOT
      : SAMPLE_MITZVOT.filter((m) => m.vigency === vigencyFilter);

  return (
    <>
      {/* PART A: MISHKÁN, TEMPLO Y SACRIFICIOS (TOMO 06) */}
      <section id="santuario" className="py-24 bg-[#0A0A0B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
                TOMO 06 · MISHKÁN, SACRIFICIOS Y SACERDOCIO
              </p>
              <div className="flex items-center gap-3">
                <MenorahSymbol className="w-8 h-8 text-white shrink-0" />
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  El Santuario (מִשְׁכָּן): arquitectura para acercarse a HaShem
                </h2>
              </div>
              <p className="text-[#CFCFCF] text-base leading-relaxed">
                En hebreo, la palabra <span className="text-white font-semibold">Korbán</span> (קָרְבָּן) no proviene de «perder algo», sino de la raíz <span className="font-hebrew text-[#8DB8FF]" dir="rtl">ק-ר-ב</span> («acercarse»). El Tabernáculo del desierto, proyectado sobre los Templos de Yerushaláyim, ordenaba el espacio en tres círculos concéntricos de santidad.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { id: 'planos' as const, label: '3 Zonas y 7 Objetos Sagrados', icon: Landmark },
                  { id: 'korbanot' as const, label: '5 Tipos de Korbanot', icon: Flame },
                  { id: 'sacerdocio' as const, label: 'Kohén Gadol y Pureza Ritual', icon: ShieldAlert },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = sanctuaryTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSanctuaryTab(tab.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
                        active
                          ? 'bg-[#3D8BFF] border-[#3D8BFF] text-white'
                          : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#141416]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/src/assets/images/mishkan_sanctuary_light_1796728676990.jpg"
                    alt="Menorá de siete brazos junto a réplica del altar de acacia y bronce sobre plano de pizarra"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CFCFCF]">
                  <span>Artesanos: Betzalel (Yehudá) y Oholiav (Dan) · Shemot 31</span>
                  <span className="font-mono-tabular text-[#3D8BFF]">100×50 codos</span>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {sanctuaryTab === 'planos' && (
              <motion.div
                key="planos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-[#141416] border border-white/10 rounded-xl p-6 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {SANCTUARY_ZONES.map((z) => {
                    const isActive = z.id === activeZoneId;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setActiveZoneId(z.id)}
                        className={`text-left p-4 rounded-lg border transition-all ${
                          isActive
                            ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] text-white'
                            : 'bg-[#0A0A0B] border-white/10 text-[#CFCFCF] hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm sm:text-base">{z.name}</span>
                          <span className="font-hebrew text-sm text-[#8DB8FF]" dir="rtl">{z.hebrew}</span>
                        </div>
                        <div className="font-mono-tabular text-xs text-[#CFCFCF]/75 mt-1">{z.dimensions}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0A0A0B] border border-white/10 rounded-xl p-6">
                  <div className="lg:col-span-5 space-y-3">
                    <p className="font-mono-tabular text-xs text-[#3D8BFF] uppercase tracking-wider">
                      Acceso permitido
                    </p>
                    <p className="text-sm text-[#8DB8FF] font-medium">{selectedZone.access}</p>
                    <p className="text-sm text-[#CFCFCF] leading-relaxed">{selectedZone.description}</p>
                  </div>
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedZone.vessels.map((v) => (
                      <div
                        key={v.name}
                        className="p-4 rounded-lg bg-[#141416] border border-white/10 space-y-1.5"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-semibold text-white text-sm">{v.name}</h4>
                          <span className="font-hebrew text-sm text-[#8DB8FF] shrink-0" dir="rtl">
                            {v.hebrew}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono-tabular text-[#3D8BFF]">{v.material}</p>
                        <p className="text-xs text-[#CFCFCF] leading-relaxed">{v.function}</p>
                        <p className="text-[11px] font-mono-tabular text-[#CFCFCF]/65 pt-1">{v.ref}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {sanctuaryTab === 'korbanot' && (
              <motion.div
                key="korbanot"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#141416] border border-white/10 rounded-xl p-6"
              >
                <div className="lg:col-span-5 space-y-2">
                  {KORBANOT_TYPES.map((k) => (
                    <button
                      key={k.id}
                      type="button"
                      onClick={() => setActiveKorbanId(k.id)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                        activeKorbanId === k.id
                          ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] text-white'
                          : 'bg-[#0A0A0B] border-white/10 text-[#CFCFCF] hover:border-white/25'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-sm">{k.name}</div>
                        <div className="text-xs text-[#CFCFCF]/75">{k.meaning}</div>
                      </div>
                      <span className="font-hebrew text-lg text-[#8DB8FF] shrink-0" dir="rtl">
                        {k.hebrew}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-7 bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <div className="font-mono-tabular text-xs text-[#3D8BFF]">{selectedKorban.ref}</div>
                      <h3 className="text-2xl font-bold text-white mt-1">{selectedKorban.name}</h3>
                    </div>
                    <span className="font-hebrew text-3xl text-white" dir="rtl">
                      {selectedKorban.hebrew}
                    </span>
                  </div>
                  <p className="text-sm text-white leading-relaxed">{selectedKorban.purpose}</p>
                  <div className="p-3.5 rounded-lg bg-[#141416] border border-white/10 text-xs text-[#CFCFCF]">
                    <span className="text-[#8DB8FF] font-semibold">Distribución: </span>
                    {selectedKorban.whoEats}
                  </div>
                  <p className="text-xs text-[#8DB8FF] leading-relaxed pt-1">
                    Punto educativo: {selectedKorban.note}
                  </p>
                </div>
              </motion.div>
            )}

            {sanctuaryTab === 'sacerdocio' && (
              <motion.div
                key="sacerdocio"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-[#141416] border border-white/10 rounded-xl p-6"
              >
                <div className="p-5 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-2">
                  <div className="font-mono-tabular text-xs text-[#3D8BFF]">KOHÉN GADOL · 8 VESTIDURAS</div>
                  <h4 className="font-bold text-white text-base">Sumo Sacerdote</h4>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                    Portaba Efod, Pectoral (Hoshen) con 12 piedras grabadas con las tribus de Israel y Urim/Tumim, manto azul (Meil), lámina de oro en la frente (Tzitz: «Santidad a HaShem») y 4 piezas de lino.
                  </p>
                </div>
                <div className="p-5 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-2">
                  <div className="font-mono-tabular text-xs text-[#8DB8FF]">24 TURNOS SEMANALES · 1 CRÓNICAS 24</div>
                  <h4 className="font-bold text-white text-base">Kohanim y Leviim</h4>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                    Los sacerdotes (hijos de Aharón) servían en 24 turnos rotativos de una semana (ej. Zejaryá del turno de Aviyá en Lucas 1:5). Los levitas custodiaban puertas, música y enseñanza.
                  </p>
                </div>
                <div className="p-5 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-2">
                  <div className="font-mono-tabular text-xs text-white">TUMÁ VS. TAHARÁ</div>
                  <h4 className="font-bold text-white text-base">Pureza ritual no es pecado</h4>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                    Estar ritualmente impuro (tumá) por contacto con mortalidad o ciclos naturales era un estado físico temporal para entrar al Templo, no una falta moral. Se revertía mediante inmersión en mikvé y espera.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* PART B: LOS 613 MANDAMIENTOS — TARYAG MITZVOT (TOMOS 07, 08, 09) */}
      <section id="mitzvot" className="py-24 bg-[#141416] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
                TOMOS 07, 08 Y 09 · תַּרְיַ״ג מִצְוֹת (TARYAG MITZVOT)
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Los 613 Mandamientos de la Torá
              </h2>
              <p className="text-[#CFCFCF] text-base leading-relaxed">
                Siguiendo los 14 libros del <span className="italic">Mishné Torá</span> del Rambam (siglo XII), más de la mitad de los mandamientos dependen de un Templo en pie, del sacerdocio activo o de tribunales en la Tierra de Israel. Según el <span className="italic">Hafetz Hayim</span>, hoy son practicables alrededor de <span className="text-white font-semibold font-mono-tabular">271 mandamientos</span> (77 positivos y 194 negativos).
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {[
                { vol: 1 as const, label: 'Tomo 7 · Libros 1–5 (167 vig.)' },
                { vol: 2 as const, label: 'Tomo 8 · Libros 6–8 (22 vig.)' },
                { vol: 3 as const, label: 'Tomo 9 · Libros 9–14 (66 vig.)' },
              ].map((btn) => (
                <button
                  key={btn.vol}
                  type="button"
                  onClick={() => setSelectedVol(btn.vol)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors ${
                    selectedVol === btn.vol
                      ? 'bg-[#3D8BFF] border-[#3D8BFF] text-white'
                      : 'bg-[#0A0A0B] border-white/10 text-[#CFCFCF] hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* 248 + 365 = 613 Infographic Banner matching Brand Sheet */}
          <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 space-y-2">
              <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#3D8BFF]">
                TRADICIÓN RABÍNICA · MAKKOT 23B
              </span>
              <div className="font-display font-extrabold text-6xl sm:text-7xl text-white tracking-tight leading-none">
                613
              </div>
              <p className="text-xs text-[#CFCFCF] leading-relaxed">
                Esta cifra y sus correspondencias vienen de la tradición rabínica: el Talmud (Makkot 23b) la atribuye a Rabí Simlai. No aparece como número en el texto bíblico.
              </p>
            </div>

            <div className="lg:col-span-4 p-5 rounded-lg bg-[#141416] border border-white/10 space-y-1.5">
              <div className="font-display font-extrabold text-4xl text-white">248</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#3D8BFF]">Positivos</div>
              <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                Lo que se debe hacer. Corresponden tradicionalmente a los 248 miembros del cuerpo humano.
              </p>
            </div>

            <div className="lg:col-span-4 p-5 rounded-lg bg-[#141416] border border-white/10 space-y-1.5">
              <div className="font-display font-extrabold text-4xl text-white">365</div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#8DB8FF]">Negativos</div>
              <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                Lo que no se debe hacer. Corresponden tradicionalmente a los 365 días del año solar.
              </p>
            </div>
          </div>

          {/* Rambam 14 Books Vigency Visualizer */}
          <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono-tabular text-white uppercase tracking-wider">
                Desglose por libro del Rambam · Total vs. Vigentes hoy sin Templo
              </span>
              <div className="flex items-center gap-4 text-xs text-[#CFCFCF]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#3D8BFF]" /> Vigentes hoy
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-white/15" /> Templo / Tierra / Tribunal
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBooks.map((book) => {
                const pct = Math.round((book.vigentes / book.total) * 100);
                return (
                  <motion.div
                    key={book.bookNum}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="p-4 rounded-lg bg-[#141416] border border-white/10 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono-tabular text-[11px] text-[#3D8BFF]">
                          LIBRO {book.bookNum} · #{book.range}
                        </span>
                        <h3 className="font-bold text-white text-base">{book.name}</h3>
                      </div>
                      <span className="font-hebrew text-sm text-[#8DB8FF]" dir="rtl">
                        {book.hebrew}
                      </span>
                    </div>

                    <p className="text-xs text-[#CFCFCF] leading-relaxed min-h-[34px]">{book.tema}</p>

                    <div className="space-y-1.5">
                      <div className="flex justify-between font-mono-tabular text-xs">
                        <span className="text-[#8DB8FF]">{book.vigentes} vigentes ({pct}%)</span>
                        <span className="text-[#CFCFCF]/75">{book.total} total</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#3D8BFF] rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(pct, book.vigentes > 0 ? 4 : 0)}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Interactive Mitzvot Explorer */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#3D8BFF]" />
                Ejemplos prácticos de los 613 mandamientos por vigencia
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {(['Todos', 'Vigente hoy', 'Depende del Templo', 'Tierra de Israel / Tribunal'] as const).map(
                  (filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setVigencyFilter(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                        vigencyFilter === filter
                          ? 'bg-[#3D8BFF] border-[#3D8BFF] text-white'
                          : 'bg-[#0A0A0B] border-white/10 text-[#CFCFCF] hover:text-white'
                      }`}
                    >
                      {filter}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMitzvot.map((m) => (
                <div
                  key={m.id}
                  className="p-5 rounded-lg bg-[#0A0A0B] border border-white/10 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className={m.type === 'Positivo' ? 'text-[#3D8BFF]' : 'text-[#8DB8FF]'}>
                        #{m.id} · {m.type.toUpperCase()}
                      </span>
                      <span className="text-[#CFCFCF]/75">{m.torahRef}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm sm:text-base leading-snug">
                      {m.title}
                    </h4>
                    <div className="font-hebrew text-sm text-[#8DB8FF]" dir="rtl">
                      {m.hebrew}
                    </div>
                    <p className="text-xs text-[#CFCFCF] leading-relaxed">{m.explanation}</p>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tabular">
                    <span className="text-[#CFCFCF]/75">{m.bookName}</span>
                    <span className="text-[#3D8BFF]">{m.vigency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
