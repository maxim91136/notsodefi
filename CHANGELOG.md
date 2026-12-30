# Changelog

All notable changes to the NotSoDeFi.com Framework.

## [Unreleased]

### Added
- Objections: a new one, whether this is just resilience.
- Calculator: a listed coin now shows how it is secured, with the source (read on 30 December 2026), and the AI prompt takes it along. The choice by hand stays only for other names, with "something else or a hybrid" and "not sure". No rule, value or figure changes.

### Changed
- Wording pass over the German texts (and the same places in English). Where the site said that people are always involved, it now says that someone always makes the start, human or AI. No rule, value or figure changes.
- The German objections page is rewritten in short spoken sentences.

### Fixed
- Objections: emptying a field in the calculator does not show the result without that criterion, because unknown counts as the worst value. The text now says to change one value.
- "What's new" was missing the entry for model 2.0.

## [4.0.0] - 2026-12-29

### Changed
- Model 2.0. There is no total score any more. Each network has three figures side by side, each as a range: Today (who can steer the running network), Launch (at most 9) and Rule fidelity (all interventions, and again with balance or chain interventions of the last ten years only). Ranges of 1.3 and 2.0 cannot be compared directly; 1.3 stays readable in full.
- Unknown counts like the worst case. Launch rates possible advantages of the creators: same time, same conditions.
- Project pages: a stress test per network (special rights, block production, way out, incidents, large holdings) and sourced notes on who decides who the maintainers are (not part of any score).
- Methodology, objections, calculator, finder, AI prompt, badges, preview images and scores.json follow model 2.0.
- Wording on several pages narrowed to what the sources say.

### Fixed
- 29 December 2026: Bitcoin and Bitcoin Cash, C2: about one million coins are 4.967% of today's supply (20,130,848 BTC, Coin Metrics, 27 December 2026), not 5.5%. No range or score changes; the share of runs in which Bitcoin is ahead of every other network moves from 99.1% to 99.5%.
- 28 December 2026: Bitcoin Cash, B6: 12 planned hard forks since launch, not 13. The upgrade of May 2021 changed only relay rules (Bitcoin Cash Node chain parameters). The value moves from 4.01 to 4.10. No range changes.
- 28 December 2026: Ethereum, C3: the reason named miners; it now names validators. No value changes.

### Changed
- Objections: new entry on Fairness looking at the start, with one documented case and two studies that point the other way. C1, C2 and the methodology say that the first distribution is counted and that today's holdings are not measured.
- Wording on the pages for known problems and for common terms made plainer. No rule, weight or score changes.

### Changed
- Start page: the sentence on research says what research does, without limiting whom it is for. No rule or score changes.

### Changed
- Methodology: the reason for counting Fairness says that the model is meant for any project, not only the eight rated here, and that an early allocation can give lasting influence. No rule, weight or score changes.

### Fixed
- Wording after model 1.3: the contents list of the methodology page said “What 1.2 changes”; the page called the test behind 1.3 “independent” while stating elsewhere that there is no independent review; the answer on the 10 did not name B1; the label of the top band of A3 named a 70% condition the rule does not apply. News entry for 1.3 added. No rule or score changes.

### Model 1.3 (rules of 28 December 2026)
- B1 starts at 9 instead of 10 and counts the strongest single organisation or closed group; levers of separate groups are not added up. The count reaches down to 3, and in the range B1 never goes above 9. Every network moves down by one in B1; Kaspa stays at 8.
- A4 and A5: the rule that left out a hosting company with more than half of all nodes is dropped. A4 counts all real nodes; in A5 the largest single company counts at most as much as all others together. No value changes through this. Monero now leaves out exactly the nodes its measurement marks as spy nodes (A4 54, A5 3,034).
- Shared early history is drawn together in the range: Bitcoin Cash takes the reading of C1 and C2 drawn for Bitcoin, Ethereum Classic the reading of C2 drawn for Ethereum.
- Pool and staking shares are shown with all counted shares. Measured again: Ethereum A2 65 (data of 11 December), Monero A2 99 (27 December).
- Ranges 1.2 → 1.3: Bitcoin 6.2–7.5 → 6.1–7.4, Dogecoin 5.4–6.5 → 5.3–6.4, Monero 5.1–6.4 → 5.1–6.3, Ethereum 5.1–6.3 → 5.0–6.4, Litecoin 5.1–6.3 → 5.0–6.1, Kaspa 4.6–5.9 (unchanged), Bitcoin Cash 4.6–5.8 → 4.5–5.8, Ethereum Classic 4.4–5.5 → 4.3–5.4.
- Model 1.2 stays readable in full under /methodology/v1-2 and as /scores-1.2.json; recompute.mjs recalculates 1.0 to 1.3. The highest possible total is now 9.6.

### Fixed
- Calculator: a link to a variant of a rated network now says which network it started from. Without it the second readings of the unchanged values were lost, and whoever opened the link could see a different range than the one shared (example: Bitcoin with B1 one point lower, 6.1–7.4 shared, 6.1–7.0 opened). Links from before still open as they did. Values with more than four decimals are no longer dropped from links. No rule or score changes.

### Changed
- Objections page: the answers on overlapping ranges and on three versions in two days say their point first. No rule or score changes.
- Objections page: the answer on the eight networks names the reason for the selection, and the page states its goal at the top.

### Changed
- Objections page: headings worded the way a critic would say them; three objections added (overlapping ranges, the choice of the eight networks, three versions in two days); gaps named more fully. Existing links unchanged; no rule or score changes.

### Fixed
- Wording on the start page and the objections page: a scale makes a judgement “more precise”, not “precise”. No rule or score changes.

### Changed
- Start page: one sentence next to the scale argument, on whom the score is for. No rule or score changes.
- Every network is marked “Proof of Work” or “Proof of Stake”, with a sentence on where power lies there; the objection on comparing the two is answered in more detail. No rule or score changes.

### Model 1.2 (rules of 27 December 2026)
- “N/A” is split into “does not apply” (only with a source) and “unknown”. Neither is counted: what is unknown brings no points and costs none. Every project page says how many of the criteria that apply are known. Where only bounds are documented, all of them go into the range and the single score is the average of their points.
- A1 and A2 always use the same reading of the shares in a run. B1 (three levers), B2 (people who took code into the most used program within twelve months, by heads and by effective number) and B3 (trademark and main website) are counted by fixed rules. C1 and C2 count only what was demonstrably done, the founders’ own mining included.
- Formula, weights, the bands of the counted values and the calculation of the range are unchanged. Model 1.1 stays readable as /scores-1.1.json; recompute.mjs recalculates 1.0, 1.1 and 1.2.
- Ranges 1.1 → 1.2: Bitcoin 6.3–7.6 → 6.2–7.5, Dogecoin 5.5–6.7 → 5.4–6.5, Litecoin 5.2–6.4 → 5.1–6.3, Ethereum 5.2–6.3 → 5.1–6.3, Monero 5.5–6.7 → 5.1–6.4, Kaspa 4.3–5.7 → 4.6–5.9, Bitcoin Cash 4.4–5.7 → 4.6–5.8, Ethereum Classic 4.3–5.4 → 4.4–5.5. The reason for every value is on the project pages. B2 of Ethereum and Kaspa rests on samples and says so.
- Calculator: “unknown” and “does not apply” can be chosen, and B2 can be entered as a number of people or as merges per person. AI prompt (EN and DE) follows the new rules.

### Added
- Methodology rewritten for model 1.1 (EN and DE): every general rule and all 14 criteria with how they are counted, table, reason, worked example and what stays open. New pages: all versions with what changed and why (/methodology/versions) and the full wording, values and results of 0.2, 0.3 and 1.0 (/methodology/v0-2, v0-3, v1-0). No rule or score changes.
- Page “Objections and answers” (/objections, EN and DE) with the strongest objections to the approach and to model 1.1, and a short note on top of the start page: without a scale there is no answer to “how decentralized?”. Each objection gives the answer first, then what stays open, and has its own link. No rule or score changes.

### Fixed
- Calculator: the unchanged values of a rated network are now shown as what they are, the rating by NotSoDeFi. Changed values are “your variant”, own values for a rated network “your estimate”, both with the NotSoDeFi rating next to them. Results for any other coin stay the reader's own. The AI prompt for a rated network links the rating without giving the number. Changing one value of a rated network no longer drops the second readings of the others. No rule or score changes.

- Networks: the count of Bitcoin nodes jumped between 25 and 27 October 2026, probably because of a change at the source (bitnodes.io, run by a new operator since 2026); the cause is not proven. Trends, monthly reports, events and provider pages no longer compare Bitcoin node and hosting numbers across that break, and say so. No rule or score changes.
- Bitcoin B2: one of the six people who could merge code into Bitcoin Core stepped down in February 2026; the text still said six. The score is unchanged.
- Kaspa C1 and C2: the 3% mined by DAGlabs is now given as “at most 3% of the maximum supply” with its source, the Kaspa wiki, which was missing. The statement that DAGlabs had more computing power than others is removed because the sources do not show it. The founder's post on the launch is from December 2020, not December 2021. The scores are unchanged.
- Kaspa C2: the reason now names the original basis of the 25% again: about $8 million of investor money and an assumed advantage of early insiders. It stays an assessment; value and range are unchanged.
- Kaspa B1: the reason now names the foundations that support development, with sources. No company or foundation controls the network; the score of 8 is unchanged.

### Added
- Methodology: “Every measurement is a judgement. NotSoDeFi puts its judgement in the open.”
- Methodology: a note that A1 and A2 read the same shares but ask two different questions, and that both count. No rule or score changes.

## [3.8.0] - 2026-12-27

### Model 1.1 (rules of 27 December 2026)
- Unknown providers (A1, A2) and, at proof of stake, the one-third threshold (A1) go into the range as second readings. B6 counts rule changes by vote like hard forks. One input changed without changing a score (Ethereum A3 3 → 4: Besu reaches 10%). Ranges: Ethereum 5.1–6.0 → 5.2–6.3, Monero and Dogecoin 5.5–6.6 → 5.5–6.7, Bitcoin Cash 4.3–5.5 → 4.4–5.7, Kaspa 4.3–5.6 → 4.3–5.7, others unchanged. 1.1 does not separate the networks better than 1.0.
- New page “Who has the keys?” (/keys): the evidence behind B2 to B6 per network, who decided on interventions where documented, and the cost of a node and of taking part (shown, not scored).
- Calculator and AI prompt ask how a network is secured first; the prompt asks for cost of entry and who holds the keys.

### Fixed
- Text check of model 1.0, no rule or score changes: the Lido share on the problems page is a share of all staked ETH; pool and operator shares on Ethereum and Monero now say what they refer to; the methodology page shows every criterion description in full (some were cut off); an unsourced node estimate for Bitcoin is removed; the unreachable Kaspa node-count source is marked.

### Changed
- The EN switch on the German start page now works on every phone browser: it opens `/?lang=en`, and a visit coming from the site itself is never redirected by browser language.
- AI prompt (EN and DE): the assistant has to search for every criterion before writing N/A, say where it searched, cite only pages it actually opened (exact subpage, access date), say first if it cannot search, and flag projects without a chain of their own. No rule or score changes.
- AI prompt again: the web search comes first; good secondary sources and reasoned assessments are allowed, each value marked backed, unsure or assessment. Formula, criteria and bands unchanged.

## [3.7.0] - 2026-12-26

### Changed
- Model 1.0 is frozen as of 26 December 2026. Findings are collected and will come as version 1.1 with a date and a reason. The notice "model in progress" is replaced everywhere.

### Fixed
- Ethereum B6: the 2016 DAO fork moved balances, which count in B5 only. It no longer counts a second time as an intervention (it stays in the tally of hard forks). Ethereum 5.0–6.0 → 5.1–6.0; all other ranges unchanged.

### Changed
- B6: the launch of a network is not a rule change. The 2017 split that created Bitcoin Cash no longer counts (B6 3.5 → 4.0).

### Changed
- Single points of failure: unsourced tiers and scenarios removed; the page now shows the sourced reasons of B5, B1 and B2.
- Terms: automated access is allowed, only overloading the site is not.
- Roadmap tracking: every promise has a source.
- Networks: a company with several network numbers (ASNs) now counts once, for the whole history. Bitcoin hosting Nakamoto moves from 33 to 21, Nostr from 5 to 4; Tor stays 14 and Lightning 4. Three wrong provider names are corrected. Project scores are not affected.
- Ethereum Classic B2: reason and sources brought up to date (points unchanged).

### Added
- Recalculate every score: the points for every value on the methodology page, all settings in scores.json, and recompute.mjs, which rebuilds every range without any code of the site.

### Fixed
- Critical read of all pages: provider links, outdated or unsupported sentences, leftover ranking wording, EN/DE mismatches. No score changes.

### Changed
- B5: a deliberate stop of the whole running chain counts 3. A restart that keeps all balances counts 6. No score of the eight networks changes.

### Changed
- notsodefi.pages.dev forwards to notsodefi.com.

### Changed
- Wording only, no score changes: C3 separates "no one can change the rules alone" (N/A) from "one party decides alone" (100%); the AI prompt says that A1 and A2 count operators, that explorer labels are no proof of ownership, and asks for plain source URLs.

### Fixed
- Dropdowns share one arrow with even spacing; clearer wording for starting with a rated network's values.

### Fixed
- Nine more judgements checked; sentences narrowed to what their sources show. No score changes.

### Changed
- Calculator: pick the coin from a searchable list of well-known names (no values) or type your own.

### Fixed
- Sources for three more judgements; Bitcoin Cash B2 states the node share as published (about two thirds). No score changes.

### Added
- Calculator: a field for the coin's name. The result and the AI prompt carry it; it stays in the browser and is not part of the share link.

### Fixed
- Sources and review dates for eight judgements; Kaspa C1 now says that no pre-sale is reported. No score changes.

## [3.6.0] - 2026-12-26

### Changed
- Model 1.0 (in progress, not frozen): the Dreier DeFi Score is given as a range from 20,000 runs with a fixed start value, shown as bars on one scale, without places in a ranking. Home, project pages, finder, failure points, calculator, AI prompt, badge and scores.json follow. scores.json replaces `totalScore` with `range`.
- B5 is now "Interventions in balances and chain" and B6 "Forced upgrades", both calculated from dated events with sources.
- Every value is marked as measured, documented or judgement.

### Fixed
- Litecoin, B5: the reason now names the freeze of an attacker’s coins in March 2026. Score unchanged, under review.
- Methodology: validator concentration is assessed in A1 and A2, not in B1 and B3.
- Data pipeline details on phones: long source names wrap, the time stays inside the card.

## [3.5.3] - 2026-12-23

### Fixed
- English project pages: the review date is written out like everywhere else.
- Phones, English: the filter label no longer touches its first button.

## [3.5.2] - 2026-12-23

### Fixed
- Projects: the comparison of up to three projects appears at the bottom of the screen again. It was stuck at the end of the list, out of sight.
- Network data on project pages uses the same units and number style as the history below it (German: `2,21 PH/s` instead of `2.21 PH/s`, difficulty no longer as `7.77e+7`).
- Data status: the known gap at Ethereum Classic no longer shows as a problem. Bitcoin names its sources.
- Litecoin A1 and A2: the reasons no longer carry fixed figures next to a value that changes every day.
- Phones: criteria lists have a proper margin, the caption in the big vault is readable, labels on the networks map no longer sit on the spheres.
- History page: links to the feed and `scores.json` no longer cause a failed request in the background.
- English pages write percentages without a space; a missing space on the German methodology page.

## [3.5.1] - 2026-12-23

### Fixed
- Ethereum Classic: the block explorer used so far now answers only with an API key. Block height and block time come from a public Ethereum Classic node instead. The total number of transactions has no open source at the moment and is shown as a gap.

## [3.5.0] - 2026-12-23

### Added
- Evidence for every single value: each of the 14 criteria on a project page shows what was measured or judged, why, on which date and from which source. A bar shows how many values are measured, judged, old or not counted.
- `scores.json` carries the same evidence per criterion and the model version.
- Calculator: a link that carries the entered values. They sit behind the `#` and never reach a server; the page says that such values are not a NotSoDeFi rating.

### Changed
- Model 0.3 (rules, reasons and scores before and after: `/methodology`, "Model versions"). All eight networks reviewed again. The weights are unchanged. Bitcoin 7.5 to 7.3, Monero 6.6, Litecoin 6.3 to 6.1, Ethereum 5.6 to 5.9, Dogecoin 6.3 to 5.9, Bitcoin Cash 6.4 to 5.6, Kaspa 6.0 to 5.1, Ethereum Classic 5.8 to 5.1. The methodology page splits every change into new data, corrected mistakes and new rules.
- Node counts (A5) of Bitcoin, Litecoin, Dogecoin and Bitcoin Cash now come from the daily measurements.
- Litecoin's mining pools are read daily from the Litecoin blockchain (litecoinspace.org).
- Figures that were not read from the network itself are marked as secondary source, on the page and in `scores.json`.
- Pool values are no longer updated automatically while more than 10 % of the blocks have no known pool.

### Fixed
- B6: within a band, more changes gave a higher score. B1 to B3: a 10 could not be reached.
- Wrong inputs corrected: Ethereum Classic B4 and B6, Kaspa A3 and B4, Bitcoin Cash A2, Dogecoin B3 and B6, Ethereum B6, C1 and C2, Bitcoin A3.

## [3.4.0] - 2026-12-23

### Added
- Calculator: tap a band instead of typing, start from the values of a listed project, clear everything with one button, units next to every field, and a note while a category has fewer than half of its criteria. Criteria fold open and shut, so the page is a fraction of its former length on phones.
- History and trend charts say where a jump comes from a new data source instead of the network (Bitcoin mining pools, Dec 12, 2026).

### Changed
- Phones: Risk Indicators and Roadmap Tracking no longer cut off their tables; every entry is readable without scrolling sideways.
- One colour scale for every score (green from 7, yellow from 4, red below), as on the vault dials; before, 6.0 to 6.9 looked greenish in some places and yellow in others.
- Project pages: the 14 criteria come right after the score, each opens with keyboard and screen reader; duplicate lines removed.
- History: one compact list of changes, one line per subject, decentralization metrics before chance swings in hashrate.
- Single Point of Failure page: neutral wording ("No single party can stop it") and a criterion that matches the data (open source code instead of "multiple implementations").
- Roadmap Tracking: empty groups are hidden, entries link to the project and, where available, to the source.
- Leftover blue-grey panels, inputs and bars moved to the vault palette; vault wall cards line up; the "Your coin" card fills the last row on phones.
- README and STRUCTURE describe the current design and features.

### Fixed
- Calculator: emptying a field counted as 0. For criterion B5 this switched on the kill-switch cap. An empty field now counts as "not rated".
- Projects table: the first click on a score column sorted the lowest score to the top while the arrow pointed down. Column headers now work with the keyboard and announce the order.
- The category filter with a single option is gone.
- Accessibility: path bar is a landmark, scrollable code boxes can be reached with the keyboard, headings no longer skip a level, no empty table header.
- Calculator: the caption in the dial no longer touches the ring.
- Methodology: judgements are called assessments, not expert assessments.

## [3.3.0] - 2026-12-13

### Changed
- Home page about a third shorter: the Networks section gets its own door right below the hero (hosting providers that carry half of Bitcoin and Tor, measured daily); the model (formula, kill-switch cap, 14 criteria, scope) folds into one section; work-in-progress note and sister projects in one line.
- Vault wall on phones more compact (smaller dials).

## [3.2.0] - 2026-12-13

### Changed
- Headings in Instrument Serif (calm editorial serif) instead of Fraunces; small headings in Inter. One size for every page title, also in the Networks section.
- Home page more compact: the vault wall now follows the hero directly, the good-to-know note sits below it, the toolkit is one panel (three steps, calculator and AI prompt).
- Projects page opens with the vault wall; the table ("Compare and filter") in the vault look: brass chips, scores in the heading serif with signal colours, mono numbers.
- Question mark in the hero headline no longer cut off.
- Finder sliders, compare panel and leftover blue/purple accents moved to the vault palette.

### Changed
- AI prompt: primary sources only (project docs, repositories, block explorers, official dashboards, governance forums); no AI-generated summaries, exchange/mining/affiliate blogs or price portals.
- AI prompt: if any category has fewer than half of its criteria backed, no Dreier DeFi Score number is given, only "incomplete" with the missing data named.

## [3.1.0] - 2026-12-13

### Changed
- New look "Tresor" (vault) replaces "Röntgen": warm black, parchment, brass; headings in Fraunces, body text in Inter, technical text in JetBrains Mono. Same look on every page, including the Networks section.
- Home page: every project is a vault. The hero asks "Who holds the keys?" next to a brass vault with the top score; the toolkit (calculator and AI prompt) comes first; then the vault wall with all projects (score dial, Chain/Control/Fairness bars) and a "Your coin" card that leads to the calculator.
- The mining-pool measurement is now a visible side note under the vault wall ("Good to know"), no longer the headline: miners can switch pools, so it is one of 14 criteria and not a knockout.
- Calculator: the result sits in "your vault" and is labelled as your own estimate with the NotSoDeFi toolkit, not a NotSoDeFi rating.
- New vault emblem in the header, as favicon and home-screen icon; new share images for the site and every project.
- Removed the animated X-ray network from the home page.
- Disclaimer (DE/EN): new section "Calculator and AI Prompt": results people calculate themselves are their own assessments, not stored, reviewed or published by NotSoDeFi; CC BY 4.0 attribution implies no endorsement.
- Disclaimer and terms: liability limits now apply "to the extent permitted by law" (intent, gross negligence, life/body/health excepted).
- Terms §6 matched to the actual licences (methodology CC BY 4.0, code MIT) instead of "no commercial reuse".
- AI prompt: facts only with source and access date, judgements as assessments, no accusations; result labelled as own assessment from public sources.
- Fixed a duplicated line in the German disclaimer.

## [3.0.0] - 2026-12-13

### Changed
- New look "Röntgen" (X-ray): near-black night, scan cyan, alarm red for concentrated power; headings in Space Grotesk, technical text in JetBrains Mono.
- Home page hero: an animated network that looks decentralized; a scan beam sweeps through and shows the mining pools most nodes really hang on. The number of pools comes from the daily pool measurement (criterion A1); with reduced motion one still frame.
- New section on the home page: how many mining pools build half of all Bitcoin blocks, with the top-5 share, source and date.
- Score rings, ranking bars and the score on project pages glow in the signal colours (green from 7, yellow from 4, red below).
- New emblem in the header, as favicon and home-screen icon.
- Networks section in the same colours and heading font (layout unchanged).
- "Who holds the keys?": the mining-pool count on the home page and the score on every project page sit in an X-rayed vault door (cyan line art, red bolts for the pools).
- Long sections fold open and shut (native details): on the home page "What's new", all 14 criteria and "Why it matters"; on project pages notes, embedding and sources; every section of Methodology and Known Problems.

## [2.3.0] - 2026-12-13

### Added
- Back bar with breadcrumb under the header on every subpage: "Back" returns to the previous spot (also as a home-screen web app without a browser back button), otherwise one level up.
- Calculator on phones: the result stays visible in a bar at the bottom; each criterion lists its bands with points.

### Changed
- The name **Dreier DeFi Score** (German: Dreier-DeFi-Score) now replaces "score"/"Wertung" across the site, page descriptions, JSON-LD, the citable sentence, badges and llms.txt; the Networks values are the "Dreier DeFi Score Networks".
- Phones: project list without an inner scroll box, filters labelled; single points of failure as cards.
- German dates everywhere in German format; "Read in English" links removed (the switch in the header does that).

### Fixed
- Bitcoin Cash: broken links from the history page and missing trend card on its project page; broken Bitcoin Cash and Ethereum Classic links on the single-points-of-failure page.
- Finder with the official mix now shows exactly the published values and order.
- Kaspa hashrate shown with its unit (PH/s); hashrates carry H/s.
- Truncated sentence in the German disclaimer; outdated node range on the Bitcoin page; trilemma overflow on phones.

## [2.2.0] - 2026-12-12

### Added
- The score has a name: **Dreier DeFi Score** (German: Dreier-DeFi-Score), by Steve Dreier (Dreier Labs). Shown on the home page, methodology and calculator.
- "Your coin is missing? Score it yourself." below the ranking and the project table: link to the calculator and a copyable AI prompt with the full method (honest research, sources, N/A instead of guesses). Clearly marked as an AI estimate, not a NotSoDeFi rating. No coins named.
- Citation line with copy button (methodology, AI prompt box).

### Changed
- Methodology, criteria, bands, project analyses and Networks data: **CC BY 4.0** with attribution to Steve Dreier (Dreier Labs) instead of All Rights Reserved (LICENSE-METHODOLOGY, README, llms.txt, JSON-LD `license`). Code stays MIT.

## [2.1.3] - 2026-12-12

### Added
- Tests for the whole site: every page rendered on the server in both languages, the Networks sections with real data, the data fetchers and daily scripts against stand-in APIs, the networks pipeline end to end in a temporary folder, the CSP step, sitemap, feed and scores.json. Line coverage 19 % → 84 %.

### Changed
- `NETWORKS_PUB` / `NETWORKS_DATA` let the build step and the pipeline write to another folder (used by the tests); `scripts/csp.mjs` exports `main(out)`.
- Type-only imports marked as such (sitemap, Ethereum beacon fetcher).

## [2.1.2] - 2026-12-12

### Changed
- Networks: big figures in the Lightning and Nostr sections no longer overlap their labels on phones.
- Networks, Nostr: one sentence on why it is included (not DeFi, but tied to Bitcoin through Lightning zaps and Nostr Wallet Connect).

## [2.1.1] - 2026-12-12

### Fixed
- Language switch: screen-reader labels now start with the visible text (EN, DE).
- Pages are no longer rewritten on the way out (`no-transform`), so no extra script is added to them; `Access-Control-Allow-Origin: *` only on open data, badges and `scores.json`, not on every page. Build files under `/_next/static/` stay cached for a year.

## [2.1.0] - 2026-12-12

### Added
- New section **Networks** (`/networks`, German `/de/networks`), formerly NoSinglePoint.com: daily hosting and country concentration of Bitcoin, Tor, Lightning and Nostr (Nakamoto coefficient, HHI), 3D map, outage simulator, trends, what changed, monthly reports, 40 provider pages, embeddable badges and share cards. Same data and methods as before, moved over unchanged; no new ratings.
- German versions of the monthly reports and provider pages (they were English only before).
- Daily data workflow `networks.yml`, open data under `/networks/data/`, Atom feed `/networks/feed.xml`, sitemap and llms.txt entries, Dataset JSON-LD on the Networks page.
- Home page: the shared question for both sections and two entry cards (Projects, Networks); "Networks" in the main menu.

### Changed
- `scripts/csp.mjs`: provider and report pages carry their hash-based CSP as a meta tag (the header rule budget of Cloudflare Pages would not fit 88 more pages); no `'unsafe-inline'` anywhere.

### Fixed
- Bitcoin pool figures (top-5 share, largest pool, diversity, Nakamoto coefficient, unknown share) now come from mempool.space (7-day window) instead of Blockchain.info. Checked 2026-12-11 in a browser: 932 blocks, 1 % unknown, top-5 share 78 %, Nakamoto coefficient 3.
- Model v0.2 quality gate (2026-12-11): pool figures from Blockchain.info only feed the score if at most 10 % of blocks have no known pool. On 2026-12-11 the source showed only 4 pools above 1 % and a top-5 share of 48 %, far below other public counts, so the share was depressed by unattributed blocks. Bitcoin A1/A2 fall back to the hand-kept values until the source is reliable again.

### Changed
- Home page: the Bitcoin benchmark line now names the date of the measured pool values (A1, A2) next to the date of the last manual review, so a score that moved with the daily measurement no longer looks like it carries the old date only.
- Cloudflare Web Analytics switched off (no beacon script is loaded); the site still sets no cookies and uses no tracking.
- Model v0.2 (2026-12-10): Bitcoin criteria A1 (Nakamoto coefficient of mining pools) and A2 (top-5 pool share) are taken from the daily measurements (`data/auto-values.json`, written by the history workflow) instead of hand-kept values; a value counts for at most 14 days, then the hand-kept value is used again. Rubric unchanged. Effect today: Bitcoin A2 4.5 → 5.1, Chain 6.2 → 6.4, total 7.8 → 7.9. All other projects unchanged.

### Added
- German version of the whole site under `/de` (same scores, same sources), with a language switch in the header, hreflang links and German entries in the sitemap and llms.txt.

## [2.0.0] - 2026-12-06

### Added
- Measuring-instrument design system in the Dreier Labs style (aubergine, cream, chrome, IBM Plex bundled locally).
- New logo mark, instrument-panel header image, favicon, Apple icon and social preview image.
- Analog gauge as the score display (replaces the ring), with a hammer-head pointer and segment readout.
- Learn page with an interactive Nakamoto coefficient game.
- Finder: rank projects with your own weights (personal view, official score unchanged).
- History: daily snapshots (`data/history.json`), trend charts, Atom feed at `/feed.xml`.
- "Since your last visit" box on the home page (snapshot stays in the browser).
- Embeddable score badges (`/badge/<project>.svg`) and `/scores.json`.
- Home page leads with the ranking; header reorganised with a "More" menu.
- Unit tests (`npm test`) and a CI test workflow.

### Changed
- Signal colours follow the palette: teal = distributed, yellow = caution, orange/red = central control.
- Text contrast on the dark ground raised to at least 4.5 : 1.
- Fonts are served from the app (no Google Fonts request).

### Security
- Dependencies updated; `npm audit` reports no known vulnerabilities.
- Workflows hardened (`persist-credentials: false`, token-based push).

## [1.0.1] - 2026-08-22

### Changed
- Removed Polkadot (DOT) — its data provider now requires an API key; roster is 8 protocols.
- Framework methodology, criteria, and per-project analyses are now separately licensed (all rights reserved) — see [LICENSE-METHODOLOGY](./LICENSE-METHODOLOGY).
- Homepage now links to sibling projects (NoSinglePoint, SatoshisGrid).

### Fixed
- Metrics API no longer surfaces stale data from previously removed projects.
- Corrected a year typo (2025 → 2026) in several projects' "last updated" dates.

## [1.0.0] - 2026-08-21

Initial release.
