const activities = [
  { icon: '⚽', title: 'Sports & Athletics', desc: 'Cricket, Football, Kabaddi, Kho-Kho, Athletics, and more. We have state-level champions in multiple sports.', tag: 'Physical Development' },
  { icon: '🎭', title: 'Drama & Theatre', desc: 'Annual plays, one-act drama competitions, and cultural skits that develop confidence and communication.', tag: 'Creative Arts' },
  { icon: '🎵', title: 'Music & Dance', desc: 'Classical Carnatic music, folk dance, bharatanatyam, and western music programs taught by trained artists.', tag: 'Cultural Arts' },
  { icon: '🔬', title: 'Science Club', desc: 'Hands-on experiments, science exhibitions, and participation in district and state-level olympiads.', tag: 'STEM Activities' },
  { icon: '📰', title: 'Literary Club', desc: 'Debates, essay competitions, poetry recitation, elocution, and the school magazine "Vidya Jyothi".', tag: 'Language Skills' },
  { icon: '🤝', title: 'Social Service', desc: 'NSS, tree plantation drives, blood donation camps, and community outreach programs building civic responsibility.', tag: 'Community Service' },
  { icon: '🎨', title: 'Visual Arts', desc: 'Drawing, painting, rangoli, clay modeling, and participation in national-level art competitions.', tag: 'Creative Expression' },
  { icon: '💻', title: 'Tech & Robotics', desc: 'Coding workshops, robotics projects, and hackathons preparing students for the digital future.', tag: 'Technology' },
];

const events = [
  { name: 'Vidyotsav', desc: 'Annual Cultural Fest', date: 'March 2024', icon: '🎉' },
  { name: 'Science Day', desc: 'National Science Exhibition', date: 'February 2024', icon: '🔬' },
  { name: 'Sports Day', desc: 'Annual Athletic Meet', date: 'January 2024', icon: '🏆' },
  { name: 'Graduation Day', desc: 'Class X Farewell Ceremony', date: 'April 2024', icon: '🎓' },
];

export default function Activities() {
  return (
    <section id="activities" className="py-20 bg-school-navy relative overflow-hidden">
      {/* BG pattern */}
      <div className="absolute inset-0 opacity-5 pattern-bg" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16">
          <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">Beyond Classrooms</p>
          <h2 className="text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
            Activities & Events
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-school-gold" />
            <div className="w-2 h-2 bg-school-gold rotate-45" />
            <div className="h-px w-16 bg-school-gold" />
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg" style={{ fontFamily: 'Lato, sans-serif' }}>
            We believe in holistic education. Our students participate in a rich array of co-curricular 
            and extra-curricular activities that develop them as complete human beings.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {activities.map((a) => (
            <div key={a.title}
              className="bg-white/5 border border-white/10 p-5 hover:bg-white/10 hover:border-school-gold/50 transition-all duration-300 group"
            >
              <div className="text-4xl mb-3">{a.icon}</div>
              <div className="text-school-gold text-xs font-sans uppercase tracking-widest mb-1">{a.tag}</div>
              <h3 className="text-white text-base font-bold mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>{a.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>{a.desc}</p>
            </div>
          ))}
        </div>

        {/* Events */}
        <div>
          <h3 className="text-white text-2xl text-center mb-8" style={{ fontFamily: 'Lato, sans-serif' }}>
            Annual Events
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {events.map((e) => (
              <div key={e.name}
                className="bg-school-gold/10 border border-school-gold/30 p-6 text-center hover:bg-school-gold/20 transition-all duration-300"
              >
                <div className="text-4xl mb-3">{e.icon}</div>
                <h4 className="text-school-gold text-lg" style={{ fontFamily: 'Lato, sans-serif' }}>{e.name}</h4>
                <p className="text-gray-400 text-sm mt-1">{e.desc}</p>
                <p className="text-gray-500 text-xs mt-2 font-sans">{e.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

