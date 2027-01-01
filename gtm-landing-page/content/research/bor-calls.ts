/**
 * What moves an account from one agent to another, on our own sales calls (MAX-738). Counted 2027-01-01 from the prospect's
 * own lines in the same 25 qualifying packets as content/research/what-agency-owners-tried-before.tsx, then each line was
 * read again in the transcript. ONE source for the new count on /broker-of-record-letter: the page never types it. The
 * "tie to the current agent" count on that page is CALL_FINDINGS.incumbent (call-findings.tsx), not repeated here.
 *
 * Not in CALL_FINDINGS on purpose: every finding there is also printed on /statistics, which is locked until 2027-01-14.
 * Move it over at the next /statistics refresh.
 *
 * Packets (PRIVATE, never rendered):
 *   service -> 012 (18:14, closes a lot when a group isn't happy with its broker), 034 (05:44, asked why people switch:
 *     "one would be service", no callbacks), 040 (25:02, service and answering the phone is the push when there's no saving).
 *     Left out: 023 (says service sets him apart, never says it moves an account from another agent), 046 (hopes clients
 *     will be happy with the service once they are in).
 * Stories on the page: letter before any work, won't quote against the agent, first year -> 031 (11:26, 11:34, 11:46, 17:27).
 *   Plan shown, friend copied it -> 020 (15:50 to 16:14). Account that came over by letter because the old agent wasn't
 *   servicing it, and the declined-to-quote case -> the later kickoff call with the agency in packet 043 (11:44, 12:21).
 */
export const BOR_FINDINGS = {
  service: { calls: 3, of: 25 },
}
