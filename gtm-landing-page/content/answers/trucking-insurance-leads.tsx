import type { SitePage } from '@/lib/site-pages'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { BarChart } from '@/components/answer/DataTable'
import { CALLS, PATH as CALLS_PATH } from '@/content/research/what-agency-owners-tried-before'
import { TRUCKING_FINDINGS } from '@/content/research/trucking-calls'
import { monthLabel, truckingTotals } from '@/lib/trucking-data'

/**
 * "trucking insurance leads" (MAX-738, the first daily keyword page, 2026-12-31).
 *
 * Demand: Google autocomplete returned "trucking insurance leads", "commercial trucking insurance leads" and "best trucking
 * insurance leads" (2026-12-31). No paid volume number (Max 2026-12-30 chose the free way), so it is in PAGES_WITHOUT_EVIDENCE.
 *
 * What the top results leave out (read 2026-12-31): they sell a list or a quote request. None says what the date on a DOT
 * list is, how many carriers change insurer in a month, or what an agency found after paying.
 *
 * Numbers:
 *  - Carrier counts, fleet sizes, filings and insurer changes: added up from content/data/trucking/*.json (pulled 2026-12-13).
 *  - FILINGS: counted live on 2026-12-31 in dataset c5y8-a4uz, ins_type_code='1', ins_form_code BMC-91 or BMC-91X,
 *    ins_class_code='P' (primary, no excess layers); older = effective_date before 2025-12-31.
 *  - OFFERS: price and close rate as InsureLeads prints them in its aged-leads guide, opened 2026-12-31. It gives no source for
 *    the close rates. Cost per account is price over close rate, worked out here.
 *  - Calls: counts from content/research/trucking-calls.ts. Every story was read again in the recording on 2026-12-31.
 *  - Our own terms: /pricing, read 2026-12-31. No price of ours on this page.
 */

export const PUBLISHED = '2026-12-31'
export const UPDATED = '2026-12-31'

const T = truckingTotals()
const f = (v: number) => v.toLocaleString('en-US')
const upTo5 = T.fleet['1'] + T.fleet['2-5']
const twoTo20 = T.fleet['2-5'] + T.fleet['6-20']

/** Primary liability filings on file, active or pending, counted live. */
export const FILINGS = { total: 181_621, olderThanAYear: 63_208 }

type Range = [number, number]
export const OFFERS: { label: string; what: string; price: Range; close: Range }[] = [
  { label: 'Aged lead', what: 'Someone who asked for a quote weeks or months ago', price: [2, 12], close: [2, 5] },
  { label: 'Shared lead', what: 'A fresh request that other agents also bought', price: [15, 35], close: [3, 7] },
  { label: 'Exclusive lead', what: 'A fresh request that seller sold only to you', price: [110, 110], close: [5, 12] },
  { label: 'Live transfer', what: 'A trucker on the phone now', price: [225, 225], close: [10, 20] },
]
const money = ([a, b]: Range) => (a === b ? `$${f(a)}` : `$${f(a)} to $${f(b)}`)
const perAccount = ({ price, close }: { price: Range; close: Range }): Range => [
  Math.round((100 * price[0]) / close[1]),
  Math.round((100 * price[1]) / close[0]),
]

const SRC = {
  insureleads: 'https://www.getinsureleads.com/blog/aged-trucking-insurance-leads-guide',
  truckleads: 'https://truckleads.io/pricing',
  carrieriq: 'https://carrieriq.io/blog/lead-generation-trucking-insurance',
  census: 'https://data.transportation.gov/d/az4n-8mr2',
  authority: 'https://data.transportation.gov/d/6eyk-hxee',
  filings: 'https://data.transportation.gov/d/c5y8-a4uz',
  history: 'https://data.transportation.gov/d/3uet-3z4i',
  rule: 'https://www.ecfr.gov/current/title-49/section-387.313T',
}
const RIVALS = [SRC.insureleads, SRC.truckleads, SRC.carrieriq]

const LINK = 'underline underline-offset-2'
function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (!href.startsWith('http')) return <a href={href} className={LINK}>{children}</a>
  return (
    <a href={href} target="_blank" rel={RIVALS.includes(href) ? 'nofollow noopener noreferrer' : 'noopener noreferrer'} className={LINK}>
      {children}
    </a>
  )
}

export const PAGE: SitePage = {
  path: '/trucking-insurance-leads',
  title: 'Trucking insurance leads: costs and what you get | Maxionlabs',
  description: `What trucking insurance leads cost, which of ${f(T.active)} carriers to call, what the date on a DOT list means, and what agencies found after paying.`,
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'trucking insurance leads',
}

export const CONTENT: AnswerPageProps = {
  path: PAGE.path,
  eyebrow: 'For owners of commercial agencies with 2 or more producers who write trucking. Not for solo agents or personal lines shops.',
  h1: 'Trucking insurance leads: what you pay for, and the work that\'s left',
  lede: `Trucking insurance leads run from about $2 a record for an old quote request to $225 a call for a live transfer, at one seller\'s published prices. Buy by who in your agency will chase them, because the names are free. FMCSA\'s open data lists ${f(T.active)} active for-hire carriers, and you\'re paying for one who\'ll talk to you.`,
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'cost',
      heading: 'How much do commercial truck insurance leads cost?',
      body: (
        <>
          <p>
            Lead prices and close rates below are what one seller, <A href={SRC.insureleads}>InsureLeads</A>, publishes. It gives no source
            for the close rates. The last column is our math, price divided by close rate.
          </p>
          <ComparisonTable
            caption="Trucking leads at one seller's published prices and close rates, read December 31, 2026. Your producer's time is not in the last column."
            columns={['What you get', 'Price each', 'Seller\'s close rate', 'Lead cost per account won']}
            rows={OFFERS.map((o) => ({
              label: o.label,
              cells: [o.what, money(o.price), `${o.close[0]}% to ${o.close[1]}%`, money(perAccount(o))],
            }))}
          />
          <p>
            An aged lead looks cheapest, and at 2% to 5% somebody works 20 to 50 of them for one account, with several calls each. That&apos;s
            your producer&apos;s week.
          </p>
          <p>
            DOT data is the other thing you can buy. <A href={SRC.truckleads}>Truckleads.io</A> lists $85 a month for one state and $300 for
            all 50 plus DC. You get carriers, alerts and a CRM. Nobody on that list asked you for a quote.
          </p>
        </>
      ),
    },
    {
      id: 'who-to-call',
      heading: 'Which trucking companies are worth a call?',
      body: (
        <>
          <p>
            Most trucking companies are tiny. Of {f(T.active)} active for-hire carriers with operating authority, {f(T.fleet['1'])} run one truck
            and {f(upTo5)} run 5 or fewer.
          </p>
          <BarChart
            title={`Active for-hire carriers by number of trucks, FMCSA open data pulled ${T.pulled}`}
            bars={[
              { label: '1 truck', value: T.fleet['1'] },
              { label: '2 to 5', value: T.fleet['2-5'] },
              { label: '6 to 20', value: T.fleet['6-20'] },
              { label: '21 to 100', value: T.fleet['21-100'] },
              { label: '101 or more', value: T.fleet['101+'] },
            ]}
          />
          <p className="text-sm opacity-80">
            Active for-hire carriers by power units on their census record. Source: FMCSA open data, pulled {T.pulled}. A few thousand
            didn&apos;t report a number.
          </p>
          <p>
            So pick a truck count before you buy anything. InsureLeads puts an owner-operator policy at $9,000 to $16,000 a truck per year. On those
            numbers a $25,000 account is about 2 or 3 trucks. One owner who writes truckers sees more, probably $30,000 for one truck and close to
            $80,000 to $100,000 for four, so check it with your own carriers.
          </p>
          <p>
            {f(twoTo20)} carriers run 2 to 20 trucks. Names and phone numbers are in the free{' '}
            <A href={SRC.census}>FMCSA company census</A>, and our <A href="/data/trucking">trucking data by state</A> shows how many are in
            yours and who insures them.
          </p>
        </>
      ),
    },
    {
      id: 'renewal-date',
      heading: 'Is the renewal date on a DOT list real?',
      body: (
        <>
          <p>
            The date in the FMCSA file is a hint. It&apos;s the day that insurer&apos;s filing took effect, and under{' '}
            <A href={SRC.rule}>the federal rule</A> a filing stays in effect until it&apos;s cancelled or replaced, with narrow exceptions. The
            policy behind it typically runs 12 months, says <A href={SRC.carrieriq}>Carrier IQ</A>.
          </p>
          <p>
            We counted the live file on December 31, 2026. Out of {f(FILINGS.total)} primary liability filings, {f(FILINGS.olderThanAYear)} took
            effect more than a year ago. So on about 1 in 3, that date can&apos;t be the start of this year&apos;s policy. The month might
            still be right. Only the trucker can tell you.
          </p>
          <p>
            And in any one month most of the list isn&apos;t moving. In {monthLabel(T.month)}, {f(T.replacedOtherInsurer)} filings were replaced
            by a different insurer&apos;s, next to {f(T.filings)} active ones we could match to a state in our
            {T.pulled} pull. That&apos;s about 3 in 100. A filing names the insurer, not the
            agent, so some of those truckers kept the agent they had.
          </p>
        </>
      ),
    },
    {
      id: 'our-calls',
      heading: 'What did agencies tell us about buying trucking leads?',
      body: (
        <>
          <div data-calls={TRUCKING_FINDINGS.want.calls} data-owner-calls="" className="flex flex-col gap-4">
            <p>
              On {TRUCKING_FINDINGS.want.calls} of {TRUCKING_FINDINGS.want.of} recorded sales calls, the person named trucking as business they
              write or want. Three of those agencies are below.
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-2">
              <li>
                One owner who focuses on truckers did a three-month trial of a lead portal. The portal told him the truckers were expecting his
                call. When he called, most acted like they hadn&apos;t talked to anybody. He thinks all he got was expiration dates.
              </li>
              <li>He also bought commercial leads at about $50 each. After six or so tries by text, email and phone, he counts one as dead.</li>
              <li>
                But leads have worked for him too. An earlier source got him a few truckers he did sell.
              </li>
              <li>
                An executive at an agency with six commercial agents told us trucking is the one they&apos;d like to write. They already have the
                DOT data.
                &ldquo;Getting in front of them is hard just because they&apos;re truckers.&rdquo;
              </li>
              <li>
                Another agency likes trucking and still told us to leave it for later. Truckers get a lot of solicitations, and the agency has
                fewer markets for them than for contractors.
              </li>
            </ul>
            <p>
              The trucking owner also disagrees with us on timing. We look for a renewal 30 to 120 days out. He says truckers ask for quotes
              inside 30 days, and he can get one out in about 15 minutes once he has the information. If you&apos;re that fast, a late lead
              can still be worth a call.
            </p>
          </div>
          <p>
            Everyone on these {CALLS} calls had replied to our own outreach, so it&apos;s agencies that want new business, not every agency. The
            calls are described on <A href={CALLS_PATH}>what agency owners tried before</A>.
          </p>
        </>
      ),
    },
    {
      id: 'before-you-buy',
      heading: 'What should you settle before you buy trucking leads?',
      body: (
        <>
          <p>Settle these three things before you buy trucking leads, in this order.</p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>
              Can you place it? Ask your carriers about fleet size, radius, cargo and new ventures first. A trucker you can&apos;t quote is a
              wasted lead at any price.
            </li>
            <li>Who calls, and how many times? Write down one name, and plan on six tries per lead.</li>
            <li>Where did the date come from? Either the trucker said it or it came off the DOT file. Get the seller to tell you which, in writing.</li>
          </ol>
          <p>
            If a producer has open hours, start with the free FMCSA file or one state of paid DOT data. If somebody picks up the phone
            within minutes, try fresh requests. If nobody is free to call, don&apos;t buy leads yet, read{' '}
            <A href="/target-list-nobody-to-call">what to do with a list and nobody to call it</A>. For other lines, I compared{' '}
            <A href="/commercial-insurance-leads">six kinds of commercial insurance leads</A>.
          </p>
        </>
      ),
    },
    {
      id: 'where-maxionlabs-fits',
      heading: 'Where Maxionlabs fits for a trucking agency',
      body: (
        <>
          <p>
            Maxionlabs doesn&apos;t sell leads or lists. We set up live, qualified sales meetings between your producers and business owners. A
            meeting counts when it&apos;s held
            with the owner or whoever signs, in your counties, right for your carriers, above your premium floor, and the owner gives us a
            renewal date 30 to 120 days out. A
            no-show doesn&apos;t count, and you get cash back for every meeting we come in short.
          </p>
          <p>
            If you have a producer with the hours, buy the data first. It costs a lot less than we do. If you don&apos;t, the terms are on the{' '}
            <A href="/pricing">pricing page</A>, or <A href="/#book-call">book a call</A> and tell me what you can place.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'Are trucking insurance leads worth it?',
      a: 'They can be, if somebody calls fast and keeps calling. One owner we talked to sold a few truckers from one lead source and gave up on two others.',
    },
    {
      q: 'Where can I get trucking insurance leads for free?',
      a: 'The FMCSA company census on data.transportation.gov is free. It has carrier names, phone numbers and fleet sizes. It won\'t tell you who wants a quote.',
    },
    {
      q: 'When do trucking companies shop for insurance?',
      a: 'Carrier IQ, which sells trucking data, says roughly 30 to 90 days before the policy expires. An owner who writes truckers told us inside 30 days. Ask each trucker for the real date.',
    },
  ],
  sources: [
    { label: 'InsureLeads, "Aged Trucking Insurance Leads", updated June 8, 2026: price and close rate by lead type, premium per power unit, read December 31, 2026', url: SRC.insureleads, nofollow: true },
    { label: 'Truckleads.io, pricing page: $85 a month for 1 state, $300 for all 50 states and DC, read December 31, 2026', url: SRC.truckleads, nofollow: true },
    { label: 'Carrier IQ, "Lead Generation for Trucking Insurance", March 16, 2026: 12-month policy terms, shopping 30 to 90 days before expiration, read December 31, 2026', url: SRC.carrieriq, nofollow: true },
    { label: 'eCFR, 49 CFR 387.313T: certificates of insurance remain in effect continuously until terminated, read December 31, 2026', url: SRC.rule },
    { label: `FMCSA company census file, dataset az4n-8mr2: active carriers and fleet size, pulled ${T.pulled}`, url: SRC.census },
    { label: `FMCSA carrier operating authority file, dataset 6eyk-hxee: joined to the census to count carriers with authority in force, pulled ${T.pulled}`, url: SRC.authority },
    { label: `FMCSA active insurance filings, dataset c5y8-a4uz: filings on file pulled ${T.pulled}, filing age counted live and read December 31, 2026`, url: SRC.filings },
    { label: `FMCSA insurance filing history, dataset 3uet-3z4i: filings replaced by another insurer in ${monthLabel(T.month)}, pulled ${T.pulled}`, url: SRC.history },
  ],
}
