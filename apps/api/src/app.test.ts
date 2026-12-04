import assert from 'node:assert/strict'
import type { AddressInfo } from 'node:net'
import { after, before, describe, it } from 'node:test'

// db.ts refuses to load without a connection string. The pool connects lazily and these
// tests inject the insert, so no database is ever touched.
process.env.DATABASE_URL = 'postgres://test:test@localhost:5432/test'
process.env.WEB_ORIGIN = 'https://web.example.com'

const { createApp } = await import('./app.js')

const valid = {
  missionDate: '2031-06-14',
  cabin: 'aurora',
  tier: 'voyager',
  fullName: 'Ada Lovelace',
  email: 'ada@example.com',
  guests: 2,
}

type Started = { url: string; close: () => Promise<void>; saved: unknown[] }

async function start(): Promise<Started> {
  const saved: unknown[] = []
  const app = createApp({
    insertReservation: async (input) => {
      saved.push(input)
      return 'VEY-TEST12'
    },
  })
  const server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  const { port } = server.address() as AddressInfo

  return {
    url: `http://127.0.0.1:${port}`,
    saved,
    close: () => new Promise((resolve) => server.close(() => resolve())),
  }
}

function post(url: string, body: unknown, init: RequestInit = {}) {
  return fetch(`${url}/api/reservations`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
    ...init,
  })
}

describe('api', () => {
  let app: Started
  before(async () => {
    app = await start()
  })
  after(() => app.close())

  it('answers the health check', async () => {
    const response = await fetch(`${app.url}/api/health`)
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { status: 'ok' })
  })

  it('saves a valid reservation and returns its reference', async () => {
    const response = await post(app.url, valid)
    assert.equal(response.status, 201)
    assert.deepEqual(await response.json(), { reference: 'VEY-TEST12' })
    assert.equal(app.saved.length, 1)
  })

  it('rejects invalid input with per-field messages and saves nothing', async () => {
    const before = app.saved.length
    const response = await post(app.url, { ...valid, guests: 9, email: 'nope' })
    assert.equal(response.status, 400)

    const body = (await response.json()) as { error: { code: string; fields: Record<string, string> } }
    assert.equal(body.error.code, 'validation_error')
    assert.deepEqual(Object.keys(body.error.fields).sort(), ['email', 'guests'])
    assert.equal(app.saved.length, before)
  })

  it('reports malformed JSON and oversized bodies with the shared error shape', async () => {
    const malformed = await post(app.url, '{not json')
    assert.equal(malformed.status, 400)
    assert.equal(((await malformed.json()) as { error: { code: string } }).error.code, 'invalid_json')

    const huge = await post(app.url, { ...valid, notes: 'x'.repeat(20_000) })
    assert.equal(huge.status, 413)
    assert.equal(((await huge.json()) as { error: { code: string } }).error.code, 'payload_too_large')
  })

  it('answers unknown routes with the shared error shape', async () => {
    const response = await fetch(`${app.url}/api/nothing`)
    assert.equal(response.status, 404)
    assert.equal(((await response.json()) as { error: { code: string } }).error.code, 'not_found')
  })

  it('allows only the configured origin', async () => {
    const allowed = await fetch(`${app.url}/api/health`, { headers: { origin: 'https://web.example.com' } })
    assert.equal(allowed.headers.get('access-control-allow-origin'), 'https://web.example.com')

    const other = await fetch(`${app.url}/api/health`, { headers: { origin: 'https://evil.example.com' } })
    assert.notEqual(other.headers.get('access-control-allow-origin'), 'https://evil.example.com')
  })

  it('rate-limits writes after ten requests', async () => {
    const limited = await start()
    try {
      for (let i = 0; i < 10; i++) assert.equal((await post(limited.url, valid)).status, 201)

      const response = await post(limited.url, valid)
      assert.equal(response.status, 429)
      assert.equal(((await response.json()) as { error: { code: string } }).error.code, 'rate_limited')
    } finally {
      await limited.close()
    }
  })
})
