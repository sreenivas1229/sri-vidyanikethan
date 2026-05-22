export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-school-darknavy text-gray-400">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-school-gold flex items-center justify-center flex-shrink-0">
                <span className="text-school-navy font-bold text-lg" style={{ fontFamily: 'Lato, sans-serif' }}>SV</span>
              </div>
              <div>
                <div className="text-white font-bold text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>Sri Vidyanikethan</div>
                <div className="text-school-gold text-xs tracking-widest uppercase">High School</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
              Nurturing minds and shaping futures since 1985. Providing quality education 
              rooted in values, compassion, and excellence.
            </p>
            <p className="text-school-gold text-sm italic" style={{ fontFamily: 'Lato, sans-serif' }}>
              "विद्या ददाति विनयम्"
            </p>
            <p className="text-gray-500 text-xs">Knowledge Bestows Humility</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 font-sans uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-2">
              {[
                ['Home', '#home'],
                ['About Us', '#about'],
                ['Academics', '#academics'],
                ['Admissions', '#admissions'],
                ['Activities', '#activities'],
                ['Gallery', '#gallery'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href}
                    className="text-sm hover:text-school-gold transition-colors flex items-center gap-2"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    <span className="w-1 h-1 bg-school-gold rounded-full flex-shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-bold mb-5 font-sans uppercase tracking-widest text-xs">Programs</h4>
            <ul className="space-y-2">
              {[
                'Primary School (I–V)',
                'Middle School (VI–VIII)',
                'High School (IX–X)',
                'Science Club',
                'Sports Academy',
                'Arts & Music',
                'Computer Education',
              ].map(p => (
                <li key={p}>
                  <span className="text-sm flex items-center gap-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                    <span className="w-1 h-1 bg-school-gold rounded-full flex-shrink-0" />
                    {p}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Snippet */}
          <div>
            <h4 className="text-white font-bold mb-5 font-sans uppercase tracking-widest text-xs">Contact Info</h4>
            <div className="space-y-3 text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
              <div className="flex gap-2">
                <span>📍</span>
                <span>Vidyanagar Colony, Miyapur, Hyderabad – 500 049</span>
              </div>
              <div className="flex gap-2">
                <span>📞</span>
                <a href="tel:+914023045678" className="hover:text-school-gold transition-colors">+91 40 2304 5678</a>
              </div>
              <div className="flex gap-2">
                <span>📧</span>
                <a href="mailto:info@srividyanikethan.edu.in" className="hover:text-school-gold transition-colors text-xs">
                  info@srividyanikethan.edu.in
                </a>
              </div>
              <div className="flex gap-2">
                <span>🕐</span>
                <span>Mon–Fri: 8:30 AM – 4:30 PM</span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              {['📘', '📸', '▶️', '🐦'].map((icon, i) => (
                <button key={i}
                  className="w-9 h-9 bg-white/5 hover:bg-school-gold hover:text-school-navy transition-all duration-300 flex items-center justify-center text-sm"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p>© {year} Sri Vidyanikethan High School, Hyderabad. All Rights Reserved.</p>
          <p className="text-center">
            Designed & Developed by{' '}
            <span className="text-school-gold font-bold font-sans">Nexlora Prime</span>
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-school-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-school-gold transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

