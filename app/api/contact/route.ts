import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'

const schema = z.object({
  name:     z.string().min(2).max(50),
  email:    z.string().email(),
  subject:  z.string().min(3).max(100),
  message:  z.string().min(10).max(1000),
  honeypot: z.string().max(0),
})

const rateLimit = new Map<string, number[]>()

export async function POST(req: NextRequest) {
  try {
    // 1. Rate limit
    const ip = req.headers.get('x-forwarded-for') || 'unknown'
    const now = Date.now()
    const hour = 60 * 60 * 1000
    const requests = (rateLimit.get(ip) || []).filter(t => now - t < hour)
    if (requests.length >= 3) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Try again later.' },
        { status: 429 }
      )
    }
    rateLimit.set(ip, [...requests, now])

    // 2. Check API key
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is missing')
      return NextResponse.json(
        { success: false, error: 'Service not configured' },
        { status: 500 }
      )
    }

    // 3. Validate body
    const body = await req.json()
    const result = schema.safeParse(body)
    if (!result.success) {
      return NextResponse.json(
        { success: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const { name, email, subject, message, honeypot } = result.data

    // 4. Honeypot check
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Email sent successfully' })
    }

    // 5. Send email
    const resend = new Resend(apiKey)
    const to = process.env.CONTACT_EMAIL || 's289859@studenti.polito.it'

    const { error } = await resend.emails.send({
      from:    'onboarding@resend.dev',
      to,
      subject: `[Portfolio] ${subject} — from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;
                    background:#1a1a1a;color:#f1f5f9;padding:32px;border-radius:12px">
          <h2 style="color:#a78bfa;border-bottom:1px solid #333;padding-bottom:12px">
            New Portfolio Message
          </h2>
          <p><strong style="color:#94a3b8">From:</strong> ${name}</p>
          <p><strong style="color:#94a3b8">Email:</strong>
            <a href="mailto:${email}" style="color:#818cf8">${email}</a>
          </p>
          <p><strong style="color:#94a3b8">Subject:</strong> ${subject}</p>
          <div style="background:#111;padding:16px;border-radius:8px;
                      border:1px solid #333;margin-top:16px;white-space:pre-wrap">
            ${message}
          </div>
          <p style="font-size:11px;color:#555;margin-top:24px;border-top:1px solid #333;padding-top:12px">
            Sent from mohamadasgari-ai.vercel.app · ${new Date().toISOString()}
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { success: false, error: 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, message: 'Email sent successfully' })

  } catch (err) {
    console.error('Contact route error:', err)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
