import { LANGS, useLang } from '../i18n';

export default function LangSwitcher() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1 rounded-full border border-[#D7E2EA]/30 p-1" role="group" aria-label="Language">
      {LANGS.map(l => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          title={l.label}
          lang={l.code}
          className={`rounded-full px-2.5 py-1 text-xs md:text-sm font-medium transition-colors duration-200 ${lang === l.code ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#D7E2EA] hover:bg-[#D7E2EA]/10'}`}
          style={{ fontFamily: l.code === 'he' ? 'Heebo, sans-serif' : l.code === 'ar' ? 'Cairo, sans-serif' : 'Kanit, sans-serif' }}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
