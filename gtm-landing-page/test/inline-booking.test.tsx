import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import Pricing from '../app/pricing/page'
import Money from '../app/commercial-insurance-appointment-setting/page'
import Leads from '../app/commercial-insurance-leads/page'
import { markdownFor } from '@/lib/markdown/render'
import { ctaChain, ctaLocation, isBookingHref } from '@/lib/analytics'

// MAX-738, 2026-12-30: an owner on a money page books there instead of being sent back to the homepage.
vi.mock('@calcom/embed-react', () => ({
  default: () => <div data-testid="cal-embed" />,
  getCalApi: vi.fn().mockResolvedValue(vi.fn()),
}))

describe.each([
  ['/pricing', Pricing],
  ['/commercial-insurance-appointment-setting', Money],
])('%s books on the page itself', (_path, Page) => {
  it('has one calendar, placed before the FAQ', () => {
    const { container } = render(<Page />)
    const box = container.querySelectorAll('#book-call')
    expect(box.length).toBe(1)
    expect(box[0].querySelector('[data-testid="cal-embed"]')).not.toBeNull()
    expect(box[0].compareDocumentPosition(container.querySelector('#faq')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('keeps a working booking link in the .md copy', () => {
    expect(markdownFor(_path)).toContain('[Book a 30 minute call with Max](https://www.maxionlabs.com/#book-call)')
  })

  it('no booking link leaves for the homepage, and the clicks are told apart in PostHog', () => {
    const { container } = render(<Page />)
    expect(container.querySelector('a[href="/#book-call"]')).toBeNull()
    const links = [...container.querySelectorAll('a')].filter((a) => isBookingHref(a.getAttribute('href')))
    const where = links.map((a) => ctaLocation(ctaChain(a)))
    expect(where).toEqual(['header', 'hero_inline', 'inline', 'page_end'])
  })
})

it('a page without inlineBooking is unchanged: no calendar, links go to the homepage', () => {
  const { container } = render(<Leads />)
  expect(container.querySelector('#book-call')).toBeNull()
  expect(container.querySelector('a[data-cta="hero_inline"]')).toBeNull()
  expect(container.querySelector('a[data-cta="page_end"]')!.getAttribute('href')).toBe('/#book-call')
})
