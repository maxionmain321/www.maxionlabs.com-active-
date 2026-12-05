import type { SitePage } from '@/lib/site-pages'
import { INK, SERIF } from '@/components/home/InsuranceHome'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { RivalLink } from '@/components/answer/RivalLink'

/**
 * Comparison page for Aptix Technology, a rival the ChatGPT-search check cited on 5 of 7 answers to "appointment setting
 * services for insurance agencies" and 2 of 7 to "outsourced SDR for an independent insurance agency" (AI check 2026-12-05).
 * Same shape as /quality-contact-solutions-alternative.
 *
 * Every Aptix fact was read live on 2026-12-05 (curl with a browser user agent, server-rendered Next.js, full text in the
 * HTML) from the page linked next to it. The insurance page was found through https://aptixtechnology.com/sitemap.xml.
 * Where a fact is not on a page we opened, the page says "not published". Aptix's own words appear only inside quotes.
 *
 *   /appointment-setting/insurance   who it is for (life, health and final expense agents first), appointment types,
 *                                    seven steps, the four weekly packages and hourly rates, "not guaranteed", TCPA line
 *   /appointment-setting             "does not source prospects or sell lead lists", "a dedicated setter", no promise
 *                                    of a number of meetings
 *   /appointment-setting/get-started $100 advance, refunded before onboarding, "non-refundable" once setup starts,
 *                                    US bank transfer
 *   /pricing                         software studio price ranges, appointment setting "from $149/week", outcomes not guaranteed
 *   /about                           "A software engineering studio", founder-led
 *   /terms                           website run by one person trading as Aptix Technology, client work under
 *                                    "separate written agreements", US law. No street address on /about, /contact or /terms.
 *
 * Our side: the wording already published on /pricing and /quality-contact-solutions-alternative. Never the price,
 * never a derived total.
 */

export const PUBLISHED = '2026-12-05'
export const UPDATED = '2026-12-05'

export const PAGE: SitePage = {
  path: '/aptix-technology-alternative',
  title: 'Aptix Technology Appointment Setting: An Alternative',
  description:
    'What Aptix Technology publishes on insurance appointment setting, price and terms, read 2026-12-05, next to ours, and six questions to ask.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'aptix technology alternative',
}

const READ = '2026-12-05'
const APTIX = {
  insurance: 'https://aptixtechnology.com/appointment-setting/insurance',
  hub: 'https://aptixtechnology.com/appointment-setting',
  start: 'https://aptixtechnology.com/appointment-setting/get-started',
  pricing: 'https://aptixtechnology.com/pricing',
  about: 'https://aptixtechnology.com/about',
  terms: 'https://aptixtechnology.com/terms',
}

const LINK = 'underline underline-offset-2'

function Idea({ children }: { children: React.ReactNode }) {
  return <p className={`${SERIF} text-xl md:text-2xl ${INK} leading-snug`}>{children}</p>
}

function R({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <RivalLink href={href} read={READ}>
      {children}
    </RivalLink>
  )
}

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Aptix Technology appointment setting, what it publishes, and an alternative',
  lede:
    'Aptix Technology says it is a software engineering studio, and it sells appointment setting as a side service that works only the leads you supply. Its insurance page lists weekly packages from $149 a week for 20 hours, and says appointment volume and show rates are not guaranteed. That page is written for life, health and final expense agents and does not say commercial lines, and a contract length and where the callers work are not published. Maxionlabs works only with commercial P&C and benefits agencies, finds the owners itself off a public record and sells qualified sales meetings held live, on plans sized to your agency. Every Aptix fact below is from their own pages, read 2026-12-05, and if you are a solo agent or a personal lines shop, neither of us is built for you.',
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-aptix-is',
      heading: 'Aptix Technology is a software studio with appointment setting on the side',
      body: (
        <>
          <p>
            Aptix Technology describes itself as &ldquo;A software engineering studio for ambitious businesses&rdquo; that builds
            custom software, AI systems and automation (<R href={APTIX.about}>about page</R>). In its own menu, appointment setting
            sits last, labelled &ldquo;Supporting service for your existing leads&rdquo; (<R href={APTIX.insurance}>insurance page</R>).
          </p>
          <p>
            Aptix says it &ldquo;does not source prospects or sell lead lists&rdquo;. It works the prospect lists, inquiries and
            leads you provide, through &ldquo;a dedicated setter&rdquo; (
            <R href={APTIX.hub}>appointment setting page</R>).
          </p>
          <p>
            Their terms page says the website is run by one person, named there, &ldquo;trading as Aptix Technology&rdquo;, and that
            client projects are covered by &ldquo;separate written agreements&rdquo; (<R href={APTIX.terms}>terms page</R>). We found
            no street address on the about, contact or terms pages, so where the setters work is not published.
          </p>
        </>
      ),
    },
    {
      id: 'insurance',
      heading: 'Aptix insurance appointment setting is written for life, health and final expense agents',
      body: (
        <>
          <p>
            The Aptix insurance page lists who it is for, in this order: &ldquo;Life, health and final expense agents&rdquo;,
            independent agents and agency owners, agencies onboarding new agents, and benefits and supplemental teams. The
            appointments it lists are policy reviews, needs analysis consultations, quote follow-up calls, &ldquo;Benefit enrolment
            meetings&rdquo; and virtual or in-home presentations (<R href={APTIX.insurance}>insurance page</R>).
          </p>
          <p>
            It names American Income Life and Globe Life agents as the model it is built for. Outreach is calls, texts and emails
            to prospects who have given consent, on scripts you approve (<R href={APTIX.insurance}>insurance page</R>).
          </p>
          <p>
            The page does not say commercial lines, workers&apos; comp or business owners. If your book is commercial accounts and
            you have no list of owners to hand over, the service as published has no list to work from.
          </p>
        </>
      ),
    },
    {
      id: 'price',
      heading: 'How much does Aptix appointment setting cost? From $149 a week, plus your own dialer',
      body: (
        <>
          <p>
            Their site lists four weekly packages, billed weekly in advance: Starter at $149/week for 20 hours, Starter + Weekend at
            $159/week for 28 hours, Growth at $279/week for 40 hours and Growth + Weekend at $299/week for 56 hours. The hourly rates
            are $9/hour Monday to Friday and $18/hour on Saturday and Sunday (<R href={APTIX.insurance}>insurance page</R>).
          </p>
          <p>
            Every package lists the same exclusions. Lead generation and list buying are not included, and you pay
            &ldquo;Dialer, telephony and calling-minute costs&rdquo; and your CRM or calendar tools directly (
            <R href={APTIX.insurance}>insurance page</R>). Their pricing page says appointment setting is priced &ldquo;from
            $149/week&rdquo; and that appointment outcomes are not guaranteed (<R href={APTIX.pricing}>pricing page</R>).
          </p>
          <p>
            To start, Aptix asks for a $100 advance, credited to your first week, paid by US bank transfer. It is refunded if you
            cancel before onboarding begins, and once setup work has started it is &ldquo;non-refundable&rdquo; (
            <R href={APTIX.start}>get started page</R>).
          </p>
          <p>
            Ours is a monthly plan sized to your agency, with no share of your commission (
            <a href="/commercial-insurance-appointment-setting" className={LINK}>what you get</a>). The terms are on{' '}
            <a href="/pricing" className={LINK}>
              the pricing page
            </a>
            .
          </p>
        </>
      ),
    },
    {
      id: 'terms',
      heading: 'Aptix does not guarantee appointments, and its contract length is not published',
      body: (
        <>
          <Idea>With setter hours you pay for the hours, and Aptix says plainly that it does not promise what they produce.</Idea>
          <p>
            Each Aptix package lists &ldquo;Guaranteed appointment volume or show rates&rdquo; under not included, and the page
            says &ldquo;Appointment volume and show rates are not guaranteed.&rdquo; (<R href={APTIX.insurance}>insurance page</R>).
            Its appointment setting page says it never promises a number of meetings (<R href={APTIX.hub}>appointment setting page</R>).
          </p>
          <p>
            No page we read gives a notice to cancel the weekly package or a minimum number of weeks. Ours is a credit off the next
            invoice for every meeting short of the monthly number, paid in cash when you cancel, and a no-show is replaced. $25,000
            in premium or 20 lives is a floor for what counts.
          </p>
        </>
      ),
    },
    {
      id: 'published-terms',
      heading: 'Aptix and Maxionlabs, published terms side by side',
      body: (
        <ComparisonTable
          caption="Aptix column from its public pages, read 2026-12-05, links in the sections above. Our column is what our pricing page publishes."
          columns={['Aptix Technology, read 2026-12-05', 'Maxionlabs']}
          rows={[
            {
              label: 'What you buy',
              cells: ['Setter hours, 20 to 56 a week', 'Qualified sales meetings held live with your producers, 15 a month, 12 in month one'],
            },
            {
              label: 'Who finds the prospects',
              cells: ['You do. Aptix says it does not source prospects or sell lead lists', 'We do, owners of commercial accounts off a public record'],
            },
            {
              label: 'Lines on the insurance page',
              cells: ['Life, health, final expense, benefits and supplemental. Commercial not stated', 'Commercial P&C and employee benefits only'],
            },
            {
              label: 'How prospects are reached',
              cells: ['Calls, texts and emails to people who gave consent', 'Email from domains we own, then a call to every yes'],
            },
            {
              label: 'Price',
              cells: ['$149/week to $299/week, or $9/hour weekdays and $18/hour weekends', <>A plan sized to your agency, on the <a href="/pricing" className={LINK}>pricing page</a></>],
            },
            {
              label: 'To start',
              cells: ['A $100 advance by US bank transfer, credited to week one', 'Paid upfront, work starts on payment'],
            },
            {
              label: 'Extra costs',
              cells: ['Dialer, telephony, calling minutes and CRM or calendar tools, paid by you', 'No share of your commission or premium'],
            },
            {
              label: 'Guarantee',
              cells: ['None. Volume and show rates not guaranteed', 'A credit per meeting short, paid in cash when you cancel'],
            },
            {
              label: 'No-shows',
              cells: ['Reminders 15 or 30 minutes before, as agreed', 'A no-show does not count and is replaced'],
            },
            {
              label: 'Term and notice',
              cells: ['Weekly in advance. Notice to cancel not published', 'Month to month'],
            },
            {
              label: 'Refund',
              cells: ['The $100 advance, only before onboarding begins', 'No refund on a payment, credits owed paid in cash'],
            },
            {
              label: 'Exclusivity',
              cells: ['Not published', 'Your counties locked to you, never resold'],
            },
            {
              label: 'Where the team works',
              cells: ['Not published. No street address on the pages we read', <>Who runs it is on our <a href="/about" className={LINK}>about page</a></>],
            },
          ]}
        />
      ),
    },
    {
      id: 'ask-aptix',
      heading: 'Six questions to ask Aptix in writing before you pay the advance',
      body: (
        <>
          <p>
            These come from the gaps in what Aptix published. Get the answers by email.
          </p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Do you run programs for commercial P&amp;C or benefits agencies, and can I talk to one that does?</li>
            <li>I have no list of business owners. Can you work without leads I supply, or do I buy the list myself?</li>
            <li>Which dialer do you use, who signs up for it, and what does it cost a week on top of the package?</li>
            <li>What is the notice to cancel the weekly package, and is there a minimum number of weeks?</li>
            <li>What happens when a prospect is a no-show, and is anything credited for a week that produces no appointments?</li>
            <li>Where does the setter on my account work, in what time zone, and do they call under my agency name?</li>
          </ol>
          <p>
            Ask us the same list. The{' '}
            <a href="/outsourced-sdr-insurance-agency" className={LINK}>
              outsourced SDR page
            </a>{' '}
            and the{' '}
            <a href="/virtual-assistant-cold-calling-insurance-agency" className={LINK}>
              page on VA cold calling
            </a>{' '}
            look at the other ways agencies hire callers.
          </p>
        </>
      ),
    },
    {
      id: 'choose',
      heading: 'Choose Aptix for setter hours on leads you have, Maxionlabs for commercial owners you do not have',
      body: (
        <>
          <ComparisonTable
            caption="Which one fits. Not a ranking."
            columns={['Choose Aptix if', 'Choose Maxionlabs if']}
            rows={[
              { label: 'Your list', cells: ['You already have inbound, referral or aged leads nobody calls back', 'You have no list of commercial owners and want one worked for you'] },
              { label: 'Your lines', cells: ['You write life, health, final expense or supplemental', 'You write commercial P&C or group benefits'] },
              { label: 'Price', cells: ['A weekly fee for hours suits you, with no promised number', 'You want a monthly number of meetings and a credit when we miss'] },
              { label: 'Your time', cells: ['You can set up the dialer, scripts and calendars yourself', 'You want your producers to show up to meetings and nothing else'] },
            ]}
          />
          <p>
            If the right column is you, book 20 minutes{' '}
            <a href="/#book-call" className={LINK}>
              with me
            </a>{' '}
            and I&apos;ll show you how many owners in your counties show a trigger today.
          </p>
          <p className="text-xs">Aptix facts are from the pages linked above, read 2026-12-05. Corrections to maksym@maxionlabs.com.</p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does Aptix Technology do?',
      a: 'Aptix says it is a software engineering studio, and it also sells appointment setting on the leads you supply (aptixtechnology.com, read 2026-12-05).',
    },
    {
      q: 'How much does Aptix appointment setting cost?',
      a: 'Their site lists weekly packages from $149/week for 20 hours to $299/week for 56 hours, plus dialer and calling costs you pay directly (read 2026-12-05).',
    },
    {
      q: 'Does Aptix guarantee appointments?',
      a: 'No. Its insurance page says appointment volume and show rates are not guaranteed, and a notice to cancel is not published (read 2026-12-05).',
    },
    {
      q: 'Does Aptix work with commercial insurance agencies?',
      a: 'Its insurance page lists life, health and final expense agents first, plus independent agents, agency owners and benefits teams, and does not say commercial lines (read 2026-12-05).',
    },
    {
      q: 'How is Maxionlabs different from Aptix?',
      a: 'We work only with commercial P&C and benefits agencies, find the owners ourselves off a public record, and sell qualified sales meetings held live on a plan sized to your agency, with a credit per meeting short.',
    },
  ],
  sources: [
    { label: 'Aptix Technology, insurance appointment setting: who it is for, packages, hourly rates, exclusions (read 2026-12-05)', url: APTIX.insurance, nofollow: true },
    { label: 'Aptix Technology, appointment setting: works the leads you provide, does not source prospects, no promised number (read 2026-12-05)', url: APTIX.hub, nofollow: true },
    { label: 'Aptix Technology, get started: $100 advance and refund terms (read 2026-12-05)', url: APTIX.start, nofollow: true },
    { label: 'Aptix Technology, pricing: appointment setting from $149/week, outcomes not guaranteed (read 2026-12-05)', url: APTIX.pricing, nofollow: true },
    { label: 'Aptix Technology, about: a software engineering studio (read 2026-12-05)', url: APTIX.about, nofollow: true },
    { label: 'Aptix Technology, terms: who runs the site, separate written agreements (read 2026-12-05)', url: APTIX.terms, nofollow: true },
    { label: 'Maxionlabs, pricing page: the plans, the credit per miss and the terms', url: 'https://www.maxionlabs.com/pricing' },
  ],
}
