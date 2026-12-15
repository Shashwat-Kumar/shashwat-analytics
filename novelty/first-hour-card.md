# The First-Hour Card: holiday-shift edition

*A free item from the novelty shelf of The Signal, readsigil.com/novelty.html. Available until Wednesday 23 December 2026, 11:59 PM IST, then this file comes down.*

## Why this, this week

- **13 December 2026:** Delhi Police's IFSO unit said it had arrested 41 people in seven cases in which gangs took about ₹84 crore from seven NBFCs through 1,753 unauthorised transactions; about ₹27 crore has been frozen or placed under lien. In the largest case, ₹41.27 crore left one NBFC's bank account in 121 transactions between 08:55 AM and 12:27 PM on 16 November 2026; 38 per cent of it has been frozen (Delhi Police IFSO press release, 13 December 2026, delhipolice.gov.in).
- The same release lists what investigators found: internet-facing apps and APIs out of date or open to the public, test (UAT) servers sharing credentials with live systems, API keys in code and plain text, applications running as root, payment APIs that trusted any valid credential and skipped sanction, beneficiary and limit checks, no monitoring of API calls or payouts, and fraud found only in next-day reconciliation. CSIRT-Fin linked the attacker infrastructure to an open-source, AI-driven attack tool that automates every stage. Where active monitoring existed, the release says, the activity was noticed and stopped immediately.
- Its last line of advice: **act within the first hour**. Suspend the payment API, alert the bank, call 1930, report to CERT-In and the police, and keep the logs, "because the first hour decides how much money can be frozen".

The second half of December is when many teams run on a holiday roster. The release notes that accounts can be emptied within hours, often overnight. This card asks one question before the roster starts: if it began at 08:55 tomorrow, or at 2 AM on the 26th, who would know by 09:55, and who could stop it?

## The hook, stated honestly

- **Optimism bias ("we'd notice"):** almost every team believes it would spot hundreds of unusual payouts quickly. The release says most victims did not monitor payouts and learned from the next day's statement. The exercise below makes you write down your real time-to-notice before discussing it.
- **Loss aversion, with a clock on it:** the loss is not abstract. Money that has moved through a few layers of mule accounts is much harder to freeze than money stopped in the first hour.
- **Real urgency:** the holiday roster is a fixed date on your own calendar. Fix the gaps before it starts, not during it.

This card is not about any named institution, recommends no product or vendor, and is not legal, regulatory or security advice. Your regulator's directions, your CISO and your bank's instructions come first.

## The First-Hour Card (fill in, one page)

Fill it in alone first, then compare with a colleague. Where your answers differ, that is the finding.

1. **Time-to-notice, honestly:** if 100 unusual payouts started now, how would we first find out, and how long would it take? (Real-time alert / someone looks at a dashboard / next-day reconciliation / the bank calls us.)
2. **Who gets the alert:** at least two named people, outside office hours, on the holiday roster dates. Phone numbers written here, not only in an app.
3. **What triggers an alert:** limits on bulk and night-time payouts; a jump in payment-API calls; new beneficiaries; payouts with no matching sanctioned loan record; new admin users; a server talking to a new internet address.
4. **Who can switch it off:** the one role allowed to suspend the payment API or payouts without a meeting, and their deputy. Written steps, and the date they were last tested.
5. **The bank call:** the number at our bank(s) for an urgent freeze or lien request, written somewhere other than the banking app, and who makes the call.
6. **Report:** who calls 1930, who reports to CERT-In (incident@cert-in.org.in) and the police, and within what time. Check your own obligations; CERT-In's April 2022 directions set a six-hour window for reporting specified incidents.
7. **Keep the evidence:** who preserves logs (API, database, payout, server) and where, before anyone "cleans up".
8. **Keys and test servers:** where our API keys and payment credentials actually live today, and whether any test or UAT server can reach live systems or the internet.
9. **The vendor question:** if our platform provider were hit, would we hear from them, and who else runs on the same platform?
10. **Holiday roster:** dates, names and the one person who decides. Review date for this card: ____________.

## The 20-minute version (for NBFC, fintech and bank teams)

Use a synthetic timeline. Do not use real customer or account data.

- **Minutes 0–3:** everyone writes their answer to line 1 alone. No discussion yet.
- **Minutes 3–10:** read out a synthetic timeline: 08:55 first unusual payout; 09:10 thirty payouts to new beneficiaries; 09:40 payment-API calls at ten times normal; 10:30 a staff member notices the balance looks low; 12:27 last payout; next morning, reconciliation. At each timestamp, ask: does anything we have today fire here? Who sees it?
- **Minutes 10–16:** at the first timestamp where someone would act, walk through lines 4 to 7: who switches off, who calls the bank, who reports, who keeps the logs. Note every "I think" and "probably".
- **Minutes 16–20:** pick the three biggest gaps and give each one owner and a date before the holiday roster starts.

The useful output is the gap between the time-to-notice people wrote alone and the one the timeline showed.

## Five prompts for synthetic material

Use these with an AI assistant your organisation has approved. They ask for synthetic material only.

1. "Write a synthetic, minute-by-minute timeline of an overnight burst of unauthorised payouts from a small lender's payout system, with plausible signals an alert could catch at each step. No real company names, no real account numbers, and no attack techniques."
2. "Turn this one-page First-Hour Card into ten yes/no questions a team lead can ask in a five-minute stand-up before a holiday roster starts."
3. "Draft a one-paragraph, plain-English instruction for an on-call person: what to do in the first 15 minutes if payouts look wrong, in order, with blanks for our phone numbers."
4. "List the questions a small lender should ask its software platform provider about how it would notify clients of a security incident. Keep it neutral and non-accusatory."
5. "Write a synthetic post-incident note for a training exercise, in which a team discovers fraud from next-day reconciliation, and list three things that would have shortened time-to-notice."

## Why it expires

It is a snapshot of one week's news, ahead of the year-end holiday roster. After Wednesday 23 December 2026 it comes down.

*Source: Delhi Police IFSO press release, 13 December 2026 (delhipolice.gov.in). Figures are as reported by Delhi Police and may change as the investigation continues.*
