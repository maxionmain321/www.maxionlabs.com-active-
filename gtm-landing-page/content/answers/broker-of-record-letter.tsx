import type { SitePage } from '@/lib/site-pages'
import { ComparisonTable, type AnswerPageProps } from '@/components/answer/AnswerPage'
import { CALLS, PATH as CALLS_PATH } from '@/content/research/what-agency-owners-tried-before'
import { CALL_FINDINGS } from '@/content/research/call-findings'
import { BOR_FINDINGS } from '@/content/research/bor-calls'

/**
 * "broker of record letter" (MAX-738, daily keyword page, 2027-01-01).
 *
 * Demand: Google autocomplete returned "broker of record letter" plus the template, sample, example, pdf, meaning and insurance
 * variants (2027-01-01). No paid volume number (Max 2026-12-30 chose the free way), so it is in PAGES_WITHOUT_EVIDENCE.
 *
 * What the top results leave out (read 2027-01-01): they explain the letter to the policyholder, or hand over a blank form. None
 * says when the commission moves, how many days each insurer gives the current agent, or whether to ask before doing the work.
 *
 * Numbers, all opened 2027-01-01:
 *  - INSURER_RULES: each insurer's own broker of record page or PDF. Encova's process is dated June 1, 2021, Curi's FAQ 2023.
 *  - Louisiana: RS 22:1564 B(1)(c) ten calendar days' notice, B(1)(d) commissions.
 *  - HEALTH_GUIDE: Word & Brown's California small group guide marked 5.26. 12 carriers; "Is prior agent vested?" is No for 10
 *    (Aetna, Anthem, Blue Shield, CaliforniaChoice, Health Net, Kaiser, MediExcel, Sharp, UnitedHealthcare, Western Health
 *    Advantage) and N/A for 2 (SIMNSA, Sutter). Processing time runs from 48 hours to 14 business days.
 *  - Calls: counts from content/research/bor-calls.ts and CALL_FINDINGS. Every story was read again in the transcript.
 *  - Our own terms: /pricing, read 2027-01-01. No price of ours on this page.
 */

export const PUBLISHED = '2027-01-01'
export const UPDATED = '2027-01-01'

/** Days the current agent gets to win the client back, and who earns after the letter, from each insurer's own published rule. */
export const INSURER_RULES = [
  { insurer: 'State Fund', line: 'California workers comp', businessDays: 5, pay: 'You, once the policy renews' },
  { insurer: 'SAIF', line: 'Oregon workers comp', businessDays: 5, pay: 'The original agent for the policy period' },
  { insurer: 'Encova', line: 'workers comp', businessDays: 10, pay: 'The original agent, in full, until renewal. Then you' },
  { insurer: 'Encova', line: 'commercial lines', businessDays: 10, pay: 'Both. Encova cancels and rewrites the policy on the change date, and you earn from there' },
  { insurer: 'Curi', line: 'medical malpractice', businessDays: 14, pay: 'The current agent until renewal, then you. Covers letters within 30 days of the policy\'s effective date' },
]
const DAYS = INSURER_RULES.map((r) => r.businessDays)
const RANGE = `${Math.min(...DAYS)} to ${Math.max(...DAYS)} business days`

/** Word & Brown's California small group guide: plans listed, and plans that say the prior agent is not vested. */
export const HEALTH_GUIDE = { plans: 12, notVested: 10 }

const SRC = {
  chubb: 'https://www.chubb.com/marketplace/CMSContent/en-us/documents/borrequestform.pdf',
  statefund: 'https://www.statefundca.com/broker/broker-of-record-process/',
  saif: 'https://www.saif.com/agent/selling-saif/broker-of-record-information.html',
  encova: 'https://www.encova.com/globalassets/062021-issue/aor_update.pdf',
  curi: 'https://email.curi.com/hubfs/BOR%20FAQs_2023.pdf',
  louisiana: 'https://legis.la.gov/Legis/Law.aspx?d=508545',
  wordbrown: 'https://www.wordandbrown.com/getmedia/bdd61599-1941-4d50-9d85-43c7055c3b92/WB-021025-Broker-of-Record-Change-Reqs_CA-SG_5-26_1.pdf',
  lwcc: 'https://www.lwcc.com/resources/agent-of-record-letter',
  hylant: 'https://hylant.com/insights/blog/broker-of-record-letter',
  aopa: 'https://www.aopa.org/news-and-media/all-news/2024/june/21/understanding-the-implications-of-a-broker-of-record-letter',
  bigi: 'https://www.independentagent.com/vu_resource/should-we-obtain-signed-applications-from-our-new-insureds-we-obtain-via-broker-of-record/',
  pmc: 'https://pmcinsurance.com/wp-content/uploads/2016/01/BOR-Template-waive-rescinder-period.pdf',
}

const LINK = 'underline underline-offset-2'
function A({ href, children }: { href: string; children: React.ReactNode }) {
  if (!href.startsWith('http')) return <a href={href} className={LINK}>{children}</a>
  return <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>{children}</a>
}

export const PAGE: SitePage = {
  path: '/broker-of-record-letter',
  title: 'Broker of record letter: sample and who gets paid | Maxionlabs',
  description: 'A sample broker of record letter, how many days the current agent gets to win the client back, and when the commission moves to you, insurer by insurer.',
  kind: 'answer',
  changeFrequency: 'monthly',
  updated: UPDATED,
  targetQuery: 'broker of record letter',
}

export const CONTENT: AnswerPageProps = {
  path: PAGE.path,
  eyebrow: 'For owners of commercial P&C and benefits agencies with 2 or more producers. Not for solo agents or personal lines shops.',
  h1: 'Broker of record letter: what goes in it, and when you get paid',
  lede: `A broker of record letter is a signed letter from a business owner telling their insurance company that you're their agent now. The current agent then gets ${RANGE} to win them back, at the four insurers we found that publish the number. On workers comp at State Fund, SAIF and Encova, the commission stays with the old agent until the policy renews.`,
  published: PUBLISHED,
  updated: UPDATED,
  sections: [
    {
      id: 'what-it-does',
      heading: 'What does a broker of record letter do?',
      body: (
        <>
          <p>
            A broker of record letter moves a policy from the current agent to you. The policy stays in force and the insurer starts working
            with you, <A href={SRC.hylant}>Hylant</A> says. People also call it a BOR, an agent of record letter or an AOR.
          </p>
          <p>
            You have to represent that insurer already, say <A href={SRC.chubb}>Chubb&apos;s guidelines</A>. They also keep it for a client who has decided to switch. For a renewal quote, a client&apos;s note letting you approach the insurer is enough.
          </p>
        </>
      ),
    },
    {
      id: 'commission',
      heading: 'When does the commission move to you?',
      body: (
        <>
          <p>
            The commission can move to a benefits producer next month. A workers comp producer can service the account for most of a year first.
          </p>
          <ComparisonTable
            caption="Published rules, read January 1, 2027. Encova's process is dated June 2021 and Curi's FAQ 2023, so ask your insurer for the current one."
            rowHeader="Insurer or law"
            columns={['Time the current agent gets', 'Who earns after the letter']}
            rows={[
              ...INSURER_RULES.map((r) => ({ label: `${r.insurer}, ${r.line}`, cells: [`${r.businessDays} business days`, r.pay] })),
              { label: 'Louisiana law, property and casualty', cells: ['10 calendar days notice', 'The agent at the start of the policy, for the full term. Policies over a year or continuous move on the anniversary'] },
              { label: 'Louisiana law, health and benefits', cells: ['10 calendar days notice', 'Whoever is the agent of record. It changes when the letter does'] },
              { label: `${HEALTH_GUIDE.plans} small group health plans, California`, cells: ['48 hours to 14 business days to process', 'You, usually from the 1st of the next month'] },
            ]}
          />
          <p>
            The California row is from <A href={SRC.wordbrown}>Word &amp; Brown&apos;s guide</A>, where {HEALTH_GUIDE.notVested} of the{' '}
            {HEALTH_GUIDE.plans} plans say the old agent isn&apos;t vested. Louisiana writes the split into{' '}
            <A href={SRC.louisiana}>state law</A>.
          </p>
          <p>
            So on workers comp, a letter costs you the least unpaid work shortly before renewal.{' '}
            <A href={SRC.statefund}>State Fund</A> takes one until 11:59 PM the night before.
          </p>
          <p>
            You can also get a bill. Chubb says the new broker answers for return commission if the account cancels, and for audit premium from
            the day of appointment. And if you pay producers when the commission comes in, they wait too, so settle that in your{' '}
            <A href="/commercial-insurance-producer-pay-structure">producer pay</A> first.
          </p>
        </>
      ),
    },
    {
      id: 'sample',
      heading: 'What goes in a broker of record letter? A sample',
      body: (
        <>
          <p>This sample broker of record letter is a plain one, so have the insurer or your lawyer check it.</p>
          <blockquote data-testid="sample-letter" className="border-l-2 border-[#D8DEE6] pl-5 flex flex-col gap-3">
            <p>[On the client&apos;s letterhead]</p>
            <p>[Date]</p>
            <p>To [insurance company]</p>
            <p>About [business name as it reads on the policy], policy number [number], [line of business]</p>
            <p>
              From [start date], we appoint [your agency] as our exclusive broker of record for this policy. This replaces [current
              agency] and any earlier appointment. Please give [your agency] the policy, loss and billing information they ask for. This stays in place until we cancel
              it in writing.
            </p>
            <p>[Your producer&apos;s name, email, and agency code with this insurer]</p>
            <p>[Signature, printed name, title, phone]</p>
          </blockquote>
          <p>
            State Fund also wants the State Fund Access Number. State Fund and SAIF date the change from the day they receive it.
          </p>
          <p>Three mistakes to check for:</p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              It&apos;s on your letterhead. <A href={SRC.lwcc}>LWCC</A>, a Louisiana workers comp insurer, wants the policyholder&apos;s.
            </li>
            <li>
              The wrong person signed. <A href={SRC.saif}>SAIF</A> won&apos;t take an office manager or a bookkeeper unless they&apos;re listed
              as an owner or interested party. State Fund wants a signer who&apos;s already in its policy records.
            </li>
            <li>The start date is in the past. Chubb and LWCC both say no to that.</li>
          </ul>
          <p>
            The ACORD 36 form works in place of a letter at State Fund, SAIF, LWCC and Encova. Encova also wants a completed application with
            it.
          </p>
        </>
      ),
    },
    {
      id: 'our-calls',
      heading: 'Should your producer ask for the letter before doing the work?',
      body: (
        <>
          <div data-calls={BOR_FINDINGS.service.calls} data-owner-calls="" className="flex flex-col gap-4">
            <p>
              Agencies we talk to don&apos;t agree on this. The founder of one commercial agency gets the letter first. He tells business
              owners, &ldquo;if you&apos;re looking for just me to quote against your agent, that&apos;s not going to happen.&rdquo; He&apos;s a specialist and says he can normally
              win them on the call. It&apos;s also his agency&apos;s first year, so there&apos;s no long record yet.
            </p>
            <p>
              A benefits agency owner did the work first and lost it. He showed a trades company how it was overspending by about $27,000 a
              month, and its owner wanted to go ahead. Then that owner took the plan to his broker, who was also his friend. The friend said he
              could do the same thing. The owner called back and said he couldn&apos;t leave his friend.
            </p>
            <p>
              We still think most owners won&apos;t sign for somebody they just met. On {CALL_FINDINGS.incumbent.calls} of{' '}
              {CALL_FINDINGS.incumbent.of} recorded sales calls, the owner&apos;s tie to the current agent came up as what blocks a
              switch. On {BOR_FINDINGS.service.calls} of {BOR_FINDINGS.service.of}, bad service came up as what starts one, like calls nobody
              returns.
            </p>
            <p>
              Service is how another benefits agency won one of its favorite clients. The old agent wasn&apos;t looking after the account, so it
              moved by letter. The same agency might pass on a group when other carriers decline to quote it. But it could still take that
              group by letter, if the problem is service and the client wants to move.
            </p>
          </div>
          <p>So have your producer ask two things before the real work starts:</p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>Is your agent a friend or family?</li>
            <li>If we find a real problem, will you sign a letter naming us?</li>
          </ol>
          <p>
            If the answers are yes and no, leave the full plan at the office. Everyone on these {CALLS} calls had replied to our own outreach, so it&apos;s agencies that want new business. More about the calls is on{' '}
            <A href={CALLS_PATH}>what agency owners tried before</A>.
          </p>
        </>
      ),
    },
    {
      id: 'waiting-days',
      heading: 'What happens after you send the letter?',
      body: (
        <>
          <p>
            The insurer tells the current agent, and the current agent calls your client to ask why, as{' '}
            <A href={SRC.aopa}>AssuredPartners</A> describes it. If the client signs a second letter, called a rescinding letter, the account
            goes back.
          </p>
          <p>
            <A href={SRC.pmc}>PMC Insurance Group&apos;s template</A> asks the insurer to waive the waiting days. State Fund gives the current
            agent the five days anyway. At <A href={SRC.encova}>Encova</A>, only the current agent can waive them.
          </p>
          <p>So get the client ready before they sign:</p>
          <ol className="list-decimal pl-5 flex flex-col gap-2">
            <li>
              Tell them this letter fires their agent. Hylant warns that some brokers get one signed for quotes and never say so.
            </li>
            <li>Tell them the call is coming. They may want to call the old agent first.</li>
            <li>Put the last waiting day on your calendar and get the insurer&apos;s confirmation in writing.</li>
          </ol>
          <p>Encova and Curi only allow one change per policy term, so a letter that gets pulled back can cost you the year.</p>
        </>
      ),
    },
    {
      id: 'what-you-take-on',
      heading: 'What do you take on with the account?',
      body: (
        <>
          <p>
            You take on the old agent&apos;s mistakes. The <A href={SRC.bigi}>Big &ldquo;I&rdquo; Virtual University</A> asked its experts in
            February 2026, and they said to treat it as new business, with a new signed application. One of them, an expert witness, has seen
            lawsuits against agencies that promised better service and carried on with the old mistakes.
          </p>
          <p>Chubb says that if there&apos;s an uninsured loss, the courts will look to the new broker.</p>
        </>
      ),
    },
    {
      id: 'where-maxionlabs-fits',
      heading: 'Where Maxionlabs fits',
      body: (
        <>
          <p>
            Maxionlabs sets up live, qualified sales meetings between your producers and business owners. We don&apos;t promise a broker of
            record letter, because that&apos;s between your producer and the owner. A meeting counts when it&apos;s held with the owner or
            whoever signs, in your counties, right for your carriers, above your premium floor, and the owner gives us a renewal date 30 to 120
            days out. You get cash back for every meeting we come in short.
          </p>
          <p>
            What to do with those 120 days is on <A href="/win-commercial-accounts-before-renewal">winning accounts before renewal</A>. The
            terms are on the <A href="/pricing">pricing page</A>, or <A href="/#book-call">book a call</A> with me.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: 'Is an agent of record letter the same as a broker of record letter?',
      a: 'Yes, in everyday use. Hylant and LWCC both use the two names for the same letter.',
    },
    {
      q: 'Can a business owner cancel a broker of record letter?',
      a: `Yes, by signing a rescinding letter inside the waiting period, which is ${RANGE} at the four insurers above. Encova also wants the current agent's signature on it.`,
    },
    {
      q: 'Can you send a broker of record letter in the middle of a policy?',
      a: 'In most cases yes, according to Hylant, whether renewal is 30 days or 10 months away. The commission often waits for renewal.',
    },
  ],
  sources: [
    { label: 'State Compensation Insurance Fund (California), Broker of Record Process: five business days, commission upon renewal, who can sign, web page with no date, read January 1, 2027', url: SRC.statefund },
    { label: 'SAIF (Oregon), Broker of record information: five business days, commission stays with the original broker for the policy period, web page with no date, read January 1, 2027', url: SRC.saif },
    { label: 'Encova Insurance, Agent/Broker of Record Change, effective June 1, 2021: 10 business days, commission by line, one change per term, read January 1, 2027', url: SRC.encova },
    { label: 'Curi, Broker of Record FAQ, 2023: 14 business days, commission at the next renewal, one change per term, read January 1, 2027', url: SRC.curi },
    { label: 'Louisiana Revised Statutes 22:1564, Producers of record: ten calendar days notice, commissions by line, read January 1, 2027', url: SRC.louisiana },
    { label: 'Word & Brown, California Small Group Broker of Record Change Requirements, marked 5.26: effective dates and vesting at 12 plans, read January 1, 2027', url: SRC.wordbrown },
    { label: 'LWCC (Louisiana), Agent of Record Letter: letterhead, signer and effective date, web page with no date, read January 1, 2027', url: SRC.lwcc },
    { label: 'Chubb, Guidelines in Using Broker of Record Letters: when to use one, return commission, audit premium, E&O, PDF with no date, read January 1, 2027', url: SRC.chubb },
    { label: 'Hylant, "What Is a Broker of Record Letter?", April 16, 2025: changing mid-policy, letters signed just for quotes, read January 1, 2027', url: SRC.hylant },
    { label: 'AssuredPartners Aerospace on AOPA, June 21, 2024: what the insurer and the current broker do after a letter, read January 1, 2027', url: SRC.aopa },
    { label: 'Big "I" Virtual University, "Should We Obtain Signed Applications from Our New Insureds We Obtain Via Broker of Record?", February 4, 2026, read January 1, 2027', url: SRC.bigi },
    { label: 'PMC Insurance Group, Broker of Record Letter template that asks to waive the five day period, PDF with no date, read January 1, 2027', url: SRC.pmc },
  ],
}
