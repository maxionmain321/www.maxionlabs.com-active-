/**
 * Trucking on our own sales calls (MAX-738). Counted 2026-12-31 from the prospect's own lines in the same 25 qualifying
 * packets as content/research/what-agency-owners-tried-before.tsx, then each line was read again in the recording. ONE
 * source for the counts on /trucking-insurance-leads: the page never types them.
 *
 * Not in CALL_FINDINGS (call-findings.tsx) on purpose: every finding there is also printed on /statistics, which is locked
 * until 2027-01-14. Move it over at the next /statistics refresh.
 *
 * Packets (PRIVATE, never rendered): want -> 009 013 028 034 036 047. passed -> 019 (no markets for trucking).
 * Stories on the page: lead portal, $50 lead, leads that sold, 30-day timing -> 047 (both calls). DOT data and the door -> 036.
 * "Leave trucking for later" -> a later call with the agency in packet 028.
 */
export const TRUCKING_FINDINGS = {
  want: { calls: 6, of: 25 },
  passed: { calls: 1, of: 25 },
}
