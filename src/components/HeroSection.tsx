import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HEBREW_NAMING_PAIRS } from '../data/methodAndVolumes';
import { CircuitPatternOverlay, MenorahSymbol } from './BrandMark';

export default function HeroSection() {
  const [selectedPairIdx, setSelectedPairIdx] = useState(0);
  const currentPair = HEBREW_NAMING_PAIRS[selectedPairIdx];

  return (
    <section
      id="inicio"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#0A0A0B] tech-grid-bg border-b border-white/10"
    >
      <CircuitPatternOverlay />

      {/* Subtle Single Cobalt Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[520px] h-[520px] rounded-full bg-[#3D8BFF]/10 blur-[150px]"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Matches 'SITIO WEB' Preview Structure */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Unboxed Eyebrow with single cobalt dot */}
            <div className="flex items-center gap-2.5 text-xs text-[#CFCFCF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3D8BFF] shrink-0" />
              <span>Plataforma de estudio · Perspectiva judía mesiánica · 31.7683° N · 35.2137° E</span>
            </div>

            {/* Monumental Cardo Bold Hebrew Wordmark per Brand Sheet */}
            <div className="space-y-2">
              <div className="flex items-center gap-5">
                <div
                  className="font-hebrew font-bold text-6xl sm:text-7xl lg:text-[5.25rem] text-white leading-none tracking-tight"
                  dir="rtl"
                >
                  מוֹרֵנוּ
                </div>
                <MenorahSymbol className="w-9 h-9 text-white/85 shrink-0 hidden sm:block" />
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.12] text-white pt-1">
                Estudia la Torá desde sus{' '}
                <span className="text-[#3D8BFF]">raíces hebreas</span>
              </h1>
            </div>

            <p className="text-base text-[#CFCFCF] leading-relaxed max-w-xl">
              Un solo acento sobre negro — inspirado en el hilo azul <span className="text-[#8DB8FF] font-medium">tejélet</span> del tzitzit (Números 15:38). Domina el Alef-Bet, el contexto del Segundo Templo, el Mishkán, los 613 mandamientos y las 54 parashot separando siempre escritura, historia y tradición.
            </p>

            {/* Primary & Secondary Actions matching SITIO WEB preview */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#metodo"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#3D8BFF] hover:bg-[#579BFF] text-white text-sm font-semibold rounded-md transition-colors"
              >
                <span>Explorar el centro</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#catalogo"
                className="inline-flex items-center justify-center px-6 py-3 bg-[#141416] hover:bg-[#1C1C21] text-white text-sm font-medium border border-white/15 rounded-md transition-colors"
              >
                Biblioteca (11 Tomos)
              </a>
            </div>

            {/* Clean 3-Stat Bar matching SITIO WEB preview */}
            <div className="grid grid-cols-3 gap-5 pt-6 border-t border-white/10 max-w-lg">
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-white">613</div>
                <div className="text-xs text-[#CFCFCF] mt-0.5">mandamientos explicados</div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-[#3D8BFF]">4</div>
                <div className="text-xs text-[#CFCFCF] mt-0.5">categorías de fuente</div>
              </div>
              <div>
                <div className="font-hebrew text-2xl font-bold text-[#8DB8FF]" dir="rtl">
                  עִבְרִית
                </div>
                <div className="text-xs text-[#CFCFCF] mt-0.5">hebreo con fonética</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual + Interactive Naming Decoder */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#141416]">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0A0B]">
                <img
                  src="/src/assets/images/hero_hebrew_architecture_1796728674188.jpg"
                  alt="Rollo de la Torá sobre mesa de estudio arquitectónica con prismas ópticos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 sm:p-6 bg-[#141416] border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#8DB8FF]">
                    Hebreo con niqud · {currentPair.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {HEBREW_NAMING_PAIRS.map((pair, idx) => (
                      <button
                        key={pair.translit}
                        type="button"
                        onClick={() => setSelectedPairIdx(idx)}
                        className={`px-2 py-1 text-[11px] font-mono-tabular rounded transition-colors ${
                          selectedPairIdx === idx
                            ? 'bg-[#3D8BFF] text-white'
                            : 'bg-[#0A0A0B] text-[#CFCFCF] hover:text-white border border-white/10'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPair.translit}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2"
                  >
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-hebrew text-2xl sm:text-3xl font-bold text-white" dir="rtl">
                        {currentPair.hebrew}
                      </span>
                      <span className="text-lg sm:text-xl font-bold text-[#8DB8FF]">
                        {currentPair.translit}
                      </span>
                      <span className="text-sm font-mono-tabular text-[#CFCFCF]">
                        ({currentPair.spanishRef})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
                      {currentPair.explanation}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
