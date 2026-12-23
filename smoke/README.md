# Smoke

**[Play it here](https://hellomate2.github.io/smoke/)**

A forensic scanner for US public companies, drawn as a city at night. Buildings smoke when a company's SEC filings resemble the ones that came before past restatements. Fire means the company told investors, in an 8-K under Item 4.02, that its past financials can't be relied on.

There are three ways in. Short seller is a game with real annual reports and the names blacked out. Case files walks through six companies that had to pull their numbers. Explore searches the whole city by company and month.

## Run it

```bash
npm --prefix app run dev
```

`npm --prefix app run build` writes one self-contained file, `app/dist/index.html`.

## Rebuild the data

```bash
uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python numpy pandas scikit-learn requests
```

Then run these in order with `.venv/bin/python`:

| Script | What it does |
| --- | --- |
| `pipeline/fetch_frames.py` | Pulls 40 reported line items and public float for every filer, 2010 to now, from the SEC's XBRL frames API |
| `pipeline/panel.py` | Joins them into one row per company per fiscal year. Used to pick which companies to fetch |
| `pipeline/fetch_subs.py` | Pulls each company's filing history (8-K item codes, late-filing notices, 10-K dates). About 25 minutes |
| `pipeline/fetch_facts.py` | Pulls every reported value with the filing it came from. Skips what is cached and stops if the SEC refuses. Run it alone: the SEC's limit covers all scripts together |
| `pipeline/fetch_ppe.py` | Pulls three more property tags from frames |
| `pipeline/asfiled.py` | Builds one row per 10-K from the numbers printed in that 10-K |
| `pipeline/features.py` | Cleans the numbers (`clean.py`), falls back to frames (`frames_rows.py`) where needed, and builds the signals |
| `pipeline/model.py` | Trains the walk-forward model on 50 signals (`lab.py`), sets the probabilities, prints the evaluation |
| `pipeline/audit.py` | Checks for leaks from the future |
| `pipeline/export.py` | Packs everything into `app/src/data.ts`, or the path you give it |

## How the score works

The label is an Item 4.02 filing within 24 months after a company's 10-K. The model is a regularized logistic regression, so each signal's push on the score can be read off directly. For each year Y it trains only on 10-Ks whose 24-month window had closed before January 1 of Y, then scores the 10-Ks filed in Y. Percentiles compare a company with the previous year's filers under the same model.

Each row also carries a chance of a notice within 24 months. From 2019 on, its scale is refitted each year on earlier scores whose outcomes were already known. Before that there were too few, so it is the model's own probability.

## What the test showed

On 24,720 annual reports filed from 2018 to 2024, 768 were followed by an Item 4.02 notice within 24 months.

| Measure | Result |
| --- | --- |
| AUC, all companies | 0.725 (0.706 to 0.746) |
| AUC, companies with no notice in the past three years | 0.716 (0.692 to 0.739) |
| AUC among companies of similar size | 0.653 |
| AUC, $1B to $50B in float | 0.650 (0.599 to 0.706) |
| Notices caught by the top 10% each year | 29% |
| Notice rate in the top 10%, against all reports | 9.1% against 3.1% |
| AUC, ranking by small size alone | 0.687 |
| AUC, Beneish M-score | 0.518 |

Ranges are 95% intervals from resampling whole companies.

Most of the skill comes from filing events. Seventeen signals built from filing dates, 8-K events, total assets and float score 0.733 (0.713 to 0.754) without the other 33. Those 33 accounting signals score 0.651 by themselves, and adding them does not improve the ranking. They stay in because they help explain a score.

Signals and settings were compared on 2015 to 2017 only: 23 setups. Two went to the 2018 to 2024 test, and the choice between them was made first. The test was run again several times after data fixes, so treat it as a little optimistic. An earlier build, with original filings for only 1,323 companies, scored 0.737.

In the $1B to $50B range, 15 of 232 flagged reports (6.5%) were followed by a notice, against 1.4% of all reports that size. Treat a high score as a reason to read the filing.

### Are the probabilities right?

The level ran low, because notices jumped from 2021 to 2023.

| Reports filed in | Model said | Happened |
| --- | --- | --- |
| 2018 | 3.5% | 1.8% |
| 2019 | 2.0% | 1.6% |
| 2020 | 1.9% | 2.7% |
| 2021 | 1.7% | 5.4% |
| 2022 | 1.8% | 4.0% |
| 2023 | 1.9% | 3.5% |
| 2024 | 2.6% | 2.6% |
| All | 2.2% | 3.1% |

## Leak checks

- The SEC's frames API gives the latest value on record, which can be the corrected one. So 24,101 of the 24,720 tested reports use the numbers printed in the original filing. The rest fall back to frames.
- On 23,543 reports scored both ways, the latest numbers would have raised AUC by 0.004 (0.000 to 0.008).
- Cutting the data off at three dates and rebuilding changed none of the earlier rows.
- Scrambling every outcome not yet known on January 1 changed none of the exported probabilities.

## Known limits

- The company list needs at least two years of reported revenue, a rule that looks ahead, and it uses each company's industry code as of today. Many banks that never tag a revenue total are missing.
- Filings contain unit errors. `clean.py` repairs the ones it can prove and blanks the rest, and some will have slipped through.
- It has no prices, short interest, litigation, related-party or text data, and it does not test trading returns.
- Item 4.02 covers technical fixes as well as fraud. Many 2021 filings came from one SEC statement on warrant accounting. Blank-check companies are excluded.
- Public float stands in for market cap and is only reported once a year.
