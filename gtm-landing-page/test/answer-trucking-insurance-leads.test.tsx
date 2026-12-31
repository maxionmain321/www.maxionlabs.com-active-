import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/trucking-insurance-leads/page'
import LeadsPage from '@/app/commercial-insurance-leads/page'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { PAGE, CONTENT, FILINGS, OFFERS } from '@/content/answers/trucking-insurance-leads'
import { TRUCKING_FINDINGS } from '@/content/research/trucking-calls'
import { hubPage } from '@/content/data/trucking'
import { truckingStates, truckingTotals } from '@/lib/trucking-data'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/trucking-insurance-leads'
const words = (s: string) => s.split(/\s+/).filter(Boolean)
const flat = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim()
const n = (v: number) => v.toLocaleString('en-US')

function renderPage() {
  const { container } = render(<Page />)
  const article = container.querySelector('article')!
  return { container, article, text: container.textContent ?? '', articleText: flat(article.textContent), markup: container.innerHTML }
}
const section = (article: Element, id: string) => flat(article.querySelector(`section#${id}`)?.textContent)

describe('/trucking-insurance-leads (daily keyword page, Google autocomplete read 2026-12-31)', () => {
  it('registers the route, the target query and metadata that fits the results page', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.targetQuery).toBe('trucking insurance leads')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
    expect(CONTENT.published).toBe('2026-12-31')
  })

  it('answers in the first two sentences, with a price and the free carrier count inside 100 words', () => {
    const first = words(CONTENT.lede)
    expect(first.length).toBeLessThanOrEqual(70)
    const two = CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).slice(0, 2).join(' ')
    expect(two).toMatch(/\$2 a record/)
    expect(two).toMatch(/\$225 a call/)
    expect(CONTENT.lede).toContain(n(truckingTotals().active))
  })

  it('every FMCSA number equals the sum of the state files', () => {
    const { article } = renderPage()
    const states = truckingStates()
    const sum = (f: (s: (typeof states)[number]) => number) => states.reduce((a, s) => a + f(s), 0)
    const band = (b: string) => sum((s) => s.metrics.fleet_mix.bands.find((x) => x.band === b)?.count ?? 0)
    expect(states).toHaveLength(51)
    const who = section(article, 'who-to-call')
    for (const v of [sum((s) => s.metrics.active_carriers.value), band('1'), band('1') + band('2-5'), band('2-5') + band('6-20')]) expect(who).toContain(n(v))
    const date = section(article, 'renewal-date')
    for (const v of [sum((s) => s.metrics.ended_filings.replaced_other_insurer), sum((s) => s.metrics.insurer_share.total_filings)]) expect(date).toContain(n(v))
  })

  it('the filing-age count is dated, shown with its total, and "1 in 3" and "3 in 100" are true of the numbers', () => {
    const { article } = renderPage()
    const date = section(article, 'renewal-date')
    expect(date).toContain(n(FILINGS.total))
    expect(date).toContain(n(FILINGS.olderThanAYear))
    expect(date).toContain('December 31, 2026')
    expect(Math.round(FILINGS.total / FILINGS.olderThanAYear)).toBe(3)
    const t = truckingTotals()
    expect(Math.round((100 * t.replacedOtherInsurer) / t.filings)).toBe(3)
  })

  it('the lead cost per account is the seller price over the seller close rate', () => {
    const { container } = renderPage()
    const table = flat(container.querySelector('[data-testid="comparison-table"]')?.textContent)
    for (const o of OFFERS) {
      const lo = Math.round((100 * o.price[0]) / o.close[1])
      const hi = Math.round((100 * o.price[1]) / o.close[0])
      expect(table, o.label).toContain(`$${n(lo)} to $${n(hi)}`)
    }
    expect(OFFERS.map((o) => [o.price, o.close])).toEqual([
      [[2, 12], [2, 5]],
      [[15, 35], [3, 7]],
      [[110, 110], [5, 12]],
      [[225, 225], [10, 20]],
    ])
  })

  it('carries the counted call finding and the stories, including the ones that disagree with us', () => {
    const { article } = renderPage()
    const own = article.querySelector('[data-owner-calls]')!
    expect(own.getAttribute('data-calls')).toBe(String(TRUCKING_FINDINGS.want.calls))
    const t = flat(own.textContent)
    expect(t).toContain(`${TRUCKING_FINDINGS.want.calls} of ${TRUCKING_FINDINGS.want.of}`)
    expect(TRUCKING_FINDINGS.want.calls).toBeGreaterThanOrEqual(3)
    expect(t).toMatch(/hard just because they're truckers/i)
    expect(t).toMatch(/a few truckers he did sell/i)
    expect(t).toMatch(/inside 30 days/i)
  })

  it('names no vendor or agency from the calls and no price of ours', () => {
    const { articleText, markup } = renderPage()
    expect(articleText).not.toMatch(/\bTIS\b|Transportation Insurance Solutions|\bBIND\b|Onyx|Gammon|Florida|Arizona|Tennessee|Tampa/)
    for (const p of [/\$3,200\b/, /\$6,000\b/, /\$400\b/, /2,880/, /4,725/]) expect(markup).not.toMatch(p)
  })

  it('links the money page, the data hub, the nobody-to-call page and the booking section; rival links are nofollow', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/pricing', '/data/trucking', '/target-list-nobody-to-call', '/commercial-insurance-leads', '/#book-call']) expect(hrefs, h).toContain(h)
    const rivals = [...container.querySelectorAll('article a[href]')].filter((a) => /getinsureleads|truckleads|carrieriq/.test(a.getAttribute('href') ?? ''))
    expect(rivals.length).toBeGreaterThanOrEqual(3)
    for (const a of rivals) expect(a.getAttribute('rel'), a.getAttribute('href')!).toMatch(/nofollow/)
  })

  it('every outside source says when it was read', () => {
    for (const s of CONTENT.sources) expect(s.label, s.url).toMatch(/read December 31, 2026|pulled (December 13|\d{4}-\d{2}-\d{2})/)
  })

  it('is linked from the commercial leads page and the trucking data hub', () => {
    const from = (c: Element) => [...c.querySelectorAll('article section a[href]')].map((a) => a.getAttribute('href'))
    expect(from(render(<LeadsPage />).container)).toContain(ROUTE)
    expect(from(render(<AnswerPage {...hubPage(truckingStates()).CONTENT} />).container)).toContain(ROUTE)
  })

  it('is clean copy in owner language, 900 to 1,500 words', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((x) => !x.closest('#sources') && !x.closest('table'))
    expect(nodes.map((x) => flat(x.textContent)).filter((t) => LABEL_OPENER.test(t))).toEqual([])
    const clone = article.cloneNode(true) as Element
    clone.querySelector('#sources')?.remove()
    clone.querySelectorAll('svg').forEach((s) => s.remove())
    const count = words(clone.textContent ?? '').length
    expect(count).toBeGreaterThanOrEqual(900)
    expect(count).toBeLessThanOrEqual(1500)
  })
})
