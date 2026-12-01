import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Projects from './components/Projects.jsx';
import Journey from './components/Journey.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import Section from './components/Section.jsx';

export default function App() {
  return (
    <>
      <div className="page-bg" aria-hidden="true" />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-purple-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />

        {/* subtle section separators */}
        <div className="section-divider max-w-6xl mx-auto px-5 sm:px-8" />
        <Section id="about"><About /></Section>

        <div className="section-divider max-w-6xl mx-auto px-5 sm:px-8" />
        <Section id="skills"><Skills /></Section>

        <div className="section-divider max-w-6xl mx-auto px-5 sm:px-8" />
        <Section id="education"><Education /></Section>

        <div className="section-divider max-w-6xl mx-auto px-5 sm:px-8" />
        <Section id="projects"><Projects /></Section>

        <div className="section-divider max-w-6xl mx-auto px-5 sm:px-8" />
        <Section id="journey"><Journey /></Section>

        <div className="section-divider max-w-6xl mx-auto px-5 sm:px-8" />
        <Section id="achievements"><Achievements /></Section>

        <div className="section-divider max-w-6xl mx-auto px-5 sm:px-8" />
        <Section id="contact"><Contact /></Section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
