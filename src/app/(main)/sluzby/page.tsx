import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Shield, Sparkles, Smile, Zap, Activity, Award,
  Circle, Scan, ArrowRight, CheckCircle, Clock
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Služby – DentaCare Klinika',
  description: 'Komplexné zubné služby: preventívne prehliadky, dentálna hygiena, bielenie, implantáty, ortodontica a ďalšie. Zistite viac o našich zákrokoch.',
}

const services = [
  {
    icon: Shield,
    color: 'bg-sky-100 text-sky-600',
    badge: 'bg-sky-100 text-sky-700',
    gradient: 'from-sky-400 to-sky-600',
    title: 'Preventívna prehliadka',
    price: 'od 25 €',
    duration: '30–45 min',
    desc: 'Komplexná prehliadka ústnej dutiny vrátane kontroly každého zuba, vyšetrenia ďasien a lymfatických uzlín. Odporúčame 2× ročne.',
    includes: [
      'Vizuálna kontrola všetkých zubov',
      'Vyšetrenie stavu ďasien',
      'Detekcia zubného kazu (sonda)',
      'Konzultácia a odporúčania',
      'Fotodokumentácia (na požiadanie)',
    ],
  },
  {
    icon: Sparkles,
    color: 'bg-teal-100 text-teal-600',
    badge: 'bg-teal-100 text-teal-700',
    gradient: 'from-teal-400 to-teal-600',
    title: 'Dentálna hygiena',
    price: 'od 45 €',
    duration: '45–60 min',
    desc: 'Profesionálne odstránenie zubného kameňa a povlakov ultrazvukovou metódou, leštenie a fluoridácia. Základ zdravých zubov na celý život.',
    includes: [
      'Odstránenie zubného kameňa (ultrazvuk)',
      'Leštenie zubov (airflow)',
      'Fluoridácia emailu',
      'Inštrukcia správneho čistenia',
      'Interdentálne pomôcky',
    ],
  },
  {
    icon: Smile,
    color: 'bg-emerald-100 text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-700',
    gradient: 'from-emerald-400 to-emerald-600',
    title: 'Bielenie zubov',
    price: 'od 120 €',
    duration: '60–90 min',
    desc: 'Profesionálne bielenie v ambulancii systémom Beyond Polus. Výsledok až o 8 odtieňov svetlejší bez poškodenia zubnej skloviny.',
    includes: [
      'Ambulantné bielenie Beyond Polus',
      'Ochrana ďasien pred gélom',
      'Až 8 odtieňov rozdiel',
      'Domáce bielenie (doplnkové sety)',
      'Kontrolné stretnutie',
    ],
  },
  {
    icon: Circle,
    color: 'bg-blue-100 text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
    gradient: 'from-blue-400 to-blue-600',
    title: 'Zubná výplň',
    price: 'od 35 €',
    duration: '30–60 min',
    desc: 'Biela kompozitná výplň v prirodzenej farbe vašich zubov. Trvanlivá, estetická a bezpečná náhrada za zastaralé amalgámové plomby.',
    includes: [
      'Diagnostika RTG snímkou',
      'Lokálna anestézia',
      'Kompozitná (biela) výplň',
      'Tvarovanie a leštenie',
      'Kontrola zahryznutia',
    ],
  },
  {
    icon: Award,
    color: 'bg-purple-100 text-purple-600',
    badge: 'bg-purple-100 text-purple-700',
    gradient: 'from-purple-400 to-purple-600',
    title: 'Korunky a mostíky',
    price: 'od 280 €',
    duration: '2 návštevy',
    desc: 'Keramické korunky a mostíky s dlhou životnosťou a perfektnou estetikou. Vhodné pre poškodené zuby aj náhradu chýbajúcich zubov.',
    includes: [
      'Predbežné vyšetrenie a plán',
      'Zbrúsenie a odtlačok / 3D sken',
      'Dočasná korunka po dobu výroby',
      'Cirkónová alebo keramická koruna',
      'Cementácia a kontrola',
    ],
  },
  {
    icon: Zap,
    color: 'bg-amber-100 text-amber-600',
    badge: 'bg-amber-100 text-amber-700',
    gradient: 'from-amber-400 to-amber-600',
    title: 'Implantáty',
    price: 'od 650 €',
    duration: '2–4 návštevy',
    desc: 'Titanový implantát je najbližšou náhradou prirodzeného zuba. Trvalé, stabilné riešenie bez poškodenia susedných zubov.',
    includes: [
      'Röntgen / CT vyšetrenie čeľuste',
      'Chirurgické zavedenie titánového implantátu',
      'Liečebná pauza (osseointegrácia)',
      'Nasadenie keramickej korunky',
      'Doživotná záruka na implantát',
    ],
  },
  {
    icon: Activity,
    color: 'bg-rose-100 text-rose-600',
    badge: 'bg-rose-100 text-rose-700',
    gradient: 'from-rose-400 to-rose-600',
    title: 'Ortodontica',
    price: 'od 800 €',
    duration: 'Dlhodobá liečba',
    desc: 'Rovnátka kovové, keramické aj neviditeľné alignery Invisalign. Korigoujeme abnormálne postavenie zubov u detí aj dospelých.',
    includes: [
      'Ortodontické vyšetrenie a plán liečby',
      'Odtlačky / digitálny 3D sken',
      'Výber typu rovnátok / alignerov',
      'Mesačné kontroly a korekcie',
      'Retainer po ukončení liečby',
    ],
  },
  {
    icon: Scan,
    color: 'bg-gray-100 text-gray-600',
    badge: 'bg-gray-100 text-gray-700',
    gradient: 'from-gray-400 to-gray-600',
    title: 'RTG / Röntgen',
    price: 'od 15 €',
    duration: '10–15 min',
    desc: 'Digitálny röntgen s minimálnou radiáciou. Bodová snímka, panoramatický RTG, CBCT 3D sken pre presné plánowanie zákrokov.',
    includes: [
      'Digitálny röntgen (nízka radiácia)',
      'Bodová snímka jedného zuba',
      'Panoramatický RTG celej čeľuste',
      'CBCT 3D skenovanie (na požiadanie)',
      'Okamžitý digitálny výsledok',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="hero-gradient pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-sky-600 transition-colors">Domov</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Služby</span>
          </div>
          <div className="max-w-3xl">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Čo ponúkame</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-5">
              Komplexná zubná<br />starostlivosť
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Od preventívnych prehliadok až po pokročilé protetické a ortodontické zákroky. Všetky služby poskytujeme na jednom mieste, s najmodernejšou technológiou.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map(({ icon: Icon, color, gradient, title, price, duration, desc, includes }) => (
              <div
                key={title}
                className="group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Card header */}
                <div className={`bg-gradient-to-r ${gradient} p-6 flex items-start gap-4`}>
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-white font-bold text-xl mb-1">{title}</h2>
                    <div className="flex items-center gap-3">
                      <span className="text-white/90 font-semibold text-base">{price}</span>
                      <span className="text-white/60 text-sm">·</span>
                      <span className="flex items-center gap-1 text-white/70 text-sm">
                        <Clock size={13} /> {duration}
                      </span>
                    </div>
                  </div>
                </div>
                {/* Card body */}
                <div className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{desc}</p>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Čo je zahrnuté</h4>
                  <ul className="space-y-2 mb-6">
                    {includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                        <CheckCircle size={15} className="text-teal-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/objednanie"
                    className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all"
                  >
                    Objednať sa <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance note */}
      <section className="py-14 bg-sky-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <CheckCircle size={32} className="text-teal-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Spolupráca so zdravotnými poisťovňami</h2>
          <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Sme zmluvnou ambulanciou VšZP, Dôvera a Union. Preventívne prehliadky a základné ošetrenia sú čiastočne alebo plne hradené z verejného zdravotného poistenia. Pred zákrokom vám vždy vysvetlíme, čo poisťovňa hradí.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-teal-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Nevieš, čo potrebuješ?
          </h2>
          <p className="text-sky-100 text-lg mb-8">
            Objednaj sa na bezplatnú konzultáciu. Naši lekári posúdia stav vašich zubov a navrhnú individuálny plán liečby.
          </p>
          <Link
            href="/objednanie"
            className="inline-flex items-center gap-2 bg-white text-sky-600 hover:bg-sky-50 font-bold px-8 py-4 rounded-full transition-all shadow-lg"
          >
            Bezplatná konzultácia <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
