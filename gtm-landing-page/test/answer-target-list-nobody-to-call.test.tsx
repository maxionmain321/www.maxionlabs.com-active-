import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/target-list-nobody-to-call/page'
import { PAGE, CONTENT } from '@/content/answers/target-list-nobody-to-call'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/target-list-nobody-to-call'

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

describe('/target-list-nobody-to-call (AI-check zero-citation question 2026-11-30)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('target list nobody to make the phone calls')
    expect(String(metadata.title).length).toBeLessThan(80)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 in the owner words', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/list/i)
    expect(h1s[0].textContent ?? '').toMatch(/phone calls/i)
  })

  it('opens with the owner wording, answers in 2 to 3 sentences with a checkable number, says who it is not for inside 200 words', () => {
    const { article } = renderPage()
    expect(CONTENT.lede.startsWith('We have a list of who we want to write but nobody to make the phone calls')).toBe(true)
    const sentences = CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).filter((x) => !/^Solo agent/.test(x))
    expect(sentences.length).toBeGreaterThanOrEqual(2)
    expect(sentences.length).toBeLessThanOrEqual(3)
    const first = words(firstScreen(article))
    expect(first.slice(0, 100).join(' ')).toMatch(/\$53,192/)
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
  })

  it('carries the decision table of the four options with what each needs to work', () => {
    const { container } = renderPage()
    const table = container.querySelector('[data-testid="comparison-table"]')!
    expect(table).not.toBeNull()
    const head = [...table.querySelectorAll('thead th')].map((th) => th.textContent ?? '').join(' | ')
    for (const col of [/own producers/i, /in-house caller/i, /virtual assistant/i, /outsourced service/i]) expect(head).toMatch(col)
    expect(table.textContent ?? '').toMatch(/what it needs to work/i)
  })

  it('links the related pages, pricing and the booking CTA', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/commercial-insurance-appointment-setting', '/outsourced-sdr-insurance-agency', '/hire-producer-or-book-meetings', '/pricing', '/#book-call']) {
      expect(hrefs, h).toContain(h)
    }
  })

  it('quotes no result and no price or derived total', () => {
    const { articleText } = renderPage()
    expect(articleText).not.toMatch(/\b358\b|1\.54M|\b94\b|19 qualified meetings|\b37\b/)
    expect(articleText).not.toMatch(/4,725|\b4725\b|14,175|7,500|\$12,500|\$2,250/)
  })

  it('is clean copy in owner language with no label openers and no cold-call claim', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    expect(articleText.toLowerCase()).not.toMatch(/we sell leads|our leads|we cold call/)
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('every number is sourced with a date or labelled as our estimate', () => {
    const { articleText } = renderPage()
    expect(articleText.toLowerCase()).toMatch(/my estimate|our estimate/)
    expect(CONTENT.sources.some((s) => /\$53,192/.test(s.label) && /read November 30, 2026/.test(s.label))).toBe(true)
    expect(CONTENT.sources.some((s) => /\$62,280/.test(s.label) && /read November 30, 2026/.test(s.label))).toBe(true)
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
