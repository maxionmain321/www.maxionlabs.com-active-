import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/cost-per-qualified-meeting-calculator/page'
import { PAGE, CONTENT } from '@/content/answers/cost-per-qualified-meeting-calculator'
import { assertCleanCopy, assertOwnerLanguage } from './helpers/copy-guards'

const ROUTE = '/cost-per-qualified-meeting-calculator'

function renderPage() {
  const { container } = render(<Page />)
  const article = container.querySelector('article')!
  return { container, article, articleText: article.textContent ?? '', markup: container.innerHTML }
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

describe('/cost-per-qualified-meeting-calculator (AI-check question 2026-11-28)', () => {
  it('registers the route, the target query and metadata', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.kind).toBe('answer')
    expect(PAGE.changeFrequency).toBe('monthly')
    expect(PAGE.targetQuery).toBe('cost per qualified meeting calculator')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
  })

  it('has one h1 about the price of a qualified meeting', () => {
    const { container } = renderPage()
    const h1s = container.querySelectorAll('h1')
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent ?? '').toMatch(/qualified (?:sales )?meeting/i)
  })

  it('answers first: the break-even price and the example number sit in the first 100 words, who it is not for inside 200', () => {
    const { article } = renderPage()
    const first = words(firstScreen(article))
    const first100 = first.slice(0, 100).join(' ')
    expect(first100).toMatch(/\$720/)
    expect(first100).toMatch(/first year/i)
    expect(first100).toMatch(/break-even/i)
    expect(first100).toMatch(/example/i)
    expect(words(article.textContent ?? '').slice(0, 200).join(' ').toLowerCase()).toMatch(/solo agent|personal lines/)
  })

  it('has the calculator section with four labelled inputs (no retention years) and no select', () => {
    const { container } = renderPage()
    const sec = container.querySelector('section#meeting-calculator')
    expect(sec).not.toBeNull()
    expect(sec!.querySelector('h2')?.textContent).toBe('What one held meeting is worth to your agency')
    expect(sec!.querySelectorAll('input')).toHaveLength(4)
    expect(sec!.querySelectorAll('select')).toHaveLength(0)
    for (const input of sec!.querySelectorAll('input')) expect(input.closest('label'), 'input has a label').not.toBeNull()
  })

  it('shows the formula and the worked example as plain text, no JavaScript needed', () => {
    const { container } = renderPage()
    const t = container.querySelector('section#meeting-calculator')?.textContent ?? ''
    expect(t).toMatch(/premium x commission rate x \(1 - producer split and servicing %\) x close rate/i)
    expect(t).toMatch(/\$50,000 x 12% = \$6,000/)
    expect(t).toMatch(/\$6,000 minus 40% = \$3,600 net first year/)
    expect(t).toMatch(/\$3,600 x 20% = \$720/)
    expect(t).toMatch(/5 held meetings/)
    expect(t).toMatch(/first year only/i)
    expect(t).toMatch(/each renewal year adds about \$3,600/i)
    expect(t).toMatch(/not counted in the break-even/i)
    expect(t).not.toMatch(/years you keep|retention|over \d+ years|\$9,000/i)
  })

  it('labels the defaults illustrative and says what the break-even leaves out', () => {
    const { container } = renderPage()
    const t = container.querySelector('section#meeting-calculator')?.textContent ?? ''
    expect(t).toMatch(/illustrat/i)
    expect(t).toMatch(/not a market figure|not a benchmark/i)
    expect(t).toMatch(/our assumption/i)
  })

  it('links /hire-producer-or-book-meetings and /pricing with descriptive anchors, and the booking CTA', () => {
    const { container } = renderPage()
    const links = [...container.querySelectorAll('article a[href]')]
    const hrefs = links.map((a) => a.getAttribute('href'))
    expect(hrefs).toContain('/hire-producer-or-book-meetings')
    expect(hrefs).toContain('/pricing')
    expect(hrefs).toContain('/#book-call')
    for (const a of links) {
      if (['/hire-producer-or-book-meetings', '/pricing'].includes(a.getAttribute('href')!)) {
        expect(words(a.textContent ?? '').length).toBeGreaterThanOrEqual(2)
      }
    }
  })

  it('never shows our price or a derived total, claims no client result, carries the flexible plan line', () => {
    const { container, articleText, markup } = renderPage()
    expect(articleText).not.toMatch(/4,725|4725|14,175|56,700|18,900|9,450/)
    expect(markup).not.toMatch(/4,725|4725/)
    expect(articleText).not.toMatch(/our clients? (?:have|has|got|closed|booked)|case study|we helped/i)
    expect(container.textContent).toMatch(/Plans are sized to your agency/)
  })

  it('has clean copy: no blocked names, em or en dashes, and owner words', () => {
    const { articleText, markup } = renderPage()
    expect(() => assertCleanCopy(articleText, markup)).not.toThrow()
    expect(() => assertOwnerLanguage(articleText)).not.toThrow()
  })

  it('has 3 to 4 FAQs, Article, FAQPage and BreadcrumbList JSON-LD, and sources with https URLs', () => {
    expect(CONTENT.faq.length).toBeGreaterThanOrEqual(3)
    expect(CONTENT.faq.length).toBeLessThanOrEqual(4)
    for (const s of CONTENT.sources) expect(s.url).toMatch(/^https:\/\//)
    const { container } = renderPage()
    const types = [...container.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) =>
      (JSON.parse(s.textContent ?? '{}')['@graph'] ?? []).map((g: { '@type': string }) => g['@type']),
    )
    expect(types).toEqual(expect.arrayContaining(['Article', 'FAQPage', 'BreadcrumbList']))
  })
})
