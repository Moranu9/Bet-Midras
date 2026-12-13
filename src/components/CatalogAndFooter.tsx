import { ArrowUpRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_VOLUMES } from '../data/methodAndVolumes';
import { BEGINNER_GLOSSARY } from '../data/mishkanMitzvotParashot';
import { MenorahSymbol, MorenuWordmark } from './BrandMark';

export default function CatalogAndFooter() {
  return (
    <>
      {/* 11 VOLUMES CATALOG & BEGINNER GLOSSARY */}
      <section id="catalogo" className="py-24 bg-[#141416] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#3D8BFF]">
              BIBLIOTECA CURRICULAR · 11 TOMOS · 400 PÁGINAS SINTETIZADAS
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Los 11 Tomos de la serie MORENU
            </h2>
            <p className="text-[#CFCFCF] text-base leading-relaxed">
              Navega directamente por cada volumen de estudio o repasa los términos hebreos esenciales en el glosario de bolsillo para estudiantes principiantes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ALL_VOLUMES.map((vol) => (
              <motion.a
                key={vol.number}
                href={`#${vol.targetSectionId}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3 }}
                className="group p-5 rounded-xl bg-[#0A0A0B] border border-white/10 hover:border-[#3D8BFF] transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs text-[#3D8BFF] font-semibold">
                      TOMO {String(vol.number).padStart(2, '0')} · {vol.pages} PP.
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#CFCFCF]/60 group-hover:text-[#3D8BFF] transition-colors" />
                  </div>
                  <h3 className="font-bold text-white text-base sm:text-lg leading-snug group-hover:text-[#8DB8FF] transition-colors">
                    {vol.title}
                  </h3>
                  <div className="font-hebrew text-sm text-[#8DB8FF]" dir="rtl">
                    {vol.hebrewTitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">{vol.summary}</p>
                </div>

                <div className="pt-3 border-t border-white/10 text-[11px] text-[#CFCFCF]/80 space-y-1">
                  {vol.highlights.map((h) => (
                    <div key={h}>· {h}</div>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>

          {/* Pocket Glossary */}
          <div className="bg-[#0A0A0B] border border-white/10 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-[#3D8BFF]" />
                <h3 className="text-xl font-bold text-white">Glosario esencial hebreo-español</h3>
              </div>
              <span className="font-mono-tabular text-xs text-[#8DB8FF]">REFERENCIA RÁPIDA</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BEGINNER_GLOSSARY.map((item) => (
                <div
                  key={item.term}
                  className="p-4 rounded-lg bg-[#141416] border border-white/10 space-y-1"
                >
                  <div className="font-semibold text-[#8DB8FF] text-sm">{item.term}</div>
                  <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">{item.def}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Sheet Signature Footer */}
      <footer className="py-12 bg-[#0A0A0B]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <MorenuWordmark compact />
              <MenorahSymbol className="w-6 h-6 text-white/85" />
            </div>
            <p className="text-xs text-[#CFCFCF] max-w-md leading-relaxed">
              Casa de estudio judía mesiánica. La Torá y el Tanaj constituyen la autoridad normativa primaria; la historia, la arqueología y la tradición rabínica se citan como apoyo formativo transparente.
            </p>
            <p className="font-mono-tabular text-[11px] text-[#8DB8FF]">
              MORENU · Beit Midrash · 31.7683° N · 35.2137° E
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-[#CFCFCF]">
            <a href="#inicio" className="hover:text-white transition-colors">Inicio</a>
            <a href="#metodo" className="hover:text-white transition-colors">Biblioteca</a>
            <a href="#alef-bet" className="hover:text-white transition-colors">Centro de estudios</a>
            <a href="#historia" className="hover:text-white transition-colors">Historia</a>
            <a href="#santuario" className="hover:text-white transition-colors">Santuario</a>
            <a href="#mitzvot" className="hover:text-white transition-colors">613 Mandamientos</a>
            <a href="#oracion-parashot" className="hover:text-white transition-colors">54 Parashot</a>
          </div>
        </div>
      </footer>
    </>
  );
}
