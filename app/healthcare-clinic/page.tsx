import { DemoNav } from '../components/DemoNav'
import { ScrollReveal } from '../components/ScrollReveal'
import { SectionHeader } from '../components/SectionHeader'
import { CTASection } from '../components/CTASection'

function BookingMockup() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(20,184,166,0.18)] border border-white/10">
        <div className="bg-slate-800 px-4 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="size-3 rounded-full bg-red-400/70" />
            <div className="size-3 rounded-full bg-yellow-400/70" />
            <div className="size-3 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 bg-slate-700 rounded-md h-5 flex items-center px-3">
            <span className="text-[11px] text-slate-400 font-mono">portal.clearcaremedical.com</span>
          </div>
        </div>

        <div className="bg-white p-5 space-y-4">
          {/* Doctor card */}
          <div className="flex items-center gap-3 p-3 bg-teal-50 border border-teal-100 rounded-xl">
            <div className="size-12 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-2xl shrink-0">
              👩‍⚕️
            </div>
            <div className="flex-1">
              <div className="font-bold text-slate-800 text-sm">Dr. Sarah Mitchell</div>
              <div className="text-slate-500 text-xs">Family Medicine · 4.9 ★ · 312 reviews</div>
            </div>
            <div className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full">
              Available
            </div>
          </div>

          {/* Date strip */}
          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2.5">Select a Date</div>
            <div className="flex gap-2">
              {[
                { d: 'Mon', n: '9' },
                { d: 'Tue', n: '10', active: true },
                { d: 'Wed', n: '11' },
                { d: 'Thu', n: '12' },
                { d: 'Fri', n: '13' },
              ].map((day) => (
                <div
                  key={day.n}
                  className={`flex-1 flex flex-col items-center py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                    day.active
                      ? 'bg-teal-600 text-white'
                      : 'bg-gray-100 text-slate-600'
                  }`}
                >
                  <span className="text-[10px] mb-0.5">{day.d}</span>
                  <span className="text-sm font-bold">{day.n}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Time slots */}
          <div>
            <div className="text-xs font-semibold text-slate-600 mb-2.5">Available Times</div>
            <div className="space-y-2">
              {[
                { time: '9:00 AM', open: false },
                { time: '10:30 AM', open: true, selected: true },
                { time: '2:00 PM', open: true },
                { time: '3:30 PM', open: true },
              ].map((slot) => (
                <div
                  key={slot.time}
                  className={`flex items-center px-4 py-2.5 rounded-xl text-sm ${
                    slot.selected
                      ? 'bg-teal-600 text-white font-semibold'
                      : slot.open
                      ? 'border border-gray-200 text-slate-700'
                      : 'bg-gray-50 text-slate-400'
                  }`}
                >
                  <div
                    className={`size-4 rounded-full border-2 mr-3 flex items-center justify-center shrink-0 ${
                      slot.selected ? 'border-white' : 'border-gray-300'
                    }`}
                  >
                    {slot.selected && <div className="size-2 rounded-full bg-white" />}
                  </div>
                  {slot.time}
                  {slot.open && !slot.selected && (
                    <span className="ml-auto text-[11px] font-medium text-emerald-500">Open</span>
                  )}
                  {!slot.open && (
                    <span className="ml-auto text-[11px] text-slate-400">Booked</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <button className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold py-3.5 rounded-xl transition-colors">
            Confirm Appointment
          </button>
        </div>
      </div>
    </div>
  )
}

const services = [
  { icon: '🩺', title: 'Primary Care', desc: 'Annual physicals, chronic disease management, and preventive care for all ages.' },
  { icon: '💻', title: 'Telehealth', desc: 'See a provider from home via secure video. Available same day, 7 days a week.' },
  { icon: '🦷', title: 'Dental Services', desc: 'Cleanings, X-rays, fillings, and cosmetic treatments all under one roof.' },
  { icon: '🧠', title: 'Mental Health', desc: 'Licensed therapists and psychiatrists available in person and by video.' },
  { icon: '🏃', title: 'Sports Medicine', desc: 'Injury evaluation, physical therapy, and performance optimization care.' },
  { icon: '👶', title: 'Pediatrics', desc: 'Well-child visits, vaccines, and specialized care from birth through age 18.' },
]

const steps = [
  { n: '01', title: 'Book Online', desc: 'Choose your provider, select a time, and confirm your visit in under 2 minutes.' },
  { n: '02', title: 'Complete Intake', desc: 'Fill out your health history and insurance info securely from any device.' },
  { n: '03', title: 'Meet Your Provider', desc: 'Arrive for your appointment or join via video. Your care, your choice.' },
  { n: '04', title: 'Follow Up', desc: 'Receive visit notes, prescriptions, and lab results directly in your patient portal.' },
]

const insurers = [
  'Aetna', 'Blue Cross', 'Cigna', 'UnitedHealth', 'Humana', 'Medicare', 'Medicaid', 'Tricare',
]

export default function HealthcareClinicPage() {
  return (
    <div className="min-h-screen bg-[#f0fdf9] text-slate-800">
      <DemoNav siteName="ClearCare Medical" accentClass="text-teal-600" bgClass="bg-white/95" />

      {/* Hero */}
      <section className="relative pt-10 min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-teal-700 via-teal-800 to-emerald-900">
        <div className="absolute inset-0 bg-grid pointer-events-none opacity-20" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-0 w-[500px] h-[400px] bg-teal-400/20 rounded-full blur-[130px] animate-float-a" />
          <div className="absolute bottom-1/4 right-0 w-[400px] h-[300px] bg-emerald-400/15 rounded-full blur-[100px] animate-float-b" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-14 items-center">
          <div className="text-white">
            <div className="hero-animate-1 inline-flex items-center gap-2 bg-white/15 border border-white/20 text-teal-100 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <span className="size-1.5 bg-teal-300 rounded-full" />
              Patient Portal
            </div>
            <h1 className="hero-animate-2 text-5xl sm:text-6xl font-bold tracking-tight leading-[1.07] mb-5">
              Care You Can{' '}
              <span className="bg-gradient-to-r from-teal-200 to-cyan-200 bg-clip-text text-transparent">
                Trust
              </span>
            </h1>
            <p className="hero-animate-3 text-xl text-teal-100 leading-relaxed mb-8">
              Book same-day appointments online, access your health records, and connect with
              top-rated providers. ClearCare puts you in control of your health.
            </p>
            <div className="hero-animate-4 flex flex-col sm:flex-row gap-3">
              <button className="bg-white text-teal-700 hover:bg-teal-50 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Book an Appointment
              </button>
              <button className="border border-white/25 text-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-xl transition-colors">
                Patient Portal Login
              </button>
            </div>

            <div className="hero-animate-5 flex flex-wrap gap-4 mt-8 text-sm text-teal-200">
              {['Same-day availability', 'Most insurance accepted', 'HIPAA compliant'].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span className="text-green-300 font-bold">✓</span> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-animate-3 relative rounded-2xl overflow-hidden min-h-[380px]">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1000"
              alt="Doctor reviewing patient records in a medical clinic"
              className="absolute inset-0 w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-teal-950/88 via-emerald-950/75 to-teal-900/60" />
            <div className="relative z-10 p-6 sm:p-8">
              <BookingMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12">
            <SectionHeader
              eyebrow="Our Specialties"
              title="Comprehensive Care, One Location"
              subtitle="From preventive wellness to specialty care, our team handles it all."
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 70}>
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  <div className="text-3xl mb-4">{s.icon}</div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="py-16 bg-teal-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="text-center mb-10">
            <div className="text-teal-200 text-xs font-bold uppercase tracking-widest mb-2">Insurance Accepted</div>
            <h2 className="text-2xl font-bold">We Work With Your Insurance</h2>
          </ScrollReveal>
          <div className="flex flex-wrap justify-center gap-4">
            {insurers.map((ins, i) => (
              <ScrollReveal key={ins} delay={i * 50}>
                <div className="bg-white/10 border border-white/15 text-white text-sm font-semibold px-5 py-2.5 rounded-xl">
                  {ins}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-14">
            <SectionHeader eyebrow="Your Visit" title="Simple from Start to Finish" />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <ScrollReveal key={s.n} delay={i * 100}>
                <div className="bg-teal-50 border border-teal-100 rounded-2xl p-7 h-full">
                  <div className="text-4xl font-bold text-teal-300 mb-4">{s.n}</div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8 sm:p-12">
              <SectionHeader
                eyebrow="Book Now"
                title="Request an Appointment"
                subtitle="We'll confirm your visit time within 30 minutes."
              />
              <form className="mt-8 space-y-4" action="#">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full border border-gray-200 text-slate-800 placeholder-gray-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full border border-gray-200 text-slate-800 placeholder-gray-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-200 text-slate-800 placeholder-gray-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-200 text-slate-800 placeholder-gray-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500"
                />
                <select className="w-full border border-gray-200 text-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500">
                  <option value="">Select a Service</option>
                  {services.map((s) => <option key={s.title}>{s.title}</option>)}
                </select>
                <select className="w-full border border-gray-200 text-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500">
                  <option value="">Preferred Visit Type</option>
                  <option>In-Person</option>
                  <option>Telehealth / Video</option>
                </select>
                <button
                  type="submit"
                  className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-4 rounded-xl transition-colors"
                >
                  Request Appointment
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Your Health Is Priority One"
        subtitle="Same-day appointments available. Accepting new patients. Telehealth ready."
        primaryLabel="Book Today"
        primaryHref="tel:+18005559876"
        secondaryLabel="Back to Portfolio"
        secondaryHref="/"
        gradientClass="from-teal-900 via-emerald-900 to-teal-900"
        primaryBtnClass="bg-teal-500 hover:bg-teal-400"
      />
    </div>
  )
}
