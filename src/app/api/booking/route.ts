import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const body = await req.json()
  const { meno, priezvisko, email, telefon, sluzba, datum, cas, poznamka } = body

  try {
    // Email klinike
    await resend.emails.send({
      from: 'DentaCare <noreply@ourstone.fun>',
      to: 'lindoyfeo@tutamail.com',
      subject: `Nová online objednávka – ${meno} ${priezvisko}`,
      html: `
        <h2>Nová objednávka cez web</h2>
        <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:15px">
          <tr><td><strong>Meno:</strong></td><td>${meno} ${priezvisko}</td></tr>
          <tr><td><strong>Email:</strong></td><td>${email}</td></tr>
          <tr><td><strong>Telefón:</strong></td><td>${telefon}</td></tr>
          <tr><td><strong>Služba:</strong></td><td>${sluzba}</td></tr>
          <tr><td><strong>Dátum:</strong></td><td>${datum}</td></tr>
          <tr><td><strong>Čas:</strong></td><td>${cas}</td></tr>
          ${poznamka ? `<tr><td><strong>Poznámka:</strong></td><td>${poznamka}</td></tr>` : ''}
        </table>
      `,
    })

    // Potvrdenie pacientovi
    await resend.emails.send({
      from: 'DentaCare <noreply@ourstone.fun>',
      to: email,
      subject: 'Potvrdenie objednávky – DentaCare',
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:auto">
          <h2 style="color:#0284c7">Ďakujeme, ${meno}!</h2>
          <p>Vaša žiadosť o objednanie bola prijatá. Potvrdíme ju telefonicky alebo emailom do 24 hodín.</p>
          <div style="background:#f0f9ff;border-radius:10px;padding:16px;margin:20px 0">
            <p style="margin:4px 0"><strong>Služba:</strong> ${sluzba}</p>
            <p style="margin:4px 0"><strong>Dátum:</strong> ${datum}</p>
            <p style="margin:4px 0"><strong>Čas:</strong> ${cas}</p>
            ${poznamka ? `<p style="margin:4px 0"><strong>Poznámka:</strong> ${poznamka}</p>` : ''}
          </div>
          <p style="color:#666;font-size:13px">DentaCare – Mlynská 12, Bratislava | +421 900 123 456</p>
        </div>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Resend error:', err)
    return NextResponse.json({ ok: false, error: 'Chyba pri odosielaní emailu' }, { status: 500 })
  }
}
