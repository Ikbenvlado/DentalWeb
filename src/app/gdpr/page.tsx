import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Ochrana osobných údajov (GDPR) – DentaCare',
  description: 'Informácie o spracovaní osobných údajov v zmysle nariadenia GDPR v zubnej ambulancii DentaCare.',
  robots: 'noindex',
}

export default function GdprPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-sky-600 hover:text-sky-700 font-medium mb-8 transition-colors"
        >
          <ArrowLeft size={16} />
          Späť na hlavnú stránku
        </Link>

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
              <Shield size={20} className="text-sky-600" />
            </div>
            <span className="text-sm font-semibold text-sky-600 uppercase tracking-widest">GDPR</span>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Ochrana osobných údajov</h1>
          <p className="text-gray-500 text-sm">Posledná aktualizácia: máj 2026</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-8 text-gray-700 text-sm leading-relaxed">

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">1. Prevádzkovateľ</h2>
            <p>
              Prevádzkovateľom osobných údajov je <strong>DentaCare Klinika, s.r.o.</strong>, so sídlom Mlynská 12,
              811 09 Bratislava, IČO: 12 345 678, zapísaná v Obchodnom registri Okresného súdu Bratislava I.
            </p>
            <p className="mt-2">
              Kontakt na zodpovednú osobu: <a href="mailto:gdpr@dentacare.sk" className="text-sky-600 hover:underline">gdpr@dentacare.sk</a>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">2. Aké údaje spracúvame</h2>
            <p>V závislosti od účelu spracúvame nasledujúce kategórie osobných údajov:</p>
            <ul className="mt-2 space-y-1.5 list-disc list-inside text-gray-600">
              <li>Identifikačné údaje – meno, priezvisko</li>
              <li>Kontaktné údaje – emailová adresa, telefónne číslo</li>
              <li>Zdravotné údaje – anamnéza, záznamy o ošetreniach (osobitná kategória podľa čl. 9 GDPR)</li>
              <li>Prevádzkové údaje – časy návštev, poznámky k liečbe</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">3. Účely a právny základ spracúvania</h2>
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-semibold text-gray-800 mb-1">Poskytovanie zdravotnej starostlivosti</p>
                <p className="text-gray-600">Právny základ: plnenie zmluvy a zákonná povinnosť (čl. 6 ods. 1 písm. b a c GDPR, zákon č. 576/2004 Z.z.).</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-semibold text-gray-800 mb-1">Online objednávanie a kontaktný formulár</p>
                <p className="text-gray-600">Právny základ: súhlas dotknutej osoby (čl. 6 ods. 1 písm. a GDPR). Súhlas môžete kedykoľvek odvolať.</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-semibold text-gray-800 mb-1">Oprávnené záujmy</p>
                <p className="text-gray-600">Vedenie internej agendy a zlepšovanie kvality služieb (čl. 6 ods. 1 písm. f GDPR).</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">4. Doba uchovávania</h2>
            <p>
              Zdravotná dokumentácia sa uchováva po dobu stanovenú zákonom č. 576/2004 Z.z. (spravidla 20 rokov).
              Údaje z kontaktného formulára a objednávok uchováme po dobu nevyhnutnú na vybavenie vašej žiadosti,
              maximálne 12 mesiacov od jej vyriešenia.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">5. Príjemcovia údajov</h2>
            <p>
              Vaše osobné údaje nepredávame tretím stranám. Môžu k nim mať prístup naši zmluvní spracovatelia
              (napr. poskytovateľ emailových služieb Resend, Inc.) výlučne na základe spracovateľských zmlúv
              a len v rozsahu nevyhnutnom na poskytnutie služby.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">6. Prenos do tretích krajín</h2>
            <p>
              Niektorí naši spracovateľ (napr. Resend, Inc.) sídlia v USA. Prenos prebieha na základe
              štandardných zmluvných doložiek schválených Európskou komisiou (čl. 46 GDPR).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">7. Vaše práva</h2>
            <p>Ako dotknutá osoba máte právo:</p>
            <ul className="mt-2 space-y-1.5 list-disc list-inside text-gray-600">
              <li><strong>na prístup</strong> k svojim osobným údajom (čl. 15 GDPR)</li>
              <li><strong>na opravu</strong> nesprávnych alebo neúplných údajov (čl. 16 GDPR)</li>
              <li><strong>na vymazanie</strong> („právo byť zabudnutý") za podmienok čl. 17 GDPR</li>
              <li><strong>na obmedzenie spracúvania</strong> (čl. 18 GDPR)</li>
              <li><strong>na prenosnosť</strong> údajov (čl. 20 GDPR)</li>
              <li><strong>namietať</strong> spracúvanie na základe oprávneného záujmu (čl. 21 GDPR)</li>
              <li><strong>odvolať súhlas</strong> kedykoľvek bez vplyvu na zákonnosť spracúvania pred odvolaním</li>
            </ul>
            <p className="mt-3">
              Žiadosť o uplatnenie práv posielajte na:{' '}
              <a href="mailto:gdpr@dentacare.sk" className="text-sky-600 hover:underline">gdpr@dentacare.sk</a>.
              Máte tiež právo podať sťažnosť na{' '}
              <a href="https://dataprotection.gov.sk" target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:underline">
                Úrad na ochranu osobných údajov SR
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">8. Súbory cookie</h2>
            <p>
              Táto webová stránka používa iba technicky nevyhnutné cookies potrebné na správne fungovanie.
              Nepoužívame analytické ani marketingové cookies bez vášho súhlasu.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">9. Zmeny zásad</h2>
            <p>
              Tieto zásady môžeme priebežne aktualizovať. Aktuálna verzia je vždy dostupná na tejto stránke.
              O podstatných zmenách vás budeme informovať emailom.
            </p>
          </section>
        </div>

        {/* Footer link */}
        <div className="text-center mt-8 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-sky-600 transition-colors"
          >
            <ArrowLeft size={14} />
            Späť na DentaCare.sk
          </Link>
        </div>

      </div>
    </div>
  )
}
