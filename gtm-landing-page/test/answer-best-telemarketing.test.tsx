import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { BEST } from '@/content/answers/best-telemarketing'
import { SEARCH_TARGETS } from '@/content/search-targets'

vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

// Rewrite 2026-12-30: rank for "insurance telemarketing services" / "telemarketers to set my insurance appointments".
const { PAGE, CONTENT } = BEST
const page = () => render(<AnswerPage {...CONTENT} />).container
const section = (c: HTMLElement, id: string) => (c.querySelector(`section#${id}`)!.textContent ?? '').replace(/\s+/g, ' ')

describe('/best/telemarketing-companies-for-insurance-agencies', () => {
  it('titles and targets the searcher words', () => {
    expect(PAGE.title).toBe('Insurance Telemarketing Services: Who Sets Appointments? (2026)')
    expect(PAGE.title.length).toBeLessThanOrEqual(65)
    expect(PAGE.description.length).toBeLessThan(160)
    expect(PAGE.targetQuery).toBe('insurance telemarketing services')
    const t = SEARCH_TARGETS.find((x) => x.page === PAGE.path)!
    expect(t.query).toBe(PAGE.targetQuery)
    expect(t.evidence.autocomplete).toContain('insurance telemarketing services')
    expect(CONTENT.h1.toLowerCase()).toContain('insurance telemarketing services')
    expect(PAGE.updated).toBe('2026-12-30')
    expect(CONTENT.sourcesReviewed).toBe('2026-12-30')
  })

  it('answers in the first paragraph: disclosure, our fit, two published prices, not a telemarketer', () => {
    const lede = page().querySelector('article h1')!.nextElementSibling!.textContent!
    expect(lede.startsWith('Maxionlabs wrote this page and is one of the providers on it. #1 is our pick: Maxionlabs.')).toBe(true)
    for (const s of ['2 or more producers', 'email first', 'said yes', '$25 to $35 an hour', '$1,998 a month']) expect(lede).toContain(s)
    expect(lede.split(/\s+/).length).toBeLessThanOrEqual(70)
  })

  it('names every seller, with price and fit, in the first section', () => {
    const c = page()
    expect(c.querySelector('article section')!.id).toBe('fit')
    const t = section(c, 'fit')
    expect(c.querySelector('section#fit h2')!.textContent).toMatch(/telemarketers to set your insurance appointments/i)
    for (const s of ['Quality Contact Solutions', 'CFE Marketing', 'LeadSureX', 'Superhuman Prospecting', 'Abstrakt', 'Maxionlabs', '$50 to $150', '$5,000', 'We are not a telemarketing company'])
      expect(t).toContain(s)
  })

  it('works the 500 hour test into dollars', () => {
    const t = section(page(), 'pricing-models')
    for (const s of ['500', '$17,500', '$2,500 to $10,000']) expect(t).toContain(s)
  })

  it('counts six providers and dates every rival read 2026-12-30', () => {
    const c = page()
    expect(c.textContent).not.toMatch(/five providers|one of the five/i)
    for (const n of c.querySelectorAll('[data-rival][data-read]')) expect(n.getAttribute('data-read')).toBe('2026-12-30')
    // datePublished in JSON-LD stays 2026-12-13; no visible line may carry the old read date.
    expect(c.querySelector('article')!.textContent).not.toContain('2026-12-13')
  })

  it('carries what owners said on our calls: a counted finding of 3 or more, single owners as one, and the one who disagreed', () => {
    const box = page().querySelector('[data-owner-calls]')!
    expect(Number(box.getAttribute('data-calls'))).toBeGreaterThanOrEqual(3)
    const t = (box.textContent ?? '').replace(/\s+/g, ' ')
    expect(t).toContain('5 of 25 recorded sales calls')
    expect(t).toContain('One principal said the opposite')
    expect(box.querySelector('a[href="/research/what-agency-owners-tried-before"]')).not.toBeNull()
  })
})
