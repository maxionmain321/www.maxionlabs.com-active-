import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/cold-email-commercial-insurance-agency/page'
import { PAGE, CONTENT } from '@/content/answers/cold-email-commercial-insurance-agency'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/cold-email-commercial-insurance-agency'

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

describe('/cold-email-commercial-insurance-agency (AI-check zero-citation question 2026-12-05: how cold email works for a commercial agency)', () => {
  it('registers the route, the target query and metadata that fits the SERP', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.targetQuery).toBe('cold email commercial insurance agency')
    expect(String(metadata.title).length).toBeLessThan(80)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 in the words the owner typed', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/cold email/i)
    expect(h1s[0].textContent ?? '').toMatch(/commercial insurance agency/i)
  })

  it('answers in the first 100 words with a checkable number, and says who it is not for inside 200', () => {
    const { article } = renderPage()
    const first = words(firstScreen(article))
    const first100 = first.slice(0, 100).join(' ')
    expect(first100).toMatch(/\d/)
    expect(first100.toLowerCase()).toContain('renewal')
    expect(first100.toLowerCase()).toContain('domain')
    expect(first.slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
    expect(CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).length).toBeLessThanOrEqual(4)
    expect(CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).length).toBeGreaterThanOrEqual(2)
  })

  it('carries the original element: our QUOTABLE tender-software row, worded as the row words it, flagged as not insurance', () => {
    const { articleText } = renderPage()
    expect(articleText).toContain('19 qualified meetings held in one month')
    expect(articleText).toContain('65,622 emails to 33,569 people')
    expect(articleText.toLowerCase()).toContain('not an insurance campaign')
    expect(articleText).not.toMatch(/\b94\b|74\+|85 trial|Tendify/)
  })

  it('states the FTC CAN-SPAM rules and the Google sender rules as their pages say them', () => {
    const { articleText } = renderPage()
    expect(articleText).toMatch(/10 business days/)
    expect(articleText.toLowerCase()).toMatch(/business-to-business/)
    expect(articleText).toMatch(/53,088/)
    expect(articleText).toMatch(/0\.3%/)
    expect(articleText.toLowerCase()).toMatch(/spf|dkim/)
    const srcs = CONTENT.sources.map((s) => s.url)
    expect(srcs.some((u) => u.includes('ftc.gov'))).toBe(true)
    expect(srcs.some((u) => u.includes('support.google.com/a/answer/81126'))).toBe(true)
  })

  it('links the related pages, pricing and the booking CTA', () => {
    const { container } = renderPage()
    const hrefs = [...container.querySelectorAll('article a[href]')].map((a) => a.getAttribute('href'))
    for (const h of ['/commercial-insurance-appointment-setting', '/workers-comp-appointment-setting', '/prospecting-when-incumbent-agent-finds-out', '/pricing', '/#book-call']) {
      expect(hrefs, h).toContain(h)
    }
  })

  it('never states the price, no insurance result implied, never uses banned owner words', () => {
    const { article, articleText, text, markup } = renderPage()
    expect(articleText).not.toContain('4,725')
    expect(articleText).not.toMatch(/\b4725\b|14,175|\$12,500/)
    expect(articleText).not.toMatch(/\b358\b|1\.54M/)
    expect(articleText.toLowerCase()).not.toMatch(/we sell leads|our leads|insurance case study/)
    expect(() => assertCleanCopy(text, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
    const nodes = [...article.querySelectorAll('p, li, [data-testid="faq-item"] dd')].filter((n) => !n.closest('#sources') && !n.closest('table'))
    expect(nodes.map((n) => (n.textContent ?? '').trim()).filter((t) => LABEL_OPENER.test(t))).toEqual([])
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
