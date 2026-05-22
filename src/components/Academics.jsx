import { BookOpen, Microscope, Monitor, Globe, Music, Palette } from 'lucide-react';

const programs = [
  {
    id: 'primary',
    grade: 'Classes I – V',
    title: 'Primary School',
    desc: 'Building strong foundations through activity-based learning, creative exploration, and the joy of discovery. We develop curiosity, language skills, and numeracy in a nurturing environment.',
    icon: '🌱',
    color: 'border-emerald-500',
    bg: 'bg-emerald-50',
    subjects: ['English', 'Telugu', 'Mathematics', 'EVS', 'Art & Craft', 'Physical Education'],
  },
  {
    id: 'middle',
    grade: 'Classes VI – VIII',
    title: 'Middle School',
    desc: 'Expanding horizons with deeper subject knowledge, project-based learning, and introduction to science labs. Students develop critical thinking and collaborative skills.',
    icon: '📖',
    color: 'border-blue-500',
    bg: 'bg-blue-50',
    subjects: ['Mathematics', 'Science', 'Social Studies', 'Languages', 'Computer Science', 'Sports'],
  },
  {
    id: 'high',
    grade: 'Classes IX – X',
    title: 'High School',
    desc: 'Rigorous preparation for SSC Board Exams with expert faculty, smart classrooms, and comprehensive study material. We ensure students excel in academics and competitive exams.',
    icon: '🎓',
    color: 'border-school-gold',
    bg: 'bg-amber-50',
    subjects: ['Mathematics', 'Physical Science', 'Biological Science', 'Social Studies', 'Telugu', 'English'],
  },
];

const facilities = [
  { icon: Microscope, label: 'Science Labs', desc: 'Physics, Chemistry & Biology' },
  { icon: Monitor, label: 'Computer Lab', desc: '60-seat digital learning center' },
  { icon: Globe, label: 'Smart Classes', desc: 'Interactive digital boards' },
  { icon: BookOpen, label: 'Library', desc: '10,000+ books & e-resources' },
  { icon: Music, label: 'Music Room', desc: 'Carnatic & Western music' },
  { icon: Palette, label: 'Art Studio', desc: 'Drawing, painting & crafts' },
];

export default function Academics() {
  return (
    <section id="academics" className="py-20 bg-school-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">Academic Programs</p>
          <h2 className="text-3xl md:text-4xl text-school-navy mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
            Our Academic Structure
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-school-gold" />
            <div className="w-2 h-2 bg-school-gold rotate-45" />
            <div className="h-px w-16 bg-school-gold" />
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg" style={{ fontFamily: 'Lato, sans-serif' }}>
            We offer a comprehensive educational journey from Class I to X, with a curriculum 
            that blends academic excellence with co-curricular enrichment.
          </p>
        </div>

        {/* Programs */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {programs.map((p) => (
            <div key={p.id} id={p.id}
              className={`bg-white border-t-4 ${p.color} shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className={`${p.bg} p-6 text-center`}>
                <div className="text-5xl mb-3">{p.icon}</div>
                <div className="text-school-gold font-sans text-xs uppercase tracking-widest mb-1">{p.grade}</div>
                <h3 className="text-xl text-school-navy" style={{ fontFamily: 'Lato, sans-serif' }}>{p.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
                  {p.desc}
                </p>
                <div className="space-y-1">
                  <div className="text-school-navy font-sans text-xs uppercase tracking-widest font-bold mb-2">Key Subjects</div>
                  <div className="flex flex-wrap gap-1">
                    {p.subjects.map(s => (
                      <span key={s} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 font-sans">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Facilities */}
        <div id="curriculum">
          <h3 className="text-2xl text-school-navy text-center mb-10" style={{ fontFamily: 'Lato, sans-serif' }}>
            World-Class Facilities
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {facilities.map(({ icon: Icon, label, desc }) => (
              <div key={label}
                className="bg-white p-5 text-center border border-gray-100 hover:border-school-gold hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-school-navy/5 group-hover:bg-school-gold/10 rounded-full flex items-center justify-center mx-auto mb-3 transition-colors duration-300">
                  <Icon size={22} className="text-school-navy group-hover:text-school-gold transition-colors" />
                </div>
                <div className="text-school-navy font-bold text-sm mb-1 font-sans">{label}</div>
                <div className="text-gray-500 text-xs">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

