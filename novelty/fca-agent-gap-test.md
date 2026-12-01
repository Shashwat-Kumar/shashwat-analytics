# The FCA Agent Gap Test: first-fortnight edition

*A free item from the novelty shelf of The Signal, readsigil.com/novelty.html. Available until Wednesday 9 December 2026, 11:59 PM IST, then this file comes down.*

On 30 November 2026 the UK Financial Conduct Authority published **"Personal AI agents: good practice and areas for improvement"**: early examples for financial services firms that interact with AI agents acting for consumers, and for the providers that build those agents.
Source: https://www.fca.org.uk/publications/good-and-poor-practice/personal-ai-agents

The FCA says the examples are "illustrative and non-exhaustive" and "do not create new requirements". This pack is a reading aid and a team exercise built on that page. It is not legal, regulatory or compliance advice, it is not about any particular institution, and your own compliance and legal teams come first. Quotes below are from the FCA page; check them against the source before you rely on them.

Not regulated by the FCA? The questions still work as a gap test for any bank, NBFC, insurer or fintech that agents will start knocking on.

---

## How to use it (30 minutes, 3 to 6 people)

1. **5 min, alone.** Everyone scores the 12 questions in Part 1 on their own: Green (we could show evidence today), Amber (we have a view but no evidence), Red (we have not decided), or ? (I don't know). Don't discuss yet.
2. **10 min, together.** Read out scores question by question. Spend time only where people disagree or anyone said "?". A split score is the finding.
3. **10 min.** Walk the six "areas for improvement" in Part 2 and ask, for each: could a fair outsider say this about us today?
4. **5 min, close.** Leave with exactly three lines: the three biggest gaps, one named owner each, and a date for the first step.

Use only synthetic or redacted material with any AI assistant (Part 4).

---

## Part 1: the 12-question gap test (for firms agents will interact with)

Each question maps to a heading in section 3.1 of the FCA page.

**A. Knowing when an agent is there**

1. **Agent or customer?** Can our channels tell whether we are dealing directly with a consumer or with an AI agent acting for them? (The FCA: firms "consider and establish arrangements to show whether they're interacting directly with a consumer or with an AI agent".)
2. **Which agents, and how do we confirm authority?** Have we decided which agents we will interact with, how we identify them and how we confirm their authority?
3. **When do we say no?** Do we have an agreed approach for when we will *not* let an agent access a customer's information or act for them, and is it consistent with our legal obligations around regulated account information and payment initiation services?
4. **The agent we can't see.** How do we manage the risk of unidentified or misused agent activity? (The FCA notes some firms detect unusual patterns, "for example, a high volume of actions in rapid succession", with thresholds for intervention, escalation or restricting access.)

**B. Mandate and consent**

5. **What do we check before engaging?** Do we have clear, consistent standards for the information we check before engaging with an agent? The FCA's possible steps include "time-limited permissions, limits on actions or transactions, and active consumer approval for specified actions".
6. **Can we reconstruct it later?** Where possible, do we record an agent's identity, authority and actions for traceability?
7. **Payments consent.** For payments, are we confident the customer consented to the transaction, and do we apply strong customer authentication where there is evidence the customer does not, or would not, consent?

**C. What agents may do**

8. **The allowed-actions list.** Have we agreed which services and functions agents may access (for example, accepting instructions or payments instructed by an agent), with controls for the risks and liabilities?
9. **Same duties, new journey.** Have we assessed the end-to-end journey with an agent in it against our existing duties? The FCA names the Consumer Duty, SM&CR, the advice perimeter and suitability, the Payment Services Regulations including SCA, and financial crime expectations.
10. **Do customers know our approach?** Do we tell customers, clearly, what agents can and can't do with us and where they will have to step in themselves?

**D. Ownership and defences**

11. **One named senior owner.** Is senior management responsibility for how agents interact with our business documented, with escalation arrangements?
12. **Manipulation and fraud.** Have we assessed how agents could be influenced by content in our own systems (so compromised content can't push an agent into unintended actions), and do we test and monitor guardrails against agent-enabled fraud?

---

## Part 2: the red list (section 3.2, "areas for improvement")

Read each one as something you could lose: the protection, the audit trail or the customer outcome that goes missing if this is true of you.

1. **Treating the agent as a transfer of responsibility.** Assuming that because an agent is involved, the firm "no longer" has obligations to the consumer.
2. **Letting agents connect without controls.** No eligibility or blocking criteria, and no check that the agent has a mandate to act for the customer.
3. **Letting agents pay without thinking about consent.** Including not applying SCA where there is evidence the customer does not, or would not, consent.
4. **No plan for when it goes wrong.** No provisions for liability, redress or disputes, and no monitoring of the outcomes customers actually get.
5. **Agents that skip the safeguards.** Journeys where an agent can bypass warnings, disclosures, positive frictions or other safeguards without the consumer engaging with them.
6. **Agents holding the customer's security credentials.** Allowing access or payments using credentials obtained from the customer rather than through secure, regulated means such as open banking.

---

## Part 3: if you build or partner on an agent (section 2.1, providers)

1. Have we assessed every activity the agent can carry out, and whether any of it is regulated (for example payment initiation, account information or advice), and are we or our partner authorised for it?
2. Can a consumer see what the agent may access, when it acts without asking, when it needs more consent and when its permissions expire, and revoke that consent easily, including mid-task?
3. Have we assessed whether shortlists, rankings, summaries or "prompts to proceed" could amount to financial promotions?
4. Do we disclose limits, risks and who is liable if the agent acts incorrectly, and have we user-tested those disclosures?
5. Does the agent use regulated access routes (such as open banking) rather than asking for logins or passwords, and can we suspend or restrict it quickly when it acts outside its mandate?
6. Can agentic interactions be reconstructed afterwards, and do we monitor for misuse before extending the agent's capabilities?

---

## Part 4: five prompts (synthetic or redacted material only)

**1. Map a journey.** "Here is a synthetic customer journey for [making a payment / changing an address / applying for a card] at a fictional bank. Mark every step where an AI agent acting for the customer could appear, and for each step say which of these checks would apply: agent or customer, authority confirmed, mandate limits, active consumer approval, traceability record, SCA. Flag steps where none applies."

**2. Steelman the outsider.** "Act as a sceptical external reviewer. Using only these six poor-practice descriptions [paste Part 2] and this synthetic description of our agent approach [paste], write the three sentences most likely to appear in a critical review of us, and the evidence that would rebut each."

**3. Find the skipped safeguard.** "List every warning, disclosure, confirmation and cooling-off step in this synthetic journey. For each, explain how an AI agent could complete the journey without the customer ever seeing it, and suggest one design change that keeps the customer in the loop."

**4. Draft the customer line.** "Draft a plain-English, 80-word explanation for customers of what AI agents can and can't do with a fictional bank, where the customer must act themselves, and where to get help. No legal jargon, no promises we can't verify."

**5. The 2 AM pattern.** "Here is a synthetic log of account actions. Suggest three simple rules that would flag possible agent activity (for example, many actions in rapid succession), the threshold for each, and what the first responder should do: watch, slow down, step up authentication, or restrict."

Check every output against the FCA page and your own policies. A model can draft; it can't tell you what your obligations are.

---

## Why this expires

This is a first-reading snapshot of a page the FCA says is "new" and "fast-evolving" and will be extended "over time". The useful moment for a team gap test is the first fortnight, before the page is buried under commentary and year-end work. After Wednesday 9 December 2026 this pack comes down.
