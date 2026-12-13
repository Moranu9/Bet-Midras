import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Calendar, Scale, Users } from 'lucide-react';
import {
  HISTORICAL_ERAS,
  BIBLICAL_COVENANTS,
  FIRST_CENTURY_GROUPS,
  MOADIM_FEASTS,
  MESSIANIC_PROPHECIES,
} from '../data/historyAndContext';

type HistorySubModule = 'cronologia' | 'pactos-grupos' | 'moadim' | 'profecias';

export default function HistoryAndYeshuaSection() {
  const [subModule, setSubModule] = useState<HistorySubModule>('cronologia');
  const [activeEraId, setActiveEraId] = useState(HISTORICAL_ERAS[0].id);
  const [activeMoedId, setActiveMoedId] = useState(MOADIM_FEASTS[0].id);

  const selectedEra = HISTORICAL_ERAS.find((e) => e.id === activeEraId) ?? HISTORICAL_ERAS[0];
  const selectedMoed = MOADIM_FEASTS.find((m) => m.id === activeMoedId) ?? MOADIM_FEASTS[0];

  return (
    <section id="historia" className="py-24 bg-[#141416] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0B]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/src/assets/images/second_temple_model_1796728676683.jpg"
                  alt="Maqueta arquitectónica del Segundo Templo de Yerushaláyim sobre pizarra oscura"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CFCFCF]">
                <span>Segundo Templo · De Zerubavel (516 a.e.c.) a la ampliación herodiana</span>
                <span className="font-mono-tabular text-[#3D8BFF]">70 e.c.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
              TOMOS 03, 04 Y 05 · HISTORIA, SEGUNDO TEMPLO Y YESHÚA
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              De Bereshit al judaísmo del siglo I y el contexto real de Yeshúa
            </h2>
            <p className="text-[#CFCFCF] text-base leading-relaxed">
              Los cuatro siglos entre Malají y el Nuevo Pacto no fueron un «silencio vacío»: allí nacieron las sinagogas, los Rollos del Mar Muerto, el helenismo, Hanuká y las escuelas de Hilel y Shamai donde caminó Yeshúa (יֵשׁוּעַ) como rabí observante.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {[
                { id: 'cronologia' as const, label: '22 Etapas', icon: Compass },
                { id: 'pactos-grupos' as const, label: 'Pactos y Siglo I', icon: Users },
                { id: 'moadim' as const, label: '7 Fiestas (Moadim)', icon: Calendar },
                { id: 'profecias' as const, label: 'Profecías', icon: Scale },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = subModule === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSubModule(tab.id)}
                    className={`flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold rounded-md border transition-colors ${
                      active
                        ? 'bg-[#3D8BFF] border-[#3D8BFF] text-white'
                        : 'bg-[#0A0A0B] border-white/10 text-[#CFCFCF] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {subModule === 'cronologia' && (
            <motion.div
              key="cronologia"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-6"
            >
              <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
                {HISTORICAL_ERAS.map((era) => (
                  <button
                    key={era.id}
                    type="button"
                    onClick={() => setActiveEraId(era.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
                      activeEraId === era.id
                        ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] text-white'
                        : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:text-white'
                    }`}
                  >
                    {era.eraLabel}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedEra.stages.map((st) => (
                  <div
                    key={st.step}
                    className="p-5 rounded-lg bg-[#141416] border border-white/10 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tabular text-xs text-[#3D8BFF]">
                        ETAPA {st.step}
                      </span>
                      {st.hebrew && (
                        <span className="font-hebrew text-sm text-[#8DB8FF]" dir="rtl">
                          {st.hebrew}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-white text-base sm:text-lg leading-snug">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                      {st.summary}
                    </p>
                    <div className="font-mono-tabular text-[11px] text-[#CFCFCF]/75 pt-2 border-t border-white/10">
                      Fuente: {st.ref}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {subModule === 'pactos-grupos' && (
            <motion.div
              key="pactos-grupos"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="space-y-8"
            >
              <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">Los 5 grandes pactos bíblicos progresivos</h3>
                  <span className="font-mono-tabular text-xs text-[#3D8BFF]">CONTINUIDAD DE PACTO</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {BIBLICAL_COVENANTS.map((cov) => (
                    <div
                      key={cov.number}
                      className="p-4 rounded-lg bg-[#141416] border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono-tabular text-[#3D8BFF]">0{cov.number}</span>
                        <span className="font-hebrew text-[#8DB8FF]" dir="rtl">{cov.hebrew}</span>
                      </div>
                      <h4 className="font-bold text-white text-sm">{cov.name}</h4>
                      <p className="text-xs text-[#CFCFCF] leading-relaxed">{cov.corePromise}</p>
                      <div className="text-[11px] font-mono-tabular text-[#CFCFCF]/75 pt-2 border-t border-white/10">
                        Señal: {cov.sign} · {cov.ref}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-4">
                <h3 className="text-xl font-bold text-white">Corrientes del judaísmo en el siglo I</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {FIRST_CENTURY_GROUPS.map((grp) => (
                    <div
                      key={grp.name}
                      className="p-5 rounded-lg bg-[#141416] border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-white text-base">{grp.name}</h4>
                        <span className="font-hebrew text-base text-[#8DB8FF]" dir="rtl">{grp.hebrew}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#CFCFCF]">{grp.identity}</p>
                      <p className="text-xs text-[#8DB8FF]">
                        <span className="text-[#CFCFCF]/75">Escrituras:</span> {grp.scriptures}
                      </p>
                      <p className="text-xs text-[#CFCFCF]/80 pt-1 border-t border-white/10">
                        Relación con Yeshúa: {grp.relationToYeshua}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {subModule === 'moadim' && (
            <motion.div
              key="moadim"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0A0A0B] border border-white/10 rounded-xl p-6"
            >
              <div className="lg:col-span-5 space-y-2">
                {MOADIM_FEASTS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMoedId(m.id)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                      activeMoedId === m.id
                        ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] text-white'
                        : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-sm">{m.name}</div>
                      <div className="font-mono-tabular text-[11px] text-[#CFCFCF]/75">
                        {m.season} · {m.calendarDate}
                      </div>
                    </div>
                    <span className="font-hebrew text-base text-[#8DB8FF] shrink-0" dir="rtl">
                      {m.hebrew}
                    </span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7 bg-[#141416] border border-white/10 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <div className="font-mono-tabular text-xs text-[#3D8BFF]">
                      {selectedMoed.torahRef} {selectedMoed.pilgrimage ? '· Fiesta de peregrinaje (Shalosh Regalim)' : ''}
                    </div>
                    <h3 className="text-2xl font-bold text-white mt-1">{selectedMoed.name}</h3>
                  </div>
                  <span className="font-hebrew text-2xl text-white" dir="rtl">
                    {selectedMoed.hebrew}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#CFCFCF]/75 block mb-1">
                      Texto bíblico y sentido histórico
                    </span>
                    <p className="text-sm text-white leading-relaxed">
                      {selectedMoed.historicalMeaning}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10">
                    <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#8DB8FF] block mb-1">
                      Interpretación teológica comparada
                    </span>
                    <p className="text-sm text-[#CFCFCF] leading-relaxed">
                      {selectedMoed.theologicalReadings}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {subModule === 'profecias' && (
            <motion.div
              key="profecias"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Matriz comparada de profecías mesiánicas</h3>
                  <p className="text-xs text-[#CFCFCF] mt-1">
                    Lecturas presentadas lado a lado: texto del Tanaj, fuentes judías clásicas y aplicación de la Brit Hadashá.
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-[#3D8BFF]">TRANSPARENCIA HERMENÉUTICA</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-mono-tabular uppercase text-[#CFCFCF]">
                      <th className="py-3 pr-4">Pasaje Tanaj</th>
                      <th className="py-3 pr-4">Lectura judía / Targum / Talmud</th>
                      <th className="py-3">Lectura Brit Hadashá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {MESSIANIC_PROPHECIES.map((p) => (
                      <tr key={p.tanajRef} className="align-top">
                        <td className="py-4 pr-4 min-w-[210px]">
                          <div className="font-semibold text-white">{p.theme}</div>
                          <div className="font-mono-tabular text-xs text-[#3D8BFF] mt-0.5">{p.tanajRef}</div>
                          <div className="text-xs text-[#CFCFCF]/80 mt-1 italic">{p.tanajText}</div>
                        </td>
                        <td className="py-4 pr-4 text-xs sm:text-sm text-[#CFCFCF] leading-relaxed min-w-[240px]">
                          {p.jewishReading}
                        </td>
                        <td className="py-4 text-xs sm:text-sm text-[#8DB8FF] leading-relaxed min-w-[240px]">
                          {p.britHadashaReading}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
