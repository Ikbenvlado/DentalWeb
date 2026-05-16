import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const body = await req.json()
  const { meno, email, sprava } = body

  try {
    // Email klinike
    await resend.emails.send({
      from: 'DentaCare <noreply@ourstone.fun>',
      to: 'lindoyfeo@tutamail.com',
      subject: `Nová správa z webu – ${meno}`,
      html: `
        <h2>Nová správa z kontaktného formulára</h2>
        <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:15px">
          <tr><td><strong>Meno:</strong></td><td>${meno}</td></tr>
          <tr><td><strong>Email:</strong></td><td>${email}</td></tr>
          <tr><td><strong>Správa:</strong></td><td style="white-space:pre-wrap">${sprava}</td></tr>
        </table>
      `,
    })

    // Auto-reply odosielateľovi
    await resend.emails.send({
      from: 'DentaCare <noreply@ourstone.fun>',
      to: email,
      subject: 'Ďakujeme za správu – DentaCare',
      html: `
        <div style="font-family:sans-serif;max-width:520px;margin:auto">
          <h2 style="color:#0284c7">Ďakujeme, ${meno}!</h2>
          <p>Vaša správa bola doručená. Odpovieme vám čo najskôr, zvyčajne do 24 hodín.</p>
          <div style="background:#f0f9ff;border-radius:10px;padding:16px;margin:20px 0">
            <p style="margin:4px 0"><strong>Vaša správa:</strong></p>
            <p style="margin:8px 0;color:#444;white-space:pre-wrap">${sprava}</p>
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
