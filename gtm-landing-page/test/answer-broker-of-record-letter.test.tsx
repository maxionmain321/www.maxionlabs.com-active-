import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/broker-of-record-letter/page'
import WinPage from '@/app/win-commercial-accounts-before-renewal/page'
import IncumbentPage from '@/app/prospecting-when-incumbent-agent-finds-out/page'
import { PAGE, CONTENT, INSURER_RULES, HEALTH_GUIDE } from '@/content/answers/broker-of-record-letter'
import { BOR_FINDINGS } from '@/content/research/bor-calls'
import { CALL_FINDINGS } from '@/content/research/call-findings'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/broker-of-record-letter'
const words = (s: string) => s.split(/\s+/).filter(Boolean)
const flat = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim()

function renderPage() {
  const { container } = render(<Page />)
  const article = container.querySelector('article')!
  return { container, article, text: container.textContent ?? '', articleText: flat(article.textContent), markup: container.innerHTML }
}
const section = (article: Element, id: string) => flat(article.querySelector(`section#${id}`)?.textContent)

describe('/broker-of-record-letter (daily keyword page, Google autocomplete read 2027-01-01)', () => {
  it('registers the route, the target query and metadata that fits the results page', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.targetQuery).toBe('broker of record letter')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
    expect(CONTENT.published).toBe('2027-01-01')
  })

  it('says what the letter is in the first sentence and how long the current agent has in the second', () => {
    expect(words(CONTENT.lede).length).toBeLessThanOrEqual(70)
    const [first, second] = CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/)
    expect(first).toMatch(/^A broker of record letter is /)
    const days = INSURER_RULES.map((r) => r.businessDays)
    expect(second).toContain(`${Math.min(...days)} to ${Math.max(...days)} business days`)
    expect(new Set(INSURER_RULES.map((r) => r.insurer)).size).toBe(4)
  })

  it('prints every insurer rule as read on the insurer page', () => {
    expect(INSURER_RULES.map((r) => [r.insurer, r.line, r.businessDays])).toEqual([
      ['State Fund', 'California workers comp', 5],
      ['SAIF', 'Oregon workers comp', 5],
      ['Encova', 'workers comp', 10],
      ['Encova', 'commercial lines', 10],
      ['Curi', 'medical malpractice', 14],
    ])
    const { container } = renderPage()
    const rows = [...container.querySelectorAll('[data-testid="comparison-table"] tbody tr')].map((r) => flat(r.textContent))
    for (const r of INSURER_RULES) {
      const row = rows.find((t) => t.startsWith(`${r.insurer}, ${r.line}`))
      expect(row, `${r.insurer} ${r.line}`).toContain(`${r.businessDays} business days`)
    }
    const law = rows.filter((t) => t.startsWith('Louisiana law'))
    expect(law).toHaveLength(2)
    for (const t of law) expect(t).toContain('10 calendar days')
  })

  it('the California small group row matches the guide it is read from', () => {
    expect(HEALTH_GUIDE).toEqual({ plans: 12, notVested: 10 })
    const { article } = renderPage()
    expect(section(article, 'commission')).toContain(`${HEALTH_GUIDE.notVested} of the ${HEALTH_GUIDE.plans}`)
  })

  it('has a sample letter with the parts insurers ask for', () => {
    const { container } = renderPage()
    const letter = flat(container.querySelector('[data-testid="sample-letter"]')?.textContent)
    for (const part of [/letterhead/i, /policy number/i, /broker of record/i, /replaces/i, /title/i, /date/i]) expect(letter).toMatch(part)
  })

  it('carries the counted call findings and the owners on both sides', () => {
    const { article } = renderPage()
    const own = article.querySelector('[data-owner-calls]')!
    const t = flat(own.textContent)
    expect(BOR_FINDINGS.service.calls).toBeGreaterThanOrEqual(3)
    expect(t).toContain(`${BOR_FINDINGS.service.calls} of ${BOR_FINDINGS.service.of}`)
    expect(t).toContain(`${CALL_FINDINGS.incumbent.calls} of ${CALL_FINDINGS.incumbent.of}`)
    expect(t).toMatch(/quote against your agent, that's not going to happen/i)
    expect(t).toMatch(/first year/i)
    expect(t).toMatch(/couldn't leave his friend/i)
  })

  it('names nobody from the calls, no state of theirs and no price of ours', () => {
    const { articleText, markup } = renderPage()
    expect(articleText).not.toMatch(/Keith|Meyer|Mohr|Fillweber|Forman|Konopasek|Storey|\bIBN\b|Dallas|Florida|plumb/i)
    for (const p of [/\$3,200\b/, /\$6,000\b/, /\$400\b/, /2,880/, /4,725/]) expect(markup).not.toMatch(p)
  })

  it('does not promise a letter and says what a meeting is', () => {
    const { article } = renderPage()
    const fit = section(article, 'where-maxionlabs-fits')
    expect(fit).toMatch(/don't promise/i)
    expect(fit).toMatch(/30 to 120 days/)
  })

  it('links the money page, the renewal page, producer pay and the booking section', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/pricing', '/win-commercial-accounts-before-renewal', '/commercial-insurance-producer-pay-structure', '/#book-call']) expect(hrefs, h).toContain(h)
  })

  it('every outside source says when it was read', () => {
    expect(CONTENT.sources.length).toBeGreaterThanOrEqual(8)
    for (const s of CONTENT.sources) expect(s.label, s.url).toMatch(/read January 1, 2027/)
  })

  it('is linked from the renewal page and the incumbent agent page', () => {
    const from = (c: Element) => [...c.querySelectorAll('article section a[href]')].map((a) => a.getAttribute('href'))
    expect(from(render(<WinPage />).container)).toContain(ROUTE)
    expect(from(render(<IncumbentPage />).container)).toContain(ROUTE)
  })

  it('is clean copy in owner language, 900 to 1,500 words', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((x) => !x.closest('#sources') && !x.closest('table') && !x.closest('[data-testid="sample-letter"]'))
    expect(nodes.map((x) => flat(x.textContent)).filter((t) => LABEL_OPENER.test(t))).toEqual([])
    const clone = article.cloneNode(true) as Element
    clone.querySelector('#sources')?.remove()
    clone.querySelectorAll('svg').forEach((s) => s.remove())
    const count = words(clone.textContent ?? '').length
    expect(count).toBeGreaterThanOrEqual(900)
    expect(count).toBeLessThanOrEqual(1500)
  })
})
