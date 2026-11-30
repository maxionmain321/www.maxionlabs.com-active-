import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/owner-top-producer-add-outbound/page'
import { PAGE, CONTENT } from '@/content/answers/owner-top-producer-add-outbound'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/owner-top-producer-add-outbound'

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

describe('/owner-top-producer-add-outbound (AI-check zero-citation question 2026-11-30)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('owner top producer add outbound')
    expect(String(metadata.title).length).toBeLessThan(80)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 in the words the owner typed', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/top producer/i)
    expect(h1s[0].textContent ?? '').toMatch(/outbound/i)
  })

  it('answers in the first 100 words with a checkable number labelled as our estimate, and says who it is not for inside 200', () => {
    const { article } = renderPage()
    const first = words(firstScreen(article))
    const first100 = first.slice(0, 100).join(' ')
    expect(first100).toMatch(/hours/i)
    expect(first100.toLowerCase()).toMatch(/our estimate|our view/)
    expect(first100.toLowerCase()).toContain('top producer')
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
    expect(CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).length).toBeLessThanOrEqual(3)
  })

  it('carries the original element, labelled as our view', () => {
    const { container } = renderPage()
    const table = container.querySelector('[data-testid="comparison-table"]')!
    expect(table).not.toBeNull()
    const t = table.textContent ?? ''
    expect(t.toLowerCase()).toContain('our view')
    expect(t).toMatch(/you keep/i)
    expect(t).toMatch(/hand off/i)
    expect(t).toMatch(/hours/i)
    expect(container.textContent ?? '').toMatch(/your own week/i)
  })

  it('links the related pages, pricing and the booking CTA', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/hire-producer-or-book-meetings', '/why-insurance-agency-stopped-growing', '/commercial-insurance-appointment-setting', '/pricing', '/#book-call']) {
      expect(hrefs, h).toContain(h)
    }
  })

  it('quotes no result: no insurance row is QUOTABLE, so no client numbers appear', () => {
    const { articleText } = renderPage()
    expect(articleText).not.toMatch(/\b358\b|1\.54M|\b94\b|19 qualified meetings|\b37\b/)
  })

  it('never states the price or a derived total, gives no legal advice, never uses banned owner words', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(articleText).not.toContain('4,725')
    expect(articleText).not.toMatch(/\b4725\b|14,175|\$12,500|\$7,500|\b7,500\b/)
    expect(articleText.toLowerCase()).not.toMatch(/we sell leads|our leads|we cold call/)
    expect(articleText).not.toMatch(/\b(?:is|are|isn't|aren't) (?:il)?legal\b|\b(?:is|are) (?:un)?enforceable\b|legally (?:can|cannot|allowed)/i)
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('every number is a labelled estimate or carries a read date', () => {
    const { articleText } = renderPage()
    expect(articleText.toLowerCase()).toMatch(/our view|our estimate/)
    expect(CONTENT.sources.every((s) => !/\d/.test(s.label.replace(/November 30, 2026/, '')) || /Maxionlabs/.test(s.label))).toBe(true)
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
