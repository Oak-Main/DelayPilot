/**
 * Who operates DelayPilot.
 *
 * Owner: trust-compliance-officer (docs/agents/ROSTER.md §3).
 *
 * These three values were designated by the operator on 2026-12-19, in answer to the Dec 2026
 * policy owner questions, and match the operator block already published on the operator's other
 * sites. They are facts supplied by the operator, not inferred (AGENTS.md §1.1). The contact email
 * is deliberately NOT here: it is deployment configuration (`PUBLIC_CONTACT_EMAIL`, read in
 * apps/web/src/components/routes.ts), so a page names it only when a build has it.
 */
export const operator = {
  legalName: 'Oak and Main Developers LLC',
  postalAddress: '1223 Cleveland Ave, Suite 200, San Diego, CA 92103, United States',
  governingLaw: 'the State of California, United States',
} as const
