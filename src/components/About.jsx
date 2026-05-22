import { Eye, Target, Heart, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">Who We Are</p>
          <h2 className="text-3xl md:text-4xl text-school-navy mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
            About Sri Vidyanikethan
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-school-gold" />
            <div className="w-2 h-2 bg-school-gold rotate-45" />
            <div className="h-px w-16 bg-school-gold" />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>
            Established in 1985, Sri Vidyanikethan High School has been a pillar of quality education 
            in Hyderabad, shaping thousands of young minds with a blend of academic rigor and 
            holistic development.
          </p>
        </div>

        {/* About Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left: Image placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-school-navy to-school-maroon h-80 md:h-96 rounded-none flex items-center justify-center relative overflow-hidden">
              {/* Decorative */}
              <div className="absolute inset-0 pattern-bg opacity-30" />
              <div className="relative text-center text-white p-8">
                <div className="w-24 h-24 rounded-full bg-school-gold/20 border-4 border-school-gold mx-auto flex items-center justify-center mb-4">
                  <span className="text-4xl">🏫</span>
                </div>
                <h3 className="text-2xl mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>Our Campus</h3>
                <p className="text-gray-300 text-sm">State-of-the-art facilities spanning 5 acres in the heart of Hyderabad</p>
              </div>
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-6 -right-4 bg-school-gold p-6 shadow-xl">
              <div className="text-school-navy text-center">
                <div className="text-4xl font-bold" style={{ fontFamily: 'Lato, sans-serif' }}>38</div>
                <div className="text-xs uppercase tracking-widest font-sans font-bold">Years Strong</div>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div className="space-y-6">
            <h3 className="text-2xl text-school-navy" style={{ fontFamily: 'Lato, sans-serif' }}>
              A Legacy of Academic Excellence
            </h3>
            <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>
              Sri Vidyanikethan High School was founded with a vision to provide affordable, high-quality 
              education that combines the best of traditional values with modern pedagogical approaches. 
              Our school is affiliated with the Board of Secondary Education, Andhra Pradesh (BSEAP).
            </p>
            <p className="text-gray-600 leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>
              Over three decades, we have consistently produced outstanding results at state-level 
              examinations, with many of our alumni going on to distinguished careers in medicine, 
              engineering, law, arts, and public service.
            </p>

            {/* Features list */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { icon: '📚', label: 'Expert Faculty', desc: '150+ qualified teachers' },
                { icon: '🔬', label: 'Modern Labs', desc: 'Science & Computer labs' },
                { icon: '🏟️', label: 'Sports Facilities', desc: 'Indoor & outdoor sports' },
                { icon: '🎭', label: 'Cultural Programs', desc: 'Arts, music & drama' },
              ].map(f => (
                <div key={f.label} className="flex items-start gap-3 p-3 bg-school-cream rounded-none border-l-2 border-school-gold">
                  <span className="text-2xl">{f.icon}</span>
                  <div>
                    <div className="font-bold text-school-navy text-sm font-sans">{f.label}</div>
                    <div className="text-gray-500 text-xs">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision, Mission, Values */}
        <div id="vision" className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Eye,
              title: 'Our Vision',
              color: 'school-navy',
              bg: 'bg-school-navy',
              desc: 'To be the leading institution in Telangana that produces globally competent, morally upright, and socially responsible citizens who contribute meaningfully to nation-building.',
            },
            {
              icon: Target,
              title: 'Our Mission',
              color: 'school-maroon',
              bg: 'bg-school-maroon',
              desc: 'To provide exceptional education that nurtures intellectual curiosity, builds character, fosters creativity, and prepares students for the challenges and opportunities of the 21st century.',
            },
            {
              icon: Heart,
              title: 'Our Values',
              color: 'school-green',
              bg: 'bg-school-green',
              desc: 'Integrity, excellence, compassion, respect, and perseverance form the cornerstone of our institution. We believe education is not just about marks — it\'s about building people.',
            },
          ].map(({ icon: Icon, title, bg, desc }) => (
            <div key={title} className="group overflow-hidden">
              <div className={`${bg} p-8 text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl`}>
                <div className="w-14 h-14 bg-school-gold/20 border border-school-gold flex items-center justify-center mb-5">
                  <Icon size={24} className="text-school-gold" />
                </div>
                <h3 className="text-xl mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>{title}</h3>
                <p className="text-gray-300 leading-relaxed text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

