import Link from 'next/link'
import Image from 'next/image'
import {
  Shield, Clock, Award, Smile, ChevronRight, Star,
  Phone, MapPin, ArrowRight, CheckCircle, Users, Calendar, HeartHandshake,
  Zap, Sparkles, Activity
} from 'lucide-react'

const services = [
  {
    icon: Shield,
    color: 'bg-sky-100 text-sky-600',
    title: 'Preventívna prehliadka',
    desc: 'Pravidelné kontroly pre zdravý úsmev. Včasná detekcia problémov šetrí čas aj peniaze.',
  },
  {
    icon: Sparkles,
    color: 'bg-teal-100 text-teal-600',
    title: 'Dentálna hygiena',
    desc: 'Profesionálne čistenie, odstránenie zubného kameňa a leštenie pre žiarivý úsmev.',
  },
  {
    icon: Smile,
    color: 'bg-emerald-100 text-emerald-600',
    title: 'Bielenie zubov',
    desc: 'Profesionálne bielenie až o 8 odtieňov. Bezpečné, efektívne a dlhotrvajúce výsledky.',
  },
  {
    icon: Zap,
    color: 'bg-blue-100 text-blue-600',
    title: 'Implantáty',
    desc: 'Titanové implantáty pre trvalé riešenie chýbajúcich zubov. Prirodzený vzhľad a funkcia.',
  },
  {
    icon: Activity,
    color: 'bg-indigo-100 text-indigo-600',
    title: 'Ortodontica',
    desc: 'Rovnátka a transparentné alignery pre dokonale rovné zuby v každom veku.',
  },
  {
    icon: Award,
    color: 'bg-purple-100 text-purple-600',
    title: 'Korunky a mostíky',
    desc: 'Keramické korunky a mostíky s prirodzeným vzhľadom a dlhou životnosťou.',
  },
]

const whyUs = [
  {
    icon: Zap,
    title: 'Špičkové vybavenie',
    desc: 'Najmodernejšia technológia vrátane digitálneho RTG, 3D skenera a laserových ošetrení.',
  },
  {
    icon: Users,
    title: 'Skúsený tím',
    desc: 'Náš tím 8 špecialistov má dokopy viac ako 60 rokov klinickej praxe.',
  },
  {
    icon: HeartHandshake,
    title: 'Bezbolestná liečba',
    desc: 'Moderné anestetické metódy zaručujú maximálny komfort aj pri náročných zákrokoch.',
  },
  {
    icon: Calendar,
    title: 'Flexibilné termíny',
    desc: 'Online objednávanie 24/7. Otvorení aj v sobotu. Urgentné prípady riešime v deň zavolania.',
  },
]

const testimonials = [
  {
    name: 'Martina K.',
    text: 'Konečne som našla zubnú ambulanciu, kde sa cítim príjemne. Personál je veľmi milý, ordinácia čistá a moderná. Odporúčam každému!',
    rating: 5,
    date: 'Február 2025',
    initials: 'MK',
    color: 'bg-sky-100 text-sky-600',
  },
  {
    name: 'Tomáš H.',
    text: 'Dal som si urobiť implantát po rokoch odkladania. Celý proces prebehol bezbolestne a výsledok je skvelý. Dr. Novák je profesionál.',
    rating: 5,
    date: 'Január 2025',
    initials: 'TH',
    color: 'bg-teal-100 text-teal-600',
  },
  {
    name: 'Lucia B.',
    text: 'Bielenie zubov pred svadbou – výsledok bol úžasný! Viac ako 6 odtieňov rozdiel. Veľmi som spokojná so službami DentaCare.',
    rating: 5,
    date: 'December 2024',
    initials: 'LB',
    color: 'bg-emerald-100 text-emerald-600',
  },
]

const stats = [
  { value: '15+', label: 'Rokov skúseností' },
  { value: '2 000+', label: 'Spokojných pacientov' },
  { value: '8', label: 'Špecialistov' },
  { value: '98%', label: 'Úspešnosť liečby' },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-gradient min-h-screen flex items-center pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left */}
            <div className="animate-slide-up">
              <span className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <CheckCircle size={14} />
                Váš úsmev je naša priorita
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
                Moderná zubná
                <span className="block gradient-text">starostlivosť</span>
                s láskou k pacientom
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
                Privítajte nás v DentaCare – modernej zubnej klinike v Bratislave. Ponúkame komplexnú starostlivosť o vaše zuby s dôrazom na komfort, bezbolestnosť a najvyššiu kvalitu.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link
                  href="/objednanie"
                  className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-7 py-4 rounded-full transition-all shadow-lg shadow-sky-200 hover:shadow-xl hover:shadow-sky-200 active:scale-95 text-base"
                >
                  Objednať sa online
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/sluzby"
                  className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-sky-300 text-gray-700 hover:text-sky-600 font-semibold px-7 py-4 rounded-full transition-all text-base hover:bg-sky-50"
                >
                  Zistiť viac o službách
                </Link>
              </div>
              {/* Trust badges */}
              <div className="flex flex-wrap gap-5">
                {[
                  { icon: Award, text: '15+ rokov skúseností' },
                  { icon: CheckCircle, text: 'Certifikovaní lekári' },
                  { icon: Clock, text: 'Online termíny 24/7' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-sm text-gray-600">
                    <Icon size={16} className="text-teal-500" />
                    <span className="font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right – hero image */}
            <div className="animate-slide-in-right relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/hero.png"
                  alt="Moderná zubná ordinácia DentaCare"
                  width={700}
                  height={520}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2 border border-gray-100">
                <div className="w-8 h-8 bg-teal-100 rounded-xl flex items-center justify-center">
                  <CheckCircle size={16} className="text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">ISO certifikát</p>
                  <p className="text-xs text-gray-500">Overená kvalita</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-3 flex items-center gap-2 border border-gray-100">
                <div className="w-8 h-8 bg-sky-100 rounded-xl flex items-center justify-center">
                  <Calendar size={16} className="text-sky-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">Online booking</p>
                  <p className="text-xs text-gray-500">Dostupné 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-14 bg-sky-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-3xl md:text-4xl font-extrabold text-white mb-1">{value}</p>
                <p className="text-sky-200 text-sm font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Čo ponúkame</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Naše služby</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Komplexná zubná starostlivosť pod jednou strechou. Od preventívnych prehliadok až po pokročilé estetické zákroky.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, color, title, desc }) => (
              <div
                key={title}
                className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:border-sky-100 hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{desc}</p>
                <Link href="/sluzby" className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors">
                  Viac info <ChevronRight size={15} />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/sluzby"
              className="inline-flex items-center gap-2 border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white font-semibold px-7 py-3 rounded-full transition-all"
            >
              Všetky služby <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-20 md:py-28 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Naše výhody</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
                Prečo si vybrať DentaCare?
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Sme moderná zubná ambulancia, kde sa spája odbornosť s ľudskosťou. Každý pacient je pre nás wyjimočný a zaslúži si individuálny prístup.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {whyUs.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} className="text-sky-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm mb-1">{title}</h4>
                      <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/o-nas"
                className="inline-flex items-center gap-2 mt-8 bg-sky-600 hover:bg-sky-700 text-white font-semibold px-7 py-3 rounded-full transition-all shadow-sm"
              >
                Zoznámte sa s nami <ArrowRight size={16} />
              </Link>
            </div>
            {/* Visual */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Digitálne RTG', sub: 'Nízka radiácia', color: 'from-sky-400 to-sky-600' },
                { label: '3D skener', sub: 'Presná diagnostika', color: 'from-teal-400 to-teal-600' },
                { label: 'Laserová liečba', sub: 'Bezbolestná', color: 'from-emerald-400 to-emerald-600' },
                { label: 'Klimatizácia', sub: 'Pohodlné prostredie', color: 'from-blue-400 to-blue-600' },
              ].map(({ label, sub, color }) => (
                <div key={label} className={`bg-gradient-to-br ${color} rounded-2xl p-5 text-white`}>
                  <p className="font-bold text-base">{label}</p>
                  <p className="text-white/70 text-xs mt-1">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Recenzie</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Čo hovoria naši pacienti</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, text, rating, date, initials, color }) => (
              <div key={name} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className={`w-10 h-10 ${color} rounded-full flex items-center justify-center font-bold text-sm`}>
                    {initials}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{name}</p>
                    <p className="text-gray-400 text-xs">{date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Objednajte sa ešte dnes
          </h2>
          <p className="text-sky-100 text-lg mb-8 max-w-xl mx-auto">
            Prvá konzultácia je zadarmo. Online objednávanie je jednoduché, rýchle a dostupné 24 hodín denne.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/objednanie"
              className="inline-flex items-center justify-center gap-2 bg-white text-sky-600 hover:bg-sky-50 font-bold px-8 py-4 rounded-full transition-all shadow-lg text-base active:scale-95"
            >
              Objednať sa online <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+421900123456"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/50 hover:border-white text-white font-semibold px-8 py-4 rounded-full transition-all text-base"
            >
              <Phone size={18} /> Zavolať nám
            </a>
          </div>
        </div>
      </section>

      {/* ── QUICK INFO STRIP ── */}
      <section className="bg-gray-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3 text-gray-300">
              <MapPin size={18} className="text-sky-400 shrink-0" />
              <span className="text-sm">Mlynská 12, 811 09 Bratislava</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-300">
              <Phone size={18} className="text-sky-400 shrink-0" />
              <a href="tel:+421900123456" className="text-sm hover:text-sky-400 transition-colors">+421 900 123 456</a>
            </div>
            <div className="flex items-center justify-center sm:justify-end gap-3 text-gray-300">
              <Clock size={18} className="text-sky-400 shrink-0" />
              <span className="text-sm">Po–Pia: 8:00–18:00 · So: 8:00–12:00</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
