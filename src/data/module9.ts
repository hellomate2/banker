import type { Module } from '../types'

export const module9: Module = {
  id: 'modeling',
  number: 9,
  title: 'Financial Modeling in Practice',
  shortTitle: 'Modeling',
  tagline: 'A model is a machine that turns a handful of assumptions into three statements that balance. Learn to build the machine, and learn which assumptions actually move the answer.',
  overview: [
    'The other modules teach you what a DCF or an LBO says. This one teaches you how the spreadsheet behind it is actually put together: where revenue comes from, how each statement is projected from a few drivers, why cash or the revolver has to be the plug, and the Excel habits that make a model trustworthy to the person who reviews it.',
    'For a summer analyst Superday, most modeling questions are verbal: "how would you build revenue for this company", "how do you project working capital", "your balance sheet doesn\'t balance, what do you check". Some groups, boutiques and most private equity processes add a timed Excel test. Either way, the interviewer is checking the same thing: do you understand how the pieces connect, or did you memorize a template.',
    'Go in order. Lesson 3 is the core: a full one-year projection that balances, which you should be able to rebuild on a blank sheet. Lesson 3 also uses the **3-Statement Transaction Simulator** to show how a revolver draw and interest flow through the statements.',
  ],
  lessons: [
    // ------------------------------------------------------------------ L1
    {
      id: 'why-model',
      title: 'What a model is for: assumptions drive everything',
      minutes: 11,
      hook: 'A model never tells you anything you did not put into it. Its job is to show what your assumptions imply, in dollars, all at once.',
      intuition: [
        'Bankers and investors build models to answer a question that words cannot: if this company grows the way we think, what is it worth, how much can it borrow, and does a deal make sense. A model forces every belief about the business into a number, then shows what those numbers add up to.',
        'Here is the part people forget. The spreadsheet is arithmetic. The insight lives in the assumptions: how fast revenue grows, what margins look like, how much the company reinvests. Garbage in, beautifully formatted garbage out.',
        'That is also why a model should come **after** research, never instead of it. You read the 10-K, listen to earnings calls, form a view on two or three things the market is getting wrong, and only then translate that view into drivers. A model built without a view is a calculator with nothing to calculate.',
        'There is a sharp way to see this. If you plug in exactly what Wall Street analysts expect (the consensus), your valuation will land close to the current share price, because the market price already reflects those expectations. Any difference between your answer and the market comes from the places where your assumptions differ. No variance in assumptions, no variance in value.',
        'Not every assumption matters equally. Revenue growth and margins usually swing value the most, because they compound through every later line. Tax rate tweaks, D&A schedules and small working capital changes matter less. Spend your research time where the sensitivity is.',
      ],
      analogy: {
        title: 'Mental model: the recipe card',
        body: [
          'A model is like a recipe card. It tells you exactly what you get if you use these ingredients in these amounts. It cannot tell you whether the ingredients are fresh.',
          'When an MD asks "what is driving this number", they are asking which ingredient you changed. Being able to answer that in one sentence is the whole skill.',
        ],
      },
      terms: [
        { term: 'Driver (assumption)', definition: 'An input that the rest of the model is calculated from: revenue growth, gross margin, days of receivables, CapEx as a % of revenue, interest rate. Entered once, in one place.' },
        { term: 'Operating model', definition: 'The part of the model that projects the business itself: revenue build, costs, working capital, CapEx. Usually feeds a 3-statement model.' },
        { term: '3-statement model', definition: 'Linked projections of the income statement, balance sheet and cash flow statement, typically 5 years, that balance every period.' },
        { term: 'Consensus', definition: 'The average of published sell-side analyst estimates for revenue, EBITDA, EPS and so on, compiled by data providers like FactSet, Bloomberg and Capital IQ.' },
        { term: 'Sensitivity / scenario analysis', definition: 'Re-running the model with different inputs (a table of WACC vs. growth, or bull, base and bear cases) to see how much the answer moves.' },
      ],
      worked: [
        {
          title: 'Which assumption moves value more?',
          setup: 'A company has `$100` of revenue today and a `20%` EBIT margin. We value it at `10x` year-5 EBIT. Compare two analysts: one assumes `10%` annual growth, the other `15%`. Then test a margin change instead.',
          steps: [
            { label: 'Year-5 revenue at 10% growth', math: '100 × 1.10^5 = 161.05' },
            { label: 'Year-5 EBIT and value', math: '161.05 × 20% = 32.21  →  × 10 = 322.1' },
            { label: 'Year-5 revenue at 15% growth', math: '100 × 1.15^5 = 201.14' },
            { label: 'Year-5 EBIT and value', math: '201.14 × 20% = 40.23  →  × 10 = 402.3' },
            { label: 'Value gap from five points of growth', math: '402.3 ÷ 322.1 − 1 ≈ +{25%}', note: 'Growth compounds, so a small difference each year becomes a big one by year 5.' },
            { label: 'Instead: keep 10% growth, raise margin from 20% to 22%', math: '161.05 × 22% × 10 = 354.3  →  354.3 ÷ 322.1 − 1 ≈ +{10%}' },
          ],
          takeaway: 'Growth and margin assumptions dominate. Before you defend a number, know which two or three inputs it is most sensitive to.',
        },
      ],
      keyPoints: [
        'A model translates assumptions into financial statements. The quality of the output equals the quality of the assumptions.',
        'Research first, model second. Your thesis should show up as specific drivers.',
        'Consensus inputs reproduce roughly the market price. Your edge is wherever your drivers differ, and you must be able to say why.',
        'Revenue growth and margins usually matter most; tax, D&A and small working capital changes matter least.',
      ],
    },

    // ------------------------------------------------------------------ L2
    {
      id: 'revenue-builds',
      title: 'Revenue builds: top-down vs. bottom-up',
      minutes: 15,
      hook: 'Everything below the top line is a percentage of it, so the revenue build is where a model earns or loses credibility.',
      intuition: [
        'Start with a plain question: how does this company make money, and how does it describe that in its own 10-K? A subscription app sells monthly plans. A retailer sells goods through stores. A payments company takes a small cut of every transaction. The revenue build should mirror that mechanism.',
        'The simplest possible build is **volume × price**: how many units, customers or transactions, times what each one pays. Almost every serious build is some elaboration of that product.',
        'A **top-down** build starts big and narrows: size the total market, then assume what share the company captures. It is quick and useful for young companies or long horizons, but it can feel disconnected from what the company actually does day to day.',
        'A **bottom-up** build starts from operating units: subscribers and churn, stores and sales per store, sales reps and quota. It takes longer and needs data the company may not disclose, but each assumption is something you can check against history and management commentary.',
        'Strong analysts do both and compare. If your bottom-up build implies the company will own 40% of its market in five years, one of the two is wrong. Also, build the revenue in the way your thesis needs: if the story is international expansion, split revenue by geography so the expansion shows up as an explicit driver.',
        'One warning worth taking seriously: do not drown in detail. A build with 40 drivers you cannot support is worse than a build with 5 you can defend.',
      ],
      analogy: {
        title: 'Real-world anchor: how companies hand you the drivers',
        body: [
          'Public companies often disclose the operating metrics they manage to: subscribers and average revenue per user for streaming and telecom, same-store sales and store counts for retailers, payment volume and take rate for payment processors. When the company reports a metric every quarter, that metric is usually your best driver.',
          'If the company does not disclose it, you either find a credible proxy (industry data, management commentary) or you build at a higher level. Never invent a granular number just to make the build look detailed.',
        ],
      },
      terms: [
        { term: 'TAM / SAM / SOM', definition: 'Total addressable market (everyone who could buy this kind of product), serviceable addressable market (the slice the business model can reach), serviceable obtainable market (what the company can realistically win).' },
        { term: 'ARPU', definition: 'Average revenue per user (or unit), usually per month. Revenue ÷ average subscribers over the period.' },
        { term: 'Churn', definition: 'The share of customers (or recurring revenue) lost in a period. Logo churn counts customers; revenue churn counts dollars, including downgrades.' },
        { term: 'ARR roll-forward', definition: 'Beginning ARR + new-customer ARR + expansion ARR − churned and downgraded ARR = ending ARR. The standard build for subscription software.' },
        { term: 'Same-store (comparable) sales', definition: 'Growth in sales at stores open long enough to compare with last year. Separates organic growth from growth that comes from opening new stores.' },
        { term: 'Take rate', definition: 'Revenue as a percentage of the volume that flows through a platform. Payments: revenue ÷ payment volume.' },
      ],
      worked: [
        {
          title: 'Bottom-up: a subscription business with churn',
          setup: 'A streaming app starts the year with `1,000k` subscribers. It loses `20%` of the opening base each year to churn and adds `400k` gross new subscribers a year. ARPU is `$10` a month in year 1 and rises `5%` in year 2. Use the average of opening and closing subscribers for revenue.',
          steps: [
            { label: 'Year 1 churned subscribers', math: '1,000k × 20% = 200k' },
            { label: 'Year 1 ending subscribers', math: '1,000 − 200 + 400 = 1,200k' },
            { label: 'Year 1 average subscribers', math: '(1,000 + 1,200) ÷ 2 = 1,100k', note: 'Subscribers join and leave all year, so the average is fairer than either endpoint.' },
            { label: 'Year 1 revenue', math: '1,100k × $10 × 12 months = $132.0m' },
            { label: 'Year 2 churn and ending subscribers', math: '1,200 × 20% = 240  →  1,200 − 240 + 400 = 1,360k' },
            { label: 'Year 2 average subscribers and ARPU', math: '(1,200 + 1,360) ÷ 2 = 1,280k;  $10 × 1.05 = $10.50' },
            { label: 'Year 2 revenue', math: '1,280k × $10.50 × 12 = $161.28m' },
            { label: 'Growth, and where it came from', math: '161.28 ÷ 132.0 − 1 ≈ +{22.2%}', note: 'About 16% from more average subscribers (1,280 ÷ 1,100) and 5% from price; compounded, 1.164 × 1.05 ≈ 1.222.' },
          ],
          takeaway: 'Churn quietly caps growth: with 20% churn and 400k adds, the base can never exceed 2,000k (where 20% churn equals 400k of adds). A good build shows that ceiling.',
        },
        {
          title: 'Bottom-up: a retailer, stores × sales per store',
          setup: 'A retailer has `100` stores open all year, each doing `$2.0m` of sales (`$200m` total). Next year same-store sales grow `3%`. It opens `10` new stores at mid-year; a new store does `$1.6m` in its first full year.',
          steps: [
            { label: 'Existing stores with 3% same-store growth', math: '100 × $2.0m × 1.03 = $206.0m' },
            { label: 'New stores: open half the year', math: '10 × $1.6m × 0.5 = $8.0m', note: 'Mid-year openings are the most common timing simplification.' },
            { label: 'Total revenue', math: '206.0 + 8.0 = $214.0m' },
            { label: 'Total growth', math: '214 ÷ 200 − 1 = +{7.0%}' },
            { label: 'Split the growth', math: '3.0% same-store + 4.0% new stores (8 ÷ 200)' },
          ],
          takeaway: 'Separating same-store growth from new-unit growth tells you whether the business is getting better or just getting bigger.',
        },
        {
          title: 'Top-down: market size × share, then a sanity check',
          setup: 'A company has `2%` of a `$10bn` market today. The market grows `8%` a year, and our thesis says the company reaches `3%` share in year 3.',
          steps: [
            { label: 'Revenue today', math: '$10,000m × 2% = $200m' },
            { label: 'Market in year 3', math: '10,000 × 1.08^3 = $12,597m' },
            { label: 'Year-3 revenue at 3% share', math: '12,597 × 3% = $377.9m' },
            { label: 'Implied revenue CAGR', math: '(377.9 ÷ 200)^(1/3) − 1 ≈ +{23.6%}' },
            { label: 'Triangulate', math: 'Does a bottom-up view (customers × spend) also reach ~$378m?', note: 'If the bottom-up says $280m, you have to explain where the extra share comes from.' },
          ],
          takeaway: 'Top-down is fast but every share point is a claim. Back it with a bottom-up check or a reason the company wins share.',
        },
      ],
      keyPoints: [
        'Revenue = volume × price at its core. Find the volume and price drivers the company itself reports.',
        'Top-down: market × share. Quick, good for long horizons and early-stage companies, weak on mechanism.',
        'Bottom-up: subscribers × ARPU with churn, stores × sales per store, volume × take rate. Slower, more defensible.',
        'Build revenue around your thesis, triangulate the two approaches, and stop adding detail once it stops changing the answer.',
      ],
    },

    // ------------------------------------------------------------------ L3
    {
      id: 'three-statement-build',
      title: 'Projecting the three statements from drivers',
      minutes: 15,
      hook: 'Every line in a projection is either a driver times something, or a roll-forward of last year\'s balance. Cash (or the revolver) closes the loop.',
      intuition: [
        'Once revenue exists, most income statement lines follow as **percentages of revenue**: COGS, SG&A, R&D. You set those percentages by looking at history and management commentary, then adjust for your thesis (a cost program, a mix shift).',
        'Working capital is projected in **days**, because days describe how the business operates. If customers pay in about 30 days, receivables equal roughly 30 days of revenue. If inventory sits for 50 days, inventory equals 50 days of COGS. When revenue grows, these balances grow with it, which is exactly why growth consumes cash.',
        'Long-lived balances use **roll-forwards**: ending PP&E equals beginning PP&E plus CapEx minus depreciation. Debt equals beginning debt plus borrowing minus repayment. Retained earnings equal beginning plus net income minus dividends. A roll-forward guarantees that the balance sheet and cash flow statement tell the same story.',
        'Then the order matters. Build the income statement down to net income, build the cash flow statement from net income and the balance sheet changes, and let the cash flow statement set cash. Cash is the one balance sheet line you do not forecast directly.',
        'Real models add one more rule: the company must keep a **minimum cash** balance. If cash would fall below it, the company draws on its **revolver** (a corporate credit line). If there is extra cash, it repays the revolver first. That makes the revolver the plug, and it is why a correctly linked model balances every single year without anyone typing a number to force it.',
        'Interest creates a wrinkle. Interest depends on how much debt there is, debt depends on cash flow, and cash flow depends on interest. Calculating interest on the beginning-of-year balance breaks that loop; calculating it on the average balance is more accurate but circular. Lesson 4 covers how to handle the loop.',
      ],
      analogy: {
        title: 'Mental model: the overdraft on a checking account',
        body: [
          'Your bank lets you keep a minimum balance and covers any shortfall with an overdraft line. Months when you spend more than you earn, the line goes up. Months when you earn more, you pay it down first.',
          'The revolver is the company version. In the model it is the automatic shock absorber that keeps cash at the minimum and makes the balance sheet balance.',
        ],
      },
      terms: [
        { term: 'DSO / DIO / DPO', definition: 'Days sales outstanding (AR ÷ revenue × 365), days inventory outstanding (inventory ÷ COGS × 365), days payable outstanding (AP ÷ COGS × 365). Projected as flat or trending, then converted back into balances.' },
        { term: 'PP&E roll-forward', definition: 'Beginning PP&E + CapEx − depreciation (− asset sales) = ending PP&E. CapEx and D&A are projected as % of revenue or from a separate schedule.' },
        { term: 'Debt schedule', definition: 'A section that tracks each tranche: beginning balance, mandatory repayment, optional repayment or draw, ending balance, and interest.' },
        { term: 'Minimum cash', definition: 'The cash balance the company keeps for operations. Cash above it can repay debt; cash below it is covered by the revolver.' },
        { term: 'Revolver (revolving credit facility)', definition: 'A credit line the company can draw, repay and redraw. In a model it is usually the plug that keeps cash at the minimum.' },
        { term: 'Cash sweep', definition: 'Using excess cash to repay prepayable debt (revolver first, then term loans) after mandatory payments.' },
      ],
      worked: [
        {
          title: 'One full projected year that balances',
          setup: 'Opening balance sheet: cash `50`, AR `50`, inventory `55`, PP&E `200` (assets `355`); AP `30`, revolver `0`, term debt `100`, common stock `100`, retained earnings `125` (L + E `355`). Drivers for the year: revenue `730` (from the revenue build), COGS `60%` of revenue, SG&A `20%`, D&A `10%` of opening PP&E, interest `6%` on opening term debt, tax `25%`, dividends `20`, DSO `30`, DIO `50`, DPO `30` (365-day year), CapEx `100`, mandatory term-debt repayment `20`, minimum cash `40`.',
          steps: [
            { label: 'IS: revenue, COGS, gross profit', math: '730 − (730 × 60% = 438) = 292' },
            { label: 'IS: SG&A and EBITDA', math: '730 × 20% = 146  →  292 − 146 = 146' },
            { label: 'IS: D&A and EBIT', math: '200 × 10% = 20  →  146 − 20 = 126' },
            { label: 'IS: interest on opening debt, pre-tax income', math: '100 × 6% = 6  →  126 − 6 = 120', note: 'Beginning balance, so no circular reference.' },
            { label: 'IS: tax and net income', math: '120 × 25% = 30  →  NI = 90' },
            { label: 'BS: working capital from days', math: 'AR = 730 ÷ 365 × 30 = 60;  Inv = 438 ÷ 365 × 50 = 60;  AP = 438 ÷ 365 × 30 = 36' },
            { label: 'CFS: cash from operations', math: '90 + 20 − (60 − 50) − (60 − 55) + (36 − 30) = 90 + 20 − 10 − 5 + 6 = 101' },
            { label: 'CFS: investing and mandatory financing', math: 'CapEx -{(100)};  term debt repaid -{(20)};  dividends -{(20)}' },
            { label: 'Cash before the revolver', math: '50 + 101 − 100 − 20 − 20 = 11' },
            { label: 'Revolver draw to restore minimum cash', math: 'max(0, 40 − 11) = 29  →  ending cash 40', note: 'Growth plus heavy CapEx used more cash than the business produced, so the company borrows.' },
            { label: 'BS roll-forwards', math: 'PP&E 200 + 100 − 20 = 280;  term debt 100 − 20 = 80;  RE 125 + 90 − 20 = 195' },
            { label: 'Assets', math: '40 + 60 + 60 + 280 = 440' },
            { label: 'Liabilities + equity', math: '36 + 29 + 80 + 100 + 195 = 440  ✓' },
          ],
          takeaway: 'Nothing was typed in to force the balance. Every BS line came from a driver or a roll-forward, cash came from the CFS, and the revolver absorbed the shortfall.',
        },
        {
          title: 'What changes with average-balance interest',
          setup: 'Same year, but now the revolver charges `8%` on its average balance. The revolver opened at `0` and the draw was `29` before any revolver interest.',
          steps: [
            { label: 'First pass revolver interest', math: '8% × (0 + 29) ÷ 2 = 1.16' },
            { label: 'That interest lowers NI and cash', math: 'NI falls 1.16 × (1 − 25%) = 0.87' },
            { label: 'Lower cash means a bigger draw', math: 'Draw ≈ 29 + 0.87 = 29.87' },
            { label: 'A bigger draw means more interest, and so on', math: 'Interest → NI → cash → revolver → interest', note: 'This loop is the circular reference. It converges quickly because each pass is a small fraction of the last.' },
          ],
          takeaway: 'Average-balance interest is more accurate when debt moves a lot during the year, and it is the reason models need iterative calculation or a circuit breaker.',
        },
      ],
      sandbox: 'three-statement',
      sandboxPrompt: 'Select "Issue debt" at $30 and treat it as a revolver draw: cash and debt rise together, the income statement does not move. Then select "Pay cash interest" at $5. Watch interest cut net income and cash. In a full model that lower cash would force a slightly larger draw, which is the circular loop from the second worked example.',
      keyPoints: [
        'IS costs: % of revenue. Working capital: days. PP&E, debt and retained earnings: roll-forwards.',
        'Build order: IS → CFS → cash → BS. Cash is the output of the CFS, never a forecast.',
        'Minimum cash plus a revolver makes the model self-balancing: shortfalls are borrowed, surpluses repay the revolver first.',
        'Interest on beginning balances avoids circularity; average balances are more accurate and circular.',
        'If the BS does not balance, a link is broken. Never hardcode a plug to hide it.',
      ],
    },

    // ------------------------------------------------------------------ L4
    {
      id: 'excel-conventions',
      title: 'Excel and modeling conventions',
      minutes: 13,
      hook: 'The person reviewing your model has ten minutes. Conventions let them trust it without rebuilding it.',
      intuition: [
        'A model is a shared document. Your associate will change one input at 1 a.m. and expect every dependent number to update. Conventions exist so that anyone can see, at a glance, what is an assumption and what is a calculation.',
        'The most universal one is **font color**: blue for hardcoded inputs, black for formulas, green for links to other sheets. Many banks add red for links to other files and a separate color for data pulled from a provider. A blue number inside a forecast column is a red flag on its own.',
        'Second: **never bury a hardcode inside a formula**. `=B10*1.05` hides the 5% where nobody will find it. Put `5%` in its own blue cell and reference it. Enter each input once and link to it everywhere else.',
        'Third: keep formulas **consistent across a row**. If column F uses one formula, columns G through J should use the same one copied across. Exceptions get flagged. That makes errors visible, because a broken cell looks different from its neighbors.',
        'Fourth: build **checks**. A balance check row (assets minus liabilities and equity, which should be zero), a sources-equal-uses check, and a cash-never-below-minimum check, all summed into one master check at the top. If the master check is not zero, you stop and fix it before sending anything.',
        'Finally, speed. Bankers work mostly from the keyboard because it is faster and keeps hands off the mouse during long builds. You do not need hundreds of shortcuts; you need about fifteen, used automatically.',
      ],
      analogy: {
        title: 'Mental model: wiring with color-coded cables',
        body: [
          'An electrician uses colored wires so the next electrician can open the panel and know what each one does without testing it. Blue inputs, black formulas and green links do the same job.',
          'A model with random colors still works. It just cannot be checked quickly, which in a bank means it cannot be trusted.',
        ],
      },
      terms: [
        { term: 'Hardcode', definition: 'A typed-in number rather than a formula. Fine for inputs and historicals (in blue); a problem anywhere inside a calculation.' },
        { term: 'Circular reference', definition: 'A formula that depends, directly or through a chain, on its own result. Intentional ones (average-balance interest) need iterative calculation turned on.' },
        { term: 'Iterative calculation', definition: 'An Excel setting (File > Options > Formulas on Windows) that recalculates a loop repeatedly until it converges. Side effect: Excel stops warning you about new, accidental circular references.' },
        { term: 'Circuit breaker', definition: 'A toggle cell (1 or 0) that switches interest from average to beginning balances, breaking the loop so errors can be cleared, then switched back.' },
        { term: 'Scenario toggle', definition: 'A single input cell (1 = base, 2 = bull, 3 = bear) that selects which set of drivers the model uses, typically with CHOOSE or INDEX.' },
        { term: 'Sign convention', definition: 'A rule stated up front, such as income and inflows positive, expenses and outflows negative. Mixing conventions is a classic source of errors.' },
      ],
      worked: [
        {
          title: 'Solving a circular interest calculation',
          setup: 'A company opens the year with `100` of debt and has `30` of cash flow before interest to repay debt (ignore taxes). Interest is `10%` on the average balance. How much is interest, and what is ending debt?',
          steps: [
            { label: 'Write the two relationships', math: 'Ending debt E = 100 − (30 − I);  Interest I = 10% × (100 + E) ÷ 2' },
            { label: 'Simplify the first', math: 'E = 70 + I' },
            { label: 'Substitute into the second', math: 'I = 0.05 × (100 + 70 + I) = 8.5 + 0.05I' },
            { label: 'Solve', math: '0.95I = 8.5  →  I = 8.947;  E = 78.947' },
            { label: 'What Excel\'s iteration does', math: 'I: 10 → 9.0 → 8.95 → 8.9475 → 8.9474', note: 'Each pass feeds the new debt balance back in. It settles in a few rounds.' },
            { label: 'Beginning-balance shortcut', math: 'I = 10% × 100 = 10;  E = 80', note: 'Off by about 1 here because debt fell 21% during the year. Fine for an interview test; less fine when debt moves a lot.' },
          ],
          takeaway: 'Average-balance interest needs iteration (or algebra). Beginning-balance interest is the standard shortcut when you need a model that never loops.',
        },
        {
          title: 'A three-case scenario toggle',
          setup: 'Base-year revenue is `$1,000m`. You want bull, base and bear growth of `15%`, `10%` and `5%`, driven by one case cell.',
          steps: [
            { label: 'Put the three growth rates in blue input cells', math: 'Bull 15%  |  Base 10%  |  Bear 5%' },
            { label: 'Case cell (blue)', math: 'Case = 2' },
            { label: 'Live growth formula (black)', math: '=CHOOSE(Case, Bull, Base, Bear)  →  10%' },
            { label: 'Revenue formula references the live cell only', math: '1,000 × (1 + 10%) = 1,100' },
            { label: 'Flip the case to 1, then 3', math: '1,150  |  1,050' },
          ],
          takeaway: 'One switch, every dependent number updates. Never build three copies of the model to show three cases.',
        },
      ],
      keyPoints: [
        'Blue = input, black = formula, green = link to another sheet. Inputs entered once, referenced everywhere.',
        'No hardcodes inside formulas. One consistent formula per row.',
        'Error checks (balance, sources = uses, minimum cash) rolled into one master check.',
        'Circularity from interest: iterate with a circuit breaker, or use beginning balances.',
        'Scenarios run off one toggle cell with CHOOSE or INDEX, not separate copies.',
      ],
    },

    // ------------------------------------------------------------------ L5
    {
      id: 'data-sources',
      title: 'Where the numbers come from, and how to clean them',
      minutes: 12,
      hook: 'Half of modeling is finding the right number and making it comparable. A wrong input wired perfectly is still wrong.',
      intuition: [
        'For a US public company, the primary sources are its SEC filings. The **10-K** is the annual report with audited statements, segment data, debt details and risk factors. The **10-Q** is the quarterly version, unaudited and shorter. An **8-K** reports a material event between those (an acquisition, a CEO change, and the earnings press release itself, which is furnished on an 8-K). The **proxy statement** (DEF 14A) covers executive pay, the board and shareholder votes, and a merger proxy summarizes the bankers\' fairness analysis and often management\'s projections.',
        'Earnings call transcripts and investor presentations add what the filings leave out: guidance, the operating metrics management cares about, and tone. Sell-side research and **consensus estimates** tell you what the market already expects.',
        'Inside a bank you will usually pull data from a terminal: **Capital IQ**, **FactSet** or **Bloomberg**. They are faster than filings and come with Excel plug-ins, but their standardized figures sometimes classify items differently from the company. For anything that matters, tie the number back to the filing.',
        'Then you clean. Interviews and real models both care about **normalized** numbers: strip out one-time items like restructuring charges, impairments and gains on asset sales so that EBITDA reflects the ongoing business. Build **LTM** (last twelve months) figures so that every company in a comps table covers the same recent period. **Calendarize** companies with odd fiscal years so they line up with peers.',
        'Last point: data goes stale. Share counts, debt balances and estimates change every quarter. Note the date of every pull in the model, and refresh before anything leaves your desk.',
      ],
      analogy: {
        title: 'Real-world anchor: the SEC calendar sets your workload',
        body: [
          'Under current SEC rules (as of December 2026), large accelerated filers have 60 days after year-end to file the 10-K and 40 days after quarter-end for each 10-Q; smaller filers get longer. Most companies release earnings on an 8-K before the 10-Q itself is filed, which is why comps get refreshed in waves during earnings season.',
          'Keep an eye on reporting rules. In May 2026 the SEC proposed letting companies choose semiannual reports (a new Form 10-S) instead of quarterly 10-Qs. It had not been adopted as a final rule when this module was written, so check the SEC\'s site for its status before relying on it.',
        ],
      },
      terms: [
        { term: '10-K / 10-Q', definition: 'Annual (audited) and quarterly (unaudited) reports. Statements, footnotes, segment data, MD&A (management\'s discussion of results).' },
        { term: '8-K', definition: 'Current report for material events, generally due within four business days. Earnings releases, deals, executive changes, new debt.' },
        { term: 'Proxy statement (DEF 14A)', definition: 'Annual meeting document: executive compensation, board, shareholder proposals. A merger proxy describes the deal background and the advisors\' analyses.' },
        { term: 'LTM (TTM)', definition: 'Last twelve months: latest fiscal year + current year-to-date − prior year-to-date.' },
        { term: 'Calendarization', definition: 'Converting fiscal-year figures to calendar-year figures by time-weighting adjacent fiscal years, so companies with different year-ends compare fairly.' },
        { term: 'Normalized (adjusted) EBITDA', definition: 'EBITDA excluding non-recurring items. Company-defined "adjusted" figures often add back more (like SBC); be consistent across the peer set.' },
      ],
      worked: [
        {
          title: 'Building LTM revenue and calendarizing',
          setup: 'Company A: FY2025 revenue `$1,000m`, nine months to September 2026 `$800m`, nine months to September 2025 `$740m`. Company B has a June fiscal year-end: FY2025 (Jul 2024 to Jun 2025) `$800m`, FY2026 (Jul 2025 to Jun 2026) `$900m`.',
          steps: [
            { label: 'Company A LTM revenue', math: '1,000 + 800 − 740 = $1,060m', note: 'Add the new nine months, drop the old nine months.' },
            { label: 'Company B calendar 2025: which months?', math: 'Jan to Jun 2025 sits in FY2025; Jul to Dec 2025 sits in FY2026' },
            { label: 'Weight each fiscal year by 6 months', math: '6/12 × 800 + 6/12 × 900 = $850m' },
          ],
          takeaway: 'LTM and calendarization put every company on the same twelve months. Skip them and your multiples compare different time periods.',
        },
        {
          title: 'Cleaning EBITDA',
          setup: 'From the 10-K: operating income `150` includes a `15` restructuring charge and a `10` gain on selling a warehouse. D&A is `40`. Stock-based compensation is `20`.',
          steps: [
            { label: 'Reported EBITDA', math: '150 + 40 = 190' },
            { label: 'Add back the one-time restructuring charge', math: '190 + 15 = 205' },
            { label: 'Remove the one-time gain', math: '205 − 10 = 195', note: 'Gains inflate operating income just as charges depress it. Normalize both directions.' },
            { label: 'Management\'s "adjusted EBITDA" also adds back SBC', math: '195 + 20 = 215' },
            { label: 'Decide and be consistent', math: '195 or 215, matching how the peers are treated' },
          ],
          takeaway: 'Normalize in both directions, and never mix SBC-adjusted and unadjusted EBITDA in the same comps table.',
        },
      ],
      keyPoints: [
        '10-K annual and audited; 10-Q quarterly; 8-K for material events and earnings releases; proxy for pay, governance and merger background.',
        'Capital IQ, FactSet and Bloomberg are faster; filings are the source of truth. Tie out anything important.',
        'LTM = last fiscal year + current YTD − prior YTD. Calendarize odd fiscal years.',
        'Normalize EBITDA for one-time charges and gains, and treat SBC the same way for every company.',
        'Date every data pull and refresh before sending.',
      ],
    },

    // ------------------------------------------------------------------ L6
    {
      id: 'modeling-tests',
      title: 'Modeling tests in interviews',
      minutes: 12,
      hook: 'A timed test rewards the candidate who finishes a simple model that balances over the one who builds half of a beautiful one.',
      intuition: [
        'For most summer analyst Superdays the technical questions are verbal. Some groups, many boutiques and most private equity processes add a test: a paper LBO done with pen and paper in about 10 to 30 minutes, a 1 to 3 hour Excel build from a 10-K, or a take-home case due in a few days. Ask the recruiter what format to expect; they will often tell you.',
        'In a timed Excel test you usually get the company\'s financials, a short prompt with key assumptions (growth, margins, minimum cash, sometimes a deal) and either a blank sheet or a template. The grader wants a model that links, balances and answers the question asked.',
        'A failure mode that prep guides single out is spending all the time building and submitting a model with unchecked errors. Simplify aggressively: collapse the balance sheet to a handful of lines per side, project costs as % of revenue, use beginning-balance interest so there is no circularity, and save formatting for last.',
        'When the balance sheet does not balance, debug methodically. Look at the size of the gap. If it equals a line item, that line probably is not linked to the CFS. If it equals twice a line item, that line probably has the wrong sign. Check the first projected year first; errors usually start there and compound.',
        'Paper LBOs are covered step by step in the LBO module. The same discipline applies: write the setup, state assumptions out loud, round numbers so the math stays mental, and sanity-check the answer against the rules of thumb.',
      ],
      terms: [
        { term: 'Paper LBO', definition: 'A buyout solved without Excel: purchase price, debt and equity, a few years of cash flow and debt paydown, exit value, MOIC and IRR. Usually 10 to 30 minutes.' },
        { term: 'Timed 3-statement test', definition: 'Build or complete a linked IS, BS and CFS from provided financials and assumptions, often with a DCF, LBO or accretion/dilution add-on, under a strict clock.' },
        { term: 'Take-home case', definition: 'A longer case (days, not hours) with a model plus a short write-up or presentation of your recommendation.' },
        { term: 'Balance check', definition: 'A row computing assets minus liabilities and equity for every period. Must be zero (or round to zero) everywhere before you submit.' },
      ],
      worked: [
        {
          title: 'Debugging a balance sheet that is off',
          setup: 'Rebuild the Lesson 3 model, but the change in AP (`+6`) was entered on the CFS with the wrong sign. Assets come out at `440` and liabilities + equity at `452`.',
          steps: [
            { label: 'Size of the gap', math: '452 − 440 = 12' },
            { label: 'Half the gap', math: '12 ÷ 2 = 6', note: 'A gap of twice an item suggests a sign flip on that item.' },
            { label: 'Find a 6 on the CFS', math: 'Change in AP = +6, entered as −6' },
            { label: 'Trace the effect', math: 'CFO 89 instead of 101 → cash before revolver −1 → draw 41 instead of 29', note: 'Cash still shows 40 because the revolver plugged it, so the error landed on the revolver line, on the liabilities side.' },
            { label: 'Fix the sign and recheck', math: 'Revolver 29, L + E 440 = assets 440  ✓' },
          ],
          takeaway: 'Gap equals an item: missing link. Gap equals twice an item: wrong sign. Start in the first projected year.',
        },
        {
          title: 'A sample time plan for a 90-minute build',
          setup: 'A suggested allocation, not a rule. Adjust to the prompt.',
          steps: [
            { label: 'Read the prompt and the financials, note what is asked', math: '~10 min' },
            { label: 'Historicals and assumptions block (blue inputs)', math: '~15 min' },
            { label: 'Income statement and working capital', math: '~20 min' },
            { label: 'CFS, BS roll-forwards, debt and cash logic', math: '~25 min' },
            { label: 'Balance check, sanity checks, answer the question', math: '~15 min' },
            { label: 'Formatting only with time to spare', math: '~5 min' },
          ],
          takeaway: 'Protect the last 15 minutes for checking. A balancing, simple model beats an ambitious one that is broken.',
        },
      ],
      keyPoints: [
        'Most SA Superday technicals are verbal; some groups, boutiques and PE processes add paper LBOs or timed Excel tests. Ask the recruiter.',
        'In a timed test: simplify, link everything, use beginning-balance interest, check, then format.',
        'Debug by gap size: equal to a line means a missing link, twice a line means a sign error.',
        'Practice timed builds from real 10-Ks until you can finish with time left over.',
      ],
    },
  ],

  questions: [
    // ------------------------------------------------------------------ EASY
    {
      id: 'e1',
      kind: 'easy',
      lessonId: 'why-model',
      prompt: 'Why do banks build financial models, and what makes a model good?',
      answer: [
        'A model turns assumptions about a business into projected financial statements, so you can value the company, size debt, test a deal, or see how outcomes change under different scenarios.',
        'A good model is driven by a small number of clearly labeled, defensible assumptions; links correctly so the balance sheet balances; is easy for someone else to follow and change; and answers the specific question being asked without unnecessary detail.',
        'The output is only as good as the assumptions. Use a model to test a view you already hold.',
      ],
      script:
        'Banks build models to translate assumptions about a company, like growth, margins and reinvestment, into projected financial statements. Those projections feed valuation, debt capacity and deal analysis, and let you test what happens under different scenarios. A good model is driven by a few clear, defensible inputs, links correctly so the balance sheet balances, and is easy for someone else to audit and change. The key point is that the model is only as good as its assumptions, so the research behind them matters more than the spreadsheet.',
    },
    {
      id: 'e2',
      kind: 'easy',
      lessonId: 'revenue-builds',
      prompt: 'What is the difference between a top-down and a bottom-up revenue build? When would you use each?',
      answer: [
        '**Top-down** starts with the size of the market and applies a market share (and market growth). Fast, needs little company data, good for early-stage companies or long-range projections, but weak on mechanism.',
        '**Bottom-up** builds revenue from operating drivers: customers × revenue per customer with churn, stores × sales per store, units × price. More work and more data, but each input can be checked against history and management guidance. Better for near-term forecasts of established companies.',
        'Best practice is to build one and sanity-check it with the other.',
      ],
      script:
        'A top-down build starts with the total market, applies market growth and assumes a share the company captures. It\'s quick and useful for early-stage companies or long horizons, but it doesn\'t explain how the company gets there. A bottom-up build starts from operating drivers, like subscribers times average revenue per user, or stores times sales per store. It takes more data but every assumption is checkable. I\'d usually build bottom-up for an established company and then sanity-check the implied market share with a top-down view.',
    },
    {
      id: 'e3',
      kind: 'easy',
      lessonId: 'three-statement-build',
      prompt: 'Walk me through how you would build a 3-statement model.',
      answer: [
        'Enter historicals and set up an assumptions section. Build revenue from drivers, then project costs as a percentage of revenue to get down to net income.',
        'Project balance sheet items: working capital from days or % of revenue, PP&E with a roll-forward (plus CapEx, minus D&A), debt from a debt schedule, equity with net income less dividends.',
        'Build the cash flow statement from net income, non-cash add-backs and balance sheet changes. The net change in cash sets the cash balance; if it would fall below a minimum, the revolver draws. Then check that the balance sheet balances every year.',
      ],
      script:
        'I\'d start with historicals and an assumptions tab, then build revenue from the key drivers. Costs go in as percentages of revenue down to net income. On the balance sheet I\'d project working capital using days, roll PP&E forward with CapEx and depreciation, and build a debt schedule. The cash flow statement starts from net income, adds back non-cash items, adjusts for working capital and includes CapEx and financing. The net change in cash sets the cash balance, with a revolver drawing if cash falls below a minimum. Finally I check that the balance sheet balances.',
    },
    {
      id: 'e4',
      kind: 'easy',
      lessonId: 'three-statement-build',
      prompt: 'How do you project working capital, and why use days instead of a flat dollar amount?',
      answer: [
        'Calculate historical days: DSO = AR ÷ revenue × 365, DIO = inventory ÷ COGS × 365, DPO = AP ÷ COGS × 365. Hold them flat or trend them, then convert back: AR = revenue ÷ 365 × DSO, and so on.',
        'Days tie each balance to the activity that drives it, so balances grow with the business. A flat dollar amount would imply that a company doubling its sales needs no more receivables or inventory, which understates the cash growth consumes.',
        'The change in working capital, not the level, is what hits cash flow.',
      ],
      script:
        'I\'d compute historical days outstanding: receivables over revenue times 365, inventory and payables over COGS times 365. Then I hold those days flat or trend them based on what management is saying, and convert back into balances each year. Using days ties each balance to the activity that drives it, so when revenue grows, receivables and inventory grow too, and the model correctly shows growth consuming cash. What matters for cash flow is the year-over-year change in those balances.',
    },
    {
      id: 'e5',
      kind: 'easy',
      lessonId: 'excel-conventions',
      prompt: 'What are the standard formatting conventions in a banking model, and why do they matter?',
      answer: [
        'Font colors: **blue** for hardcoded inputs and historicals, **black** for formulas, **green** for links to other worksheets. Many banks also use red for links to other files.',
        'No hardcoded numbers inside formulas; each input lives in one cell and is referenced. Formulas stay consistent across each row. A stated sign convention. Error checks, especially a balance check.',
        'They matter because someone else must review and change the model quickly. Conventions make inputs obvious and errors visible.',
      ],
      script:
        'The core convention is font color: blue for hardcoded inputs, black for formulas and green for links to other sheets. Beyond that, you never bury a hardcoded number inside a formula, you enter each input once and reference it, and you keep formulas consistent across a row so anything unusual stands out. I\'d also include error checks like a balance check. It matters because models get passed around and edited under time pressure, and these rules let a reviewer see instantly what is an assumption and spot mistakes.',
    },
    {
      id: 'e6',
      kind: 'easy',
      lessonId: 'excel-conventions',
      prompt: 'What causes a circular reference in a 3-statement model, and how do you deal with it?',
      answer: [
        'Interest. If interest is calculated on average debt, then interest depends on ending debt, ending debt depends on cash flow (revolver draws or repayments), and cash flow depends on net income, which depends on interest.',
        'Options: turn on iterative calculation and add a circuit-breaker toggle that switches to beginning balances when the model throws errors; or calculate interest on the beginning balance and accept a small loss of accuracy; or solve algebraically in simple cases.',
        'Accidental circular references are errors and should be removed. Only the intentional interest loop should remain.',
      ],
      script:
        'The usual source is interest. If you calculate interest on the average debt balance, interest depends on ending debt, ending debt depends on how much cash the company generated, and cash depends on net income, which depends on interest. That\'s a loop. You can turn on iterative calculation in Excel and add a circuit-breaker toggle so you can break the loop if errors appear, or you can calculate interest on the beginning balance, which avoids the circularity at a small cost in accuracy.',
    },
    {
      id: 'e7',
      kind: 'easy',
      lessonId: 'data-sources',
      prompt: 'Where would you find the data to build a model of a public company?',
      answer: [
        'SEC filings first: the 10-K (annual, audited statements, segments, debt footnotes), 10-Qs (quarterly), 8-Ks (material events and earnings releases) and the proxy (compensation, governance, merger background).',
        'Earnings call transcripts and investor presentations for guidance and operating metrics. Equity research and consensus estimates for what the market expects.',
        'Data platforms like Capital IQ, FactSet and Bloomberg for fast pulls and Excel plug-ins, tied back to the filings for anything important.',
      ],
      script:
        'I\'d start with the SEC filings. The 10-K gives audited annual statements, segment data and debt details, the 10-Qs give quarterly updates, and 8-Ks cover material events and earnings releases. The proxy covers executive pay and, for deals, the merger background. Then I\'d read earnings call transcripts and investor presentations for guidance and the metrics management focuses on, and check consensus estimates. In practice I\'d pull data from Capital IQ, FactSet or Bloomberg for speed, but tie key numbers back to the filings.',
    },
    {
      id: 'e8',
      kind: 'easy',
      lessonId: 'modeling-tests',
      prompt: 'You are given 90 minutes to build a 3-statement model from a 10-K. How do you approach it?',
      answer: [
        'Read the prompt first and note exactly what output is asked for. Set up a clean assumptions block in blue.',
        'Simplify: condense the balance sheet, project costs as % of revenue, working capital with days or % of revenue, PP&E with a roll-forward, and interest on beginning balances to avoid circularity.',
        'Link the CFS to the BS, get the balance check to zero, sanity-check outputs (margins, CapEx vs. D&A, cash never below minimum), answer the question, and only then format.',
      ],
      script:
        'First I\'d read the prompt carefully and write down what output they actually want. Then I\'d set up an assumptions block and keep the structure simple: a condensed balance sheet, costs as a percentage of revenue, working capital using days, PP&E with a roll-forward, and interest on the beginning debt balance so there\'s no circular reference. I\'d link everything, get the balance check to zero, and save the last fifteen minutes to sanity-check the outputs and answer the question. Formatting comes last, only if there\'s time.',
    },

    // ------------------------------------------------------------------ HARD
    {
      id: 'h1',
      kind: 'hard',
      lessonId: 'why-model',
      prompt: 'You build a DCF and it values the company almost exactly at its current share price. What does that tell you, and which assumptions would you stress first?',
      direct:
        'It most likely means my assumptions match what the market already expects, often because I used consensus estimates. That is not wrong, but it means the model has no view. I would stress revenue growth and margins first, since they compound through every year and usually swing value the most, then the discount rate and terminal assumptions. Tax rate, D&A policy and small working capital tweaks come last.',
      steps: [
        'The market price reflects consensus expectations. Consensus inputs plus a reasonable discount rate should land near it.',
        'Any difference between intrinsic value and price must come from a specific assumption you disagree with. Name it.',
        'Show the sensitivity: on $100 of revenue, 20% margin, 10x year-5 EBIT, moving growth from 10% to 15% raises value from 322 to 402 (about +25%).',
        'Moving margin from 20% to 22% at 10% growth raises value from 322 to 354 (about +10%).',
        'Then the DCF-specific levers: WACC and terminal growth or exit multiple, usually shown in a sensitivity table.',
      ],
      trap:
        'Saying "great, the model confirms the stock is fairly valued" as if that were an independent finding. The model only repeats the consensus you fed it. The other ding is listing low-impact items like the tax rate as the first thing to stress.',
    },
    {
      id: 'h2',
      kind: 'hard',
      lessonId: 'revenue-builds',
      prompt: 'How would you build revenue for a digital payments company like PayPal?',
      direct:
        'Split revenue into transaction revenue and other value-added services. Transaction revenue = total payment volume (TPV) × take rate. Build TPV bottom-up as active accounts × transactions per account × average transaction size, and treat the take rate as its own driver, because mix shifts between higher-margin branded checkout and lower-margin processing can move it a lot. Model interest on customer balances, credit and other services separately.',
      steps: [
        'Identify what the company discloses: payment companies typically report payment volume, active accounts, transactions per account and a take rate. Use those as drivers.',
        'Hypothetical round numbers: 100m active accounts × 40 transactions a year × $50 average = $200bn of TPV.',
        'Transaction revenue = $200bn × 2.0% take rate = $4.0bn.',
        'Add other revenue (interest earned on customer balances, credit products, partnerships) as separate lines, each with its own driver (balances × rate, loan book × yield).',
        'Thesis levers: growth in active accounts, engagement (transactions per account), and take-rate compression or expansion from product mix. Triangulate TPV growth against e-commerce market growth top-down.',
      ],
      trap:
        'Saying "I\'d just grow revenue at the historical rate." That ignores the main debate for a payments business: whether volume growth comes with a stable take rate. Also, inventing exact company figures in an interview instead of saying "I\'d pull the reported TPV and take rate from the 10-K."',
    },
    {
      id: 'h3',
      kind: 'hard',
      lessonId: 'revenue-builds',
      prompt: 'How would you build revenue for a large pharmaceutical company like Novo Nordisk?',
      direct:
        'Build it drug by drug (and by major geography), because each product has its own patient population, pricing and patent life. For each drug: eligible patients × share treated × the drug\'s share of that class × net price per patient-year × adherence. Then layer on patent expiries, which cause sharp revenue declines when generics or biosimilars arrive, plus supply capacity and pipeline drugs weighted by their probability of approval.',
      steps: [
        'Segment: major products and regions, since pricing and reimbursement differ sharply between the US and other markets.',
        'Hypothetical drug build: 10m eligible patients × 40% treated = 4m patients.',
        'Drug\'s share of the class 25% → 1m patients.',
        'Net price $6,000 per patient-year (after rebates) × 75% adherence → 1m × 6,000 × 0.75 = $4.5bn.',
        'Overlay: patent expiry dates by country (step the revenue down after expiry), manufacturing capacity limits (volume cannot exceed supply), and pipeline products probability-weighted by phase.',
      ],
      trap:
        'Treating a pharma company like a consumer brand with one growth rate. The interviewer wants to hear patents, net pricing after rebates, supply constraints and risk-adjusted pipeline. Forgetting that list price and net price differ is another common miss.',
    },
    {
      id: 'h4',
      kind: 'hard',
      lessonId: 'three-statement-build',
      prompt: 'Your model shows a year where cash before financing falls to $(5)m against a $20m minimum cash balance, with a $0 revolver opening balance. The next year the company generates $40m of cash after mandatory debt payments. Walk me through both years.',
      direct:
        'Year 1: cash would be −5, so the revolver draws 20 − (−5) = 25 to restore the minimum. Ending cash 20, revolver 25. Year 2: start at 20 of cash, add 40 = 60, which is 40 above the minimum. Repay the full 25 of revolver first, leaving 15 of excess, so ending cash is 35 (or 15 goes to an optional term-loan sweep if the model has one). Revolver ends at 0.',
      steps: [
        'Year 1 · draw = max(0, minimum cash − cash before revolver) = max(0, 20 − (−5)) = 25.',
        'Year 1 · ending cash = −5 + 25 = 20. Revolver 0 + 25 = 25.',
        'Year 2 · cash available above minimum = 20 + 40 − 20 = 40.',
        'Year 2 · revolver repayment = min(revolver balance, cash available) = min(25, 40) = 25.',
        'Year 2 · ending cash = 20 + 40 − 25 = 35. Revolver = 0. Remaining 15 of excess stays as cash or sweeps other prepayable debt.',
        'Both years balance: the revolver moves cash and debt together, and the income statement only feels it through revolver interest.',
      ],
      trap:
        'Letting cash go negative in the model, or drawing only 5 (forgetting the minimum cash), or keeping the revolver outstanding in year 2 while cash piles up. Revolvers are the most expensive flexible debt to leave drawn, so excess cash repays them first.',
    },
    {
      id: 'h5',
      kind: 'hard',
      lessonId: 'three-statement-build',
      prompt: 'Your 3-statement model is off by $12 in the first projected year: liabilities plus equity are $12 higher than assets. How do you find the error?',
      direct:
        'Check whether 12 matches a line item (a missing link) or 6 matches one (a sign flip, since a reversed sign creates a gap of twice the item). Then trace that line from the CFS to the BS. In the Lesson 3 model, a +6 increase in accounts payable entered as −6 cuts CFO by 12, the revolver draws 12 more to keep cash at the minimum, and the extra 12 shows up as debt on the liabilities side.',
      steps: [
        'Locate the first period that fails. Errors in later years are often just the first error carried forward.',
        'Compute the gap and half the gap: 12 and 6.',
        'Search the CFS and BS for an item of 6 or 12 in that year. ΔAP = +6.',
        'Verify the sign: AP rose from 30 to 36, a liability increase, which is a cash inflow. It was entered as an outflow.',
        'Consequence: CFO 89 instead of 101, cash before revolver −1 instead of 11, revolver draw 41 instead of 29. Assets 440 vs. L + E 452.',
        'Fix the sign: revolver 29, L + E = 440 = assets. Then confirm every later year also checks to zero.',
      ],
      trap:
        'Typing a hardcoded 12 into cash or equity to force the balance. It hides the error and will break the next time anything changes. Second ding: scanning randomly instead of using the size of the gap.',
    },
    {
      id: 'h6',
      kind: 'hard',
      lessonId: 'excel-conventions',
      prompt: 'A company has $50 of revolver outstanding at the start of the year, $20 of cash flow available to repay it before interest, and an 8% rate on the average balance. Ignore taxes. What is interest and ending revolver? How different is it with beginning-balance interest, and what are the risks of turning on iterative calculation?',
      direct:
        'Ending revolver E = 50 − (20 − I) = 30 + I. Interest I = 8% × (50 + E) ÷ 2 = 0.04 × (80 + I), so I = 3.2 ÷ 0.96 ≈ 3.33 and E ≈ 33.33. With beginning-balance interest: I = 4.00 and E = 34.00, about 0.67 more interest. Iteration is fine for an intended loop, but once it is on, Excel stops flagging new accidental circular references, and an error like #DIV/0! can get trapped in the loop and spread, which is why models include a circuit breaker.',
      steps: [
        'Cash used to repay = 20 − I, so E = 50 − 20 + I = 30 + I.',
        'I = 0.08 × (50 + 30 + I) ÷ 2 = 0.04 × (80 + I) = 3.2 + 0.04I.',
        '0.96I = 3.2 → I = 3.333. E = 33.333.',
        'Beginning-balance version: I = 0.08 × 50 = 4.0, E = 30 + 4 = 34.0.',
        'Difference: 0.67 of interest, small here because the balance changes by about a third. The gap grows when debt swings more within the year.',
        'Risks: hidden accidental circularities, errors stuck in the loop, slower recalculation. Mitigate with a circuit-breaker toggle and a master error check.',
      ],
      trap:
        'Saying "circular references are always errors, I\'d never allow one." Average-balance interest is a deliberate, standard choice. The opposite ding is enabling iteration without a circuit breaker or without knowing it silences new circularity warnings.',
    },
    {
      id: 'h7',
      kind: 'hard',
      lessonId: 'data-sources',
      prompt: 'A company reports EBITDA of $200m. Management\'s "adjusted EBITDA" is $245m: it adds back $15m of restructuring (the company has booked a similar charge in each of the last five years) and $30m of stock-based comp. Your peers in the comps table are shown before SBC add-backs. What EBITDA do you use, and why does it matter?',
      direct:
        'Use $200m. A restructuring charge that recurs every year is an ongoing cost of doing business, so it should not be added back, and SBC should be treated the same way as for the peers, which here means not adding it back. At a 10x multiple the choice is worth $450m of value (245 vs. 200), so the cleaning is not a technicality.',
      steps: [
        'Start from reported EBITDA: $200m.',
        'Restructuring: one-time items are added back, but five years in a row makes it recurring. Keep it as a cost: no add-back.',
        'SBC: a real expense paid in shares. Whether you add it back is a convention, but it must match the peer set. Peers exclude the add-back, so you do too.',
        'Clean EBITDA = $200m.',
        'Value impact at 10x: 245 × 10 = 2,450 vs. 200 × 10 = 2,000, a $450m difference.',
        'Document the adjustments in the model with a source for each, so a reviewer can follow them.',
      ],
      trap:
        'Accepting the company\'s adjusted number because it is in the press release. Management definitions are not standardized and tend to flatter. The other miss is mixing SBC-adjusted and unadjusted figures within one comps table.',
    },
    {
      id: 'h8',
      kind: 'hard',
      lessonId: 'modeling-tests',
      prompt: 'You finish a timed 3-statement test with 10 minutes left and the balance sheet balances. What do you check before submitting?',
      direct:
        'A balancing model only proves the links work. I would also check that the outputs are believable: margins and growth in line with history and the prompt, working capital days stable, CapEx reasonable against D&A, cash never below the minimum and debt never negative, interest and taxes moving sensibly, and that I actually answered the question in the prompt. Then I would label key outputs clearly.',
      steps: [
        'Prompt: re-read it. Did you produce every output it asked for, using the assumptions it specified?',
        'Income statement: growth and margins in line with history and guidance; no year with a sudden jump you cannot explain.',
        'Balance sheet: working capital days and PP&E trend sensibly; PP&E never goes negative; retained earnings move by NI less dividends.',
        'Cash and debt: cash never below the minimum; revolver draws only when needed; no negative debt balances; interest consistent with balances × rates.',
        'Cash flow: CFO roughly tracks NI plus D&A adjusted for working capital; CapEx vs. D&A matches the growth story.',
        'Presentation: blue inputs, clear labels, a short note of key assumptions and any simplifications you made.',
      ],
      trap:
        'Treating "it balances" as "it is right." A model can balance with a 90% margin or negative debt. Graders also ding candidates who spend the final minutes on fonts and borders instead of checking the logic.',
    },
  ],

  cheatSheet: [
    // ---------------------------------------------------------------- CS1
    {
      title: 'Model mindset and architecture',
      items: [
        { kind: 'rule', text: 'Research first, model second. The model expresses a view; it does not create one.' },
        { kind: 'rule', text: 'Consensus inputs reproduce roughly the market price. Your valuation differs only where your drivers differ, so know which ones and why.' },
        { kind: 'rule', text: 'Biggest value levers: revenue growth and margins. Smaller: tax rate, D&A method, small working capital changes.' },
        { kind: 'rule', text: 'Structure: inputs (assumptions) → calculations (schedules, statements) → outputs (valuation, credit stats, returns). Keep them visibly separate.' },
        { kind: 'rule', text: 'Build order: historicals → assumptions → revenue → IS to NI → working capital, PP&E, other BS items → CFS → debt and cash → BS check → valuation outputs.' },
        { kind: 'rule', text: 'Projection length: usually 5 years for a banking 3-statement model, sometimes up to 10 for high-growth companies. Annual unless the question needs quarterly detail.' },
        { kind: 'rule', text: 'Modular: separate schedules (revenue, working capital, PP&E, debt) that plug into the statements like blocks. Calculations happen in schedules, not on the BS itself.' },
        { kind: 'qa', q: 'Why model cash last?', a: 'Cash is the result of everything else. The CFS computes the change; the BS takes the ending figure. Forecasting cash directly breaks the link that makes the model balance.' },
        { kind: 'qa', q: 'Why bull, base and bear cases?', a: 'To show the range of outcomes and the downside. Run them from one toggle cell, not separate copies.' },
        { kind: 'qa', q: 'How detailed should a model be?', a: 'As detailed as the question requires and the data supports. Stop when extra detail no longer changes the answer.' },
      ],
    },

    // ---------------------------------------------------------------- CS2
    {
      title: 'Revenue builds',
      items: [
        { kind: 'formula', label: 'Core identity', formula: 'Revenue = Volume × Price' },
        { kind: 'formula', label: 'Top-down', formula: 'Revenue = Market size × Market share', note: 'TAM → SAM → SOM narrows the market to what the company can realistically win.' },
        { kind: 'formula', label: 'Subscriber roll-forward', formula: 'Ending subs = Beginning − Churned + Gross adds', note: 'Revenue = Average subs × monthly ARPU × 12.' },
        { kind: 'formula', label: 'Steady-state subscriber ceiling', formula: 'Max subs = Gross adds per year ÷ Annual churn rate', note: '400k adds ÷ 20% churn = 2,000k.' },
        { kind: 'formula', label: 'ARR roll-forward (SaaS)', formula: 'Ending ARR = Beginning ARR + New logo ARR + Expansion − Churned ARR − Downsell' },
        { kind: 'formula', label: 'Net revenue retention', formula: 'NRR = (Beginning ARR + Expansion − Churn − Downsell) ÷ Beginning ARR', note: 'Above 100% means existing customers grow on their own.' },
        { kind: 'formula', label: 'Retail', formula: 'Revenue = Existing stores × Sales per store × (1 + Same-store growth) + New stores × New-store sales × Fraction of year open' },
        { kind: 'formula', label: 'Payments / marketplaces', formula: 'Revenue = Volume (TPV or GMV) × Take rate' },
        { kind: 'formula', label: 'Pharma (per drug)', formula: 'Revenue = Patients × % treated × Share of class × Net price per patient-year × Adherence', note: 'Then step down at patent expiry; probability-weight pipeline drugs.' },
        { kind: 'formula', label: 'Implied CAGR', formula: 'CAGR = (End ÷ Start)^(1 ÷ years) − 1' },
        { kind: 'table', caption: 'Common drivers by business type', headers: ['Business', 'Volume driver', 'Price driver'], rows: [
          ['Subscription / streaming', 'Subscribers (adds, churn)', 'ARPU'],
          ['Enterprise SaaS', 'Customers, seats', 'ARR per customer, expansion'],
          ['Retail / restaurants', 'Stores (openings, closures)', 'Sales per store, same-store growth'],
          ['Payments / marketplaces', 'Payment volume or GMV', 'Take rate'],
          ['Airlines', 'Available seat miles × load factor', 'Yield (revenue per passenger mile)'],
          ['Hotels', 'Available rooms × occupancy', 'Average daily rate (RevPAR = ADR × occupancy)'],
          ['Manufacturing', 'Units shipped', 'Average selling price'],
          ['Pharma', 'Patients on therapy', 'Net price after rebates'],
        ] },
        { kind: 'rule', text: 'Use the segments and KPIs the company reports every quarter. Build revenue along the dimension your thesis is about (geography, product, channel).' },
        { kind: 'rule', text: 'Watch for bottlenecks: supply capacity, store-opening pace, sales hiring, patent expiries. Revenue cannot outrun the constraint.' },
        { kind: 'rule', text: 'Triangulate: a bottom-up build should imply a sensible market share; a top-down build should imply sensible unit economics.' },
        { kind: 'qa', q: 'Should you average subscribers for revenue?', a: 'Yes, when they change a lot within the year. Average of opening and closing is the standard simplification.' },
      ],
    },

    // ---------------------------------------------------------------- CS3
    {
      title: 'Projecting the statements',
      items: [
        { kind: 'table', caption: 'How each line is usually driven', headers: ['Line', 'Typical driver'], rows: [
          ['COGS, SG&A, R&D', '% of revenue (sometimes fixed + variable split)'],
          ['D&A', '% of revenue, % of opening PP&E, or a CapEx waterfall schedule'],
          ['Interest expense', 'Rate × beginning (or average) debt, by tranche'],
          ['Interest income', 'Rate × beginning (or average) cash'],
          ['Taxes', 'Effective tax rate × pre-tax income'],
          ['Accounts receivable', 'DSO: Revenue ÷ 365 × DSO'],
          ['Inventory', 'DIO: COGS ÷ 365 × DIO'],
          ['Accounts payable', 'DPO: COGS ÷ 365 × DPO'],
          ['Accrued expenses, prepaids', '% of revenue or of opex'],
          ['Deferred revenue', '% of revenue or of next-year revenue (billings)'],
          ['PP&E', 'Beginning + CapEx − D&A'],
          ['CapEx', '% of revenue, or maintenance (≈ D&A) + growth'],
          ['Debt', 'Beginning + issued − mandatory repayment − optional repayment'],
          ['Retained earnings', 'Beginning + NI − dividends'],
          ['Cash', 'Beginning + net change in cash from the CFS'],
        ] },
        { kind: 'formula', label: 'Cash before revolver', formula: 'Beginning cash + CFO + CFI + CFF (before revolver)' },
        { kind: 'formula', label: 'Revolver draw', formula: 'Draw = MAX(0, Minimum cash − Cash before revolver)' },
        { kind: 'formula', label: 'Revolver repayment', formula: 'Repay = MIN(Revolver balance, MAX(0, Cash before revolver − Minimum cash))' },
        { kind: 'formula', label: 'Change in NWC', formula: 'ΔNWC = NWC this year − NWC last year;  cash impact = −ΔNWC' },
        { kind: 'rule', text: 'Cash sweep order: revolver first, then prepayable term loans (usually senior first). Bonds generally cannot be prepaid freely.' },
        { kind: 'rule', text: 'Historical days averaged over 2 to 3 years are a good default. Change them only with a reason (new supplier terms, inventory program).' },
        { kind: 'rule', text: 'Advanced additions: a CapEx and depreciation waterfall, LIFO vs. FIFO awareness for inventory, a pro forma cap table, and a sources and uses table for any transaction.' },
        { kind: 'qa', q: 'Why does a growing company draw on its revolver even when profitable?', a: 'Working capital and CapEx grow with revenue and can absorb more cash than the business earns. Profit is not cash.' },
        { kind: 'qa', q: 'What does the minimum cash balance represent?', a: 'Cash the company needs for daily operations. It cannot be used to repay debt, so excess cash is measured above it.' },
        { kind: 'qa', q: 'Where does a revolver draw appear?', a: 'CFF as debt issued, and as a liability on the BS. No IS effect except interest (and the undrawn commitment fee).' },
      ],
    },

    // ---------------------------------------------------------------- CS4
    {
      title: 'Excel conventions and shortcuts',
      items: [
        { kind: 'table', caption: 'Font colors', headers: ['Color', 'Meaning'], rows: [
          ['Blue', 'Hardcoded input or historical figure'],
          ['Black', 'Formula on the same sheet'],
          ['Green', 'Link to another worksheet'],
          ['Red (common)', 'Link to another file'],
          ['Separate color (bank-specific)', 'Data pulled by a provider plug-in (Capital IQ, FactSet)'],
        ] },
        { kind: 'table', caption: 'Shortcuts that matter (Windows Excel; Mac users usually swap Ctrl for Cmd, and Alt ribbon sequences do not exist on Mac)', headers: ['Task', 'Windows'], rows: [
          ['Fill right / fill down', 'Ctrl+R / Ctrl+D'],
          ['Toggle absolute and relative reference', 'F4 (while editing)'],
          ['Edit active cell', 'F2'],
          ['Jump to edge of data / select to edge', 'Ctrl+Arrow / Ctrl+Shift+Arrow'],
          ['Trace precedents / dependents (select cells)', 'Ctrl+[ / Ctrl+]'],
          ['Trace precedents / dependents (arrows)', 'Alt+M+P / Alt+M+D'],
          ['Show formulas instead of values', 'Ctrl+`'],
          ['Paste special (values, formats, formulas)', 'Ctrl+Alt+V, then V / T / F'],
          ['Format cells dialog', 'Ctrl+1'],
          ['Go To / Go To Special (find constants)', 'F5 / F5 then Alt+S'],
          ['AutoSum', 'Alt+='],
          ['Recalculate', 'F9'],
          ['Switch worksheet', 'Ctrl+PgUp / Ctrl+PgDn'],
          ['Group rows or columns', 'Alt+Shift+Right Arrow'],
          ['Data table (for sensitivities)', 'Alt+A+W+T'],
        ] },
        { kind: 'rule', text: 'No hardcodes in formulas. `=B10*1.05` hides an assumption; `=B10*(1+B$4)` with `5%` in a blue cell does not.' },
        { kind: 'rule', text: 'One row, one formula: the same formula copied across every projected year. Flag any exception.' },
        { kind: 'rule', text: 'Historicals on the left in blue, projections on the right in black. State a sign convention (income positive, costs negative is common) and stick to it.' },
        { kind: 'rule', text: 'Prefer simple functions (MIN, MAX, SUMIFS, INDEX/MATCH or XLOOKUP, CHOOSE) over long nested IFs. Group rows instead of hiding them.' },
        { kind: 'formula', label: 'Scenario switch', formula: '=CHOOSE(Case, Bull, Base, Bear)', note: 'Or INDEX over a row of cases. One case cell drives the whole model.' },
        { kind: 'qa', q: 'How do you handle interest circularity?', a: 'Enable iterative calculation with a circuit-breaker toggle that falls back to beginning balances, or use beginning balances from the start. Remove any accidental circularity.' },
        { kind: 'qa', q: 'What is the risk of iterative calculation?', a: 'Excel stops warning about new circular references, and errors can get stuck circulating. The circuit breaker lets you reset.' },
        { kind: 'qa', q: 'Should you use AI or Excel add-ins to build models?', a: 'They can speed up work, but learn to build by hand first. In an interview test you must explain every link yourself.' },
      ],
    },

    // ---------------------------------------------------------------- CS5
    {
      title: 'Model checklist (before anything leaves your desk)',
      items: [
        { kind: 'rule', text: 'Balance check equals zero in every period (assets − liabilities − equity).' },
        { kind: 'rule', text: 'Cash never below the minimum; revolver never negative; no debt tranche below zero; PP&E never negative.' },
        { kind: 'rule', text: 'Sources equal uses for any transaction. Quarterly figures sum to annual figures.' },
        { kind: 'rule', text: 'Retained earnings move by exactly NI minus dividends. PP&E moves by CapEx minus D&A.' },
        { kind: 'rule', text: 'Historicals tie to the filings (revenue, NI, total assets, cash).' },
        { kind: 'rule', text: 'Growth, margins, days and CapEx/D&A trends are believable vs. history and guidance. Investigate any sudden jump.' },
        { kind: 'rule', text: 'Interest ≈ balance × rate for every tranche; effective tax rate sensible; no negative tax in profitable years unless intended.' },
        { kind: 'rule', text: 'All inputs in blue, all formulas consistent across rows, no hardcodes hiding in formulas (Go To Special > Constants helps find them).' },
        { kind: 'rule', text: 'Every check rolls into one master check cell at the top of the model.' },
        { kind: 'rule', text: 'Data pulls dated; units (thousands vs. millions) and fiscal year-ends consistent across sheets.' },
        { kind: 'rule', text: 'Debug a non-balancing BS by gap size: equal to a line = missing link; twice a line = sign flip. Start in the first projected year.' },
        { kind: 'rule', text: 'Never plug a hardcoded number to force the balance.' },
      ],
    },

    // ---------------------------------------------------------------- CS6
    {
      title: 'Data sources and cleaning',
      items: [
        { kind: 'table', caption: 'SEC filings', headers: ['Filing', 'What it gives you'], rows: [
          ['10-K', 'Annual audited statements, footnotes (debt, leases, segments, SBC), MD&A, risk factors'],
          ['10-Q', 'Quarterly unaudited statements and MD&A; year-to-date figures for LTM'],
          ['8-K', 'Material events (deals, executive changes, financings), earnings releases (Item 2.02); generally due within 4 business days'],
          ['DEF 14A (proxy)', 'Executive pay, board, shareholder votes'],
          ['Merger proxy / S-4', 'Deal background, fairness opinion summaries, often management projections'],
          ['S-1', 'IPO registration: full history, business description, risk factors'],
        ] },
        { kind: 'rule', text: 'Filing deadlines under current SEC rules (as of December 2026): 10-K within 60 / 75 / 90 days of year-end for large accelerated / accelerated / other filers; 10-Q within 40 / 40 / 45 days of quarter-end.' },
        { kind: 'rule', text: 'As of December 2026, the SEC\'s May 2026 proposal for optional semiannual reporting (Form 10-S) was still a proposal. Check sec.gov for its status before assuming quarterly 10-Qs exist for every company.' },
        { kind: 'rule', text: 'Other inputs: earnings call transcripts, investor presentations, equity research, consensus estimates. Platforms: Capital IQ, FactSet, Bloomberg (Excel plug-ins), AlphaSense for searching transcripts and research.' },
        { kind: 'formula', label: 'LTM', formula: 'LTM = Last fiscal year + Current YTD − Prior-year YTD' },
        { kind: 'formula', label: 'Calendarization (June year-end, to calendar year)', formula: 'CY = 6/12 × FY ending June of that year + 6/12 × FY ending June of next year' },
        { kind: 'rule', text: 'Normalize EBITDA in both directions: add back one-time charges (restructuring, impairments, litigation), subtract one-time gains (asset sales). Recurring "one-time" charges are not one-time.' },
        { kind: 'rule', text: 'Treat SBC the same way for every company in a comps table. Company "adjusted" metrics are not standardized.' },
        { kind: 'qa', q: 'Data provider and filing disagree. Which wins?', a: 'The filing. Providers standardize line items, which can reclassify items. Tie out the key numbers yourself.' },
        { kind: 'qa', q: 'Where do you find a company\'s debt terms?', a: 'The debt footnote in the 10-K or 10-Q (balances, rates, maturities), plus credit agreements and indentures filed as exhibits, often attached to an 8-K.' },
        { kind: 'qa', q: 'Where do you find diluted share count inputs?', a: 'The cover page of the latest 10-K or 10-Q for basic shares outstanding; the equity and SBC footnotes for options, RSUs and convertibles.' },
      ],
    },

    // ---------------------------------------------------------------- CS7
    {
      title: 'Modeling tests and interview reports',
      items: [
        { kind: 'table', caption: 'Test formats', headers: ['Format', 'Typical length', 'What it tests'], rows: [
          ['Verbal modeling questions', 'A few minutes each', 'How you would build revenue, project working capital, fix a BS that does not balance'],
          ['Paper LBO', 'About 10 to 30 minutes', 'Mental math, LBO mechanics, returns'],
          ['Timed Excel build (blank sheet or template)', 'About 30 minutes to 3-4 hours', 'Linking, balancing, speed, simplification'],
          ['Take-home case', 'Days', 'Model plus a recommendation and short write-up or deck'],
        ] },
        { kind: 'rule', text: 'Simplify under time pressure: about 5 to 10 lines per side of the BS, costs as % of revenue, beginning-balance interest, formatting last.' },
        { kind: 'rule', text: 'Reserve the last 10 to 15 minutes for the balance check, sanity checks and answering the question asked.' },
        { kind: 'rule', text: 'Practice with real 10-Ks against a timer. Finish slowly at first, then shrink toward the time limit.' },
        { kind: 'rule', text: 'From the forums: a common view in 2025 PrepLounge finance-forum threads is that summer analyst interviews focus on verbal technicals (statement links, valuation logic, how assumptions change outcomes), with timed modeling tests possible but less common at the SA level. Ask your recruiter what to expect.' },
        { kind: 'rule', text: 'From the forums: experienced posters describe junior bankers working on pieces of larger models (updating comps, running sensitivities, cleaning data, checking numbers) rather than building full models alone, with more ownership over time and more modeling in M&A and sponsor-focused groups.' },
        { kind: 'rule', text: 'From the forums: interviewers value clear logic, stated assumptions and honest "here is how I would find that" answers over memorized templates.' },
        { kind: 'qa', q: 'Will a Goldman Sachs SA Superday include an Excel test?', a: 'Do not assume either way. Publicly reported SA interviews are mostly verbal, but formats vary by group and year. Ask the recruiter, and prepare the verbal modeling answers in this module regardless.' },
      ],
    },
  ],

  sources: [
    { name: 'Valuation & Financial Modeling lecture slides (student course material): why and when to model, translating assumptions, revenue builds, 3-statement builds, DCF tools' },
    { name: 'Breaking Into Wall Street, Financial Modeling Fundamentals: Accounting and the 3 Financial Statements guide (study material)' },
    { name: 'Wall Street Prep, Crash Course in Accounting & Financial Statement Analysis, 3rd ed. (study material)' },
    { name: 'Wall Street Prep: Financial Modeling Best Practices and Conventions', url: 'https://www.wallstreetprep.com/knowledge/financial-modeling-best-practices-and-conventions/' },
    { name: 'Wall Street Prep: Excel Shortcuts', url: 'https://www.wallstreetprep.com/knowledge/excel-shortcuts/' },
    { name: 'Mergers & Inquisitions: 3-Statement Model', url: 'https://mergersandinquisitions.com/3-statement-model/' },
    { name: 'Mergers & Inquisitions: Investment Banking Case Studies', url: 'https://mergersandinquisitions.com/investment-banking-case-studies/' },
    { name: 'Macabacus: Debt Characteristics (average-balance interest and circuit breaker)', url: 'https://macabacus.com/operating-model/debt-characteristics' },
    { name: 'Corporate Finance Institute: Forecasting Finance (Equity, Debt, Interest)', url: 'https://corporatefinanceinstitute.com/resources/financial-modeling/forecasting-finance-equity-debt-and-interest' },
    { name: 'SEC: Revisions to Accelerated Filer Definition and Accelerated Deadlines for Filing Periodic Reports (2005)', url: 'https://www.sec.gov/rules-regulations/2005/12/revisions-accelerated-filer-definition-accelerated-deadlines-filing-periodic-reports' },
    { name: 'SEC fact sheet: Proposed optional semiannual reporting (Release 33-11414, May 2026)', url: 'https://www.sec.gov/files/33-11414-fact-sheet.pdf' },
    { name: 'Deloitte Heads Up (2026): SEC proposes optional semiannual reporting', url: 'https://dart.deloitte.com/USDART/home/publications/deloitte/heads-up/2026/sec-proposes-semi-annual-reporting' },
    { name: 'PrepLounge finance forum (2025): Financial modeling prep for interviews', url: 'https://www.preplounge.com/finance-forum/financial-modeling-prep-for-interviews-23365' },
    { name: 'PrepLounge finance forum (2025): How much financial modeling do you do in your first IB job', url: 'https://www.preplounge.com/en/finance-forum/how-much-financial-modeling-do-you-actually-do-in-your-first-investment-banking-job-would-love-to-hear-from-experience-22380' },
  ],
}
