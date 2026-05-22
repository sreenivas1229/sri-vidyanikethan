import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  {
    label: 'About', href: '#about',
    sub: [
      { label: 'Our History', href: '#history' },
      { label: 'Vision & Mission', href: '#vision' },
      { label: 'Leadership', href: '#leadership' },
    ]
  },
  {
    label: 'Academics', href: '#academics',
    sub: [
      { label: 'Primary School', href: '#primary' },
      { label: 'Middle School', href: '#middle' },
      { label: 'High School', href: '#high' },
      { label: 'Curriculum', href: '#curriculum' },
    ]
  },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Activities', href: '#activities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-school-navy text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6 text-gray-300">
            <span className="flex items-center gap-1">
              <Phone size={11} className="text-school-gold" />
              +91 98765 43210
            </span>
            <span className="flex items-center gap-1">
              <Mail size={11} className="text-school-gold" />
              info@srividyanikethan.edu.in
            </span>
          </div>
          <div className="text-gray-300 font-sans uppercase tracking-widest text-xs">
            Affiliated to BSEAP | Est. 1985
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-school-navy shadow-2xl py-2' : 'bg-school-navy py-0'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-school-gold flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <span className="text-school-navy font-bold text-lg" style={{ fontFamily: 'Lato, sans-serif' }}>SV</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-sm leading-tight" style={{ fontFamily: 'Lato, sans-serif' }}>
                Sri Vidyanikethan
              </div>
              <div className="text-school-gold text-xs tracking-widest uppercase">High School</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className="flex items-center gap-1 text-gray-200 hover:text-school-gold transition-colors duration-200 font-sans text-xs uppercase tracking-wider font-semibold px-3 py-2"
                >
                  {item.label}
                  {item.sub && <ChevronDown size={12} className={`transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`} />}
                </a>
                {item.sub && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 bg-white shadow-2xl border-t-2 border-school-gold min-w-48 z-50 animate-fade-in">
                    {item.sub.map(s => (
                      <a
                        key={s.label}
                        href={s.href}
                        className="block px-4 py-2.5 text-school-navy hover:bg-school-gold hover:text-white transition-colors text-sm font-sans border-b border-gray-100 last:border-0"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#admissions"
              className="hidden md:inline-block bg-school-gold text-school-navy text-xs font-bold px-5 py-2 uppercase tracking-widest hover:bg-white transition-all duration-300 font-sans"
            >
              Apply Now
            </a>
            <button
              className="lg:hidden text-white hover:text-school-gold transition-colors p-1"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden bg-school-darknavy border-t border-school-gold/30">
            {navItems.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  className="block px-6 py-3 text-gray-200 hover:text-school-gold hover:bg-white/5 text-sm font-sans uppercase tracking-wider border-b border-white/5"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
                {item.sub && item.sub.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="block px-10 py-2 text-gray-400 hover:text-school-gold text-xs font-sans border-b border-white/5"
                    onClick={() => setOpen(false)}
                  >
                    — {s.label}
                  </a>
                ))}
              </div>
            ))}
            <div className="p-4">
              <a href="#admissions" className="btn-primary w-full text-center block" onClick={() => setOpen(false)}>
                Apply Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

