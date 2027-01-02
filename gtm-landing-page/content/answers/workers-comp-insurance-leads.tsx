import type { SitePage } from '@/lib/site-pages'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { BarChart } from '@/components/answer/DataTable'
import { CALLS, PATH as CALLS_PATH } from '@/content/research/what-agency-owners-tried-before'
import { WORKERS_COMP_FINDINGS } from '@/content/research/workers-comp-calls'

/**
 * "workers comp insurance leads" and "workers comp leads" (MAX-738, daily keyword page, 2027-01-02).
 *
 * Demand: Google autocomplete returned "workers comp leads", "workers comp insurance leads", "workers compensation insurance
 * leads" and "work comp leads" (2027-01-02). No paid volume number (Max 2026-12-30 chose the free way), so it is in
 * PAGES_WITHOUT_EVIDENCE. /workers-comp-appointment-setting answers when to call and what counts as qualified; this page
 * answers where the names come from and which ones pay.
 *
 * What the top results leave out (read 2027-01-02): they sell a quote request or an appointment, or explain what a lead is.
 * None names a state that publishes the policy dates for free, or says how small most comp policies are.
 *
 * Numbers, all read 2027-01-02:
 *  - TEXAS: counted live in data.texas.gov c4xz-httr. record_type='I', cancellation_effective_date is null,
 *    peo_employee_leasing_policy=1, insured_employer_state='TX', policy_expiration_date 2027-02-01 to 2027-05-02 (30 to 120
 *    days out). Premium is the file's "State Standard Premium". median = the middle of the 67,796 rows above 0. File updated
 *    2026-12-07, newest policy_effective_date 2026-09-30.
 *  - OREGON: data.oregon.gov q9zj-c8r2, all rows, and rows with insurer_name SAIF CORPORATION.
 *  - PAID: Phonexa's shared workers comp web form price; Commercial Truck Quotes' own "average closing percentage". 8% is the
 *    rate one principal gave on a call ("on the high side"); The Hartford's published base range for comp is 0% to 11%.
 *  - 6 of 9 results selling injury cases: google.com, "workers comp leads", US, 2027-01-02.
 *  - Calls: counts from content/research/workers-comp-calls.ts, each line read again in the transcript.
 *  - Our own terms: /pricing, read 2027-01-02. No price of ours on this page.
 */

export const PUBLISHED = '2027-01-02'
export const UPDATED = '2027-01-02'

const f = (v: number) => v.toLocaleString('en-US')

/** Texas businesses' comp policies ending February 1 to May 2, 2027, counted live. */
export const TEXAS = {
  total: 67_920,
  noPremium: 124,
  bands: [
    { label: 'Under $1,000', value: 34_047 },
    { label: '$1,000 to $4,999', value: 20_935 },
    { label: '$5,000 to $9,999', value: 5_339 },
    { label: '$10,000 to $24,999', value: 3_977 },
    { label: '$25,000 or more', value: 3_498 },
  ],
  over25k: 3_498,
  atLeast3750: 15_486,
  median: 988,
  premium: 504_842_291,
  premiumOver25k: 345_711_282,
  texasMutual: 22_804,
}
export const OREGON = { total: 131_015, saif: 52_310 }
export const PAID = { price: [12, 30], close: [0.1, 0.15], commission: 0.08 }

const perSale = Math.round(PAID.price[1] / PAID.close[0])
const breakEven = Math.round(perSale / PAID.commission)

const SRC = {
  texas: 'https://data.texas.gov/d/c4xz-httr',
  tdi: 'https://www.tdi.texas.gov/wc/employer/coverage.html',
  florida: 'https://dwcdataportal.fldfs.com/ProofOfCoverage.aspx',
  oregon: 'https://data.oregon.gov/d/q9zj-c8r2',
  california: 'https://www.cslb.ca.gov/OnlineServices/DataPortal/ContractorList',
  monopoly: 'https://www.thehartford.com/workers-compensation/monopolistic-states',
  hartford: 'https://www.thehartford.com/commercial-lines-producer-compensation',
  phonexa: 'https://phonexa.com/blog/insurances-leads-cost/',
  ctq: 'https://www.commercialtruckquotes.com/workers-compensation-insurance-leads/',
}

const LINK = 'underline underline-offset-2'
function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (!href.startsWith('http')) return <a href={href} className={LINK}>{children}</a>
  return (
    <a href={href} target="_blank" rel={href === SRC.ctq ? 'nofollow noopener noreferrer' : 'noopener noreferrer'} className={LINK}>
      {children}
    </a>
  )
}

export const PAGE: SitePage = {
  path: '/workers-comp-insurance-leads',
  title: 'Workers comp insurance leads: cost and free lists | Maxionlabs',
  description:
    'What workers comp insurance leads cost, which states publish policy end dates for free, and how few Texas policies are big enough to pay for the call.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'workers comp insurance leads',
}

export const CONTENT: AnswerPageProps = {
  path: PAGE.path,
  eyebrow: 'For owners of commercial agencies with 2 or more producers who write workers comp. Not for solo agents, and not for law firms looking for injury cases.',
  h1: 'Workers comp insurance leads: what they cost, and the lists you can get for free',
  lede: `Workers comp insurance leads are either quote requests, about $${PAID.price[0]} to $${PAID.price[1]} each when they're shared, or names off a list with a policy end date. At least four states publish that list for free: Texas, Florida, Oregon, and California for contractors. The hard part is size, because the middle Texas policy shows $${f(TEXAS.median)} in premium.`,
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'free-lists',
      heading: 'Where can you get workers comp leads for free?',
      body: (
        <>
          <p>
            Some states publish who has a workers comp policy and when it ends. We opened these four on January 2, 2027. We didn&apos;t check
            every state.
          </p>
          <ComparisonTable
            caption="Free state files with workers comp policy dates, opened January 2, 2027."
            rowHeader="State"
            columns={['What you get', 'What\'s missing', 'How often it\'s updated']}
            rows={[
              {
                label: 'Texas',
                cells: ['Employer, address, insurer, policy dates, class code and premium', 'Phone numbers', 'Every quarter'],
              },
              {
                label: 'Florida',
                cells: [
                  'A search by expiration date or by county that you save as a file',
                  'Self-insured employers. Companies covered through a leasing firm may not show',
                  'The page doesn\'t say',
                ],
              },
              {
                label: 'Oregon',
                cells: ['Employer, phone, insurer, class code, headcount range and coverage dates', 'Premium', 'Every month'],
              },
              {
                label: 'California',
                cells: ['Insurer, policy number and policy dates for licensed contractors', 'Every business without a contractor license', 'The date is under the download link'],
              },
            ]}
          />
          <p>
            Get the <A href={SRC.texas}>Texas file</A>, the <A href={SRC.florida}>Florida search</A>, the{' '}
            <A href={SRC.oregon}>Oregon file</A> and the <A href={SRC.california}>California contractor list</A> from the states themselves. Most
            private employers in Texas can choose not to carry comp, so the state also <A href={SRC.tdi}>lists the ones who told it they
            don&apos;t</A>.
          </p>
          <p>
            A state file is a snapshot. Texas updated its file on December 7, and the newest policy in it started on September 30. Anybody who
            switched after that still shows the old insurer. Oregon says monthly, but the file we opened was last updated in early November, and some end
            dates in it have passed.
          </p>
          <p>
            In Ohio, North Dakota, Washington and Wyoming, employers have to buy comp from the state fund,{' '}
            <A href={SRC.monopoly}>The Hartford</A> says. Anywhere else, ask the state&apos;s comp division or rating bureau what they publish.
          </p>
        </>
      ),
    },
    {
      id: 'which-to-call',
      heading: 'Which workers comp accounts are worth a call?',
      body: (
        <>
          <p>
            In Texas, most comp policies are too small to chase on their own. We counted the Texas file on January 2, 2027. {f(TEXAS.total)} policies of
            Texas businesses end between February 1 and May 2, which is 30 to 120 days out. Half of them show less than ${f(TEXAS.median)} in
            premium.
          </p>
          <BarChart title="Texas workers comp policies ending February 1 to May 2, 2027, by premium" bars={TEXAS.bands} />
          <p className="text-sm opacity-80">
            Policies by the state standard premium in the file. Cancelled and employee leasing policies are left out, and {TEXAS.noPremium} show
            no premium. Source: Texas Department of Insurance, counted January 2, 2027.
          </p>
          <p>
            {f(TEXAS.over25k)} of the {f(TEXAS.total)}, about 1 in 20, show $25,000 or more. Those hold about two thirds of the premium. So with a premium column,
            your producer can skip 19 names and call the one.
          </p>
          <p>
            Commission is why size matters so much here. <A href={SRC.hartford}>The Hartford</A> says its base commission on workers comp has run 0% to
            11% on 90% of its policies, against 0% to 15% on general liability. One principal we talked to said about 8%, and called that the high side. At 8% the
            middle Texas policy pays you ${Math.round(TEXAS.median * PAID.commission)} a year. A $25,000 policy pays $
            {f(25_000 * PAID.commission)}, before the producer&apos;s split.
          </p>
          <p>
            Look at the insurer too. Texas Mutual has {f(TEXAS.texasMutual)} of those {f(TEXAS.total)} policies, about 1 in 3. In Oregon,
            SAIF covers {f(OREGON.saif)} of {f(OREGON.total)} employers on file. If you can&apos;t beat those two, take their names out before
            anybody dials.
          </p>
        </>
      ),
    },
    {
      id: 'paid-leads',
      heading: 'How much do paid workers comp leads cost?',
      body: (
        <>
          <p>
            A shared workers comp web lead costs ${PAID.price[0]} to ${PAID.price[1]}, per{' '}
            <A href={SRC.phonexa}>Phonexa&apos;s 2026 price list</A>. <A href={SRC.ctq}>Commercial Truck Quotes</A>, which sells comp quote
            requests, says its average closing rate is 10% to 15%. It doesn&apos;t say how it counts that.
          </p>
          <p>
            Put the two together and a ${PAID.price[1]} lead closed at 10% is ${perSale} in leads for one sale. At 8% commission you need a $
            {f(breakEven)} policy to get that back in the first year. In our Texas count, {f(TEXAS.atLeast3750)} of {f(TEXAS.total)} policies are
            that big, fewer than 1 in 4. So ask the seller for a minimum payroll or premium before you ask about price.
          </p>
          <p>
            Check what the seller means by a lead, too. &ldquo;Workers comp leads&rdquo; is also what law firms call injured workers. When we
            searched those words on January 2, 6 of the 9 results on page 1 were about injury cases for law firms.
          </p>
        </>
      ),
    },
    {
      id: 'our-calls',
      heading: 'Do workers comp lists work for other agencies?',
      body: (
        <>
          <div data-calls={WORKERS_COMP_FINDINGS.named.calls} data-owner-calls="" className="flex flex-col gap-4">
            <p>
              On {WORKERS_COMP_FINDINGS.named.calls} of {WORKERS_COMP_FINDINGS.named.of} recorded sales calls, the person named workers comp as
              business they write or want. On {WORKERS_COMP_FINDINGS.package.calls} of {WORKERS_COMP_FINDINGS.package.of}, it came up as one
              part of a bigger account.
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-2">
              <li>
                One president has five producers. He&apos;s tried a few things, and what works better is having them call off lists of expiring
                policies, like workers comp, and ask their own clients for referrals.
              </li>
              <li>
                Another agency gets a comp list from its state&apos;s rating bureau every month, mails a letter and follows up by phone. Lately
                it&apos;s been &ldquo;crickets for the most part.&rdquo; The person who used to make the calls hadn&apos;t made any in several
                months.
              </li>
              <li>
                One principal says comp is his favorite line and also &ldquo;the lowest paying commission that we sell.&rdquo; He wants $10,000
                in comp premium and up, and a lot of the time it leads to the other lines.
              </li>
              <li>A commercial agent told us that once he wins the comp and the general liability, he starts quoting the rest of the policies.</li>
            </ul>
            <p>
              So the same kind of list works for one agency and not for the other. The difference we heard is that one has producers calling. Two
              calls don&apos;t prove it, but pick who calls before you pay for a list.
            </p>
            <p>
              The principal who likes comp best also did the math on our meetings and said it&apos;d be tough to make the money back on comp commission. On comp
              alone, we agree with him. The meeting has to be worth it on the whole account.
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
      id: 'work-the-list',
      heading: 'How do you work a workers comp list?',
      body: (
        <>
          <p>Cut a workers comp list before anybody calls it, in this order.</p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Cut by premium. Without a premium column, use headcount and class code.</li>
            <li>Cut the class codes your carriers won&apos;t write, and your own clients.</li>
            <li>
              Keep the policies ending in 30 to 120 days. The date is a guess until the owner says it. When to start and when to quote is on{' '}
              <A href="/workers-comp-appointment-setting">workers comp appointment setting</A>.
            </li>
            <li>
              Ask about the experience mod on the call. A principal told us a business with a really high mod is
              prone to shop around.
            </li>
            <li>
              Write down one name who calls. If you don&apos;t have one, read{' '}
              <A href="/target-list-nobody-to-call">what to do with a list and nobody to call it</A> first.
            </li>
          </ol>
          <p>
            For other lines, I compared <A href="/commercial-insurance-leads">six kinds of commercial insurance leads</A>.
          </p>
        </>
      ),
    },
    {
      id: 'where-maxionlabs-fits',
      heading: 'Where Maxionlabs fits for a workers comp agency',
      body: (
        <>
          <p>
            Maxionlabs doesn&apos;t sell leads or lists. We set up live, qualified sales meetings between your producers and business owners. A
            meeting counts when it&apos;s held with the owner or whoever signs, in your counties, right for your carriers, above
            $25,000 in premium, and the owner gives us a renewal date 30 to 120 days out. A no-show doesn&apos;t count, and you get cash back for every
            meeting we come in short.
          </p>
          <p>
            If you&apos;re in one of those four states and a producer has open hours, start with the free file. It costs you nothing but the
            calls. If nobody has the hours, the terms are on the <A href="/pricing">pricing page</A>, or{' '}
            <A href="/#book-call">book a call</A> and tell me which classes you can place.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'Are workers comp leads worth buying?',
      a: `They can be if the policies are big enough. A $${PAID.price[1]} lead closed at 1 in 10 costs $${perSale} a sale. At the commission one principal gave us, it takes a $${f(breakEven)} policy to earn that back in the first year.`,
    },
    {
      q: 'Can I look up when a business\'s workers comp renews?',
      a: 'In some states. Texas, Florida and Oregon publish policy end dates, and California does for licensed contractors. Elsewhere, ask the state\'s comp division or rating bureau.',
    },
    {
      q: 'Can an agency sell workers comp in every state?',
      a: 'No. In Ohio, North Dakota, Washington and Wyoming, employers have to buy it from the state fund.',
    },
  ],
  sources: [
    { label: 'Texas Department of Insurance, workers\' compensation insurance coverage subscriber information, dataset c4xz-httr: updated December 7, 2026, counted live and read January 2, 2027', url: SRC.texas },
    { label: 'Texas Department of Insurance, coverage verification: lists of subscribers and non-subscribers, comp not required in most cases, read January 2, 2027', url: SRC.tdi },
    { label: 'Florida Division of Workers\' Compensation, Proof of Coverage Database: search by expiration date, effective date or county, read January 2, 2027', url: SRC.florida },
    { label: 'Oregon Department of Consumer and Business Services, Active Workers\' Compensation Employer Database, dataset q9zj-c8r2: last updated early November 2026, counted live and read January 2, 2027', url: SRC.oregon },
    { label: 'California Contractors State License Board, master list of licensed contractors: workers\' compensation file, no charge, read January 2, 2027', url: SRC.california },
    { label: 'The Hartford, monopolistic states for workers\' compensation: Ohio, North Dakota, Washington and Wyoming, read January 2, 2027', url: SRC.monopoly },
    { label: 'The Hartford, commercial producer compensation: base commission ranges for 90% of its commercial policies, read January 2, 2027', url: SRC.hartford },
    { label: 'Phonexa, "Your Guide to Insurance Leads Cost in 2026", updated March 31, 2026: shared workers comp web form $12 to $30, read January 2, 2027', url: SRC.phonexa },
    { label: 'Commercial Truck Quotes, workers\' compensation insurance leads: "10-15% average closing percentage", read January 2, 2027', url: SRC.ctq, nofollow: true },
  ],
}
