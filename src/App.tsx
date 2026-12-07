import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import About from './sections/About';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import Process from './sections/Process';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import { useLang } from './i18n';

export default function App() {
  const { lang } = useLang();
  return (
    <main key={lang} className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <Journey />
      <Process />
      <Testimonials />
      <Contact />
    </main>
  );
}
