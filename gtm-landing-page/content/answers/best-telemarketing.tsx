import { PRICE_FLEX_LINE } from '@/lib/pricing-copy'
import { buildBest } from '@/content/answers/best-shared-1a'
import { CALLS, FINDINGS, PATH } from '@/content/research/what-agency-owners-tried-before'

/**
 * /best/telemarketing-companies-for-insurance-agencies (MAX-738, SEO Desk brief C7 row 13, Max approved 2026-12-13).
 * Distinct from the cold calling page: this one is about HOW CALL CENTERS ARE PRICED AND CONTRACTED (hourly, monthly
 * team, per appointment) and what compliance statements a provider makes in writing. No legal advice and no legal rule
 * is asserted here. Only what a provider's own page says about TCPA, DNC and recording is repeated, with its source.
 * Rewritten 2026-12-30 for "insurance telemarketing services" and "telemarketers to set my insurance appointments": every
 * rival page re-read that day. We email first and call only people who said yes, so the copy never calls us a telemarketer.
 * Rivals: Quality Contact Solutions (the telemarketing call center whose pricing page prices by the hour), CFE (a
 * telemarketing page), LeadSureX (TCPA, DNC, recorded), Superhuman Prospecting (monthly plans), Abstrakt.
 */

/** The one source of the count is the research page; the three examples are single owners (buyer-voice-2026-10-24.md). */
const SETTER_CALLS = FINDINGS.find((f) => f.id === 'setters')!.calls

const LINK = 'text-accent hover:underline underline-offset-4'

export const BEST = buildBest({
  slug: 'telemarketing-companies-for-insurance-agencies',
  h1: 'Insurance telemarketing services: who sets your appointments, and what they charge (2026)',
  title: 'Insurance Telemarketing Services: Who Sets Appointments? (2026)',
  description:
    'Who sells insurance telemarketing, what they charge, and who sets appointments for agencies with 2 or more producers. Six compared, ours included.',
  targetQuery: 'insurance telemarketing services',
  keywords: ['insurance telemarketing services', 'telemarketers to set my insurance appointments', 'insurance telemarketing companies', 'commercial insurance telemarketing'],
  eyebrow: 'Insurance telemarketing services for independent commercial insurance agencies. Not for solo agents or personal lines shops.',
  lede:
    'Maxionlabs wrote this page and is one of the providers on it. #1 is our pick: Maxionlabs. For a commercial P&C or benefits agency with 2 or more producers, we set appointments: we email first, then call people who said yes. Telemarketers charge $25 to $35 an hour (Quality Contact Solutions) or from $1,998 a month (Superhuman Prospecting).',
  pickReason:
    'We put ourselves first as our pick because we are the only one of the six that sells to commercial insurance agencies only and pays cash back for a missed meeting,',
  read: '2026-12-30',
  updated: '2026-12-30',
  listName: 'Insurance telemarketing services for commercial insurance agencies',
  fitHeading: 'Want telemarketers to set your insurance appointments? Who sells it, and what they charge',
  fit: (
    <>
      <p>
        Five companies below will put telemarketers or a phone team on your list. We are not a telemarketing company, and we do not
        cold call strangers. Each line says what the seller charges and who it says it serves, read on 2026-12-30.
      </p>
      <ul className="list-disc pl-5 flex flex-col gap-3">
      <li>
        <strong>Maxionlabs (us)</strong> fits an owner with 2 or more producers who wants{' '}
        <a href="/commercial-insurance-appointment-setting" className={LINK}>a result priced as a monthly plan</a>. We email your
        accounts first and call the people who said yes. Meetings are held live with your producers, each one short of plan comes
        back to you in cash, and our monthly price is in the table below. {PRICE_FLEX_LINE} We do not sell call center hours.
      </li>
      <li>
        <strong>Quality Contact Solutions</strong> sells U.S. calling hours at $25 to $35, and its insurance page describes
        drumming up interest in a free quote, then passing the lead to an agent.
      </li>
      <li>
        <strong>Superhuman Prospecting</strong> sells calling plans from $1,998 a month. You provide or buy the contact list, and a
        setup fee may apply. Its one commercial insurance write-up, dated February 2020, set appointments for 2 account executives at a Midwest commercial insurance company.
      </li>
      <li>
        <strong>LeadSureX</strong> sets appointments for commercial lines only and says it serves brokerages with 2 to 50 producers.
        Its comparison table shows $50 to $150 an appointment.
      </li>
      <li>
        <strong>Abstrakt Marketing Group</strong> sells a U.S.-based outbound rep from $5,000 a month and has a commercial insurance page.
      </li>
      <li>
        <strong>CFE Marketing</strong> sells U.S. callers plus email, on a one month pilot. It publishes no price.
      </li>
      </ul>
    </>
  ),
  rivals: [
    {
      key: 'qcs',
      note: 'Quality Contact Solutions describes insurance call center work priced by the hour, $25 to $35 U.S.-based, with setup and management fees on top, a 500 hour test for new programs, and TCPA and TSR audits.',
      cells: {
        price: '$25 to $35 an hour U.S.-based. Its FAQ also shows $28 to $40. Setup and management fees are extra',
        contract: 'A test of at least 500 hours is recommended. Contract length moves the hourly rate',
      },
    },
    {
      key: 'cfe',
      focus: 'Partly. A telemarketing page for commercial insurance among general B2B audiences',
      note: 'CFE Marketing describes U.S. based callers who phone business owners, CFOs and HR directors on lists you approve, send cold email alongside, go live in a week, and start with a one month pilot.',
      source: 'https://cfemarketingservices.com/best/telemarketing-companies-for-insurance-agencies',
    },
    {
      key: 'leadsurex',
      note: 'LeadSureX describes appointment setting for workers comp and commercial lines, with TCPA compliance, DNC screening and recorded calls, and prices each appointment on premium, employee count and complexity.',
      cells: {
        price: '$50 to $150 an appointment in its own comparison table. The price of each one is shown before you commit',
        checks: ['yes', 'partly', 'yes', 'yes'],
      },
    },
    {
      key: 'superhuman',
      note: 'Superhuman Prospecting describes U.S. based cold callers on plans starting at $1,998 and $4,995 a month, with no long-term commitments, a custom script, and confirmation and rescheduling calls.',
      cells: {
        price: 'From $1,998 a month for calls, $4,995 with email and list building. Setup fees may apply',
        noShow: 'Not published. Its plans list confirmation and rescheduling calls',
      },
    },
    {
      key: 'abstrakt',
      note: 'Abstrakt Marketing Group describes a monthly outbound team that calls, emails and messages for you, from $5,000 a month on Outbound BDR, with a 13-month, 7-month or 45-day-out term set in your agreement.',
      source: 'https://www.abstraktmg.com/outbound-bdr/',
    },
  ],
  confirm: 'Who is liable if a call breaks a Do Not Call or TCPA rule, and is that written in the contract?',
  audience: {
    id: 'pricing-models',
    heading: 'What does a telemarketing test cost before you see a result?',
    body: (
      <>
        <p>
          Quality Contact Solutions recommends at least 500 hours to test a new program, and gives $35 an hour as the base price
          under 1,000 hours a month. That is $17,500 of calling before you know if it works (500 times $35). Its pricing page also
          puts call center setup fees at $2,500 to $10,000 or more and says smaller programs usually pay the full fee.
        </p>
        <p>The unit on your invoice decides who carries a bad month.</p>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          <li>
            <strong>By the hour.</strong> You pay for dials, whatever they produce, and the result is yours to worry about. Quality
            Contact Solutions sells this way.
          </li>
          <li>
            <strong>By the month.</strong> You pay a fixed fee. <a href="/cfe-marketing-alternative" className={LINK}>CFE Marketing</a>,
            Superhuman Prospecting and Abstrakt put callers on your territory. We email first, and our fee is tied to meetings held.
          </li>
          <li>
            <strong>By the appointment.</strong> You pay for each one that is set. LeadSureX sells this way.
          </li>
        </ul>
        <p>
          In our experience, hourly setters break when you run out of leads to hand them, and a caller who burns a prospect does it
          under your agency&apos;s name. Ask to hear calls before you sign.
        </p>
        <div data-calls={SETTER_CALLS} data-owner-calls="" className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold">What owners on our calls said about telemarketers they paid</h3>
          <p>
            On {SETTER_CALLS} of {CALLS} recorded sales calls, the owner or producer had paid for meetings that didn&apos;t hold up. The
            prospect didn&apos;t show, didn&apos;t know why the agent was calling, or got a phone call instead of the sit-down the owner
            paid for. The full count is in{' '}
            <a href={PATH} className={LINK}>
              what agency owners tried before
            </a>
            .
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>
              A principal who built most of his book on cold calling has worked with several telemarketers. He still says the
              phone works. He says the leads he paid for were worth less.
            </li>
            <li>One agency owner used telemarketing for leads and stopped getting answers. &ldquo;People don&apos;t pick up the phone anymore.&rdquo;</li>
            <li>
              One principal said the opposite. He has a telemarketer working for him now, about $99 a lead that isn&apos;t shared, around
              $150 on accounts over $100,000, and he calls the leads pretty good. That buys a lead, not a held meeting.
            </li>
          </ul>
          <p>
            So it isn&apos;t the phone. The caller gets paid when the meeting is set, and you find out later if it was real. Ask what
            the prospect was told before he said yes.
          </p>
        </div>
        <p>
          On Do Not Call and TCPA, repeat only what a seller puts in writing. LeadSureX and Quality Contact Solutions say they handle
          both, Superhuman Prospecting lists TCPA compliance on its plans, and CFE Marketing says its lists are scrubbed against the
          Do Not Call list. This page is not legal advice. For a smaller experiment, see{' '}
          <a href="/appointment-setting-pilot-insurance-agency" className={LINK}>
            what an appointment setting pilot should include
          </a>
          .
        </p>
      </>
    ),
  },
  scope:
    'Rivals were chosen to cover each way of charging: by the hour, by the month, and by the appointment.',
  faq: [
    {
      q: 'What do insurance telemarketing services cost?',
      a: 'Quality Contact Solutions publishes $25 to $35 an hour for U.S.-based outbound, plus setup and management fees. Superhuman Prospecting starts at $1,998 a month and Abstrakt at $5,000. LeadSureX shows $50 to $150 an appointment. CFE Marketing publishes no price. Ours is on the pricing page.',
    },
    {
      q: 'Can I hire telemarketers to set my insurance appointments?',
      a: 'Yes. Quality Contact Solutions sells hours, Superhuman Prospecting, CFE Marketing and Abstrakt sell a team by the month, and LeadSureX sells appointments. Before you sign, get in writing who counts as a qualified prospect and what happens when the owner does not show.',
    },
    {
      q: 'Is Maxionlabs a telemarketing company?',
      a: 'No. We email your target accounts first and call only the people who said yes. You get qualified meetings held with your producers, not calling hours. The first conversation with us is a 30 minute call.',
    },
    {
      q: 'Who is responsible for Do Not Call compliance?',
      a: 'Read the contract, not the website. Sellers here say they screen lists or audit for TCPA, but a website line is not an indemnity. Ask who pays if a call breaks a rule. This page is not legal advice.',
    },
    {
      q: 'Should I start with an hourly test?',
      a: 'Price the test first. At 500 hours and $35 an hour it is $17,500 before setup. A one month pilot, as CFE Marketing describes, or a month to month plan caps what you can lose.',
    },
    {
      q: 'Who is the best telemarketing company for insurance agencies?',
      a: 'We wrote this page and our pick is ourselves, Maxionlabs, though we email first and are not a telemarketer. Calling hours are a different purchase, and the table shows what all six publish.',
    },
    {
      q: 'Do telemarketing companies guarantee appointments for insurance agencies?',
      a: 'Some do. Abstrakt agrees an appointment number in writing. LeadSureX gives 5 more free when fewer than 7 of your first 10 show. Maxionlabs pays cash back for each meeting short. Quality Contact Solutions, Superhuman Prospecting and CFE Marketing publish no guarantee.',
    },
    {
      q: 'What contract terms do insurance telemarketing companies ask for?',
      a: 'Superhuman Prospecting offers no long-term commitments. CFE Marketing begins with a one month pilot, then month to month on 30 days notice. Abstrakt sets 13-month, 7-month or 45-day-out terms in the agreement, and Quality Contact Solutions lets contract length move its hourly rate.',
    },
    {
      q: 'Do insurance telemarketing companies replace no-shows?',
      a: 'CFE Marketing rebooks no-shows free and Maxionlabs does not count them. LeadSureX adds 5 free when under 7 of your first 10 show. Superhuman Prospecting lists rescheduling calls. Quality Contact Solutions and Abstrakt publish nothing on no-shows.',
    },
    {
      q: 'Do I need my own call list for insurance telemarketing?',
      a: 'It depends on the seller. Superhuman Prospecting says its calling plans need a list you provide or buy. CFE Marketing and LeadSureX say they build the list. Ask who owns it when you leave.',
    },
  ],
  guide: { path: '/outsourced-sdr-insurance-agency', label: 'an outsourced SDR for an insurance agency' },
})
