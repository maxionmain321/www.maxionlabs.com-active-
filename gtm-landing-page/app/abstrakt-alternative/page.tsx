import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/abstrakt-alternative'

const TITLE = 'Abstrakt Marketing Group Alternatives, Pricing, Reviews'
const DESCRIPTION =
  'Abstrakt starts at $5,000 a month. Reviews, alternatives and which fits a commercial P&C or benefits agency with 2+ producers. Read 2026-12-30.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: [
    'abstrakt marketing group competitors',
    'abstrakt lead generation',
    'salesroads vs abstrakt marketing group',
    'abstrakt marketing group reviews',
    'abstrakt marketing group cost',
    'abstrakt marketing group pricing',
    'abstrakt alternative',
    'abstrakt alternatives',
    'abstrakt insurance appointment setting',
  ],
  openGraph: { images: ['/opengraph-image'], title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { images: ['/opengraph-image'], card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function AbstraktAlternativePage() {
  return <AnswerPage {...CONTENT} />
}
