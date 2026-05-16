'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, CheckCircle, Send, Bus, Car } from 'lucide-react'
import clsx from 'clsx'

const openingHours = [
  { day: 'Pondelok', time: '08:00 – 18:00', open: true },
  { day: 'Utorok',   time: '08:00 – 18:00', open: true },
  { day: 'Streda',   time: '08:00 – 18:00', open: true },
  { day: 'Štvrtok',  time: '08:00 – 18:00', open: true },
  { day: 'Piatok',   time: '08:00 – 17:00', open: true },
  { day: 'Sobota',   time: '08:00 – 12:00', open: true },
  { day: 'Nedeľa',   time: 'Zatvorené',     open: false },
]

export default function ContactPage() {
  const [form, setForm] = useState({ meno: '', email: '', sprava: '', gdpr: false })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent]     = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k: string, v: string | boolean) => {
    setForm((p) => ({ ...p, [k]: v }))
    if (errors[k]) setErrors((p) => { const n = { ...p }; delete n[k]; return n })
  }

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.meno.trim())  e.meno  = 'Meno je povinné'
    if (!form.email.trim()) e.email = 'Email je povinný'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Neplatný email'
    if (!form.sprava.trim()) e.sprava = 'Správa je povinná'
    if (!form.gdpr) e.gdpr = 'Musíte súhlasiť so spracovaním osobných údajov'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res = await fetch('/api/kontakt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Server error')
      setSent(true)
    } catch {
      setErrors({ sprava: 'Odoslanie zlyhalo. Skúste znova alebo nás kontaktujte telefonicky.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Page Hero */}
      <section className="hero-gradient pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-sky-600 transition-colors">Domov</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Kontakt</span>
          </div>
          <div className="max-w-2xl">
            <p className="text-sky-600 text-sm uppercase tracking-widest font-semibold mb-3">Sme tu pre vás</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Kontaktujte nás
            </h1>
            <p className="text-lg text-gray-600">
              Máte otázky alebo potrebujete poradiť? Napíšte nám alebo zavolajte. Radi vám pomôžeme.
            </p>
          </div>
        </div>
      </section>

      {/* 3-col info cards */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Address */}
            <div className="bg-sky-50 rounded-2xl p-7 text-center border border-sky-100">
              <div className="w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin size={22} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Adresa</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Mlynská 12<br />
                811 09 Bratislava<br />
                Staré Mesto
              </p>
            </div>
            {/* Phone & Email */}
            <div className="bg-teal-50 rounded-2xl p-7 text-center border border-teal-100">
              <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Phone size={22} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3">Telefón & Email</h3>
              <a href="tel:+421900123456" className="block text-gray-700 hover:text-sky-600 font-medium text-sm transition-colors mb-2">
                +421 900 123 456
              </a>
              <a href="mailto:info@dentacare.sk" className="block text-gray-600 hover:text-sky-600 text-sm transition-colors">
                info@dentacare.sk
              </a>
            </div>
            {/* Hours */}
            <div className="bg-emerald-50 rounded-2xl p-7 text-center border border-emerald-100">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Clock size={22} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-3">Otváracia doba</h3>
              <p className="text-sm text-gray-600 space-y-0.5">
                <span className="block font-medium">Po–Pia: 08:00–18:00</span>
                <span className="block">Sobota: 08:00–12:00</span>
                <span className="block text-gray-400">Nedeľa: Zatvorené</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Map placeholder */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Kde nás nájdete</h2>
              {/* Map placeholder – replace with real Google Maps iframe in production */}
              <div className="w-full h-80 bg-gradient-to-br from-sky-100 to-teal-100 rounded-2xl flex flex-col items-center justify-center border border-sky-200 mb-5 relative overflow-hidden">
                {/* Decorative grid */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(0deg, #0284c7 0, #0284c7 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #0284c7 0, #0284c7 1px, transparent 1px, transparent 40px)' }} />
                <div className="relative z-10 text-center">
                  <div className="w-12 h-12 bg-sky-600 rounded-full flex items-center justify-center mx-auto mb-3 animate-bounce">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <p className="font-bold text-sky-700 text-lg">DentaCare Klinika</p>
                  <p className="text-sky-600 text-sm">Mlynská 12, Bratislava</p>
                  <a
                    href="https://maps.google.com/?q=Mlynska+12+Bratislava"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
                  >
                    Otvoriť v Google Maps
                  </a>
                </div>
              </div>
              {/* Directions */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                <h3 className="font-bold text-gray-900 mb-3">Ako sa k nám dostanete</h3>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center shrink-0">
                    <Bus size={15} className="text-sky-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">MHD</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Trolejbus 210, zastávka „Mlynská" (2 min. pešo). Metro A – Staromestská (8 min. pešo).
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center shrink-0">
                    <Car size={15} className="text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Autom</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Platené parkovanie priamo pred budovou. Parkovací dom Garáže Staré Mesto – 200 m.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-5">Napíšte nám</h2>
              {sent ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center animate-fade-in">
                  <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Správa odoslaná!</h3>
                  <p className="text-gray-500 text-sm">Ďakujeme za vašu správu. Odpovieme vám do 24 hodín.</p>
                  <button
                    onClick={() => { setSent(false); setForm({ meno: '', email: '', sprava: '', gdpr: false }) }}
                    className="mt-5 text-sm text-sky-600 underline hover:text-sky-700"
                  >
                    Odoslať ďalšiu správu
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-5"
                >
                  <div>
                    <label htmlFor="c-meno" className="block text-sm font-medium text-gray-700 mb-1">
                      Meno a priezvisko <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="c-meno" type="text"
                      value={form.meno} onChange={(e) => set('meno', e.target.value)}
                      placeholder="Ján Novák"
                      aria-invalid={!!errors.meno}
                      className={clsx(
                        'w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors',
                        errors.meno ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                      )}
                    />
                    {errors.meno && <p className="text-red-500 text-xs mt-1">{errors.meno}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="c-email" type="email"
                      value={form.email} onChange={(e) => set('email', e.target.value)}
                      placeholder="jan@email.sk"
                      aria-invalid={!!errors.email}
                      className={clsx(
                        'w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors',
                        errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                      )}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="c-sprava" className="block text-sm font-medium text-gray-700 mb-1">
                      Správa <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="c-sprava" rows={5}
                      value={form.sprava} onChange={(e) => set('sprava', e.target.value)}
                      placeholder="Vaša otázka alebo správa..."
                      aria-invalid={!!errors.sprava}
                      className={clsx(
                        'w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors',
                        errors.sprava ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                      )}
                    />
                    {errors.sprava && <p className="text-red-500 text-xs mt-1">{errors.sprava}</p>}
                  </div>

                  {/* GDPR checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.gdpr}
                        onChange={(e) => set('gdpr', e.target.checked)}
                        className={clsx(
                          'mt-0.5 w-4 h-4 rounded accent-sky-600 cursor-pointer shrink-0',
                          errors.gdpr ? 'outline outline-red-400' : ''
                        )}
                      />
                      <span className="text-xs text-gray-600 leading-relaxed">
                        Súhlasím so spracovaním osobných údajov v súlade s{' '}
                        <Link href="/gdpr" target="_blank" className="text-sky-600 hover:underline font-medium">
                          Zásadami ochrany osobných údajov
                        </Link>
                        . Súhlas môžem kedykoľvek odvolať.
                      </span>
                    </label>
                    {errors.gdpr && <p className="text-red-500 text-xs mt-1.5 ml-7">{errors.gdpr}</p>}
                  </div>

                  <button
                    type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-400 text-white font-semibold py-3.5 rounded-full transition-all"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                        </svg>
                        Odosielam...
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Odoslať správu
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Opening hours full table */}
      <section className="py-16 bg-white">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Otváracia doba</h2>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {openingHours.map(({ day, time, open }, i) => (
              <div
                key={day}
                className={clsx(
                  'flex items-center justify-between px-6 py-4',
                  i !== openingHours.length - 1 && 'border-b border-gray-50',
                  !open && 'opacity-50'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={clsx(
                    'w-2 h-2 rounded-full',
                    open ? 'bg-teal-500' : 'bg-gray-300'
                  )} />
                  <span className={`text-sm ${open ? 'font-medium text-gray-800' : 'text-gray-500'}`}>{day}</span>
                </div>
                <span className={`text-sm font-semibold ${open ? 'text-gray-900' : 'text-gray-400'}`}>{time}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-center text-gray-400 mt-4">
            Urgentné prípady riešime aj mimo otváracích hodín. Zavolajte nám.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-sky-600 to-teal-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4">
            Objednajte sa ešte dnes
          </h2>
          <p className="text-sky-100 text-lg mb-8">
            Jednoduchý online formulár. Termín za 2 minúty.
          </p>
          <Link
            href="/objednanie"
            className="inline-flex items-center gap-2 bg-white text-sky-600 hover:bg-sky-50 font-bold px-8 py-4 rounded-full transition-all shadow-lg"
          >
            Objednať sa online
          </Link>
        </div>
      </section>
    </>
  )
}
