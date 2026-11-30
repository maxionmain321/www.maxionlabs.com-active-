import { describe, it, expect } from 'vitest'
import { meetingValue, DEFAULTS, usd } from '@/lib/cost-per-meeting-math'

describe('meetingValue (first-year, net contribution)', () => {
  it('reproduces the worked example on the page', () => {
    const r = meetingValue(DEFAULTS)
    expect(r.grossCommission).toBe(3000)
    expect(r.netFirstYear).toBe(1800)
    expect(r.valuePerMeeting).toBe(360)
    expect(r.breakEvenPerMeeting).toBe(360)
    expect(r.meetingsPerAccount).toBe(5)
    expect(r.renewalYearNet).toBe(1800)
  })
  it('defaults are the illustration the page labels', () => {
    expect(DEFAULTS).toEqual({ premium: 25000, commissionPct: 12, costPct: 40, closePct: 20 })
  })
  it('has no retention input and no multi-year total', () => {
    expect(Object.keys(DEFAULTS)).not.toContain('retentionYears')
    expect(Object.keys(meetingValue(DEFAULTS))).not.toContain('commissionOverRetention')
  })
  it('scales with the inputs', () => {
    const r = meetingValue({ premium: 50000, commissionPct: 10, costPct: 50, closePct: 25 })
    expect(r.grossCommission).toBe(5000)
    expect(r.netFirstYear).toBe(2500)
    expect(r.valuePerMeeting).toBe(625)
    expect(r.meetingsPerAccount).toBe(4)
  })
  it('treats bad input as zero, caps close at 100% and cost at 100%', () => {
    expect(meetingValue({ premium: NaN, commissionPct: 12, costPct: 40, closePct: 20 }).valuePerMeeting).toBe(0)
    const zeroClose = meetingValue({ ...DEFAULTS, closePct: 0 })
    expect(zeroClose.valuePerMeeting).toBe(0)
    expect(zeroClose.meetingsPerAccount).toBe(0)
    expect(meetingValue({ ...DEFAULTS, closePct: 250 }).valuePerMeeting).toBe(1800)
    expect(meetingValue({ ...DEFAULTS, costPct: 150 }).netFirstYear).toBe(0)
  })
  it('rounds to cents', () => {
    expect(meetingValue({ premium: 33333, commissionPct: 11, costPct: 35, closePct: 17 }).valuePerMeeting).toBe(405.16)
  })
  it('formats dollars', () => {
    expect(usd(1800)).toBe('$1,800')
  })
})
