import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { reservationSchema } from './schema.js'

const valid = {
  missionDate: '2031-06-14',
  cabin: 'aurora',
  tier: 'voyager',
  fullName: 'Ada Lovelace',
  email: 'ada@example.com',
  guests: 2,
  notes: 'Window seat, please',
}

function fieldErrors(input: unknown) {
  const result = reservationSchema.safeParse(input)
  assert.equal(result.success, false)
  return new Set(result.error?.issues.map((issue) => issue.path.join('.')))
}

describe('reservationSchema', () => {
  it('accepts a complete reservation', () => {
    assert.equal(reservationSchema.safeParse(valid).success, true)
  })

  it('normalises email and trims text', () => {
    const result = reservationSchema.parse({ ...valid, email: '  Ada@Example.COM ', fullName: '  Ada  ' })
    assert.equal(result.email, 'ada@example.com')
    assert.equal(result.fullName, 'Ada')
  })

  it('turns empty notes into undefined, and allows them to be missing', () => {
    assert.equal(reservationSchema.parse({ ...valid, notes: '   ' }).notes, undefined)
    const { notes: _omitted, ...withoutNotes } = valid
    assert.equal(reservationSchema.parse(withoutNotes).notes, undefined)
  })

  it('rejects dates outside 2031 and malformed dates', () => {
    assert.ok(fieldErrors({ ...valid, missionDate: '2030-12-31' }).has('missionDate'))
    assert.ok(fieldErrors({ ...valid, missionDate: '14/06/2031' }).has('missionDate'))
  })

  it('rejects unknown cabins and tiers', () => {
    const errors = fieldErrors({ ...valid, cabin: 'penthouse', tier: 'free' })
    assert.ok(errors.has('cabin') && errors.has('tier'))
  })

  it('limits guests to 1-4 whole numbers', () => {
    for (const guests of [0, 5, 1.5, '2']) {
      assert.ok(fieldErrors({ ...valid, guests }).has('guests'), `guests=${String(guests)}`)
    }
  })

  it('validates name, email and notes length', () => {
    const errors = fieldErrors({
      ...valid,
      fullName: 'A',
      email: 'not-an-email',
      notes: 'x'.repeat(501),
    })
    assert.ok(errors.has('fullName') && errors.has('email') && errors.has('notes'))
  })
})
