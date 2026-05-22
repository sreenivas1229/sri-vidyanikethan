import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Academics from './components/Academics';
import Leadership from './components/Leadership';
import Activities from './components/Activities';
import Admissions from './components/Admissions';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Academics />
      <Leadership />
      <Activities />
      <Admissions />
      <Gallery />
      <Contact />
      <Footer />

      {/* Floating back to top */}
      <a
        href="#home"
        className="fixed bottom-6 right-6 w-12 h-12 bg-school-navy text-school-gold hover:bg-school-gold hover:text-school-navy transition-all duration-300 flex items-center justify-center shadow-2xl z-50 text-lg font-bold"
        title="Back to top"
        style={{ fontFamily: 'Lato, sans-serif' }}
      >
        ↑
      </a>
    </div>
  );
}

