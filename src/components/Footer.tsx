import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react'

const navLinks = [
  { href: '/',           label: 'Domov' },
  { href: '/o-nas',      label: 'O nás' },
  { href: '/sluzby',     label: 'Služby' },
  { href: '/cennik',     label: 'Cenník' },
  { href: '/objednanie', label: 'Objednanie' },
  { href: '/kontakt',    label: 'Kontakt' },
]

const services = [
  { href: '/sluzby', label: 'Preventívna prehliadka' },
  { href: '/sluzby', label: 'Dentálna hygiena' },
  { href: '/sluzby', label: 'Bielenie zubov' },
  { href: '/sluzby', label: 'Implantáty' },
  { href: '/sluzby', label: 'Ortodontica' },
  { href: '/sluzby', label: 'Korunky a mostíky' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-sky-600 rounded-xl flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 3 2C2 2 2 3 2 4C2 7 4 9 6 10C6 13 7 18 9 20C10 22 11 22 12 22C13 22 14 22 15 20C17 18 18 13 18 10C20 9 22 7 22 4C22 3 22 2 21 2C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z" fill="white"/>
                </svg>
              </div>
              <div>
                <span className="text-white text-lg font-bold">DentaCare</span>
                <span className="block text-xs text-sky-400 font-medium -mt-0.5">Klinika</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Váš spolahlivý partner v oblasti zubnej starostlivosti. Moderné vybavenie, skúsení lekári a príjemné prostredie pre každého pacienta.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 bg-gray-800 hover:bg-sky-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 bg-gray-800 hover:bg-sky-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Navigácia</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Služby</h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="text-sm hover:text-sky-400 transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={16} className="mt-0.5 text-sky-400 shrink-0" />
                <span>Mlynská 12<br />811 09 Bratislava</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-sky-400 shrink-0" />
                <a href="tel:+421900123456" className="hover:text-sky-400 transition-colors">
                  +421 900 123 456
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail size={16} className="text-sky-400 shrink-0" />
                <a href="mailto:info@dentacare.sk" className="hover:text-sky-400 transition-colors">
                  info@dentacare.sk
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm pt-1">
                <Clock size={16} className="mt-0.5 text-sky-400 shrink-0" />
                <div>
                  <div>Po–Pia: 8:00–18:00</div>
                  <div>Sobota: 8:00–12:00</div>
                  <div className="text-gray-600">Nedeľa: Zatvorené</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} DentaCare Klinika. Všetky práva vyhradené.</p>
          <div className="flex items-center gap-5">
            <Link href="#" className="hover:text-gray-400 transition-colors">Ochrana osobných údajov</Link>
            <Link href="#" className="hover:text-gray-400 transition-colors">Podmienky použitia</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
