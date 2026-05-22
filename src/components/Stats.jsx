const stats = [
  { num: '5000+', label: 'Students Enrolled', icon: '🎓' },
  { num: '150+', label: 'Expert Faculty', icon: '👨‍🏫' },
  { num: '98%', label: 'Board Pass Rate', icon: '📊' },
  { num: '38+', label: 'Years of Excellence', icon: '🏆' },
  { num: '200+', label: 'Awards & Honours', icon: '🥇' },
  { num: '5000+', label: 'Alumni Network', icon: '🌐' },
];

export default function Stats() {
  return (
    <section className="bg-school-gold py-16 relative overflow-hidden">
      {/* bg pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.05) 10px, rgba(0,0,0,0.05) 11px)`,
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">{s.icon}</div>
              <div className="text-school-navy text-3xl font-bold mb-1" style={{ fontFamily: 'Lato, sans-serif' }}>
                {s.num}
              </div>
              <div className="text-school-navy/70 text-xs uppercase tracking-wider font-sans font-semibold">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

