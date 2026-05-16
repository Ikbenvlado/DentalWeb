import type { Metadata } from 'next'
import Link from 'next/link'
import { Info, CreditCard, Building2, Banknote, CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Cenník – DentaCare Klinika',
  description: 'Transparentný cenník zubných služieb. Preventívna prehliadka od 25€, hygiena od 45€, bielenie od 120€, implantáty od 650€.',
}

const categories = [
  {
    title: 'Preventíva a diagnostika',
    color: 'border-sky-200',
    headerColor: 'bg-sky-50',
    items: [
      { name: 'Preventívna prehliadka', price: '25 €', note: 'Čiastočne hradené poisťovňou' },
      { name: 'Digitálny RTG snímok (1 zub)', price: '15 €', note: '' },
      { name: 'Panoramatický RTG', price: '35 €', note: '' },
      { name: 'CBCT 3D skenovanie', price: '80 €', note: 'Kompletné 3D zobrazenie čeľuste' },
      { name: 'Vstupná konzultácia', price: 'Zadarmo', note: 'Pre nových pacientov' },
    ],
  },
  {
    title: 'Dentálna hygiena',
    color: 'border-teal-200',
    headerColor: 'bg-teal-50',
    items: [
      { name: 'Profesionálne čistenie (škálujúca)', price: '45 €', note: '' },
      { name: 'Airflow (pieskovanie)', price: '60 €', note: 'Odstránenie pigmentácií a povrchových farbív' },
      { name: 'Fluoridácia', price: '15 €', note: 'Posilnenie emailu' },
      { name: 'Kompletná hygiena + airflow', price: '75 €', note: 'Výhodný balík' },
      { name: 'Hygiena (deti do 15 rokov)', price: '35 €', note: '' },
    ],
  },
  {
    title: 'Estetická stomatológia',
    color: 'border-emerald-200',
    headerColor: 'bg-emerald-50',
    items: [
      { name: 'Ambulantné bielenie (Beyond Polus)', price: '120 €', note: 'Výsledok za 1 návštevu' },
      { name: 'Domáce bielenie (nočné dlahy)', price: '80 €', note: 'Vrátane odtlačkov a gélu' },
      { name: 'Kombinovaná metóda (ambulancia + domov)', price: '170 €', note: 'Najlepší výsledok' },
      { name: 'Kompozitná fazeta (1 zub)', price: '120 €', note: '' },
      { name: 'Keramická fazeta (1 zub)', price: '280 €', note: 'Dlhotrvajúci výsledok' },
    ],
  },
  {
    title: 'Ošetrenia a výplne',
    color: 'border-blue-200',
    headerColor: 'bg-blue-50',
    items: [
      { name: 'Kompozitná výplň (biela) – 1 plocha', price: '35 €', note: '' },
      { name: 'Kompozitná výplň (biela) – 2–3 plochy', price: '55 €', note: '' },
      { name: 'Endodonтické ošetrenie – 1-kanálový', price: '80 €', note: 'Liečba koreňového kanálika' },
      { name: 'Endodonтické ošetrenie – 3-kanálový', price: '150 €', note: '' },
      { name: 'Extrakcia zuba (jednoduchá)', price: '30 €', note: '' },
      { name: 'Chirurgická extrakcia', price: '80 €', note: 'Vrátane stehov' },
    ],
  },
  {
    title: 'Korunky a protetika',
    color: 'border-purple-200',
    headerColor: 'bg-purple-50',
    items: [
      { name: 'Cirkónová korunka (1 zub)', price: '280 €', note: 'Najvyššia estetika, celokeramická' },
      { name: 'Keramická korunka na kove', price: '220 €', note: '' },
      { name: 'Mostík (3 článkový)', price: '750 €', note: 'Keramika na kove' },
      { name: 'Snímateľná protéza (čiastočná)', price: 'od 350 €', note: 'Podľa rozsahu' },
      { name: 'Totálna protéza', price: 'od 600 €', note: 'Horná alebo dolná' },
    ],
  },
  {
    title: 'Implantológia',
    color: 'border-amber-200',
    headerColor: 'bg-amber-50',
    items: [
      { name: 'Titanový implantát (Straumann)', price: '650 €', note: 'Svetová špička, doživotná záruka' },
      { name: 'Korunka na implantáte (cirkón)', price: '280 €', note: '' },
      { name: 'Komplexný implantát s korunkou', price: '900 €', note: 'Výhodný balík' },
      { name: 'Kostná augmentácia', price: 'od 200 €', note: 'Podľa rozsahu' },
      { name: 'Sínuslift', price: 'od 400 €', note: 'Zvýšenie kostného tkaniva' },
    ],
  },
  {
    title: 'Ortodontica',
    color: 'border-rose-200',
    headerColor: 'bg-rose-50',
    items: [
      { name: 'Ortodontické vyšetrenie', price: '30 €', note: 'Vstupné vyšetrenie a plán liečby' },
      { name: 'Fixné kovové rovnátka', price: 'od 800 €', note: 'Cena za jednu čeľusť' },
      { name: 'Fixné keramické rovnátka', price: 'od 1 100 €', note: 'Cena za jednu čeľusť' },
      { name: 'Invisalign alignery (Lite)', price: 'od 1 200 €', note: 'Jednoduché prípady' },
      { name: 'Invisalign alignery (Full)', price: 'od 2 200 €', note: 'Komplexná liečba' },
      { name: 'Retainer (fixný drôt)', price: '80 €', note: 'Po ukončení liečby' },
    ],
  },
]

const paymentMethods = [
  { icon: Banknote, title: 'Hotovosť', desc: 'Prijímame platbu v hotovosti v eurách.' },
  { icon: CreditCard, title: 'Platobná karta', desc: 'Visa, Mastercard, kontaktless platby.' },
  { icon: Building2, title: 'Zdravotné poisťovne', desc: 'VšZP, Dôvera, Union – zmluvná ambulancia.' },
]

export default function PricingPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="hero-gradient pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-sky-600 transition-colors">Domov</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Cenník</span>
          </div>
          <div className="max-w-3xl">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Transparentné ceny</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-5">
              Cenník služieb
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Veríme v transparentnosť. Pred každým zákrokom vám vopred povieme cenu a vysvetlíme, čo je hradené z poistenia. Žiadne prekvapenia na konci.
            </p>
          </div>
        </div>
      </section>

      {/* Info banner */}
      <div className="bg-sky-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3 text-white text-sm justify-center flex-wrap gap-y-1">
          <Info size={16} className="shrink-0" />
          <span>Ceny sú orientačné a môžu sa líšiť v závislosti od individuálneho stavu. Presná cena bude stanovená po vstupnej prehliadke.</span>
        </div>
      </div>

      {/* Pricing tables */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {categories.map(({ title, color, headerColor, items }) => (
            <div key={title} className={`border ${color} rounded-2xl overflow-hidden`}>
              <div className={`${headerColor} px-6 py-4`}>
                <h2 className="font-bold text-gray-900 text-lg">{title}</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {items.map(({ name, price, note }) => (
                  <div key={name} className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{name}</p>
                      {note && <p className="text-xs text-gray-400 mt-0.5">{note}</p>}
                    </div>
                    <span className={`text-sm font-bold ml-4 shrink-0 ${
                      price === 'Zadarmo' ? 'text-teal-600' : 'text-gray-900'
                    }`}>
                      {price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Insurance section */}
      <section className="py-16 bg-sky-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Poisťovne</p>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Zmluvná ambulancia</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Sme zmluvnou ambulanciou všetkých troch slovenských zdravotných poisťovní. Preventívne prehliadky (2× ročne u dospelých, 3× ročne u detí) sú plne hradené. Základné ošetrenia sú čiastočne refundované.
              </p>
              <ul className="space-y-2">
                {[
                  'VšZP – Všeobecná zdravotná poisťovňa',
                  'Dôvera zdravotná poisťovňa',
                  'Union zdravotná poisťovňa',
                ].map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle size={15} className="text-teal-500" /> {p}
                  </li>
                ))}
              </ul>
            </div>
            {/* Payment methods */}
            <div>
              <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Platby</p>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Spôsoby platby</h2>
              <div className="space-y-3">
                {paymentMethods.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                    <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-sky-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-teal-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Máte otázky k cenám?
          </h2>
          <p className="text-sky-100 text-lg mb-8">
            Zavolajte nám alebo sa objednajte na bezplatnú konzultáciu – presne vám povieme, čo vás čaká.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/objednanie"
              className="inline-flex items-center justify-center gap-2 bg-white text-sky-600 hover:bg-sky-50 font-bold px-8 py-4 rounded-full transition-all shadow-lg"
            >
              Objednať sa <ArrowRight size={18} />
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/50 hover:border-white text-white font-semibold px-8 py-4 rounded-full transition-all"
            >
              Kontaktovať nás
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
