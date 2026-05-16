'use client'

import { useState } from 'react'
import { CheckCircle, ChevronRight, ChevronLeft, User, Calendar, ClipboardCheck, Clock } from 'lucide-react'
import clsx from 'clsx'

const SERVICES = [
  'Preventívna prehliadka',
  'Dentálna hygiena',
  'Bielenie zubov',
  'Zubná výplň',
  'Korunky a mostíky',
  'Implantáty',
  'Ortodontica (rovnátka)',
  'Röntgen / RTG snímok',
]

const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30',
]

interface FormData {
  meno: string
  priezvisko: string
  email: string
  telefon: string
  sluzba: string
  datum: string
  cas: string
  poznamka: string
  gdpr: boolean
}

type Errors = Partial<Record<keyof FormData, string>>

const STEP_ICONS = [User, Calendar, ClipboardCheck]
const STEP_LABELS = ['Osobné údaje', 'Termín', 'Potvrdenie']

const today = new Date().toISOString().split('T')[0]

function validateStep1(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.meno.trim())        errors.meno       = 'Meno je povinné'
  if (!data.priezvisko.trim())  errors.priezvisko = 'Priezvisko je povinné'
  if (!data.email.trim())       errors.email      = 'Email je povinný'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
                                errors.email      = 'Zadajte platný email'
  if (!data.telefon.trim())     errors.telefon    = 'Telefón je povinný'
  else if (!/^(\+421|0)[0-9]{9}$/.test(data.telefon.replace(/\s/g, '')))
                                errors.telefon    = 'Zadajte platné tel. číslo (napr. +421900123456)'
  return errors
}

function validateStep2(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.sluzba) errors.sluzba = 'Vyberte prosím službu'
  if (!data.datum)  errors.datum  = 'Vyberte prosím dátum'
  if (!data.cas)    errors.cas    = 'Vyberte prosím čas'
  return errors
}

function validateStep3(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.gdpr) errors.gdpr = 'Musíte súhlasiť so spracovaním osobných údajov'
  return errors
}

export default function BookingForm() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState<FormData>({
    meno: '',
    priezvisko: '',
    email: '',
    telefon: '',
    sluzba: '',
    datum: '',
    cas: '',
    poznamka: '',
    gdpr: false,
  })

  const set = (field: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n })
  }

  const goNext = () => {
    const errs = step === 1 ? validateStep1(form) : validateStep2(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStep((s) => s + 1)
  }

  const goBack = () => { setErrors({}); setStep((s) => s - 1) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateStep3(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Server error')
      setSubmitted(true)
    } catch {
      setErrors({ gdpr: 'Odoslanie zlyhalo. Skúste znova alebo nás kontaktujte telefonicky.' })
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 text-center animate-fade-in">
        <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={40} className="text-teal-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Ďakujeme, {form.meno}!</h2>
        <p className="text-gray-600 mb-6">
          Vaša žiadosť o objednanie bola úspešne odoslaná. Potvrdenie Vám zašleme na <strong>{form.email}</strong> do 24 hodín.
        </p>
        <div className="bg-sky-50 rounded-xl p-5 text-left space-y-2 mb-6">
          <p className="text-sm text-gray-700"><span className="font-semibold">Služba:</span> {form.sluzba}</p>
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Termín:</span>{' '}
            {new Date(form.datum).toLocaleDateString('sk-SK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} o {form.cas}
          </p>
          <p className="text-sm text-gray-700"><span className="font-semibold">Meno:</span> {form.meno} {form.priezvisko}</p>
        </div>
        <p className="text-sm text-gray-500">V prípade otázok nás kontaktujte na <a href="tel:+421900123456" className="text-sky-600 font-medium">+421 900 123 456</a></p>
        <button
          onClick={() => { setSubmitted(false); setStep(1); setForm({ meno:'', priezvisko:'', email:'', telefon:'', sluzba:'', datum:'', cas:'', poznamka:'', gdpr: false }) }}
          className="mt-6 text-sm text-sky-600 underline hover:text-sky-700"
        >
          Zadať ďalšie objednanie
        </button>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Progress bar */}
      <div className="bg-sky-50 px-6 pt-6 pb-0">
        <div className="flex items-center justify-between mb-6">
          {STEP_LABELS.map((label, i) => {
            const idx = i + 1
            const Icon = STEP_ICONS[i]
            const done = step > idx
            const active = step === idx
            return (
              <div key={label} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={clsx(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300',
                      done   ? 'bg-teal-500 text-white'  :
                      active ? 'bg-sky-600 text-white shadow-lg shadow-sky-200' :
                               'bg-white border-2 border-gray-200 text-gray-400'
                    )}
                  >
                    {done ? <CheckCircle size={18} /> : <Icon size={18} />}
                  </div>
                  <span className={clsx(
                    'text-xs mt-1.5 font-medium hidden sm:block',
                    active ? 'text-sky-600' : done ? 'text-teal-600' : 'text-gray-400'
                  )}>
                    {label}
                  </span>
                </div>
                {i < 2 && (
                  <div className={clsx(
                    'h-0.5 flex-1 mx-2 sm:mx-4 transition-colors duration-300',
                    step > idx ? 'bg-teal-400' : 'bg-gray-200'
                  )} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="p-6 md:p-8">

        {/* ── STEP 1: Personal Info ── */}
        {step === 1 && (
          <div className="space-y-4 animate-slide-up">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Osobné údaje</h2>
              <p className="text-sm text-gray-500 mt-0.5">Vyplňte vaše kontaktné informácie</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="meno" className="block text-sm font-medium text-gray-700 mb-1">Meno <span className="text-red-500">*</span></label>
                <input
                  id="meno" type="text" autoComplete="given-name"
                  value={form.meno} onChange={(e) => set('meno', e.target.value)}
                  placeholder="Ján"
                  aria-invalid={!!errors.meno}
                  className={clsx(
                    'w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500',
                    errors.meno ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                  )}
                />
                {errors.meno && <p className="text-red-500 text-xs mt-1">{errors.meno}</p>}
              </div>
              <div>
                <label htmlFor="priezvisko" className="block text-sm font-medium text-gray-700 mb-1">Priezvisko <span className="text-red-500">*</span></label>
                <input
                  id="priezvisko" type="text" autoComplete="family-name"
                  value={form.priezvisko} onChange={(e) => set('priezvisko', e.target.value)}
                  placeholder="Novák"
                  aria-invalid={!!errors.priezvisko}
                  className={clsx(
                    'w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500',
                    errors.priezvisko ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                  )}
                />
                {errors.priezvisko && <p className="text-red-500 text-xs mt-1">{errors.priezvisko}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
              <input
                id="email" type="email" autoComplete="email"
                value={form.email} onChange={(e) => set('email', e.target.value)}
                placeholder="jan.novak@email.sk"
                aria-invalid={!!errors.email}
                className={clsx(
                  'w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500',
                  errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                )}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="telefon" className="block text-sm font-medium text-gray-700 mb-1">Telefón <span className="text-red-500">*</span></label>
              <input
                id="telefon" type="tel" autoComplete="tel"
                value={form.telefon} onChange={(e) => set('telefon', e.target.value)}
                placeholder="+421 900 123 456"
                aria-invalid={!!errors.telefon}
                className={clsx(
                  'w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500',
                  errors.telefon ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                )}
              />
              {errors.telefon && <p className="text-red-500 text-xs mt-1">{errors.telefon}</p>}
            </div>
          </div>
        )}

        {/* ── STEP 2: Appointment ── */}
        {step === 2 && (
          <div className="space-y-5 animate-slide-up">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Výber termínu</h2>
              <p className="text-sm text-gray-500 mt-0.5">Vyberte službu, dátum a čas návštevy</p>
            </div>
            <div>
              <label htmlFor="sluzba" className="block text-sm font-medium text-gray-700 mb-1">Služba <span className="text-red-500">*</span></label>
              <select
                id="sluzba"
                value={form.sluzba} onChange={(e) => set('sluzba', e.target.value)}
                aria-invalid={!!errors.sluzba}
                className={clsx(
                  'w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 appearance-none bg-no-repeat',
                  errors.sluzba ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white',
                  !form.sluzba && 'text-gray-400'
                )}
              >
                <option value="">-- Vyberte službu --</option>
                {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.sluzba && <p className="text-red-500 text-xs mt-1">{errors.sluzba}</p>}
            </div>
            <div>
              <label htmlFor="datum" className="block text-sm font-medium text-gray-700 mb-1">Dátum návštevy <span className="text-red-500">*</span></label>
              <input
                id="datum" type="date"
                min={today}
                value={form.datum} onChange={(e) => set('datum', e.target.value)}
                aria-invalid={!!errors.datum}
                className={clsx(
                  'w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500',
                  errors.datum ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50 focus:bg-white'
                )}
              />
              {errors.datum && <p className="text-red-500 text-xs mt-1">{errors.datum}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock size={14} className="inline mr-1 text-sky-600" />
                Čas návštevy <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot} type="button"
                    onClick={() => set('cas', slot)}
                    className={clsx(
                      'py-2.5 rounded-xl text-sm font-medium border transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-sky-500',
                      form.cas === slot
                        ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-sky-300 hover:bg-sky-50'
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              {errors.cas && <p className="text-red-500 text-xs mt-2">{errors.cas}</p>}
            </div>
          </div>
        )}

        {/* ── STEP 3: Confirmation ── */}
        {step === 3 && (
          <div className="space-y-5 animate-slide-up">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Potvrdenie objednávky</h2>
              <p className="text-sm text-gray-500 mt-0.5">Skontrolujte údaje a odošlite žiadosť</p>
            </div>
            {/* Summary */}
            <div className="bg-sky-50 rounded-xl p-5 space-y-2.5 border border-sky-100">
              <h3 className="text-sm font-semibold text-sky-700 uppercase tracking-wide mb-3">Súhrn objednávky</h3>
              {[
                { label: 'Meno', value: `${form.meno} ${form.priezvisko}` },
                { label: 'Email', value: form.email },
                { label: 'Telefón', value: form.telefon },
                { label: 'Služba', value: form.sluzba },
                { label: 'Dátum', value: form.datum ? new Date(form.datum).toLocaleDateString('sk-SK', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '' },
                { label: 'Čas', value: form.cas },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium w-24 shrink-0">{label}:</span>
                  <span className="text-gray-800 text-right">{value}</span>
                </div>
              ))}
            </div>
            {/* Note */}
            <div>
              <label htmlFor="poznamka" className="block text-sm font-medium text-gray-700 mb-1">Poznámka (nepovinné)</label>
              <textarea
                id="poznamka" rows={3}
                value={form.poznamka} onChange={(e) => set('poznamka', e.target.value)}
                placeholder="Napr. alergie, špeciálne požiadavky, dôvod návštevy..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-colors"
              />
            </div>
            {/* GDPR */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.gdpr}
                  onChange={(e) => set('gdpr', e.target.checked)}
                  aria-invalid={!!errors.gdpr}
                  className={clsx(
                    'mt-0.5 w-4 h-4 rounded accent-sky-600 cursor-pointer shrink-0',
                    errors.gdpr ? 'outline outline-red-400' : ''
                  )}
                />
                <span className="text-sm text-gray-600">
                  Súhlasím so{' '}
                  <a href="/gdpr" target="_blank" className="text-sky-600 underline hover:text-sky-700">spracovaním osobných údajov</a>
                  {' '}v súlade s GDPR. <span className="text-red-500">*</span>
                </span>
              </label>
              {errors.gdpr && <p className="text-red-500 text-xs mt-1 ml-7">{errors.gdpr}</p>}
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-8 pt-5 border-t border-gray-100">
          {step > 1 ? (
            <button
              type="button" onClick={goBack}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              <ChevronLeft size={18} /> Späť
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              type="button" onClick={goNext}
              className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-7 py-3 rounded-full transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              Ďalej <ChevronRight size={18} />
            </button>
          ) : (
            <button
              type="submit" disabled={loading}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white text-sm font-semibold px-7 py-3 rounded-full transition-all shadow-sm hover:shadow-md active:scale-95"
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
                  <CheckCircle size={18} /> Potvrdiť objednávku
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
