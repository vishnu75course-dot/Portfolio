import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import { createServer } from 'vite'

const vite = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom' })
after(() => vite.close())
const { createContactHandler } = await vite.ssrLoadModule('/server/contact.ts')
const { validateContact } = await vite.ssrLoadModule('/src/lib/contact.ts')
const env = { EMAILJS_SERVICE_ID: 'test-service', EMAILJS_TEMPLATE_ID: 'test-template', EMAILJS_PUBLIC_KEY: 'test-public', EMAILJS_PRIVATE_KEY: 'test-private' }
const valid = { name: 'Test Visitor', email: 'visitor@example.com', subject: 'Project Collaboration', message: 'A project discussion.' }

async function request(handler, method, body, ip = 'test') {
  const req = Readable.from([])
  Object.assign(req, { method, body, headers: { 'x-forwarded-for': ip }, socket: {} })
  const res = { status: 0, data: '', writeHead(status) { this.status = status }, end(data) { this.data = data } }
  await handler(req, res)
  return { status: res.status, body: JSON.parse(res.data) }
}

test('validates every required field and message length', () => {
  assert.deepEqual(Object.keys(validateContact({ name: '', email: 'bad', subject: '', message: 'short' })), ['name', 'email', 'subject', 'message'])
  assert.deepEqual(validateContact(valid), {})
  assert.ok(validateContact({ ...valid, subject: 'Unknown' }).subject)
  assert.ok(validateContact({ ...valid, message: 'x'.repeat(5001) }).message)
})

test('unconfigured endpoint reports fallback without sending', async () => {
  const handler = createContactHandler({}, () => { throw Error('Unexpected send') })
  assert.deepEqual(await request(handler, 'GET'), { status: 200, body: { configured: false } })
  assert.equal((await request(handler, 'POST', valid)).status, 503)
})

test('valid submission reaches the simulated provider; duplicates and honeypots are rejected', async () => {
  const calls = []
  const handler = createContactHandler(env, async (url, options) => {
    calls.push({ url, body: JSON.parse(options.body) })
    return new Response('OK', { status: 200 })
  })
  assert.deepEqual(await request(handler, 'GET'), { status: 200, body: { configured: true } })
  assert.equal((await request(handler, 'POST', { ...valid, website: 'spam' })).status, 400)
  assert.equal((await request(handler, 'POST', { ...valid, message: 'short' })).status, 400)
  assert.equal(calls.length, 0)
  assert.deepEqual(await request(handler, 'POST', valid), { status: 200, body: { sent: true } })
  assert.equal(calls[0].body.accessToken, env.EMAILJS_PRIVATE_KEY)
  assert.equal(calls[0].body.template_params.reply_to, valid.email)
  assert.equal((await request(handler, 'POST', valid)).status, 429)
  assert.equal(calls.length, 1)
})

test('provider failure never reports success', async () => {
  const handler = createContactHandler(env, async () => new Response('Failure', { status: 422 }))
  assert.equal((await request(handler, 'POST', valid)).status, 502)
  const offline = createContactHandler(env, async () => { throw Error('Offline') })
  assert.equal((await request(offline, 'POST', valid)).status, 502)
})
