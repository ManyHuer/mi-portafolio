import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Tools from './pages/Tools';
import Contact from './pages/Contact';

function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith('es') ? 'es' : 'en';
    document.title = t('META.TITLE');
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t('META.DESC'));
  }, [i18n.language, t]);

  useEffect(() => {
    if (!window.location.hash) return undefined;

    const id = window.location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('in', 'is-drawn'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in', 'is-drawn');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#contenido">
        {t('A11Y.SKIP')}
      </a>

      <Header />

      <main className="main" id="contenido" tabIndex={-1}>
        <Home />
        <Projects />
        <Experience />
        <Tools />
        <About />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export default App;
