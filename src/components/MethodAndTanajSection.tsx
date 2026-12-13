import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, BookMarked, ScrollText, Search } from 'lucide-react';
import {
  EPISTEMOLOGICAL_SOURCES,
  PARDES_LEVELS,
  TANAJ_DIVISIONS,
  TEXTUAL_WITNESSES,
} from '../data/methodAndVolumes';

export default function MethodAndTanajSection() {
  const [activeSourceId, setActiveSourceId] = useState(EPISTEMOLOGICAL_SOURCES[0].id);
  const [activePardesIdx, setActivePardesIdx] = useState(0);
  const [activeTanajTab, setActiveTanajTab] = useState<'canon' | 'testigos'>('canon');

  const selectedSource =
    EPISTEMOLOGICAL_SOURCES.find((s) => s.id === activeSourceId) ?? EPISTEMOLOGICAL_SOURCES[0];
  const selectedPardes = PARDES_LEVELS[activePardesIdx];

  return (
    <section id="metodo" className="py-24 bg-[#141416] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl space-y-3"
        >
          <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
            TOMO 01 · METODOLOGÍA Y ANATOMÍA DEL TANAJ
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Cómo distinguir autoridad bíblica, historia y tradición sin confusión
          </h2>
          <p className="text-[#CFCFCF] text-base leading-relaxed">
            Para el estudiante principiante, el mayor obstáculo no es la falta de información, sino mezclar versículos directos con costumbres medievales o teorías tardías. Todo el programa clasifica cada afirmación en cuatro niveles transparentes.
          </p>
        </motion.div>

        {/* Interactive 4 Epistemological Source Labels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {EPISTEMOLOGICAL_SOURCES.map((source) => {
              const isActive = source.id === activeSourceId;
              return (
                <button
                  key={source.id}
                  type="button"
                  onClick={() => setActiveSourceId(source.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0A0A0B] border-[#3D8BFF] shadow-lg'
                      : 'bg-[#0A0A0B]/70 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: source.accentColor }}
                      />
                      <span className="font-semibold text-sm sm:text-base text-white">
                        {source.label}
                      </span>
                    </div>
                    <span className="font-hebrew text-sm text-[#8DB8FF]" dir="rtl">
                      {source.hebrew}
                    </span>
                  </div>
                  <p className="text-xs text-[#CFCFCF] mt-1.5 pl-5">{source.role}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#0A0A0B] border border-white/10 rounded-xl p-6 sm:p-8 min-h-[290px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSource.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#3D8BFF]">
                      {selectedSource.authorityLevel}
                    </p>
                    <h3 className="text-2xl font-bold text-white mt-1">
                      {selectedSource.label}
                    </h3>
                  </div>
                  <ShieldCheck className="w-7 h-7 text-[#3D8BFF] shrink-0" />
                </div>

                <p className="text-[#CFCFCF] leading-relaxed text-sm sm:text-base">
                  {selectedSource.description}
                </p>

                <div className="bg-[#141416] border border-white/10 rounded-lg p-4 space-y-1.5">
                  <div className="font-mono-tabular text-xs text-[#8DB8FF]">
                    Ejemplo real · {selectedSource.exampleCitation}
                  </div>
                  <p className="text-sm text-white leading-relaxed">
                    {selectedSource.exampleText}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Dual Interactive Grid: PaRDeS + Tanaj Canon/Witnesses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* PaRDeS Explorer */}
          <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 sm:p-7 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#3D8BFF]">
                  HERMENÉUTICA HEBREA · פַּרְדֵּס
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  Los 4 niveles del método PaRDeS
                </h3>
              </div>
              <Search className="w-5 h-5 text-[#3D8BFF] shrink-0 mt-1" />
            </div>

            <div className="grid grid-cols-4 gap-2">
              {PARDES_LEVELS.map((lvl, idx) => (
                <button
                  key={lvl.letter}
                  type="button"
                  onClick={() => setActivePardesIdx(idx)}
                  className={`py-2.5 px-2 rounded-lg border text-center transition-colors ${
                    activePardesIdx === idx
                      ? 'bg-[#3D8BFF]/15 border-[#3D8BFF] text-white'
                      : 'bg-[#141416] border-white/10 text-[#CFCFCF] hover:text-white'
                  }`}
                >
                  <div className="font-mono-tabular text-lg font-bold text-[#8DB8FF]">
                    {lvl.letter}
                  </div>
                  <div className="font-hebrew text-xs mt-0.5" dir="rtl">
                    {lvl.hebrew}
                  </div>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPardes.letter}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-3 bg-[#141416] border border-white/10 rounded-lg p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-semibold text-white text-lg">
                    {selectedPardes.name}
                  </h4>
                  <span className="font-mono-tabular text-xs text-[#3D8BFF]">
                    {selectedPardes.meaning}
                  </span>
                </div>
                <p className="text-sm text-[#CFCFCF] leading-relaxed">
                  {selectedPardes.description}
                </p>
                <p className="text-xs text-[#8DB8FF] pt-2 border-t border-white/10">
                  Caso práctico: {selectedPardes.example}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tanaj 24 Books & Textual Witnesses */}
          <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#3D8BFF]">
                  24 ROLLOS HEBREOS = 39 LIBROS TRADICIONALES
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                  Estructura del Tanaj y testigos textuales
                </h3>
              </div>

              <div className="inline-flex rounded-lg bg-[#141416] p-1 border border-white/10">
                <button
                  type="button"
                  onClick={() => setActiveTanajTab('canon')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    activeTanajTab === 'canon'
                      ? 'bg-[#3D8BFF] text-white'
                      : 'text-[#CFCFCF] hover:text-white'
                  }`}
                >
                  3 Divisiones
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTanajTab('testigos')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    activeTanajTab === 'testigos'
                      ? 'bg-[#3D8BFF] text-white'
                      : 'text-[#CFCFCF] hover:text-white'
                  }`}
                >
                  Manuscritos
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeTanajTab === 'canon' ? (
                <motion.div
                  key="canon"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {TANAJ_DIVISIONS.map((div) => (
                    <div
                      key={div.id}
                      className="p-4 rounded-lg bg-[#141416] border border-white/10 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-white text-sm sm:text-base flex items-center gap-2">
                          <BookMarked className="w-4 h-4 text-[#3D8BFF]" />
                          {div.name}
                        </span>
                        <span className="font-mono-tabular text-xs text-[#8DB8FF]">
                          {div.chapters}
                        </span>
                      </div>
                      <p className="text-xs text-white/90">
                        {div.books.join(' · ')}
                      </p>
                      <p className="text-xs text-[#CFCFCF]">{div.note}</p>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="testigos"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {TEXTUAL_WITNESSES.map((w) => (
                    <div
                      key={w.name}
                      className="p-4 rounded-lg bg-[#141416] border border-white/10 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-white text-sm flex items-center gap-2">
                          <ScrollText className="w-4 h-4 text-[#3D8BFF]" />
                          {w.name}
                        </span>
                        <span className="font-mono-tabular text-xs text-[#8DB8FF]">
                          {w.date}
                        </span>
                      </div>
                      <p className="text-xs text-[#CFCFCF]/75">{w.origin}</p>
                      <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed pt-1">
                        {w.significance}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
