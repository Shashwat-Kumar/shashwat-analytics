# The Unattended Agent Check: holiday-leave edition

*A free item from the novelty shelf of The Signal, readsigil.com/novelty.html. Available until Tuesday 29 December 2026, 11:59 PM IST, then this file comes down.*

## Why this, this week

- **21 December 2026:** Capital Brief reported warnings from cybersecurity experts who work with global banks — including DTEX co-founder Mohan Koo, whose firm works with 10 of the world's 25 largest banks — that while institutions spend heavily defending against AI-enabled external cyberattacks, a sharper risk may sit inside the building: well-meaning staff deploying internal AI agents for non-malicious routine tasks that then go off script when teams stop keeping tabs on them.
- **18 December 2026:** FinTech Global cited American Bankers Association figures showing U.S. bank AI adoption nearly tripled in two years, from **15.2% in 2024 to 43.6% in 2026**, noting that examiners now expect every AI action to leave a clear, repeatable audit trail.

In the final ten days of December, many teams switch to skeleton holiday cover while internal automations, scheduled scripts and AI helpers keep running. This card is an eight-line pre-leave check to run before out-of-office replies go on.

## The hook, stated honestly

- **Automation complacency and diffusion of responsibility:** "It ran fine all November, and someone on the holiday rota is watching it." When a workflow runs quietly in the background, everyone assumes someone else owns the pause switch.
- **Optimism bias ("it's just an internal helper"):** treating a non-malicious, staff-built agent as low-risk compared to an external attacker, even when it holds live credentials, reads sensitive folders or posts to shared channels.
- **Pre-commitment before out-of-office:** writing down the exact permission boundary, log location and named human kill-switch owner *before* leave starts — and pausing any non-essential workflow that nobody will actively monitor.
- **Real timing:** timed for the Christmas and year-end leave week, when skeleton teams inherit running automations.

This card is not about any named institution, recommends no product, vendor or platform, and is not legal, regulatory or security advice.

## The Card (fill in for one internal AI agent or workflow, one page)

Pick one internal AI agent, scheduled assistant or automated workflow your team currently runs. Fill this in before holiday leave begins.

1. **Workflow name and trigger:** what does it do, and what sets it off (schedule, email, ticket, webhook)? ____________
2. **Read/write boundary:** what systems, folders, databases or channels can it **read**, and which can it **write to or trigger**? Read: ____________ Write: ____________
3. **Credential and identity scope:** does it run under a dedicated service account with least privilege, or under a personal login/shared key? ____________
4. **Where the audit trail lives:** if an examiner or incident responder asks on 2 January what this agent did on 26 December, exact link/location of its action log: ____________
5. **What "off script" looks like:** name two specific outputs or behaviours that mean this agent must be paused immediately (e.g. unexpected external call, high volume, touching out-of-scope records): ____________
6. **Holiday kill-switch owner:** the one named person on shift between 22 and 29 December who has both the permission and the tested steps to pause it: ____________
7. **Holiday decision (circle one):** **Run with named cover** / **Read-only mode** / **Pause until January**
8. **January review date:** ____________ (check logs and decide whether permissions should be tightened)

**The test:** if lines 4 and 6 are blank — nobody knows where the log is, and nobody on the holiday rota can pause it — switch it to **Pause until January** before you close your laptop.

## The 15-minute handover exercise (for AI, data, ops and risk teams)

Use synthetic or anonymised workflow descriptions only. Do not paste confidential bank data, live credentials or internal system architecture into any external AI tool.

- **Minutes 0–4: Inventory alone.** Every team member lists every scheduled AI helper, prompt pipeline or internal agent they set up or rely on — including "small" personal or team automations.
- **Minutes 4–8: Spot the orphan.** Flag any workflow whose creator is on leave next week or whose output feeds another team's dashboard or inbox.
- **Minutes 8–12: Fill in lines 2, 4, 5 and 6** for the highest-privilege workflow on the list. Verify that the named holiday cover actually knows how to pause it.
- **Minutes 12–15: Decide.** Put non-essential automations on pause for the holiday week; hand over the completed card for the ones that stay live.

## Five prompts (for synthetic material only)

Do not paste confidential institutional data, real customer records, credentials or internal logs into any public AI tool.

1. "Here is a synthetic description of an internal AI agent that drafts weekly operational summaries and posts them to a team channel [paste fictional description]. List five realistic ways it could go 'off script' during a low-staffing holiday week without any malicious attacker involved."
2. "Draft a plain-language 6-line 'Holiday Kill-Switch Runbook' template that a skeleton-staff cover person can follow in under two minutes to pause an internal AI workflow and verify it stopped."
3. "Act as a bank examiner reviewing an internal AI workflow that ran over a holiday period. List the four audit-trail fields you expect to see for every automated action (inputs, model/version, tool calls, human sign-off)."
4. "Write a short, constructive 4-sentence message a team lead can send before holiday leave asking staff to pause non-essential personal AI automations until January, framing it as good operational hygiene rather than blame."
5. "Compare two ways of handling an internal AI helper over a 7-day holiday freeze — 'run unattended with alerts' versus 'pause and batch-run on 2 January' — in a simple 4-row decision table based on business impact and reversibility."

## Pairs with

The First-Hour Card (on the same shelf until Wednesday 23 December) covers what to do in the first hour after an incident hits on a holiday shift. This card is the preventive twin: making sure your own internal AI helpers do not quietly create one while everyone is away.

## Why it expires

It is tied to the Christmas and year-end holiday-leave week. After Tuesday 29 December 2026 it comes down.

*Sources: Capital Brief, "The biggest AI threat to banks could come from within", 21 December 2026; FinTech Global, "Banks tripled AI use, but can examiners trust it?", 18 December 2026 (citing American Bankers Association adoption figures: 15.2% in 2024 to 43.6% in 2026). Figures are as reported and may be revised.*
