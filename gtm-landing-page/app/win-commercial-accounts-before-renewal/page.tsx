import type { Metadata } from 'next'
import { mdAlternate } from '@/lib/markdown/paths'
import { AnswerPage } from '@/components/answer/AnswerPage'
import { CONTENT, PAGE } from '@/content/answers/win-commercial-accounts-before-renewal'

const TITLE = PAGE.title
const DESCRIPTION = PAGE.description

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `https://www.maxionlabs.com${PAGE.path}`, ...mdAlternate(PAGE.path) },
  keywords: ['win commercial accounts before renewal', 'commercial insurance renewal timeline', 'broker of record letter', 'x-date prospecting'],
  openGraph: { title: TITLE, description: DESCRIPTION, type: 'article', siteName: 'Maxionlabs' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function WinCommercialAccountsBeforeRenewalPage() {
  return <AnswerPage {...CONTENT} path="/win-commercial-accounts-before-renewal" />
}
