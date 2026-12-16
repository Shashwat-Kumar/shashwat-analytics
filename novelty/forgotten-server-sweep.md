# The Forgotten-Server Sweep: before-the-freeze edition

*A free item from the novelty shelf of The Signal, readsigil.com/novelty.html. Available until Thursday 24 December 2026, 11:59 PM IST, then this file comes down.*

## Why this, this week

- **15 December 2026:** cyber security company Group-IB published *Heist on Autopilot*, a report on AI-driven attacks on financial organisations. It found evidence of AI-driven intrusions reaching 54 financial organisations between August and early December 2026, compared with one in the first half of the year. Since September it identified intrusions reaching ten banks and 16 payment companies, of which six banks and nine payment companies were confirmed as compromised (as reported by The Paypers and IANS, 15 December 2026).
- In one investigation, an AI agent spent **54 hours** inside a financial company, writing more than 2,000 attack templates and about 400 scripts and reaching 15.6 million records.
- The report's point is not new techniques. As The Paypers summarises it, AI has "removed the effort of exploiting known weaknesses": unpatched devices, forgotten servers, accounts without MFA, poorly secured payment credentials. In one case an operator attacked ten companies in two weeks for USD 700 to 1,500 in computing costs.
- Group-IB also counted 12,491 internet-facing servers running AI attack frameworks, up 86% in a month (several of those tools are also used for legitimate penetration testing).

Many teams freeze changes in the last week of December and run on a holiday roster. Whatever is exposed on the day the freeze starts stays exposed until January. This card asks for one 30-minute sweep before that date.

## The hook, stated honestly

- **Present bias ("we'll get to it in Q1"):** every team has a short list of things it has meant to switch off. One expert quoted by IANS put it this way: the gaps you have been meaning to get to "are now being tested in full, at machine speed". The sweep makes you write that list down and put a date on each line that falls before the freeze.
- **Loss aversion, aimed at debt you already carry:** another expert quoted by IANS described AI as helping attackers "collect" on technical debt organisations have ignored. The sweep frames each forgotten item as something you already owe, not a new project.
- **Real urgency:** the change freeze and holiday roster are fixed dates on your own calendar. Nothing here is a countdown we invented.

This card is not about any named institution, recommends no product or vendor, and is not legal, regulatory or security advice. Your regulator's directions, your CISO and your own change process come first. Do not scan or test anything you are not authorised to test.

## The Sweep (fill in, one page)

Fill it in alone first, then compare with a colleague. Where your lists differ, that is the finding.

1. **The list we already have:** the three things you have personally meant to switch off, patch or rotate for more than a month. Write them before reading the rest.
2. **Everything internet-facing:** do we have a current list of every internet-facing app, API, admin panel and VPN device, and when was it last checked against reality (not against the CMDB)?
3. **Test and demo servers:** any UAT, demo, pilot or vendor-trial server still running, and whether it can reach live systems or holds copies of real data.
4. **Accounts without MFA:** service, vendor, admin and "temporary" accounts that still log in with a password alone.
5. **Keys in the open:** API keys, payment credentials or tokens in code repositories, config files, tickets, chat or shared drives. Has anyone scanned the repos for secrets this quarter?
6. **Payment keys with no ceiling:** which payment or payout credentials could move money with no per-hour or per-day loss limit that stops payouts automatically, without anyone having to make a call?
7. **Where the keys can be used from:** can each payment credential be used only from our own servers, and how long does it live before it expires?
8. **Cyber and fraud on one alert:** would the security team and the fraud team see the same strange night from the same alert, or compare notes the next morning?
9. **Behaviour, not just signatures:** would anything fire if one identity created hundreds of new scripts or touched millions of records in a weekend?
10. **Freeze date and owners:** the date changes freeze, the owner and date for each item from line 1 to 9, and the one person who decides what gets switched off before the freeze. Review date for this card: ____________.

## The 30-minute version (for bank, NBFC, payments and fintech teams)

Use your own internal lists. Do not paste real hostnames, keys, IP addresses or customer data into any AI tool.

- **Minutes 0–5:** everyone writes line 1 alone. No discussion yet.
- **Minutes 5–15:** read the lists aloud and merge them. Count how many items appear on more than one person's list; those are the ones everybody knows about and nobody owns.
- **Minutes 15–25:** walk lines 2 to 9 against the merged list. For each line, the answer is "yes, checked on [date]", "no" or "don't know". Treat "don't know" as "no".
- **Minutes 25–30:** pick the items that can be switched off, rotated or given a loss limit before the freeze. Give each one owner and a date. Anything that cannot be fixed before the freeze gets a named person watching it on the holiday roster.

The useful output is the list from line 1: the debt everyone already knew about.

## Five prompts for synthetic material

Use these with an AI assistant your organisation has approved. They ask for synthetic material only.

1. "Turn this one-page sweep into ten yes/no questions a team lead can ask in a 10-minute stand-up before a year-end change freeze."
2. "Write a synthetic, fictional inventory of 15 internet-facing assets for a small payments company, including a few forgotten test servers and stale vendor accounts, so a team can practise spotting what to switch off. No real company names, hostnames or IP addresses."
3. "Draft a short, neutral email from a team lead to system owners asking them to confirm, by a date before the change freeze, whether each listed server is still needed. Leave blanks for names and dates."
4. "Explain to a non-technical manager, in under 150 words, why a payment credential with an automatic per-day loss limit is safer than one without, without describing any attack technique."
5. "List the questions a small lender should ask its software vendors before the holidays about test environments, shared credentials and MFA on vendor accounts. Keep it neutral and non-accusatory."

## Pairs with

The First-Hour Card (on the same shelf until Wednesday 23 December) covers what to do once something has started. This sweep is the half before that: closing what you already know is open.

## Why it expires

It is a snapshot of one report and one week, ahead of the year-end change freeze. After Thursday 24 December 2026 it comes down.

*Sources: Group-IB, Heist on Autopilot (December 2026), as reported by The Paypers ("Group-IB finds AI agents behind rising attacks on financial firms", 15 December 2026) and IANS ("AI Agent Spent 54 Hours Inside Financial Firm, Reached 15.6 Million Records", 15 December 2026). Figures are as reported and may be revised.*
