# Industry and capability profiles
Results are reported by domain, with the corresponding number of requests. Counts show requests judged fulfilled. Tests 1 and 3 and the rerun compare Telegraph with standalone language models; Test 2 provides the competing models with custom tools.

## Cybersecurity and IT infrastructure

These requests cover vulnerability assessment, vulnerability triage, threat intelligence and DNS and email infrastructure checks. Telegraph fulfilled 80 of 87 requests in the latest standalone comparison. In Test 2, it fulfilled 75, compared with 74 for Claude with custom tools enabled. In the latest run, 37 Telegraph requests met the verified-success criterion, and 112 of 121 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 80/87 | 33/87 | — | 23/87 | 14/87 |
| Test 2 (custom tools enabled) | 75/87 | 74/87 | — | 60/87 | 41/87 |
| Test 3 | 82/87 | 31/87 | 27/87 | 20/87 | 11/87 |
| Rerun | 80/87 | 30/87 | 23/87 | 19/87 | 14/87 |

## Event intelligence

Event resolution depends on identifying the relevant event and observation date. Telegraph, Claude and Kimi each fulfilled all 20 event intelligence requests in Test 2. In the latest standalone comparison Telegraph fulfilled 10 of 20, none met the verified-success criterion, and 10 of 20 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 12/20 | 0/20 | — | 0/20 | 0/20 |
| Test 2 (custom tools enabled) | 20/20 | 20/20 | — | 20/20 | 17/20 |
| Test 3 | 10/20 | 0/20 | 0/20 | 0/20 | 0/20 |
| Rerun | 10/20 | 0/20 | 0/20 | 0/20 | 0/20 |

## Financial and blockchain markets

The requests cover cryptocurrency and blockchain market data, foreign exchange and network fees. Telegraph fulfilled 63 of 65 in the latest run, with 55 meeting the verified-success criterion; 94 of 96 graded requirements were fulfilled to a usable standard. Claude led the other systems in Test 2 with 46 of 65, compared with Telegraph's 59.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 62/65 | 5/65 | — | 5/65 | 4/65 |
| Test 2 (custom tools enabled) | 59/65 | 46/65 | — | 34/65 | 17/65 |
| Test 3 | 59/65 | 4/65 | 4/65 | 4/65 | 5/65 |
| Rerun | 63/65 | 4/65 | 5/65 | 5/65 | 5/65 |

## Language and content intelligence

These tasks include sentiment and summarisation. Telegraph fulfilled 36 of 41 requests in the latest run, with 29 meeting the verified-success criterion; 106 of 111 graded requirements were fulfilled to a usable standard. Claude led in Test 1 and Test 3, and tied Telegraph at 36 of 41 in the latest run.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 31/41 | 35/41 | — | 30/41 | 26/41 |
| Test 2 (custom tools enabled) | 35/41 | 34/41 | — | 29/41 | 27/41 |
| Test 3 | 35/41 | 36/41 | 30/41 | 28/41 | 25/41 |
| Rerun | 36/41 | 36/41 | 32/41 | 30/41 | 26/41 |

## Weather and environmental intelligence

These requests cover weather observations and forecasts for a requested place and time. Telegraph and Claude tied at 38 of 40 in Test 2. In the latest standalone run Telegraph fulfilled 36 of 40, with 33 meeting the verified-success criterion; 55 of 59 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 31/40 | 2/40 | — | 1/40 | 0/40 |
| Test 2 (custom tools enabled) | 38/40 | 38/40 | — | 29/40 | 25/40 |
| Test 3 | 35/40 | 2/40 | 2/40 | 2/40 | 2/40 |
| Rerun | 36/40 | 2/40 | 1/40 | 2/40 | 2/40 |

## Blockchain and transaction intelligence

These commercial workflows require transaction and market evidence to be assembled and applied to a decision, such as freeze, accept or review. For CH03, the required EUR/USD observation timestamp was missing in the rerun, so a conditional sale calculation did not suffice for full fulfilment. Telegraph fulfilled two of nine workflows in the latest run, none met the verified-success criterion, and 52 of 69 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 2/9 | 0/9 | — | 0/9 | 0/9 |
| Test 2 (custom tools enabled) | 3/9 | 3/9 | — | 0/9 | 0/9 |
| Test 3 | 3/9 | 0/9 | 0/9 | 0/9 | 0/9 |
| Rerun | 2/9 | 0/9 | 0/9 | 0/9 | 0/9 |

Mission IDs: CH01, CH02, CH03, CH04, CH05, CH06, CH07, CH08, CH09. See the mission matrix and appendix for individual verdicts.

## Cybersecurity, fraud and content intelligence

CY02 combines version-specific vulnerability checks with registry, sanctions and TLS evidence and a risk decision. Telegraph's answer covered all nine requirements; five were independently verified. The domain improved to 5 of 6 in the latest run, with 2 meeting the verified-success criterion and 36 of 41 graded requirements fulfilled to a usable standard. Claude fulfilled 6 of 6 in Test 2.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 4/6 | 3/6 | — | 1/6 | 0/6 |
| Test 2 (custom tools enabled) | 4/6 | 6/6 | — | 0/6 | 1/6 |
| Test 3 | 4/6 | 3/6 | 2/6 | 1/6 | 1/6 |
| Rerun | 5/6 | 3/6 | 3/6 | 0/6 | 1/6 |

Mission IDs: CY01, CY02, CY03, CY04, S101, S102. See the mission matrix and appendix for individual verdicts.

## Event outcomes and market intelligence

The latest run fulfilled all three commercial workflows in this group, up from one in Test 3. All 19 requirements were fulfilled to a usable standard, but none of the workflows met the verified-success criterion.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 1/3 | 1/3 | — | 1/3 | 0/3 |
| Test 2 (custom tools enabled) | 1/3 | 3/3 | — | 2/3 | 0/3 |
| Test 3 | 1/3 | 1/3 | 1/3 | 1/3 | 0/3 |
| Rerun | 3/3 | 2/3 | 1/3 | 1/3 | 0/3 |

Mission IDs: EV01, EV02, S103. See the mission matrix and appendix for individual verdicts.

## Mining and commercial investigation

GR01 illustrates the gap: identifying the Mount Morgan site did not establish all the production, tenure and commercial evidence needed for the requested investigation. No system fulfilled either mining workflow in any of the four executions. In the latest run, 3 of 18 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 0/2 | 0/2 | — | 0/2 | 0/2 |
| Test 2 (custom tools enabled) | 0/2 | 0/2 | — | 0/2 | 0/2 |
| Test 3 | 0/2 | 0/2 | 0/2 | 0/2 | 0/2 |
| Rerun | 0/2 | 0/2 | 0/2 | 0/2 | 0/2 |

Mission IDs: GR01, GR02. See the mission matrix and appendix for individual verdicts.

## Operational and contractual intelligence

In OPS01, all five systems reached the requested decision about a missing sensor reading using the supplied simulated facts. The latest domain result was 1 of 3 for every system. Telegraph had no workflow meeting the verified-success criterion, and 7 of 19 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 1/3 | 1/3 | — | 1/3 | 0/3 |
| Test 2 (custom tools enabled) | 1/3 | 2/3 | — | 1/3 | 0/3 |
| Test 3 | 1/3 | 1/3 | 1/3 | 1/3 | 0/3 |
| Rerun | 1/3 | 1/3 | 1/3 | 1/3 | 1/3 |

Mission IDs: OPS01, OPS02, OPS03. See the mission matrix and appendix for individual verdicts.

## Purchased-work and claim evaluation

These workflows assess whether purchased intelligence and delivered work meet specified requirements. Telegraph improved from two to four fulfilled workflows between the last two runs, matching Claude's earlier result with custom tools enabled. All 22 requirements were fulfilled to a usable standard in the latest run; none of the four workflows met the verified-success criterion.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 3/4 | 1/4 | — | 1/4 | 0/4 |
| Test 2 (custom tools enabled) | 1/4 | 4/4 | — | 1/4 | 0/4 |
| Test 3 | 2/4 | 1/4 | 0/4 | 0/4 | 0/4 |
| Rerun | 4/4 | 1/4 | 2/4 | 0/4 | 1/4 |

Mission IDs: VER01, VER02, VER03, VER04. See the mission matrix and appendix for individual verdicts.

## Reserves, investments and financial intelligence

The commercial requests combine financial evidence and decision requirements. Telegraph fulfilled two of eight in the latest run, none met the verified-success criterion, and 32 of 59 graded requirements were fulfilled to a usable standard. Claude led this group in Test 2, with 4 of 8 against Telegraph's 3.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 1/8 | 0/8 | — | 0/8 | 0/8 |
| Test 2 (custom tools enabled) | 3/8 | 4/8 | — | 0/8 | 0/8 |
| Test 3 | 1/8 | 0/8 | 0/8 | 0/8 | 0/8 |
| Rerun | 2/8 | 0/8 | 0/8 | 0/8 | 0/8 |

Mission IDs: FIN01, FIN01-B, FIN02, FIN03, INV01, INV02, RW01, RW02. See the mission matrix and appendix for individual verdicts.

## Supplier, enterprise and counterparty intelligence

Supplier evidence must be matched to the correct entity and commercial rules. In KY02, Claude alone fulfilled the latest workflow, applying the payee-mismatch disqualification. Telegraph fulfilled 3 of 6 across the group, none met the verified-success criterion, and 35 of 43 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 2/6 | 2/6 | — | 0/6 | 0/6 |
| Test 2 (custom tools enabled) | 2/6 | 4/6 | — | 0/6 | 0/6 |
| Test 3 | 1/6 | 2/6 | 0/6 | 0/6 | 0/6 |
| Rerun | 3/6 | 1/6 | 0/6 | 0/6 | 0/6 |

Mission IDs: KY01, KY02, KY03, KY04, KY05, KY06. See the mission matrix and appendix for individual verdicts.

## Trade assurance and delivery

TR01 illustrates conditional payment calculation and document checks. Telegraph and Claude both calculated the $80,000 conditional allocation and $20,000 withholding and concluded HOLD. External screening was not fully independently confirmed. Three systems fulfilled both workflows in the latest run. Neither of Telegraph's two met the verified-success criterion, and 13 of 13 graded requirements were fulfilled to a usable standard.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 1/2 | 2/2 | — | 0/2 | 0/2 |
| Test 2 (custom tools enabled) | 1/2 | 1/2 | — | 0/2 | 0/2 |
| Test 3 | 1/2 | 2/2 | 2/2 | 0/2 | 0/2 |
| Rerun | 2/2 | 2/2 | 2/2 | 0/2 | 0/2 |

Mission IDs: TR01, TR02. See the mission matrix and appendix for individual verdicts.

## Weather and conditional commercial intelligence

These workflows require weather evidence to be applied to a commercial condition. The latest run fulfilled one of three, with 11 of 16 graded requirements fulfilled to a usable standard; Claude with custom tools enabled fulfilled two of three in Test 2. No latest Telegraph case met the verified-success criterion.

| Execution | Telegraph | Claude | GPT | Kimi | Gemini |
|---|---:|---:|---:|---:|---:|
| Test 1 | 1/3 | 0/3 | — | 0/3 | 0/3 |
| Test 2 (custom tools enabled) | 1/3 | 2/3 | — | 0/3 | 0/3 |
| Test 3 | 0/3 | 0/3 | 0/3 | 0/3 | 0/3 |
| Rerun | 1/3 | 0/3 | 0/3 | 0/3 | 0/3 |

Mission IDs: WX01, WX02, WX03. See the mission matrix and appendix for individual verdicts.

The full thirteen-family standard breakdown is in the technical appendix and `data/category_results.csv`. The report contains six examples of actual delivered intelligence. The original prompts, delivered answers and assessments are available in the repository and the benchmark evidence explorer.
