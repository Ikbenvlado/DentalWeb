import type { Metadata } from 'next'
import Link from 'next/link'
import { Award, CheckCircle, Users, Heart, ArrowRight, Star, GraduationCap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'O nás – DentaCare Klinika',
  description: 'Spoznajte náš skúsený tím zubných lekárov. Viac ako 15 rokov skúseností, certifikovaní špecialisti, moderná ambulancia v Bratislave.',
}

const doctors = [
  {
    name: 'Dr. Martin Kováč',
    title: 'Zubný lekár a chirurg',
    experience: '12 rokov praxe',
    specialization: 'Orálna chirurgia, Implantológia',
    bio: 'Dr. Kováč je vedúcim lekárom kliniky. Absolvoval štúdium na Lekárskej fakulte UK v Bratislave a stáže v Viedni a Prahe. Špecializuje sa na implantológiu a orálnu chirurgiu.',
    initials: 'MK',
    color: 'from-sky-400 to-sky-600',
    education: 'LF UK Bratislava, ÖGGZM Viedeň',
  },
  {
    name: 'Dr. Jana Horáková',
    title: 'Ortodontistka',
    experience: '8 rokov praxe',
    specialization: 'Ortodontica, Estetická stomatológia',
    bio: 'Dr. Horáková sa zameriava na ortodontickú liečbu detí aj dospelých. Je certifikovanou expertkou na systém Invisalign a tradičné kovové aj keramické rovnátka.',
    initials: 'JH',
    color: 'from-teal-400 to-teal-600',
    education: 'LF UPJŠ Košice, Invisalign Certified',
  },
  {
    name: 'Dr. Peter Novák',
    title: 'Zubný protetik',
    experience: '15 rokov praxe',
    specialization: 'Protetika, Korunky a mostíky',
    bio: 'Dr. Novák je najskúsenejším členom nášho tímu. Špecializuje sa na komplexnú protetickú rehabilitáciu, keramické korunky a mostíky na implantátoch.',
    initials: 'PN',
    color: 'from-emerald-400 to-emerald-600',
    education: 'LF UK Bratislava, EAO člen',
  },
  {
    name: 'Mgr. Mária Bencová',
    title: 'Dentálna hygienička',
    experience: '6 rokov praxe',
    specialization: 'Dentálna hygiena, Prevencia',
    bio: 'Mária je certifikovanou dentálnou hygieničkou s vášňou pre prevenciu. Pomáha pacientom udržiavať zdravé ďasná a zuby prostredníctvom profesionálneho čistenia a edukácie.',
    initials: 'MB',
    color: 'from-blue-400 to-blue-600',
    education: 'Slovenská zdravotnícka univerzita',
  },
]

const certifications = [
  'Slovenská komora zubných lekárov (SKZL)',
  'Európska akadémia osseointegrácie (EAO)',
  'ISO 9001:2015 – Systém manažérstva kvality',
  'Invisalign Certified Provider',
  'ÖGGZM – Rakúska spoločnosť orálnej chirurgie',
  'Člen Slovenskej stomatologickej spoločnosti',
]

const values = [
  { icon: Heart, title: 'Empatia', desc: 'Každý pacient je pre nás jedinečný. Počúvame, vysvetľujeme a liečime s rešpektom.' },
  { icon: Award, title: 'Odbornosť', desc: 'Kontinuálne vzdelávanie a najnovšie technológie sú naším štandardom.' },
  { icon: CheckCircle, title: 'Transparentnosť', desc: 'Vždy vám vopred povieme cenu, postup aj alternatívy liečby.' },
  { icon: Users, title: 'Tímovosť', desc: 'Spolupracujeme ako tím, aby sme pre vás našli to najlepšie riešenie.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="hero-gradient pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-sky-600 transition-colors">Domov</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">O nás</span>
          </div>
          <div className="max-w-3xl">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Naša klinika</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-5">
              Liečime s odbornosťou<br />a srdcom
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              DentaCare Klinika bola founded v roku 2009 s cieľom poskytnúť pacientom v Bratislave stomatologickú starostlivosť na európskej úrovni. Dnes sme tím 8 špecialistov s viac ako 60 rokmi spoločnej praxe.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Naše poslanie</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-5">
                Zdravý úsmev pre každého pacienta
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Veríme, že kvalitná zubná starostlivosť by mala byť dostupná každému. Preto ponúkame transparentné ceny, flexibilné platobné možnosti a spolupracujeme s väčšinou zdravotných poisťovní.
                </p>
                <p>
                  Naša ambulancia je vybavená najmodernejšou technológiou – od digitálneho röntgenu s minimálnou radiáciou, cez intraoálny 3D skener, až po laserové ošetrenie ďasien. Váš komfort a zdravie sú naša najvyššia priorita.
                </p>
                <p>
                  Za 15 rokov existencie sme ošetrili viac ako 2 000 spokojných pacientov a tešíme sa z ich dôvery. Mnohí k nám chodia celé rodiny – a to je pre nás najväčší kompliment.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-sky-50 rounded-xl p-4 text-center">
                  <p className="text-3xl font-extrabold text-sky-600">15+</p>
                  <p className="text-sm text-gray-600 mt-1">Rokov na trhu</p>
                </div>
                <div className="bg-teal-50 rounded-xl p-4 text-center">
                  <p className="text-3xl font-extrabold text-teal-600">2 000+</p>
                  <p className="text-sm text-gray-600 mt-1">Spokojných pacientov</p>
                </div>
              </div>
            </div>
            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-gray-50 rounded-2xl p-5 hover:bg-sky-50 transition-colors">
                  <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center mb-3">
                    <Icon size={18} className="text-sky-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1.5">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-24 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Náš tím</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Zoznámte sa s lekármi</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Skúsení odborníci, ktorí sa neustále vzdelávajú, aby vám poskytli tú najlepšiu starostlivosť.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map(({ name, title, experience, specialization, bio, initials, color, education }) => (
              <div
                key={name}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Avatar */}
                <div className={`bg-gradient-to-br ${color} h-40 flex items-center justify-center`}>
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/40">
                    <span className="text-3xl font-extrabold text-white">{initials}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-0.5">
                      {[1,2,3,4,5].map((s) => <Star key={s} size={12} className="text-yellow-400 fill-yellow-400" />)}
                    </div>
                    <span className="text-xs text-teal-600 font-semibold bg-teal-50 px-2 py-0.5 rounded-full">{experience}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-0.5">{name}</h3>
                  <p className="text-sky-600 text-sm font-medium mb-3">{title}</p>
                  <p className="text-gray-500 text-xs leading-relaxed mb-3">{bio}</p>
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex items-start gap-1.5">
                      <GraduationCap size={13} className="text-gray-400 mt-0.5 shrink-0" />
                      <p className="text-xs text-gray-400">{education}</p>
                    </div>
                    <div className="flex items-start gap-1.5 mt-1.5">
                      <Award size={13} className="text-sky-400 mt-0.5 shrink-0" />
                      <p className="text-xs text-gray-500">{specialization}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Kvalita & certifikáty</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-5">
                Overená odbornosť
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Naša klinika spĺňa najprísnejšie štandardy kvality a bezpečnosti. Pravidelne sa zúčastňujeme medzinárodných kongresov a absolvujeme kontinuálne vzdelávanie.
              </p>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-center gap-3 text-sm text-gray-700">
                    <div className="w-5 h-5 bg-teal-100 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle size={12} className="text-teal-600" />
                    </div>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { val: '60+', label: 'Rokov spoločnej praxe', color: 'bg-sky-600' },
                { val: '4.9★', label: 'Priemerné hodnotenie', color: 'bg-teal-600' },
                { val: '8', label: 'Špecialistov v tíme', color: 'bg-emerald-600' },
                { val: '100%', label: 'Sterilizácia nástrojov', color: 'bg-blue-600' },
              ].map(({ val, label, color }) => (
                <div key={label} className={`${color} rounded-2xl p-6 text-white text-center`}>
                  <p className="text-3xl font-extrabold mb-1">{val}</p>
                  <p className="text-white/80 text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery – placeholder */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Naša ambulancia</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Moderné prostredie</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { label: 'Recepcia', sub: 'Príjemné privítanie' },
              { label: 'Ordinácia', sub: 'Najmodernejšie vybavenie' },
              { label: 'Čakáreň', sub: 'Komfortné prostredie' },
            ].map(({ label, sub }, i) => (
              <div
                key={label}
                className={`rounded-2xl h-56 flex flex-col items-center justify-center text-white font-bold text-lg shadow-md ${
                  i === 0 ? 'bg-gradient-to-br from-sky-400 to-sky-600' :
                  i === 1 ? 'bg-gradient-to-br from-teal-400 to-teal-600' :
                            'bg-gradient-to-br from-emerald-400 to-emerald-600'
                }`}
              >
                <p className="text-xl font-extrabold">{label}</p>
                <p className="text-white/70 text-sm font-normal mt-1">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-teal-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Radi vás privítame
          </h2>
          <p className="text-sky-100 text-lg mb-8">
            Objednajte sa na prehliadku ešte dnes a zažite rozdiel profesionálnej starostlivosti.
          </p>
          <Link
            href="/objednanie"
            className="inline-flex items-center gap-2 bg-white text-sky-600 hover:bg-sky-50 font-bold px-8 py-4 rounded-full transition-all shadow-lg text-base"
          >
            Objednať sa online <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
