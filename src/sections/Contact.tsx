import { useState, type FormEvent } from 'react';
import { Instagram, Linkedin, Mail, Phone, MessageCircle } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import { CONTACT, IMG, useLang } from '../i18n';

const field = 'w-full rounded-2xl border-2 border-[#D7E2EA]/20 bg-transparent px-5 py-4 text-base text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 outline-none transition-colors focus:border-[#D7E2EA]/80';

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `${d.get('service') || c.heading} - ${d.get('name')}`;
    const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const socials = [
    { href: CONTACT.instagram, label: 'Instagram', Icon: Instagram },
    { href: CONTACT.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: CONTACT.whatsapp, label: 'WhatsApp', Icon: MessageCircle },
  ];
  return (
    <section id="contact" className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-10">
      <FadeIn as="p" className="text-center text-lg md:text-2xl font-light uppercase tracking-widest text-[#D7E2EA]/60">{c.hi} 👋</FadeIn>
      <FadeIn as="h2" delay={0.05} className="hero-heading mt-2 mb-6 text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.6rem, 10vw, 150px)' }}>
        {c.heading}
      </FadeIn>
      <FadeIn as="p" delay={0.1} className="mx-auto mb-14 max-w-2xl text-center font-light leading-relaxed text-[#D7E2EA]/60" style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.25rem)' }}>
        {c.intro}
      </FadeIn>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <FadeIn as="form" onSubmit={submit} className="flex flex-col gap-4 rounded-[36px] sm:rounded-[44px] border-2 border-[#D7E2EA] p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input required name="name" placeholder={c.name} className={field} aria-label={c.name} />
            <input required type="email" name="email" placeholder={c.email} className={field} aria-label={c.email} dir="ltr" style={{ textAlign: 'start' }} />
          </div>
          <select name="service" defaultValue="" className={field + ' appearance-none'} aria-label={c.service}>
            <option value="" disabled className="bg-[#0C0C0C]">{c.service}: {c.select}</option>
            {t.services.items.map(s => <option key={s.name} value={s.name} className="bg-[#0C0C0C]">{s.name}</option>)}
          </select>
          <textarea required name="message" rows={5} placeholder={c.message} className={field + ' resize-none'} aria-label={c.message} />
          <button
            type="submit"
            className="mt-2 rounded-full px-10 py-4 text-sm md:text-base font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.02]"
            style={{ background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)', boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset', outline: '2px solid white', outlineOffset: '-3px' }}
          >
            {c.submit}
          </button>
          {sent && <p className="text-center text-sm text-[#D7E2EA]/60">{c.sentNote}</p>}
        </FadeIn>

        <FadeIn delay={0.15} className="flex flex-col gap-4">
          <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-4 rounded-[28px] bg-[#D7E2EA]/[0.06] p-6 transition-colors hover:bg-[#D7E2EA]/[0.12]">
            <Mail className="h-6 w-6 shrink-0 text-[#B600A8]" />
            <div className="flex min-w-0 flex-col">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">{c.emailLabel}</span>
              <span dir="ltr" className="truncate text-base md:text-lg font-medium" style={{ textAlign: 'start' }}>{CONTACT.email}</span>
            </div>
          </a>
          <a href={`tel:${CONTACT.phoneTel}`} className="group flex items-center gap-4 rounded-[28px] bg-[#D7E2EA]/[0.06] p-6 transition-colors hover:bg-[#D7E2EA]/[0.12]">
            <Phone className="h-6 w-6 shrink-0 text-[#B600A8]" />
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">{c.callLabel}</span>
              <span dir="ltr" className="text-base md:text-lg font-medium" style={{ textAlign: 'start' }}>{CONTACT.phoneDisplay}</span>
            </div>
          </a>
          <div className="flex flex-1 flex-col justify-between gap-4 rounded-[28px] bg-[#D7E2EA]/[0.06] p-6">
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">{c.socialLabel}</span>
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D7E2EA]/40 transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      <footer className="mx-auto mt-20 flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-[#D7E2EA]/15 pt-8 text-sm text-[#D7E2EA]/50 md:flex-row">
        <div className="flex items-center gap-3">
          <img src={IMG.logo} alt="Bee Inspired" className="h-10 w-10 rounded-xl" />
          <div className="flex flex-col">
            <span className="font-medium text-[#D7E2EA]">{t.footer.fullName}</span>
            <span>{t.footer.tagline}</span>
          </div>
        </div>
        <span>{t.footer.rights}</span>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#D7E2EA]">{t.footer.createdBy}</a>
      </footer>
    </section>
  );
}
