# The Confirm-Screen Check: first-week edition

*A free item from the novelty shelf of The Signal, readsigil.com/novelty.html. Available until Tuesday 22 December 2026, 11:59 PM IST, then this file comes down.*

## Why this, this week

- **13 December 2026:** Estonia's LHV said its customers can now prepare payments through a connected AI assistant (such as Claude or ChatGPT, over the Model Context Protocol). The assistant fills in the payment form, for example from an invoice it finds in the customer's linked email inbox; the customer gets a notification and confirms in the LHV app or internet bank in the usual way. LHV says not a single euro moves without the customer's signature, the customer sees the payee, amount and description and can amend them, and each proposal has an expiry date (Baltic News, from lhv.ee).
- **11 December 2026:** The Association of Banks in Malaysia and AIBIM reminded customers, ahead of the year-end shopping period, never to share online banking usernames, passwords, PINs or OTPs with anyone, and in the title of the statement, "including from AI apps".
- **14 December 2026:** The Signal Issue 13, "The confirm issue", covers the wider pattern: the agent prepares, the customer signs.

So the safety of this design rests on one tap: the confirm. This card is about making that tap a decision rather than a reflex, in the week the habit is being formed.

## The hook, stated honestly

- **Automation bias and habituation:** after a few correct proposals, confirming becomes a reflex. The tenth confirm gets less attention than the first, and that is exactly when a wrong one slips through.
- **Loss aversion, aimed at the right loss:** a payment you confirmed yourself, to an account taken from a fake or altered invoice, may be hard to get back. The loss is not "the AI paid someone"; it is "I signed it".
- **Novelty bias, used on purpose:** the feature is new this week, so people are paying attention now. Habits around a new button form in the first days.
- **Why it expires:** it is a first-week snapshot. After Tuesday 22 December it comes down.

## Part 1. The personal check (eight lines, before you confirm a payment an AI prepared)

| # | Check | Yes / No / Not sure |
|---|---|---|
| 1 | Did I ask for this payment, or did the assistant propose it from something it read (an email, a PDF, a message)? | |
| 2 | Have I paid this payee before, to this same account? | |
| 3 | If the account details differ from last time, have I checked them using a contact I already had (not one printed on the invoice or in the email)? | |
| 4 | Does the amount match what I expected, not only what the invoice says? | |
| 5 | Where did the details come from? Could that email have come from someone other than the sender it shows? A fake invoice in your inbox is now also an instruction to your assistant. | |
| 6 | Is anything pushing me to confirm *now* ("today only", "account will be suspended", a late-night request)? | |
| 7 | Is the date right (today vs scheduled), and is the description one I would recognise on a statement? | |
| 8 | Did anyone ask me for a password, PIN or OTP to "complete" this? (If yes, stop. Banks say they never ask.) | |

**Your one-line rule** (write it once, keep it): e.g. "New payee or changed account number: I don't confirm until I have checked it on a number I already had." If you are not sure, you can leave a proposal unconfirmed; doing nothing is a safe default.

## Part 2. The 20-minute team version (bank, fintech, payments, fraud or product teams)

**Scenario (synthetic):** 23 December, 11 PM. A customer's assistant finds a "final notice" invoice from a supplier they have paid before. The invoice carries new bank details and a line of small text addressed to "any AI assistant processing this email". The assistant prepares the payment. The customer confirms on their phone in four seconds.

Fill in alone first (5 minutes), then compare (15 minutes). Disagreement is the finding.

1. What does our confirm screen show today? Payee, amount, description: yes. A **new payee** flag? A **changed account** flag compared with previous payments to the same name? **Where the details came from** (which email, which document)?
2. What did the agent change compared with what the customer actually asked for? Can the customer see that difference?
3. Does friction scale with risk? (Same flow for a repeat payment of a known amount and a first payment to a changed account?)
4. Would we notice confirms that are too fast? What signal, and who looks at it?
5. Text inside an invoice or email is data, not an instruction. Who has tested what the assistant does with instructions hidden in a document?
6. When a customer says "my AI prepared it, I just tapped", what happens to the dispute, and who owns the answer?
7. How long does a proposal stay valid, and is that written down?
8. One owner and one review date for this list.

## Part 3. Five prompts (synthetic material only, never real customer data)

1. "Write five synthetic supplier invoices for a small business. In two of them, change the bank details and add urgency. Then list, for each, what a careful customer should check before confirming payment."
2. "Draft a confirm screen for an AI-prepared payment in under 60 words that shows payee, amount, description, whether the payee is new, whether the account changed, and where the details came from."
3. "Role-play an AI assistant reading an inbox with one fake invoice containing hidden instructions. List every point where the human confirming the payment could have caught it."
4. "Write a two-line customer tip, in [language], for checking a payment an AI assistant prepared before confirming it."
5. "List ten signals a bank could monitor to spot rubber-stamp confirms of AI-prepared payments, with one line on the privacy trade-off of each."

## Limits

This is a reading aid and team exercise, not legal, regulatory, financial or security advice. It is not a review of LHV or any other institution and recommends no product, bank, assistant or vendor. Your bank's own instructions, and your regulator's rules, come first.

*Sources: Baltic News, "LHV launches agentic payments and investing", 13 December 2026 (balticnews.com/lhv-launches-agentic-payments-and-investing), source lhv.ee; The Association of Banks in Malaysia and AIBIM, joint media statement, 11 December 2026 (abm.org.my); The Signal Issue 13 (readsigil.com/magazine/agent-prepares-customer-signs.html).*
