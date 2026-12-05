import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/commercial-insurance-producer-pay-structure/page'
import { PAGE, CONTENT } from '@/content/answers/commercial-insurance-producer-pay-structure'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/commercial-insurance-producer-pay-structure'

function renderPage() {
  const { container } = render(<Page />)
  const article = container.querySelector('article')!
  return { container, article, text: container.textContent ?? '', articleText: article.textContent ?? '', markup: container.innerHTML }
}

const words = (s: string) => s.split(/\s+/).filter(Boolean)

function firstScreen(article: Element): string {
  let text = ''
  let node: Element | null = article.querySelector('h1')
  while (node && node.tagName !== 'NAV') {
    text += ' ' + (node.textContent ?? '')
    node = node.nextElementSibling
  }
  return text
}

describe('/commercial-insurance-producer-pay-structure (AI-check zero-citation question, 2026-12-05)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('commercial insurance producer pay structure')
    expect(String(metadata.title).length).toBeLessThan(80)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 in the words the owner typed', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/commercial (insurance )?producer/i)
    expect(h1s[0].textContent ?? '').toMatch(/pay/i)
  })

  it('answers in the first 100 words with a checkable number, and says who it is not for inside 200', () => {
    const { article } = renderPage()
    const first = words(firstScreen(article))
    const first100 = first.slice(0, 100).join(' ')
    expect(first100).toMatch(/40%/)
    expect(first100).toMatch(/\$62,280/)
    expect(first100.toLowerCase()).toMatch(/salary|draw/)
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
    expect(CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).length).toBeLessThanOrEqual(4)
  })

  it('carries the original element: a month-by-month first-year cost table labelled as an example', () => {
    const { container } = renderPage()
    const table = container.querySelector('[data-testid="comparison-table"]')!
    expect(table).not.toBeNull()
    const t = table.textContent ?? ''
    expect(t).toMatch(/month 1\b/i)
    expect(t).toMatch(/month 12\b/i)
    expect(t).toContain('$5,190')
    expect(t).toContain('$62,280')
    expect(t).toContain('$155,700')
    expect(t.toLowerCase()).toMatch(/example/)
    expect(t.toLowerCase()).toMatch(/not a benchmark/)
  })

  it('covers the structures and how to protect the agency, without redoing the validation timeline page', () => {
    const { articleText } = renderPage()
    const lower = articleText.toLowerCase()
    for (const term of ['draw against commission', 'renewal', 'non-solicit', 'book', 'salary']) expect(lower, term).toContain(term)
    expect(lower).toContain('lawyer in your state')
  })

  it('links the validation page, the hire-or-meetings page, the calculator, pricing and the booking CTA', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/new-commercial-producer-validation', '/hire-producer-or-book-meetings', '/cost-per-qualified-meeting-calculator', '/pricing', '/#book-call']) {
      expect(hrefs, h).toContain(h)
    }
  })

  it('quotes no result and no price, never uses banned owner words, no label openers', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(articleText).not.toMatch(/\b358\b|1\.54M|19 qualified meetings/)
    expect(articleText).not.toContain('4,725')
    expect(articleText).not.toMatch(/\b4725\b|14,175/)
    expect(articleText.toLowerCase()).not.toMatch(/payscale/)
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('every source was read on 2026-12-05 and carries its publication date', () => {
    const external = CONTENT.sources.filter((s) => !s.url.includes('maxionlabs.com'))
    expect(external.length).toBeGreaterThanOrEqual(5)
    for (const s of external) expect(s.label, s.url).toMatch(/read December 5, 2026/)
  })

  it('has 3 to 4 FAQ items, 3+ https sources, and stays at 700 to 1,500 words of reader copy', () => {
    const { container, article } = renderPage()
    const faq = container.querySelectorAll('[data-testid="faq-item"]').length
    expect(faq).toBeGreaterThanOrEqual(3)
    expect(faq).toBeLessThanOrEqual(4)
    const sources = [...container.querySelectorAll('[data-testid="source-item"] a')].map((a) => a.getAttribute('href') ?? '')
    expect(sources.filter((h) => h.startsWith('https://')).length).toBeGreaterThanOrEqual(3)
    const clone = article.cloneNode(true) as Element
    clone.querySelector('#sources')?.remove()
    const n = words(clone.textContent ?? '').length
    expect(n).toBeGreaterThanOrEqual(700)
    expect(n).toBeLessThanOrEqual(1500)
  })
})
