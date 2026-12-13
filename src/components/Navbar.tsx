import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MorenuWordmark } from './BrandMark';

const NAV_LINKS = [
  { href: '#metodo', label: 'Biblioteca' },
  { href: '#alef-bet', label: 'Centro de estudios' },
  { href: '#historia', label: 'Historia' },
  { href: '#mitzvot', label: 'Mandamientos' },
  { href: '#oracion-parashot', label: 'Parashot' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0A0A0B]/92 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Official Brand Lockup */}
        <a href="#inicio" aria-label="Inicio MORENU" className="shrink-0">
          <MorenuWordmark compact />
        </a>

        {/* Zone 2: Primary Navigation (single line) */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#CFCFCF] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Cobalt Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#catalogo"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold bg-[#3D8BFF] hover:bg-[#579BFF] text-white rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Empezar
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#CFCFCF] hover:text-white rounded-md border border-white/10 bg-[#141416]"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0A0A0B]/98 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium text-[#CFCFCF] hover:text-[#3D8BFF] border-b border-white/10"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#catalogo"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold bg-[#3D8BFF] text-white rounded-md"
              >
                Empezar
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
