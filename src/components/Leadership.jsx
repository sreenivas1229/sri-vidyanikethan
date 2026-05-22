const leaders = [
  {
    name: 'Dr. K. Raghavendra Rao',
    role: 'Principal',
    qual: 'Ph.D. in Education | M.Ed | 30+ Years',
    quote: 'Education is not preparation for life; education is life itself.',
    initials: 'KR',
    color: 'bg-school-navy',
  },
  {
    name: 'Mrs. Lakshmi Prasanna',
    role: 'Vice Principal',
    qual: 'M.Sc., B.Ed | Academic Coordinator | 22 Years',
    quote: 'Every student has the potential to shine; our role is to ignite that spark.',
    initials: 'LP',
    color: 'bg-school-maroon',
  },
  {
    name: 'Mr. Venkata Subba Rao',
    role: 'Head of Science Dept.',
    qual: 'M.Sc. Physics | State Award Winner | 18 Years',
    quote: 'Science is not just a subject; it\'s a way of thinking and questioning.',
    initials: 'VS',
    color: 'bg-school-green',
  },
  {
    name: 'Mrs. Anitha Kumari',
    role: 'Head of Mathematics',
    qual: 'M.Sc. Maths | Gold Medallist | 20 Years',
    quote: 'Mathematics is the language in which the universe is written.',
    initials: 'AK',
    color: 'bg-school-navy',
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">Our People</p>
          <h2 className="text-3xl md:text-4xl text-school-navy mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
            Meet Our Leadership
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-school-gold" />
            <div className="w-2 h-2 bg-school-gold rotate-45" />
            <div className="h-px w-16 bg-school-gold" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leaders.map((l) => (
            <div key={l.name}
              className="group border border-gray-100 hover:border-school-gold hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Avatar */}
              <div className={`${l.color} p-8 flex flex-col items-center text-center relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="w-20 h-20 rounded-full bg-school-gold/20 border-3 border-school-gold flex items-center justify-center mb-4 text-2xl font-bold text-white shadow-lg"
                  style={{ fontFamily: 'Lato, sans-serif', borderWidth: '3px' }}
                >
                  {l.initials}
                </div>
                <h3 className="text-white text-base font-bold" style={{ fontFamily: 'Lato, sans-serif' }}>{l.name}</h3>
                <p className="text-school-gold text-xs mt-1 uppercase tracking-widest font-sans">{l.role}</p>
              </div>
              {/* Details */}
              <div className="p-5">
                <p className="text-gray-500 text-xs font-sans mb-3 border-b border-gray-100 pb-3">{l.qual}</p>
                <p className="text-gray-600 text-sm italic" style={{ fontFamily: 'Lato, sans-serif' }}>
                  "{l.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">We have 150+ dedicated, qualified educators committed to student success</p>
          <a href="#contact" className="btn-primary inline-block">
            Meet Our Full Team
          </a>
        </div>
      </div>
    </section>
  );
}

