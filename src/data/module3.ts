import type { Module } from '../types'

export const module3: Module = {
  id: 'valuation',
  number: 3,
  title: 'Valuation Methodologies & Comps',
  shortTitle: 'Valuation & Comps',
  tagline: 'Three ways to put a price on a company, one chart to compare them, and the judgment calls that separate an analyst from a spreadsheet.',
  overview: [
    'Every pitch book and every fairness opinion ends with the same picture: a set of horizontal bars showing what a company is worth under different methods. Interviewers ask "walk me through the main valuation methodologies" in nearly every first round, and the follow-ups ("which gives the highest value?", "how would you value a bank?") are where Superday candidates get separated.',
    'The core idea is simple. You can value a business by looking at what the market pays for similar companies today, what buyers paid for similar companies in past deals, or what the cash flows are worth on their own. Each lens has blind spots, which is why bankers always show all of them side by side.',
    'Lessons 1 and 6 use the **Football Field** sandbox, and Lesson 5 uses it to show how sensitive a share price is to the multiple you pick. Lessons 3 to 5 are the mechanics that analysts spend their first year doing: choosing the right multiple, building LTM and calendarized numbers, and scrubbing EBITDA so the comparison is fair.',
  ],
  lessons: [
    // ------------------------------------------------------------------ L1
    {
      id: 'three-lenses',
      title: 'The three lenses and the football field',
      minutes: 13,
      hook: 'A board deciding whether to accept $18 a share needs to know what the company is worth. Bankers answer with three methods and one chart.',
      intuition: [
        'Think about pricing a house. You check what similar houses on the street are listed for today. You check what similar houses actually sold for in the last few years. And if you are an investor, you ask what rent it could earn and what that stream of rent is worth to you.',
        'Companies get valued the same three ways. **Trading comps** ask what the stock market pays today for similar public companies. **Precedent transactions** ask what acquirers actually paid to buy similar companies outright. A **DCF** ignores other companies entirely and values the business on its own projected cash flows.',
        'The first two are **relative valuation**: they borrow a price from the market and scale it to your company using a multiple like EV/EBITDA. The DCF is **intrinsic valuation**: it builds the value from the ground up. Relative methods tell you what the market will pay. Intrinsic methods tell you what the thing should be worth if your assumptions are right.',
        'None of them is "the answer", so bankers line up all the ranges on one chart called a **football field**. Each method gets a horizontal bar, the current share price and the proposed offer get vertical lines, and the board can see in one glance whether an offer is generous, fair, or light.',
        'Three reference points usually sit on the chart too. The **52-week trading range** shows where the stock has actually traded. **Analyst price targets** show where research analysts think it is headed. An **LBO analysis** shows the most a private equity firm could pay and still hit its target return, which often acts as a floor because a strategic buyer with synergies should be able to pay more.',
      ],
      analogy: {
        title: 'Real-world anchor: why boards want the chart',
        body: [
          'When a public company agrees to be sold, its board typically gets a fairness opinion from a bank stating that the price is fair from a financial point of view. The valuation pages behind that opinion are almost always a football field.',
          'The reason is legal as much as financial. Directors have to show they considered the price carefully, and a chart with several independent methods is a clear record that they did.',
        ],
      },
      terms: [
        { term: 'Trading comparables (comps)', definition: 'Valuing a company by applying the multiples at which similar public companies trade today (e.g. `EV / EBITDA`). Reflects a minority, non-control stake.' },
        { term: 'Precedent transactions', definition: 'Valuing a company by applying the multiples paid in past acquisitions of similar companies. Includes a **control premium**.' },
        { term: 'Discounted cash flow (DCF)', definition: 'Projecting a company\'s free cash flows, adding a terminal value, and discounting both at the cost of capital. Intrinsic value.' },
        { term: 'LBO analysis', definition: 'Solving for the price a financial sponsor could pay and still earn its target IRR (a rule of thumb is around 20%, with the hurdle drifting from the high teens to the mid 20s depending on the fund and the credit market). Often treated as a floor.' },
        { term: 'Sum of the parts (SOTP)', definition: 'Valuing each division separately with its own peers and multiple, adding them up, then subtracting corporate overhead and net debt. Used for conglomerates and companies with unrelated segments.' },
        { term: 'Other methods', definition: 'Dividend discount model (banks, utilities), liquidation value (distressed companies), replacement cost, and a premiums-paid analysis. Know that they exist and when each applies.' },
        { term: 'Football field', definition: 'A horizontal bar chart showing the implied value range from each method, with the current price and offer price overlaid.' },
        { term: '52-week range / analyst targets', definition: 'Reference points only. They describe the market\'s recent and expected pricing, not a valuation methodology.' },
      ],
      worked: [
        {
          title: 'Build a football field from scratch',
          setup: 'Target EBITDA `$100m`, net debt `$200m`, `50m` shares, stock at `$13`. Comps trade at `8x` to `10x` EBITDA. Precedents paid `10x` to `12x`. The DCF gives an enterprise value of `$900m` to `$1,300m`. A sponsor could pay `8.5x` to `9.5x` and hit its return target. 52-week range `$11` to `$15`. A buyer offers `$18`.',
          steps: [
            { label: 'Comps: multiple × EBITDA = enterprise value', math: '8x × 100 = 800   10x × 100 = 1,000' },
            { label: 'Comps: subtract net debt to get equity value, divide by shares', math: '(800 − 200) ÷ 50 = $12.00   (1,000 − 200) ÷ 50 = $16.00' },
            { label: 'Precedents: same bridge', math: '(1,000 − 200) ÷ 50 = $16.00   (1,200 − 200) ÷ 50 = $20.00' },
            { label: 'DCF: start from the EV range it produced', math: '(900 − 200) ÷ 50 = $14.00   (1,300 − 200) ÷ 50 = $22.00' },
            { label: 'LBO: what a sponsor can pay', math: '(850 − 200) ÷ 50 = $13.00   (950 − 200) ÷ 50 = $15.00' },
            { label: 'Offer premium to the current price', math: '18 ÷ 13 − 1 = 38%', note: 'Above the whole comps bar and the whole LBO bar, inside the precedents and DCF bars.' },
          ],
          takeaway: 'Every bar uses the same bridge: multiple × metric = EV, minus net debt = equity value, divided by shares = price. The `$18` offer sits in the middle of what buyers have paid before, which is exactly what a board wants to see.',
        },
        {
          title: 'Sum of the parts for a two-division company',
          setup: 'Industrial division EBITDA `$300m`, industrial peers trade at `8x`. Software division EBITDA `$100m`, software peers trade at `20x`. Unallocated corporate overhead costs `$50m` a year. Net debt `$900m`, `100m` shares, stock at `$25`.',
          steps: [
            { label: 'Value each division on its own peers', math: '300 × 8 = 2,400   100 × 20 = 2,000' },
            { label: 'Capitalize the overhead (no peer owns it, so use a blended multiple, here 10x)', math: '−50 × 10 = −500', note: 'Skipping this step is the most common SOTP mistake. Head office costs are real.' },
            { label: 'SOTP enterprise value', math: '2,400 + 2,000 − 500 = 3,900' },
            { label: 'Equity value and per share', math: '3,900 − 900 = 3,000   3,000 ÷ 100 = $30.00' },
            { label: 'Gap to the market price (the conglomerate discount)', math: '25 ÷ 30 − 1 = −16.7%' },
          ],
          takeaway: 'SOTP says the parts are worth `$30` while the market pays `$25` for the whole. That gap is the pitch for a spin-off or a divestiture, though a sale of a division can trigger tax on the gain, which a tax-free spin-off may avoid.',
        },
      ],
      sandbox: 'football-field',
      sandboxPrompt: 'At the defaults (EBITDA $200, net debt $400, 100 shares), read each bar: comps about $10 to $14, precedents about $13 to $18, DCF about $9 to $17. The $20 offer is a 25% premium to the $16 stock. Now drag the offer down until it sits in the middle of the precedents bar (around $16) and notice the premium shrinks to roughly zero.',
      keyPoints: [
        'Three core methods: trading comps (market today), precedents (what buyers paid), DCF (intrinsic cash flows).',
        'Comps and precedents are relative valuation. The DCF is intrinsic.',
        'LBO, 52-week range and analyst targets are reference points. The LBO often acts as a floor.',
        'Every multiple-based bar runs through the same bridge: `EV = multiple × metric`, then `− net debt`, then `÷ diluted shares`.',
        'Companies with unrelated divisions get a **sum of the parts**: each segment on its own peers, minus capitalized corporate overhead, minus net debt.',
      ],
    },

    // ------------------------------------------------------------------ L2
    {
      id: 'comp-sets',
      title: 'Picking the comp set and the precedent set',
      minutes: 12,
      hook: 'A comps analysis is only as good as the companies in it. Pick the wrong peers and the math is precise and useless.',
      intuition: [
        'The whole idea behind comps is that similar businesses should trade at similar multiples. So the real question is what "similar" means. Investors pay for growth, margins, and risk. A peer is any company whose growth, margins, and risk look like your target\'s.',
        'In practice bankers start with **industry** (what the company sells and to whom), then **size** (revenue or market cap in the same ballpark), then **geography** (where it sells and where it is listed). After that they look at the financial profile: growth rate, EBITDA margin, and leverage.',
        'You rarely find perfect matches, so you end up with tiers. "Core comps" look very close. "Broader comps" share the business model but differ in size or growth. Showing both is honest and gives you something to say when the interviewer asks why you picked them.',
        'The precedent set uses the same screens plus two more: **time** and **deal type**. A deal from five years ago happened in a different credit market. A deal where a buyer took a 20% minority stake did not include a control premium, and a sale out of bankruptcy was forced. Those deals tell you less about what a willing buyer would pay today.',
        'Sometimes the target has no true twin: a company that is half hardware and half software, or the only listed player in its niche. Then you build the comp set by **business segment** or by **financial profile** (similar growth and margins, even in a different industry), lean more on the DCF, and possibly run a sum of the parts.',
        'If the target is **private**, the public comps still work as a starting point, but a minority stake in a private company cannot be sold with a click. Valuers often apply a **discount for lack of marketability** to reflect that. Damodaran notes the commonly used rule of thumb is 20% to 30%, while cautioning that the restricted-stock studies behind it are small and biased, and that the discount should shrink for larger, healthier firms. In a sale of 100% of a private company, the control premium a buyer pays largely offsets this concern.',
      ],
      analogy: {
        title: 'Mental model: salary benchmarks',
        body: [
          'Picking comps is like finding the right salary benchmarks for a job offer. A first-year analyst in New York should be compared to other first-year analysts in New York, not to a partner in London or a startup employee paid in equity.',
          'Same job title, same city, same seniority. When one of those breaks, you can still use the data point, but you adjust for it or put it in a separate tier.',
        ],
      },
      terms: [
        { term: 'Screening criteria', definition: 'Industry, size, geography, then financial profile (growth, margins, leverage). For precedents, add deal date and deal type.' },
        { term: 'Core vs. broader comps', definition: 'Tiering the peer set. Core comps drive the selected range; broader comps provide context.' },
        { term: 'Strategic vs. financial buyer', definition: 'A strategic is an operating company that can extract synergies. A financial buyer (PE fund) relies on leverage and operations. Strategics can often pay more.' },
        { term: 'Unaffected share price', definition: 'The target\'s price before any deal rumor or announcement. The base for measuring the premium paid.' },
        { term: 'Discount for lack of marketability (DLOM)', definition: 'A haircut applied to a private or restricted stake because it cannot be sold quickly. Rules of thumb run around 20% to 30%; treat the number as a judgment call that varies by company.' },
      ],
      worked: [
        {
          title: 'Screening a comp set for a snack maker',
          setup: 'Target: US packaged snack company, revenue `$1.0bn`, EBITDA margin `18%`, growth `4%`. Your screen pulls eight names (A to H). A common size heuristic is half to double the target\'s revenue: `$0.5bn` to `$2.0bn`.',
          steps: [
            { label: 'A: US snacks, $1.5bn revenue, 17% margin, 5% growth', math: 'Keep (core)', note: 'Same products, same size band, same profile.' },
            { label: 'B: US snacks, $0.8bn revenue, 20% margin, 3% growth', math: 'Keep (core)' },
            { label: 'C: global food conglomerate, $40bn revenue', math: 'Drop or broader tier', note: '40x the size, diversified across categories. Scale and diversification earn a different multiple.' },
            { label: 'D: beverage company, $1.2bn revenue', math: 'Drop', note: 'Different end market and different growth drivers.' },
            { label: 'E: US snacks, $1.2bn revenue, 2% margin, mid-restructuring', math: 'Drop or footnote', note: 'Its multiple reflects distress, not the business model. EV/EBITDA on 2% margins will look absurd.' },
            { label: 'F: private-label snacks, $0.6bn revenue, 10% margin', math: 'Broader tier', note: 'Same aisle, weaker pricing power.' },
            { label: 'G: "better-for-you" snack brand, $0.7bn revenue, 25% growth', math: 'Broader tier', note: 'Grows six times faster, so it will trade at a much higher multiple.' },
            { label: 'H: European-listed snack maker, $1.1bn revenue', math: 'Keep if US peers are thin', note: 'Different investor base and sometimes different accounting (IFRS).' },
          ],
          takeaway: 'Three core names (A, B, plus H if needed) set the range. The broader tier explains why some peers trade higher or lower. Defending each inclusion is the actual skill.',
        },
        {
          title: 'Cleaning a precedent set',
          setup: 'You find six snack deals from the last five years: four control acquisitions by strategics at `11x`, `12x`, `12.5x`, `14x`; one purchase of a 20% minority stake at `9x`; one bankruptcy sale at `5x`. The `14x` deal closed at the 2021 market peak.',
          steps: [
            { label: 'Drop the minority stake', math: '9x → excluded', note: 'No control changed hands, so no control premium. It belongs with trading comps logic.' },
            { label: 'Drop the bankruptcy sale', math: '5x → excluded', note: 'Forced seller, no competitive auction.' },
            { label: 'Keep the four control deals, flag the peak-market one', math: '11x, 12x, 12.5x, 14x' },
            { label: 'Median of the four', math: '(12x + 12.5x) ÷ 2 = 12.25x' },
          ],
          takeaway: 'A precedent set should contain deals where a willing buyer paid for control in a market that looks something like today\'s. Everything else gets footnoted or dropped.',
        },
      ],
      keyPoints: [
        'Comps screens: industry, size, geography, then growth, margins and leverage.',
        'Precedents add: recency (usually the last few years), control transactions only, and comparable deal circumstances.',
        'Tier the set (core vs. broader) instead of pretending every peer is a perfect match.',
        'Be ready to defend every name. "Why is X in your comp set?" is a real interview question.',
        'Unique company: comp by segment or by growth and margin profile, and weight the DCF more. Private company: start from public comps, then consider an illiquidity discount for a minority stake.',
      ],
    },

    // ------------------------------------------------------------------ L3
    {
      id: 'multiples',
      title: 'Multiples: which one, and when',
      minutes: 15,
      hook: 'EV/EBITDA for most companies, P/TBV for banks, P/FFO for REITs, EV/ARR for software. The metric has to match what drives value in that industry.',
      intuition: [
        'A multiple is a shortcut. Instead of forecasting cash flows for 10 years, you say "companies like this sell for about 10 times their annual EBITDA" and scale it. The multiple quietly bakes in the market\'s view of growth, risk, and margins.',
        'The first rule is **matching**. Enterprise value belongs to everyone who funded the business (lenders and shareholders), so it pairs with metrics before interest: revenue, EBITDA, EBIT. Equity value belongs to shareholders only, so it pairs with metrics after interest: net income, EPS, book value. `EV / Net Income` is a mismatch and an instant ding.',
        'EV/EBITDA is the default because it ignores capital structure, ignores tax differences, and ignores D&A policy. Two identical businesses with different debt loads have the same EV/EBITDA but different P/E ratios. That makes EV/EBITDA the cleanest way to compare operations.',
        'You walk down the income statement as the company gets less mature. Profitable and stable: EV/EBITDA, EV/EBIT, P/E. Growing but barely profitable: EV/Revenue or EV/Gross Profit. Pre-revenue: operating metrics like EV/subscriber, or a DCF that runs long enough to reach profits.',
        'Some industries break the default entirely. For a **bank**, debt is the raw material it sells, so "enterprise value" is meaningless. For a **REIT**, depreciation on buildings that usually hold value distorts net income. For an **airline**, whether planes are owned or leased changes EBITDA. Each industry gets the multiple that fixes its distortion.',
      ],
      analogy: {
        title: 'Real-world anchor: why banks are priced on book value',
        body: [
          'A bank\'s balance sheet is mostly loans and securities. Loans sit at amortized cost less a loss reserve and many securities are marked to market, so book value is usually a reasonable, if imperfect, estimate of what they are worth. So book equity is a decent estimate of what shareholders own, and the market price relative to that book tells you whether investors think the bank earns more than its cost of capital.',
          'When banks trade well below tangible book, as many did in the 2008 crisis, the market is saying it does not trust the loan values on the balance sheet. That is a much more useful signal for a bank than EV/EBITDA could ever be.',
        ],
      },
      terms: [
        { term: 'EV / Revenue', definition: 'For unprofitable or early-stage companies, or where margins are expected to converge. Weakest link to value because it ignores profitability.' },
        { term: 'EV / EBITDA', definition: 'The default. Capital-structure neutral, ignores D&A policy and taxes. Can flatter capital-intensive companies because it ignores CapEx.' },
        { term: 'EV / EBIT', definition: 'Better than EBITDA when D&A is a real economic cost (heavy industry) or when peers differ in capital intensity.' },
        { term: 'P / E', definition: '`Share price ÷ EPS` or `Equity value ÷ Net income`. Common for mature, stable companies and for banks and insurers. Distorted by leverage and one-off items.' },
        { term: 'P / B and P / TBV', definition: 'Price to book and price to tangible book (book equity less goodwill and intangibles). Used for banks and insurers, whose balance sheets are mostly financial assets carried near (though not always at) fair value.' },
        { term: 'EV / EBITDAR', definition: 'EBITDA before rent. Used for airlines, retailers, restaurants. Puts lease-heavy and asset-owning companies on equal footing; EV must then include lease liabilities. Under US GAAP (ASC 842) operating lease cost still sits above EBITDA; under IFRS 16 it moves to depreciation and interest, so IFRS EBITDA already behaves like EBITDAR.' },
        { term: 'P / FFO and P / AFFO', definition: 'For REITs. Funds From Operations = net income + real estate depreciation and amortization (and impairments) − gains on property sales (+ losses). AFFO also subtracts recurring maintenance CapEx and straight-line rent adjustments. REITs are also valued on **NAV** (properties at an implied cap rate, minus debt).' },
        { term: 'EV / EBITDAX and NAV', definition: 'For oil and gas producers. EBITDAX adds back exploration expense so companies using successful-efforts and full-cost accounting compare cleanly. NAV values proved reserves as the PV of their cash flows, minus net debt, and is often the primary method for E&Ps and miners.' },
        { term: 'EV / ARR and Rule of 40', definition: 'For SaaS. ARR is annual recurring revenue. The **Rule of 40** says revenue growth % + profit margin % (often FCF or EBITDA margin) should be at least 40; companies above it tend to earn higher revenue multiples.' },
        { term: 'Operating multiples', definition: 'EV / subscribers, EV / ARR, EV / reserves or production (oil and gas), EV / beds (hospitals). For businesses valued on a unit metric before profits matter.' },
      ],
      worked: [
        {
          title: 'Calculate every standard multiple for one company',
          setup: 'Share price `$20`, `100m` shares. Debt `$600m` at `6%`, cash `$100m`. Revenue `$1,000m`, EBITDA `$250m`, D&A `$50m`. Tax rate `25%`. Book equity `$800m`.',
          steps: [
            { label: 'Equity value', math: '20 × 100 = 2,000' },
            { label: 'Enterprise value', math: '2,000 + 600 − 100 = 2,500' },
            { label: 'EV / Revenue', math: '2,500 ÷ 1,000 = 2.5x' },
            { label: 'EV / EBITDA', math: '2,500 ÷ 250 = 10.0x' },
            { label: 'EBIT, then EV / EBIT', math: '250 − 50 = 200   2,500 ÷ 200 = 12.5x' },
            { label: 'Net income: EBIT − interest − tax', math: '200 − 36 = 164   164 × (1 − 25%) = 123' },
            { label: 'P / E', math: '2,000 ÷ 123 = 16.3x', note: 'Equivalently $20 ÷ $1.23 EPS.' },
            { label: 'P / B', math: '2,000 ÷ 800 = 2.5x' },
          ],
          takeaway: 'EV multiples sit over pre-interest metrics, equity multiples over post-interest metrics. Get the numerator and denominator from the same side of the capital structure.',
        },
        {
          title: 'Why P/E lies when leverage differs',
          setup: 'Two identical businesses, each with EBIT `$200m` and EV `$2,500m`. Company A has no debt. Company B has `$1,000m` of debt at `5%`. Tax `25%`.',
          steps: [
            { label: 'A: net income and equity value', math: 'NI = 200 × 75% = 150   Equity = 2,500' },
            { label: 'A: P/E and EV/EBIT', math: '2,500 ÷ 150 = 16.7x   2,500 ÷ 200 = 12.5x' },
            { label: 'B: interest, net income, equity value', math: 'Interest 50   NI = 150 × 75% = 112.5   Equity = 2,500 − 1,000 = 1,500' },
            { label: 'B: P/E and EV/EBIT', math: '1,500 ÷ 112.5 = 13.3x   2,500 ÷ 200 = 12.5x' },
          ],
          takeaway: 'Same business, same EV/EBIT, different P/E. P/E makes B look cheaper purely because of its capital structure. B\'s after-tax cost of debt (`5% × 75% = 3.75%`) is below A\'s earnings yield (`150 ÷ 2,500 = 6%`), which is why its P/E fell; with debt costing more than that, P/E would rise instead. Either way, EV multiples are the default for comparing operations.',
        },
        {
          title: 'A bank on P/TBV',
          setup: 'Bank book equity `$1,200m`, of which `$200m` is goodwill and intangibles. Net income `$130m`. Market cap `$1,300m`. Cost of equity `10%`.',
          steps: [
            { label: 'Tangible book value', math: '1,200 − 200 = 1,000' },
            { label: 'Return on tangible equity (ROTE)', math: '130 ÷ 1,000 = 13%' },
            { label: 'P / TBV and P / E', math: '1,300 ÷ 1,000 = 1.3x   1,300 ÷ 130 = 10.0x' },
            { label: 'Sanity check with no growth: justified P/TBV ≈ ROTE ÷ cost of equity', math: '13% ÷ 10% = 1.3x', note: 'A bank earning above its cost of equity deserves to trade above book.' },
          ],
          takeaway: 'For banks, the multiple is driven by returns on equity versus the cost of equity. A bank earning exactly its cost of equity should trade near `1.0x` tangible book.',
        },
      ],
      keyPoints: [
        'Match numerator and denominator: EV with pre-interest metrics, equity value with post-interest metrics.',
        'EV/EBITDA is the default because it is capital-structure neutral. EV/EBIT when CapEx is heavy. P/E for mature companies and financials.',
        'Less mature company → move up the income statement (EBITDA → revenue → operating metrics).',
        'Banks: P/TBV and P/E. Insurers: P/BV and P/E. REITs: P/FFO, P/AFFO, NAV. Airlines and retail: EV/EBITDAR. Oil and gas: EV/EBITDAX and NAV. Subscription software: EV/Revenue or EV/ARR, read against the Rule of 40.',
        'P/E does not always fall with leverage. Adding debt lowers P/E only when the after-tax cost of debt is below the company\'s earnings yield (E/P); expensive debt raises it.',
      ],
    },

    // ------------------------------------------------------------------ L4
    {
      id: 'ltm-ntm-calendarization',
      title: 'LTM, NTM and calendarization',
      minutes: 13,
      hook: 'A multiple compares a price from today with a number from some period. If the periods don\'t line up across peers, the comparison is broken.',
      intuition: [
        'A stock price is set today, but annual reports come out once a year. If a company\'s fiscal year ended 11 months ago, its "latest annual EBITDA" is badly stale. So bankers build the **last twelve months (LTM)**: the most recent four quarters, using the latest quarterly filing.',
        'The shortcut is simple. Take the last full fiscal year, add the year-to-date period of the current year, and subtract the same year-to-date period from last year. You end up with exactly 12 months ending on the most recent quarter.',
        'Investors buy stocks for what happens next, so bankers also use the **next twelve months (NTM)** or the next fiscal year, built from consensus analyst estimates. Forward multiples matter most for fast-growing companies, where last year\'s numbers badly understate what the business is becoming.',
        'Then there is the fiscal year problem. If one peer\'s year ends in December and another\'s in June, their "2026 EBITDA" covers different months. **Calendarization** converts every company onto the same calendar year by blending the two fiscal years that overlap it, weighted by the months that fall in the calendar year.',
        'One rule interviewers like to test: LTM only applies to flow items (income statement and cash flow). Balance sheet items are snapshots, so you use the latest balance sheet as is.',
      ],
      terms: [
        { term: 'LTM / TTM', definition: 'Last (trailing) twelve months. `LTM = Last fiscal year + Current YTD − Prior-year YTD`.' },
        { term: 'NTM', definition: 'Next twelve months, built from consensus estimates and usually time-weighted across two fiscal years.' },
        { term: 'Calendarization', definition: 'Adjusting fiscal-year figures to a common calendar year (usually December) by weighting the overlapping fiscal years by months.' },
        { term: 'Consensus estimates', definition: 'The average or median of research analyst forecasts, from FactSet, Capital IQ, Bloomberg, etc. The source for forward multiples.' },
        { term: 'Stub period', definition: 'A partial period (e.g. nine months year-to-date) used to build LTM figures.' },
      ],
      worked: [
        {
          title: 'Compute LTM revenue',
          setup: 'It is November 2026. The company\'s fiscal year matches the calendar. FY2025 revenue `$400m`. Its latest 10-Q covers the nine months to September 30, 2026: revenue `$330m`. The same nine months of 2025: `$300m`.',
          steps: [
            { label: 'Start from the last full fiscal year', math: 'FY2025 = 400' },
            { label: 'Add the current year-to-date', math: '400 + 330 = 730' },
            { label: 'Subtract the prior-year year-to-date', math: '730 − 300 = 430' },
            { label: 'Sanity check: which months is this?', math: 'Oct 1, 2025 to Sep 30, 2026', note: 'Q4 2025 (from the annual) plus Q1 to Q3 2026 (from the 10-Q).' },
          ],
          takeaway: 'LTM revenue is `$430m`, up from `$400m` in the annual report. Using the stale `$400m` would make the company look `430 ÷ 400 − 1 = 7.5%` more expensive than it is.',
        },
        {
          title: 'Calendarize a June fiscal year',
          setup: 'Peer\'s fiscal year ends June 30. FY2026 (Jul 2025 to Jun 2026) EBITDA `$100m`. FY2027 (Jul 2026 to Jun 2027) EBITDA `$120m`. You need calendar 2026.',
          steps: [
            { label: 'Months of CY2026 in FY2026: Jan to Jun', math: '6 of 12 months' },
            { label: 'Months of CY2026 in FY2027: Jul to Dec', math: '6 of 12 months' },
            { label: 'Weight and add', math: '6/12 × 100 + 6/12 × 120 = 50 + 60 = 110' },
          ],
          takeaway: 'CY2026 EBITDA is `$110m`. Comparing this peer\'s `$100m` "FY2026" against a December-year peer\'s 2026 would mix two different time periods.',
        },
        {
          title: 'Calendarize a March fiscal year',
          setup: 'Fiscal year ends March 31. FY ending Mar-2026 EBITDA `$180m`. FY ending Mar-2027 EBITDA `$200m`. Find CY2026.',
          steps: [
            { label: 'Jan to Mar 2026 sit in FY Mar-2026', math: '3/12 × 180 = 45' },
            { label: 'Apr to Dec 2026 sit in FY Mar-2027', math: '9/12 × 200 = 150' },
            { label: 'Add', math: '45 + 150 = 195' },
          ],
          takeaway: 'Weight each fiscal year by how many of its months land in the calendar year. This assumes earnings are spread evenly, so be careful with seasonal businesses like retailers.',
        },
      ],
      keyPoints: [
        '`LTM = FY + current YTD − prior YTD`. Only for income statement and cash flow items.',
        'Balance sheet items (cash, debt, share count) come from the latest filing, no LTM math.',
        'Calendarize by weighting overlapping fiscal years by months. A June FYE is a 50/50 blend.',
        'Forward multiples (NTM, next FY) matter most for high-growth companies. Precedents are usually shown on LTM because that is what the buyer saw at signing.',
      ],
    },

    // ------------------------------------------------------------------ L5
    {
      id: 'scrubbing-and-applying',
      title: 'Scrubbing EBITDA and turning multiples into a price',
      minutes: 14,
      hook: 'A one-time $20m lawsuit can swing a valuation by $200m. Analysts strip it out before they apply a single multiple.',
      intuition: [
        'The point of a multiple is to price the **ongoing** earning power of a business. If last year included a factory closure, a lawsuit settlement, or a gain from selling a building, those numbers describe events that will not repeat. Leaving them in makes the multiple wrong in both directions.',
        'So analysts read the footnotes and the MD&A and build **adjusted EBITDA**: add back one-time charges (restructuring, impairments, litigation, M&A costs) and subtract one-time gains (asset sales). You do this for every peer and for the target, so everyone is measured on the same basis.',
        'Once you have clean numbers, you calculate each peer\'s multiple and look at the spread. Bankers usually show the **mean, median, 25th and 75th percentile**. The median is the safer anchor because one weird peer can drag the mean a long way.',
        'Then you pick a range (often around the interquartile range, adjusted by judgment) and run it through the bridge: multiple × target metric = implied EV, less net debt = equity value, divided by diluted shares = implied price. A one-turn change in the multiple moves the price by `EBITDA ÷ shares`, so small judgment calls matter.',
      ],
      terms: [
        { term: 'Non-recurring items', definition: 'Restructuring, impairments, litigation settlements, M&A transaction costs, gains or losses on asset sales, inventory step-ups. Removed to get "clean" earnings.' },
        { term: 'Adjusted EBITDA', definition: 'EBITDA after removing non-recurring items. Always state what was adjusted, because company-reported "adjusted" figures can be aggressive.' },
        { term: 'Stock-based compensation (SBC)', definition: 'Often added back in company-reported adjusted EBITDA. Many bankers and investors treat it as a real cost. Whatever you choose, be consistent across peers.' },
        { term: 'Interquartile range', definition: '25th to 75th percentile of the peer multiples. Trims the extremes. A common starting point for the selected range.' },
        { term: 'NM (not meaningful)', definition: 'Shown when a multiple is negative (losses) or absurdly high. Excluded from mean and median.' },
      ],
      worked: [
        {
          title: 'Scrub EBITDA and net income',
          setup: 'Reported EBITDA `$150m`. Inside operating expenses: a `$20m` restructuring charge and a `$10m` litigation settlement. Inside operating income: a `$15m` gain on selling a warehouse. Reported net income `$80m`, tax rate `25%`.',
          steps: [
            { label: 'Add back one-time charges', math: '150 + 20 + 10 = 180' },
            { label: 'Remove the one-time gain', math: '180 − 15 = 165 = Adjusted EBITDA' },
            { label: 'Net pre-tax adjustment', math: '20 + 10 − 15 = 15' },
            { label: 'Tax-effect it for net income', math: '15 × (1 − 25%) = 11.25' },
            { label: 'Adjusted net income', math: '80 + 11.25 = 91.25', note: 'EBITDA adjustments are pre-tax. Net income and EPS adjustments are after-tax.' },
          ],
          takeaway: 'Adjusted EBITDA is `$165m`, 10% above reported. At a `10x` multiple that is `$150m` of enterprise value from footnote reading alone.',
        },
        {
          title: 'From peer multiples to an implied share price',
          setup: 'Target adjusted EBITDA `$165m` (from above), net debt `$300m`, `50m` diluted shares. Five peers trade at `7.0x`, `8.0x`, `8.5x`, `9.0x`, `15.0x` EV/EBITDA.',
          steps: [
            { label: 'Mean', math: '(7.0 + 8.0 + 8.5 + 9.0 + 15.0) ÷ 5 = 47.5 ÷ 5 = 9.5x' },
            { label: 'Median (middle value)', math: '8.5x', note: 'The 15.0x outlier pulls the mean up a full turn.' },
            { label: '25th to 75th percentile', math: '8.0x to 9.0x' },
            { label: 'Implied EV range', math: '8.0 × 165 = 1,320   9.0 × 165 = 1,485' },
            { label: 'Equity value range', math: '1,320 − 300 = 1,020   1,485 − 300 = 1,185' },
            { label: 'Implied share price range', math: '1,020 ÷ 50 = $20.40   1,185 ÷ 50 = $23.70' },
            { label: 'Compare: the mean would have implied', math: '(9.5 × 165 − 300) ÷ 50 = (1,567.5 − 300) ÷ 50 = $25.35' },
          ],
          takeaway: 'Each turn of EBITDA here is worth `165 ÷ 50 = $3.30` per share. Using the mean instead of the median would have overstated value by about `$3` because of one outlier.',
        },
      ],
      sandbox: 'football-field',
      sandboxPrompt: 'Drag the comps low slider to 4.0x and the high slider to 16.0x: the comps bar now runs from about $4 to $28, which tells a board nothing. Each turn of EBITDA is worth $2 a share here ($200 EBITDA ÷ 100 shares). Now tighten it to 7.5x to 8.5x and watch the bar shrink to $11 to $13. Picking a defensible range is most of the job.',
      keyPoints: [
        'Add back one-time charges, subtract one-time gains. Tax-effect adjustments for net income and EPS, not for EBITDA.',
        'Apply the same scrubbing to every peer and to the target.',
        'Anchor on the median and interquartile range. Exclude negative or absurd multiples as NM.',
        'Value per turn of multiple = `metric ÷ diluted shares`. Know it, because interviewers ask how sensitive your range is.',
      ],
    },

    // ------------------------------------------------------------------ L6
    {
      id: 'premiums-and-ranking',
      title: 'Control premiums and which method gives the highest value',
      minutes: 13,
      hook: 'Nobody sells a whole company at the price of one share. The gap is the control premium, and it explains why precedents usually sit on the right of the football field.',
      intuition: [
        'A share price is what a minority investor pays for a tiny slice with no say over strategy. Buying 100% gets you control: you can replace management, cut costs, combine the business with your own, and redirect all the cash. Sellers know this, so they demand a premium for handing it over.',
        'Buyers can afford that premium because of **synergies**: cost savings from closing duplicate offices, revenue gains from cross-selling. The premium is the buyer sharing some of those expected gains with the seller up front. Premiums of roughly 20% to 40% over the unaffected price are the usual interview rule of thumb for US public deals. Academic work points the same way (one large academic study of acquisitions in G7 countries found a median US control premium of about 30%), but individual deals vary widely, and premiums measured on enterprise value come out lower than those on share price.',
        'That gives the classic ordering. **Precedents** usually come out highest because the multiples already include a premium. **Trading comps** sit lower because they price minority stakes. The **DCF** can land anywhere, since it depends on your growth, margin, and discount rate assumptions. The **LBO** often comes in lowest, because a sponsor has no synergies and needs a high return.',
        'The ordering is a tendency, and interviewers love asking when it flips. Precedents can fall below comps if the deals happened in a weak market, if they were distressed sales, or if public markets today are unusually hot. A DCF can beat everything if the projections are optimistic or the market is depressed. An LBO can look rich when credit is cheap and plentiful.',
      ],
      analogy: {
        title: 'Mental model: renting a room vs. buying the building',
        body: [
          'Owning one share is like renting a room in a building. You get the benefit, but you cannot renovate or change the rent for anyone else.',
          'Buying the building lets you renovate, merge it with the one next door, and set the rules. You would pay more per square foot for that, and so does every acquirer.',
        ],
      },
      terms: [
        { term: 'Control premium', definition: '`Offer price ÷ Unaffected price − 1`. The extra a buyer pays over the minority trading price to acquire control.' },
        { term: 'Premiums paid analysis', definition: 'Applying the range of premiums paid in comparable public deals to the target\'s unaffected share price.' },
        { term: 'Synergies', definition: 'Cost savings or revenue gains from combining two companies. The economic justification for paying a premium.' },
        { term: 'Typical ordering', definition: 'Precedents usually highest, comps lower, DCF variable, LBO often the floor. Not a law: it flips with market conditions and assumptions.' },
      ],
      worked: [
        {
          title: 'Measure the premium from the right starting point',
          setup: 'Target traded at `$40` for months. Rumors of a sale push it to `$48`. A buyer announces an offer at `$52`.',
          steps: [
            { label: 'Premium to the unaffected price', math: '52 ÷ 40 − 1 = 30%' },
            { label: 'Premium to the rumor-inflated price', math: '52 ÷ 48 − 1 = 8.3%' },
            { label: 'Which one bankers use', math: 'Unaffected: 30%', note: 'The run-up already reflects the expected deal. Measuring from $48 understates what the buyer paid for control.' },
          ],
          takeaway: 'Always measure premiums from the unaffected price, before any leak or rumor. Otherwise the deal looks cheap when it isn\'t.',
        },
        {
          title: 'Does the premium pay for itself?',
          setup: 'Target equity value `$800m` before the deal. Buyer pays a `30%` premium. Expected cost synergies `$25m` per year, valued at `10x`, with `$30m` of one-time integration costs.',
          steps: [
            { label: 'Dollar premium paid', math: '800 × 30% = 240' },
            { label: 'Value of synergies (assume the 10x already reflects after-tax value)', math: '25 × 10 = 250' },
            { label: 'Net of integration costs', math: '250 − 30 = 220' },
            { label: 'Buyer\'s value created', math: '220 − 240 = -{(20)}', note: 'The buyer handed the seller more than all the synergies are worth.' },
          ],
          takeaway: 'The premium is a transfer of expected synergy value to the seller. Pay more than the synergies are worth and the buyer\'s shareholders lose, even if the deal "closes successfully".',
        },
      ],
      sandbox: 'football-field',
      sandboxPrompt: 'Set the control premium slider to 0%: the precedents bar collapses onto the comps bar ($10 to $14), because without a premium a deal multiple is just a trading multiple. Push it to 60% and precedents run to roughly $17 to $23. Then drag DCF WACC high to 14% and watch the DCF low end fall to about $4.50. The DCF is the most assumption-sensitive bar on the chart.',
      keyPoints: [
        'Control premium = offer ÷ unaffected price − 1. Use the unaffected price.',
        'Buyers fund the premium with expected synergies. Premium above synergy value destroys value for the acquirer.',
        'Usual ordering: precedents > comps; DCF anywhere; LBO often the floor.',
        'It flips when precedents come from weak markets or distressed sales, when public markets are frothy, when DCF assumptions are aggressive, or when credit is unusually cheap.',
      ],
    },
  ],

  questions: [
    // ------------------------------------------------------------------ EASY
    {
      id: 'e1',
      kind: 'easy',
      lessonId: 'three-lenses',
      prompt: 'Walk me through the main valuation methodologies.',
      answer: [
        '**Trading comps**: value the company using the multiples (e.g. EV/EBITDA) at which similar public companies trade today. Market-based, minority stake.',
        '**Precedent transactions**: use the multiples paid in past acquisitions of similar companies. Includes a control premium.',
        '**DCF**: project unlevered free cash flows, add a terminal value, discount at WACC. Intrinsic value.',
        'Supporting references: **LBO analysis** (what a sponsor could pay), **52-week trading range**, **analyst price targets**. All shown together on a **football field**.',
      ],
      script:
        'There are three core methods. Trading comps value the company off what the market pays today for similar public companies, using multiples like EV to EBITDA. Precedent transactions look at what acquirers actually paid for similar companies in past deals, so they include a control premium. A DCF values the company on its own projected cash flows, discounted at its cost of capital. Bankers also show an LBO analysis, the 52-week range and analyst targets as reference points, and put everything on a football field.',
    },
    {
      id: 'e2',
      kind: 'easy',
      lessonId: 'three-lenses',
      prompt: 'What is a football field, and how would a board use it?',
      answer: [
        'A horizontal bar chart showing the implied value range (usually per share) from each methodology: comps, precedents, DCF, LBO, plus the 52-week range and analyst targets.',
        'The current share price and the proposed offer are drawn as vertical lines.',
        'A board uses it to judge whether an offer is fair: an offer above the comps range and inside or above the precedents and DCF ranges is easier to defend. It is the core exhibit behind a fairness opinion.',
      ],
      script:
        'A football field is a chart with one horizontal bar per valuation method: trading comps, precedents, DCF, usually an LBO, plus the 52-week range and analyst price targets. You overlay the current share price and the offer price as vertical lines. It lets a board see in one picture where an offer sits relative to every way of valuing the company. If the offer is above the comps range and in the upper part of precedents and the DCF, the board can defend it as fair.',
    },
    {
      id: 'e3',
      kind: 'easy',
      lessonId: 'comp-sets',
      prompt: 'How do you pick comparable companies? How is the precedent set different?',
      answer: [
        'Start with **industry** (same products, same customers), then **size** (revenue or market cap in a similar range), then **geography**. Then check the financial profile: growth, margins, leverage.',
        'Tier the list into core and broader comps when perfect matches are scarce.',
        'For precedents, add **recency** (usually the last few years, since market conditions change) and **deal type**: control acquisitions only, excluding minority stakes and distressed sales, and noting strategic vs. financial buyers.',
      ],
      script:
        'I\'d screen first on industry, meaning similar products and customers, then on size, then geography. After that I\'d check that the financial profile lines up: growth rates, margins and leverage, since those drive the multiple. Usually you end up with a core group and a broader group. For precedents I\'d use the same screens but add recency, because deals from a different credit environment are less relevant, and I\'d stick to control transactions, leaving out minority stakes and distressed sales.',
    },
    {
      id: 'e4',
      kind: 'easy',
      lessonId: 'multiples',
      prompt: 'Why do we use EV/EBITDA and not EV/Net Income or Equity Value/EBITDA?',
      answer: [
        'The numerator and denominator must refer to the same group of capital providers.',
        'EBITDA is before interest, so it is available to both lenders and shareholders. Enterprise value is the value of the business to both, so they match.',
        'Net income is after interest, so it belongs only to shareholders and pairs with equity value (P/E). `EV / Net Income` or `Equity Value / EBITDA` mixes the two and gives a meaningless number.',
      ],
      script:
        'It comes down to matching. Enterprise value represents all capital providers, debt and equity, so it has to pair with a metric that is available to all of them, which means something before interest, like revenue, EBITDA or EBIT. Net income is after interest has been paid to lenders, so it belongs only to equity holders and pairs with equity value, which is the P/E ratio. Mixing them, like EV over net income, compares two different groups and gives you a number that doesn\'t mean anything.',
    },
    {
      id: 'e5',
      kind: 'easy',
      lessonId: 'multiples',
      prompt: 'When would you use EV/Revenue instead of EV/EBITDA, and when would you use P/E?',
      answer: [
        '**EV/Revenue**: when the company or its peers have negative or tiny EBITDA (early-stage tech, newly commercial biotech, turnarounds), or when margins are expected to converge across peers.',
        '**EV/EBITDA**: the default for profitable companies. Neutral to capital structure, taxes and D&A policy.',
        '**P/E**: mature, stable companies with similar capital structures, and financial institutions (banks, insurers) where interest is an operating cost.',
      ],
      script:
        'EV to EBITDA is my default for profitable companies because it isn\'t affected by capital structure, tax differences or D&A policy. I\'d move to EV to revenue when EBITDA is negative or very small, like an early-stage software company, because the EBITDA multiple either doesn\'t exist or isn\'t meaningful. P/E works for mature companies with similar leverage, and it\'s one of the main multiples for banks and insurers, where interest is part of operations rather than financing.',
    },
    {
      id: 'e6',
      kind: 'easy',
      lessonId: 'ltm-ntm-calendarization',
      prompt: 'How do you calculate LTM figures, and what is calendarization?',
      answer: [
        '`LTM = Most recent fiscal year + Current year-to-date − Prior year-to-date`. It gives the 12 months ending at the latest quarter.',
        'It only applies to income statement and cash flow items. Balance sheet figures come straight from the latest filing.',
        '**Calendarization** puts companies with different fiscal year-ends on the same calendar year by weighting the two overlapping fiscal years by months. For a June year-end: `CY = 50% × FY1 + 50% × FY2`.',
      ],
      script:
        'To get LTM, you take the last full fiscal year, add the year-to-date numbers from the latest quarterly filing, and subtract the same year-to-date period from the prior year. That gives you the twelve months ending at the most recent quarter. You only do that for income statement and cash flow items. Calendarization is for comparing companies with different fiscal year-ends: you blend the two fiscal years that overlap a calendar year, weighted by months, so every peer covers the same period.',
    },
    {
      id: 'e7',
      kind: 'easy',
      lessonId: 'scrubbing-and-applying',
      prompt: 'What are non-recurring items, and why do you adjust for them in comps?',
      answer: [
        'One-time charges or gains that won\'t repeat: restructuring, impairments, litigation settlements, M&A costs, gains or losses on asset sales.',
        'Multiples are meant to price **ongoing** earning power. Leaving a one-time charge in depresses EBITDA and inflates the multiple; leaving a one-time gain in does the opposite.',
        'Add back charges, subtract gains. EBITDA adjustments are pre-tax; net income and EPS adjustments are tax-effected. Apply the same treatment to every peer.',
      ],
      script:
        'Non-recurring items are one-time charges or gains, like a restructuring charge, a legal settlement, an impairment or a gain from selling a building. Multiples are supposed to capture what the business earns on an ongoing basis, so I\'d add back the one-time charges and subtract the one-time gains to get adjusted EBITDA. For net income I\'d tax-effect those adjustments. The key is doing it the same way for every peer and the target, otherwise the multiples aren\'t comparable.',
    },
    {
      id: 'e8',
      kind: 'easy',
      lessonId: 'premiums-and-ranking',
      prompt: 'Which valuation methodology usually gives the highest value, and why?',
      answer: [
        'Precedent transactions usually come out highest because the multiples include a **control premium**: buyers pay above the trading price to get control and synergies.',
        'Trading comps are usually lower because they price minority stakes.',
        'The DCF is the most variable and can land anywhere depending on assumptions. The LBO is often the lowest because sponsors need high returns and lack synergies.',
        'The ordering can flip with market conditions (see the hard questions).',
      ],
      script:
        'Precedent transactions usually give the highest value, because the multiples reflect prices paid for whole companies, which include a control premium that buyers justify with synergies. Trading comps tend to be lower since they reflect minority, non-controlling stakes. The DCF is the most variable, it can end up highest or lowest depending on the growth and discount rate assumptions. The LBO is often the floor. That said, it isn\'t a rule, and it can flip depending on the market.',
    },

    // ------------------------------------------------------------------ HARD
    {
      id: 'h1',
      kind: 'hard',
      lessonId: 'three-lenses',
      prompt: 'Your DCF comes out well below the trading comps range. Why might that happen, and which do you trust?',
      direct:
        'Comps tell you what the market pays; the DCF tells you what your assumptions say. A gap means the market is pricing in faster growth, higher margins, or a lower discount rate than your model, or the peers are better businesses, or the sector is richly valued. I would reverse-engineer what the market price implies, check whether the comp set is too rosy, and present both rather than pick one.',
      steps: [
        'Example: EBITDA `$100m`, steady-state FCF `$50m`, WACC `10%`, perpetual growth `2%`. Gordon growth EV ≈ `50 × 1.02 ÷ (10% − 2%) = 51 ÷ 0.08 = $637.5m`, or about `6.4x` EBITDA.',
        'Peers trade at `12x`, so comps imply `$1,200m`. The DCF is almost half.',
        'Reverse-engineer: what growth makes the DCF hit `$1,200m`? `50(1 + g) ÷ (0.10 − g) = 1,200` → `50 + 50g = 120 − 1,200g` → `1,250g = 70` → `g = 5.6%`.',
        'So the market is effectively assuming 5.6% growth forever, or a much lower discount rate. Ask whether that is plausible for this company.',
        'Other causes: conservative projections (management case vs. your case), a high WACC from a high beta or small-cap premium, peers with better growth or margins than the target, or a sector-wide rally in multiples.',
      ],
      trap:
        'Saying "the DCF is wrong" or "the market is wrong" without a mechanism. The strong answer names specific drivers (growth, margin, WACC, comp-set quality, sector sentiment) and shows how you would test them, ideally by backing out the implied growth rate.',
    },
    {
      id: 'h9',
      kind: 'hard',
      lessonId: 'three-lenses',
      prompt: 'A company has an industrial division and a fast-growing software division. How would you value it, and why might the stock trade below your number?',
      direct:
        'I would run a **sum of the parts**: value each division on its own peer multiples, subtract capitalized corporate overhead and net debt, and compare the result to the market price. Conglomerates often trade at a discount to SOTP because investors cannot buy the parts separately, capital may be misallocated across divisions, and the structure is harder to analyze. The gap is the argument for a spin-off or a sale, net of tax leakage and separation costs.',
      steps: [
        'Industrial EBITDA `$300m` at peer `8x` → `$2,400m`. Software EBITDA `$100m` at peer `20x` → `$2,000m`.',
        'Corporate overhead `$50m` a year capitalized at a blended `10x` → `−$500m`. SOTP EV `2,400 + 2,000 − 500 = $3,900m`.',
        'Less net debt `$900m` → equity `$3,000m`. On `100m` shares → `$30.00` per share.',
        'Stock at `$25` → trades `25 ÷ 30 − 1 = −16.7%` below SOTP: the conglomerate discount.',
        'Refinements: add equity stakes and other non-consolidated assets at market value, subtract minority interest, and for a sale of a division subtract tax on the gain (a qualifying spin-off can be tax-free under IRC Section 355).',
        'Why not one blended multiple on total EBITDA? A single `11x` on `$400m` hides that most of the growth sits in one segment, and the blend shifts every time the mix changes.',
      ],
      trap:
        'Applying one peer set to the whole company, or forgetting corporate overhead (which inflates SOTP and overstates the discount). Another ding: assuming the discount is free money. Separation has real costs (dis-synergies, standalone overhead, taxes) that eat into it.',
    },
    {
      id: 'h3',
      kind: 'hard',
      lessonId: 'comp-sets',
      prompt: 'Your comps trade anywhere from 5x to 20x EBITDA. How do you get a useful range for the target?',
      direct:
        'A range that wide usually means the peers are not really comparable or are priced on different expectations. I would first check the set itself (business mix, distress, one-off EBITDA), then explain the spread with fundamentals, usually growth and margins, and select the subset or growth-adjusted multiple that matches the target\'s profile instead of taking a blind median.',
      steps: [
        'Check data first: is any peer\'s EBITDA depressed by one-off charges (inflating its multiple) or boosted by a gain? Scrub it.',
        'Check the set: remove distressed names and companies with different business models. Split into tiers.',
        'Plot multiple vs. growth. Example: peers growing `10%`, `20%`, `30%` trade at `6x`, `12x`, `18x`. That is about `0.6x` of multiple per point of growth.',
        'Target grows `15%`: interpolate → `6x + 5 × 0.6x = 9x`. Use a range around it, e.g. `8x` to `10x`.',
        'If no fundamental explains the spread, lean more heavily on the DCF and precedents and say the comps are of limited use.',
      ],
      trap:
        'Taking the average of 5x and 20x and calling it 12.5x. Interviewers want to hear that you diagnose why the range is wide and select peers based on the target\'s growth and margin profile.',
    },
    {
      id: 'h4',
      kind: 'hard',
      lessonId: 'multiples',
      prompt: 'How would you value a bank? Why not use EV/EBITDA or a standard DCF?',
      direct:
        'For a bank, debt (deposits, borrowings) is the raw material of the business and interest is its main operating cost, so separating "operations" from "financing" makes no sense, and EV and EBITDA are meaningless. Use equity-level multiples: **P/TBV** and **P/E**, cross-checked against ROTE. Intrinsically, use a **dividend discount model** with regulatory capital constraints instead of an unlevered DCF.',
      steps: [
        'Why EV fails: you cannot net out "debt" when deposits are the product. Interest expense is like COGS.',
        'Comps: P/TBV (book less goodwill and intangibles) and P/E. Multiples are driven by return on tangible equity vs. cost of equity.',
        'Justified P/TBV ≈ `(ROTE − g) ÷ (Cost of equity − g)`. Example: ROTE `15%`, cost of equity `10%`, growth `4%` → `(15 − 4) ÷ (10 − 4) = 11 ÷ 6 = 1.83x`.',
        'With tangible book of `$40` per share: `40 × 1.83 = $73.33` implied price.',
        'Intrinsic: a DDM. Project earnings, hold back enough to meet a target capital ratio (e.g. CET1), treat the rest as dividends, discount at the cost of equity.',
        'DDM in one line (Gordon growth): next year\'s dividend `$4.40`, cost of equity `10%`, growth `4%` → `4.40 ÷ (10% − 4%) = $73.33`. Same answer as the P/TBV route when the inputs are consistent: EPS `40 × 15% = $6.00`, retention `g ÷ ROTE = 4 ÷ 15 = 26.7%`, payout `73.3%` → dividend `$4.40`.',
        'Precedents for banks are usually quoted on P/TBV and P/E too, sometimes with a core deposit premium.',
      ],
      trap:
        'Saying "I\'d use EV/EBITDA like any other company" or "I\'d run an unlevered DCF with WACC". Another ding: using P/B without mentioning that goodwill and intangibles are stripped out for P/TBV.',
    },
    {
      id: 'h5',
      kind: 'hard',
      lessonId: 'multiples',
      prompt: 'How do you value a company with negative EBITDA?',
      direct:
        'EBITDA and P/E multiples are not meaningful, so move up the income statement or forward in time. Use EV/Revenue or EV/Gross Profit (current and forward years), operating metrics like EV/ARR or EV/subscribers, and a DCF that runs long enough for the company to reach steady-state profitability. You can also apply a peer multiple to a future year\'s EBITDA and discount that value back.',
      steps: [
        'Comps: EV/NTM Revenue or EV/Gross Profit, choosing peers with similar growth. Mark EBITDA multiples as NM.',
        'Operating metrics if the business is valued on units: EV/subscribers, EV/ARR, EV/users.',
        'Forward-multiple-and-discount: projected Year 3 EBITDA `$100m`, mature peers at `15x` → Year 3 EV `$1,500m`.',
        'Discount at a high required return, say `20%`, for 3 years: `1,500 ÷ 1.2³ = 1,500 ÷ 1.728 = $868m` today.',
        'DCF: project 10+ years until margins stabilize, put most of the value in the terminal value, and stress-test it heavily.',
        'Precedents: deals for similar-stage companies, often quoted on revenue.',
      ],
      trap:
        'Saying "you can\'t value it" or quoting a negative multiple. Also weak: jumping straight to EV/Revenue without explaining that peers must have a similar growth and margin path for a revenue multiple to mean anything.',
    },
    {
      id: 'h6',
      kind: 'hard',
      lessonId: 'ltm-ntm-calendarization',
      prompt: 'A fast-growing company trades at 60x LTM EBITDA while mature peers trade at 12x. Is it overvalued? Why do bankers use forward multiples for high-growth companies?',
      direct:
        'Not necessarily. LTM EBITDA for a fast grower is a snapshot of a much smaller business. On forward numbers the gap narrows sharply, and what remains may be justified by growth. Forward multiples price the company on the earnings it is about to produce, which is what investors are buying, so they compare growth companies more fairly.',
      steps: [
        'Growth company: EV `$1,200m`, LTM EBITDA `$20m`, NTM EBITDA `$40m`. LTM multiple `1,200 ÷ 20 = 60x`; NTM `1,200 ÷ 40 = 30x`.',
        'Mature peer: EV `$1,200m`, LTM EBITDA `$100m`, NTM `$105m`. LTM `12.0x`, NTM `1,200 ÷ 105 = 11.4x`.',
        'Going from LTM to NTM halved the growth company\'s multiple but barely moved the peer\'s. LTM overstated the gap.',
        'If the growth company keeps doubling, two-year-forward EBITDA would be `$80m`, or `15x`, close to the peer.',
        'Caveats: forward numbers are consensus estimates and can be optimistic. Compare against peers with similar growth. Precedents are usually shown on LTM because that is what the buyer saw at signing.',
      ],
      trap:
        'Calling it overvalued because 60x > 12x. The interviewer wants you to separate the multiple from the growth trajectory and to know that forward multiples carry estimate risk.',
    },
    {
      id: 'h7',
      kind: 'hard',
      lessonId: 'scrubbing-and-applying',
      prompt: 'Should you use the mean or the median of your comps? Show me why it matters.',
      direct:
        'The median, in most cases, because it is resistant to outliers. With small peer sets (five to ten names is typical), one company with depressed EBITDA or a takeover rumor can drag the mean a long way. Bankers usually show mean, median and the interquartile range, then pick a range using judgment.',
      steps: [
        'Peers at `7.0x`, `8.0x`, `8.5x`, `9.0x`, `25.0x`. The `25.0x` name has temporarily depressed EBITDA.',
        'Mean: `(7 + 8 + 8.5 + 9 + 25) ÷ 5 = 57.5 ÷ 5 = 11.5x`.',
        'Median: `8.5x`.',
        'Target EBITDA `$100m`: mean implies EV `$1,150m`, median `$850m`. The mean gives a value `1,150 ÷ 850 − 1 ≈ 35%` higher because of one company.',
        'Better still: investigate the outlier, scrub its EBITDA or mark it NM, and then the mean and median converge.',
      ],
      trap:
        'Saying "the mean, because it uses all the data" or treating the choice as arbitrary. Also weak: never mentioning that you would investigate the outlier rather than just mechanically excluding it.',
    },
    {
      id: 'h8',
      kind: 'hard',
      lessonId: 'premiums-and-ranking',
      prompt: 'Precedent transactions usually come out above trading comps. When would precedents be lower?',
      direct:
        'When the deals happened in a weaker market than today, when they were distressed or forced sales, when public markets are currently frothy, or when the deals involved minority stakes or stock consideration during a crash. The control premium still existed in each deal, but it was applied to a lower base.',
      steps: [
        'Timing: target EBITDA `$100m`, no net debt. Comps trade at `10x` to `11x` today → `$1,000m` to `$1,100m`.',
        'Most precedents were signed during a downturn at `6x` to `7x`, premium included → `$600m` to `$700m`. The premium was real, but on a depressed base.',
        'Distress: sellers in bankruptcy or covenant trouble accept low prices; no competitive auction.',
        'Frothy public market: if a sector rallies hard, trading multiples can run ahead of what disciplined acquirers have historically paid.',
        'Deal structure: minority investments, or deals where buyers took on big liabilities or paid in their own depressed stock.',
        'Fix: filter precedents for recency and comparable conditions, and say explicitly in the pitch why the bars are inverted.',
      ],
      trap:
        'Saying "never, there is always a control premium". The premium is relative to the trading price at the time of each deal, so if that base was low, precedents can sit below today\'s comps.',
    },
  ],

  cheatSheet: [
    {
      title: 'Methodologies and the football field',
      items: [
        { kind: 'rule', text: 'Three core methods: **trading comps** (minority, market today), **precedent transactions** (control, past deals), **DCF** (intrinsic). Comps and precedents are relative valuation.' },
        { kind: 'rule', text: 'Reference points: **LBO** (price a sponsor can pay at its target IRR; around 20% is the usual rule of thumb, varying with the fund and credit conditions), **52-week range**, **analyst price targets**.' },
        { kind: 'rule', text: 'Other methods worth naming: **sum of the parts**, **dividend discount model** (banks, utilities), **liquidation value** (distress), **replacement cost**, **premiums-paid analysis**.' },
        { kind: 'formula', label: 'Multiple → share price bridge', formula: 'Implied EV = Multiple × Metric;  Equity value = EV − Net debt (and other claims);  Price = Equity value ÷ Diluted shares' },
        { kind: 'formula', label: 'Equity multiple → price', formula: 'Implied price = P/E × EPS', note: 'No bridge needed for equity-value multiples.' },
        { kind: 'formula', label: 'Offer premium', formula: 'Premium = Offer price ÷ Unaffected price − 1' },
        { kind: 'formula', label: 'Value per turn of multiple', formula: 'Δ Price per 1.0x = Metric ÷ Diluted shares' },
        {
          kind: 'table',
          caption: 'Pros and cons at a glance',
          headers: ['Method', 'Strength', 'Weakness'],
          rows: [
            ['Trading comps', 'Current market data, easy to explain', 'Market can be wrong; no control premium; true peers may not exist'],
            ['Precedents', 'Reflects real prices paid for control', 'Stale data, few deals, deal-specific terms and synergies'],
            ['DCF', 'Driven by fundamentals, no peers needed', 'Very sensitive to WACC, growth, terminal value'],
            ['LBO', 'Sets a floor from sponsor economics', 'Depends on credit markets and return targets'],
          ],
        },
        { kind: 'qa', q: 'Which method do you trust most?', a: 'Depends on context. DCF for a stable, forecastable business; comps when good peers exist; precedents for a sale process. Triangulate.' },
        { kind: 'qa', q: 'Walk me through how you would value a company, end to end.', a: 'Understand the business and what drives value; pick peers and precedents; spread and scrub their financials (LTM, NTM, calendarized); select multiple ranges and apply them; build a DCF; add an LBO if a sponsor is a likely buyer; put every range on a football field and explain where the answer sits and why.' },
        { kind: 'qa', q: 'Which methodology would you use for company X?', a: 'Stable and profitable: DCF plus comps on EV/EBITDA. High growth or unprofitable: EV/Revenue or EV/ARR, long-horizon DCF. Sale process: precedents weighted heavily. Bank: P/TBV, P/E, DDM. REIT: P/FFO, NAV. E&P: NAV, EV/EBITDAX. Conglomerate: SOTP. Distressed: liquidation value.' },
        { kind: 'qa', q: 'When would you use a sum of the parts?', a: 'When divisions are in different industries with different growth and multiples. Value each on its own peers, subtract capitalized corporate overhead and net debt, and compare to the market price.' },
        { kind: 'qa', q: 'What is a conglomerate discount?', a: 'The tendency of multi-business companies to trade below their SOTP value (complexity, capital misallocation, investors cannot pick the parts). It is the usual case for a spin-off.' },
        { kind: 'qa', q: 'When do you NOT need to show an LBO bar?', a: 'When no sponsor could realistically buy the company: too large to finance, too little cash flow to service debt, or a regulated financial institution.' },
        { kind: 'qa', q: 'Two methods disagree sharply. What do you do?', a: 'Find the driver (growth, margin, WACC, comp-set quality, market timing), reverse-engineer what the market price implies, and present the range with an explanation instead of averaging the bars.' },
        { kind: 'qa', q: 'Pitch me a stock: how does valuation fit in?', a: 'State the thesis (what the market is missing), then the valuation: where it trades on NTM EV/EBITDA or P/E versus peers and its own history, what multiple it deserves if the thesis plays out, the implied price and upside, and the catalyst and the main risk.' },
      ],
    },
    {
      title: 'Picking comps and precedents',
      items: [
        { kind: 'rule', text: 'Comps screens in order: **industry → size → geography → financial profile** (growth, EBITDA margin, leverage).' },
        { kind: 'rule', text: 'Size heuristic: roughly half to double the target\'s revenue or market cap. Wider if peers are scarce.' },
        { kind: 'rule', text: 'Typical comp set: 5 to 10 names, tiered into core and broader.' },
        { kind: 'rule', text: 'Precedents add **recency** (often the last 3 to 5 years) and **deal type**: control deals only; flag or drop minority stakes, distressed sales, peak-market deals.' },
        { kind: 'rule', text: 'Note buyer type: strategics (synergies) usually pay more than financial sponsors.' },
        { kind: 'rule', text: 'Measure precedent premiums from the **unaffected** price (before rumors or leaks).' },
        { kind: 'qa', q: 'What if there are no good comps (a unique company)?', a: 'Comp by segment or by financial profile (similar growth and margins in adjacent industries), widen geography, tier the set, lean on DCF and precedents, and say so.' },
        { kind: 'qa', q: 'How is valuing a private company different?', a: 'Same methods, but data is thinner and less audited, you estimate beta and WACC from public peers (often with a size premium), and a minority stake may get a discount for lack of marketability (rule of thumb 20% to 30%, per Damodaran, who stresses it should vary by company). Precedents and an LBO bar often matter more because a sale is the likely exit.' },
        { kind: 'qa', q: 'Does a control premium cancel out the illiquidity discount?', a: 'Roughly, when you value 100% of a private company for a sale, which is why practitioners rarely apply both. The DLOM matters most for minority stakes.' },
        { kind: 'qa', q: 'Why might two similar companies trade at different multiples?', a: 'Different growth, margins, ROIC, risk (leverage, customer concentration, cyclicality), size and liquidity, or one-off items distorting the metric.' },
        { kind: 'qa', q: 'Strategic vs. financial buyer precedents?', a: 'Strategics can pay for synergies, so their deals usually show higher multiples. Split them or note buyer type so you do not anchor a sponsor-led process on strategic prices.' },
        { kind: 'qa', q: 'Limitations of precedent transactions?', a: 'Few truly comparable deals, stale market conditions, deal-specific factors (synergies, auction dynamics, form of consideration), and limited disclosure for private targets.' },
      ],
    },
    {
      title: 'Multiples: formulas and when to use them',
      items: [
        { kind: 'rule', text: '**Matching rule**: EV pairs with pre-interest metrics (revenue, EBITDA, EBIT, unlevered FCF). Equity value pairs with post-interest metrics (net income, EPS, levered FCF, book value).' },
        { kind: 'formula', label: 'EV / Revenue', formula: 'Enterprise value ÷ Revenue', note: 'Unprofitable or early-stage; peers with similar margin paths.' },
        { kind: 'formula', label: 'EV / EBITDA', formula: 'Enterprise value ÷ EBITDA', note: 'Default. Neutral to capital structure, tax and D&A policy.' },
        { kind: 'formula', label: 'EV / EBIT', formula: 'Enterprise value ÷ EBIT', note: 'Capital-intensive businesses where D&A approximates real reinvestment.' },
        { kind: 'formula', label: 'P / E', formula: 'Share price ÷ Diluted EPS  =  Equity value ÷ Net income', note: 'Mature companies, banks, insurers. Distorted by leverage and one-offs.' },
        { kind: 'formula', label: 'P / B and P / TBV', formula: 'Market cap ÷ Book equity;  Market cap ÷ (Book equity − Goodwill − Intangibles)' },
        { kind: 'formula', label: 'PEG', formula: 'P/E ÷ EPS growth rate (in %)', note: 'Rough growth-adjusted P/E.' },
        { kind: 'rule', text: 'Less mature → move up the income statement: EBITDA → gross profit → revenue → operating metrics.' },
        { kind: 'rule', text: 'Leverage changes P/E but not EV/EBITDA. Adding debt **lowers** P/E only when the after-tax cost of debt is below the earnings yield (E/P); if debt is more expensive than that, P/E **rises**.' },
        { kind: 'qa', q: 'Is 8x EBITDA cheap or expensive?', a: 'Meaningless on its own. Compare to peers with similar growth, margins and risk, and to the company\'s own history. 8x is rich for a slow-growth cyclical and cheap for a high-growth software name.' },
        { kind: 'qa', q: 'The stock price doubles. What happens to EV/EBITDA and P/E?', a: 'P/E doubles. EV/EBITDA rises by less than double if the company has net debt (only the equity part of EV doubled), and by more than double if it has net cash.' },
        { kind: 'qa', q: 'Why use EV/(EBITDA − CapEx)?', a: 'It penalizes capital-intensive companies that EV/EBITDA flatters. Useful when peers differ a lot in CapEx needs.' },
        { kind: 'qa', q: 'How does ROIC relate to the multiple?', a: 'For the same growth, a higher return on invested capital means less reinvestment is needed to grow, so more cash flow reaches investors and the company deserves a higher multiple.' },
        { kind: 'qa', q: 'Why not just use EBITDA as cash flow?', a: 'It ignores CapEx, working capital, taxes and interest. Fine as a comparison metric, dangerous as a cash proxy for capital-heavy businesses.' },
        { kind: 'qa', q: 'How do you value a cyclical company?', a: 'Apply multiples to normalized or mid-cycle EBITDA, since peak earnings make the stock look cheap and trough earnings make it look expensive. P/E on cyclicals is often highest at the bottom of the cycle.' },
        { kind: 'rule', text: 'Negative or absurdly high multiples are shown as **NM** and excluded from mean/median.' },
      ],
    },
    {
      title: 'Industry-specific multiples',
      items: [
        {
          kind: 'table',
          headers: ['Industry', 'Primary multiples', 'Why'],
          rows: [
            ['Banks', 'P/TBV, P/E, P/B', 'Debt is raw material; interest is an operating cost; EV meaningless'],
            ['Insurance', 'P/BV (often ex-AOCI), P/E; embedded value for life insurers', 'Balance sheet of financial assets; ex-AOCI strips unrealized bond gains and losses'],
            ['REITs', 'P/FFO, P/AFFO, P/NAV, implied cap rate', 'Real estate depreciation distorts net income; buildings often hold value'],
            ['Airlines, retail, restaurants', 'EV/EBITDAR', 'Neutralizes own-vs-lease decisions; add lease obligations to EV'],
            ['Oil & gas E&P', 'NAV, EV/EBITDAX, EV/proved reserves, EV/daily production', 'Finite reserves deplete; EBITDAX removes successful-efforts vs. full-cost differences'],
            ['Mining', 'P/NAV, EV/resources, EV/EBITDA', 'Value tied to the life and grade of deposits'],
            ['Utilities', 'P/E, EV/EBITDA, DDM, rate base multiples', 'Regulated returns on a rate base; stable dividends'],
            ['SaaS / subscription', 'EV/NTM Revenue, EV/ARR, EV/gross profit; Rule of 40', 'Often unprofitable during growth; recurring revenue is the asset'],
            ['Telecom, media, cable', 'EV/EBITDA, EV/subscribers', 'Value scales with the subscriber base'],
            ['Pre-revenue biotech', 'rNPV, EV/pipeline, precedents', 'No financials to multiply; binary clinical outcomes'],
          ],
        },
        { kind: 'formula', label: 'FFO (REITs)', formula: 'FFO = Net income + Real estate D&A + Impairments − Gains on property sales (+ losses);  AFFO = FFO − Recurring CapEx − Straight-line rent adj.' },
        { kind: 'formula', label: 'Cap rate and REIT NAV', formula: 'Cap rate = NOI ÷ Property value;  Property value = NOI ÷ Cap rate;  NAV = Property value + Other assets − Debt', note: 'Lower cap rate = higher value. NOI 50 at a 5% cap rate = 1,000.' },
        { kind: 'formula', label: 'EBITDAX (E&P)', formula: 'EBITDAX = EBITDA + Exploration expense', note: 'Matters for successful-efforts companies, which expense dry holes.' },
        { kind: 'formula', label: 'E&P NAV', formula: 'NAV = PV of cash flows from reserves (often PV-10, risked by reserve category) − Net debt', note: 'PV-10 = discounted at 10%, the SEC disclosure convention.' },
        { kind: 'formula', label: 'Rule of 40 (SaaS)', formula: 'Revenue growth % + Profit margin % ≥ 40', note: 'Margin is usually FCF or EBITDA margin. 30% growth + 15% FCF margin = 45, passes.' },
        { kind: 'formula', label: 'Bank DDM (Gordon)', formula: 'Price = Next year dividend ÷ (Cost of equity − g)', note: 'Dividends = earnings less what must be retained to hold the target CET1 ratio.' },
        { kind: 'formula', label: 'EBITDAR', formula: 'EBITDAR = EBITDA + Rent expense', note: 'EV must include lease liabilities for consistency. US GAAP (ASC 842) operating lease cost sits above EBITDA; IFRS 16 EBITDA is already pre-rent, so check the accounting before mixing US and IFRS peers.' },
        { kind: 'formula', label: 'Justified P/TBV (banks)', formula: 'P/TBV ≈ (ROTE − g) ÷ (Cost of equity − g)', note: 'ROTE = cost of equity → ~1.0x tangible book.' },
        { kind: 'formula', label: 'rNPV', formula: 'rNPV = Σ (Cash flow × Cumulative probability of reaching it) ÷ (1 + r)^t', note: 'Do not also add a risk premium for clinical risk to r.' },
        { kind: 'qa', q: 'How would you value a pre-revenue biotech with one drug in Phase II?', a: 'rNPV plus net cash, cross-checked with licensing deals and acquisitions of similar-stage assets. Example: success-case PV `$2,000m` × cumulative odds `30% × 60% × 90% = 16.2%` = `$324m`, less expected trial costs `50 + 150 × 30% = $95m` → `$229m`, plus `$100m` net cash = `$329m`.' },
        { kind: 'qa', q: 'How would you value an insurer?', a: 'P/BV (often excluding AOCI so bond-price swings do not distort book) and P/E against ROE; DDM for intrinsic value; embedded value for life insurers. Like banks, no EV/EBITDA.' },
        { kind: 'qa', q: 'Why not EV/EBITDA for a REIT?', a: 'You can, but P/FFO and P/AFFO are the convention because GAAP depreciation on buildings understates economic earnings, and NAV ties value directly to property cap rates.' },
      ],
    },
    {
      title: 'LTM, NTM, calendarization and scrubbing',
      items: [
        { kind: 'formula', label: 'LTM', formula: 'LTM = Last fiscal year + Current YTD − Prior-year YTD' },
        { kind: 'rule', text: 'LTM applies to income statement and cash flow items only. Balance sheet items: use the latest filing.' },
        { kind: 'formula', label: 'Calendarize (FYE in month m)', formula: 'CY = (m ÷ 12) × FY ending in CY  +  ((12 − m) ÷ 12) × FY ending next CY', note: 'June FYE (m = 6): 50/50. March FYE (m = 3): 25% / 75%.' },
        { kind: 'formula', label: 'NTM (time-weighted)', formula: 'NTM ≈ (Months left in current FY ÷ 12) × Current FY + (Months elapsed ÷ 12) × Next FY' },
        { kind: 'rule', text: 'Forward multiples (NTM, FY+1, FY+2) for high-growth companies and most trading comps; precedents usually on LTM (what the buyer saw at signing).' },
        { kind: 'rule', text: 'Calendarization assumes even earnings through the year. Be careful with seasonal businesses.' },
        { kind: 'rule', text: 'Scrub: **add back** restructuring, impairments, litigation, M&A costs, losses on asset sales; **subtract** gains on asset sales and other one-off income.' },
        { kind: 'formula', label: 'Adjusted net income', formula: 'Adj. NI = Reported NI + (Pre-tax adjustments × (1 − t))', note: 'EBITDA adjustments are pre-tax; NI and EPS adjustments are after-tax.' },
        { kind: 'rule', text: 'SBC: be consistent. Many bankers treat it as a real cost even when companies add it back in "adjusted EBITDA".' },
        { kind: 'rule', text: 'Use the **median** and interquartile range; the mean is vulnerable to outliers in small sets.' },
      ],
    },
    {
      title: 'Control premiums, ordering and rapid-fire answers',
      items: [
        { kind: 'rule', text: 'Control premiums of roughly 20% to 40% over the unaffected price are the usual rule of thumb for US public deals. Premiums on an EV basis run lower. Treat any figure as a range, not a law.' },
        { kind: 'rule', text: 'Buyers justify the premium with synergies. If premium > PV of synergies net of integration costs, the acquirer loses value.' },
        { kind: 'rule', text: 'Usual ordering: **precedents > comps**; **DCF** anywhere; **LBO** often the floor.' },
        { kind: 'qa', q: 'When are precedents below comps?', a: 'Deals done in a downturn, distressed or forced sales, frothy current public markets, minority-stake deals, stock deals during a crash.' },
        { kind: 'qa', q: 'When is the DCF highest?', a: 'Aggressive growth or margin assumptions, low WACC, high terminal growth, or a depressed market dragging comps down.' },
        { kind: 'qa', q: 'When is the DCF lowest?', a: 'Conservative projections, high WACC, or the market (and peers) pricing in more growth than your model.' },
        { kind: 'qa', q: 'When is the LBO not the floor?', a: 'When credit is cheap and plentiful and sponsors can use high leverage, LBO values can rival strategic values.' },
        { kind: 'qa', q: 'Negative EBITDA?', a: 'EV/Revenue or EV/Gross Profit on forward years, operating metrics, long-horizon DCF, or future-year multiple discounted back.' },
        { kind: 'qa', q: 'How do you value a bank?', a: 'P/TBV and P/E vs. ROTE; DDM for intrinsic value. Never EV/EBITDA.' },
        { kind: 'qa', q: 'Why use forward multiples for growth companies?', a: 'LTM understates a fast grower\'s earning power and makes it look expensive. Investors pay for what is coming.' },
        { kind: 'qa', q: 'Comps range is very wide?', a: 'Scrub outliers, re-tier the set, regress multiple vs. growth, select the subset matching the target.' },
        { kind: 'qa', q: 'Why not just apply a control premium to the comps range?', a: 'That is a premiums-paid analysis, and banks do show it. Precedents are still useful because they capture what buyers in this industry actually paid on fundamentals, including synergies specific to the sector.' },
        { kind: 'qa', q: 'What drives the size of a control premium?', a: 'Synergies available to the buyer, competition in the process (auction vs. one bidder), how undervalued the target was, form of consideration, and market conditions.' },
        { kind: 'qa', q: 'Should precedents be on LTM or NTM?', a: 'Usually LTM, because that is the financial information available at announcement and it is consistently disclosed. Forward deal multiples are sometimes shown when projections are public.' },
        { kind: 'qa', q: 'What is a premiums-paid analysis?', a: 'Apply the range of premiums paid in comparable public-target deals (e.g. 1-day, 1-week, 4-week unaffected) to the target\'s unaffected share price.' },
      ],
    },
  ],

  sources: [
    { name: 'Breaking Into Wall Street: Last Twelve Months (LTM) calculations and calendarization', url: 'https://breakingintowallstreet.com/kb/finance/last-twelve-months-ltm/' },
    { name: 'Breaking Into Wall Street: Comparable Company Analysis tutorial', url: 'https://breakingintowallstreet.com/kb/valuation/comparable-company-analysis-cca/' },
    { name: 'Breaking Into Wall Street: Equity Value vs. Enterprise Value and valuation multiples', url: 'https://breakingintowallstreet.com/kb/equity-value-enterprise-value/equity-value-vs-enterprise-value-and-valuation-multiples/' },
    { name: 'Breaking Into Wall Street: Biotech valuation', url: 'https://breakingintowallstreet.com/kb/biotech/biotech-valuation/' },
    { name: 'Rosenbaum & Pearl, Investment Banking: Valuation, LBOs, M&A and IPOs (Ch. 2, Precedent Transactions)', url: 'https://www.oreilly.com/library/view/investment-banking-2nd/9781118656211/c02.xhtml' },
    { name: 'Aswath Damodaran (NYU Stern): choosing the right relative valuation multiple', url: 'https://pages.stern.nyu.edu/~adamodar/pdfiles/eqnotes/relchoic.pdf' },
    { name: 'Wall Street Prep: LTM vs. NTM multiples', url: 'https://wallstreetprep.com/knowledge/ltm-vs-ntm-multiples' },
    { name: 'Wall Street Prep: Calendarization', url: 'https://www.wallstreetprep.com/knowledge/calendarization/' },
    { name: 'Wall Street Prep: Precedent transaction analysis', url: 'https://www.wallstreetprep.com/knowledge/precedent-transaction-analysis/' },
    { name: 'Corporate Finance Institute: Valuation methods', url: 'https://corporatefinanceinstitute.com/resources/valuation/valuation-methods/' },
    { name: 'IB Interview Questions: which valuation method gives the highest and lowest value', url: 'https://ibinterviewquestions.com/guides/valuation-investment-banking/which-valuation-method-highest-lowest-value' },
    { name: 'IB Interview Questions: how to value a bank (FIG valuation)', url: 'https://ibinterviewquestions.com/blog/how-to-value-a-bank-fig-valuation' },
    { name: 'IB Interview Questions: valuation interview question bank', url: 'https://ibinterviewquestions.com/guides/valuation-investment-banking/questions' },
    { name: 'Wall Street Prep: It\'s all about valuation (finance interview questions)', url: 'https://www.wallstreetprep.com/knowledge/its-all-about-valuation-getting-at-the-heart-of-the-finance-interviews/' },
    { name: 'Aswath Damodaran (NYU Stern): illiquidity discounts', url: 'https://pages.stern.nyu.edu/adamodar/New_Home_Page/valquestions/illiquiddisc.htm' },
  ],
}
