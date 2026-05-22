import { useState } from 'react';
import { CheckCircle, Calendar, FileText, CreditCard, Users } from 'lucide-react';

const steps = [
  { icon: FileText, step: '01', title: 'Fill Application', desc: 'Download or collect the application form from our school office or submit online.' },
  { icon: Users, step: '02', title: 'Entrance Test', desc: 'Students appear for a simple entrance assessment to understand their current learning level.' },
  { icon: Calendar, step: '03', title: 'Interview', desc: 'Parent-student interaction with the Principal and Admission Committee.' },
  { icon: CreditCard, step: '04', title: 'Fee Payment', desc: 'Complete admission by paying the prescribed fee and submitting required documents.' },
];

const docs = [
  'Birth Certificate (Original)',
  'Previous Class Mark Sheet / TC',
  'Aadhaar Card (Student & Parents)',
  'Passport-size Photographs (4)',
  'Caste Certificate (if applicable)',
  'Residence Proof',
];

export default function Admissions() {
  const [form, setForm] = useState({ name: '', class: '', parent: '', phone: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', class: '', parent: '', phone: '', email: '' });
  };

  return (
    <section id="admissions" className="py-20 bg-school-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="text-school-gold font-sans text-xs uppercase tracking-widest mb-2">Join Our Family</p>
          <h2 className="text-3xl md:text-4xl text-school-navy mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
            Admissions 2025–26
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-school-gold" />
            <div className="w-2 h-2 bg-school-gold rotate-45" />
            <div className="h-px w-16 bg-school-gold" />
          </div>
          <div className="inline-block bg-red-600 text-white text-xs font-bold px-6 py-2 font-sans uppercase tracking-widest animate-pulse">
            🔔 Admissions Open — Limited Seats Available
          </div>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {steps.map(({ icon: Icon, step, title, desc }, i) => (
            <div key={step} className="relative">
              <div className="bg-white p-6 border border-gray-100 hover:border-school-gold hover:shadow-lg transition-all duration-300 h-full">
                <div className="text-4xl font-bold text-school-gold/20 mb-3" style={{ fontFamily: 'Lato, sans-serif' }}>{step}</div>
                <div className="w-10 h-10 bg-school-navy flex items-center justify-center mb-4">
                  <Icon size={18} className="text-school-gold" />
                </div>
                <h3 className="text-school-navy font-bold mb-2 font-sans">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Lato, sans-serif' }}>{desc}</p>
              </div>
              {/* Arrow connector */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 z-10 w-4 h-4 bg-school-gold rotate-45 -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Documents & Fee */}
          <div className="space-y-8">
            <div className="bg-white p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl text-school-navy mb-6" style={{ fontFamily: 'Lato, sans-serif' }}>
                Required Documents
              </h3>
              <div className="space-y-3">
                {docs.map((d) => (
                  <div key={d} className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-school-gold flex-shrink-0" />
                    <span className="text-gray-600 text-sm" style={{ fontFamily: 'Lato, sans-serif' }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-school-navy text-white p-8">
              <h3 className="text-xl mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>Fee Structure 2025–26</h3>
              <div className="space-y-2 text-sm">
                {[
                  ['Class I – V (Annual)', '₹ 18,000'],
                  ['Class VI – VIII (Annual)', '₹ 22,000'],
                  ['Class IX – X (Annual)', '₹ 28,000'],
                  ['Registration Fee (One-time)', '₹ 500'],
                ].map(([label, fee]) => (
                  <div key={label} className="flex justify-between items-center border-b border-white/10 py-2">
                    <span className="text-gray-300">{label}</span>
                    <span className="text-school-gold font-bold font-sans">{fee}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-400 text-xs mt-4">* Merit scholarships available for eligible students. Installment options available.</p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="bg-white p-8 border border-gray-100 shadow-sm">
            <h3 className="text-xl text-school-navy mb-6" style={{ fontFamily: 'Lato, sans-serif' }}>
              Quick Enquiry
            </h3>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 p-6 text-center rounded">
                <CheckCircle size={40} className="text-green-500 mx-auto mb-3" />
                <h4 className="text-green-700 font-bold mb-1">Thank You!</h4>
                <p className="text-green-600 text-sm">We'll contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: 'name', label: "Student's Full Name", type: 'text', placeholder: 'Enter full name' },
                  { id: 'parent', label: "Parent / Guardian Name", type: 'text', placeholder: 'Enter parent name' },
                  { id: 'phone', label: 'Contact Number', type: 'tel', placeholder: '+91 98765 43210' },
                  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                ].map(f => (
                  <div key={f.id}>
                    <label className="block text-school-navy font-sans text-xs uppercase tracking-wider font-bold mb-1">{f.label}</label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.id]}
                      onChange={e => setForm(p => ({ ...p, [f.id]: e.target.value }))}
                      className="w-full border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-school-gold transition-colors"
                      required
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-school-navy font-sans text-xs uppercase tracking-wider font-bold mb-1">Applying for Class</label>
                  <select
                    value={form.class}
                    onChange={e => setForm(p => ({ ...p, class: e.target.value }))}
                    className="w-full border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:border-school-gold transition-colors"
                    required
                  >
                    <option value="">Select Class</option>
                    {['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'].map(c => (
                      <option key={c} value={c}>Class {c}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn-primary w-full text-center">
                  Submit Enquiry
                </button>
                <p className="text-gray-400 text-xs text-center">
                  Or call us directly: <a href="tel:+919876543210" className="text-school-navy font-bold">+91 98765 43210</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

