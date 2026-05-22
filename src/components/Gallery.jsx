const galleryItems = [
  { emoji: '🏫', label: 'School Building', color: 'from-blue-600 to-blue-800' },
  { emoji: '📚', label: 'Library', color: 'from-amber-600 to-amber-800' },
  { emoji: '🔬', label: 'Science Lab', color: 'from-green-600 to-green-800' },
  { emoji: '🏆', label: 'Sports Day', color: 'from-red-600 to-red-800' },
  { emoji: '🎭', label: 'Cultural Event', color: 'from-purple-600 to-purple-800' },
  { emoji: '💻', label: 'Computer Lab', color: 'from-cyan-600 to-cyan-800' },
  { emoji: '🎵', label: 'Music Class', color: 'from-pink-600 to-pink-800' },
  { emoji: '🌱', label: 'School Garden', color: 'from-emerald-600 to-emerald-800' },
];

const testimonials = [
  {
    text: 'Sri Vidyanikethan gave me not just education but life skills. The teachers genuinely cared about our growth. I owe my success in IIT to the strong foundation built here.',
    name: 'Aravind Sharma',
    role: 'IIT Bombay Graduate, 2018 Batch',
    initials: 'AS',
  },
  {
    text: 'An extraordinary school that balances academics with character building. My daughter has blossomed into a confident young woman thanks to the holistic environment here.',
    name: 'Mrs. Padmaja Reddy',
    role: 'Parent of Class X Student',
    initials: 'PR',
  },
  {
    text: 'The teachers here are dedicated and inspiring. The school\'s focus on both Telugu culture and modern education made me who I am today. Forever grateful!',
    name: 'Mounika Krishnapriya',
    role: 'MBBS Student, NIMS Hyderabad',
    initials: 'MK',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">School Life</p>
          <h2 className="text-3xl md:text-4xl text-school-navy mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
            Gallery
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-school-gold" />
            <div className="w-2 h-2 bg-school-gold rotate-45" />
            <div className="h-px w-16 bg-school-gold" />
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-20">
          {galleryItems.map((item, i) => (
            <div
              key={item.label}
              className={`bg-gradient-to-br ${item.color} aspect-square flex flex-col items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform duration-300 shadow-md ${i === 0 || i === 5 ? 'md:row-span-1' : ''}`}
            >
              <div className="text-5xl md:text-6xl mb-2">{item.emoji}</div>
              <div className="text-xs md:text-sm uppercase tracking-widest font-sans opacity-90">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div>
          <div className="text-center mb-10">
            <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">What They Say</p>
            <h2 className="text-3xl text-school-navy" style={{ fontFamily: 'Lato, sans-serif' }}>
              Voices of Our Community
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name}
                className="bg-school-cream border border-gray-100 p-8 hover:shadow-xl transition-all duration-300 relative group"
              >
                <div className="text-5xl text-school-gold/20 font-serif leading-none mb-4">"</div>
                <p className="text-gray-600 leading-relaxed mb-6 text-base italic" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {t.text}
                </p>
                <div className="flex items-center gap-3 border-t border-gray-200 pt-4">
                  <div className="w-10 h-10 bg-school-navy rounded-full flex items-center justify-center text-school-gold font-bold text-sm flex-shrink-0"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-school-navy font-bold text-sm font-sans">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
                {/* Hover accent */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-school-gold group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

