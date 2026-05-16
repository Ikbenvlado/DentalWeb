import type { Metadata } from 'next'
import Link from 'next/link'
import BookingForm from '@/components/BookingForm'
import { Clock, Phone, MapPin, CheckCircle, Mail, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Objednanie – DentaCare Klinika',
  description: 'Objednajte sa online na vyšetrenie. Jednoduchý 3-krokový formulár, výber termínu, potvrdenie emailom.',
}

const whyOnline = [
  'Dostupné 24 hodín, 7 dní v týždni',
  'Žiadne čakanie na telefóne',
  'Potvrdenie emailom do 24 hodín',
  'Jednoduché zrušenie alebo zmena termínu',
  'Výber konkrétneho lekára (na požiadanie)',
]

const openingHours = [
  { day: 'Pondelok – Piatok', time: '08:00 – 18:00', open: true },
  { day: 'Sobota', time: '08:00 – 12:00', open: true },
  { day: 'Nedeľa', time: 'Zatvorené', open: false },
]

const firstVisitSteps = [
  { num: '01', title: 'Príchod', desc: 'Prosíme prísť 5 minút pred termínom. Recepcja vás privíta.' },
  { num: '02', title: 'Dokumentácia', desc: 'Vyplníte zdravotný dotazník (dostupný aj online vopred).' },
  { num: '03', title: 'Prehliadka', desc: 'Lekár vykoná vstupné vyšetrenie a prekonzultuje liečebný plán.' },
  { num: '04', title: 'Plán liečby', desc: 'Dostanete jasný plán s cenami a odporúčaným postupom.' },
]

export default function BookingPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="hero-gradient pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-sky-600 transition-colors">Domov</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Objednanie</span>
          </div>
          <div className="max-w-2xl">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Online termín</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Objednajte sa online
            </h1>
            <p className="text-lg text-gray-600">
              Vyplňte formulár za 2 minúty. Potvrdenie dostanete emailom do 24 hodín.
            </p>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

            {/* Form – 2/3 width */}
            <div className="lg:col-span-2">
              <BookingForm />
            </div>

            {/* Sidebar – 1/3 width */}
            <div className="space-y-6">

              {/* Why online */}
              <div className="bg-sky-50 rounded-2xl p-6 border border-sky-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Shield size={18} className="text-sky-600" />
                  Prečo objednať online?
                </h3>
                <ul className="space-y-2.5">
                  {whyOnline.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <CheckCircle size={15} className="text-teal-500 mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Opening hours */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Clock size={18} className="text-sky-600" />
                  Otváracia doba
                </h3>
                <ul className="space-y-2.5">
                  {openingHours.map(({ day, time, open }) => (
                    <li key={day} className="flex items-center justify-between text-sm">
                      <span className={open ? 'text-gray-700' : 'text-gray-400'}>{day}</span>
                      <span className={`font-semibold ${open ? 'text-gray-900' : 'text-gray-400'}`}>{time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-bold text-gray-900 mb-4">Kontakt</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center shrink-0">
                      <Phone size={14} className="text-sky-600" />
                    </div>
                    <a href="tel:+421900123456" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
                      +421 900 123 456
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center shrink-0">
                      <Mail size={14} className="text-sky-600" />
                    </div>
                    <a href="mailto:info@dentacare.sk" className="text-gray-700 hover:text-sky-600 transition-colors">
                      info@dentacare.sk
                    </a>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={14} className="text-sky-600" />
                    </div>
                    <span className="text-gray-700">Mlynská 12<br />811 09 Bratislava</span>
                  </li>
                </ul>
              </div>

              {/* Urgency note */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <p className="text-sm font-semibold text-amber-800 mb-1">Urgentný prípad?</p>
                <p className="text-xs text-amber-700 leading-relaxed">
                  Ak máte silnú bolesť zuba alebo iný naliehavý stav, zavolajte nám priamo. Urgentné prípady riešime v deň zavolania.
                </p>
                <a
                  href="tel:+421900123456"
                  className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-amber-700 hover:text-amber-800 transition-colors"
                >
                  <Phone size={14} /> Zavolať teraz
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* First visit section */}
      <section className="py-16 bg-sky-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Prvá návšteva</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Čo vás čaká pri prvej návšteve</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {firstVisitSteps.map(({ num, title, desc }) => (
              <div key={num} className="bg-white rounded-2xl p-5 shadow-sm text-center">
                <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-sky-600 font-extrabold text-sm">{num}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1.5">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
