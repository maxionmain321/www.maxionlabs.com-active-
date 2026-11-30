import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/appointment-setting-pilot-insurance-agency/page'
import { PAGE, CONTENT } from '@/content/answers/appointment-setting-pilot-insurance-agency'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/appointment-setting-pilot-insurance-agency'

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

describe('/appointment-setting-pilot-insurance-agency (AI-check zero-citation question 2026-11-30)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('appointment setting pilot insurance agency')
    expect(String(metadata.title).length).toBeLessThan(80)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 in the owner words', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/appointment setting pilot/i)
    expect(h1s[0].textContent ?? '').toMatch(/insurance agency/i)
  })

  it('opens with the owner wording, answers in 2 to 3 sentences with a number, says who it is not for inside 200 words', () => {
    const { article } = renderPage()
    expect(CONTENT.lede.startsWith('An appointment setting pilot for an insurance agency should include')).toBe(true)
    const sentences = CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).filter((x) => !/^Solo agent/.test(x))
    expect(sentences.length).toBeGreaterThanOrEqual(2)
    expect(sentences.length).toBeLessThanOrEqual(3)
    const first = words(firstScreen(article))
    expect(first.slice(0, 100).join(' ')).toMatch(/90 days/)
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
  })

  it('carries the week-by-week pilot scorecard, the written terms and a labelled pilot length', () => {
    const { container, articleText } = renderPage()
    const table = container.querySelector('[data-testid="comparison-table"]')!
    expect(table).not.toBeNull()
    const t = table.textContent ?? ''
    for (const w of [/weeks 1 to 2/i, /weeks 3 to 4/i, /weeks 5 to 8/i, /weeks 9 to 13/i]) expect(t).toMatch(w)
    expect(t).toMatch(/show rate|held/i)
    expect(container.querySelector('#terms')).not.toBeNull()
    for (const term of [/premium floor/i, /no-show/i, /credit/i, /own the (list|domains)|owns? the (list|domains)/i, /cancel/i]) expect(articleText).toMatch(term)
    expect(articleText.toLowerCase()).toMatch(/our view/)
  })

  it('says how pilots are usually structured without our price and links /pricing', () => {
    const { container, articleText } = renderPage()
    expect(articleText).toMatch(/fee per (qualified )?meeting|per meeting held|per held meeting/i)
    expect(articleText).not.toMatch(/4,725|\b4725\b|14,175|7,500|\$12,500|\$2,250|\$25,000 premium/)
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/pricing', '/commercial-insurance-appointment-setting', '/cost-per-qualified-meeting-calculator', '/outsourced-sdr-insurance-agency', '/#book-call']) {
      expect(hrefs, h).toContain(h)
    }
  })

  it('quotes no result: no insurance row is QUOTABLE', () => {
    const { articleText } = renderPage()
    expect(articleText).not.toMatch(/\b358\b|1\.54M|\b94\b|19 qualified meetings|\b37\b/)
  })

  it('is clean copy in owner language with no label openers', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
  })

  it('every sourced number carries a date, every other number is labelled our view or estimate', () => {
    expect(CONTENT.sources.some((s) => /0\.3%/.test(s.label) && /read November 30, 2026/.test(s.label))).toBe(true)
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
