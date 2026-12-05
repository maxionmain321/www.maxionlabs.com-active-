import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/win-commercial-accounts-before-renewal/page'
import { PAGE, CONTENT } from '@/content/answers/win-commercial-accounts-before-renewal'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/win-commercial-accounts-before-renewal'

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

describe('/win-commercial-accounts-before-renewal (AI-check zero-citation question 2026-12-05)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('win commercial accounts before renewal')
    expect(String(metadata.title).length).toBeLessThan(80)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 in the owner words', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/commercial accounts/i)
    expect(h1s[0].textContent ?? '').toMatch(/renewal/i)
  })

  it('answers in 2 to 3 sentences with a checkable number and says who it is not for inside 200 words', () => {
    const { article } = renderPage()
    const sentences = CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).filter((x) => !/^Solo agent/.test(x))
    expect(sentences.length).toBeGreaterThanOrEqual(2)
    expect(sentences.length).toBeLessThanOrEqual(3)
    const first = words(firstScreen(article))
    expect(first.slice(0, 100).join(' ')).toMatch(/120 days/)
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
  })

  it('carries the renewal countdown from 120 days out to renewal day, with the owner quote', () => {
    const { container, articleText } = renderPage()
    const table = container.querySelector('[data-testid="comparison-table"]')!
    expect(table).not.toBeNull()
    const t = table.textContent ?? ''
    for (const step of [/120 days/i, /90 days/i, /60 days/i, /30 days/i, /renewal day/i]) expect(t).toMatch(step)
    expect(t).toMatch(/loss runs/i)
    expect(t).toMatch(/broker of record/i)
    expect(articleText).toMatch(/close rate is almost 100 if i get them off cycle/)
  })

  it('links the glossary X-date entry, the incumbent page, pricing and the booking CTA', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/commercial-insurance-appointment-glossary#x-date', '/prospecting-when-incumbent-agent-finds-out', '/pricing', '/#book-call']) {
      expect(hrefs, h).toContain(h)
    }
  })

  it('quotes no result and no price or derived total', () => {
    const { articleText } = renderPage()
    expect(articleText).not.toMatch(/\b358\b|1\.54M|\b94\b|19 qualified meetings|\b37\b/)
    expect(articleText).not.toMatch(/4,725|\b4725\b|14,175|7,500|\$12,500|\$2,250/)
  })

  it('is clean copy in owner language with no label openers', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    expect(articleText.toLowerCase()).not.toMatch(/we sell leads|our leads|we cold call/)
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('every number is sourced with a read date or labelled as our view', () => {
    const { articleText } = renderPage()
    expect(articleText.toLowerCase()).toMatch(/our view/)
    const read = (re: RegExp) => CONTENT.sources.some((s) => re.test(s.label) && /read December 5, 2026/.test(s.label))
    expect(read(/120 and 150 days/)).toBe(true)
    expect(read(/15 calendar days/)).toBe(true)
    expect(read(/60 to 120 days/)).toBe(true)
    expect(read(/renewal quotation/)).toBe(true)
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
