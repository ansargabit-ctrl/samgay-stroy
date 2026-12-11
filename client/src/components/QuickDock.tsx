import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, ChevronUp, Globe } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { type Lang } from '@/data/translations';

export default function QuickDock() {
  const { lang, setLang } = useLang();
  const [showDock, setShowDock] = useState(false);
  const [openMenu, setOpenMenu] = useState<'call' | 'wa' | 'lang' | null>(null);
  const toggleMenu = (menu: 'call' | 'wa' | 'lang') => setOpenMenu((cur) => (cur === menu ? null : menu));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowDock(true);
      } else {
        setShowDock(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const phones = [
    { digits: '77024019292', label: '+7 702 401 92 92' },
    { digits: '77774572050', label: '+7 777 457 20 50' },
  ];
  const callLabel = lang === 'en' ? 'Call' : lang === 'kk' ? 'Қоңырау' : 'Позвонить';
  const menuClass = 'absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-[#121c30] border border-white/10 rounded-xl p-1 shadow-xl flex flex-col gap-1';
  const menuItemClass = 'px-3 py-2 rounded-lg text-xs font-mono font-bold text-zinc-300 hover:text-white hover:bg-white/5 flex items-center gap-2 whitespace-nowrap transition-colors';

  const languages: { code: Lang; label: string }[] = [
    { code: 'ru', label: 'РУ' },
    { code: 'kk', label: 'ҚАЗ' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <AnimatePresence>
      {showDock && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9000] px-2 py-1.5 rounded-2xl flex items-center justify-center gap-1.5 backdrop-blur-xl border border-white/10 shadow-2xl max-w-[calc(100vw-0.75rem)] whitespace-nowrap sm:rounded-full sm:px-4 sm:py-2.5 sm:gap-3"
          style={{
            background: 'rgba(15, 17, 21, 0.82)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5), 0 0 20px rgba(180,70,42, 0.15)',
          }}
        >
          {/* Quick Call */}
          <div className="relative">
            <button
              onClick={() => toggleMenu('call')}
              aria-label="Direct Phone Call"
              aria-expanded={openMenu === 'call'}
              className="p-2 rounded-full transition-colors text-zinc-300 hover:text-white hover:bg-white/10 flex items-center gap-2 text-xs font-mono group shrink-0"
              title="Call SSG Office"
            >
              <Phone size={16} className="text-[var(--ember)] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline-block text-[11px] font-bold tracking-wider">{callLabel}</span>
            </button>

            {openMenu === 'call' && (
              <div className={menuClass}>
                {phones.map((p) => (
                  <a key={p.digits} href={`tel:+${p.digits}`} onClick={() => setOpenMenu(null)} className={menuItemClass}>
                    <Phone size={13} className="text-[var(--ember)]" />
                    {p.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="w-[1px] h-4 bg-white/10" />

          {/* WhatsApp */}
          <div className="relative">
            <button
              onClick={() => toggleMenu('wa')}
              aria-label="WhatsApp Chat"
              aria-expanded={openMenu === 'wa'}
              className="p-2 rounded-full transition-colors text-emerald-400 hover:bg-emerald-500/10 flex items-center gap-2 text-xs font-mono group shrink-0"
              title="Chat on WhatsApp"
            >
              <MessageSquare size={16} className="group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline-block text-[11px] font-bold text-zinc-300 tracking-wider">WhatsApp</span>
            </button>

            {openMenu === 'wa' && (
              <div className={menuClass}>
                {phones.map((p) => (
                  <a
                    key={p.digits}
                    href={`https://wa.me/${p.digits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenMenu(null)}
                    className={menuItemClass}
                  >
                    <MessageSquare size={13} className="text-emerald-400" />
                    {p.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="w-[1px] h-4 bg-white/10" />

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => toggleMenu('lang')}
              className="p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase shrink-0"
            >
              <Globe size={14} className="text-[var(--ember)]" />
              <span>{lang}</span>
            </button>

            {openMenu === 'lang' && (
              <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-[#121c30] border border-white/10 rounded-xl p-1 shadow-xl flex flex-col gap-1 min-w-[70px]">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setOpenMenu(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-center transition-colors ${
                      lang === l.code ? 'bg-[var(--ember)] text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="w-[1px] h-4 bg-white/10" />

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            title="Scroll to Top"
          >
            <ChevronUp size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
