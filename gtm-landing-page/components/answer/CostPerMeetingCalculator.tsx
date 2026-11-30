'use client'

import { useState } from 'react'
import { DEFAULTS, meetingValue, usd, type MeetingInput } from '@/lib/cost-per-meeting-math'
import { LINE, MUTED, INK } from '@/components/home/InsuranceHome'

/**
 * Server-rendered with the defaults, so the answer is in the HTML for crawlers and readers without JS. The formula and
 * the worked example are also static text in the page content. Hydration only adds the live recalculation.
 */
const FIELD = `mt-1 w-full rounded-card border ${LINE} bg-white px-3 py-2 text-base ${INK}`

const num = (s: string) => (s.trim() === '' ? NaN : Number(s.replace(/,/g, '')))

export function CostPerMeetingCalculator() {
  const [v, setV] = useState<MeetingInput>(DEFAULTS)
  const set = (k: keyof MeetingInput) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: num(e.target.value) }))
  const r = meetingValue(v)

  return (
    <div className="flex flex-col gap-4">
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <label className="text-sm">
          Average annual premium of a target account ($)
          <input className={FIELD} inputMode="numeric" defaultValue={DEFAULTS.premium} onChange={set('premium')} />
        </label>
        <label className="text-sm">
          Commission rate (%)
          <input className={FIELD} inputMode="decimal" defaultValue={DEFAULTS.commissionPct} onChange={set('commissionPct')} />
        </label>
        <label className="text-sm">
          Producer split plus servicing cost (% of commission, our assumption)
          <input className={FIELD} inputMode="decimal" defaultValue={DEFAULTS.costPct} onChange={set('costPct')} />
        </label>
        <label className="text-sm">
          Close rate from a held meeting (%)
          <input className={FIELD} inputMode="decimal" defaultValue={DEFAULTS.closePct} onChange={set('closePct')} />
        </label>
      </form>

      <div aria-live="polite" className={`rounded-card border ${LINE} bg-white p-5 flex flex-col gap-3`}>
        <p>
          One held meeting is worth {usd(r.valuePerMeeting)} of net first-year contribution. That is the most you can
          pay for one and break even, first year only.
        </p>
        <p>
          An account you win is {usd(r.netFirstYear)} net in its first year, and it takes about {r.meetingsPerAccount}{' '}
          held meetings to win one.
        </p>
        <p className={`text-sm ${MUTED}`}>
          If you keep the account, each renewal year adds about {usd(r.renewalYearNet)}. Not counted in the break-even.
        </p>
      </div>
    </div>
  )
}
