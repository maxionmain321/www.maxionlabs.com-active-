/**
 * Arithmetic for the calculator on /cost-per-qualified-meeting-calculator. Doctrine: 00_foundation/offer-v3.md
 * "First-year break-even": net first-year contribution per account x close rate on held meetings. Net means commission
 * minus producer pay and servicing. Never a gross or multi-year commission figure as proof. Every default is an
 * illustration, not a market figure: $25,000 premium is the example account the other guides use, 12% is a round
 * commission, 40% producer split plus servicing is our assumption, 1 in 5 is the offer-v3 close-rate assumption
 * (assumed, not measured). No benchmark is shown because none was read live.
 */

export type MeetingInput = {
  premium: number
  commissionPct: number
  /** Producer split plus servicing cost, as a % of commission. */
  costPct: number
  closePct: number
}

export const DEFAULTS: MeetingInput = {
  premium: 25_000,
  commissionPct: 12,
  costPct: 40,
  closePct: 20,
}

const clean = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0)
const cents = (n: number) => Math.round(n * 100) / 100

export function meetingValue(i: MeetingInput) {
  const premium = clean(i.premium)
  const commission = clean(i.commissionPct) / 100
  const cost = Math.min(clean(i.costPct), 100) / 100
  const close = Math.min(clean(i.closePct), 100) / 100
  const grossCommission = cents(premium * commission)
  const netFirstYear = cents(grossCommission * (1 - cost))
  const valuePerMeeting = cents(netFirstYear * close)
  return {
    grossCommission,
    netFirstYear,
    valuePerMeeting,
    breakEvenPerMeeting: valuePerMeeting,
    meetingsPerAccount: close > 0 ? Math.round((1 / close) * 100) / 100 : 0,
    /** Net commission each renewal year if the account stays. Not counted in break-even. */
    renewalYearNet: netFirstYear,
  }
}

export function usd(n: number): string {
  return `$${Math.round(n).toLocaleString('en-US')}`
}
