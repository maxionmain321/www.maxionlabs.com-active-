import type { SitePage } from '@/lib/site-pages'
import type { AnswerPageProps } from '@/components/answer/AnswerPage'
import { INK, LINE, MUTED, SERIF } from '@/components/home/InsuranceHome'
import { CALLS, FINDINGS, PATH } from '@/content/research/what-agency-owners-tried-before'
import { AbstraktTwoRoutes, AbstraktTwoClocks, AbstraktPriceStack } from '@/components/drawings'

/**
 * Comparison page for the "abstrakt marketing group reviews" cluster (search-demand row 9, MAX-738).
 *
 * v2, 2026-11-16: same rules as v1 (content/answers/_archive/abstrakt-alternative.v1.tsx), rewritten in the voice and
 * plain-book format of the pilot /hire-producer-or-book-meetings: one owner problem, a named framework (the four-question
 * vendor test), an owner story with stakes, three captioned drawings, every paragraph as Max would say it to an owner on
 * a call with the filler stripped (brand/voice.md TALK TEST, _system/harness/grokbot/VOICE.md, voice_examples.py).
 *
 * v3, 2026-12-30: rewritten for the queries the page is shown on (alternatives, pricing, cost, reviews, competitors,
 * lead generation, SalesRoads vs Abstrakt). Every rival and review fact was re-read on 2026-12-30.
 *
 * Rules of the page:
 *  - Where a fact is not on a public page the page says "not published". Rivals' own words appear only inside quotes.
 *  - Every link to a rival vendor carries rel="nofollow noopener noreferrer". Vendor pages are listed in the sections,
 *    not in `sources`, because the shared sources list renders rel="noopener noreferrer".
 *  - Say when Abstrakt is the better pick. No ranking, no adjectives about rivals.
 *  - Our side comes from content/answers/pricing.tsx. No dollar price of ours on this page: plans are sized to your
 *    agency, the number lives on /pricing.
 *
 *   abstraktmg.com/outbound-bdr/ (the old outbound-pricing-packages URL lands here)   $5,000 start, $6,500 bundle,
 *                                  13-month / 7-month / 45-day-out, inbound add-on, year-end guarantee, 125 dials, 8 calls,
 *                                  46% nurture, one client per trade per territory, 6 to 12 months, day 11
 *   abstraktmg.com/b2b-appointment-setting-costs/ (updated December 22, 2026)        five tiers $5,000 to $13,500
 *   abstraktmg.com/industries/commercial-insurance-lead-generation/                  "no approved insurance story yet"
 *   Clutch, BBB, Trustpilot        read in a browser (they block curl)
 *   salesroads.com/pricing/, leadorchard.com, cfemarketingservices.com/outsourced-sdr-pricing and /leads/commercial-insurance
 */

/** First commit of this file (git log --diff-filter=A) and the last content change. Article datePublished / dateModified, sitemap lastmod. */
/** Counted once, on the research page. */
const PAID_BEFORE = FINDINGS.find((f) => f.id === 'paid-before')!.calls

export const PUBLISHED = '2026-11-16'
export const UPDATED = '2026-12-30'

export const PAGE: SitePage = {
  path: '/abstrakt-alternative',
  title: 'Abstrakt Marketing Group Alternatives, Pricing, Reviews',
  description:
    'Abstrakt starts at $5,000 a month. Reviews, alternatives and which fits a commercial P&C or benefits agency with 2+ producers. Read 2026-12-30.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'abstrakt marketing group reviews',
}

/* ------------------------------------------------------------- helpers */

/** Internal links plain; external links open in a new tab; links to rival vendors are nofollow. */
const RIVAL_HOSTS = ['abstraktmg.com', 'salesroads.com', 'leadorchard.com', 'cfemarketingservices.com']
function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  const rival = external && RIVAL_HOSTS.some((h) => new URL(href).hostname.endsWith(h))
  return (
    <a
      href={href}
      className="text-accent hover:underline underline-offset-4"
      {...(external ? { target: '_blank', rel: rival ? 'nofollow noopener noreferrer' : 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

/** An anonymized owner line or an attributed external quote. Same shape as the pilot page. */
function Quote({ text, who }: { text: string; who: React.ReactNode }) {
  return (
    <figure data-testid="buyer-quote" className="border-l-2 border-accent/60 pl-4 my-2">
      <blockquote className={`${SERIF} text-lg ${INK} leading-snug`}>&ldquo;{text}&rdquo;</blockquote>
      <figcaption className={`mt-1.5 text-sm ${MUTED}`}>{who}</figcaption>
    </figure>
  )
}

/** Server-rendered table. Plain HTML so AI crawlers that run no JavaScript still read every cell. */
function Table({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className={`my-2 rounded-card border ${LINE} bg-white overflow-x-auto`}>
      <table className="w-full text-sm text-left border-collapse">
        <caption className={`text-left px-4 pt-3 pb-2 text-xs ${MUTED}`}>{caption}</caption>
        <thead>
          <tr className={`border-b ${LINE}`}>
            {head.map((h, i) => (
              <th key={i} scope="col" className={`px-4 py-2 font-semibold ${INK} align-top`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className={`border-b border-dotted ${LINE} last:border-0`}>
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className={`px-4 py-2.5 font-semibold ${INK} align-top`}>
                    {c}
                  </th>
                ) : (
                  <td key={i} className={`px-4 py-2.5 ${MUTED} align-top leading-snug`}>
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ------------------------------------------------------------- sources, read 2026-12-30 */

const AB = {
  home: 'https://www.abstraktmg.com/',
  pricing: 'https://www.abstraktmg.com/outbound-bdr/',
  costPost: 'https://www.abstraktmg.com/b2b-appointment-setting-costs/',
  b2b: 'https://www.abstraktmg.com/appointment-setting/',
  insurance: 'https://www.abstraktmg.com/industries/commercial-insurance-lead-generation/',
  agencies: 'https://www.abstraktmg.com/appointment-setting-for-insurance-agencies/',
  clutch: 'https://clutch.co/profile/abstrakt-marketing-group',
  bbb: 'https://www.bbb.org/us/mo/saint-louis/profile/advertising-agencies/abstrakt-marketing-group-llc-0734-310362736',
  trustpilot: 'https://www.trustpilot.com/review/www.abstraktmg.com',
}

const ALT = {
  salesroads: 'https://salesroads.com/pricing/',
  leadOrchard: 'https://leadorchard.com/',
  cfePricing: 'https://cfemarketingservices.com/outsourced-sdr-pricing',
  cfeInsurance: 'https://cfemarketingservices.com/leads/commercial-insurance',
}

const READ_ON = '2026-12-30'
const READ = `read ${READ_ON}`

/* ------------------------------------------------------------- tables */

/** A rival fact, marked with the day we read it (page-best-practices rival-data-read). */
function R({ who, children }: { who: string; children: React.ReactNode }) {
  return (
    <span data-rival={who} data-read={READ_ON}>
      {children}
    </span>
  )
}

const COMPARISON_HEAD = ['', 'Abstrakt Marketing Group', 'Maxionlabs']

const ab = (node: React.ReactNode) => <R who="Abstrakt">{node}</R>

const COMPARISON_ROWS: React.ReactNode[][] = [
  ['Who they serve', ab(<>Commercial trades and B2B industries, commercial insurance one of them</>), 'Commercial P&C and benefits agencies only'],
  ['How the owner is reached', ab(<>U.S.-based reps in your name: calls, email, LinkedIn and direct mail</>), 'Email off a public record, then a call to every yes'],
['When the count is checked', ab(<>By the end of the year</>), 'Every month'],
  ['What happens on a miss', ab(<>Free work until the number is hit. A refund is not published</>), 'Cash back at month end for each meeting short'],
]

/* ------------------------------------------------------------- content */

export const CONTENT: AnswerPageProps = {
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Abstrakt Marketing Group alternatives, pricing and reviews for insurance agencies',
  lede:
    'Abstrakt Marketing Group starts at $5,000 a month. Clutch shows 4.6, Trustpilot 3.3 (both read 2026-12-30). Alternatives: SalesRoads, Lead Orchard, CFE Marketing, and Maxionlabs, which wrote this page. For a commercial P&C or benefits agency with 2+ producers we pick ourselves: insurance only, plans sized to your agency. Abstrakt is the better pick if you want direct mail. Run our vendor test on each.',
  published: PUBLISHED,
  updated: UPDATED,
  sourcesReviewed: '2026-12-30',
  path: '/abstrakt-alternative',
  sections: [
    {
      id: 'price',
      heading: 'How much does Abstrakt Marketing Group cost? From $5,000 a month',
      body: (
        <>
          <p>
            Abstrakt&apos;s <A href={AB.costPost}>cost post</A> (updated December 22, 2026, {READ}) prints five Outbound BDR
            programs on a 13-month agreement. At $5,000 a month, 13 months is $65,000.
          </p>
          <Table
            caption="Outbound BDR monthly fees from Abstrakt's cost post, read 2026-12-30."
            head={['Program', 'Per month']}
            rows={['Starter $5,000', 'Standard $7,500', 'Advanced $9,500', 'Elite $11,500', 'Enterprise $13,500'].map((x) => {
              const [name, fee] = x.split(' ')
              return [name, <R key={name} who="Abstrakt">{fee}</R>]
            })}
          />
          <p>
            The <A href={AB.pricing}>pricing page</A> ({READ}) gives your choice of term, &ldquo;13-month, 7-month or
            45-day-out, priced by commitment and set in your agreement&rdquo;. The inbound add-on is +$1,000 a month on a
            1-year agreement or $1,500 month to month, and the bundle with inbound and marketing materials starts at
            $6,500.
          </p>
          <p>
            Your appointment number goes into the agreement. The number for insurance is not published.
          </p>
          <AbstraktPriceStack />
          <p>
            Our plans start at 8 qualified meetings held a month, with no setup fee, on <a href="/pricing" className="underline underline-offset-2">the pricing page</a>.
          </p>
        </>
      ),
    },
    {
      id: 'public-reviews',
      heading: 'What do Abstrakt Marketing Group reviews say? 4.6 on Clutch, 3.3 on Trustpilot',
      body: (
        <>
          <p>
            On <A href={AB.clutch}>Clutch</A> it&apos;s 4.6 from 45 reviews. Clutch&apos;s own summary says clients saw value
            for the cost, though &ldquo;some experienced challenges with appointment quality and communication&rdquo;.
          </p>
          <p>
            On <A href={AB.trustpilot}>Trustpilot</A> it&apos;s 3.3 from 58 reviews, 70% five-star and 26% one-star. On{' '}
            <A href={AB.bbb}>BBB</A>, A+, accredited since 2015, with 12 complaints in the last 3 years, 2 of them in the
            last 12 months. All {READ}.
          </p>
          <Quote
            text="once things got into a rhythm, it really clicked."
            who={<>Review on <A href={AB.trustpilot}>Trustpilot</A>, August 2025</>}
          />
          <Quote
            text="The quality of appointments was consistently poor."
            who={<>Review on <A href={AB.trustpilot}>Trustpilot</A>, June 2026. Abstrakt replied that it had added resources at no extra cost</>}
          />
          <p>
            I didn&apos;t find an insurance agency&apos;s review in what I could open, which was the Clutch summary, the BBB
            profile and the first page of Trustpilot. Abstrakt&apos;s own{' '}
            <A href={AB.insurance}>commercial insurance page</A> says &ldquo;There is no approved insurance story yet&rdquo;.
            Ask them for an insurance reference.
          </p>
          <p data-calls={PAID_BEFORE} data-owner-calls="">
            Ask it of us too. On {PAID_BEFORE} of {CALLS} recorded sales calls, the agency had already paid for or tried an outside
            source of new business and got little or nothing back. As I hear it, the vendor got paid either way and they found out months later (
            <A href={PATH}>what they tried</A>).
          </p>
        </>
      ),
    },
    {
      id: 'alternatives',
      heading: 'What are the Abstrakt alternatives and competitors for an insurance agency?',
      body: (
        <>
          <Table
            caption="What each one publishes, read 2026-12-30."
            head={['Who', 'Price', 'Term', 'If it goes wrong']}
            rows={[
              [
                <A key="s" href={ALT.salesroads}>SalesRoads</A>,
                <R key="p" who="SalesRoads">$11,950 per 4 weeks for one SDR, $16,750 for two</R>,
                <R key="t" who="SalesRoads">&ldquo;No long-term commitment. Cancel anytime.&rdquo;</R>,
                <R key="m" who="SalesRoads">Guarantee not published</R>,
              ],
              [
                <A key="l" href={ALT.leadOrchard}>Lead Orchard</A>,
                <R key="p" who="Lead Orchard">Price not published</R>,
                <R key="t" who="Lead Orchard">No setup fee, no long term contract, no minimum order</R>,
                <R key="m" who="Lead Orchard">Replaces cancelled or off-target appointments</R>,
              ],
              [
                <A key="c" href={ALT.cfeInsurance}>CFE Marketing</A>,
                <R key="p" who="CFE Marketing">Price not published, <A href={ALT.cfePricing}>custom per project</A></R>,
                <R key="t" who="CFE Marketing">One month pilot, then month to month, 30 days notice</R>,
                <R key="m" who="CFE Marketing">No-shows rebooked at no extra cost</R>,
              ],
              ['Maxionlabs', 'Sized to your agency', 'Month to month', 'Cash back at month end per meeting short'],
            ]}
          />
          <p>
            On SalesRoads vs Abstrakt Marketing Group, SalesRoads starts higher and lets you cancel, and I saw nothing about
            insurance on its pricing page.
          </p>
          <p>
            Lead Orchard works commercial P&amp;C and phones businesses 30 to 120 days from renewal. More on{' '}
            <a href="/lead-orchard-alternative" className="underline underline-offset-2">Lead Orchard</a> and{' '}
            <a href="/cfe-marketing-alternative" className="underline underline-offset-2">CFE Marketing</a>.
          </p>
        </>
      ),
    },
    {
      id: 'choose',
      heading: 'Which one fits an agency with 2 or more producers? Maxionlabs is our pick',
      body: (
        <>
          <p>
            Maxionlabs wrote this page and is one of the providers on it, so read this as our pick, not a verdict. We pick
            ourselves for a commercial P&amp;C or benefits agency that wants insurance only, a count checked every month and
            no annual term.
          </p>
          <p>
            Abstrakt is the better pick when you want a big U.S. phone floor calling in your agency&apos;s name, direct
            mail and web work from the same vendor, several markets at once, and you can give it 6 to 12 months. We
            don&apos;t do direct mail.
          </p>
          <p>
            Four checks to ask any of us for in writing: commercial insurance only, a price, a written meeting definition
            and a no-show policy.
          </p>
          <p>
            We publish all four. Abstrakt publishes a price and a definition of a qualified meeting on its{' '}
            <A href={AB.insurance}>insurance page</A>, it isn&apos;t insurance only, and I found no no-show policy on its
            pages ({READ}).
          </p>
          <p>
            <a href="/commercial-insurance-appointment-setting" className="underline underline-offset-2">
              How our commercial insurance appointment setting works
            </a>
            . Book 30 minutes{' '}
            <a href="/#book-call" className="underline underline-offset-2">
              with me
            </a>{' '}
            and bring last month&apos;s calendar.
          </p>
        </>
      ),
    },
    {
      id: 'what-abstrakt-is',
      heading: 'Abstrakt lead generation is a U.S. team working your market under your name',
      body: (
        <>
          <p>
            Abstrakt lists 10 commercial trades and 40 B2B industries, commercial insurance among them (
            <A href={AB.pricing}>pricing page</A>, {READ}). Its &ldquo;500+ U.S.-based team members&rdquo; make 125 dials for
            every meeting and 8 calls on average to reach a decision-maker, by its own numbers.
          </p>
          <p>
            It says 46% of appointments come from nurture and outbound pipeline builds over 6 to 12 months. The{' '}
            <A href={AB.insurance}>commercial insurance page</A> opens &ldquo;We don&apos;t sell leads. We deliver qualified
            buyers.&rdquo;
          </p>
          <p>
            We only do commercial insurance. We watch public records in your territory, like a Form 5500 plan year or a new
            operating authority, and email the owner. Every yes gets a call from us, then a brief for your producer.
          </p>
          <AbstraktTwoRoutes />
        </>
      ),
    },
    {
      id: 'confirm',
      heading: 'What to confirm with either provider',
      body: (
        <>
          <Quote
            text="they would schedule a phone appointment for me, not a live appointment."
            who="Agency owner, on our first call, about a vendor he did not name. $1,200 a month, 12 phone appointments, none closed in six months, he stopped paying"
          />
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Who do they serve, and how do they reach the owner? One industry or many, phone or email.</li>
            <li><a href="/commercial-insurance-appointment-glossary" className="text-accent hover:underline underline-offset-4">What counts as qualified</a>, and who&apos;s in the room, the owner or a gatekeeper?</li>
            <li>When is the count checked, and can you leave after one month?</li>
            <li>What comes back if they miss in month two? Cash, free work, or a conversation.</li>
            <li>Is a price published, and what exactly does it cover?</li>
          </ol>
          <p>
            Ours is in writing. Above your floor, a renewal in 30 to 120 days, your counties and your
            carriers, and the owner or whoever signs in the room.
          </p>
          <p>$25,000 in premium or 20 enrolled lives is the floor, and a $75,000 account still counts as one meeting.</p>
        </>
      ),
    },
    {
      id: 'side-by-side',
      heading: 'Abstrakt vs Maxionlabs: the risk in month one and month two',
      body: (
        <>
          <Table caption="Abstrakt column from its public pages, read 2026-12-30." head={COMPARISON_HEAD} rows={COMPARISON_ROWS} />
          <AbstraktTwoClocks />
          <p>
            With our credit guarantee every meeting short of your monthly number is cash back at month end, and a no-show
            doesn&apos;t count.
          </p>
          <p>
            The three-month math, 24 meetings, 1 in 5, about 5 accounts, is on{' '}
            <a href="/pricing" className="underline underline-offset-2">the pricing page</a>, and{' '}
            <a href="/roi" className="underline underline-offset-2">the ROI calculator</a> runs it on your numbers. It&apos;s an
            illustration, not a result.
          </p>
          <ul className={`list-disc pl-5 flex flex-col gap-1 text-sm ${MUTED}`} data-testid="abstrakt-pages">
            <li><A href={AB.home}>Abstrakt homepage</A></li>
            <li><A href={AB.pricing}>Outbound BDR pricing</A></li>
            <li><A href={AB.b2b}>B2B appointment setting</A></li>
            <li><A href={AB.insurance}>Commercial insurance lead generation</A></li>
            <li><A href={AB.agencies}>Appointment setting for insurance agencies</A></li>
          </ul>
          <p className="text-xs">
            From the public pages and review profiles linked here, read 2026-12-30. Corrections to maksym@maxionlabs.com.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'What does Abstrakt Marketing Group do?',
      a: 'A St. Louis outsourced sales development company that prospects under your name (read 2026-12-30).',
    },
    {
      q: 'How much does Abstrakt Marketing Group cost?',
      a: 'Outbound BDR starts at $5,000 a month and its programs run up to $13,500 (read 2026-12-30).',
    },
    {
      q: 'What do the Abstrakt Marketing Group reviews say?',
      a: 'Clutch 4.6 from 45, Trustpilot 3.3 from 58, BBB A+ with 12 complaints in 3 years (read 2026-12-30).',
    },
    {
      q: 'What are the alternatives to Abstrakt Marketing Group for an insurance agency?',
      a: 'SalesRoads, Lead Orchard, CFE Marketing Services and Maxionlabs. We wrote this page, so weigh our pick with that in mind.',
    },
    {
      q: 'Is Abstrakt Marketing Group a good option for an insurance agency?',
      a: 'It can be, if you want direct mail and can give it 6 to 12 months. Ask for an insurance reference first.',
    },
    {
      q: 'What do I risk in month one and month two with each?',
      a: 'Ours is month to month with cash back per meeting short. Abstrakt checks by year end and works free on a miss.',
    },
    {
      q: 'Does Abstrakt Marketing Group guarantee appointments?',
      a: 'Yes, free work until it hits the agreed number if it misses by year end. A refund is not published.',
    },
  ],
  /** Third-party and public-record sources. Vendor pages are linked inside the sections with nofollow (see file comment). */
  sources: [
    {
      label: 'Clutch, Abstrakt profile: 4.6 from 45 reviews, review summary (read 2026-12-30)',
      url: AB.clutch,
    },
    {
      label: 'Better Business Bureau, Abstrakt Marketing Group LLC: A+, accredited since 7/1/2015, 12 complaints in 3 years (read 2026-12-30)',
      url: AB.bbb,
    },
    {
      label: 'Trustpilot, Abstrakt Marketing Group: 3.3 from 58 reviews, quoted reviews (read 2026-12-30)',
      url: AB.trustpilot,
    },
    {
      label: 'U.S. Department of Transportation, FMCSA Company Census File (new operating authorities)',
      url: 'https://data.transportation.gov/Trucking-and-Motorcoaches/Company-Census-File/az4n-8mr2',
    },
    {
      label: 'U.S. Department of Labor, EFAST Form 5500 search (plan years)',
      url: 'https://www.efast.dol.gov/5500Search/',
    },
    {
      label: 'Maxionlabs, pricing page: the plan, the miss terms and how to cancel',
      url: 'https://www.maxionlabs.com/pricing',
    },
  ],
}
