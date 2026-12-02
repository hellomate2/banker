import type { Module } from '../types'

export const module4: Module = {
  id: 'dcf',
  number: 4,
  title: 'DCF & WACC',
  shortTitle: 'DCF & WACC',
  tagline: "A company is worth the cash it will produce, adjusted for when it arrives and how risky it is. Everything in this module is a way of making that sentence precise.",
  overview: [
    "The discounted cash flow model is the one valuation method that asks what a business is worth on its own terms, without looking at what the market pays for similar companies. That is why interviewers love it: you cannot fake your way through a DCF walkthrough, and every follow-up (why after-tax cost of debt, why unlever beta, why is terminal value so big) tests whether you understand the logic or just memorized the steps.",
    "Expect three kinds of questions. First, the walkthrough: six steps, said cleanly in under a minute. Second, the components: free cash flow, WACC, CAPM, beta, terminal value. Third, the twists: what happens if the company adds debt, what if terminal value is 80% of the answer, what if you discount the wrong cash flow at the wrong rate.",
    "Start with Lesson 1 even if time value of money feels obvious. Every hard question in this module comes back to one idea: a dollar's value depends on when it arrives and how sure you are of getting it. Lessons 2, 3, 4 and 6 use the **5-Year Mini-DCF** sandbox. Move the sliders until you can predict which way the share price goes before you let go.",
  ],
  lessons: [
    // ------------------------------------------------------------------ L1
    {
      id: 'time-value',
      title: 'Time value of money: why a dollar later is worth less',
      minutes: 11,
      hook: "Before you can value a company, you need one tool: a way to compare cash today with cash in five years.",
      intuition: [
        "Someone offers you $100 today or $100 a year from now. You take it today, every time. You could put it in Treasuries and have more than $100 next year, and you also avoid the risk that the person never pays.",
        "So money in the future has to be shrunk before you can compare it with money today. The rate you shrink it by is the return you could have earned elsewhere on something equally risky. Finance people call that your **opportunity cost**, and the shrinking is called **discounting**.",
        "If you can earn 10% a year, then $110 next year is worth exactly $100 today, because $100 invested today grows into $110. Run that backwards: `$110 ÷ 1.10 = $100`. Two years out, you divide by `1.10` twice.",
        "Riskier cash flows get a higher discount rate. A promise from the US Treasury and a promise from a startup are both \"pay you $100 next year\", but you would pay a lot less for the startup's promise. The discount rate is where risk enters the valuation.",
        "A company is just a long series of future cash flows. Discount each one back to today, add them up, and you have its value. That is the entire DCF. The rest of this module is detail about which cash flows, which rate, and what to do about the cash flows after year 5.",
      ],
      analogy: {
        title: 'Real-world anchor: why rising rates hit growth stocks hardest',
        body: [
          "When the Fed raised rates sharply in 2022, long-duration growth stocks fell much harder than steady dividend payers. The DCF explains why. A company whose cash flows mostly arrive 10 or 20 years out gets divided by `(1 + r)` many more times than one that earns its money now.",
          "Raise `r` a little, and a cash flow in year 20 shrinks far more than one in year 2. Same math as a long-dated bond losing more value than a short one when yields rise.",
        ],
      },
      terms: [
        { term: 'Present value (PV)', definition: "What a future cash flow is worth today. `PV = CF ÷ (1 + r)^t`, where `t` is the number of years until the cash arrives." },
        { term: 'Discount rate', definition: "The annual return you require to wait for the cash and bear its risk. Higher risk, higher rate, lower present value." },
        { term: 'Discount factor', definition: "`1 ÷ (1 + r)^t`. Multiply a cash flow by it to get present value. At 10%, year 1 is `0.909`, year 2 is `0.826`, year 3 is `0.751`." },
        { term: 'Perpetuity', definition: "A cash flow that continues forever. Its value is finite because distant flows shrink to almost nothing: `PV = CF ÷ r`." },
        { term: 'Growing perpetuity (Gordon Growth)', definition: "A cash flow that grows at rate `g` forever: `PV = CF₁ ÷ (r − g)`, where `CF₁` is next year's cash flow. Only works if `g < r`." },
      ],
      worked: [
        {
          title: 'Discounting a three-year stream',
          setup: "You will receive `$100` at the end of each of the next three years. Your discount rate is `10%`.",
          steps: [
            { label: 'Year 1: divide by 1.10 once', math: '100 ÷ 1.10 = 90.91' },
            { label: 'Year 2: divide by 1.10 twice', math: '100 ÷ 1.10² = 100 ÷ 1.21 = 82.64' },
            { label: 'Year 3: divide by 1.10 three times', math: '100 ÷ 1.10³ = 100 ÷ 1.331 = 75.13' },
            { label: 'Add them up', math: '90.91 + 82.64 + 75.13 = 248.69', note: "You get $300 in total, but it is worth about $249 today because you have to wait for most of it." },
          ],
          takeaway: "Each extra year of waiting costs you another factor of `1.10`. Later dollars count for less.",
        },
        {
          title: 'From a stream to forever',
          setup: "Same `10%` rate. First, `$100` every year forever. Then `$100` next year growing `2%` a year forever.",
          steps: [
            { label: 'Flat perpetuity', math: 'PV = 100 ÷ 10% = 1,000', note: "Sanity check: $1,000 in the bank at 10% pays exactly $100 a year forever." },
            { label: 'Growing perpetuity: subtract growth from the rate', math: 'PV = 100 ÷ (10% − 2%) = 100 ÷ 0.08 = 1,250' },
            { label: 'Compare', math: '1,250 − 1,000 = +{250}', note: "Two points of growth added 25% to the value. Small changes in g move perpetuity values a lot." },
          ],
          takeaway: "The growing perpetuity formula is the terminal value formula you will use in every DCF. Remember it as `next year's cash ÷ (r − g)`.",
        },
      ],
      keyPoints: [
        "A dollar later is worth less because you could invest today's dollar, and because later dollars are less certain.",
        "`PV = CF ÷ (1 + r)^t`. The discount rate captures both waiting and risk.",
        "Perpetuity: `CF ÷ r`. Growing perpetuity: `CF₁ ÷ (r − g)`, valid only if `g < r`.",
        "Long-dated cash flows are the most sensitive to the discount rate.",
      ],
    },

    // ------------------------------------------------------------------ L2
    {
      id: 'dcf-walkthrough',
      title: 'The DCF in six steps',
      minutes: 15,
      hook: "\"Walk me through a DCF\" is the most-asked valuation question in banking. You need a version you can say in 45 seconds and defend for 20 minutes.",
      intuition: [
        "Imagine buying the whole company: every share and every loan, so you own it free and clear. What would you pay? You would pay the value today of all the cash the business throws off for the rest of its life, after taxes and after the reinvestment it needs to keep growing.",
        "Nobody can forecast cash flows forever, so a DCF splits the future in two. For the first 5 to 10 years you project the cash flows line by line. After that you assume the business settles into a steady state and capture everything beyond the forecast with a single number, the **terminal value**.",
        "You then discount both pieces back to today at a rate that reflects the risk to everyone who funded the company, lenders and shareholders together. That rate is the **WACC**. The sum is what the whole business is worth: **enterprise value**.",
        "Shareholders only own what is left after lenders are paid, so you subtract net debt to get **equity value**, then divide by diluted shares for a value per share. Finally, because every input is an estimate, you show a range with a **sensitivity table**.",
        "Memorize it as six moves: **project, set the rate, terminal value, discount, sum, bridge**. Then add \"and I sensitize the key assumptions\" at the end.",
      ],
      analogy: {
        title: 'Mental model: buying a rental building',
        body: [
          "You are offered an apartment building. You project rents minus maintenance and taxes for five years, then estimate what you could sell the building for at the end of year 5. You discount all of it at the return you would demand for a property this risky.",
          "That total is what the building is worth. If there is a mortgage on it, the equity you would actually own is the value minus the mortgage. A DCF is that exact exercise applied to a company: the rent is free cash flow, the sale price is terminal value, the mortgage is net debt.",
        ],
      },
      terms: [
        { term: 'Unlevered free cash flow (UFCF)', definition: "Cash the business generates for all capital providers, before any interest or debt payments: `EBIT × (1 − t) + D&A − CapEx − ΔNWC`." },
        { term: 'WACC', definition: "Weighted average cost of capital. The blended return required by debt and equity holders, weighted by market value. Used to discount UFCF." },
        { term: 'Terminal value (TV)', definition: "The value at the end of the projection period of all cash flows after it. Estimated with Gordon Growth or an exit multiple." },
        { term: 'Enterprise value (EV)', definition: "PV of projected UFCF + PV of terminal value. The value of the operating business to all capital providers." },
        { term: 'Equity bridge', definition: "`Equity value = EV − debt − preferred − noncontrolling interest + cash`. Divide by diluted shares for value per share." },
        { term: 'Sensitivity table', definition: "A grid showing implied value across ranges of two assumptions, usually WACC against terminal growth or exit multiple." },
      ],
      worked: [
        {
          title: 'A complete DCF by hand',
          setup: "UFCF is `$100`, `$110`, `$121` in years 1 to 3. WACC `10%`. Terminal growth `2%`. Net debt `$300`. `100` diluted shares.",
          steps: [
            { label: 'Step 1: projected UFCF (given)', math: 'Yr1 100 · Yr2 110 · Yr3 121' },
            { label: 'Step 2: discount rate (given)', math: 'WACC = 10%' },
            { label: 'Step 3: terminal value at end of year 3 (Gordon Growth)', math: 'TV = 121 × 1.02 ÷ (10% − 2%) = 123.42 ÷ 0.08 = 1,542.75' },
            { label: 'Step 4a: discount each UFCF', math: '100 ÷ 1.10 = 90.91 · 110 ÷ 1.21 = 90.91 · 121 ÷ 1.331 = 90.91', note: "Coincidence of the numbers: cash grows at exactly the discount rate, so each PV is the same." },
            { label: 'Step 4b: discount the terminal value three years', math: '1,542.75 ÷ 1.331 = 1,159.09', note: "TV sits at the end of year 3, so it gets year 3's discount factor." },
            { label: 'Step 5: sum to enterprise value', math: '90.91 × 3 = 272.73  →  272.73 + 1,159.09 = 1,431.82' },
            { label: 'Step 6: bridge to equity, then per share', math: '1,431.82 − 300 = 1,131.82  →  ÷ 100 = $11.32' },
            { label: 'Check: how much of EV came from the terminal value?', math: '1,159.09 ÷ 1,431.82 = 81%', note: "Very high, partly because we only projected 3 years. Lesson 6 covers why that matters." },
          ],
          takeaway: "Project, rate, terminal, discount, sum, bridge. Six moves, and the arithmetic never gets harder than this.",
        },
        {
          title: 'Reading year 1 of the sandbox',
          setup: "The sandbox starts at revenue `$1,000`, growth `8%`, EBITDA margin `25%`, D&A `4%` of revenue, CapEx `5%`, NWC `10%` of the revenue change, tax `25%`, WACC `9%`.",
          steps: [
            { label: 'Revenue', math: '1,000 × 1.08 = 1,080' },
            { label: 'EBITDA and D&A', math: '1,080 × 25% = 270 · D&A = 1,080 × 4% = 43.2' },
            { label: 'EBIT, then tax it as if the company had no debt', math: 'EBIT = 270 − 43.2 = 226.8  →  NOPAT = 226.8 × 75% = 170.1' },
            { label: 'Add back D&A, subtract CapEx and the NWC build', math: 'CapEx = 54 · ΔNWC = 80 × 10% = 8  →  170.1 + 43.2 − 54 − 8 = 151.3' },
            { label: 'Discount one year at 9%', math: '151.3 ÷ 1.09 = 138.8' },
          ],
          takeaway: "Every column of the sandbox table is this same five-line calculation. If you can do year 1 by hand, you can audit any DCF.",
        },
      ],
      sandbox: 'dcf',
      sandboxPrompt: "Leave everything at defaults and trace year 1 against the worked example above (UFCF `151.3`). Then read the bottom box top to bottom: sum of PVs, PV of TV, EV, minus `$500` net debt, divided by `100` shares. You should land on about `$22.91`. Say the six steps out loud as your eye moves down.",
      keyPoints: [
        "1) Project UFCF 5-10 years. 2) Calculate WACC. 3) Estimate terminal value. 4) Discount UFCF and TV to today. 5) Sum to EV. 6) Bridge to equity value and per-share value.",
        "Close with: \"and I'd run sensitivity tables on WACC and terminal growth or exit multiple.\"",
        "UFCF + WACC gives enterprise value, so you must subtract net debt to get to equity.",
        "Terminal value is discounted using the final projection year's discount factor.",
      ],
    },

    // ------------------------------------------------------------------ L3
    {
      id: 'free-cash-flow',
      title: 'Unlevered vs. levered free cash flow',
      minutes: 13,
      hook: "Every cash flow belongs to someone. Match the cash flow to its owners, and the discount rate and the output fall into place.",
      intuition: [
        "A company's operating cash is a pie that gets split between two groups: lenders, who get interest and principal, and shareholders, who get whatever is left. Before you value anything, decide which slice you are measuring.",
        "**Unlevered free cash flow** is the whole pie. It is the cash the operations produce after taxes and reinvestment, measured *before* anyone is paid interest. It is what the business would generate if it had no debt at all, which is why it is called unlevered.",
        "**Levered free cash flow** is the shareholders' slice. Start from net income (already after interest), make the same cash adjustments, then subtract any required debt repayment and add any new borrowing. What remains could be paid out to shareholders.",
        "Here is the matching rule that answers half the questions in this lesson. The whole pie belongs to lenders and shareholders, so you discount it at their blended required return (WACC) and get the value of the whole business (enterprise value). The shareholders' slice belongs only to shareholders, so you discount it at the cost of equity and get equity value directly.",
        "Banks use unlevered FCF almost always. It lets you value the business separately from how it happens to be financed, and capital structures change, especially in an M&A or LBO context.",
      ],
      analogy: {
        title: 'Mental model: the restaurant and the landlord',
        body: [
          "A restaurant generates $100 of cash a year after food, staff and new equipment. That $100 is unlevered FCF. The owner borrowed to open it and owes the bank $30 a year in interest and principal. The $70 left for the owner is levered FCF.",
          "A buyer of the whole restaurant (taking over the loan) cares about the $100. A buyer of just the owner's stake cares about the $70. Same restaurant, two valuations, two different cash flows.",
        ],
      },
      terms: [
        { term: 'NOPAT', definition: "Net operating profit after tax: `EBIT × (1 − t)`. Taxes computed as if the company had no interest expense." },
        { term: 'Unlevered FCF (FCFF)', definition: "`EBIT × (1 − t) + D&A − CapEx − ΔNWC` (plus other non-cash items like SBC, if you add them back). Discount at **WACC** → **enterprise value**." },
        { term: 'Levered FCF (FCFE)', definition: "`Net income + D&A − CapEx − ΔNWC − mandatory debt repayment + new borrowing`. Discount at **cost of equity** → **equity value**." },
        { term: 'Interest tax shield', definition: "Taxes saved because interest is deductible: `Interest × t`. Excluded from UFCF and captured in WACC through the after-tax cost of debt." },
        { term: 'ΔNWC', definition: "Change in net working capital. An increase consumes cash and is subtracted." },
      ],
      worked: [
        {
          title: 'Same company, both cash flows',
          setup: "EBITDA `$200`, D&A `$40`, interest expense `$20`, tax `25%`, CapEx `$50`, increase in NWC `$10`, mandatory debt repayment `$15`.",
          steps: [
            { label: 'EBIT', math: '200 − 40 = 160' },
            { label: 'UFCF: tax EBIT directly (ignore interest)', math: 'NOPAT = 160 × 75% = 120' },
            { label: 'UFCF: add back D&A, subtract CapEx and ΔNWC', math: '120 + 40 − 50 − 10 = 100' },
            { label: 'LFCF: start below interest', math: 'Pre-tax = 160 − 20 = 140  →  NI = 140 × 75% = 105' },
            { label: 'LFCF: same cash adjustments', math: '105 + 40 − 50 − 10 = 85' },
            { label: 'LFCF: subtract the debt repayment', math: '85 − 15 = 70' },
            { label: 'Reconcile the gap', math: '100 − 70 = 30 = after-tax interest (20 × 75% = 15) + repayment (15)', note: "Interest only costs $15 after tax because it saved $5 of taxes." },
          ],
          takeaway: "UFCF minus after-tax interest minus net debt repayment equals LFCF. The difference is exactly what the lenders take.",
        },
        {
          title: 'D&A goes up by $10. What happens to UFCF?',
          setup: "Same company, `25%` tax. D&A rises from `$40` to `$50`; CapEx and everything else unchanged, and D&A is tax-deductible.",
          steps: [
            { label: 'EBIT falls by the D&A increase', math: '160 − 10 = 150' },
            { label: 'NOPAT falls by the after-tax amount', math: '150 × 75% = 112.5  (−7.5)' },
            { label: 'Add back the larger D&A', math: '112.5 + 50 − 50 − 10 = 102.5' },
            { label: 'Net change', math: '102.5 − 100 = +{2.5} = 10 × 25%' },
          ],
          takeaway: "Higher D&A raises UFCF by `D&A × t`, the tax shield. Same logic as the three-statement walk, now inside a DCF.",
        },
      ],
      sandbox: 'dcf',
      sandboxPrompt: "Drag the D&A slider from `4.0%` to `5.0%` and watch year 1. D&A rises by `10.8` (`1% × 1,080`), and UFCF rises from `151.3` to `154.0`, a gain of `2.7 = 10.8 × 25%`. Then set tax to `0%` and repeat: the gain disappears.",
      keyPoints: [
        "UFCF = `EBIT(1 − t) + D&A − CapEx − ΔNWC`. Discount at WACC → EV.",
        "LFCF = `NI + D&A − CapEx − ΔNWC − net debt repayment`. Discount at cost of equity → equity value.",
        "Match the cash flow to its owners, and the rate to the same owners. Mixing them is a classic ding.",
        "UFCF ignores interest entirely. The interest tax shield lives in WACC instead.",
        "Why not discount net income? It includes non-cash items (D&A), ignores cash spent on CapEx and working capital, and is after interest, so it belongs to neither all investors nor cleanly to shareholders. Free cash flow fixes all three.",
      ],
    },

    // ------------------------------------------------------------------ L4
    {
      id: 'wacc',
      title: 'WACC, CAPM and the cost of debt',
      minutes: 15,
      hook: "The discount rate is where risk enters a DCF. Change it by one point and the answer can move 15-20%.",
      intuition: [
        "A company raises money from two groups and both want to be paid for their risk. Lenders get a contractual interest rate. Shareholders get no promise at all, so they demand a higher expected return. The company's overall hurdle rate is a blend of the two, weighted by how much of each it uses.",
        "The lender's cost is easy to see: the yield on the company's bonds or loans. But interest is tax-deductible, so every dollar of interest saves the company some tax. The true cost of debt is the **after-tax** rate, `Kd × (1 − t)`.",
        "The shareholder's required return has to be estimated. The standard tool is **CAPM**: start with what you could earn risk-free (a long-term Treasury), then add a premium for taking stock-market risk, scaled by how much this particular stock moves with the market. That scale factor is **beta**.",
        "Weights use **market values**, because WACC is the return investors demand on what their stakes are worth today. Book equity is a historical accounting number that can be far from what shareholders would pay or demand returns on.",
        "Equity is always more expensive than debt: shareholders are paid last in bankruptcy, get no contractual payments, and get no tax deduction for the company. That gap is why adding some debt lowers WACC, at least at first.",
        "One wrinkle for heavily borrowed companies: the tax shield is capped. In the US, Section 163(j) lets a company deduct interest only up to about 30% of a taxable-income measure. From 2022 through 2024 that measure was EBIT-like, which squeezed LBO-style borrowers; the 2025 tax law (the One Big Beautiful Bill Act) permanently switched it back to an EBITDA-like measure starting with 2025 tax years. If interest still exceeds the cap, the excess gets no current deduction, so `Kd × (1 − t)` overstates the shield on that slice.",
        "For a **private company** there is no stock price, so there is no observed beta and no market cap. You borrow unlevered betas from public comps, relever them at a target or industry capital structure, and often add a size premium. The cost of debt comes from the company's actual loans or a synthetic rating built from its interest coverage.",
      ],
      analogy: {
        title: 'Mental model: the mortgage and the investor partner',
        body: [
          "You buy a house with a 6% mortgage and cash from a partner who wants 11% because she gets paid only after the bank. Your blended cost depends on the mix: mostly mortgage, cheaper overall; mostly partner, more expensive.",
          "If the mortgage interest is tax-deductible, the bank effectively costs you less than 6%. WACC is this calculation done for a company.",
        ],
      },
      terms: [
        { term: 'WACC', definition: "`WACC = E/(D+E) × Ke + D/(D+E) × Kd × (1 − t)` (+ a preferred term if relevant). Weights at market value." },
        { term: 'CAPM', definition: "`Ke = Rf + β × ERP`. Cost of equity equals risk-free rate plus beta times the equity risk premium." },
        { term: 'Risk-free rate (Rf)', definition: "Spot yield, on the valuation date, of a long-term government bond in the currency of the cash flows. In the US, usually the 10-year Treasury (some firms use the 20- or 30-year to match the long life of equity). Pull the live number; do not memorize a level." },
        { term: 'Equity risk premium (ERP)', definition: "Extra annual return investors expect for holding the stock market instead of risk-free bonds. Bankers usually work in a 4-6% band. Two dated reference points: Damodaran's implied ERP for the S&P 500 was `4.23%` at January 1, 2026 (over a T-bond rate of `4.18%`), and Kroll's recommended US ERP was `5.0%` (effective September 2, 2025, still in place in its May 2026 update), paired with the higher of `3.5%` or the spot 20-year Treasury yield. The ERP and the Rf must be chosen as a pair." },
        { term: 'Size premium', definition: "An extra premium (often a few percentage points, larger for the smallest companies) some practitioners add to CAPM for small companies, on the evidence that small stocks have historically earned more than their beta predicts. Contested in academic work, but common in private-company and fairness-opinion valuations." },
        { term: 'Cost of preferred (Kp)', definition: "`Kp = annual preferred dividend ÷ preferred price`. No tax adjustment, because preferred dividends are not deductible. Gets its own weight in WACC if material." },
        { term: 'Section 163(j) cap', definition: "US rule limiting deductible business interest to roughly 30% of adjusted taxable income (plus interest income). The One Big Beautiful Bill Act (July 2025) permanently restored the EBITDA-based definition of that income for tax years beginning after December 31, 2024. Interest above the cap is carried forward, so for that slice the tax shield is delayed or lost and the true after-tax cost of debt is above `Kd × (1 − t)`." },
        { term: 'Beta (β)', definition: "How much a stock moves relative to the market. `β = 1` moves with the market, `β > 1` amplifies it, `β < 1` dampens it. Measures only non-diversifiable risk." },
        { term: 'Cost of debt (Kd)', definition: "The current market yield the company would pay to borrow today (YTM on its bonds, or a rating-based estimate). Not the historical coupon." },
      ],
      worked: [
        {
          title: 'Build a WACC from scratch',
          setup: "Risk-free rate `4%`, beta `1.2`, ERP `5.5%`. Pre-tax cost of debt `6%`, tax `25%`. Market value of equity `$800`, debt `$200`.",
          steps: [
            { label: 'Cost of equity via CAPM', math: 'Ke = 4% + 1.2 × 5.5% = 4% + 6.6% = 10.6%' },
            { label: 'After-tax cost of debt', math: 'Kd(1 − t) = 6% × 75% = 4.5%' },
            { label: 'Market-value weights', math: 'E = 800 ÷ 1,000 = 80% · D = 200 ÷ 1,000 = 20%' },
            { label: 'Weight and add', math: '80% × 10.6% + 20% × 4.5% = 8.48% + 0.90% = 9.38%' },
          ],
          takeaway: "WACC lands between the two costs, closer to the one the company uses more of.",
        },
        {
          title: 'Why book values give the wrong answer',
          setup: "Same company, but book equity on the balance sheet is only `$300` (shares issued years ago at low prices). Debt book value `$200`.",
          steps: [
            { label: 'Book weights', math: 'E = 300 ÷ 500 = 60% · D = 200 ÷ 500 = 40%' },
            { label: 'WACC with book weights', math: '60% × 10.6% + 40% × 4.5% = 6.36% + 1.80% = 8.16%' },
            { label: 'Compare with the market-value answer', math: '9.38% − 8.16% = 1.22 points too low', note: "Too low a WACC inflates every present value in the model." },
          ],
          takeaway: "Shareholders demand returns on what their stake is worth today, so weights use market values.",
        },
      ],
      sandbox: 'dcf',
      sandboxPrompt: "At defaults the price is about `$22.91`. Move WACC from `9.00%` to `10.00%`: the price drops to about `$19.10`, roughly 17% lower, from a one-point change. Notice that TV as a share of EV also falls. The far-off terminal value is hit hardest by a higher rate.",
      keyPoints: [
        "`WACC = E/V × Ke + D/V × Kd × (1 − t)`, with market-value weights.",
        "`Ke = Rf + β × ERP`. Rf from long-term government bonds on the valuation date, ERP usually 4-6% (cite the source and date), beta from comps.",
        "Private company: comps' unlevered beta, relevered at a target D/E, often plus a size premium. Kd from its loans or a synthetic rating.",
        "Above the 163(j) cap, extra interest earns no current tax deduction, so the real after-tax cost of debt sits above `Kd × (1 − t)`.",
        "Cost of debt is after-tax because interest is deductible. Cost of equity gets no adjustment because dividends are not.",
        "Ke > Kd always: equity is junior, uncertain and gets no tax shield.",
      ],
    },

    // ------------------------------------------------------------------ L5
    {
      id: 'beta',
      title: 'Unlevering and relevering beta',
      minutes: 12,
      hook: "A company's beta mixes two risks: the business it is in and the debt it carries. To borrow a beta from comparable companies, you have to separate the two.",
      intuition: [
        "Two identical coffee chains, same stores, same customers. One has no debt; the other borrowed heavily. When sales dip 10%, the debt-free chain's profit dips a bit. The levered chain still owes its fixed interest, so its profit to shareholders drops much more. Its stock is riskier even though the business is the same.",
        "So an observed beta contains two things: **business risk** (how cyclical the coffee business is) and **financial risk** (how much debt amplifies it). Observed betas are called **levered betas**.",
        "You usually cannot use your target's own beta. It may be private, newly public, or its history may be noisy. So you borrow betas from comparable companies. But those comps all carry different debt loads, so their betas are not comparable as observed.",
        "The fix: strip each comp's debt out to get its **unlevered beta** (pure business risk), take the median, then add back your target's own capital structure to get a **relevered beta**. That relevered beta goes into CAPM.",
        "The formula that does the stripping and adding back is usually called the **Hamada** equation. It assumes debt carries no market risk of its own, which is the standard banker simplification.",
      ],
      terms: [
        { term: 'Levered (equity) beta, βL', definition: "The beta you observe for a stock. Reflects business risk plus the extra risk from its debt." },
        { term: 'Unlevered (asset) beta, βU', definition: "The beta the company would have with no debt. Pure business risk. Always ≤ levered beta when debt is positive." },
        { term: 'Hamada: unlever', definition: "`βU = βL ÷ [1 + (1 − t) × D/E]`" },
        { term: 'Hamada: relever', definition: "`βL = βU × [1 + (1 − t) × D/E]`, using the target's own (or target) D/E and tax rate." },
        { term: 'Target capital structure', definition: "The debt/equity mix the company is expected to hold long-term. Often the comps' median, or the target's current mix if stable." },
      ],
      worked: [
        {
          title: 'Unlever three comps, relever for the target',
          setup: "Tax rate `25%` for everyone. Comp A: `βL 1.04`, `D/E 0.40`. Comp B: `βL 1.035`, `D/E 0.20`. Comp C: `βL 1.60`, `D/E 0.80`. Target D/E `0.50`. Rf `4%`, ERP `5.5%`.",
          steps: [
            { label: 'Comp A: unlever', math: '1 + 0.75 × 0.40 = 1.30  →  1.04 ÷ 1.30 = 0.80' },
            { label: 'Comp B: unlever', math: '1 + 0.75 × 0.20 = 1.15  →  1.035 ÷ 1.15 = 0.90' },
            { label: 'Comp C: unlever', math: '1 + 0.75 × 0.80 = 1.60  →  1.60 ÷ 1.60 = 1.00', note: "C had the highest observed beta mostly because of its debt. Unlevered, the gap shrinks." },
            { label: 'Take the median unlevered beta', math: 'median(0.80, 0.90, 1.00) = 0.90' },
            { label: 'Relever at the target\'s D/E', math: '0.90 × (1 + 0.75 × 0.50) = 0.90 × 1.375 = 1.2375' },
            { label: 'Plug into CAPM', math: 'Ke = 4% + 1.2375 × 5.5% = 4% + 6.81% = 10.81%' },
          ],
          takeaway: "Unlever to compare businesses on equal footing, relever to price your own company's equity at its own leverage.",
        },
      ],
      keyPoints: [
        "Observed beta = business risk + financial risk. Unlevering removes the financial part.",
        "`βU = βL ÷ [1 + (1 − t)D/E]`, `βL = βU × [1 + (1 − t)D/E]`.",
        "Process: comps' levered betas → unlever each → median → relever at target D/E → CAPM.",
        "More debt → higher levered beta → higher cost of equity. This drives the U-shaped WACC curve.",
      ],
    },

    // ------------------------------------------------------------------ L6
    {
      id: 'terminal-value',
      title: 'Terminal value, mid-year convention and sensitivity tables',
      minutes: 15,
      hook: "Terminal value is usually most of a DCF's answer, so this is where interviewers push hardest.",
      intuition: [
        "Past year 5 or 10 you stop forecasting line by line and capture the rest of the company's life in one number. There are two ways to do it, and they come from two different philosophies.",
        "**Gordon Growth** (perpetuity growth) is the intrinsic view: assume cash flow grows at a modest, steady rate forever and use the growing perpetuity formula from Lesson 1. **Exit multiple** is the market view: assume you sell the business at the end of the forecast for the EV/EBITDA multiple similar companies trade at today.",
        "Each method has a blind spot, so you check one with the other. A Gordon TV implies some EV/EBITDA multiple; if it is far from where comps trade, your growth rate is off. An exit-multiple TV implies some perpetual growth rate; if it is 6% forever, your multiple is too rich.",
        "Timing matters too. A DCF normally pretends each year's cash arrives on December 31, but real companies collect cash all year. The **mid-year convention** discounts each year's cash flow as if it arrived in the middle of the year, which slightly raises value.",
        "Because WACC and the terminal assumption dominate the output, nobody presents a single DCF price. You show a **sensitivity table**: implied value across a grid of WACCs and terminal growth rates (or exit multiples). The output becomes a range, which is what feeds the football field.",
      ],
      analogy: {
        title: 'Mental model: two ways to price your house in 10 years',
        body: [
          "Method one: the house will rent for $30,000 next year, rising 2% a year forever; divide by your required return minus 2%. Method two: houses on your street sell for 15 times annual rent, so it is worth 15 times rent.",
          "If method one gives you 25 times rent while the street trades at 15, one of your assumptions is wrong. That cross-check is exactly what bankers do with implied multiples and implied growth rates.",
        ],
      },
      terms: [
        { term: 'Gordon Growth TV', definition: "`TV = UFCF_N × (1 + g) ÷ (WACC − g)`. `g` is typically 2-3%, at or below long-run nominal GDP growth." },
        { term: 'Exit multiple TV', definition: "`TV = EBITDA_N × exit multiple`, with the multiple from trading comps (sometimes precedents)." },
        { term: 'Implied exit multiple', definition: "`Gordon TV ÷ EBITDA_N`. Cross-check against where comps trade." },
        { term: 'Implied perpetual growth', definition: "`g = (TV × WACC − UFCF_N) ÷ (TV + UFCF_N)`. Cross-check against GDP and inflation." },
        { term: 'Mid-year convention', definition: "Discount periods `0.5, 1.5, 2.5...` instead of `1, 2, 3...`. Raises PV of each projected flow by a factor of `(1 + WACC)^0.5`." },
        { term: 'Stub period', definition: "A partial first year when the valuation date falls mid-fiscal-year. Only the remaining fraction of the year's cash flow is counted, and discount periods shift." },
      ],
      worked: [
        {
          title: 'Two terminal values and their cross-checks',
          setup: "Final-year UFCF `$100`, final-year EBITDA `$200`, WACC `10%`. Gordon growth `3%`. Comps trade at `8.0x` EBITDA.",
          steps: [
            { label: 'Gordon TV', math: '100 × 1.03 ÷ (10% − 3%) = 103 ÷ 0.07 = 1,471.4' },
            { label: 'Implied exit multiple from Gordon', math: '1,471.4 ÷ 200 = 7.4x', note: "Slightly below 8.0x comps. Plausible." },
            { label: 'Exit multiple TV', math: '200 × 8.0 = 1,600' },
            { label: 'Implied growth from the exit TV', math: '(1,600 × 10% − 100) ÷ (1,600 + 100) = 60 ÷ 1,700 = 3.5%' },
            { label: 'Verify by plugging back in (unrounded g = 3.53%)', math: '100 × 1.0353 ÷ (10% − 3.53%) = 103.53 ÷ 0.0647 ≈ 1,600  ✓', note: "Plug in a rounded 3.5% and you get 1,592. Terminal value is that sensitive to the second decimal of g." },
          ],
          takeaway: "Both methods land within about 9% of each other, and each implied figure looks reasonable. That is what a defensible terminal value looks like.",
        },
        {
          title: 'Mid-year convention and the terminal value nuance',
          setup: "UFCF `$100` in each of years 1 to 3, WACC `10%`.",
          steps: [
            { label: 'Year-end discounting (periods 1, 2, 3)', math: '90.91 + 82.64 + 75.13 = 248.69' },
            { label: 'Mid-year discounting (periods 0.5, 1.5, 2.5)', math: '100 ÷ 1.0488 = 95.35 · 100 ÷ 1.1537 = 86.68 · 100 ÷ 1.2691 = 78.80' },
            { label: 'Sum and compare', math: '95.35 + 86.68 + 78.80 = 260.82  (+12.13, or +4.9% = 1.10^0.5 − 1)' },
            { label: 'Exit-multiple TV: discount at full period N', math: 'TV ÷ 1.10³', note: "The multiple prices a sale on the last day of year 3, so no half-year shift." },
            { label: 'Gordon TV: discount at N − 0.5', math: 'TV ÷ 1.10^2.5', note: "Under mid-year, the first terminal-period cash arrives at year 3.5. The perpetuity formula values a stream one period before its first flow, i.e. at year 2.5. Conventions vary by bank; know the logic." },
          ],
          takeaway: "Mid-year lifts each projected PV by about `(1 + WACC)^0.5`. Gordon TV shifts with it; exit-multiple TV does not.",
        },
        {
          title: 'Why the sensitivity table exists',
          setup: "Gordon TV equals final UFCF times `(1 + g) ÷ (WACC − g)`. Compute that factor at three combinations.",
          steps: [
            { label: 'Base case: WACC 10%, g 2%', math: '1.02 ÷ 0.08 = 12.75x UFCF' },
            { label: 'Optimistic: WACC 9%, g 3%', math: '1.03 ÷ 0.06 = 17.17x  (+35%)' },
            { label: 'Pessimistic: WACC 11%, g 1%', math: '1.01 ÷ 0.10 = 10.10x  (−21%)' },
          ],
          takeaway: "One point on each input moves TV by 20-35%. A single-point DCF answer is false precision, so show the grid.",
        },
      ],
      sandbox: 'dcf',
      sandboxPrompt: "At defaults (Gordon, `2.5%`), note the implied exit multiple, about `8.8x`. Switch to Exit multiple at `10.0x`: the price rises to about `$25.69` and the implied growth reads about `3.2%`. Now push the multiple up until implied growth turns red above 4%. Finally tick Mid-year convention in both modes and compare: the Gordon PV of TV changes, the exit-multiple one does not. Check the sensitivity grid: the corners are where the real argument happens.",
      keyPoints: [
        "Gordon: `UFCF_N × (1 + g) ÷ (WACC − g)`. Exit: `EBITDA_N × multiple`. Cross-check each with the other.",
        "Implied multiple = Gordon TV ÷ EBITDA_N. Implied g = `(TV × WACC − UFCF_N) ÷ (TV + UFCF_N)`.",
        "Terminal growth should sit at or below long-run nominal GDP growth, and always below WACC.",
        "Mid-year raises value. Gordon TV discounted at `N − 0.5`, exit TV at `N` (banks differ; explain your logic).",
        "Sensitize WACC against g or the exit multiple. Present a range, never a point.",
      ],
    },
  ],

  questions: [
    // ------------------------------------------------------------------ EASY
    {
      id: 'e1',
      kind: 'easy',
      lessonId: 'time-value',
      prompt: 'Why is a dollar today worth more than a dollar a year from now? How does that show up in a DCF?',
      answer: [
        "A dollar today can be invested and grow, so waiting costs you the return you could have earned (opportunity cost). Future dollars are also less certain to arrive.",
        "In a DCF, each future cash flow is divided by `(1 + r)^t`. The discount rate `r` combines the return available elsewhere and the risk of the specific cash flows. The further out and riskier the cash flow, the less it is worth today.",
      ],
      script:
        "Because a dollar today can be invested and earn a return, so a dollar I have to wait for is worth less by that forgone return. There is also risk: a future dollar might not show up. A DCF captures both by dividing each future cash flow by one plus the discount rate, raised to the number of years until it arrives. The discount rate reflects how risky the cash flows are, so riskier and more distant cash flows are worth less today.",
    },
    {
      id: 'e2',
      kind: 'easy',
      lessonId: 'dcf-walkthrough',
      prompt: 'Walk me through a DCF.',
      answer: [
        "**1.** Project unlevered free cash flow for 5-10 years: revenue, EBIT, taxes, add back D&A, subtract CapEx and the change in working capital.",
        "**2.** Calculate the discount rate, WACC, using CAPM for cost of equity and the after-tax cost of debt, weighted by market values.",
        "**3.** Estimate terminal value with Gordon Growth or an exit multiple.",
        "**4.** Discount the projected cash flows and the terminal value back to today. **5.** Sum them to get enterprise value. **6.** Subtract net debt and other non-equity claims to get equity value, and divide by diluted shares for value per share.",
        "Finish by sensitizing the key inputs (WACC, terminal growth or exit multiple).",
      ],
      script:
        "A DCF values a company based on the present value of its future cash flows. First I project unlevered free cash flow for around five to ten years. Then I calculate WACC as the discount rate. Next I estimate a terminal value, using either a perpetuity growth rate or an exit multiple. I discount the cash flows and the terminal value back to today and add them up to get enterprise value. Then I subtract net debt to get equity value and divide by diluted shares. Finally, I run sensitivities on WACC and the terminal assumptions.",
    },
    {
      id: 'e3',
      kind: 'easy',
      lessonId: 'free-cash-flow',
      prompt: 'What is the difference between unlevered and levered free cash flow, and which discount rate goes with each?',
      answer: [
        "**Unlevered FCF** is cash available to all capital providers, before interest: `EBIT(1 − t) + D&A − CapEx − ΔNWC`. Discount it at **WACC** and you get **enterprise value**.",
        "**Levered FCF** is cash left for shareholders after interest and required debt repayments: `NI + D&A − CapEx − ΔNWC − net debt repayment`. Discount it at the **cost of equity** and you get **equity value**.",
        "Banks mostly use unlevered FCF so the valuation does not depend on the current capital structure.",
      ],
      script:
        "Unlevered free cash flow is the cash the business generates for everyone who funded it, debt and equity, so it's calculated before interest: EBIT after tax, plus D&A, minus CapEx and the change in working capital. You discount it at WACC and get enterprise value. Levered free cash flow is what's left for shareholders after interest and debt repayments, so you discount it at the cost of equity and get equity value directly. The key is matching the cash flow to the investors and the discount rate.",
    },
    {
      id: 'e4',
      kind: 'easy',
      lessonId: 'wacc',
      prompt: 'How do you calculate WACC, and how do you get each input?',
      answer: [
        "`WACC = E/(D+E) × Ke + D/(D+E) × Kd × (1 − t)`, using market values for the weights.",
        "**Cost of equity** from CAPM: `Rf + β × ERP`. Rf is a long-term government bond yield, beta comes from comparable companies (unlevered and relevered), ERP is a market-wide assumption, often 4-6%.",
        "**Cost of debt** is the current yield on the company's debt (or a rating-based estimate), multiplied by `(1 − t)` because interest is tax-deductible.",
        "**Weights**: market cap for equity, market value of debt (book is often an acceptable proxy). Preferred stock gets its own term if material.",
      ],
      script:
        "WACC is the cost of equity times the equity weight, plus the after-tax cost of debt times the debt weight, using market values. I get the cost of equity from CAPM: the risk-free rate, usually the ten-year Treasury, plus beta times the equity risk premium, with beta typically taken from comparable companies and relevered to our capital structure. The cost of debt is the current yield on the company's debt, adjusted for taxes since interest is deductible.",
    },
    {
      id: 'e9',
      kind: 'easy',
      lessonId: 'wacc',
      prompt: 'How would you calculate the cost of equity for a private company?',
      answer: [
        "A private company has no trading history, so there is no observed beta and no market value of equity to weight with. You still use CAPM, but every input is borrowed or estimated.",
        "**Beta**: pick public comps, unlever each comp's beta at its own D/E and tax rate, take the median, and relever at the private company's target capital structure (often the comps' median D/E, since its own book D/E says little).",
        "**Premiums**: many practitioners add a size premium, and sometimes a company-specific premium for things like customer concentration or key-person risk. Say these are judgment calls.",
        "**Rf and ERP**: same as for a public company, dated to the valuation date. Cost of debt comes from the company's actual loans or a synthetic rating based on interest coverage.",
      ],
      script:
        "I'd still use CAPM, but I'd have to build the beta. I'd take a set of public comparables, unlever each of their betas to strip out their debt, take the median, and relever it at a target capital structure for the private company, usually the comps' median debt to equity. Then risk-free rate plus that beta times the equity risk premium. Because it's private and usually smaller, I'd consider adding a size premium. For the cost of debt I'd look at its actual borrowing rate or estimate a synthetic credit rating.",
    },
    {
      id: 'e6',
      kind: 'easy',
      lessonId: 'beta',
      prompt: 'Why do you unlever and relever beta?',
      answer: [
        "Observed (levered) beta reflects both business risk and the extra risk created by each company's debt. Comps all carry different leverage, so their raw betas are not comparable.",
        "Unlevering each comp's beta removes the effect of its capital structure, leaving pure business risk. You take the median, then relever it at your target's capital structure to get a beta that reflects your company's business and its debt load.",
        "Formula: `βU = βL ÷ [1 + (1 − t)D/E]`, then `βL = βU × [1 + (1 − t)D/E]`.",
      ],
      script:
        "Because a company's observed beta mixes business risk with financial risk from its debt. When I borrow betas from comparable companies, each one carries a different amount of leverage, so I unlever them to strip out the debt effect and isolate the business risk. I take the median unlevered beta and relever it using my target's own debt-to-equity ratio and tax rate. That relevered beta goes into CAPM to get the cost of equity.",
    },
    {
      id: 'e7',
      kind: 'easy',
      lessonId: 'terminal-value',
      prompt: 'What are the two ways to calculate terminal value, and which is better?',
      answer: [
        "**Gordon Growth**: `UFCF_N × (1 + g) ÷ (WACC − g)`. Grounded in the company's own cash flows, but very sensitive to `g` and WACC.",
        "**Exit multiple**: `EBITDA_N × multiple from comps`. Easy to explain and tied to the market, but it imports today's market sentiment into a value 5-10 years out.",
        "Neither is strictly better. Bankers often lead with exit multiples because clients think in multiples; valuation purists prefer Gordon. Best practice: use one and cross-check it with the other (implied multiple, implied growth).",
      ],
      script:
        "There's the perpetuity growth method, where you grow the final year's free cash flow at a modest rate forever and divide by WACC minus growth, and the exit multiple method, where you apply a comparable EBITDA multiple to final-year EBITDA. Perpetuity growth is more intrinsic but very sensitive to the growth rate; exit multiples are market-based but bring in current market sentiment. I'd use one and sanity-check it with the other by computing the implied multiple or implied growth rate.",
    },
    {
      id: 'e8',
      kind: 'easy',
      lessonId: 'terminal-value',
      prompt: 'What is the mid-year convention and how does it affect valuation?',
      answer: [
        "A standard DCF assumes each year's cash flow arrives on the last day of the year. Real companies generate cash throughout the year, so the mid-year convention discounts each year as if the cash arrived halfway through: periods `0.5, 1.5, 2.5...`.",
        "Shorter discount periods mean higher present values, so valuation goes **up**. Each projected PV rises by a factor of `(1 + WACC)^0.5`.",
        "Terminal value: an exit-multiple TV is still discounted at the full period `N` (sale at year-end); a Gordon TV is typically discounted at `N − 0.5`.",
      ],
      script:
        "The mid-year convention assumes cash flows arrive in the middle of each year rather than at the end, which better reflects how businesses actually collect cash. So instead of discounting at periods one, two, three, you use half, one and a half, two and a half. Because each cash flow is discounted for half a year less, the valuation goes up. One nuance: an exit multiple terminal value is still discounted at the full final period, since it assumes a sale at year-end.",
    },

    // ------------------------------------------------------------------ HARD
    {
      id: 'h1',
      kind: 'hard',
      lessonId: 'time-value',
      prompt: "It is September 30 and the company's fiscal year ends December 31. Projected FY UFCF is $400 this year and $440 next year. WACC 10%. How do you handle the partial first year?",
      direct:
        "Use a **stub period**. Only Q4 remains, so count only that portion of this year's cash flow (`$100` if it is earned evenly) and discount it at `0.25` years. Every later year shifts too: next year's `$440` arrives at `1.25`, not `1`. With the mid-year convention the stub uses `0.125` and later years `0.75, 1.75...`. The terminal value is discounted to the end of the final projection year, i.e. `N + 0.25` years out.",
      steps: [
        "Stub fraction: 3 months remaining ÷ 12 = `0.25`. Stub UFCF = `400 × 0.25 = 100` (the other 300 has already been earned and is reflected in today's balance sheet, including cash).",
        "Stub PV (year-end): `100 ÷ 1.10^0.25 = 100 ÷ 1.0241 = 97.65`.",
        "Next full year PV: `440 ÷ 1.10^1.25 = 440 ÷ 1.1265 = 390.58`. Each subsequent year: period `t + 0.25`.",
        "With mid-year convention: stub at `0.25 ÷ 2 = 0.125` (`100 ÷ 1.10^0.125 = 98.82`), then `0.25 + 0.5 = 0.75`, `1.75`, and so on.",
        "Terminal value is discounted to the end of the last full projection year: `N + 0.25` (exit multiple), or adjusted per the Gordon mid-year logic.",
      ],
      trap:
        "Counting the full-year `$400` as if the whole year were still ahead, which double-counts cash already earned (it sits in the balance sheet cash you subtract in the bridge). Also: shifting the stub but forgetting to shift every later discount period.",
    },
    {
      id: 'h2',
      kind: 'hard',
      lessonId: 'dcf-walkthrough',
      prompt: "Your DCF gives a lower value than trading comps. Why might that happen, and which do you trust?",
      direct:
        "Common, and not automatically a mistake. Comps reflect current market sentiment, which can price in optimism, sector momentum or takeover speculation; the DCF reflects only the cash flows and risk you modeled. A lower DCF often means conservative projections, a high WACC, a low terminal growth rate, or comps that are richer businesses than your target. Neither method is right by itself: I'd check the drivers, and present both as a range on the football field.",
      steps: [
        "Market vs. intrinsic: comps capture what investors pay today, including hype or a hot sector. A DCF ignores sentiment.",
        "Projection conservatism: management cases are often trimmed by bankers, and a 5-year forecast may cut off growth that the market expects beyond it.",
        "Discount rate: a small-cap or high-beta company can have a WACC high enough to pull value well below peer multiples.",
        "Terminal assumptions: a low `g` or an exit multiple below current comps (multiples often mean-revert) lowers the DCF.",
        "Comp selection: if the peers grow faster or have higher margins, their multiples overstate the target's value.",
        "Diagnostic: compute the DCF's implied EV/EBITDA and compare it with comps. Then decide which assumptions explain the gap.",
      ],
      trap:
        "Saying \"the DCF must be wrong\" or \"the market is wrong\". Interviewers want specific drivers (WACC, terminal value, projections, comp quality) and the point that the two methods answer different questions.",
    },
    {
      id: 'h3',
      kind: 'hard',
      lessonId: 'free-cash-flow',
      prompt: "An analyst discounts levered free cash flow at WACC, then subtracts net debt to get equity value. What is wrong, and in which direction is the answer biased?",
      direct:
        "Two mismatches, both pushing the answer the wrong way. Levered FCF belongs only to shareholders, so it should be discounted at the cost of equity, which is higher than WACC; using WACC **overstates** value. Then the result already is an equity value (interest and debt repayment were deducted inside LFCF), so subtracting net debt counts the debt twice, which **understates** it. The fix: UFCF at WACC minus net debt, or LFCF at cost of equity with no bridge.",
      steps: [
        "Example: LFCF `$70` a year forever, cost of equity `12%`, WACC `9%`, net debt `$300`.",
        "Correct: `70 ÷ 12% = 583` is equity value. Done.",
        "Wrong rate: `70 ÷ 9% = 778`, overstated by `$195`.",
        "Wrong bridge: `778 − 300 = 478`. Debt was already paid out of LFCF, so subtracting it again penalizes equity twice.",
        "The two errors partially offset here by luck, which is exactly why they can hide in a model. Rule: cash flow, discount rate and output must all refer to the same set of investors.",
      ],
      trap:
        "Spotting only one error, or saying \"it doesn't matter as long as you're consistent\". The pairing is fixed: UFCF / WACC / enterprise value, LFCF / cost of equity / equity value.",
    },
    {
      id: 'h4',
      kind: 'hard',
      lessonId: 'free-cash-flow',
      prompt: "In a DCF, D&A increases by $10 in every projected year. What happens to UFCF and to enterprise value? Tax rate 25%.",
      direct:
        "UFCF rises by `$2.50` a year: EBIT falls `$10`, NOPAT falls `$7.50`, then you add back the full `$10`. EV rises by the present value of those `$2.50` tax savings. That assumes D&A is tax-deductible and CapEx is unchanged. If D&A rose because CapEx rose, or the company pays no cash taxes, the answer changes.",
      steps: [
        "EBIT −10.",
        "Taxes on EBIT −2.5, so NOPAT −7.5.",
        "Add back D&A +10. UFCF = −7.5 + 10 = +2.5 per year.",
        "EV increases by the PV of +2.5 per year (plus any effect on terminal value if the final year's UFCF feeds a Gordon TV).",
        "Caveat 1: if higher D&A comes from higher CapEx, UFCF falls (CapEx is a full cash outflow; D&A only returns the tax shield).",
        "Caveat 2: no taxable income or book D&A that is not tax-deductible means no shield, so UFCF is unchanged.",
        "Exit-multiple TV: EBITDA is unaffected by D&A, so TV does not change.",
      ],
      trap:
        "Saying UFCF is unchanged because \"D&A is non-cash and gets added back\". The add-back cancels the expense, but the tax savings remain. Also missing that an exit-multiple TV on EBITDA is unaffected.",
    },
    {
      id: 'h5',
      kind: 'hard',
      lessonId: 'wacc',
      prompt: "Why does WACC use an after-tax cost of debt, but the cost of equity has no tax adjustment?",
      direct:
        "Interest is deducted before taxes, so each dollar of interest saves the company `t` dollars of tax: debt's true cost is `Kd × (1 − t)`. Returns to shareholders, dividends and buybacks, come out of after-tax profit and save the company nothing, so there is nothing to adjust. And since UFCF is computed with taxes on full EBIT (ignoring interest), the after-tax Kd is where the interest tax shield enters the valuation.",
      steps: [
        "Example: `$100` of debt at `8%`, tax `25%`. Interest `$8` reduces taxable income by `$8`, saving `$2` of tax. Net cost `$6`, or `6% = 8% × 75%`.",
        "Shareholders: a `$8` dividend is paid from after-tax income. Taxable income is unchanged. Cost stays the full required return.",
        "Ke from CAPM is already the return shareholders require on their investment. There is no corporate deduction to apply.",
        "Link to UFCF: UFCF taxes all of EBIT as if there were no debt. If you did not reflect the shield in WACC, the valuation would ignore it entirely. Reflect it in both places and you double-count.",
        "Follow-up twist (\"Is it always `Kd × (1 − t)`?\"): no. The shield needs taxable income and, in the US, room under Section 163(j), which caps deductible interest at about 30% of adjusted taxable income. Example: EBITDA `$100`, interest `$40`, `t = 21%`. Under the EBITDA-based measure restored by the 2025 tax law, the cap is `30% × 100 = 30`, so `$10` is disallowed this year and carried forward. Shield today `= 30 × 21% = 6.3`, not `40 × 21% = 8.4`.",
        "Under the 2022-2024 EBIT-based measure, with D&A of `$30` the cap would have been only `30% × 70 = 21`, so the 2025 change gives highly levered, capital-heavy companies a bigger current shield and a lower effective after-tax cost of debt than they had in 2022-2024. A company with losses or interest well above the cap gets close to no current shield, so its after-tax Kd is near the pre-tax Kd.",
      ],
      trap:
        "Saying \"because debt is cheaper\" (true but not the reason), or arguing that cost of equity should be tax-adjusted for investor taxes. The adjustment is about the company's corporate deduction, which only interest gets. On the follow-up, saying the shield is always `Kd × t` misses taxable losses and the 163(j) cap.",
    },
    {
      id: 'h6',
      kind: 'hard',
      lessonId: 'beta',
      prompt: "A company with no debt starts adding debt. What happens to its WACC? Show numbers.",
      direct:
        "WACC first falls, then rises: a U-shaped curve. Early debt replaces expensive equity with cheaper, tax-deductible debt. But every dollar of debt raises levered beta (so cost of equity climbs), and past some point default risk pushes up the cost of debt too. Beyond the minimum, extra debt raises WACC.",
      steps: [
        "Setup: unlevered beta `0.9`, Rf `4%`, ERP `5.5%`, tax `25%`.",
        "0% debt: `Ke = 4% + 0.9 × 5.5% = 8.95%`. WACC = `8.95%`.",
        "30% debt (D/E `0.43`), Kd `6%`: `βL = 0.9 × (1 + 0.75 × 0.43) = 1.19`, `Ke = 10.54%`. WACC = `70% × 10.54% + 30% × 4.5% = 8.73%`. Lower.",
        "60% debt (D/E `1.5`), Kd rises to `10%` on default risk: `βL = 0.9 × (1 + 0.75 × 1.5) = 1.91`, `Ke = 14.52%`. WACC = `40% × 14.52% + 60% × 7.5% = 10.31%`. Higher.",
        "Intuition: the tax shield keeps adding value, but distress costs (higher Kd, steeply higher Ke, lost customers and flexibility) eventually swamp it.",
      ],
      trap:
        "Saying \"WACC falls because debt is cheaper\" and stopping. That ignores the cost of equity rising with leverage (relevered beta) and the cost of debt rising with default risk. Without those, the answer would be \"finance with 100% debt\", which no interviewer will accept.",
    },
    {
      id: 'h7',
      kind: 'hard',
      lessonId: 'terminal-value',
      prompt: "In your DCF, terminal value is 80%+ of enterprise value. For a high-growth company with negative FCF in years 1-3, it is over 100%. Is that a problem?",
      direct:
        "Not automatically. A large share of value in the terminal period is normal for most companies, and for a company burning cash early it can exceed 100%, because the early negative cash flows subtract value. But it means the answer rests on terminal assumptions, so I would extend the forecast until the business reaches a steady state, cross-check the implied multiple and growth, sensitize heavily, and lean more on other methods.",
      steps: [
        "Example: UFCF `−50, −20, +30`, WACC `12%`, `g 3%`.",
        "PV of UFCF: `−44.64 − 15.94 + 21.35 = −39.23`.",
        "TV: `30 × 1.03 ÷ 9% = 343.33`. PV: `343.33 ÷ 1.12³ = 343.33 ÷ 1.4049 = 244.38`.",
        "EV ≈ `205`. TV share = `244.38 ÷ 205.14 = 119%`.",
        "Problem: TV is based on year 3, when FCF just turned positive and margins are not mature. Fix: project 7-10 years until growth and margins stabilize, and confirm the final year's growth is close to `g`.",
        "Then: implied EV/EBITDA vs. comps, sensitivity on WACC × g, and weight comps or precedents more.",
      ],
      trap:
        "Saying \"that means the DCF is broken\" or \"that's fine, it's always like that\". The strong answer is: normal, but it tells you where the risk sits, and here is what I do about it.",
    },
    {
      id: 'h8',
      kind: 'hard',
      lessonId: 'terminal-value',
      prompt: "A colleague uses a 5% perpetual growth rate in the Gordon Growth formula. What's wrong with that?",
      direct:
        "A perpetual growth rate above long-run nominal GDP growth implies the company eventually becomes larger than the whole economy. Terminal growth should be at or below long-run GDP or inflation, typically 2-3% for a developed-market company. It also inflates value sharply, since TV scales with `1 ÷ (WACC − g)`, and a high `g` must be backed by heavy reinvestment that the terminal-year FCF probably does not include.",
      steps: [
        "Economics: a company growing faster than the economy forever ends up as a larger and larger share of GDP, which is impossible in the limit.",
        "Math: UFCF `$100`, WACC `9%`. At `g 2.5%`: `102.5 ÷ 6.5% = 1,577`. At `g 5%`: `105 ÷ 4% = 2,625`. That is `+66%` from one assumption.",
        "If `g ≥ WACC`, the formula breaks (division by zero or negative value): the model is telling you the assumption is impossible.",
        "Consistency: growth requires reinvestment (`g ≈ reinvestment rate × ROIC`). Keeping terminal FCF high while assuming high growth double-dips.",
        "Fix: if the company really is still growing fast in year 5, the forecast period is too short. Extend it until growth fades to a sustainable rate.",
        "Cross-check: compute the implied exit multiple. A 5% g will usually imply a multiple well above comps.",
      ],
      trap:
        "Defending 5% because \"the company has been growing 20% a year\". Terminal growth is forever. Near-term growth belongs in the projection period.",
    },
  ],

  cheatSheet: [
    {
      title: 'The DCF in six steps',
      items: [
        { kind: 'rule', text: "**1** Project UFCF 5-10 years. **2** Calculate WACC. **3** Terminal value (Gordon or exit multiple). **4** Discount UFCF and TV to today. **5** Sum = enterprise value. **6** Bridge to equity value ÷ diluted shares. Then sensitize." },
        { kind: 'formula', label: 'Present value', formula: 'PV = CF ÷ (1 + r)^t' },
        { kind: 'formula', label: 'Perpetuity / growing perpetuity', formula: 'CF ÷ r   ·   CF₁ ÷ (r − g)', note: 'Growing version only valid if g < r.' },
        { kind: 'formula', label: 'Enterprise value', formula: 'EV = Σ UFCF_t ÷ (1 + WACC)^t + TV ÷ (1 + WACC)^N' },
        { kind: 'formula', label: 'Equity bridge', formula: 'Equity = EV − debt − preferred − NCI + cash', note: 'Then ÷ diluted shares (treasury stock method).' },
        { kind: 'rule', text: "Forecast long enough for the business to reach a steady state. 5 years for mature companies, 10 for high-growth ones." },
        { kind: 'rule', text: "The DCF values the company on its own cash flows and risk. Comps and precedents tell you what the market pays. They should be presented together on a football field." },
        { kind: 'qa', q: 'When is a DCF a poor fit?', a: "No reliable cash flow forecast: early-stage startups, and banks/insurers (debt is an operating input, so use dividend discount or P/B instead)." },
        { kind: 'qa', q: 'Biggest weaknesses?', a: "Extreme sensitivity to WACC and terminal assumptions, and most of the value usually sits in the terminal value." },
        { kind: 'qa', q: 'Biggest strengths?', a: "Intrinsic: it does not depend on whether the market is mispricing peers, and it forces you to state explicit assumptions about growth, margins and reinvestment." },
        { kind: 'qa', q: 'How do you value a bank with a DCF?', a: "Use a levered approach: a dividend discount model. Project dividends the bank can pay while holding its required regulatory capital, discount at the cost of equity, add a terminal value, and you get equity value directly. No EV bridge, because deposits and borrowings are raw material, not financing." },
        { kind: 'formula', label: 'Dividend discount model (banks)', formula: 'Equity value = Σ Div_t ÷ (1 + Ke)^t + [Div_N × (1 + g) ÷ (Ke − g)] ÷ (1 + Ke)^N', note: 'Or a terminal P/BV or P/E multiple. Dividends capped by capital ratio targets.' },
        { kind: 'qa', q: 'When do you discount at WACC vs. cost of equity?', a: "WACC with unlevered FCF, giving EV (the default for operating companies). Cost of equity with levered FCF or dividends, giving equity value (banks, insurers, or when debt is a fixed, known schedule)." },
        { kind: 'qa', q: 'Unlevered and levered DCF give different answers. Why?', a: "In practice they rarely tie: different assumptions about how debt changes over time, and WACC assumes a constant target capital structure while LFCF reflects the actual debt schedule. Consistent inputs would make them match in theory." },
        { kind: 'qa', q: 'Should the DCF value equal the share price?', a: "No reason it must. The gap is the investment thesis (or a sign your assumptions differ from the market's). Back-solve the growth or WACC the price implies." },
      ],
    },
    {
      title: 'Free cash flow',
      items: [
        { kind: 'formula', label: 'Unlevered FCF', formula: 'UFCF = EBIT × (1 − t) + D&A − CapEx − ΔNWC', note: 'Add other non-cash charges (e.g. SBC) if your policy adds them back.' },
        { kind: 'formula', label: 'UFCF from CFO', formula: 'UFCF = CFO + interest × (1 − t) − CapEx' },
        { kind: 'formula', label: 'Levered FCF', formula: 'LFCF = NI + D&A − CapEx − ΔNWC − mandatory debt repayment + new borrowing' },
        { kind: 'formula', label: 'Reconciliation', formula: 'LFCF = UFCF − interest × (1 − t) − net debt repayment' },
        {
          kind: 'table',
          caption: 'Match the cash flow to its owners',
          headers: ['Cash flow', 'Belongs to', 'Discount at', 'Gives you'],
          rows: [
            ['Unlevered FCF', 'Debt + equity', 'WACC', 'Enterprise value'],
            ['Levered FCF', 'Equity only', 'Cost of equity', 'Equity value'],
          ],
        },
        { kind: 'rule', text: "D&A up `X`: UFCF up `X × t` (if tax-deductible, CapEx unchanged). Exit-multiple TV unchanged (EBITDA unaffected)." },
        { kind: 'rule', text: "NWC increase = cash outflow. Growing companies with heavy receivables and inventory consume cash." },
        { kind: 'rule', text: "For a growing company CapEx should exceed D&A. In the terminal year they should be close (CapEx a bit above D&A for modest growth)." },
        { kind: 'qa', q: 'Why do banks prefer UFCF?', a: "It values the business independently of its capital structure, which buyers will often change." },
        { kind: 'qa', q: 'Why not discount net income?', a: "It counts non-cash D&A as a cost, ignores CapEx and working capital, and sits after interest, so it matches neither WACC nor cleanly the cost of equity." },
        { kind: 'qa', q: 'Why not just use EBITDA as the cash flow?', a: "EBITDA ignores taxes, CapEx and working capital. A capital-heavy company can have big EBITDA and no free cash flow." },
        { kind: 'qa', q: 'Do you add back stock-based compensation?', a: "Many models do, since it is non-cash. Purists (Damodaran among them) say it is a real cost paid in shares: either treat it as a cash expense or count the extra dilution in the share count. Never add it back and also ignore the dilution." },
        { kind: 'qa', q: 'Do you include interest income or expense in UFCF?', a: "No. Both are financing items. Interest expense lives in WACC; cash that earns interest is added in the equity bridge." },
        { kind: 'qa', q: 'Leases in a DCF?', a: "Pick one treatment and apply it everywhere. Simplest: the full lease cost is an operating expense in UFCF and lease liabilities stay out of debt (US GAAP operating leases already work this way). Under IFRS 16, EBITDA excludes lease costs, so either subtract the full lease payment in UFCF or count lease liabilities as debt in the bridge and WACC. Never both, never neither." },
        { kind: 'qa', q: 'Deferred taxes?', a: "A rise in deferred tax liabilities means cash taxes are below book taxes, so add it back to UFCF (and fade it in the terminal year)." },
      ],
    },
    {
      title: 'WACC, CAPM, cost of debt',
      items: [
        { kind: 'formula', label: 'WACC', formula: 'WACC = E/V × Ke + D/V × Kd × (1 − t) + P/V × Kp', note: 'V = D + E (+ P). Market-value weights.' },
        { kind: 'formula', label: 'CAPM', formula: 'Ke = Rf + β × ERP', note: 'Small-cap or country risk premiums sometimes added.' },
        { kind: 'formula', label: 'After-tax cost of debt', formula: 'Kd × (1 − t)' },
        {
          kind: 'table',
          caption: 'Inputs and where they come from',
          headers: ['Input', 'Source', 'Typical'],
          rows: [
            ['Risk-free rate', 'Long-term government bond yield (US 10-yr Treasury)', 'Match currency of cash flows'],
            ['ERP', 'Historical or implied (Damodaran publishes both); Kroll publishes a recommendation', '4-6% band. Damodaran implied `4.23%` (Jan 1, 2026); Kroll `5.0%` (since Sep 2, 2025)'],
            ['Beta', 'Comps, unlevered then relevered', 'Market = 1.0'],
            ['Pre-tax Kd', 'Current YTM on company debt, or rating-based spread', 'Above Rf'],
            ['Weights', 'Market cap; market value of debt (book as proxy)', 'Target or current mix'],
          ],
        },
        { kind: 'rule', text: "Ke > Kd always: equity is junior, has no contractual payment, and gets no tax deduction." },
        { kind: 'rule', text: "Cost of debt is today's market rate, not the coupon on old bonds." },
        { kind: 'rule', text: "Book equity is history. Use market values, or WACC (and every PV) will be wrong." },
        { kind: 'rule', text: "WACC up 1 point → value falls a lot, and the terminal value falls the most because it is furthest out." },
        { kind: 'qa', q: 'More debt, WACC?', a: "U-shape. Falls at first (cheap, tax-deductible debt replaces equity), then rises as Ke (relevered beta) and Kd (default risk) climb." },
        { kind: 'qa', q: 'Why no tax adjustment on Ke?', a: "Dividends are paid from after-tax income; only interest is deductible. The interest tax shield enters through Kd(1 − t), not UFCF." },
        { kind: 'qa', q: 'Private company WACC?', a: "Beta from public comps (unlevered, relevered at a target D/E), Kd from a synthetic rating or recent loans, often plus a size premium." },
        { kind: 'formula', label: 'Cost of preferred', formula: 'Kp = preferred dividend ÷ preferred price', note: 'No (1 − t): preferred dividends are not deductible. Usually between Kd and Ke.' },
        { kind: 'formula', label: 'CAPM with add-ons', formula: 'Ke = Rf + β × ERP + size premium (+ country risk premium)', note: 'Add-ons are judgment calls; name the source if you use one.' },
        { kind: 'rule', text: "Dated anchors only: Damodaran's implied S&P 500 ERP was `4.23%` at Jan 1, 2026 over a `4.18%` T-bond rate. Kroll's US ERP is `5.0%` (effective Sep 2, 2025, reaffirmed in 2026) paired with the higher of `3.5%` or the spot 20-year Treasury. Quote the source and date, never a bare number." },
        { kind: 'qa', q: 'Why a 10-year (or longer) Treasury and not a T-bill?', a: "Match duration. Equity cash flows run for decades, so use a long-term rate in the same currency as the cash flows." },
        { kind: 'qa', q: 'Interest rates rise 1%. Effect on the DCF?', a: "Rf rises, so Ke and Kd rise, WACC rises, value falls. Long-duration (high-growth) companies fall most." },
        { kind: 'qa', q: 'Tax rate rises. Effect on WACC and value?', a: "After-tax Kd falls, so WACC dips slightly. But UFCF falls by more, so value usually falls." },
        { kind: 'qa', q: 'Cost of debt with no public bonds?', a: "Recent loan pricing, or a synthetic rating: map interest coverage (EBIT ÷ interest) to a rating, then add that rating's spread to Rf." },
        { kind: 'qa', q: 'Is the tax shield always Kd × t? (163(j))', a: "No. US deductible interest is capped at about 30% of adjusted taxable income; the 2025 tax law permanently restored the EBITDA-based measure for tax years beginning after Dec 31, 2024. Interest above the cap is carried forward, so a highly levered company's real after-tax Kd sits above `Kd × (1 − t)`. Losses do the same." },
        { kind: 'qa', q: 'WACC needs market value of equity, which is the DCF output. Circular?', a: "Yes, so use a target capital structure (comps' median or management's target) instead of the company's current mix." },
        { kind: 'qa', q: 'If equity costs more, why not 100% debt?', a: "Each extra dollar of debt raises Ke (relevered beta) and eventually Kd (default risk), plus distress costs. WACC bottoms out, then rises." },
        { kind: 'qa', q: 'APV?', a: "Adjusted present value: value the company as if all-equity (UFCF at the unlevered cost of equity), then add the PV of tax shields separately. Useful when debt changes a lot, as in an LBO." },
      ],
    },
    {
      title: 'Beta',
      items: [
        { kind: 'formula', label: 'Unlever', formula: 'βU = βL ÷ [1 + (1 − t) × D/E]' },
        { kind: 'formula', label: 'Relever', formula: 'βL = βU × [1 + (1 − t) × D/E]' },
        { kind: 'rule', text: "Process: comps' observed betas → unlever each at its own D/E and tax → median βU → relever at target D/E → CAPM." },
        { kind: 'rule', text: "Levered beta = business risk + financial risk. Unlevered beta = business risk only." },
        { kind: 'rule', text: "The Hamada form above assumes debt has zero beta and a fixed dollar amount of debt (so the tax shield is as safe as the debt). If the company rebalances to a target D/E, some practitioners drop the tax term: `βU = βL ÷ (1 + D/E)`. Fine to mention if pushed." },
        { kind: 'qa', q: 'Can beta be negative?', a: "In theory, yes: an asset that rises when the market falls (gold miners at times). CAPM would give it a cost of equity below Rf. Rare for operating companies." },
        { kind: 'qa', q: 'Tax rate up: effect on relevered beta?', a: "Under Hamada, `(1 − t)` shrinks, so the relevered beta falls slightly. Debt's shield absorbs more of the risk." },
        { kind: 'qa', q: 'Raw vs. adjusted beta?', a: "Bloomberg's adjusted beta pulls raw beta toward 1.0 (`2/3 × raw + 1/3 × 1.0`) on the idea that betas drift toward the market average over time." },
        { kind: 'rule', text: "Beta measures only systematic (market) risk. Company-specific risk can be diversified away, so CAPM does not pay for it." },
        { kind: 'qa', q: 'Why not use the company\'s own beta?', a: "Often unavailable (private) or noisy (short history, illiquid, recent restructuring). Comps' median is more stable." },
        { kind: 'qa', q: 'Worked: βU 0.90, D/E 0.5, t 25%?', a: "`0.90 × 1.375 = 1.24` levered beta." },
      ],
    },
    {
      title: 'Terminal value',
      items: [
        { kind: 'formula', label: 'Gordon Growth', formula: 'TV = UFCF_N × (1 + g) ÷ (WACC − g)' },
        { kind: 'formula', label: 'Exit multiple', formula: 'TV = EBITDA_N × EV/EBITDA multiple' },
        { kind: 'formula', label: 'Implied exit multiple', formula: 'Gordon TV ÷ EBITDA_N' },
        { kind: 'formula', label: 'Implied perpetual growth', formula: 'g = (TV × WACC − UFCF_N) ÷ (TV + UFCF_N)' },
        { kind: 'formula', label: 'PV of TV', formula: 'TV ÷ (1 + WACC)^N', note: 'Same discount factor as the final projection year (year-end).' },
        { kind: 'rule', text: "Terminal growth typically 2-3%, at or below long-run nominal GDP, always below WACC." },
        { kind: 'rule', text: "Exit multiple from trading comps. Be wary of using today's peak multiple for a sale 5-10 years out." },
        { kind: 'rule', text: "TV is often well over half of EV and commonly around three-quarters. Over 100% happens when early FCF is negative." },
        { kind: 'rule', text: "Final-year UFCF growth should be close to `g`. A big drop means the projection period is too short." },
        { kind: 'qa', q: 'Which method is better?', a: "Neither alone. Use one, cross-check with the other. Bankers often favor exit multiples; Gordon is more intrinsic." },
        { kind: 'qa', q: 'g above GDP?', a: "Implies the company outgrows the economy forever. Extend the forecast instead and fade growth to 2-3%." },
        { kind: 'qa', q: 'TV 80% of EV a problem?', a: "Normal-ish, but it means the answer rides on terminal assumptions: extend forecast, cross-check, sensitize." },
        { kind: 'qa', q: 'Can terminal growth be negative?', a: "Yes, for a business in structural decline (print media, a depleting asset). The formula still works: `100 × 0.98 ÷ (10% + 2%) = 816.7`. It just values a shrinking stream." },
        { kind: 'qa', q: 'What if g ≥ WACC?', a: "The formula breaks (infinite or negative value). That signals an impossible assumption, not a math quirk." },
        { kind: 'qa', q: 'Discount TV at a different rate than the projections?', a: "Normally the same WACC. Some use a lower terminal WACC if the company is expected to mature into a lower-risk profile; say so explicitly if you do." },
        { kind: 'rule', text: "Normalize the terminal year before applying Gordon: CapEx slightly above D&A, NWC growing in line with `g`, margins at a sustainable level, no one-offs." },
        { kind: 'rule', text: "Reinvestment check: `g = reinvestment rate × ROIC`. Growth with no reinvestment is free money; the model will overstate value." },
        { kind: 'qa', q: 'Gordon gives a much higher value than the exit multiple. Why?', a: "g too high, WACC too low, or the terminal year is not normalized. Or comps trade at depressed multiples. Check implied multiple and implied g." },
      ],
    },
    {
      title: 'Timing and sensitivity',
      items: [
        { kind: 'formula', label: 'Mid-year discount periods', formula: '0.5, 1.5, 2.5, ...  (t − 0.5)' },
        { kind: 'rule', text: "Mid-year raises PV of each projected flow by `(1 + WACC)^0.5`, about 4-5% at a 9-10% WACC." },
        { kind: 'rule', text: "Mid-year + exit multiple: discount TV at `N` (sale at year-end). Mid-year + Gordon: discount TV at `N − 0.5` (stream of mid-year flows). Conventions vary by bank; explain the logic." },
        { kind: 'formula', label: 'Stub period', formula: 'Stub fraction f = months left ÷ 12 → stub CF × f, discounted at f; later years at t + f', note: 'Mid-year with stub: f ÷ 2, then f + 0.5, f + 1.5, ...' },
        { kind: 'rule', text: "Sensitivity table: WACC (rows) × terminal growth or exit multiple (columns). Output share price or EV." },
        { kind: 'rule', text: "TV as a multiple of final UFCF = `(1 + g) ÷ (WACC − g)`. 10%/2% = `12.75x`; 9%/3% = `17.2x`; 11%/1% = `10.1x`." },
        {
          kind: 'table',
          caption: 'Rapid-fire: "what happens to the DCF if...?" (sandbox checks from defaults, $22.91)',
          headers: ['Change', 'UFCF', 'WACC', 'Implied value'],
          rows: [
            ['Tax rate up', 'Down (NOPAT falls)', 'Down slightly (cheaper after-tax debt)', 'Down. Sandbox 25% → 30%: `$20.82`'],
            ['D&A up, CapEx fixed', 'Up by `ΔD&A × t`', 'No change', 'Up slightly. Sandbox 4% → 5%: `$23.41`. Exit-multiple TV unchanged'],
            ['CapEx up', 'Down dollar for dollar (later D&A shield partly offsets)', 'No change', 'Down. Sandbox 5% → 6%: `$20.92`'],
            ['NWC build up', 'Down', 'No change', 'Down. Sandbox 10% → 20%: `$21.43`'],
            ['Beta up', 'No change', 'Up (higher Ke)', 'Down'],
            ['Risk-free rate up', 'No change', 'Up (Ke and Kd both rise)', 'Down; long-duration companies hit hardest'],
            ['More debt (modest)', 'No change (UFCF ignores financing)', 'Down at first, then up (U-shape)', 'EV up a bit at first; per-share depends on what the cash is used for'],
            ['Raise debt, hold the cash', 'No change', 'Roughly unchanged', 'EV and equity value unchanged (debt and cash offset in the bridge)'],
            ['WACC up 1 point', 'No change', 'Up', 'Down a lot. Sandbox 9% → 10%: `$19.10`'],
            ['Terminal growth or exit multiple up', 'No change', 'No change', 'Up'],
            ['Switch to mid-year', 'No change', 'No change', 'Up. Sandbox (Gordon): `$24.14`'],
          ],
        },
        { kind: 'qa', q: 'Which matters more: a 1-point WACC change or a 10% revenue change?', a: "It depends; say so, then reason. With constant margins, 10% more revenue moves EV roughly 10%. A 1-point WACC change moves it more when terminal value is large and `WACC − g` is narrow (sandbox: about 17%). Operating leverage can make the revenue change bigger. Show it with a sensitivity table." },
        { kind: 'qa', q: 'Which inputs matter most overall?', a: "Usually the discount rate and the terminal assumption (g or multiple), because terminal value is most of EV and sits furthest out." },
        { kind: 'qa', q: 'What does a sensitivity table show and why not one number?', a: "Implied value across a grid of two uncertain inputs. Every input is an estimate, so a range is honest and it feeds the football field." },
      ],
    },
  ],

  sources: [
    { name: 'Wall Street Prep: DCF Model Interview Questions', url: 'https://www.wallstreetprep.com/knowledge/dcf-model-interview-questions' },
    { name: 'Mergers & Inquisitions: DCF Model guide', url: 'https://mergersandinquisitions.com/dcf-model/' },
    { name: 'Aswath Damodaran, NYU Stern: implied ERP and cost of capital data', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/home.htm' },
    { name: 'Wall Street Oasis forum: mid-year convention and terminal value discounting', url: 'https://www.wallstreetoasis.com/forum/investment-banking/quick-stupid-dcf-question' },
    { name: 'IB Interview Questions: discounting mechanics, mid-year convention and stub periods', url: 'https://ibinterviewquestions.com/guides/valuation-investment-banking/discounting-mechanics-present-value-mid-year-convention' },
    { name: 'Aswath Damodaran blog: Data Update 2 for 2026 (implied ERP at January 1, 2026)', url: 'https://aswathdamodaran.blogspot.com/2026/01/data-update-2-for-2026-equities-get.html' },
    { name: 'Kroll: Cost of Capital in the Current Environment, May 2026 update (recommended US ERP and risk-free rate)', url: 'https://edge.sitecorecloud.io/krollllc17bf0-kroll6fee-proda464-0e9b/media/Kroll-Images/PDFs/cost-of-capital-in-the-current-environment-may-2026-update.pdf' },
    { name: 'Grant Thornton: OBBBA restores previous Section 163(j) benefits, adds some new limitations', url: 'https://www.grantthornton.com/insights/alerts/tax/2025/legislative-updates/obbba-restores-previous-163-benefits-adds-some-new-limitations' },
  ],
}
