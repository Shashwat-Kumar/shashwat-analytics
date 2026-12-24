# The Model Shutdown Check: holiday-leave edition

Free from readsigil.com. Available until Saturday 2 January 2027, 11:59 PM IST.

Several model IDs that may be written into your code, prompts, workflows or vendor tools have published shutdown dates in January 2027.

## Dates (checked on the providers' own pages, 24 December 2026)

| Shutdown date | Model IDs | Provider page |
| --- | --- | --- |
| 6 January 2027 | tts-1, tts-1-hd, gpt-4o-mini-tts (and dated snapshots) | OpenAI |
| 14 January 2027 | gpt-4o, gpt-4o-mini, gpt-4.1, gpt-4.1-mini (the snapshots listed on the page) | OpenAI |
| 22 January 2027 | claude-opus-4-5-20251101 | Anthropic |
| 30 January 2027 | gemini-3.1-flash-tts-preview, gemini-2.5-flash-preview-tts, gemini-2.5-pro-preview-tts | Google |

This is a selection, not the full list. Dates can change. Check the live pages:

- https://developers.openai.com/api/docs/deprecations
- https://platform.claude.com/docs/en/about-claude/model-deprecations
- https://ai.google.dev/gemini-api/docs/deprecations

These pages cover the providers' own APIs. If you reach a model through a cloud platform or a vendor's product, ask that platform or vendor for its schedule.

## The 8-line card

1. Systems that call a model (list them, including scripts and scheduled jobs):
2. Exact model ID each one sends:
3. Where the ID is set (code, config, prompt tool, vendor console):
4. Shutdown date, from the live page:
5. Replacement to test:
6. Test set we will compare old and new answers on (at least 20 real-shaped, synthetic cases):
7. What happens to the user if the call fails:
8. Named owner, and who covers while they are on leave:

## Find the IDs in your code

Run this from the top of a repository:

```
grep -rnIE "gpt-4o|gpt-4\.1|tts-1|claude-opus-4-5|gemini-3\.1-flash-tts-preview|gemini-2\.5-(flash|pro)-preview-tts" . --exclude-dir=.git --exclude-dir=node_modules
```

It is a starting point only. The patterns are broad (gpt-4o also matches other gpt-4o variants, so compare each hit with the provider's table). It will not see vendor consoles, environment variables set on servers, or prompt tools outside the repository. Request logs or usage reports show what is really being called.

## 20-minute team exercise

1. (5 min) Alone, each person writes which systems they believe call an affected model.
2. (5 min) Compare the lists. Any system named by only one person goes first.
3. (5 min) Run the search and check usage reports.
4. (5 min) Fill lines 7 and 8 for every hit.

## 5 prompts (use synthetic material only)

1. "Here is a synthetic config file. List every place a model ID is set and which ones are aliases or dated snapshots."
2. "Draft 20 synthetic test cases for a customer-query classifier, including 5 awkward ones, with the expected label for each."
3. "Here are answers from an old and a new model to the same synthetic inputs. List differences in format, refusals, length and facts."
4. "Write a 5-question note to a software vendor asking which model IDs their AI features use, when those shut down, and how we will be told about a change."
5. "Draft a one-page fallback plan for a workflow whose model call starts failing during a holiday."

Do not paste confidential, customer or institutional data into any public AI tool. This card names no institution, recommends no provider, and is not legal, regulatory or security advice.
