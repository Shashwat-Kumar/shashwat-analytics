# The First-Week Crypto Inventory Card: post-quantum edition

*A free item from the novelty shelf of The Signal, readsigil.com/novelty.html. Available until Friday 11 December 2026, 11:59 PM IST, then this file comes down.*

## Why this, this week

- **2 December 2026:** the NSA advised National Security System owners, operators and vendors to "immediately accelerate" the move to post-quantum cryptography (PQC), saying frontier AI companies had responsibly disclosed "recent discoveries that impact the security of some cryptographic systems currently in use". Its first listed action: inventory cryptographic dependencies, including public-key algorithms, digital signatures and firmware validation (nsa.gov press release, 2 December).
- **2 December 2026:** a joint statement from the Office of the National Cyber Director, NSA and CISA said the current assessment is that these AI advances "do not present an immediate and widespread threat" to that cryptography, but that industry and government should upgrade "expeditiously" (cisa.gov).
- **3 December 2026:** NIST said it remains confident in its PQC standards, told organisations to "aggressively accelerate" their planned transition, and said it will soon release a revised, more aggressive deprecation timeline for quantum-vulnerable algorithms (nist.gov).
- **3 December 2026:** New York DFS sent an industry letter asking regulated financial firms to review the NSA advisory, use their existing asset inventories to speed this up, revisit risk assessments, and ask third-party service providers what they are doing (dfs.ny.gov).

So: no "everything is broken today" headline, but every regulator above points to the same first step, which is knowing where your cryptography actually lives. This card is that first step, done in one sitting. It recommends no product, vendor or algorithm and is not security, legal or regulatory advice; follow your own firm's security team and the primary sources above.

## The hook, stated honestly

- **Loss aversion, with a time lag:** the NSA notes adversaries are already collecting encrypted data to decrypt later ("harvest now, decrypt later"). Data you send today can be lost years from now, so the loss is real even if nothing breaks this week.
- **Urgency that is real, not manufactured:** the deadline here is not ours. It is the week regulators started asking. A first-week answer looks very different from a "we have not started" answer.
- **Novelty bias, used on purpose:** the story is fresh, so attention is available now. In a month it will be a line item. Use the attention while it exists.

## Part 1. The inventory card (fill in alone first, 15 minutes)

For each row, write where it lives, who owns it, and one of: **Know** (we have it written down), **Think** (we believe so, nothing written), **Don't know**.

| # | Where cryptography lives | Where / owner | Know / Think / Don't know |
|---|---|---|---|
| 1 | Customer-facing web and mobile traffic (TLS, certificate pinning in apps) | | |
| 2 | Internal service-to-service traffic, VPN and remote access | | |
| 3 | Payment and card keys (HSMs, PIN, card and payment-message signing) | | |
| 4 | Digital signatures on documents, approvals and e-mandates | | |
| 5 | Code signing and software update channels | | |
| 6 | Firmware and hardware roots of trust in devices you cannot easily update (ATMs, POS, branch hardware, HSMs) | | |
| 7 | Long-lived sensitive data at rest and in backups (KYC files, account and loan records): how long must it stay confidential? | | |
| 8 | Third parties: cloud, core banking, payment processors, SaaS. Have we asked them about PQC readiness? | | |
| 9 | AI systems and agents: the keys, tokens and signed calls they use to reach models, data and other systems | | |
| 10 | Who owns the cryptographic inventory as a whole (one named person or team)? | | |

**Scoring:** count the **Don't know** answers. Zero to two is a starting inventory. Three or more is the finding for this week. Row 10 blank is the biggest finding of all.

## Part 2. The team version (20 minutes)

1. **(3 min) Alone first.** Each person fills in the Know / Think / Don't know column without talking.
2. **(5 min) Compare.** Where one person says Know and another says Don't know, that row goes on the list. Disagreement is the data.
3. **(4 min) The long-life question.** Which data we hold must stay confidential for ten years or more? That data is the "harvest now, decrypt later" exposure.
4. **(4 min) The hard-to-update question.** Which devices or systems could not take a new algorithm without replacing hardware? (The NSA singles out firmware signatures and hardware roots of trust.)
5. **(4 min) Three questions for third parties**, written down now: Do you have a cryptographic inventory for the service you provide us? What is your PQC transition plan and timeline? How will you tell us when algorithms change?

End with one named owner for the inventory and one date to review it after NIST publishes its revised timeline.

## Part 3. Five prompts (use with synthetic or public material only)

Do not paste real keys, certificates, system names, network details or customer data into any AI tool.

1. "Explain 'harvest now, decrypt later' to a bank board in five sentences, without jargon, and say what it does and does not mean for data we send today."
2. "Here is a fictional list of ten banking systems. For each, ask me three questions that would reveal where public-key cryptography is used."
3. "Draft a neutral, one-paragraph email asking a fictional vendor for its cryptographic inventory and post-quantum transition plan. No threats, no deadlines we cannot justify."
4. "List the ways an inventory exercise like this one can give false comfort, and one check against each."
5. "Summarise, in plain English, the difference between 'no immediate and widespread threat' and 'no need to act', using the 2 December joint statement as the example."

## Sources (primary)

- NSA, "NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems", 2 December 2026 (nsa.gov).
- ONCD, NSA and CISA, "Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities", 2 December 2026 (cisa.gov).
- NIST, "NIST Statement on Implications of Recent Research on Cryptographic Security", 3 December 2026 (nist.gov).
- New York DFS, Industry Letter, "Cybersecurity Advisory: Transitioning to Post-Quantum Cryptography", 3 December 2026 (dfs.ny.gov).

*Why it expires: it is a first-week snapshot. NIST has said a revised deprecation timeline is coming soon, and when it lands this card should be redone against it. After Friday 11 December it comes down.*
