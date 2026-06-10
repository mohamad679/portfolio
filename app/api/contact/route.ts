import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { escapeHtml } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email(),
  subject: z.string().min(3).max(100),
  message: z.string().min(10).max(1000),
  honeypot: z.string().max(0),
})

// Local fallback in-memory rate limiting (IP -> timestamps[])
const rateLimitMap = new Map<string, number[]>()

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown'
    const now = Date.now()
    const oneHour = 60 * 60 * 1000

    // 1. Production-Ready Shared Rate Limiting (Upstash Redis) with In-Memory fallback
    const redisUrl = process.env.UPSTASH_REDIS_REST_URL
    const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN
    let isRateLimited = false
    let rateLimitTimestamps: number[] = []

    if (redisUrl && redisToken) {
      try {
        const key = `portfolio_contact_limit:${ip}`
        const response = await fetch(redisUrl, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${redisToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify([
            ['LPUSH', key, now.toString()],
            ['LTRIM', key, '0', '2'],
            ['EXPIRE', key, '3600'],
            ['LRANGE', key, '0', '-1'],
          ]),
        })

        if (response.ok) {
          const result = await response.json()
          const lrangeResult = result[3]?.result
          if (Array.isArray(lrangeResult)) {
            rateLimitTimestamps = lrangeResult.map((t: string) => parseInt(t, 10))
          }
        }
      } catch (err) {
        console.error('Redis rate limiting error, falling back to in-memory:', err)
      }
    }

    // Fall back to in-memory rate limiting if Redis didn't run or failed
    if (rateLimitTimestamps.length === 0) {
      let requests = rateLimitMap.get(ip) || []
      requests = requests.filter((time) => now - time < oneHour)
      requests.push(now)
      rateLimitMap.set(ip, requests)
      rateLimitTimestamps = requests
    }

    // Check rate limit threshold: max 3 requests per hour
    const activeRequests = rateLimitTimestamps.filter((time) => now - time < oneHour)
    if (activeRequests.length > 3) {
      isRateLimited = true
    }

    if (isRateLimited) {
      return NextResponse.json(
        { success: false, message: 'Too many messages sent. Please try again in an hour.' },
        { status: 429 }
      )
    }

    // 2. Parse and Validate Request
    const body = await req.json()
    const validation = schema.safeParse(body)

    if (!validation.success) {
      const fieldErrors: Record<string, string[]> = {}
      const errors = validation.error.flatten().fieldErrors
      for (const [key, value] of Object.entries(errors)) {
        if (value) {
          fieldErrors[key] = value
        }
      }
      return NextResponse.json(
        { success: false, message: 'Validation failed', fieldErrors },
        { status: 400 }
      )
    }

    const { name, email, subject, message, honeypot } = validation.data

    // 3. Honeypot Bot Trap: Silently return 200 success without sending email
    if (honeypot.length > 0) {
      return NextResponse.json({ success: true, message: 'Message sent successfully.' })
    }

    // 4. Escape inputs to prevent HTML injection
    const escapedName = escapeHtml(name)
    const escapedEmail = escapeHtml(email)
    const escapedSubject = escapeHtml(subject)
    const escapedMessage = escapeHtml(message)

    // 5. Send Email via Resend
    const resendApiKey = process.env.RESEND_API_KEY
    const toEmail = process.env.CONTACT_EMAIL ?? 'dev@example.com'
    const isProduction = process.env.NODE_ENV === 'production'

    if (!resendApiKey) {
      if (isProduction) {
        return NextResponse.json(
          { success: false, message: 'Email service is currently unavailable. Please try again later.' },
          { status: 503 }
        )
      } else {
        console.warn('RESEND_API_KEY is not defined. Simulating message dispatch.')
        console.info(`[SIMULATE] From: ${escapedName} <${escapedEmail}>, Subject: ${escapedSubject}, Message: ${escapedMessage}`)
        return NextResponse.json({ success: true, message: 'Message simulation successful' })
      }
    }

    const resend = new Resend(resendApiKey)
    const fromEmail = process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev'

    const emailResponse = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `[Portfolio] ${escapedSubject} — from ${escapedName}`,
      html: `
        <div style="font-family: system-ui, sans-serif; background-color: #09090b; color: #f4f4f5; padding: 40px; border-radius: 16px; max-width: 600px; margin: 0 auto; border: 1px solid #27272a;">
          <h2 style="color: #a78bfa; border-bottom: 1px solid #27272a; padding-bottom: 16px; margin-bottom: 24px; font-size: 20px; font-weight: 700;">
            Portfolio Contact Message
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #71717a; width: 100px; font-size: 13px; text-transform: uppercase; tracking-wide: 0.05em;">Sender:</td>
              <td style="padding: 8px 0; color: #fafafa; font-size: 14px; font-weight: 500;">${escapedName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #71717a; font-size: 13px; text-transform: uppercase; tracking-wide: 0.05em;">Email:</td>
              <td style="padding: 8px 0; color: #fafafa; font-size: 14px; font-weight: 500;">
                <a href="mailto:${escapedEmail}" style="color: #818cf8; text-decoration: none;">${escapedEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: 600; color: #71717a; font-size: 13px; text-transform: uppercase; tracking-wide: 0.05em;">Subject:</td>
              <td style="padding: 8px 0; color: #fafafa; font-size: 14px; font-weight: 500;">${escapedSubject}</td>
            </tr>
          </table>
          <div style="border-top: 1px solid #27272a; padding-top: 20px;">
            <p style="font-weight: 600; color: #71717a; font-size: 13px; text-transform: uppercase; tracking-wide: 0.05em; margin-bottom: 10px;">Message:</p>
            <div style="padding: 16px; background-color: #18181b; border-radius: 12px; color: #e4e4e7; font-size: 14px; line-height: 1.6; border: 1px solid #27272a; white-space: pre-wrap;">${escapedMessage}</div>
          </div>
          <div style="margin-top: 40px; border-top: 1px solid #27272a; padding-top: 20px; font-size: 11px; color: #52525b; text-align: center; font-weight: 500;">
            Sent automatically from Mohammad Asgari's portfolio.
          </div>
        </div>
      `,
    })

    if (emailResponse.error) {
      console.error('Resend delivery failure:', emailResponse.error)
      // Do not leak internal stack traces or secrets to client
      const errorMessage = isProduction 
        ? 'Failed to send message due to a delivery service error. Please try again later.'
        : emailResponse.error.message
      return NextResponse.json(
        { success: false, message: errorMessage },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully.' })
  } catch (err: unknown) {
    console.error('Contact endpoint error:', err)
    const isProduction = process.env.NODE_ENV === 'production'
    const errorMessage = isProduction
      ? 'An unexpected server error occurred. Please try again later.'
      : (err instanceof Error ? err.message : 'Internal Server Error')
    return NextResponse.json(
      { success: false, message: errorMessage },
      { status: 500 }
    )
  }
}
