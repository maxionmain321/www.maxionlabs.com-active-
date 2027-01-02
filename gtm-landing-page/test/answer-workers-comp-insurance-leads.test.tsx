import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import Page, { metadata } from '@/app/workers-comp-insurance-leads/page'
import SettingPage from '@/app/workers-comp-appointment-setting/page'
import ColdEmailPage from '@/app/cold-email-commercial-insurance-agency/page'
import { PAGE, CONTENT, TEXAS, OREGON, PAID } from '@/content/answers/workers-comp-insurance-leads'
import { WORKERS_COMP_FINDINGS } from '@/content/research/workers-comp-calls'
import { assertCleanCopy, assertOwnerLanguage, LABEL_OPENER } from './helpers/copy-guards'

const ROUTE = '/workers-comp-insurance-leads'
const words = (s: string) => s.split(/\s+/).filter(Boolean)
const flat = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim()
const n = (v: number) => v.toLocaleString('en-US')

function renderPage() {
  const { container } = render(<Page />)
  const article = container.querySelector('article')!
  return { container, article, text: container.textContent ?? '', articleText: flat(article.textContent), markup: container.innerHTML }
}
const section = (article: Element, id: string) => flat(article.querySelector(`section#${id}`)?.textContent)

describe('/workers-comp-insurance-leads (daily keyword page, Google autocomplete read 2027-01-02)', () => {
  it('registers the route, the target query and metadata that fits the results page', () => {
    expect(PAGE.path).toBe(ROUTE)
    expect(PAGE.targetQuery).toBe('workers comp insurance leads')
    expect(String(metadata.title).length).toBeLessThanOrEqual(65)
    expect(String(metadata.description).length).toBeLessThan(160)
    expect(metadata.alternates?.canonical).toBe(`https://www.maxionlabs.com${ROUTE}`)
    expect(CONTENT.published).toBe('2027-01-02')
  })

  it('answers in the first two sentences with the price and the free states, and has the Texas middle policy in the lede', () => {
    expect(words(CONTENT.lede).length).toBeLessThanOrEqual(70)
    const two = CONTENT.lede.split(/(?<=\.)\s+(?=[A-Z])/).slice(0, 2).join(' ')
    expect(two).toContain(`$${PAID.price[0]} to $${PAID.price[1]}`)
    for (const s of ['Texas', 'Florida', 'Oregon', 'California']) expect(two, s).toContain(s)
    expect(CONTENT.lede).toContain(`$${n(TEXAS.median)}`)
  })

  it('the Texas premium bands add up to the total, and the shares in the copy are true of the counts', () => {
    const { article } = renderPage()
    const b = TEXAS.bands
    expect(b.reduce((a, x) => a + x.value, 0) + TEXAS.noPremium).toBe(TEXAS.total)
    expect(b.at(-1)!.value).toBe(TEXAS.over25k)
    const t = section(article, 'which-to-call')
    for (const v of [TEXAS.total, TEXAS.over25k, TEXAS.texasMutual, OREGON.total, OREGON.saif]) expect(t, n(v)).toContain(n(v))
    expect(t).toMatch(/about 1 in 20/)
    expect(Math.round(TEXAS.total / TEXAS.over25k)).toBeGreaterThanOrEqual(19)
    expect(Math.round(TEXAS.total / TEXAS.over25k)).toBeLessThanOrEqual(20)
    expect(t).toMatch(/about two thirds of the premium/)
    expect(Math.abs(TEXAS.premiumOver25k / TEXAS.premium - 2 / 3)).toBeLessThan(0.03)
    expect(t).toMatch(/about 1 in 3/)
    expect(Math.round(TEXAS.total / TEXAS.texasMutual)).toBe(3)
    expect(t).toContain('January 2, 2027')
  })

  it('the commission and break-even math follows from the numbers on the page', () => {
    const { article } = renderPage()
    const which = section(article, 'which-to-call')
    expect(which).toContain(`$${Math.round(TEXAS.median * PAID.commission)} a year`)
    expect(which).toContain(`$${n(25_000 * PAID.commission)}`)
    const paid = section(article, 'paid-leads')
    const perSale = Math.round(PAID.price[1] / PAID.close[0])
    const breakEven = Math.round(perSale / PAID.commission)
    expect(paid).toContain(`$${n(perSale)}`)
    expect(paid).toContain(`$${n(breakEven)}`)
    expect(breakEven).toBe(3750)
    expect(paid).toContain(n(TEXAS.atLeast3750))
    expect(TEXAS.atLeast3750 / TEXAS.total).toBeLessThan(0.25)
    expect(paid).toMatch(/fewer than 1 in 4/)
  })

  it('names the four states where no private comp is sold', () => {
    const t = section(renderPage().article, 'free-lists')
    for (const s of ['Ohio', 'North Dakota', 'Washington', 'Wyoming']) expect(t, s).toContain(s)
  })

  it('carries the counted call findings and the stories, including the ones that disagree', () => {
    const own = renderPage().article.querySelector('[data-owner-calls]')!
    expect(own.getAttribute('data-calls')).toBe(String(WORKERS_COMP_FINDINGS.named.calls))
    const t = flat(own.textContent)
    for (const f of [WORKERS_COMP_FINDINGS.named, WORKERS_COMP_FINDINGS.package]) {
      expect(t).toContain(`${f.calls} of ${f.of}`)
      expect(f.calls).toBeGreaterThanOrEqual(3)
    }
    expect(t).toMatch(/crickets for the most part/)
    expect(t).toMatch(/lowest paying commission that we sell/)
    expect(t).toMatch(/tough to make the money back/)
  })

  it('names nobody from the calls, no state of theirs, and no price of ours', () => {
    const { article, articleText, markup } = renderPage()
    expect(articleText).not.toMatch(/Kyle|Konop|Hoffman|Unruh|Jordan|Storey|Maxsoe|Gabb|Gilbert|Newman|Mills|Shohamer|Pennsylvania|Dakota,? Iowa|Nebraska|Louisiana|safety director/)
    expect(flat(article.querySelector('[data-owner-calls]')!.textContent)).not.toMatch(/Texas|Florida|Oregon|California|Dakota|Iowa|Nebraska|Pennsylvania|Louisiana|Tennessee|Arizona/)
    for (const p of [/\$3,200\b/, /\$6,000\b/, /\$400\b/, /2,880/, /4,725/, /\$315\b/]) expect(markup).not.toMatch(p)
  })

  it('links the money page, the comp meetings page, the nobody-to-call page and the booking section; the seller link is nofollow', () => {
    const { container } = renderPage()
    const links = [...container.querySelectorAll('article a[href]')]
    const hrefs = links.map((a) => a.getAttribute('href'))
    for (const h of ['/pricing', '/workers-comp-appointment-setting', '/target-list-nobody-to-call', '/commercial-insurance-leads', '/#book-call']) expect(hrefs, h).toContain(h)
    const rivals = links.filter((a) => /commercialtruckquotes/.test(a.getAttribute('href') ?? ''))
    expect(rivals.length).toBeGreaterThanOrEqual(2)
    for (const a of rivals) expect(a.getAttribute('rel')).toMatch(/nofollow/)
  })

  it('every outside source says it was read today', () => {
    for (const s of CONTENT.sources) expect(s.label, s.url).toMatch(/January 2, 2027/)
  })

  it('is linked from the comp meetings page and the cold email page', () => {
    const from = (c: Element) => [...c.querySelectorAll('article section a[href]')].map((a) => a.getAttribute('href'))
    expect(from(render(<SettingPage />).container)).toContain(ROUTE)
    expect(from(render(<ColdEmailPage />).container)).toContain(ROUTE)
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
