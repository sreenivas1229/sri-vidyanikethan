import { ChevronDown, Star, BookOpen, Award } from 'lucide-react';

const heroStats = [
  { value: '38+', label: 'Years of Excellence' },
  { value: '5000+', label: 'Alumni Worldwide' },
  { value: '98%', label: 'Board Pass Rate' },
];

const heroHighlights = [
  { label: 'CBSE Curriculum', value: 'Structured learning for a bright future' },
  { label: 'Modern Labs', value: 'Science, computer and activity centers' },
  { label: 'Holistic Growth', value: 'Arts, sports and leadership programs' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-school-darknavy">
      <div className="absolute inset-0 bg-gradient-to-br from-school-darknavy via-school-navy to-school-maroon opacity-95" />
      <div className="absolute -left-24 top-16 h-96 w-96 rounded-full bg-school-gold/10 blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-school-maroon/20 blur-3xl opacity-80 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr] items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-school-gold/20 bg-white/5 px-4 py-2 text-sm text-school-gold backdrop-blur-sm">
              <Star size={14} className="text-school-gold" />
              Excellence in Education Since 1985
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display leading-tight text-white" style={{ fontFamily: 'Lato, sans-serif' }}>
                Nurturing minds for 21st century success,
                <span className="block text-school-gold">one student at a time.</span>
              </h1>
              <p className="max-w-2xl text-gray-300 text-lg leading-relaxed">
                Sri Vidyanikethan High School blends strong academics, modern infrastructure and values-based education to shape confident learners and responsible citizens.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#admissions" className="btn-primary">
                Apply for Admission
              </a>
              <a href="#about" className="btn-outline">
                Learn More
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center shadow-xl backdrop-blur-sm">
                  <div className="text-school-gold text-3xl font-bold" style={{ fontFamily: 'Lato, sans-serif' }}>{stat.value}</div>
                  <p className="mt-2 text-gray-300 text-sm uppercase tracking-[0.2em]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[40px] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl text-white">
              <div className="flex items-center justify-between gap-4 rounded-3xl bg-school-navy/20 p-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-school-gold font-semibold">Sri Vidyanikethan</p>
                  <h2 className="text-2xl font-bold mt-2" style={{ fontFamily: 'Lato, sans-serif' }}>High School, Hyderabad</h2>
                </div>
                <div className="rounded-full border border-school-gold/30 bg-school-gold/10 px-4 py-3 text-school-gold text-lg font-bold">
                  SV
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm uppercase tracking-[0.25em] text-school-gold">Our Vision</p>
                  <p className="mt-3 text-gray-300 text-sm leading-relaxed">
                    Foster curious minds, support academic excellence, and build strong character with every student journey.
                  </p>
                </div>

                <div className="grid gap-4">
                  {heroHighlights.map((highlight) => (
                    <div key={highlight.label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="font-semibold text-white">{highlight.label}</p>
                      <p className="mt-2 text-sm text-gray-300">{highlight.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -top-6 right-6 rounded-full bg-school-gold px-4 py-2 text-school-navy text-xs font-bold uppercase tracking-[0.3em] shadow-lg">
              Est. 1985
            </div>
            <div className="absolute -bottom-6 left-6 rounded-full bg-school-maroon px-4 py-2 text-white text-xs font-semibold uppercase tracking-[0.3em] shadow-lg">
              Hyderabad, Telangana
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 bg-school-gold py-2 overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="bg-school-navy text-white text-xs font-bold px-4 py-1 uppercase tracking-widest font-sans flex-shrink-0 z-10">
            News
          </div>
          <div className="overflow-hidden flex-1">
            <div className="whitespace-nowrap animate-[marquee_30s_linear_infinite] text-school-navy text-sm font-sans font-semibold">
              🎓 Admissions Open for 2025-26 Academic Year &nbsp;|&nbsp;
              🏆 Students achieve 100% distinction in Board Exams &nbsp;|&nbsp;
              🎨 Annual Cultural Fest "Vidyotsav" on March 15th &nbsp;|&nbsp;
              🏅 School wins State Science Olympiad for 5th consecutive year &nbsp;|&nbsp;
              📚 New Digital Library inaugurated by District Collector &nbsp;|&nbsp;
              ⚽ Sports Day Annual Celebrations on Feb 28th
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white/50 animate-bounce z-10">
        <ChevronDown size={24} />
      </div>
    </section>
  );
}

