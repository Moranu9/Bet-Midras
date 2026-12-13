import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Languages, Sparkles, Clock, HeartHandshake } from 'lucide-react';
import {
  TRANSLITERATION_RULE,
  HEBREW_ALPHABET,
  SHORESH_ROOTS,
  GUEMATRIA_EXAMPLES,
  SHABAT_MELAJOT_GROUPS,
  SHABAT_NORMS,
  SHABAT_BRIT_PASSAGES,
  DIVINE_NAMES,
} from '../data/languageAndNames';

type LabTab = 'alefbet' | 'shoresh' | 'shabat' | 'nombres';

export default function AlefBetLabSection() {
  const [activeTab, setActiveTab] = useState<LabTab>('alefbet');
  const [selectedLetterOrder, setSelectedLetterOrder] = useState(1);
  const [selectedRootIdx, setSelectedRootIdx] = useState(0);
  const [selectedNameId, setSelectedNameId] = useState(DIVINE_NAMES[0].id);

  const selectedLetter =
    HEBREW_ALPHABET.find((l) => l.order === selectedLetterOrder) ?? HEBREW_ALPHABET[0];
  const selectedRoot = SHORESH_ROOTS[selectedRootIdx];
  const selectedName =
    DIVINE_NAMES.find((n) => n.id === selectedNameId) ?? DIVINE_NAMES[0];

  return (
    <section id="alef-bet" className="py-24 bg-[#0A0A0B] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
              TOMO 02 · LENGUA, SHABAT Y NOMBRES DE HASHEM
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Laboratorio interactivo del Alef-Bet, raíces y descanso sabático
            </h2>
            <p className="text-[#CFCFCF] text-base leading-relaxed">
              El hebreo se lee de derecha a izquierda mediante 22 consonantes que también funcionan como números (Guematria). Comprender su arquitectura de raíces de tres letras (Shóresh) transforma cómo se leen términos como Shalom, Korbán o Torá.
            </p>

            <div className="p-3.5 rounded-lg bg-[#141416] border border-[#3D8BFF]/30 space-y-1">
              <div className="font-mono-tabular text-xs text-[#3D8BFF]">
                {TRANSLITERATION_RULE.title}
              </div>
              <p className="text-xs text-[#CFCFCF] leading-relaxed">
                {TRANSLITERATION_RULE.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                { id: 'alefbet' as const, label: '22 Consonantes y Guematria', icon: Languages },
                { id: 'shoresh' as const, label: 'Raíces Shóresh y Guematria', icon: Sparkles },
                { id: 'shabat' as const, label: 'Shabat y 39 Melajot', icon: Clock },
                { id: 'nombres' as const, label: 'Nombres de HaShem', icon: HeartHandshake },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors ${
                      active
                        ? 'bg-[#3D8BFF] border-[#3D8BFF] text-white'
                        : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:text-white hover:border-white/25'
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
                  src="/src/assets/images/alef_bet_manuscript_1796728676208.jpg"
                  alt="Bloques metálicos fresados con letras proto-sinaíticas y hebreas cuadradas junto a pergamino antiguo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CFCFCF]">
                <span>Evolución: Proto-sinaítico → Paleohebreo → Ashurit cuadrada</span>
                <span className="font-mono-tabular text-[#3D8BFF]">R ← L</span>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'alefbet' && (
            <motion.div
              key="alefbet"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#141416] border border-white/10 rounded-xl p-6"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#CFCFCF]">
                  <span>Haz clic en cualquier consonante para inspeccionar sonido, origen y Sofit</span>
                  <span className="font-mono-tabular text-[#8DB8FF]">22 letras · 5 finales</span>
                </div>
                <div className="grid grid-cols-6 sm:grid-cols-8 gap-2" dir="rtl">
                  {HEBREW_ALPHABET.map((item) => {
                    const isSelected = item.order === selectedLetterOrder;
                    return (
                      <button
                        key={item.order}
                        type="button"
                        onClick={() => setSelectedLetterOrder(item.order)}
                        className={`p-2.5 rounded-lg border text-center transition-all ${
                          isSelected
                            ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] shadow-md scale-[1.03]'
                            : 'bg-[#0A0A0B] border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="font-hebrew text-2xl font-bold text-white">
                          {item.letter}
                        </div>
                        <div className="font-mono-tabular text-[10px] text-[#8DB8FF] mt-0.5" dir="ltr">
                          {item.gematria}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0A0A0B] border border-white/10 rounded-xl p-6 flex flex-col justify-between space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono-tabular text-xs text-[#3D8BFF]">
                      CONSONANTE #{String(selectedLetter.order).padStart(2, '0')} · VALOR {selectedLetter.gematria}
                    </p>
                    <h3 className="text-2xl font-bold text-white mt-1">
                      {selectedLetter.name}
                    </h3>
                    <p className="text-xs text-[#CFCFCF] mt-0.5">
                      Transliteración: <span className="font-mono-tabular text-white">{selectedLetter.translit}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-hebrew text-5xl font-bold text-white" dir="rtl">
                      {selectedLetter.letter}
                    </span>
                    {selectedLetter.sofit && (
                      <div className="text-center pl-3 border-l border-white/15">
                        <span className="font-hebrew text-3xl text-[#3D8BFF]" dir="rtl">
                          {selectedLetter.sofit}
                        </span>
                        <div className="font-mono-tabular text-[10px] text-[#CFCFCF]">
                          Sofit ({selectedLetter.sofitGematria})
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-[#CFCFCF]/75 block text-xs uppercase tracking-wider">Pronunciación guía</span>
                    <span className="text-white font-medium">{selectedLetter.sound}</span>
                  </div>
                  <div>
                    <span className="text-[#CFCFCF]/75 block text-xs uppercase tracking-wider">Significado pictográfico antiguo</span>
                    <span className="text-[#CFCFCF]">{selectedLetter.originPictograph}</span>
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <span className="text-[#CFCFCF]/75 block text-xs uppercase tracking-wider mb-1">Ejemplo bíblico</span>
                    <span className="font-hebrew text-base text-[#8DB8FF]">{selectedLetter.rootExample}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'shoresh' && (
            <motion.div
              key="shoresh"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6 bg-[#141416] border border-white/10 rounded-xl p-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-2 max-h-[380px] overflow-y-auto pr-1">
                  {SHORESH_ROOTS.map((r, idx) => (
                    <button
                      key={r.translit}
                      type="button"
                      onClick={() => setSelectedRootIdx(idx)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center justify-between ${
                        selectedRootIdx === idx
                          ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] text-white'
                          : 'bg-[#0A0A0B] border-white/10 text-[#CFCFCF] hover:border-white/25'
                      }`}
                    >
                      <span className="font-mono-tabular text-sm font-semibold">{r.translit}</span>
                      <span className="font-hebrew text-xl text-[#8DB8FF]" dir="rtl">
                        {r.root}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-8 bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <span className="font-mono-tabular text-xs text-[#3D8BFF] uppercase tracking-wider">
                        Raíz triconsonántica (Shóresh · Selección de 25 raíces clave)
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                        {selectedRoot.coreMeaning}
                      </h3>
                    </div>
                    <span className="font-hebrew text-3xl text-white font-bold" dir="rtl">
                      {selectedRoot.root}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedRoot.derivatives.map((d) => (
                      <div
                        key={d.translit}
                        className="p-3.5 rounded-lg bg-[#141416] border border-white/10 space-y-1"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-white text-sm">{d.translit}</span>
                          <span className="font-hebrew text-lg text-[#8DB8FF]" dir="rtl">
                            {d.word}
                          </span>
                        </div>
                        <p className="text-xs text-[#CFCFCF]">{d.meaning}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs font-mono-tabular text-[#8DB8FF] pt-1">
                    Referencia bíblica: {selectedRoot.biblicalVerse}
                  </p>
                </div>
              </div>

              <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs text-[#3D8BFF] uppercase tracking-wider">
                    GUEMATRIA · PIRKÉ AVOT 3:18 («POSTRES DE LA SABIDURÍA»)
                  </span>
                  <span className="text-xs text-[#CFCFCF]/75">
                    Tradición rabínica: recurso mnemotécnico, no prueba teológica
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {GUEMATRIA_EXAMPLES.map((g) => (
                    <div key={g.expression} className="p-3.5 rounded-lg bg-[#141416] border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-hebrew text-base text-[#8DB8FF]" dir="rtl">{g.hebrew}</span>
                        <span className="font-mono-tabular text-xs text-[#3D8BFF] font-bold">{g.value}</span>
                      </div>
                      <div className="text-xs font-semibold text-white">{g.expression}</div>
                      <p className="text-[11px] text-[#CFCFCF] leading-relaxed">{g.explanation}</p>
                      {g.caution && (
                        <p className="text-[11px] text-[#8DB8FF] pt-1 border-t border-white/10">
                          {g.caution}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'shabat' && (
            <motion.div
              key="shabat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-[#141416] border border-white/10 rounded-xl p-6 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-1.5">
                  <div className="font-mono-tabular text-xs text-[#3D8BFF]">ZAJOR · זָכוֹר (Shemot 20:8)</div>
                  <h4 className="font-semibold text-white">Recordar activamente</h4>
                  <p className="text-xs text-[#CFCFCF] leading-relaxed">
                    Santificar el Shabat desde la puesta del sol del viernes con velas, Kidush sobre la copa y dos panes (Léhem Mishné).
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-1.5">
                  <div className="font-mono-tabular text-xs text-[#8DB8FF]">SHAMOR · שָׁמוֹר (Devarim 5:12)</div>
                  <h4 className="font-semibold text-white">Guardar de las 39 Melajot</h4>
                  <p className="text-xs text-[#CFCFCF] leading-relaxed">
                    Cesar las 39 categorías de labor constructiva (Mishná Shabat 7:2) agrupadas en 5 bloques derivados de la obra del Mishkán.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-1.5">
                  <div className="font-mono-tabular text-xs text-white">PIKUAH NEFESH · פִּקּוּחַ נֶפֶשׁ</div>
                  <h4 className="font-semibold text-white">La vida prevalece siempre</h4>
                  <p className="text-xs text-[#CFCFCF] leading-relaxed">
                    Principio compartido por los sabios (Yoma 85b) y Yeshúa: salvar o sanar una vida humana anula restricciones sabáticas (Vayikrá 18:5).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {SHABAT_MELAJOT_GROUPS.map((g) => (
                  <div
                    key={g.group}
                    className="p-4 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm text-white">{g.group}</span>
                        <span className="font-mono-tabular text-xs text-[#3D8BFF] shrink-0">{g.count}</span>
                      </div>
                      <p className="text-xs text-[#CFCFCF] leading-relaxed">{g.examples}</p>
                    </div>
                    <p className="text-[11px] text-[#CFCFCF]/75 pt-2 border-t border-white/10">
                      {g.mishkanConnection}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 p-4 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-3">
                  <div className="font-mono-tabular text-xs text-[#8DB8FF] uppercase tracking-wider">
                    5 CONCEPTOS HALÁJICOS DEL SHABAT (TRADICIÓN RABÍNICA)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SHABAT_NORMS.map((n) => (
                      <div key={n.term} className="p-3 rounded bg-[#141416] border border-white/10 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-white">{n.term}</span>
                          {n.hebrew && <span className="font-hebrew text-xs text-[#8DB8FF]" dir="rtl">{n.hebrew}</span>}
                        </div>
                        <p className="text-[11px] text-[#CFCFCF] leading-relaxed">{n.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 p-4 rounded-lg bg-[#0A0A0B] border border-white/10 space-y-3">
                  <div className="font-mono-tabular text-xs text-[#3D8BFF] uppercase tracking-wider">
                    PASAJES DEBATIDOS EN LA BRIT HADASHÁ
                  </div>
                  <div className="space-y-2.5">
                    {SHABAT_BRIT_PASSAGES.map((p) => (
                      <div key={p.ref} className="text-xs text-[#CFCFCF] leading-relaxed border-b border-white/10 last:border-b-0 pb-2 last:pb-0">
                        <span className="font-mono-tabular text-white font-semibold">{p.ref}: </span>
                        {p.summary}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'nombres' && (
            <motion.div
              key="nombres"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#141416] border border-white/10 rounded-xl p-6"
            >
              <div className="lg:col-span-5 space-y-2">
                {DIVINE_NAMES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedNameId(item.id)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                      selectedNameId === item.id
                        ? 'bg-[#3D8BFF]/20 border-[#3D8BFF] text-white'
                        : 'bg-[#0A0A0B] border-white/10 text-[#CFCFCF] hover:border-white/25'
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.translit}</span>
                    <span className="font-hebrew text-lg text-[#8DB8FF] shrink-0" dir="rtl">
                      {item.hebrew}
                    </span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7 bg-[#0A0A0B] border border-white/10 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <div className="font-mono-tabular text-xs text-[#3D8BFF]">{selectedName.biblicalRef}</div>
                    <h3 className="text-2xl font-bold text-white mt-1">{selectedName.translit}</h3>
                  </div>
                  <div className="font-hebrew text-3xl text-white font-bold" dir="rtl">
                    {selectedName.hebrew}
                  </div>
                </div>
                <p className="text-sm font-medium text-[#8DB8FF]">{selectedName.meaning}</p>
                <p className="text-sm text-[#CFCFCF] leading-relaxed">{selectedName.detail}</p>
                <div className="text-xs font-mono-tabular text-[#CFCFCF]/75 pt-2 border-t border-white/10">
                  Frecuencia / Uso: {selectedName.usage}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
