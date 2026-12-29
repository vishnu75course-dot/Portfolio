import type { IncomingMessage, ServerResponse } from 'node:http'
import { validateContact, type ContactFields } from '../src/lib/contact'

type Request = IncomingMessage & { body?: unknown }
type Env = Record<string, string | undefined>
type Attempt = { count: number; start: number; last: number }
const windowMs = 10 * 60 * 1000

export function createContactHandler(env: Env = process.env, send: typeof fetch = fetch) {
  // This limit is per running instance. EmailJS also applies its provider limits.
  const attempts = new Map<string, Attempt>()
  const configured = Boolean(env.EMAILJS_SERVICE_ID && env.EMAILJS_TEMPLATE_ID && env.EMAILJS_PUBLIC_KEY && env.EMAILJS_PRIVATE_KEY)
  return async function contactHandler(req: Request, res: ServerResponse) {
    const reply = (status: number, data: object) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(data))
    }
    if (req.method === 'GET') return reply(200, { configured })
    if (req.method !== 'POST') return reply(405, { error: 'Method not allowed.' })
    if (!configured) return reply(503, { error: 'Email delivery is not configured.' })
    let body: unknown = req.body
    try {
      if (body === undefined) {
        let raw = ''
        for await (const chunk of req) {
          raw += chunk.toString()
          if (Buffer.byteLength(raw) > 20000) return reply(413, { error: 'Message is too large.' })
        }
        body = JSON.parse(raw)
      } else if (typeof body === 'string') body = JSON.parse(body)
      if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400, { error: 'Invalid form data.' })
      if (Buffer.byteLength(JSON.stringify(body)) > 20000) return reply(413, { error: 'Message is too large.' })
    } catch { return reply(400, { error: 'Invalid form data.' }) }
    const data = body as Record<string, unknown>
    if (data.website) return reply(400, { error: 'Invalid form data.' })
    const fields: ContactFields = {
      name: typeof data.name === 'string' ? data.name : '',
      email: typeof data.email === 'string' ? data.email : '',
      subject: typeof data.subject === 'string' ? data.subject : '',
      message: typeof data.message === 'string' ? data.message : '',
    }
    const errors = validateContact(fields)
    if (Object.keys(errors).length) return reply(400, { error: 'Please check the form.', errors })
    const now = Date.now()
    for (const [key, attempt] of attempts) if (now - attempt.start >= windowMs) attempts.delete(key)
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'local').split(',')[0].trim()
    const prior = attempts.get(ip)
    if (prior && (prior.count >= 5 || now - prior.last < 2000)) return reply(429, { error: 'Please wait before sending another message.' })
    if (attempts.size >= 10000 && !prior) return reply(429, { error: 'Please try again later.' })
    attempts.set(ip, { count: (prior?.count || 0) + 1, start: prior?.start || now, last: now })
    try {
      const response = await send('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: env.EMAILJS_SERVICE_ID, template_id: env.EMAILJS_TEMPLATE_ID,
          user_id: env.EMAILJS_PUBLIC_KEY, accessToken: env.EMAILJS_PRIVATE_KEY,
          template_params: {
            from_name: fields.name.trim(), reply_to: fields.email.trim(),
            subject: fields.subject, message: fields.message.trim(),
          },
        }),
        signal: AbortSignal.timeout(12000),
      })
      if (!response.ok) return reply(502, { error: 'Unable to Send Message' })
      return reply(200, { sent: true })
    } catch { return reply(502, { error: 'Unable to Send Message' }) }
  }
}
