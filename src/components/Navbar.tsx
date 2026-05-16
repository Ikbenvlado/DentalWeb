'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'
import clsx from 'clsx'

const navLinks = [
  { href: '/',          label: 'Domov' },
  { href: '/o-nas',     label: 'O nás' },
  { href: '/sluzby',    label: 'Služby' },
  { href: '/cennik',    label: 'Cenník' },
  { href: '/kontakt',   label: 'Kontakt' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-sky-600 rounded-xl flex items-center justify-center shadow-sm group-hover:bg-sky-700 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 3.5 3.5 2 3 2C2 2 2 3 2 4C2 7 4 9 6 10C6 13 7 18 9 20C10 22 11 22 12 22C13 22 14 22 15 20C17 18 18 13 18 10C20 9 22 7 22 4C22 3 22 2 21 2C20.5 2 18.5 3.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z" fill="white"/>
              </svg>
            </div>
            <div>
              <span className={clsx(
                'text-lg font-bold tracking-tight transition-colors',
                scrolled ? 'text-gray-900' : 'text-gray-900'
              )}>
                DentaCare
              </span>
              <span className="block text-xs text-sky-600 font-medium -mt-0.5 leading-none">Klinika</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  pathname === link.href
                    ? 'text-sky-600 bg-sky-50'
                    : 'text-gray-700 hover:text-sky-600 hover:bg-sky-50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+421900123456"
              className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-sky-600 transition-colors"
            >
              <Phone size={15} />
              <span className="font-medium">+421 900 123 456</span>
            </a>
            <Link
              href="/objednanie"
              className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
            >
              Objednať sa
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Otvoriť menu"
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={clsx(
          'md:hidden overflow-hidden transition-all duration-300 bg-white border-t border-gray-100',
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                'block px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                pathname === link.href
                  ? 'text-sky-600 bg-sky-50'
                  : 'text-gray-700 hover:text-sky-600 hover:bg-sky-50'
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 pb-1 space-y-2 border-t border-gray-100 mt-2">
            <a
              href="tel:+421900123456"
              className="flex items-center gap-2 px-4 py-3 text-sm text-gray-600 hover:text-sky-600 transition-colors"
            >
              <Phone size={16} />
              +421 900 123 456
            </a>
            <Link
              href="/objednanie"
              className="block text-center bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors"
            >
              Objednať sa online
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
