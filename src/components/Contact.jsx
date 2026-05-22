import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const info = [
  {
    icon: MapPin,
    title: 'Address',
    lines: ['Sri Vidyanikethan High School,', 'Vidyanagar Colony, Miyapur,', 'Hyderabad – 500 049, Telangana'],
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    lines: ['Main Office: +91 40 2304 5678', 'Admissions: +91 98765 43210', 'Principal: +91 98765 43211'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@srividyanikethan.edu.in', 'admissions@srividyanikethan.edu.in', 'principal@srividyanikethan.edu.in'],
  },
  {
    icon: Clock,
    title: 'School Hours',
    lines: ['Mon – Fri: 8:30 AM – 4:30 PM', 'Saturday: 8:30 AM – 1:00 PM', 'Office: 9:00 AM – 5:00 PM'],
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-school-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl text-school-navy mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
            Contact Us
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-school-gold" />
            <div className="w-2 h-2 bg-school-gold rotate-45" />
            <div className="h-px w-16 bg-school-gold" />
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {info.map(({ icon: Icon, title, lines }) => (
            <div key={title}
              className="bg-white p-6 border border-gray-100 hover:border-school-gold hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-school-navy group-hover:bg-school-gold transition-colors duration-300 flex items-center justify-center mb-4">
                <Icon size={20} className="text-school-gold group-hover:text-school-navy transition-colors duration-300" />
              </div>
              <h3 className="text-school-navy font-bold mb-3 font-sans text-sm uppercase tracking-wider">{title}</h3>
              {lines.map((l, i) => (
                <p key={i} className="text-gray-500 text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>{l}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Map placeholder + quick links */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-school-navy h-72 flex items-center justify-center relative overflow-hidden rounded-none">
              <div className="absolute inset-0 opacity-20 pattern-bg" />
              <div className="text-center text-white relative z-10">
                <MapPin size={48} className="text-school-gold mx-auto mb-3" />
                <h3 className="text-xl mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>Find Us</h3>
                <p className="text-gray-300 text-sm mb-4">Miyapur, Hyderabad, Telangana</p>
                <a
                  href="https://maps.google.com/?q=Miyapur,Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-school-gold text-school-navy text-xs font-bold px-6 py-2 uppercase tracking-widest hover:bg-white transition-colors font-sans"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Social & Quick */}
          <div className="space-y-4">
            <div className="bg-white p-6 border border-gray-100">
              <h3 className="text-school-navy font-bold mb-4 font-sans uppercase tracking-wider text-sm">Follow Us</h3>
              {[
                { name: 'Facebook', handle: '@SriVidyanikethanHS', color: 'bg-blue-600', icon: '📘' },
                { name: 'Instagram', handle: '@svidyanikethan', color: 'bg-pink-600', icon: '📸' },
                { name: 'YouTube', handle: 'SV High School', color: 'bg-red-600', icon: '▶️' },
              ].map(s => (
                <div key={s.name} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                  <span className="text-xl">{s.icon}</span>
                  <div>
                    <div className="text-school-navy font-bold text-sm font-sans">{s.name}</div>
                    <div className="text-gray-500 text-xs">{s.handle}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-school-gold p-6">
              <h3 className="text-school-navy font-bold mb-2 font-sans uppercase tracking-wider text-sm">School Code</h3>
              <p className="text-school-navy text-2xl font-bold" style={{ fontFamily: 'Lato, sans-serif' }}>AP150234</p>
              <p className="text-school-navy/70 text-xs mt-1">BSEAP Affiliation Number</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

