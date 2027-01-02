/**
 * Workers comp on our own sales calls (MAX-738). Counted 2027-01-02 from the prospect's own lines in the same 25 qualifying
 * packets as content/research/what-agency-owners-tried-before.tsx, then each line was read again in the transcript. ONE
 * source for the counts on /workers-comp-insurance-leads: the page never types them.
 *
 * Not in CALL_FINDINGS (call-findings.tsx) on purpose: every finding there is also printed on /statistics, which is locked
 * until 2027-01-14. Move it over at the next /statistics refresh.
 *
 * Packets (PRIVATE, never rendered):
 *   named -> 002 (04:46), 019 (11:10), 028 (02:04), 030 (02:10), 034 (01:19), 036 (07:39), 040 (08:07), 047 (03:32). The person
 *     named workers comp as business they write or want. Left out: 012 (payroll companies as rivals, a benefits agency), 043
 *     (Max raised it, they don't write it).
 *   package -> 030 (02:31, the letter asks for comp and business insurance), 034 (04:15, comp leads to the other lines),
 *     036 (07:37, the floor is all lines together), 040 (08:07 and 24:31, comp first, then the rest).
 * Stories on the page: producers calling off expiring lists -> 028 (02:04, 01:46). Monthly bureau list, letter, crickets, no
 *   calls for months -> 030 (02:10, 02:46, 02:56). Favorite line, lowest commission, 8% on the high side, $10,000 floor, mod
 *   shoppers, tough to earn back on comp alone -> 034 (01:20, 04:09, 05:53, 06:13, 17:53, 18:27, 18:46). Comp and liability
 *   won, then quoting the rest -> 040 (24:31).
 */
export const WORKERS_COMP_FINDINGS = {
  named: { calls: 8, of: 25 },
  package: { calls: 4, of: 25 },
}
