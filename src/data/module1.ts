import type { Module } from '../types'

export const module1: Module = {
  id: 'accounting',
  number: 1,
  title: 'Accounting & 3-Statement Mastery',
  shortTitle: 'Accounting',
  tagline: 'The language every other module is written in. If you can walk a transaction through three statements, everything else is arithmetic.',
  overview: [
    'Every valuation, merger model, and LBO is built on top of three financial statements. Interviewers know this, so the first 10 minutes of most technical rounds are accounting: "walk me through the statements", "what happens when D&A goes up by $10".',
    'The good news: there are only a handful of moving parts. Once you see that each statement answers one question (did we make money, what do we own and owe, where did the cash go), every "walk me through" question becomes the same five-step routine.',
    'Work through the lessons in order. Lessons 4 and 5 lean on the **3-Statement Transaction Simulator**: use it until you can predict every green and red cell before you click.',
  ],
  lessons: [
    // ------------------------------------------------------------------ L1
    {
      id: 'three-statements',
      title: 'What the three statements actually are',
      minutes: 12,
      hook: 'Three documents, three questions: did we make money, what do we own and owe, and where did the cash actually go.',
      intuition: [
        'Picture a friend who opens a coffee shop. At the end of the year you ask three different questions. "Did you make money?" "What does the business own, and who has a claim on it?" "How much cash is actually in the bank, and why did it change?"',
        'Those three questions sound identical, and they are not. Your friend can make money on paper and still run out of cash, because customers haven\'t paid yet or because she bought a $50 espresso machine that will last five years.',
        'Each financial statement answers exactly one of those questions. The **income statement** answers "did we make money this year". The **balance sheet** answers "what do we own and owe, right now". The **cash flow statement** answers "where did the cash go".',
        'The income statement and cash flow statement cover a **period of time** (a quarter, a year), like a video. The balance sheet is a **snapshot** at one moment, like a photo taken on December 31. That distinction alone answers a surprising number of interview questions.',
        'The balance sheet always balances because of a simple truth: everything a business owns was paid for by someone. Either lenders funded it (liabilities) or owners funded it (equity). So `Assets = Liabilities + Equity`, always.',
      ],
      analogy: {
        title: 'Real-world anchor: why accountants don\'t just count cash',
        body: [
          'When Costco sells a membership, the customer pays the whole annual fee up front, but Costco hasn\'t delivered a year of service yet. Cash-in-the-door would overstate how much Costco earned that day.',
          'So accountants spread the membership fee over the year on the income statement, while the cash flow statement records the full payment the day it arrives. Two statements, two honest answers to two different questions.',
        ],
      },
      terms: [
        { term: 'Income Statement (IS)', definition: 'Revenue minus expenses over a period, ending at **Net Income**. Records revenue when it is *earned* and expenses when they are *incurred*, regardless of when cash moves.' },
        { term: 'Balance Sheet (BS)', definition: 'A snapshot of **Assets** (what the company owns or is owed), **Liabilities** (what it owes others) and **Shareholders\' Equity** (the owners\' claim). `Assets = Liabilities + Equity`.' },
        { term: 'Cash Flow Statement (CFS)', definition: 'Starts with Net Income and adjusts it back to actual cash, split into **Cash from Operations (CFO)**, **Investing (CFI)** and **Financing (CFF)**. Ends with the net change in cash.' },
        { term: 'Retained Earnings', definition: 'The cumulative net income a company has kept (not paid out as dividends) since it was founded. Lives in equity on the BS.' },
        { term: 'Depreciation & Amortization (D&A)', definition: 'Spreading the cost of a long-lived asset (a machine, a building, a patent) over its useful life. An expense on the IS that involves no cash leaving that year.' },
      ],
      worked: [
        {
          title: 'The coffee shop, year one',
          setup: 'Owner invests `$100` cash. Day one she buys a `$50` espresso machine that lasts 5 years. During the year: coffee sales `$100`, beans `$40`, rent `$20`, all paid in cash. Tax rate `20%`.',
          steps: [
            { label: 'Income statement: start with revenue', math: 'Revenue = 100' },
            { label: 'Subtract cash operating costs (beans + rent)', math: '100 − 40 − 20 = 40' },
            { label: 'Subtract depreciation: $50 machine over 5 years', math: '50 ÷ 5 = 10  →  40 − 10 = 30 pre-tax', note: 'The machine wore out by 1/5 this year. That is a real cost, even though no cash left this year.' },
            { label: 'Taxes at 20%, then net income', math: '30 × 20% = 6  →  NI = 24' },
            { label: 'Cash flow from operations: start at NI, add back non-cash D&A', math: 'CFO = 24 + 10 = +{34}' },
            { label: 'Cash flow from investing: the machine purchase', math: 'CFI = -{(50)}' },
            { label: 'Cash flow from financing: owner\'s investment', math: 'CFF = +{100}' },
            { label: 'Net change in cash', math: '34 − 50 + 100 = 84' },
            { label: 'Balance sheet assets: cash + machine at its depreciated value', math: '84 + (50 − 10) = 124' },
            { label: 'Balance sheet liabilities + equity: owner\'s capital + retained earnings', math: '0 + 100 + 24 = 124  ✓' },
          ],
          takeaway: 'Net income was `$24`, but cash went up `$84`. Different questions, different answers, and the balance sheet ties them together at `$124 = $124`.',
        },
      ],
      sandbox: 'three-statement',
      sandboxPrompt: 'Ignore the transaction buttons for now. Just read the "Before" column of each statement and find where net income appears on all three.',
      keyPoints: [
        'IS = did we make money (period). BS = what we own and owe (snapshot). CFS = where cash went (period).',
        '`Assets = Liabilities + Equity` because everything owned was funded by lenders or owners.',
        'Net income and cash flow differ because of timing (accruals) and non-cash expenses (D&A).',
        'The CFS starts at net income and adjusts back to cash in three buckets: operating, investing, financing.',
      ],
    },

    // ------------------------------------------------------------------ L2
    {
      id: 'linkages',
      title: 'How the statements link together',
      minutes: 14,
      hook: 'Five links connect the statements. Know them cold and you can build a model or walk any transaction.',
      intuition: [
        'Think of the three statements as gears. Turn one and the others have to move, because they describe the same company. The links are where the teeth touch.',
        'The first and most important link: **net income** from the bottom of the income statement becomes the first line of the cash flow statement, and it also flows into **retained earnings** on the balance sheet. Profit belongs to the owners, so it increases their claim.',
        'Then the cash flow statement asks "which of these income statement numbers weren\'t really cash?" It adds back non-cash expenses like D&A, and it adjusts for every balance sheet item that changed (customers owing more, inventory piling up).',
        'Finally, the **net change in cash** at the bottom of the cash flow statement updates the cash line on the balance sheet. If every link is wired correctly, the balance sheet balances. If it doesn\'t, one of the links is broken.',
      ],
      analogy: {
        title: 'Mental model: the CFS is a translator',
        body: [
          'The income statement speaks "accrual". The balance sheet speaks "snapshot". The cash flow statement is the translator that converts the income statement\'s profit into cash, using the balance sheet\'s changes as its dictionary.',
          'That is why you build the CFS last in a model: it needs both of the other statements as inputs.',
        ],
      },
      terms: [
        { term: 'Non-cash add-backs', definition: 'Expenses that reduced net income without using cash: D&A, stock-based compensation, impairments and write-downs, PIK interest, deferred taxes. Added back in CFO.' },
        { term: 'Working capital changes', definition: 'Changes in operating assets and liabilities (AR, inventory, AP, accrued expenses, deferred revenue). Asset up = cash down; liability up = cash up.' },
        { term: 'The five links', definition: '1) NI → top of CFS. 2) NI → retained earnings. 3) D&A and other non-cash items → CFS add-backs and lower the related BS asset. 4) BS changes → CFS lines. 5) Ending cash → BS cash.' },
      ],
      worked: [
        {
          title: 'The coffee shop, year two',
          setup: 'Revenue `$150`, beans `$60`, rent `$20`, depreciation `$10`, tax `20%`. At year-end, customers on a corporate tab owe `$15` (unpaid). She also has `$5` of beans in the back, bought with cash and not yet used. Starting cash `$84`.',
          steps: [
            { label: 'IS: pre-tax income', math: '150 − 60 − 20 − 10 = 60' },
            { label: 'IS: taxes and net income', math: '60 × 20% = 12  →  NI = 48' },
            { label: 'Link 1: NI is the first line of CFO', math: 'CFO starts at 48' },
            { label: 'Link 3: add back non-cash depreciation', math: '48 + 10 = 58' },
            { label: 'Link 4: AR went up $15 (sales booked, cash not received)', math: '58 − 15 = 43', note: 'An asset went up, so cash went down relative to net income.' },
            { label: 'Link 4: inventory went up $5 (cash spent, not yet expensed)', math: '43 − 5 = 38 = CFO' },
            { label: 'Link 5: update cash on the BS', math: '84 + 38 = 122' },
            { label: 'BS assets: cash + AR + inventory + machine (40 − 10)', math: '122 + 15 + 5 + 30 = 172' },
            { label: 'Link 2: retained earnings grow by NI', math: 'RE = 24 + 48 = 72' },
            { label: 'BS liabilities + equity: capital + RE', math: '100 + 72 = 172  ✓' },
          ],
          takeaway: 'NI of `$48` became CFO of `$38` because `$20` of value got stuck in receivables and inventory. Every gap between profit and cash has a balance sheet line that explains it.',
        },
      ],
      sandbox: 'three-statement',
      sandboxPrompt: 'Click "Sell on credit". Trace net income from the IS to the top of the CFS and into retained earnings, then watch AR on the BS show up as a negative line on the CFS.',
      keyPoints: [
        'Net income links to two places: the top of the CFS and retained earnings.',
        'Non-cash expenses get added back on the CFS and reduce an asset (or raise a liability) on the BS.',
        'Every balance sheet change other than cash and retained earnings shows up somewhere on the CFS.',
        'The bottom of the CFS (net change in cash) closes the loop into BS cash. If it doesn\'t balance, a link is broken.',
      ],
    },

    // ------------------------------------------------------------------ L3
    {
      id: 'accrual-working-capital',
      title: 'Accrual accounting and working capital',
      minutes: 14,
      hook: 'Why "asset goes up, cash goes down" is the most counterintuitive and most tested rule in accounting.',
      intuition: [
        'Under **cash accounting**, you record revenue when the money hits the bank. That is how you think about your own checking account, and it is easy to manipulate: a company could look great just by delaying payments to suppliers for a week.',
        'Public companies use **accrual accounting** instead. Revenue is recorded when it is *earned* (the product is delivered), and expenses are recorded when they *match* that revenue, regardless of when cash moves. The result is a fairer picture of profitability.',
        'The cost is that accrual profit and cash drift apart. **Working capital** is the scorekeeper of that drift. It tracks money owed to you, money you owe, inventory sitting on shelves, and cash customers paid in advance.',
        'Here is the rule that trips people up: when an operating **asset increases, cash decreases**. If accounts receivable rose by $15, you booked $15 of sales that you have not collected. Your net income includes it, your bank account does not, so the CFS subtracts it.',
        'The mirror image: when an operating **liability increases, cash increases**. If you owe a supplier $10 more than last year, you received goods (or an expense hit the IS) without paying yet. You are holding their cash.',
      ],
      analogy: {
        title: 'Real-world anchor: Amazon vs. a heavy-equipment maker',
        body: [
          'Amazon has long been known for collecting cash from customers quickly while paying suppliers on longer terms. Growth in that kind of business tends to *release* cash, because payables grow faster than receivables and inventory.',
          'A manufacturer that builds expensive machines over months, carries big inventories, and gives customers time to pay has the opposite problem. Growth *consumes* cash, so the faster it grows, the more cash it needs. Same accounting rule, opposite cash outcome.',
        ],
      },
      terms: [
        { term: 'Accounts Receivable (AR)', definition: 'Money customers owe you for products already delivered. An asset. Increase = cash outflow on the CFS.' },
        { term: 'Inventory', definition: 'Goods bought or made but not yet sold. An asset. Buying more = cash outflow. Expensed through COGS only when sold.' },
        { term: 'Accounts Payable (AP) / Accrued Expenses', definition: 'Money you owe suppliers or employees for things already received. Liabilities. Increase = cash inflow.' },
        { term: 'Deferred Revenue', definition: 'Cash collected from customers for products not yet delivered. A liability, because you owe them the product. Increase = cash inflow.' },
        { term: 'Net Working Capital (NWC)', definition: 'Operating current assets minus operating current liabilities (typically excluding cash and debt). An **increase** in NWC **reduces** cash flow.' },
      ],
      worked: [
        {
          title: 'Sell $100 on credit',
          setup: 'The coffee shop caters an office event for `$100`, invoiced on 30-day terms. Ignore costs to isolate the effect. Tax rate `20%`.',
          steps: [
            { label: 'IS: revenue is earned, so record it', math: 'Revenue +{+100}  →  pre-tax +100' },
            { label: 'IS: taxes and net income', math: 'Tax +20  →  NI +{+80}' },
            { label: 'CFS: start at NI', math: '+80' },
            { label: 'CFS: AR went up by 100 (asset up = cash down)', math: '80 − 100 = -{(20)}', note: 'You owe tax on income you haven\'t collected yet. That is the $20 hole.' },
            { label: 'BS assets: AR up 100, cash down 20', math: '+100 − 20 = +80' },
            { label: 'BS equity: retained earnings up by NI', math: '+80  ✓' },
          ],
          takeaway: 'Profit up `$80`, cash down `$20`. Growth funded with receivables costs cash before it makes cash.',
        },
        {
          title: 'Accrue $30 of rent you haven\'t paid yet',
          setup: 'The landlord bills `$30` of rent for December, payable in January. Tax rate `20%`.',
          steps: [
            { label: 'IS: the expense was incurred in December, so record it', math: 'Rent -{−30}  →  NI −24' },
            { label: 'CFS: start at NI', math: '−24' },
            { label: 'CFS: accrued liabilities went up by 30 (liability up = cash up)', math: '−24 + 30 = +{+6}' },
            { label: 'BS: cash up 6', math: 'Assets +6' },
            { label: 'BS: accrued liabilities +30, retained earnings −24', math: 'L + E = +6  ✓' },
          ],
          takeaway: 'An expense you haven\'t paid lowers profit but temporarily *raises* cash (via the tax deduction). Unpaid bills work like a short, free loan from whoever you owe.',
        },
      ],
      sandbox: 'three-statement',
      sandboxPrompt: 'Compare "Sell on credit" with "Customer prepays". One raises profit and lowers cash. The other raises cash and leaves profit untouched. Say out loud why before you click.',
      keyPoints: [
        'Accrual: revenue when earned, expenses when incurred. Cash timing is irrelevant to the IS.',
        'Operating asset up → cash down. Operating liability up → cash up. Say it until it is reflex.',
        'NWC increase = cash outflow. Fast-growing businesses with high AR and inventory consume cash.',
        'Deferred revenue is a liability because you owe the customer a product. Collecting it is a cash inflow with no revenue.',
      ],
    },

    // ------------------------------------------------------------------ L4
    {
      id: 'flow-throughs-1',
      title: 'Classic flow-throughs: D&A, inventory, write-downs',
      minutes: 15,
      hook: 'The four transactions that open almost every technical interview, walked with the same five-step routine.',
      intuition: [
        '"Walk me through what happens when D&A goes up by $10" is the "hello" of IB interviews. The interviewer is not testing whether you memorized an answer. They are testing whether you have a **routine** that works on any transaction.',
        'The routine: **(1)** start with the income statement and find the effect on pre-tax income, **(2)** apply taxes to get net income, **(3)** go to the CFS: start at net income, add back anything non-cash, adjust for balance sheet changes, **(4)** find the net change in cash, **(5)** walk the balance sheet and confirm it balances.',
        'Always say the tax rate out loud first, and always end by saying "and both sides change by X, so the balance sheet balances." That last line signals you know why you\'re right.',
        'Non-cash expenses like D&A and write-downs share a pattern. They cut net income by the after-tax amount, but cash actually goes **up**, because the expense is tax-deductible while no cash left the building. That cash increase is called the **tax shield**.',
      ],
      analogy: {
        title: 'Why D&A increases cash: the gym membership you already paid for',
        body: [
          'You prepaid a gym membership last year. This year, your accountant says "you used up $10 of that membership, record an expense". You didn\'t write a check today. But if that $10 lowers your taxable income, you pay $2 less in tax (at 20%).',
          'So the "expense" made you $2 richer in cash. That is exactly what D&A does for companies.',
        ],
      },
      terms: [
        { term: 'Tax shield', definition: 'Cash saved because a non-cash expense lowered taxable income. `Tax shield = Expense × Tax rate`.' },
        { term: 'Inventory write-down', definition: 'Reducing the value of inventory that is damaged, obsolete, or worth less than its cost. A non-cash expense on the IS.' },
        { term: 'COGS (Cost of Goods Sold)', definition: 'The cost of the inventory actually sold this period. Buying inventory is not an expense; selling it is.' },
        { term: 'PP&E', definition: 'Property, Plant & Equipment. Bought with CapEx (investing outflow), reduced each year by depreciation.' },
        { term: 'Deferred tax liability (DTL)', definition: 'Tax the company has deferred to later years, usually because tax depreciation runs faster than book depreciation. Book tax expense exceeds cash tax paid; the difference is added back on the CFS.' },
      ],
      worked: [
        {
          title: 'D&A increases by $10 (20% tax)',
          setup: 'Nothing else changes. Tax rate `20%`.',
          steps: [
            { label: 'IS: operating income down 10, so pre-tax income down 10', math: 'EBIT -{−10}' },
            { label: 'IS: taxes fall by 10 × 20%', math: 'Tax −2  →  NI -{−8}' },
            { label: 'CFS: NI down 8, add back 10 of non-cash D&A', math: '−8 + 10 = +{+2}' },
            { label: 'BS assets: cash +2, PP&E −10', math: 'Assets −8' },
            { label: 'BS equity: retained earnings −8', math: 'L + E −8  ✓' },
          ],
          takeaway: 'D&A up `$10` → NI down `$8`, cash up `$2`. The `$2` is the tax shield.',
        },
        {
          title: 'Buy $10 of inventory with cash, then with debt',
          setup: 'Part A: pay cash. Part B: borrow the money instead.',
          steps: [
            { label: 'A · IS: no change. Buying inventory is not an expense until you sell it', math: '0' },
            { label: 'A · CFS: inventory up 10 (asset up = cash down)', math: 'CFO -{−10}' },
            { label: 'A · BS: inventory +10, cash −10', math: 'Assets 0  ✓' },
            { label: 'B · IS: still no change (ignore interest for now)', math: '0' },
            { label: 'B · CFS: CFO −10 for inventory, CFF +10 for debt issued', math: 'Net cash 0' },
            { label: 'B · BS: inventory +10 / debt +10', math: 'Assets +10 = L +10  ✓' },
          ],
          takeaway: 'Inventory only hits the IS when sold (through COGS). Funding it with debt changes the financing section, not operations.',
        },
        {
          title: 'Inventory write-down of $10 (20% tax)',
          setup: 'A batch of seasonal inventory is now worth `$10` less than its cost.',
          steps: [
            { label: 'IS: record a $10 write-down expense', math: 'Pre-tax -{−10}' },
            { label: 'IS: taxes down 2', math: 'NI -{−8}' },
            { label: 'CFS: NI −8, add back the non-cash write-down +10', math: 'Cash +{+2}' },
            { label: 'BS assets: inventory −10, cash +2', math: 'Assets −8' },
            { label: 'BS equity: retained earnings −8', math: 'L + E −8  ✓' },
          ],
          takeaway: 'A write-down flows exactly like D&A, except the asset that shrinks is inventory instead of PP&E. (The `+$2` assumes the loss is deductible now. Goodwill impairments usually are not, which is why they leave cash unchanged.)',
        },
        {
          title: 'Faster tax depreciation creates a deferred tax liability',
          setup: 'A company buys a `$100` machine. For the books it uses straight-line depreciation over 10 years (`$10` a year). For taxes it takes 100% bonus depreciation and deducts all `$100` in year one. EBITDA is `$200`, all received in cash. Tax rate `20%`.',
          steps: [
            { label: 'Book IS: pre-tax income uses book D&A', math: '200 − 10 = 190' },
            { label: 'Book tax expense and net income', math: '190 × 20% = 38  →  NI = 152' },
            { label: 'Tax return: taxable income uses tax depreciation', math: '200 − 100 = 100  →  cash tax = 20' },
            { label: 'The gap is deferred, not forgiven', math: 'Deferred tax = 38 − 20 = 18 = (100 − 10) × 20%' },
            { label: 'CFS: NI, add back book D&A, add back the increase in the DTL', math: '152 + 10 + 18 = 180' },
            { label: 'Cross-check: EBITDA minus cash taxes', math: '200 − 20 = 180  ✓' },
            { label: 'Net cash after the 100 of CapEx in CFI', math: '180 − 100 = 80' },
            { label: 'BS: cash +80, PP&E +90 (100 bought less 10 of book D&A) vs. DTL +18, RE +152', math: 'Assets +170 = L + E +170  ✓' },
          ],
          takeaway: 'When tax depreciation runs ahead of book depreciation, the company pays less cash tax now and books a DTL that unwinds in later years, when book D&A exceeds tax D&A.',
        },
      ],
      sandbox: 'three-statement',
      sandboxPrompt: 'Run "D&A increases" at 20% tax, then drag tax to 0%. The cash increase disappears. That proves the cash came from taxes, not from the D&A itself.',
      keyPoints: [
        'The routine: IS (pre-tax → NI) → CFS (NI, add-backs, BS changes) → cash → BS balances.',
        'Non-cash expense of X at tax rate t: NI falls `X(1−t)`, cash rises `X·t`, the asset falls `X`. That assumes the expense is deductible now; if it is not (most goodwill impairments), cash does not move.',
        'Tax D&A above book D&A means cash taxes below book taxes. The difference builds a DTL, and the increase is added back on the CFS.',
        'Inventory purchases are a working capital outflow, not an expense. They hit COGS when sold.',
        'Always close with "both sides fall by X, so it balances".',
      ],
    },

    // ------------------------------------------------------------------ L5
    {
      id: 'flow-throughs-2',
      title: 'Financing flow-throughs: debt, deferred revenue, SBC, PIK',
      minutes: 15,
      hook: 'The transactions that separate "memorized the basics" from "actually understands the plumbing".',
      intuition: [
        '**Debt principal is not an expense.** Borrowing $100 gives you cash and an obligation of equal size, so the IS doesn\'t move. Repaying it reverses that. Only the *interest* is an expense, because that is the cost of renting the money.',
        '**Deferred revenue** is the gift-card problem. When Starbucks sells a gift card, it has your cash but owes you coffee, so it books a liability. Revenue appears only when you redeem the card. On the CFS, collecting the cash is a working capital inflow before any revenue exists.',
        '**Stock-based compensation (SBC)** is paying employees in shares instead of cash. It is a real expense on the IS (employees did work), but no cash left, so it is added back on the CFS. The "payment" shows up as new equity, which dilutes existing shareholders.',
        '**PIK interest** ("payment in kind") is interest that the borrower doesn\'t pay in cash. Instead it gets added to the loan balance. The IS shows interest expense, the CFS adds it back (no cash), and the debt balance on the BS grows. It is common in risky LBO financing where cash is tight.',
        '**Leases** used to sit off the balance sheet. Under ASC 842 (US GAAP) and IFRS 16, almost every lease longer than 12 months now puts a right-of-use asset and a matching lease liability on the BS. Where they differ is the income statement: a US GAAP operating lease shows one rent-like expense above EBITDA, while a finance lease (and nearly every lease under IFRS 16) splits into depreciation plus interest, both below EBITDA. Same cash, higher EBITDA under IFRS.',
        'Notice the pattern: SBC, PIK, D&A and write-downs all follow the same template. Expense on the IS, add-back on the CFS, cash up by the tax shield, and a balance sheet line that absorbs the non-cash "payment".',
      ],
      terms: [
        { term: 'Debt issuance / repayment', definition: 'Financing cash flows. No IS impact from principal. Interest expense hits the IS separately.' },
        { term: 'Deferred revenue', definition: 'Liability for cash received before delivery. Collect it: cash up, liability up. Deliver it: revenue up, liability down.' },
        { term: 'Stock-Based Compensation (SBC)', definition: 'Non-cash operating expense. Added back on the CFS. Increases common stock / APIC on the BS.' },
        { term: 'PIK interest', definition: 'Interest paid by increasing the loan principal instead of cash. Expense on the IS, add-back on the CFS, increases debt on the BS.' },
        { term: 'APIC', definition: 'Additional Paid-In Capital. The part of equity that records money (or value) received for issuing shares.' },
        { term: 'Right-of-use (ROU) asset / lease liability', definition: 'The asset and debt-like liability a lessee records for a lease under ASC 842 or IFRS 16. The liability is the present value of the remaining lease payments.' },
      ],
      worked: [
        {
          title: 'Issue $100 of debt, then repay it',
          setup: 'Ignore interest for this step.',
          steps: [
            { label: 'Issue · IS: no change', math: '0' },
            { label: 'Issue · CFS: financing inflow', math: 'CFF +{+100}' },
            { label: 'Issue · BS: cash +100 / debt +100', math: 'balanced ✓' },
            { label: 'Repay · CFS: financing outflow', math: 'CFF -{−100}' },
            { label: 'Repay · BS: cash −100 / debt −100', math: 'balanced ✓' },
          ],
          takeaway: 'Principal moves cash and debt together. Only interest touches the income statement.',
        },
        {
          title: 'Stock-based compensation of $10 (20% tax)',
          setup: 'Employees receive `$10` of stock instead of cash bonuses. Assume it is tax-deductible when expensed, the standard interview simplification. (In the US the actual deduction usually arrives later, when RSUs vest or options are exercised, so in reality the company books a deferred tax asset in the meantime.)',
          steps: [
            { label: 'IS: operating expense up 10', math: 'Pre-tax −10  →  NI -{−8}' },
            { label: 'CFS: NI −8, add back SBC +10', math: 'Cash +{+2}' },
            { label: 'BS assets: cash +2', math: 'Assets +2' },
            { label: 'BS equity: APIC +10 (new shares), retained earnings −8', math: 'Equity +2  ✓' },
          ],
          takeaway: 'SBC lowers net income but raises cash by the tax shield. The cost is borne by shareholders through dilution, not through the bank account.',
        },
        {
          title: 'PIK interest of $10 (20% tax)',
          setup: 'A `$100` PIK note accrues `10%`. Nothing is paid in cash.',
          steps: [
            { label: 'IS: interest expense +10', math: 'Pre-tax −10  →  NI -{−8}' },
            { label: 'CFS: NI −8, add back non-cash PIK +10', math: 'Cash +{+2}' },
            { label: 'BS assets: cash +2', math: 'Assets +2' },
            { label: 'BS liabilities: debt +10 (interest added to principal)', math: 'L +10' },
            { label: 'BS equity: retained earnings −8', math: 'L + E = +10 − 8 = +2  ✓' },
          ],
          takeaway: 'PIK preserves cash today and makes the debt bigger tomorrow. The note now compounds on `$110`.',
        },
        {
          title: 'Deferred revenue: collect $100, then deliver (20% tax)',
          setup: 'A software customer prepays `$100` for next year. Later the service is delivered. Assume no costs to isolate the effect.',
          steps: [
            { label: 'Collect · IS: nothing, the service hasn\'t been delivered', math: '0' },
            { label: 'Collect · CFS: deferred revenue up 100 (liability up = cash up)', math: 'CFO +{+100}' },
            { label: 'Collect · BS: cash +100 / deferred revenue +100', math: 'balanced ✓' },
            { label: 'Deliver · IS: revenue +100, tax 20', math: 'NI +{+80}' },
            { label: 'Deliver · CFS: NI +80, deferred revenue down 100', math: '80 − 100 = -{(20)}', note: 'You\'re paying tax on cash you collected last period.' },
            { label: 'Deliver · BS: cash −20 / deferred revenue −100, retained earnings +80', math: '−20 = −100 + 80  ✓' },
          ],
          takeaway: 'Subscription businesses get paid first and earn later, so their cash flow often runs ahead of net income.',
        },
      ],
      sandbox: 'three-statement',
      sandboxPrompt: 'Click SBC, PIK and D&A one after another. The green and red cells land in the same places on the IS and CFS. Only the balance sheet line that absorbs the "payment" changes.',
      keyPoints: [
        'Debt principal: CFS financing and BS only. Interest: IS.',
        'Deferred revenue: cash first (liability), revenue later. Recognizing it reduces the liability and can *cost* cash via taxes.',
        'SBC and PIK are non-cash expenses: NI down `X(1−t)`, cash up `X·t`. SBC raises equity, PIK raises debt.',
        'If a non-cash expense shows up, ask "which balance sheet line absorbs it?" That answer finishes the walk.',
        'Leases: both lease types sit on the BS. US GAAP operating lease = one expense above EBITDA, all cash in CFO. Finance lease (and IFRS 16) = depreciation + interest, principal in CFF.',
      ],
    },
  ],

  questions: [
    // ------------------------------------------------------------------ EASY
    {
      id: 'e1',
      kind: 'easy',
      lessonId: 'three-statements',
      prompt: 'Walk me through the three financial statements.',
      answer: [
        'The **income statement** shows revenue minus expenses over a period, ending in net income. It answers "is the business profitable".',
        'The **balance sheet** is a snapshot of assets, liabilities and equity at one point in time. Assets always equal liabilities plus equity.',
        'The **cash flow statement** starts with net income, adds back non-cash expenses and adjusts for changes in balance sheet items, splitting cash into operating, investing and financing activities. It ends with the net change in cash.',
      ],
      script:
        'The income statement shows a company\'s revenue and expenses over a period and ends with net income, so it tells you whether the business is profitable. The balance sheet is a snapshot of what the company owns, its assets, and how those are funded, through liabilities and shareholders\' equity, and assets always equal liabilities plus equity. The cash flow statement starts with net income, adjusts for non-cash items and changes in working capital, then adds investing and financing activities to show the net change in cash.',
    },
    {
      id: 'e2',
      kind: 'easy',
      lessonId: 'linkages',
      prompt: 'How are the three statements linked?',
      answer: [
        'Net income from the IS is the first line of the CFS and also increases retained earnings on the BS.',
        'Non-cash expenses on the IS (D&A, SBC) are added back on the CFS, and they reduce the related asset (PP&E) or increase equity (SBC) on the BS.',
        'Changes in balance sheet items (working capital, PP&E via CapEx, debt, equity) appear on the CFS. The net change in cash flows into the cash line on the BS, which makes it balance.',
      ],
      script:
        'Net income at the bottom of the income statement is the first line of the cash flow statement, and it also flows into retained earnings on the balance sheet. On the cash flow statement you add back non-cash items like D&A and adjust for changes in balance sheet accounts like receivables, inventory and payables, then include CapEx and financing activities. The net change in cash at the bottom updates cash on the balance sheet, and the non-cash items reduce assets like PP&E, so the balance sheet balances.',
    },
    {
      id: 'e3',
      kind: 'easy',
      lessonId: 'linkages',
      prompt: 'If you could only use one statement to judge a company\'s health, which would you pick and why?',
      answer: [
        'The standard answer is the **cash flow statement**, because it shows how much cash the company actually generates, and cash is what pays debts, funds growth and returns money to shareholders. Net income can be shaped by accrual choices; cash is harder to fake.',
        'A strong alternative if you are allowed two: the **income statement** plus the starting and ending **balance sheets** let you reconstruct the CFS. Some interviewers like hearing that nuance, but lead with the CFS.',
      ],
      script:
        'I\'d pick the cash flow statement. It tells you how much cash the business really generates and where it goes, which matters most for paying debt, reinvesting and returning capital. Net income depends on accrual assumptions, but cash flow shows liquidity directly. If I could have two, I\'d take the beginning and ending balance sheets plus the income statement, because from those I can rebuild the cash flow statement.',
    },
    {
      id: 'e4',
      kind: 'easy',
      lessonId: 'accrual-working-capital',
      prompt: 'What is the difference between cash and accrual accounting?',
      answer: [
        '**Cash accounting** records revenue and expenses when cash actually changes hands. Simple, used by very small businesses.',
        '**Accrual accounting** records revenue when it is earned and expenses when they are incurred, matched to the revenue they helped generate. Required for public companies under GAAP.',
        'Accrual gives a better picture of profitability, but it creates gaps between net income and cash flow. Working capital accounts (AR, AP, deferred revenue) track those gaps.',
      ],
      script:
        'Cash accounting records revenue and expenses only when cash moves. Accrual accounting records revenue when it\'s earned and expenses when they\'re incurred, matched to that revenue, regardless of when cash changes hands. Public companies use accrual because it better reflects real profitability, but it means net income and cash flow can diverge, and accounts like receivables, payables and deferred revenue capture that timing difference.',
    },
    {
      id: 'e5',
      kind: 'easy',
      lessonId: 'accrual-working-capital',
      prompt: 'Why does an increase in an asset like accounts receivable reduce cash flow?',
      answer: [
        'AR rising means you recorded revenue (it is already in net income) but haven\'t collected the cash. Since the CFS starts from net income, it has to subtract the uncollected portion to get to actual cash.',
        'More generally: if an operating asset goes up, you either spent cash on it (inventory) or recorded income you haven\'t received (AR). Either way cash is lower than net income suggests.',
      ],
      script:
        'Because the cash flow statement starts with net income, which already includes revenue that hasn\'t been collected. If receivables went up by ten dollars, that\'s ten dollars of sales sitting in net income that never hit the bank, so you subtract it to get to actual cash. The same logic applies to inventory: if it goes up, you spent cash on goods that haven\'t been expensed yet.',
    },
    {
      id: 'e6',
      kind: 'easy',
      lessonId: 'flow-throughs-1',
      prompt: 'Walk me through a $10 increase in depreciation. Assume a 20% tax rate.',
      answer: [
        'IS: operating income falls by `$10`, so pre-tax income falls by `$10`. At 20%, taxes fall `$2`, so net income falls `$8`.',
        'CFS: net income is down `$8`, but depreciation is non-cash, so add back `$10`. Cash from operations is up `$2`, so cash is up `$2`.',
        'BS: cash +`$2`, PP&E −`$10`, so assets are down `$8`. Retained earnings down `$8`, so liabilities + equity are down `$8`. Balanced.',
      ],
      script:
        'On the income statement, operating income and pre-tax income fall by ten. At a twenty percent tax rate, net income falls by eight. On the cash flow statement, net income is down eight, but you add back the ten of depreciation since it\'s non-cash, so cash is up two. On the balance sheet, cash is up two and PP&E is down ten, so assets are down eight. On the other side, retained earnings are down eight, so it balances.',
    },
    {
      id: 'e7',
      kind: 'easy',
      lessonId: 'flow-throughs-1',
      prompt: 'A company buys $10 of inventory with cash. Walk me through the statements. What changes if they buy it with debt instead?',
      answer: [
        'With cash: no IS change, since inventory is expensed through COGS only when sold. CFS: inventory up `$10` is a `$10` working capital outflow, so cash is down `$10`. BS: inventory +`$10`, cash −`$10`. Total assets unchanged.',
        'With debt: IS still unchanged (ignoring interest). CFS: `$10` outflow in operations, `$10` inflow in financing, net cash zero. BS: inventory +`$10`, debt +`$10`. Balanced.',
      ],
      script:
        'Buying inventory isn\'t an expense, so nothing happens on the income statement. On the cash flow statement, the increase in inventory is a ten-dollar outflow in operating activities, so cash falls ten. On the balance sheet, inventory is up ten and cash is down ten, so total assets don\'t change. If it\'s funded with debt, you also get a ten-dollar inflow in financing, so cash is flat, and the balance sheet shows inventory up ten and debt up ten.',
    },
    {
      id: 'e8',
      kind: 'easy',
      lessonId: 'flow-throughs-2',
      prompt: 'What is deferred revenue, and why is it a liability rather than an asset?',
      answer: [
        'Deferred revenue is cash a company has collected for goods or services it has not yet delivered: annual software subscriptions, gift cards, airline tickets.',
        'It is a liability because the company owes the customer something. If it fails to deliver, it has to refund the money. As the service is delivered, the liability shrinks and revenue is recognized on the IS.',
        'Collecting deferred revenue increases cash (working capital inflow) with no revenue yet. That is why subscription businesses often show cash flow above net income.',
      ],
      script:
        'Deferred revenue is cash a company has received for products or services it hasn\'t delivered yet, like an annual software subscription paid up front. It\'s a liability because the company owes the customer that service, and would have to refund it if it didn\'t deliver. When the cash comes in, cash and deferred revenue both go up. As the service is delivered, deferred revenue goes down and revenue is recognized on the income statement.',
    },

    // ------------------------------------------------------------------ HARD
    {
      id: 'h1',
      kind: 'hard',
      lessonId: 'three-statements',
      prompt: 'Can a company report positive net income and still go bankrupt? Give a concrete mechanism.',
      direct:
        'Yes. Net income is an accrual number; bankruptcy happens when you can\'t pay cash obligations. A fast-growing company can book profitable sales on credit while receivables and inventory soak up all its cash, or it can have a large debt maturity it can\'t refinance. Profitable on paper, out of cash in practice.',
      steps: [
        'Growth funded by working capital: revenue rises `$100`, NI rises `$20`, but AR rises `$60` and inventory rises `$40`. CFO = `20 − 60 − 40 = −80`.',
        'Debt maturities are not on the IS at all. A `$500` bond coming due is a financing outflow. If credit markets close, positive NI doesn\'t help.',
        'Heavy CapEx: a capital-intensive business can show profit while CapEx far exceeds D&A, draining cash each year.',
        'Bankruptcy is triggered by liquidity (can\'t pay bills or debt when due) or covenant breaches, not by net income.',
      ],
      trap:
        'Saying "no, profitable companies can\'t go bankrupt" or giving a vague "cash is different from profit" without a mechanism. Interviewers want the specific line items: working capital build, CapEx above D&A, or a debt maturity wall.',
    },
    {
      id: 'h2',
      kind: 'hard',
      lessonId: 'linkages',
      prompt: 'A company buys $100 of equipment funded entirely with debt. Walk me through day one, then year one, assuming 10-year straight-line depreciation, 10% interest on the debt, and a 20% tax rate.',
      direct:
        'Day one: PP&E +`$100`, debt +`$100`, CFI −`$100`, CFF +`$100`, no IS change. Year one: depreciation `$10` and interest `$10` cut pre-tax income by `$20`, so NI falls `$16`. Add back `$10` of D&A, so cash falls `$6`. BS: cash −`$6`, PP&E −`$10` → assets −`$16`; retained earnings −`$16`. Balanced.',
      steps: [
        'Day 1 · IS: nothing. Buying equipment is CapEx, not an expense.',
        'Day 1 · CFS: CapEx −100 in investing, debt issuance +100 in financing. Net cash 0.',
        'Day 1 · BS: PP&E +100 / debt +100.',
        'Year 1 · IS: D&A = 100 ÷ 10 = 10. Interest = 100 × 10% = 10. Pre-tax = −20. Tax = −4. NI = −16.',
        'Year 1 · CFS: NI −16, add back D&A +10. CFO = −6. (Interest is cash, so no add-back.) Net cash −6.',
        'Year 1 · BS: cash −6, PP&E −10 → assets −16. Debt unchanged (no principal repaid). Retained earnings −16. L + E = −16. Balanced.',
      ],
      trap:
        'Adding back interest on the CFS (it\'s a cash expense, not like D&A), or reducing the debt balance because "interest was paid". Interest payments never reduce principal. Another ding: forgetting that the day-one purchase has zero income statement effect.',
    },
    {
      id: 'h3',
      kind: 'hard',
      lessonId: 'accrual-working-capital',
      prompt: 'A customer prepays $100 for a service. Later, the company delivers it, incurring $40 of cash costs. Walk through both steps and the combined effect. 20% tax rate.',
      direct:
        'Step 1: cash +`$100`, deferred revenue +`$100`, no IS. Step 2: revenue `$100`, costs `$40`, pre-tax `$60`, NI `$48`; CFS shows NI `$48` minus the `$100` drop in deferred revenue, so cash −`$52`. Combined: cash +`$48` = net income `$48`, which makes sense once the full cycle is complete.',
      steps: [
        'Step 1 · CFS: deferred revenue up 100 → CFO +100. BS: cash +100 / deferred revenue +100.',
        'Step 2 · IS: revenue 100 − costs 40 = 60 pre-tax. Tax 12. NI = 48.',
        'Step 2 · CFS: NI +48, deferred revenue down 100 → −100. CFO = 48 − 100 = −52. (That is the 40 of costs plus 12 of tax paid in cash.)',
        'Step 2 · BS: cash −52. Deferred revenue −100, retained earnings +48 → L + E = −52. Balanced.',
        'Combined: cash = +100 − 52 = +48. NI = 48. Over the full cycle, cash and profit converge. Only the timing differed.',
      ],
      trap:
        'Recognizing revenue at step 1 ("they paid us, so it\'s revenue"), or forgetting the working capital reversal at step 2 and saying cash goes up by `$48` at delivery. Strong candidates also say the punchline: accruals change timing, not totals.',
    },
    {
      id: 'h9',
      kind: 'hard',
      lessonId: 'flow-throughs-1',
      prompt: 'A company records a $100 goodwill impairment. Walk me through the statements at a 20% tax rate. Follow-ups: why doesn\'t cash rise the way it does with D&A, and can the company reverse the impairment if the business recovers?',
      direct:
        'Goodwill from a stock acquisition usually has no tax basis, so the impairment is not deductible. IS: pre-tax −`$100`, no tax benefit, NI −`$100`. CFS: NI −`$100`, add back the `$100` non-cash impairment, cash unchanged. BS: goodwill −`$100`, retained earnings −`$100`. No deduction means no tax shield, so no cash benefit. And no, it cannot be reversed: US GAAP and IFRS both prohibit reversing a goodwill impairment.',
      steps: [
        'IS: impairment 100 → pre-tax −100. Not deductible, so tax unchanged → NI −100.',
        'CFS: NI −100, add back non-cash impairment +100 → CFO 0. Cash unchanged.',
        'BS: goodwill −100 → assets −100. RE −100 → L + E −100. Balanced.',
        'If the interviewer says "assume it is deductible": use the D&A template. NI −80, cash +20, goodwill −100, RE −80.',
        'Real-world nuance on that twist: deductible goodwill (from a US asset deal or 338(h)(10) election) is amortized for tax over 15 years whatever happens on the books. The impairment does not speed up the cash deduction, so current tax is unchanged and the company books a deferred tax benefit instead: NI −80, CFS adds back 100 and subtracts the 20 deferred tax benefit, cash 0. BS: goodwill −100, DTA +20 (or DTL −20), RE −80.',
        'Reversal: prohibited under US GAAP (ASC 350) and IFRS (IAS 36). Compare inventory, where IFRS allows a reversal up to the original write-down and US GAAP does not.',
      ],
      trap:
        'Reciting "NI −80, cash +20" on autopilot. The interviewer is checking whether you know the tax shield exists only if the loss is deductible now, and most goodwill impairments are not. Second ding: calling the impairment a cash outflow, or saying goodwill can be written back up.',
    },
    {
      id: 'h5',
      kind: 'hard',
      lessonId: 'flow-throughs-1',
      prompt: 'Walk me through a $10 increase in D&A, but this company is losing money and pays zero cash taxes this year.',
      direct:
        'With no cash taxes, there is no tax shield today. Pre-tax income falls `$10`, and (keeping it simple) net income falls the full `$10`. Add back `$10` on the CFS, so cash is unchanged. BS: PP&E −`$10`, retained earnings −`$10`. The tax benefit doesn\'t vanish; it shows up later as a larger net operating loss (NOL) that can offset future taxable income.',
      steps: [
        'IS: pre-tax −10. Company has losses, so no current tax expense saved. NI −10 (ignoring deferred tax accounting).',
        'CFS: NI −10, add back D&A +10 → cash 0.',
        'BS: PP&E −10 → assets −10. RE −10. Balanced.',
        'Nuance: under accrual accounting, the company may record a deferred tax asset for the larger NOL, which would make the book NI decline smaller than 10. Mention it, but keep the core answer simple.',
        'Takeaway: the cash "benefit" of D&A is purely the tax shield. No taxable income, no shield, no cash benefit this year.',
      ],
      trap:
        'Reciting the standard "cash goes up by $2" answer on autopilot. The point of the question is to check whether you know *why* cash rises: it\'s taxes, nothing else.',
    },
    {
      id: 'h6',
      kind: 'hard',
      lessonId: 'flow-throughs-2',
      prompt: 'A company has a $100 PIK note at 10%. Walk me through one year, 20% tax. Then: why would a borrower or lender agree to PIK?',
      direct:
        'IS: interest expense `$10`, NI −`$8`. CFS: add back `$10` of non-cash PIK, cash +`$2`. BS: cash +`$2`; debt +`$10` to `$110`; retained earnings −`$8`; L + E +`$2`. Borrowers like PIK because it preserves cash for operations or debt paydown. Lenders accept it in exchange for a higher rate and because it compounds; it shows up in LBOs and in holdco or mezzanine debt.',
      steps: [
        'IS: interest 100 × 10% = 10 → pre-tax −10 → NI −8.',
        'CFS: NI −8 + PIK add-back 10 = +2 cash.',
        'BS: cash +2. Debt +10 (accrued interest capitalized into principal). RE −8. L + E = +10 − 8 = +2. Balanced.',
        'Year 2 interest is computed on 110, so it is 11: PIK compounds.',
        'Why: highly levered borrowers (LBOs, growth companies) need cash flow for senior debt service; PIK lets junior lenders get paid without draining cash. Lenders demand a premium rate for the added risk and the back-ended payout.',
      ],
      trap:
        'Treating PIK interest like cash interest (cash down `$8`), or forgetting that the debt balance increases. Bonus ding: not mentioning that PIK compounds, which is the whole reason it gets dangerous.',
    },
    {
      id: 'h7',
      kind: 'hard',
      lessonId: 'flow-throughs-2',
      prompt: 'SBC is added back on the cash flow statement as a non-cash expense. Should you add it back when calculating free cash flow for a DCF?',
      direct:
        'It\'s debated, and the best answer shows you know both sides. Adding it back overstates value unless you also count the dilution: the cost is real, it\'s just paid in shares. The defensible approaches are (1) treat SBC as a cash expense (don\'t add it back) and use current diluted shares, or (2) add it back but account for future dilution in the share count. Doing neither double-counts the benefit.',
      steps: [
        'Accounting: SBC is non-cash, so the CFS adds it back. True for the cash flow statement.',
        'Economics: employees did work and were paid. If the company paid cash instead, it would be an expense. Paying in stock transfers value from existing shareholders.',
        'If you add back SBC in UFCF and divide by today\'s share count, you get a higher value per share while ignoring future dilution. That inflates the answer.',
        'Common practice among skeptical investors: treat SBC as a real expense (no add-back), especially for tech companies where SBC is large relative to revenue.',
        'Interview close: "I\'d deduct it as a cash-like cost, or add it back and model the dilution, but not add it back and ignore dilution."',
      ],
      trap:
        'Saying "yes, it\'s non-cash, so add it back" and stopping. That signals you\'ve memorized the CFS mechanics without thinking about who bears the cost.',
    },
    {
      id: 'h8',
      kind: 'hard',
      lessonId: 'flow-throughs-2',
      prompt: 'A company buys back $100 face value of its own bonds in the market for $90 cash. Walk me through the statements, 20% tax.',
      direct:
        'The company extinguished `$100` of debt for `$90`, a `$10` gain. IS: gain `$10`, NI +`$8`. CFS: NI +`$8`, subtract the `$10` non-cash gain in CFO (−`$2` net, the tax paid), and the `$90` repurchase is a financing outflow. Cash −`$92`. BS: cash −`$92`; debt −`$100`, retained earnings +`$8` → −`$92`. Balanced.',
      steps: [
        'IS: gain on extinguishment of debt = 100 − 90 = 10 → pre-tax +10 → tax 2 → NI +8.',
        'CFS · operations: NI +8, subtract non-cash gain −10 → CFO −2.',
        'CFS · financing: repayment of debt −90 (the actual cash paid).',
        'Net change in cash = −2 − 90 = −92.',
        'BS: cash −92 → assets −92. Debt −100, RE +8 → L + E = −92. Balanced.',
      ],
      trap:
        'Putting `−$100` in financing (only `$90` of cash left), or forgetting to strip the gain out of CFO, which double-counts it. Gains and losses on the IS that aren\'t operating cash always get reversed in CFO, then the true cash shows up in the right section.',
    },
  ],

  cheatSheet: [
    // ---------------------------------------------------------------- CS1
    {
      title: 'The three statements and how they link',
      items: [
        { kind: 'rule', text: '**Income statement**: revenue down to net income over a period. Accrual basis: revenue when earned, expenses when incurred. Answers "did we make money".' },
        { kind: 'rule', text: '**Balance sheet**: snapshot of assets, liabilities and equity on one date. Answers "what do we own, and who funded it".' },
        { kind: 'rule', text: '**Cash flow statement**: starts at net income and reconciles to actual cash in three buckets, operating (CFO), investing (CFI) and financing (CFF). Ends with the net change in cash.' },
        { kind: 'formula', label: 'Balance sheet identity', formula: 'Assets = Liabilities + Equity' },
        { kind: 'formula', label: 'Retained earnings roll-forward', formula: 'RE end = RE begin + NI − Dividends' },
        { kind: 'formula', label: 'Cash roll-forward', formula: 'Cash end = Cash begin + CFO + CFI + CFF' },
        { kind: 'formula', label: 'CFO, indirect method', formula: 'CFO = NI + non-cash charges − non-cash gains − increase in NWC' },
        { kind: 'formula', label: 'Simple free cash flow', formula: 'FCF = CFO − CapEx' },
        {
          kind: 'table',
          caption: 'The five links',
          headers: ['#', 'From', 'To'],
          rows: [
            ['1', 'Net income (bottom of IS)', 'First line of the CFS'],
            ['2', 'Net income less dividends', 'Retained earnings on the BS'],
            ['3', 'Non-cash IS items (D&A, SBC, write-downs, PIK)', 'CFS add-backs, and the BS line that absorbs them (PP&E, APIC, inventory, debt)'],
            ['4', 'Every other BS change (NWC, PP&E, debt, equity)', 'A line in CFO, CFI or CFF'],
            ['5', 'Net change in cash (bottom of CFS)', 'Cash on the BS'],
          ],
        },
        { kind: 'rule', text: 'Model build order: IS, then supporting schedules, then the CFS, then cash and retained earnings close the BS. If it does not balance, look for a CFS line with the wrong sign or a BS item that moved with no CFS entry.' },
        { kind: 'rule', text: 'US GAAP placement: interest paid and taxes paid sit in **CFO**, dividends paid in **CFF**, CapEx and acquisitions in **CFI**. IFRS (IAS 7) currently lets companies choose operating or financing for interest and dividends paid. IFRS 18, effective for annual periods starting on or after 1 January 2027, removes that choice for most non-financial companies: interest and dividends paid go to financing.' },
      ],
    },

    // ---------------------------------------------------------------- CS2
    {
      title: 'The 5-step walk routine',
      items: [
        { kind: 'rule', text: '**Step 1, IS:** does this hit the income statement at all? Debt principal, CapEx, inventory purchases, dividends, buybacks and share issuance do not. If it does, find the change in pre-tax income.' },
        { kind: 'rule', text: '**Step 2, tax:** say the rate out loud, then `NI change = pre-tax change × (1 − t)`.' },
        { kind: 'rule', text: '**Step 3, CFS:** start at the NI change, reverse non-cash items (add back expenses, subtract gains), adjust for each BS change in CFO, then put real cash in CFI or CFF.' },
        { kind: 'rule', text: '**Step 4, cash:** total the net change in cash.' },
        { kind: 'rule', text: '**Step 5, BS:** walk assets, then liabilities and equity, and close with "both sides change by X, so it balances".' },
        { kind: 'formula', label: 'Non-cash expense of X at tax rate t', formula: 'NI −X(1−t), cash +X·t, an asset −X (or a liability or equity +X)', note: 'D&A, write-downs, SBC, PIK, used-up prepaid expenses.' },
        { kind: 'formula', label: 'Non-cash gain of G at tax rate t', formula: 'NI +G(1−t), CFO −G·t, real proceeds shown in CFI or CFF', note: 'Asset sales, debt repurchased below face.' },
        { kind: 'rule', text: 'Default assumption: taxes are paid in cash in the same period. If no rate is given, state one (`20%` or `25%` keeps the math clean) before you start.' },
        { kind: 'rule', text: 'If cash and NI moved by the same amount, ask yourself whether a non-cash item or a BS change is hiding. Cash interest is the classic case where they really do move together.' },
      ],
    },

    // ---------------------------------------------------------------- CS3
    {
      title: 'Flow-through tables (20% tax, $10 unless noted)',
      items: [
        { kind: 'rule', text: 'All rows assume a `20%` tax rate paid in cash and a `$10` transaction unless the row says otherwise. A = total assets, L+E = liabilities plus equity.' },
        {
          kind: 'table',
          caption: 'Operating and working capital transactions',
          headers: ['Transaction', 'IS / NI', 'CFS / cash', 'BS'],
          rows: [
            ['D&A +10', 'Pre-tax −10, NI −8', 'NI −8, add back +10. Cash +{+2}', 'Cash +2, PP&E −10 (A −8). RE −8'],
            ['Buy inventory with cash', 'None', 'Inventory up: CFO −10. Cash -{−10}', 'Inventory +10, cash −10 (A 0)'],
            ['Buy inventory with debt', 'None', 'CFO −10, CFF +10. Cash 0', 'Inventory +10. Debt +10'],
            ['Buy inventory on credit', 'None', 'Inventory −10, AP +10. Cash 0', 'Inventory +10. AP +10'],
            ['Sell inventory costing 10 for 15 cash', 'Revenue 15, COGS 10, pre-tax +5, NI +4', 'NI +4, inventory down +10. Cash +{+14}', 'Cash +14, inventory −10 (A +4). RE +4'],
            ['Inventory write-down', 'Pre-tax −10, NI −8', 'NI −8, add back +10. Cash +{+2}', 'Cash +2, inventory −10 (A −8). RE −8'],
            ['Sale on credit, no costs (AR up)', 'Revenue +10, NI +8', 'NI +8, AR up −10. Cash -{−2}', 'Cash −2, AR +10 (A +8). RE +8'],
            ['Collect AR', 'None', 'AR down +10. Cash +{+10}', 'Cash +10, AR −10 (A 0)'],
            ['Pay AP', 'None', 'AP down −10. Cash -{−10}', 'Cash −10. AP −10'],
            ['Accrue an expense (wages owed, unpaid)', 'Pre-tax −10, NI −8', 'NI −8, accrued up +10. Cash +{+2}', 'Cash +2. Accrued +10, RE −8 (L+E +2)'],
            ['Collect deferred revenue', 'None', 'Deferred rev. up +10. Cash +{+10}', 'Cash +10. Deferred rev. +10'],
            ['Recognize deferred revenue, no costs', 'Revenue +10, NI +8', 'NI +8, deferred rev. down −10. Cash -{−2}', 'Cash −2. Deferred rev. −10, RE +8 (L+E −2)'],
            ['Prepay an expense (a year of insurance)', 'None', 'Prepaid up −10. Cash -{−10}', 'Cash −10, prepaid +10 (A 0)'],
            ['Prepaid expense used up', 'Pre-tax −10, NI −8', 'NI −8, prepaid down +10. Cash +{+2}', 'Cash +2, prepaid −10 (A −8). RE −8'],
            ['Stock-based comp (assume deductible)', 'Pre-tax −10, NI −8', 'NI −8, add back +10. Cash +{+2}', 'Cash +2. APIC +10, RE −8 (L+E +2)'],
            ['DTL: tax depreciation exceeds book D&A by 10', 'None (book tax expense unchanged; current tax −2, deferred tax +2)', 'Deferred tax add-back +2. Cash +{+2}', 'Cash +2. DTL +2'],
            ['Operating lease payment (US GAAP), flat payments', 'Lease expense −10 in opex, NI −8. EBITDA −10', 'All in CFO. Cash -{−8}', 'Cash −8, ROU asset −X. Lease liability −X, RE −8 (balances for any X)'],
          ],
        },
        {
          kind: 'table',
          caption: 'Interest, debt, investing and equity transactions',
          headers: ['Transaction', 'IS / NI', 'CFS / cash', 'BS'],
          rows: [
            ['Cash interest', 'Pre-tax −10, NI −8', 'NI −8, no add-back. Cash -{−8}', 'Cash −8. RE −8'],
            ['PIK interest', 'Pre-tax −10, NI −8', 'NI −8, add back +10. Cash +{+2}', 'Cash +2. Debt +10, RE −8 (L+E +2)'],
            ['Issue debt', 'None', 'CFF +10. Cash +{+10}', 'Cash +10. Debt +10'],
            ['Repay debt principal', 'None', 'CFF −10. Cash -{−10}', 'Cash −10. Debt −10'],
            ['Repurchase 100 face of debt for 90', 'Gain +10, tax 2, NI +8', 'NI +8, subtract gain −10 (CFO −2). CFF −90. Cash -{−92}', 'Cash −92. Debt −100, RE +8 (L+E −92)'],
            ['CapEx', 'None', 'CFI −10. Cash -{−10}', 'Cash −10, PP&E +10 (A 0)'],
            ['Sell asset with book value 10 for 15', 'Gain +5, tax 1, NI +4', 'NI +4, subtract gain −5 (CFO −1). CFI +15. Cash +{+14}', 'Cash +14, PP&E −10 (A +4). RE +4'],
            ['Sell asset with book value 10 for 5', 'Loss −5, tax −1, NI −4', 'NI −4, add back loss +5 (CFO +1). CFI +5. Cash +{+6}', 'Cash +6, PP&E −10 (A −4). RE −4'],
            ['Goodwill impairment (not tax-deductible, the usual case)', 'Pre-tax −10, NI −10', 'NI −10, add back +10. Cash 0', 'Goodwill −10 (A −10). RE −10'],
            ['Pay dividends', 'None', 'CFF −10. Cash -{−10}', 'Cash −10. RE −10'],
            ['Share buyback', 'None', 'CFF −10. Cash -{−10}', 'Cash −10. Treasury stock −10 (equity −10)'],
            ['Issue shares for cash', 'None', 'CFF +10. Cash +{+10}', 'Cash +10. Common stock and APIC +10'],
            ['Finance lease year: ROU depreciation 8, interest 2, payment 10', 'Pre-tax −10, NI −8. EBITDA 0', 'NI −8, add back depreciation +8 (CFO 0). Principal −8 in CFF. Cash -{−8}', 'Cash −8, ROU asset −8 (A −16). Lease liability −8, RE −8 (L+E −16)'],
          ],
        },
        { kind: 'rule', text: 'One template covers D&A, write-downs, SBC, PIK and used-up prepaids: NI −8, cash +2, and one BS line absorbs the 10. Only the absorbing line changes.' },
        { kind: 'rule', text: 'If the interviewer says the goodwill impairment is tax-deductible, use the D&A template: NI −8, cash +2. Goodwill from a stock deal is usually not deductible. Goodwill from a US asset deal (or a 338(h)(10) election) is amortized for tax over 15 years, and a book impairment does not speed that up, so in practice the benefit is deferred tax, not cash today.' },
        { kind: 'rule', text: 'Interview convention treats write-downs, impairments and SBC as deductible when booked. In practice the tax deduction often comes later (PP&E impairments when the asset is sold, SBC when RSUs vest or options are exercised), so cash tax is unchanged now and a deferred tax asset appears. Mention it only if asked.' },
        { kind: 'rule', text: 'Compare the two lease rows: same cash out (−8 after tax), but the finance lease shows CFO 0 and CFF −8, while the operating lease puts all of it in CFO and cuts EBITDA by the full 10.' },
      ],
    },

    // ---------------------------------------------------------------- CS4
    {
      title: 'Working capital sign rules',
      items: [
        { kind: 'rule', text: 'Operating **asset up = cash down**. Asset down = cash up.' },
        { kind: 'rule', text: 'Operating **liability up = cash up**. Liability down = cash down.' },
        {
          kind: 'table',
          caption: 'Common working capital accounts',
          headers: ['Account', 'Type', 'An increase means', 'CFS sign of an increase'],
          rows: [
            ['Accounts receivable', 'Asset', 'Sales booked, cash not collected', '-{negative}'],
            ['Inventory', 'Asset', 'Cash spent on goods not yet expensed', '-{negative}'],
            ['Prepaid expenses', 'Asset', 'Cash paid for costs not yet expensed', '-{negative}'],
            ['Accounts payable', 'Liability', 'Goods received, supplier not yet paid', '+{positive}'],
            ['Accrued expenses', 'Liability', 'Expense booked, cash not yet paid', '+{positive}'],
            ['Deferred revenue', 'Liability', 'Cash collected, product not yet delivered', '+{positive}'],
          ],
        },
        { kind: 'formula', label: 'Net working capital', formula: 'NWC = (AR + Inventory + Prepaids) − (AP + Accrued + Deferred revenue)', note: 'Operating items only. Leave out cash, short-term debt and the current portion of long-term debt.' },
        { kind: 'formula', label: 'Cash impact of NWC', formula: 'Cash impact = −(NWC end − NWC begin)', note: 'NWC rises by 10, cash falls by 10.' },
        { kind: 'formula', label: 'Days sales outstanding', formula: 'DSO = AR ÷ Revenue × 365' },
        { kind: 'formula', label: 'Days inventory outstanding', formula: 'DIO = Inventory ÷ COGS × 365' },
        { kind: 'formula', label: 'Days payable outstanding', formula: 'DPO = AP ÷ COGS × 365' },
        { kind: 'formula', label: 'Cash conversion cycle', formula: 'CCC = DSO + DIO − DPO', note: 'Lower is better. Negative means suppliers and customers fund the business.' },
        { kind: 'formula', label: 'Working capital (accounting definition)', formula: 'Working capital = Current assets − Current liabilities', note: 'Includes cash and short-term debt. Bankers usually mean the operating NWC above.' },
        { kind: 'formula', label: 'Current ratio', formula: 'Current ratio = Current assets ÷ Current liabilities' },
        { kind: 'formula', label: 'Quick (acid-test) ratio', formula: 'Quick ratio = (Cash + Marketable securities + AR) ÷ Current liabilities', note: 'Drops inventory and prepaids, the current assets that are slowest to turn into cash.' },
        { kind: 'rule', text: 'Negative-NWC businesses (subscriptions billed up front, retailers that sell goods before paying suppliers) release cash as they grow. High-AR, high-inventory businesses consume cash as they grow.' },
      ],
    },

    // ---------------------------------------------------------------- CS5
    {
      title: 'Taxes, leases and other twists',
      items: [
        { kind: 'qa', q: 'What is a deferred tax liability?', a: 'A future tax bill. The company paid less cash tax than its book tax expense, usually because tax depreciation runs faster than book depreciation. The DTL reverses later when book D&A exceeds tax D&A. An increase is added back on the CFS.' },
        { kind: 'qa', q: 'What is a deferred tax asset?', a: 'A future tax saving: the company paid more tax than book expense implies, or has net operating losses (NOLs) to use later. An increase is a cash outflow on the CFS. A valuation allowance reduces it if the company probably cannot use it.' },
        { kind: 'formula', label: 'Deferred tax from depreciation timing', formula: 'Change in DTL = (Tax D&A − Book D&A) × t', note: '(20 − 10) × 20% = 2 of cash taxes deferred.' },
        { kind: 'rule', text: 'US federal NOLs created after 2017 carry forward indefinitely but can offset only 80% of taxable income in a given year.' },
        { kind: 'rule', text: 'A company with no taxable income gets no tax shield today from D&A or other non-cash expenses: NI and cash change by the full pre-tax amount and 0. The benefit returns later through a larger NOL.' },
        {
          kind: 'table',
          caption: 'Leases for the lessee',
          headers: ['Line', 'Operating lease (US GAAP)', 'Finance lease (US GAAP), and IFRS 16 leases (other than short-term and low-value exemptions)'],
          rows: [
            ['BS', 'ROU asset and lease liability', 'ROU asset and lease liability'],
            ['IS', 'One straight-line lease expense in opex', 'Depreciation of ROU asset plus interest on the liability'],
            ['EBITDA', 'Lower (full rent is above EBITDA)', 'Higher (depreciation and interest are below EBITDA)'],
            ['CFS', 'Whole payment in CFO', 'Principal in CFF. Interest in CFO under US GAAP; under IFRS, CFO or CFF by policy (CFF for most companies once IFRS 18 applies in 2027)'],
            ['Total cash paid', 'Same', 'Same'],
          ],
        },
        { kind: 'rule', text: 'US GAAP finance lease tests (meet any one): ownership transfers, a purchase option the lessee is reasonably certain to use, the term covers most of the asset\'s economic life, the PV of payments is substantially all of fair value, or the asset is so specialized that the lessor has no other use for it.' },
        { kind: 'rule', text: 'When comparing EBITDA multiples across an IFRS company and a US GAAP company with big operating leases, adjust one of them, or use EBITDAR (EBITDA before rent).' },
        { kind: 'rule', text: 'Interest is a cash expense: no add-back. The exceptions are PIK interest and amortization of debt issuance costs, both non-cash and added back.' },
        { kind: 'rule', text: 'Inventory write-downs: IFRS (IAS 2) allows a reversal up to the original write-down, booked as a reduction of inventory expense. US GAAP treats the written-down value as the new cost and forbids reversal across fiscal years; the one exception is a recovery in a later interim quarter of the same fiscal year, which can be recognized up to the earlier loss.' },
        { kind: 'qa', q: 'Can a goodwill impairment be reversed?', a: 'No, under both US GAAP and IFRS. Under US GAAP the impairment is the amount by which a reporting unit\'s carrying value exceeds its fair value, capped at the goodwill balance.' },
        { kind: 'qa', q: 'How do deferred taxes show up on the CFS?', a: 'In CFO. An increase in a DTL (or a decrease in a DTA) is added back, because book tax expense exceeded cash tax. An increase in a DTA (or a decrease in a DTL) is subtracted.' },
        { kind: 'qa', q: 'Book taxes vs. cash taxes?', a: 'Book tax expense is on the IS and uses GAAP numbers. Cash taxes are what the tax return says you owe. Timing differences between them (depreciation, NOLs, SBC, impairments) build DTLs and DTAs.' },
        { kind: 'qa', q: 'How do NOLs work, and where are they on the BS?', a: 'Losses carried forward to cut future taxable income. They sit in deferred tax assets (NOL × tax rate), less a valuation allowance if use is unlikely. In M&A, Section 382 limits how fast an acquirer can use a target\'s NOLs after an ownership change.' },
        { kind: 'qa', q: 'What did the 2025 US tax law (One Big Beautiful Bill Act) change that matters here?', a: 'It made 100% bonus depreciation permanent for qualifying property acquired and placed in service after January 19, 2025; restored immediate tax expensing of domestic R&D (new Section 174A) for tax years beginning after 2024, while foreign research stays on 15-year amortization; and moved the Section 163(j) interest cap (30% of adjusted taxable income) back to an EBITDA-based measure. Bigger, faster tax deductions mean larger DTLs and lower near-term cash taxes. The 21% federal corporate rate did not change.' },
        { kind: 'qa', q: 'How is R&D treated for books vs. taxes?', a: 'Books (US GAAP): most R&D is expensed as incurred. Taxes: from 2022 through 2024 US companies had to capitalize and amortize R&D (5 years domestic), which raised cash taxes and created DTAs; Section 174A restored immediate domestic expensing starting in 2025.' },
        { kind: 'qa', q: 'When is software capitalized?', a: 'Internal-use software (ASC 350-40): development costs are capitalized once the project clears the preliminary stage, then amortized. ASU 2025-06 replaces those stages with a "probable to complete" test, effective for annual periods beginning after December 15, 2027. Software to be sold (ASC 985-20): capitalize only after technological feasibility, which is often late, so little gets capitalized.' },
      ],
    },

    // ---------------------------------------------------------------- CS6
    {
      title: 'Accounting one-liners',
      items: [
        { kind: 'qa', q: 'Why is D&A added back on the CFS?', a: 'It reduced net income, but the cash left years ago when the asset was bought (shown as CapEx in CFI). The only cash effect today is the tax it saves.' },
        { kind: 'qa', q: 'What is goodwill?', a: 'The amount an acquirer paid above the fair value of the target\'s identifiable net assets (after writing assets up and creating any related DTL). It represents brand, workforce, synergies and other things that cannot be separately recognized.' },
        { kind: 'qa', q: 'Is goodwill amortized?', a: 'Not by US public companies or under IFRS. It is tested for impairment at least once a year and written down if the carrying value exceeds fair value. US private companies may elect to amortize it. Other acquired intangibles with finite lives (customer lists, patents) are amortized.' },
        { kind: 'qa', q: 'LIFO vs. FIFO when prices are rising?', a: 'LIFO expenses the newest, most expensive units first: higher COGS, lower NI, lower taxes, higher cash flow, lower inventory on the BS. FIFO is the reverse: lower COGS, higher NI and taxes, inventory closer to current cost.' },
        { kind: 'qa', q: 'Can every company use LIFO?', a: 'No. IFRS does not allow it. In the US, a company that uses LIFO for taxes must also use it in its financial statements (the LIFO conformity rule).' },
        { kind: 'qa', q: 'What is EBITDA, and why do people use it?', a: '`EBITDA = EBIT + D&A`. It is a rough proxy for operating cash flow that ignores capital structure (interest), tax regime and depreciation policy, so it makes companies easier to compare. Lenders and acquirers use it for leverage and valuation multiples.' },
        { kind: 'qa', q: 'What does EBITDA miss?', a: 'CapEx, working capital needs, taxes and interest. A capital-hungry business can have strong EBITDA and weak free cash flow.' },
        { kind: 'qa', q: 'When do you capitalize a cost instead of expensing it?', a: 'Capitalize when the purchase benefits more than one year (equipment, buildings, acquired software): it goes on the BS and is depreciated or amortized. Expense it when the benefit is used up this period (wages, rent, utilities). Most internal R&D is expensed under US GAAP.' },
        { kind: 'qa', q: 'Why does buying inventory not hit the IS?', a: 'Matching: the cost is expensed through COGS in the period the goods are sold, alongside the revenue they produce.' },
        { kind: 'qa', q: 'How do dividends and buybacks differ on the statements?', a: 'Neither touches the IS. Both are CFF outflows that reduce equity. Dividends reduce retained earnings; buybacks increase treasury stock (a negative equity line) and reduce the share count.' },
        { kind: 'qa', q: 'Can shareholders\' equity be negative?', a: 'Yes: from years of losses, or from dividends and buybacks (often debt-funded) that exceed cumulative earnings. It does not by itself mean the company is distressed.' },
        { kind: 'qa', q: 'Why might cash flow beat net income for years?', a: 'Large non-cash charges (D&A, SBC, amortization of acquired intangibles), growing deferred revenue, or payables that grow faster than receivables and inventory.' },
        { kind: 'qa', q: 'How do CapEx and D&A compare?', a: 'For a steady-state company, maintenance CapEx roughly matches D&A. CapEx well above D&A signals growth investment; CapEx persistently below D&A can mean the asset base is aging.' },
        { kind: 'qa', q: 'With the IS and two balance sheets, can you build the CFS?', a: 'Yes. Start at NI, add back non-cash items from the IS, and turn each BS change (other than cash and the NI part of retained earnings) into a CFS line.' },
        { kind: 'qa', q: 'What are APIC and treasury stock?', a: 'APIC records value received for issued shares above par value (including SBC). Treasury stock records the cost of shares the company bought back, shown as a negative inside equity.' },
        { kind: 'qa', q: 'Where does an asset sale gain go?', a: 'In NI on the IS, then subtracted in CFO because it is non-cash. The full sale proceeds appear in CFI.' },
      ],
    },

    // ---------------------------------------------------------------- CS7
    {
      title: 'Follow-ups and long-tail questions',
      items: [
        { kind: 'qa', q: 'Walk me through a full year from scratch.', a: 'Build the IS to NI. On the CFS start at NI, add back D&A and other non-cash items, adjust for working capital changes, then CapEx in CFI and debt or equity flows in CFF. Ending cash = beginning cash + net change. On the BS, roll forward each line: PP&E + CapEx − D&A, RE + NI − dividends, debt + issued − repaid. Then check that it balances.' },
        { kind: 'qa', q: 'Which CFS lines matter most?', a: 'CFO (the business\'s real cash engine), CapEx (to get free cash flow), the big add-backs (D&A, SBC) and working capital swings that explain CFO vs. NI, then debt issued or repaid, dividends and buybacks to see where cash went.' },
        { kind: 'formula', label: 'EBITDA to CFO (rough bridge)', formula: 'CFO ≈ EBITDA − cash interest − cash taxes − increase in NWC ± other non-cash items', note: 'Then FCF = CFO − CapEx. EBITDA skips every one of those deductions.' },
        { kind: 'qa', q: 'Operating vs. non-operating items?', a: 'Operating items come from the core business (revenue, COGS, SG&A, D&A). Non-operating items do not: interest income and expense, gains or losses on asset sales, equity-method income, FX gains. Strip non-operating and one-time items (restructuring, impairments, litigation) out when you compute EBIT or EBITDA for valuation.' },
        { kind: 'qa', q: 'Sell PP&E with book value 100 for 120, 20% tax?', a: 'IS: gain 20, tax 4, NI +16. CFS: NI +16, subtract the 20 gain in CFO (CFO −4, the tax on the gain), proceeds +120 in CFI. Cash +116. BS: cash +116, PP&E −100 → assets +16; RE +16. Balanced.' },
        { kind: 'qa', q: 'Follow-up: sold for 80 instead?', a: 'Loss 20, tax saving 4, NI −16. CFO: NI −16 + 20 add-back = +4. CFI +80. Cash +84. BS: cash +84, PP&E −100 → assets −16; RE −16.' },
        { kind: 'qa', q: 'Accrued compensation rises by 10, 20% tax?', a: 'Wage expense 10 is booked but unpaid. NI −8. CFS: NI −8, accrued liabilities +10 → cash +2. BS: cash +2; accrued liabilities +10, RE −8 → L + E +2.' },
        { kind: 'qa', q: 'Accounts payable falls by 10?', a: 'Paying suppliers is not an expense (it was expensed earlier). No IS change. CFS: AP down → CFO −10. BS: cash −10, AP −10.' },
        { kind: 'qa', q: 'Cash dividend vs. stock dividend vs. stock split?', a: 'Cash dividend: CFF outflow, cash and RE down. Stock dividend: no cash, no IS, no CFS; value moves from RE to common stock and APIC, total equity unchanged, share count up. Stock split: more shares at a lower price, no change to any total.' },
        { kind: 'qa', q: 'What is noncontrolling (minority) interest?', a: 'Own more than 50% of a subsidiary and you consolidate 100% of its revenue, costs, assets and liabilities. The slice owned by outside shareholders shows up as NCI: on the IS, NI attributable to NCI is subtracted to reach NI to the parent; on the BS, NCI sits inside equity. The CFS starts from consolidated NI, which includes the NCI share. In EV you add NCI.' },
        { kind: 'qa', q: 'Equity-method investment (roughly 20-50% owned)?', a: 'One IS line: your share of the investee\'s NI. It is non-cash, so CFO subtracts it; dividends you receive are the actual cash. On the BS the investment rises by your share of earnings and falls by dividends received.' },
        { kind: 'qa', q: 'Direct vs. indirect cash flow method?', a: 'Direct lists cash received and paid (from customers, to suppliers). Indirect starts at NI and reconciles. Almost every US company uses indirect, and it is what interviews assume.' },
        { kind: 'qa', q: 'Prepaid expenses: asset or expense?', a: 'Asset when paid (cash out, prepaid up, no IS). Expense as it is used up (prepaid down, added back on the CFS like a non-cash expense).' },
        { kind: 'qa', q: 'Where does interest income go?', a: 'IS below EBIT as non-operating income, taxable. It is cash, so no CFS adjustment beyond NI; it sits in CFO under US GAAP.' },
        { kind: 'qa', q: 'Asset write-down of PP&E vs. D&A?', a: 'Same interview template (NI −8, cash +2 on 10 at 20%), but it is a one-time charge you would normally strip out of EBITDA. In practice the tax deduction usually waits until the asset is sold, so cash tax is unchanged now and a DTA appears.' },
        { kind: 'qa', q: 'LIFO reserve?', a: 'FIFO inventory − LIFO inventory. Add it to LIFO inventory to compare with a FIFO company. A rising reserve means LIFO COGS was higher by that change, and so pre-tax income was lower.' },
        { kind: 'qa', q: 'Revenue recognition in one line?', a: 'ASC 606 / IFRS 15: recognize revenue when (or as) control of the promised good or service passes to the customer, at the price the company expects to be entitled to.' },
        { kind: 'qa', q: 'Does 100% bonus depreciation change book D&A?', a: 'No. It only changes the tax return. Book D&A stays on the GAAP schedule, cash taxes fall, and a DTL builds up.' },
        { kind: 'qa', q: 'Why might an interviewer ask for EBITDAR?', a: 'Airlines, retailers and restaurants with large leases. Adding back rent (and treating leases as debt) puts US GAAP operating-lease companies, IFRS companies and asset owners on the same footing.' },
      ],
    },
  ],

  sources: [
    { name: 'Mergers & Inquisitions: Lease Accounting (operating vs. finance leases, IFRS 16 vs. ASC 842)', url: 'https://mergersandinquisitions.com/lease-accounting/' },
    { name: 'Wall Street Prep: Accounting Interview Questions', url: 'https://www.wallstreetprep.com/knowledge/accounting-interview-questions/' },
    { name: 'Deloitte DART: Statement of Cash Flows Roadmap, 7.6 Leases', url: 'https://dart.deloitte.com/USDART/home/codification/presentation/asc230-10/roadmap-statement-cash-flow/chapter-7-common-issues-related-cash/7-6-leases' },
    { name: 'Deloitte DART: Goodwill Roadmap, quantitative impairment test', url: 'https://dart.deloitte.com/USDART/home/codification/assets/asc350-20/goodwill/chapter-2-subsequent-accounting-for-goodwill/2-4-quantitative-assessment-step-1' },
    { name: 'IFRS Foundation: IAS 2 Inventories', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
    { name: 'Corporate Finance Institute: Lease Accounting', url: 'https://corporatefinanceinstitute.com/resources/accounting/lease-accounting' },
  ],
}
