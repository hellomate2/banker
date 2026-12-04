import type { Module } from '../types'

export const module2: Module = {
  id: 'ev-equity',
  number: 2,
  title: 'Enterprise Value vs. Equity Value',
  shortTitle: 'EV vs. Equity',
  tagline: 'Two prices for the same company: what the owners\' slice is worth, and what the whole business costs. Every multiple, comp and deal model starts by getting this bridge right.',
  overview: [
    'Before you can value anything, you need to know what you are pricing. Interviewers test this early because every later topic (trading comps, DCFs, merger models, LBOs) assumes you can move between equity value and enterprise value without thinking.',
    'The core idea fits on a napkin: a house is worth the same no matter how big the mortgage is, but the owner\'s stake changes a lot. Enterprise value is the house. Equity value is the owner\'s stake. The bridge between them is every other claim on the house, minus any cash sitting inside it.',
    'The questions get hard fast once twists arrive: options in tranches, a convertible that flips from debt to shares, leases under two accounting systems, a debt-funded buyback, a company with negative EV. Lessons 2, 4 and 6 use the **EV Bridge sandbox**. Move the sliders until you can predict the waterfall before it redraws.',
  ],
  lessons: [
    // ------------------------------------------------------------------ L1
    {
      id: 'house-intuition',
      title: 'The house and the mortgage',
      minutes: 11,
      hook: 'When you buy a company, the stock price is only part of the bill. Enterprise value is the whole bill.',
      intuition: [
        'Read a WSJ deal headline and you will often see two numbers: "the deal values the company at $10 billion including debt" and a lower per-share figure. Those are the two values in this module. Bankers need both because they answer different questions.',
        'Equity value answers: what are the **owners\' shares** worth? For a public company that is simply share price times shares. It is what you would pay to buy every share from every shareholder.',
        'Enterprise value answers: what is the **operating business** worth to everyone who funded it? Shareholders are one group. Lenders and preferred holders also have claims, and a buyer who takes over the company has to deal with them too.',
        'Cash sits on the other side. If you buy a company with $100 of cash in the bank, you get that cash back the moment you own it, so the business really cost you $100 less. That is why cash is subtracted.',
        'The point of enterprise value is comparability. Two companies with identical stores, customers and profits should be worth the same as businesses, even if one is funded with debt and the other is not. EV gives them the same price. Equity value does not.',
      ],
      analogy: {
        title: 'Buying a house with a mortgage',
        body: [
          'A house is worth `$500k`. The owner has a `$400k` mortgage, so her stake (her equity) is `$100k`. If you buy the house, you pay her `$100k` and take on or pay off the `$400k` loan. Your all-in cost is `$500k`, the value of the house itself.',
          'Now suppose the seller leaves `$20k` of cash in a safe in the basement, and it comes with the house. You effectively paid `$480k` for the house. The house is enterprise value, her stake is equity value, the mortgage is debt, and the safe is cash.',
          'Notice what does not change: the house is worth `$500k` whether the mortgage is `$400k` or zero. Only the owner\'s slice moves. That is the sense in which enterprise value is **capital-structure neutral**.',
        ],
      },
      terms: [
        { term: 'Equity Value (Market Capitalization)', definition: 'The value of the company that belongs to common shareholders. For a public company: `share price × diluted shares outstanding`.' },
        { term: 'Enterprise Value (EV, or TEV)', definition: 'The value of the core operating business to all capital providers (common equity, debt, preferred, noncontrolling interests), net of cash and other non-operating assets.' },
        { term: 'Net Debt', definition: '`Total debt − cash and cash equivalents`. The simplest bridge is `EV = Equity Value + Net Debt`.' },
        { term: 'Capital structure', definition: 'The mix of debt, preferred and common equity used to fund the company. EV is designed so this mix does not change the answer.' },
        { term: 'Shareholders\' equity (book value)', definition: 'The accounting equity on the balance sheet: assets minus liabilities. Different from equity value, which is a market price. Book equity can be negative (years of losses or heavy buybacks) while market equity value stays positive.' },
        { term: 'Non-operating asset', definition: 'Something the company owns that does not help produce its revenue and EBITDA (excess cash, financial investments, stakes in other companies). Removed when calculating EV.' },
      ],
      worked: [
        {
          title: 'The house, formalized',
          setup: 'House value `$500k`. Mortgage `$400k`. Cash left in the house `$20k`.',
          steps: [
            { label: 'Owner\'s equity in the house (the "equity value")', math: '500 − 400 = 100' },
            { label: 'Rebuild the total cost from the owner\'s stake: add the mortgage', math: '100 + 400 = 500' },
            { label: 'Subtract the cash that comes with the house', math: '500 − 20 = 480', note: 'You receive the $20k the moment you own the house.' },
            { label: 'Net cost of the house itself (the "enterprise value")', math: 'EV = 480' },
          ],
          takeaway: 'Equity value is one slice of the house. Enterprise value is the whole house, net of the cash that comes with it.',
        },
        {
          title: 'A simple company',
          setup: 'Share price `$20`, `50m` shares. Debt `$400m`. Cash `$100m`. No other claims.',
          steps: [
            { label: 'Equity value', math: '20 × 50 = 1,000' },
            { label: 'Add debt (lenders\' claim on the business)', math: '1,000 + 400 = 1,400' },
            { label: 'Subtract cash (the buyer gets it back)', math: '1,400 − 100 = 1,300' },
            { label: 'Enterprise value', math: 'EV = 1,300' },
          ],
          takeaway: 'A buyer paying `$1,000m` for the shares really takes on a `$1,300m` business: `$400m` of debt to deal with, minus `$100m` of cash it inherits.',
        },
        {
          title: 'When equity value is bigger than EV',
          setup: 'Market cap `$1,000m`, debt `$100m`, cash `$300m`.',
          steps: [
            { label: 'Net debt', math: '100 − 300 = −200 (net cash)' },
            { label: 'Enterprise value', math: '1,000 + (−200) = 800' },
          ],
          takeaway: 'If a company holds more cash than debt, EV is **below** equity value. Cash-rich tech companies are the classic case.',
        },
      ],
      keyPoints: [
        'Equity value = owners\' slice. EV = the operating business, to all capital providers, net of cash.',
        'Simplest bridge: `EV = Equity Value + Debt − Cash`.',
        'EV is the price of the house. The mortgage size changes the owner\'s stake, not the house.',
        'Net cash company: EV < equity value. Net debt company: EV > equity value.',
      ],
    },

    // ------------------------------------------------------------------ L2
    {
      id: 'ev-bridge',
      title: 'The full EV bridge, item by item',
      minutes: 14,
      hook: 'Every line in the bridge has a reason. Interviewers rarely ask for the formula; they ask why one item is in it.',
      intuition: [
        'The full bridge looks long, but it only has two kinds of items. You **add** the claims of every investor group other than common shareholders. You **subtract** assets that do not belong to the operating business.',
        '**Debt** is added because lenders have a claim on the business ahead of shareholders. A buyer has to repay or assume it, and the business\'s EBITDA is what services it.',
        '**Preferred stock** is added for the same reason. Preferred holders get fixed dividends and get paid before common holders. Economically it behaves like debt, and its value is not in the share price of the common stock.',
        '**Noncontrolling interest (NCI)** is the subtle one. If a parent owns 80% of a subsidiary, accounting rules make it report 100% of that subsidiary\'s revenue and EBITDA. The parent\'s market cap only reflects its 80% stake. Adding the other 20% (the NCI) makes the numerator match the 100% already in the denominator.',
        '**Cash** is subtracted because it is non-operating. Cash does not produce EBITDA, and a buyer gets it back immediately. Receivables, inventory and machines are different: they are needed to produce EBITDA, so they are part of what EV values.',
      ],
      analogy: {
        title: 'What a buyer actually writes checks for',
        body: [
          'Think of a takeover. The acquirer buys every common share. Most debt has change-of-control clauses, so it has to be refinanced. Preferred is usually redeemed. The minority owners of a subsidiary either get bought out or stay on as partners with a claim.',
          'Then the acquirer opens the target\'s bank account and finds cash it now owns. Total checks written, minus cash found, is enterprise value. That is why EV is often called the **takeover value**.',
        ],
      },
      terms: [
        { term: 'Total debt', definition: 'Short-term and long-term debt, including the current portion, bonds, loans, revolver draws and finance (capital) leases. Usually taken at book value unless the debt trades far from par.' },
        { term: 'Preferred stock', definition: 'Equity with a fixed dividend and priority over common in a liquidation. Added in the bridge. Convertible preferred that is in the money is treated as shares instead.' },
        { term: 'Noncontrolling interest (NCI, minority interest)', definition: 'The share of a consolidated subsidiary owned by outsiders. Shown in equity on the balance sheet. Added in the bridge because EBITDA includes 100% of the subsidiary.' },
        { term: 'Cash and cash equivalents', definition: 'Cash plus short-term, liquid investments (Treasury bills, money market funds). Subtracted. Some analysts subtract only excess cash above an operating minimum.' },
        { term: 'Book vs. market value', definition: 'Equity uses market value (share price). Other bridge items usually use balance sheet values because market values are hard to observe and normally close to book.' },
      ],
      worked: [
        {
          title: 'The full bridge',
          setup: 'Share price `$30`, `80m` diluted shares. Debt `$600m`, preferred `$150m`, NCI `$100m`, cash `$250m`. EBITDA `$300m`.',
          steps: [
            { label: 'Equity value', math: '30 × 80 = 2,400' },
            { label: 'Add debt', math: '2,400 + 600 = 3,000' },
            { label: 'Add preferred stock', math: '3,000 + 150 = 3,150' },
            { label: 'Add noncontrolling interest', math: '3,150 + 100 = 3,250' },
            { label: 'Subtract cash', math: '3,250 − 250 = 3,000' },
            { label: 'EV / EBITDA', math: '3,000 ÷ 300 = 10.0x' },
          ],
          takeaway: '`EV = Equity Value + Debt + Preferred + NCI − Cash`. Say it in that order every time.',
        },
        {
          title: 'Why NCI has to be added',
          setup: 'Parent owns `80%` of Sub. Parent\'s own business has EBITDA `$100m`; Sub has EBITDA `$50m`. Sub\'s equity is worth `$200m` in total, so the outside `20%` stake is worth `$40m`.',
          steps: [
            { label: 'Consolidated EBITDA: the parent reports 100% of Sub', math: '100 + 50 = 150' },
            { label: 'Parent\'s market cap only includes its 80% of Sub', math: '80% × 200 = 160 of Sub value inside market cap' },
            { label: 'Value of Sub missing from the numerator', math: '20% × 200 = 40 = NCI' },
            { label: 'Add NCI so the numerator covers 100% of Sub, like the denominator', math: 'EV includes +{+40}' },
          ],
          takeaway: 'NCI is added because the denominator (EBITDA) already includes 100% of the subsidiary. Match numerator to denominator.',
        },
      ],
      sandbox: 'ev-bridge',
      sandboxPrompt: 'Start at the defaults and confirm EV is $3,250m at 8.1x EBITDA. Drag Cash from $300m to $800m: EV falls by exactly $500m while equity value does not move. Then raise Noncontrolling interest from $50m to $150m and watch EV rise by $100m, again with no change to equity value.',
      keyPoints: [
        'Add other investors\' claims: debt, preferred, NCI. Subtract non-operating assets: cash first.',
        'NCI is added because consolidated EBITDA includes 100% of the subsidiary.',
        'Cash is subtracted because it does not produce EBITDA and the buyer gets it back. AR, inventory and PP&E stay in because they do produce EBITDA.',
        'Equity at market value; other items usually at book value.',
      ],
    },

    // ------------------------------------------------------------------ L3
    {
      id: 'bridge-gray-areas',
      title: 'Gray areas: investments, leases, pensions, NOLs',
      minutes: 14,
      hook: 'The basic bridge gets you hired. Knowing which items are debated, and why, is what impresses at a Superday.',
      intuition: [
        'Once you have the logic (add other claims, subtract non-operating assets), every unusual item becomes a two-question test. Is it a claim on the business that ranks alongside debt? Then add it. Is it an asset that does not produce EBITDA? Then subtract it.',
        '**Equity investments** (stakes of roughly 20 to 50% in other companies, called associates) fail the EBITDA test. The company does not consolidate them, so their revenue and EBITDA are not in its EBITDA. Their value is inside the share price, though, so you subtract them.',
        '**Unfunded pensions** are a promise to pay former employees with money the company has not set aside. That behaves like debt, so many banks add the deficit, often after tax because pension contributions are usually tax-deductible.',
        '**Net operating losses (NOLs)** are past losses that will shield future taxable income. They are a valuable asset that is not part of EBITDA, so some analysts subtract their tax value. Many skip it because the value is uncertain and depends on future profits.',
        '**Operating leases** depend on accounting rules. Under US GAAP (ASC 842), operating lease cost is still one rent-like line above EBITDA. Under IFRS 16, nearly all leases are split into depreciation and interest, both below EBITDA. If EBITDA is already "before rent", the lease liability belongs in EV. If it is after rent, it does not.',
      ],
      analogy: {
        title: 'Real-world anchor: why airlines and retailers make this messy',
        body: [
          'Retailers and airlines lease huge numbers of stores and planes. For those companies the lease liability can be large relative to their financial debt, so the treatment choice moves the multiple a lot.',
          'When you comp a US retailer against a European one, the European company\'s EBITDA already excludes the lease cost under IFRS 16. If you put its EBITDA next to a US peer\'s and leave the lease liability out of its EV, the European company looks cheaper for purely accounting reasons. Check what your data provider does: some add lease liabilities to EV automatically, some do not.',
        ],
      },
      terms: [
        { term: 'Equity-method investment (associate)', definition: 'A minority stake with significant influence, typically 20 to 50%. Not consolidated, so its EBITDA is excluded. Subtracted in the bridge.' },
        { term: 'ASC 842 (US GAAP)', definition: 'Leasing standard. Operating leases sit on the balance sheet as a right-of-use asset and lease liability, but the income statement shows a single straight-line lease cost above EBITDA. Finance leases are split into depreciation and interest.' },
        { term: 'IFRS 16', definition: 'International leasing standard. Almost all leases are treated like finance leases: depreciation plus interest, both below EBITDA. EBITDA is effectively before rent.' },
        { term: 'EBITDAR', definition: 'EBITDA before rent. Pairs with EV that includes lease liabilities. Common in retail, restaurants and airlines.' },
        { term: 'Unfunded pension', definition: 'Pension obligation minus plan assets. Treated as a debt-like item, often tax-effected.' },
        { term: 'NOL (net operating loss)', definition: 'Past tax losses that offset future taxable income. Its value (ideally discounted) is sometimes subtracted as a non-operating asset.' },
      ],
      worked: [
        {
          title: 'Subtracting an equity investment',
          setup: 'Market cap `$1,000m`, debt `$300m`, cash `$100m`. The company owns `25%` of an associate, carried at `$150m`. EBITDA `$150m` (excludes the associate).',
          steps: [
            { label: 'Basic bridge', math: '1,000 + 300 − 100 = 1,200' },
            { label: 'Subtract the equity investment (not in EBITDA)', math: '1,200 − 150 = 1,050' },
            { label: 'Correct EV / EBITDA', math: '1,050 ÷ 150 = 7.0x' },
            { label: 'If you forgot the investment', math: '1,200 ÷ 150 = 8.0x', note: 'The numerator would include value the denominator never sees.' },
          ],
          takeaway: 'If an asset\'s earnings are not in EBITDA, its value should not be in EV.',
        },
        {
          title: 'Pensions and NOLs',
          setup: 'Market cap `$2,000m`, debt `$500m`, cash `$200m`. Unfunded pension `$200m`. NOLs `$400m`. Tax rate `25%`.',
          steps: [
            { label: 'Basic bridge', math: '2,000 + 500 − 200 = 2,300' },
            { label: 'After-tax pension deficit (contributions are deductible)', math: '200 × (1 − 25%) = 150' },
            { label: 'Add the pension as a debt-like item', math: '2,300 + 150 = 2,450' },
            { label: 'Tax value of the NOLs (undiscounted, for simplicity)', math: '400 × 25% = 100' },
            { label: 'Subtract the NOL value', math: '2,450 − 100 = 2,350' },
          ],
          takeaway: 'Gray-area items move EV, so state your convention out loud: "I\'d add the after-tax pension deficit and would only subtract NOLs if they are likely to be used."',
        },
        {
          title: 'Leases under US GAAP vs. IFRS',
          setup: 'Two identical retailers. EBITDA before rent `$500m`, rent `$100m`, lease liability `$800m`. EV excluding leases `$4,000m` for both. One reports under US GAAP, one under IFRS 16.',
          steps: [
            { label: 'US GAAP: rent stays above EBITDA', math: 'EBITDA = 500 − 100 = 400' },
            { label: 'US GAAP multiple, leases excluded from EV', math: '4,000 ÷ 400 = 10.0x' },
            { label: 'IFRS: rent becomes depreciation + interest, below EBITDA', math: 'EBITDA = 500' },
            { label: 'Naive IFRS multiple (mismatch)', math: '4,000 ÷ 500 = 8.0x', note: 'Looks cheaper, but only because of accounting.' },
            { label: 'Fix: add the lease liability to EV for the IFRS company', math: '(4,000 + 800) ÷ 500 = 9.6x' },
            { label: 'Put the US company on the same basis: EV with leases / EBITDAR', math: '(4,000 + 800) ÷ (400 + 100) = 9.6x  ✓' },
          ],
          takeaway: 'Pick one basis and apply it to every company: EV without leases over post-rent EBITDA, or EV with leases over EBITDAR or IFRS EBITDA.',
        },
      ],
      keyPoints: [
        'Two tests: is it a claim like debt (add)? Is it an asset outside EBITDA (subtract)?',
        'Subtract equity investments / associates: their earnings are not in EBITDA.',
        'Unfunded pensions: debt-like, often added after tax. NOLs: debated, subtract only if likely to be used.',
        'US GAAP operating lease cost is above EBITDA, so exclude leases from EV. IFRS 16 EBITDA is pre-rent, so include them.',
        'Finance leases are always debt.',
      ],
    },

    // ------------------------------------------------------------------ L4
    {
      id: 'diluted-shares',
      title: 'Diluted shares: options, RSUs, convertibles',
      minutes: 15,
      hook: 'Equity value uses every share that could exist, not just the ones that do today. Getting the count wrong shifts every number downstream.',
      intuition: [
        'If employees hold options to buy stock at $15 and the stock trades at $25, those options are going to be exercised. A buyer of the company has to pay those holders too. So the share count you multiply by the price should include them.',
        'But exercise also brings cash in: each holder pays the $15 strike. The **treasury stock method** assumes the company uses that cash to buy back shares at today\'s price. Only the **net** new shares count.',
        'Options that are **out of the money** (strike above the share price) are ignored. Nobody pays $40 for a $25 stock. When options come in several batches with different strikes, you handle each tranche separately.',
        '**RSUs** (restricted stock units) have no strike. They are simply shares employees will receive, so all of them count.',
        '**Convertible bonds** are debt that can be swapped for shares at a fixed conversion price. If the stock is above the conversion price, holders will convert, so you count the new shares and remove the bond from debt. If the stock is below it, the bond stays as debt. It is one or the other, never both.',
      ],
      analogy: {
        title: 'Why the buyback assumption makes sense',
        body: [
          'Picture 10 employees each holding an option to buy one share at `$15` when the stock is `$25`. If they all exercise, the company gets `$150` and issues 10 shares. With that `$150`, it could buy back 6 shares at `$25`.',
          'Net effect: 4 new shares. The other 6 are economically "paid for" by the strike cash. Those 4 net shares are exactly the value transfer to option holders: `4 × $25 = $100`, which equals the intrinsic value `10 × ($25 − $15)`.',
        ],
      },
      terms: [
        { term: 'Basic shares', definition: 'Shares actually outstanding today, from the latest 10-Q or 10-K cover page.' },
        { term: 'Diluted shares', definition: 'Basic shares plus net new shares from in-the-money options and warrants, RSUs, and in-the-money convertibles. Used for equity value.' },
        { term: 'Treasury Stock Method (TSM)', definition: '`Net new shares = Options − (Options × Strike) ÷ Share price`, for in-the-money options only, tranche by tranche.' },
        { term: 'In the money (ITM) / out of the money (OTM)', definition: 'An option is ITM when share price > strike. A convertible is ITM when share price > conversion price.' },
        { term: 'PSUs (performance share units)', definition: 'RSUs that pay out only if targets (TSR, EPS, revenue) are hit, often between 0% and 200% of a target number. Usually counted at target or at the expected payout. State which.' },
        { term: 'If-converted method', definition: 'For an ITM convertible: add `Face value ÷ Conversion price` shares and remove the bond from debt.' },
        { term: 'Net share settlement', definition: 'A convertible feature where the company pays the principal in cash and only the excess conversion value in shares. Fewer new shares, but the principal stays a debt-like claim.' },
      ],
      worked: [
        {
          title: 'Treasury stock method with three tranches',
          setup: 'Share price `$50`. Basic shares `100m`. Options: Tranche A `5m` at `$20`, Tranche B `3m` at `$40`, Tranche C `2m` at `$60`. RSUs `1m`.',
          steps: [
            { label: 'Tranche A: ITM. Proceeds and shares repurchased', math: '5 × 20 = 100  →  100 ÷ 50 = 2.0' },
            { label: 'Tranche A net shares', math: '5 − 2.0 = 3.0' },
            { label: 'Tranche B: ITM. Proceeds and shares repurchased', math: '3 × 40 = 120  →  120 ÷ 50 = 2.4' },
            { label: 'Tranche B net shares', math: '3 − 2.4 = 0.6' },
            { label: 'Tranche C: strike $60 > price $50, OTM', math: '0', note: 'Nobody exercises an option to overpay.' },
            { label: 'Add RSUs (no strike, all count)', math: '3.0 + 0.6 + 0 + 1.0 = 4.6' },
            { label: 'Diluted shares and equity value', math: '100 + 4.6 = 104.6  →  104.6 × 50 = 5,230' },
          ],
          takeaway: 'Run TSM tranche by tranche and drop the OTM tranches. Diluted equity value here is `$5,230m`, versus `$5,000m` on basic shares.',
        },
        {
          title: 'Convertible bond: in vs. out of the money',
          setup: 'Convertible bond, `$300m` face value, conversion price `$25`, so it converts into `300 ÷ 25 = 12m` shares.',
          steps: [
            { label: 'Share price $50: conversion value vs. face', math: '12 × 50 = 600 > 300  →  ITM' },
            { label: 'If-converted: add shares, remove the bond from debt', math: '+12m shares, debt −300' },
            { label: 'Share price $20: conversion value vs. face', math: '12 × 20 = 240 < 300  →  OTM' },
            { label: 'Keep it as debt, no new shares', math: '+0 shares, debt stays 300' },
          ],
          takeaway: 'An ITM convertible is counted as shares, an OTM convertible as debt. Counting it both ways double-counts the same claim.',
        },
        {
          title: 'Net share settlement nuance',
          setup: 'Same `$300m` convertible, `12m` conversion shares, share price `$50`, but the indenture requires net share settlement.',
          steps: [
            { label: 'Conversion value', math: '12 × 50 = 600' },
            { label: 'Principal paid in cash', math: '300' },
            { label: 'Excess value paid in shares', math: '600 − 300 = 300  →  300 ÷ 50 = 6m shares' },
            { label: 'Bridge treatment', math: '+6m diluted shares; the 300 principal stays as debt' },
          ],
          takeaway: 'Net share settlement halves the dilution here (`6m` vs. `12m` shares), and the cash principal stays a claim in the bridge.',
        },
      ],
      sandbox: 'ev-bridge',
      sandboxPrompt: 'From the defaults (price $25, 10m options at $15, $200m convert at $20), confirm diluted shares of 116m: 4m net from options, 2m RSUs, 10m from the convert. Now drag share price down one dollar at a time. At $20 the convert flips to debt (the sandbox counts it as shares only when price is strictly above conversion price): diluted shares drop from about 114.9m to 104.5m, 10m from the convert and the rest from fewer net option shares, and the debt bar jumps by $200m. At $15 the options go out of the money too.',
      keyPoints: [
        'Use diluted shares for equity value. Basic shares understate what a buyer must pay.',
        'TSM: only ITM options, tranche by tranche. `Net = n − (n × K) ÷ P`.',
        'RSUs count in full. OTM options and warrants count as zero.',
        'Convertible: ITM means shares (remove from debt). OTM means debt. Never both.',
        'Net share settlement: principal in cash (stays debt-like), only the excess in shares.',
      ],
    },

    // ------------------------------------------------------------------ L5
    {
      id: 'matching-multiples',
      title: 'Matching multiples to the right value',
      minutes: 12,
      hook: 'A multiple is only meaningful if the top and bottom describe the same group of investors.',
      intuition: [
        'A valuation multiple is a price per unit of something, like price per square foot for a house. The rule is that the price and the unit must belong to the same people.',
        '**EBITDA** is earned before any interest is paid. It is the pool of cash profit available to lenders, preferred holders and shareholders together. So it pairs with **enterprise value**, which is the value to all of them.',
        '**Net income** is what is left after lenders get their interest (and after preferred dividends, if you use income to common). It belongs only to common shareholders, so it pairs with **equity value**. That pairing is the P/E ratio.',
        'Mixing them produces nonsense. EV / Net Income puts all investors\' value over the shareholders\' slice of profit. Equity Value / EBITDA puts the shareholders\' slice over everyone\'s profit. Both make highly levered companies look either far too expensive or far too cheap.',
        'A quick test: does the metric come **before or after interest expense**? Before interest, use EV. After interest, use equity value.',
      ],
      terms: [
        { term: 'EV multiples', definition: 'EV / Revenue, EV / EBITDA, EV / EBIT, EV / (EBITDA − CapEx), EV / Unlevered FCF. Denominators before interest.' },
        { term: 'Equity multiples', definition: 'P/E (Equity Value / Net Income, or Price / EPS), Price / Book, Equity Value / Levered FCF. Denominators after interest.' },
        { term: 'Mismatch', definition: 'Pairing an after-interest metric with EV, or a before-interest metric with equity value. Makes leverage distort the multiple.' },
        { term: 'Consistency rule', definition: 'Whatever is in the denominator must be reflected in the numerator. 100% of a subsidiary\'s EBITDA means NCI in EV; no associate EBITDA means subtract the investment.' },
      ],
      worked: [
        {
          title: 'Two identical businesses, different debt',
          setup: 'Companies A and B each have EBITDA `$100m`, D&A `$20m`, EV `$1,000m`, tax `25%`. A has no debt. B has `$500m` of debt at `8%`. Ignore cash.',
          steps: [
            { label: 'Equity values', math: 'A: 1,000 − 0 = 1,000   B: 1,000 − 500 = 500' },
            { label: 'EBIT for both', math: '100 − 20 = 80' },
            { label: 'Net income A', math: '80 × (1 − 25%) = 60' },
            { label: 'Net income B: interest first', math: '80 − (500 × 8%) = 40  →  40 × 75% = 30' },
            { label: 'EV / EBITDA (correct pairing)', math: 'A: 1,000 ÷ 100 = 10.0x   B: 10.0x' },
            { label: 'Equity Value / EBITDA (mismatch)', math: 'A: 1,000 ÷ 100 = 10.0x   B: 500 ÷ 100 = 5.0x' },
            { label: 'EV / Net Income (mismatch)', math: 'A: 1,000 ÷ 60 = 16.7x   B: 1,000 ÷ 30 = 33.3x' },
          ],
          takeaway: 'The correct EV / EBITDA shows two identical businesses at the same price. Each mismatch makes B look either half price or twice as expensive for no operating reason.',
        },
      ],
      keyPoints: [
        'Before interest (Revenue, EBITDA, EBIT, unlevered FCF): pair with EV.',
        'After interest (Net Income, EPS, levered FCF, book equity): pair with equity value.',
        'EV / Net Income and Equity Value / EBITDA are mismatches.',
        'EV with leases pairs with EBITDAR (or IFRS EBITDA). EV without leases pairs with post-rent EBITDA.',
        'Every bridge item exists to keep the numerator consistent with the denominator.',
      ],
    },

    // ------------------------------------------------------------------ L6
    {
      id: 'transactions-edge-cases',
      title: 'Transactions and edge cases',
      minutes: 13,
      hook: '"The company raises $100 of debt. What happens to EV?" is a five-second question that sinks people who memorized the formula instead of the logic.',
      intuition: [
        'Two rules answer almost every "what happens to EV" question. **Equity value changes when common shareholders\' equity changes.** **EV changes only when the operating business changes.** Pure financing moves leave EV alone.',
        'Issue shares for cash: shareholders put in $100, equity value rises $100, cash rises $100. In the bridge, the extra equity and the extra cash cancel. EV is flat.',
        'Issue debt and hold the cash: debt up $100, cash up $100, they cancel. Equity value and EV are both flat. Pay a dividend: cash goes out, the share price drops by about the dividend, equity value falls, EV stays the same.',
        'EV moves when operating assets move. Spend $100 of cash on a factory and cash falls while equity value (mechanically) stays put, so EV rises by $100. The money moved from a non-operating asset into the business.',
        'Acquisitions are the twist interviewers love. Buying a company swaps cash, new debt or new shares for an operating business, so EV rises by the **target\'s EV** (the price paid for its equity plus any debt you assume) however you pay. Equity value only rises if you pay in stock.',
        'Share price moves are simpler than people think. If the stock rises `$1` on `100m` shares, equity value rises `$100m` and so does EV, because the bridge items did not move. The only wrinkle is dilution: a higher price can push more options and converts into the money.',
        'Edge cases follow from the formula. **Equity value** of a public company cannot be negative: share price and share count are both at least zero. **EV can be negative** when cash exceeds equity value plus debt. The market is usually saying it expects the company to burn through that cash.',
      ],
      analogy: {
        title: 'Back to the house',
        body: [
          'Refinancing your mortgage and leaving the extra loan proceeds in the safe does not change what the house is worth. Building an extension does.',
          'Taking cash out of the safe to pay yourself (a dividend) shrinks your equity and the safe by the same amount. The house is untouched.',
        ],
      },
      terms: [
        { term: 'Capital-structure neutral', definition: 'In theory, EV does not depend on how the company is financed. In practice, tax shields, distress costs and fees mean it is approximately, not exactly, neutral.' },
        { term: 'Negative enterprise value', definition: 'Cash exceeds equity value plus debt and other claims. Seen in cash-burning or distressed companies, and sometimes biotechs.' },
        { term: 'Implied vs. current value', definition: 'Current EV and equity value come from today\'s market price. Implied values come from your own valuation (DCF, comps). An implied equity value can be negative; a per-share price is floored at zero because of limited liability.' },
      ],
      worked: [
        {
          title: 'Six transactions, one starting point',
          setup: 'Equity value `$1,000m`, debt `$300m`, cash `$100m`. EV = `1,000 + 300 − 100 = 1,200`. Each case starts from here.',
          steps: [
            { label: 'Issue $100 of new shares, keep the cash', math: 'Equity 1,100, cash 200  →  1,100 + 300 − 200 = 1,200' },
            { label: 'Issue $100 of debt, keep the cash', math: 'Debt 400, cash 200  →  1,000 + 400 − 200 = 1,200' },
            { label: 'Pay a $50 dividend', math: 'Equity 950, cash 50  →  950 + 300 − 50 = 1,200' },
            { label: 'Issue $100 of debt, use it to buy back $100 of stock', math: 'Equity 900, debt 400  →  900 + 400 − 100 = 1,200' },
            { label: 'Spend $100 of cash on PP&E', math: 'Equity 1,000, cash 0  →  1,000 + 300 − 0 = +{1,300}', note: 'Cash became an operating asset, so EV rises.' },
            { label: 'Issue $100 of stock to buy a company with no debt or cash', math: 'Equity 1,100, cash 100  →  1,100 + 300 − 100 = +{1,300}', note: 'New operating business, paid in shares: equity value and EV both rise 100.' },
          ],
          takeaway: 'Financing and payouts move equity value and the bridge items in offsetting ways. Only a change in operating assets moves EV.',
        },
        {
          title: 'Negative EV',
          setup: 'A biotech has market cap `$200m`, no debt, cash `$350m`.',
          steps: [
            { label: 'Enterprise value', math: '200 + 0 − 350 = −150' },
            { label: 'What the market is implying', math: 'Operating business valued at −150' },
          ],
          takeaway: 'Negative EV means the market expects the operating business to destroy value, typically by burning the cash on trials or losses, or that the cash is not really available to shareholders.',
        },
      ],
      sandbox: 'ev-bridge',
      sandboxPrompt: 'Set share price to $10 and Cash to $2,000m. Both the options and the convert go out of the money, so diluted shares fall to 102m, equity value is $1,020m, debt is $700m, and EV turns negative (about −$130m). Then drag Debt up by $500m and Cash up by $500m together: that is a debt raise held as cash, and EV does not move.',
      keyPoints: [
        'Equity value changes when common equity changes. EV changes only when operating assets change.',
        'Issuing shares, issuing debt, paying dividends, debt-funded buybacks: EV mechanically unchanged.',
        'Buying operating assets with cash raises EV.',
        'Acquiring a company raises EV by the target\'s EV however it is paid for. Equity value rises only in a stock deal.',
        'Share price up `$1` on `100m` shares: equity value and EV both up about `$100m` (more if new options or converts move into the money).',
        'Public-company equity value cannot be negative. EV can, when cash exceeds the value of all claims. Book equity can also be negative; market equity cannot.',
        'In practice EV is only approximately capital-structure neutral: taxes, distress risk and fees matter.',
      ],
    },
  ],

  questions: [
    // ------------------------------------------------------------------ EASY
    {
      id: 'e1',
      kind: 'easy',
      lessonId: 'house-intuition',
      prompt: 'What is the difference between enterprise value and equity value?',
      answer: [
        '**Equity value** is the value of the company to common shareholders only. For a public company it is share price times diluted shares.',
        '**Enterprise value** is the value of the core operating business to all capital providers (common equity, debt, preferred, noncontrolling interests), net of cash and other non-operating assets.',
        'You get from one to the other with the bridge: `EV = Equity Value + Debt + Preferred + NCI − Cash`. EV is capital-structure neutral, so it is the better basis for comparing companies with different amounts of debt. Equity value can exceed EV when a company has more cash than debt.',
      ],
      script:
        'Equity value is what the company is worth to common shareholders, which for a public company is share price times diluted shares. Enterprise value is what the core operating business is worth to everyone who funded it: shareholders, lenders, preferred holders and minority owners, net of cash. To get from equity value to enterprise value you add debt, preferred stock and noncontrolling interest and subtract cash. Because EV doesn\'t depend on the financing mix, it\'s the better number for comparing companies.',
    },
    {
      id: 'e2',
      kind: 'easy',
      lessonId: 'ev-bridge',
      prompt: 'How do you get from equity value to enterprise value? Why each item?',
      answer: [
        'Start with diluted equity value. **Add debt**, because lenders have a claim on the business that a buyer must repay or assume. **Add preferred stock**, a senior, debt-like claim not captured in the common share price. **Add noncontrolling interest**, because consolidated EBITDA includes 100% of majority-owned subsidiaries.',
        '**Subtract cash** and other non-operating assets (such as equity investments), because they do not generate EBITDA and a buyer effectively gets them back.',
        'Depending on the bank and the company, you may also add unfunded pensions and operating leases, and subtract NOLs.',
      ],
      script:
        'You start with diluted equity value and add the claims of every other investor group: debt, preferred stock and noncontrolling interest. Debt and preferred are senior claims a buyer has to pay off, and noncontrolling interest is added because the company consolidates 100 percent of its subsidiaries\' EBITDA even though it doesn\'t own all of them. Then you subtract cash and other non-operating assets like equity investments, because they don\'t produce operating income and the buyer gets them back. Some banks also adjust for pensions, leases and NOLs.',
    },
    {
      id: 'e3',
      kind: 'easy',
      lessonId: 'ev-bridge',
      prompt: 'Why do you subtract cash in the EV calculation, but not other assets like receivables or PP&E?',
      answer: [
        'Cash is a **non-operating** asset. It does not help produce revenue or EBITDA, and a buyer who acquires the company gets the cash immediately, which reduces the effective purchase price.',
        'Receivables, inventory and PP&E are **operating** assets. They are needed to generate the EBITDA you are valuing, so they are part of the business EV measures. Removing them would be like valuing a factory without its machines.',
        'Nuance: some analysts subtract only excess cash, keeping a minimum operating balance, and trapped or restricted cash may deserve a haircut.',
      ],
      script:
        'Cash is subtracted because it\'s a non-operating asset. It doesn\'t produce the revenue or EBITDA we\'re valuing, and a buyer effectively gets it back as soon as the deal closes, so it lowers the true cost of the business. Receivables, inventory and PP&E are different: they\'re operating assets the company needs to generate EBITDA, so they\'re already part of what enterprise value is measuring. Some people only subtract excess cash above what the business needs to operate.',
    },
    {
      id: 'e4',
      kind: 'easy',
      lessonId: 'bridge-gray-areas',
      prompt: 'A company owns 30% of another business. How does that stake show up in the EV calculation, and why?',
      answer: [
        'A 30% stake is usually accounted for under the **equity method**: the company records its share of the investee\'s net income below operating income, and does not consolidate its revenue or EBITDA.',
        'Because the investee\'s EBITDA is not in the company\'s EBITDA, its value should not be in EV either. But the market cap does include it. So you **subtract** the equity investment in the bridge.',
        'This is the mirror image of NCI. Consolidated but not fully owned: add NCI. Owned but not consolidated: subtract the investment.',
      ],
      script:
        'A thirty percent stake is usually an equity-method investment, so the company doesn\'t consolidate that business\'s revenue or EBITDA, it just picks up its share of net income below operating income. Since that EBITDA isn\'t in our denominator, the value of the stake shouldn\'t be in our numerator, but it is included in the market cap. So I subtract the investment when going from equity value to enterprise value. It\'s the mirror image of adding noncontrolling interest.',
    },
    {
      id: 'e5',
      kind: 'easy',
      lessonId: 'diluted-shares',
      prompt: 'What is the treasury stock method, and why do we use diluted shares?',
      answer: [
        'We use **diluted shares** because in-the-money options, RSUs and convertibles represent real claims on equity. A buyer of 100% of the company has to pay those holders too.',
        'The **treasury stock method** assumes in-the-money options are exercised and the company uses the strike proceeds to repurchase shares at the current price. Only the net new shares are added.',
        'Example: 10m options at `$15`, share price `$25`. Proceeds `$150m` buy back `6m` shares. Net new shares `4m`. Out-of-the-money options add nothing.',
      ],
      script:
        'We use diluted shares because options, RSUs and convertibles that are in the money are real claims on the equity, and an acquirer would have to pay those holders. The treasury stock method assumes in-the-money options are exercised, and the company uses the exercise proceeds to buy back shares at the current price. So if there are ten million options at fifteen dollars and the stock is at twenty-five, the hundred and fifty million of proceeds buys back six million shares, and the net dilution is four million shares.',
    },
    {
      id: 'e6',
      kind: 'easy',
      lessonId: 'matching-multiples',
      prompt: 'Why do we use EV/EBITDA rather than Equity Value/EBITDA? And why is P/E based on equity value?',
      answer: [
        'EBITDA is calculated **before interest**, so it is available to all capital providers. It pairs with EV, which is the value to all of them.',
        'Net income is **after interest** (and after preferred dividends for income to common), so it belongs only to common shareholders. It pairs with equity value, giving P/E.',
        'Equity Value / EBITDA mixes one group\'s value with everyone\'s profit. Two companies with identical operations but different debt levels would show very different multiples.',
      ],
      script:
        'The numerator and denominator have to describe the same investors. EBITDA is before interest, so it\'s available to lenders and shareholders alike, which means it pairs with enterprise value. Net income is after interest has been paid to lenders, so it only belongs to shareholders and pairs with equity value, which gives you P/E. Equity value over EBITDA mixes the two, and two identical businesses with different debt loads would look like they trade at very different prices.',
    },
    {
      id: 'e7',
      kind: 'easy',
      lessonId: 'transactions-edge-cases',
      prompt: 'A company issues $100 of new shares and holds the cash. What happens to equity value and enterprise value?',
      answer: [
        'Equity value rises by `$100`: new shareholders contributed `$100`, and (ignoring market reaction) share price is unchanged while share count rises.',
        'Cash also rises by `$100`. In the bridge, `+100` of equity and `−100` of extra cash cancel. **EV is unchanged.**',
        'General rule: EV changes only when operating assets change. Raising money and holding it as cash does not change the operating business.',
      ],
      script:
        'Equity value goes up by a hundred, because new shareholders put in a hundred dollars and own more shares at the same price. But cash also goes up by a hundred, and since cash is subtracted in the bridge, the two cancel. So enterprise value doesn\'t change. That makes sense: the operating business is exactly the same, it just has more cash sitting on the balance sheet. EV only moves if the operating assets change.',
    },
    {
      id: 'e8',
      kind: 'easy',
      lessonId: 'transactions-edge-cases',
      prompt: 'Can enterprise value be negative? Can equity value?',
      answer: [
        '**EV can be negative** when cash exceeds equity value plus debt and other claims. Example: market cap `$200m`, no debt, cash `$350m` gives EV of `−$150m`.',
        'It usually signals the market expects the company to burn its cash (common in early-stage biotech or distressed companies), or that the cash is trapped, restricted or offset by liabilities not in the bridge.',
        '**Current equity value** of a public company cannot be negative, because share price and share count cannot be negative. An implied equity value from a model can be negative, but the per-share value is floored at zero because shareholders have limited liability.',
        'Follow-up: "So buy it and pocket the cash?" Not that simple. You pay a control premium and fees, inherit the burn rate until you can stop it, and may find restricted cash or liabilities (milestones, leases, wind-down costs) that the simple bridge leaves out.',
      ],
      script:
        'Enterprise value can be negative if a company has more cash than its equity value plus debt, for example a two hundred million market cap with three hundred fifty million of cash and no debt. That usually means investors expect the cash to be burned, or think it isn\'t really available to shareholders. Equity value for a public company can\'t be negative, since share price and share count can\'t be. A model can produce a negative implied equity value, but shareholders\' limited liability means the stock floors at zero.',
    },

    // ------------------------------------------------------------------ HARD
    {
      id: 'h1',
      kind: 'hard',
      lessonId: 'house-intuition',
      prompt: 'People say enterprise value is capital-structure neutral. Is that actually true?',
      direct:
        'Mechanically, yes: financing moves like issuing debt or stock shift value between bridge items and leave EV unchanged. In practice, no: debt creates an interest tax shield that adds value, too much debt adds distress costs that subtract value, and transactions carry fees. So EV is approximately neutral for modest changes, and real capital structure decisions can move it.',
      steps: [
        'Mechanical test: equity `1,000`, debt `300`, cash `100`, EV `1,200`. Issue `100` of debt and hold the cash: `1,000 + 400 − 200 = 1,200`. Unchanged.',
        'This is the Modigliani-Miller world: with no taxes or frictions, firm value does not depend on financing.',
        'Add taxes: `$100` of perpetual debt at `8%` costs `$8` of interest a year, saving `8 × 25% = $2` of tax. PV of that saving at `8%` is `2 ÷ 8% = $25` (equivalently `t × D = 25% × 100`). Firm value could rise by about `$25`.',
        'Add distress: at high leverage, expected bankruptcy costs, lost customers and covenant constraints reduce value, offsetting the tax benefit.',
        'Add frictions: underwriting fees and signaling (markets often read new equity issuance as a sign shares are overvalued) move prices in the real world.',
        'Close: "Mechanically neutral, economically only roughly so. Capital structure changes tend to move equity value more than EV."',
      ],
      trap:
        'Saying "yes, always" with no nuance, or "no" without explaining the mechanical result first. Interviewers want both: the formula shows financing cancels out, and finance theory explains why real-world value still shifts.',
    },
    {
      id: 'h2',
      kind: 'hard',
      lessonId: 'ev-bridge',
      prompt: 'Parent owns 70% of Sub and consolidates it. Parent\'s standalone business has EBITDA of $200m, Sub has EBITDA of $100m, both are worth 10x EBITDA, and there is no debt or cash anywhere. What is Parent\'s market cap, and what EV/EBITDA do you get with and without adding NCI?',
      direct:
        'Market cap is `$2,700m`: `$2,000m` for the standalone business plus 70% of Sub\'s `$1,000m`. Consolidated EBITDA is `$300m`. Without NCI, `2,700 ÷ 300 = 9.0x`, which falsely looks cheap. Adding the `$300m` NCI gives `3,000 ÷ 300 = 10.0x`, the right answer.',
      steps: [
        'Standalone business value: `200 × 10 = 2,000`.',
        'Sub value (100%): `100 × 10 = 1,000`. Parent\'s 70% stake: `700`. Outsiders\' 30% (NCI): `300`.',
        'Parent market cap (no debt or cash): `2,000 + 700 = 2,700`.',
        'Consolidated EBITDA includes 100% of Sub: `200 + 100 = 300`.',
        'Without NCI: `2,700 ÷ 300 = 9.0x`. Mismatch: numerator has 70% of Sub, denominator has 100%.',
        'With NCI: `(2,700 + 300) ÷ 300 = 10.0x`, matching the true 10x valuation of both businesses.',
      ],
      trap:
        'Saying NCI is added "because it is a liability" or "because it is debt". It sits in equity on the balance sheet. It is added purely to match the 100% of subsidiary EBITDA in the denominator. Another ding: subtracting it.',
    },
    {
      id: 'h3',
      kind: 'hard',
      lessonId: 'bridge-gray-areas',
      prompt: 'You are comping a US GAAP retailer against an IFRS retailer. Both have pre-rent EBITDA of $500m, rent of $100m, lease liabilities of $800m, and EV excluding leases of $4,000m. Your associate shows the US company at 10.0x and the IFRS company at 8.0x. What went wrong and how do you fix it?',
      direct:
        'Under ASC 842 the US company\'s operating lease cost stays above EBITDA, so its EBITDA is `$400m`. Under IFRS 16 the lease cost becomes depreciation and interest, so EBITDA is `$500m`. The associate divided the same EV by two different definitions of EBITDA. Put both on one basis: EV including the `$800m` lease liability over pre-rent EBITDA (EBITDAR for the US company) gives `9.6x` for both.',
      steps: [
        'US: EBITDA = `500 − 100 = 400`. `4,000 ÷ 400 = 10.0x`. Consistent: leases out of EV, rent in EBITDA.',
        'IFRS: EBITDA = `500` (rent is below EBITDA). `4,000 ÷ 500 = 8.0x`. Inconsistent: the lease cost is excluded from EBITDA but the lease liability is not in EV.',
        'Fix A, lease-inclusive basis: IFRS `(4,000 + 800) ÷ 500 = 9.6x`; US `(4,000 + 800) ÷ (400 + 100) = 9.6x` using EBITDAR.',
        'Fix B, lease-exclusive basis: subtract the IFRS company\'s lease depreciation and interest from its EBITDA to approximate a post-rent figure, then use EV without leases. Harder, because companies do not always disclose the split cleanly.',
        'Finance leases are debt under both systems and always belong in the bridge.',
      ],
      trap:
        'Concluding the IFRS company is "20% cheaper", or adding lease liabilities to EV for the US company while still using post-rent EBITDA. That double-penalizes it: the lease is in the numerator and the rent is in the denominator.',
    },
    {
      id: 'h4',
      kind: 'hard',
      lessonId: 'diluted-shares',
      prompt: 'Share price $40, 200m basic shares. Options: 10m at $20, 5m at $35, 4m at $50. RSUs 3m. A $400m convertible with a $32 conversion price. Calculate diluted shares and equity value.',
      direct:
        'Options add `5.625m` net shares (the `$50` tranche is out of the money), RSUs add `3m`, and the convertible is in the money so it adds `12.5m` and comes out of debt. Diluted shares `221.125m`, equity value `$8,845m`.',
      steps: [
        'Tranche 1 ($20, ITM): proceeds `10 × 20 = 200`; buyback `200 ÷ 40 = 5`; net `10 − 5 = 5`.',
        'Tranche 2 ($35, ITM): proceeds `5 × 35 = 175`; buyback `175 ÷ 40 = 4.375`; net `5 − 4.375 = 0.625`.',
        'Tranche 3 ($50, OTM): `0`.',
        'RSUs: `+3`.',
        'Convertible: `$40 > $32`, ITM. Shares `400 ÷ 32 = 12.5`. Remove `$400m` from debt in the bridge.',
        'Diluted shares: `200 + 5 + 0.625 + 3 + 12.5 = 221.125`.',
        'Equity value: `221.125 × 40 = 8,845`.',
        'Check of the common shortcut error: averaging all 19m options at a weighted strike of `575 ÷ 19 ≈ $30.26` gives `19 − 575 ÷ 40 = 4.625` net shares, understating dilution by `1m` because the OTM tranche is wrongly netted against the ITM ones.',
      ],
      trap:
        'Using basic shares, adding all 19m options gross, averaging strikes across ITM and OTM tranches, or counting the convertible as both new shares and debt. Using basic shares understates equity value here by `21.125 × 40 = $845m`.',
    },
    {
      id: 'h5',
      kind: 'hard',
      lessonId: 'diluted-shares',
      prompt: 'A company has 100m shares, $500m of regular debt, $300m of cash, and a $200m convertible with a $20 conversion price. No options. The stock moves from $19 to $21. What happens to diluted shares, equity value and EV?',
      direct:
        'At `$19` the convertible is out of the money: 100m shares, equity `$1,900m`, debt `$700m`, EV `$2,300m`. At `$21` it is in the money: 110m shares, equity `$2,310m`, debt `$500m`, EV `$2,510m`. EV rises `$210m`: `$200m` from the price move on the 100m existing shares plus `$10m` because the convert is now worth its conversion value (`10m × $21 = $210m`) instead of its `$200m` face.',
      steps: [
        'Conversion shares: `200 ÷ 20 = 10m`.',
        'At $19 (OTM): diluted `100`. Equity `100 × 19 = 1,900`. Debt `500 + 200 = 700`. EV `1,900 + 700 − 300 = 2,300`.',
        'At $21 (ITM): diluted `100 + 10 = 110`. Equity `110 × 21 = 2,310`. Debt `500`. EV `2,310 + 500 − 300 = 2,510`.',
        'Change in EV: `2,510 − 2,300 = 210`.',
        'Decompose: existing shares `100 × (21 − 19) = 200`; convert claim moves from `200` (face, as debt) to `210` (as equity): `+10`. Total `210`.',
        'Key insight: the convert\'s claim does not disappear or double. It just moves from the debt line to the share count.',
      ],
      trap:
        'Keeping the `$200m` in debt after adding the 10m shares (double counting, which would overstate EV by `$200m`), or claiming equity value jumped by the full value of the new shares as if it were free money.',
    },
    {
      id: 'h6',
      kind: 'hard',
      lessonId: 'matching-multiples',
      prompt: 'Two companies have identical operations: EBITDA $100m, D&A $20m, 25% tax, EV $1,000m. A has no debt. B has $500m of debt at 8%. A colleague says B is "half the price" on Equity Value/EBITDA and "twice as expensive" on EV/Net Income. Respond.',
      direct:
        'Both multiples are mismatches, so both conclusions are artifacts of leverage. EBITDA is before interest and pairs with EV: both trade at `10.0x`. Net income is after interest and pairs with equity value. Equity Value / EBITDA gives `10.0x` vs. `5.0x`; EV / Net Income gives `16.7x` vs. `33.3x`. Neither says anything about the businesses.',
      steps: [
        'Equity values: A `1,000`; B `1,000 − 500 = 500`.',
        'EBIT: `100 − 20 = 80` for both.',
        'Net income A: `80 × 75% = 60`. Net income B: `(80 − 40) × 75% = 30`.',
        'Correct EV / EBITDA: `1,000 ÷ 100 = 10.0x` for both.',
        'Mismatch Equity Value / EBITDA: A `10.0x`, B `500 ÷ 100 = 5.0x`. B looks half price because its debt was ignored in the numerator.',
        'Mismatch EV / Net Income: A `1,000 ÷ 60 = 16.7x`, B `1,000 ÷ 30 = 33.3x`. B looks expensive because its interest was deducted in the denominator but its debt was kept in the numerator.',
        'Correct P/E: A `1,000 ÷ 60 = 16.7x`, B `500 ÷ 30 = 16.7x`. In this setup they happen to match; in general P/E also shifts with leverage, which is one reason EV / EBITDA is preferred for comparing operations.',
      ],
      trap:
        'Agreeing with either conclusion, or saying "P/E is wrong because of debt" without being able to state the rule: before-interest metrics with EV, after-interest metrics with equity value.',
    },
    {
      id: 'h7',
      kind: 'hard',
      lessonId: 'transactions-edge-cases',
      prompt: 'A company with 100m shares at $10, $200m of debt and $50m of cash issues $100m of new debt and uses all of it to buy back stock. What happens to equity value, EV and the share price?',
      direct:
        'Mechanically: equity value falls `$100m` to `$900m` (10m shares retired), debt rises to `$300m`, EV stays at `$1,150m`, and the share price is unchanged at `$10`. In reality the price could rise a little from the tax shield and signaling, or fall if the extra leverage raises distress risk.',
      steps: [
        'Before: equity `100 × 10 = 1,000`. EV `1,000 + 200 − 50 = 1,150`.',
        'Buyback: `100 ÷ 10 = 10m` shares retired, leaving `90m`.',
        'After: equity `90 × 10 = 900`. Debt `300`. Cash `50`. EV `900 + 300 − 50 = 1,150`.',
        'Price check: `900 ÷ 90 = $10`. Unchanged.',
        'EV unchanged because no operating asset changed. Value moved from shareholders\' slice to lenders\' slice.',
        'Real-world layer: interest tax shield adds some value; higher leverage raises cost of equity and distress risk; buybacks often signal management thinks shares are cheap. EPS usually rises if the after-tax cost of debt is below the earnings yield, but that is not value creation by itself.',
      ],
      trap:
        'Saying EV rises because "debt went up", or that equity value is unchanged because "the company is the same". Debt up and equity down by the same `$100m` cancel in the bridge.',
    },
    {
      id: 'h9',
      kind: 'hard',
      lessonId: 'transactions-edge-cases',
      prompt: 'Acquirer has equity value of $5,000m, debt of $1,000m and cash of $1,500m. It buys Target for $1,000m of equity value and assumes Target\'s $200m of debt (Target has no cash). What happens to Acquirer\'s equity value and EV if it pays (a) all cash, (b) all stock, (c) with new debt?',
      direct:
        'EV rises by `$1,200m`, Target\'s EV, in all three cases, to `$5,700m`. Equity value is unchanged at `$5,000m` in the cash and debt cases and rises to `$6,000m` in the stock case. The funding choice only changes which bridge line moves.',
      steps: [
        'Before: EV `5,000 + 1,000 − 1,500 = 4,500`. Target EV `1,000 + 200 − 0 = 1,200`.',
        '(a) Cash: cash `1,500 − 1,000 = 500`; debt `1,000 + 200 = 1,200`; equity `5,000`. EV `5,000 + 1,200 − 500 = 5,700`.',
        '(b) Stock: issue `$1,000m` of new shares, so equity `6,000`; debt `1,200`; cash `1,500`. EV `6,000 + 1,200 − 1,500 = 5,700`.',
        '(c) New debt: debt `1,000 + 1,000 + 200 = 2,200`; cash `1,500`; equity `5,000`. EV `5,000 + 2,200 − 1,500 = 5,700`.',
        'Change in EV every time: `5,700 − 4,500 = 1,200`, the target\'s EV, because Acquirer now owns another operating business.',
        'Real-world layer: if the market thinks Acquirer overpaid, its share price falls and equity value drops; fees and financing costs also leak value. The mechanical answer assumes a fair price and no market reaction.',
      ],
      trap:
        'Saying EV is unchanged in the cash deal because "cash just left the company", or saying EV rises by the `$1,000m` purchase price and forgetting the assumed debt. Another ding: saying equity value rises in the cash deal.',
    },
  ],

  cheatSheet: [
    {
      title: 'Core definitions and formulas',
      items: [
        { kind: 'formula', label: 'Equity value (public)', formula: 'Share price × Diluted shares outstanding' },
        { kind: 'formula', label: 'Enterprise value (standard bridge)', formula: 'EV = Equity Value + Debt + Preferred Stock + Noncontrolling Interest − Cash' },
        { kind: 'formula', label: 'Enterprise value (extended bridge)', formula: 'EV = Equity Value + Debt + Preferred + NCI + Unfunded Pension (after tax) + [Operating Leases] − Cash − Equity Investments − [NOLs]', note: 'Bracketed items depend on convention.' },
        { kind: 'formula', label: 'Short form', formula: 'EV = Equity Value + Net Debt', note: 'Net Debt = Debt − Cash.' },
        { kind: 'formula', label: 'Reverse bridge', formula: 'Equity Value = EV − Debt − Preferred − NCI + Cash', note: 'Used to go from implied EV (DCF, comps) to implied share price.' },
        { kind: 'formula', label: 'Implied share price', formula: 'Implied Equity Value ÷ Diluted shares' },
        { kind: 'rule', text: 'Equity value = owners\' slice. EV = the operating business, to all capital providers, net of non-operating assets.' },
        { kind: 'rule', text: 'Net cash company (cash > debt): EV < equity value. Net debt company: EV > equity value.' },
        { kind: 'rule', text: 'Equity at **market** value; debt, preferred, NCI usually at **book** value (use market value for distressed debt trading far below par).' },
      ],
    },
    {
      title: 'Bridge items: add or subtract, and why',
      items: [
        {
          kind: 'table',
          caption: 'Two tests: is it another investor\'s claim (add)? Is it an asset outside EBITDA (subtract)?',
          headers: ['Item', 'Treatment', 'Why'],
          rows: [
            ['Debt (incl. current portion, revolver, bonds)', 'Add', 'Lenders\' claim; a buyer must repay or assume it'],
            ['Finance / capital leases', 'Add', 'Debt in substance under both GAAP and IFRS'],
            ['Preferred stock', 'Add', 'Senior, fixed-payment claim not in common share price'],
            ['Noncontrolling interest', 'Add', 'EBITDA includes 100% of consolidated subs'],
            ['Unfunded pension', 'Add (often after tax)', 'Debt-like promise to retirees'],
            ['Operating leases', 'Add only if EBITDA is pre-rent', 'IFRS 16 EBITDA or EBITDAR basis'],
            ['Cash and equivalents', 'Subtract', 'Non-operating; buyer gets it back'],
            ['Short-term investments', 'Subtract', 'Cash-like, non-operating'],
            ['Equity investments / associates', 'Subtract', 'Earnings not in EBITDA; value is in market cap'],
            ['NOLs', 'Subtract (debated)', 'Tax asset outside EBITDA; uncertain value'],
            ['Assets held for sale / discontinued ops', 'Subtract', 'Not part of the ongoing business'],
            ['AR, inventory, PP&E', 'Leave alone', 'Operating assets that produce EBITDA'],
          ],
        },
        { kind: 'rule', text: 'NCI and equity investments are mirror images: consolidated but not fully owned, add NCI; owned but not consolidated, subtract the investment.' },
        { kind: 'rule', text: 'US GAAP (ASC 842): operating lease cost is a single line above EBITDA, so the simple approach leaves leases out of EV.' },
        { kind: 'rule', text: 'IFRS 16: lease cost becomes depreciation + interest (below EBITDA), so include lease liabilities in EV.' },
        { kind: 'rule', text: 'Cross-border comps: put everyone on EV including leases over EBITDAR (US) or IFRS EBITDA.' },
        { kind: 'rule', text: 'Some analysts subtract only **excess** cash above a minimum operating balance. Trapped or restricted cash may deserve a haircut.' },
      ],
    },
    {
      title: 'Diluted shares',
      items: [
        { kind: 'formula', label: 'Treasury stock method (per tranche, ITM only)', formula: 'Net new shares = n − (n × Strike) ÷ Share price' },
        { kind: 'formula', label: 'Equivalent intrinsic-value form', formula: 'Net new shares = n × (P − K) ÷ P' },
        { kind: 'formula', label: 'Convertible, if-converted (ITM only)', formula: 'New shares = Face value ÷ Conversion price; remove face value from debt' },
        { kind: 'formula', label: 'Net share settlement', formula: 'New shares = (Conversion shares × P − Face) ÷ P; principal stays as debt' },
        { kind: 'rule', text: 'Diluted shares = basic + TSM net option and warrant shares + RSUs + ITM convertible shares.' },
        { kind: 'rule', text: 'Run TSM **tranche by tranche**. Never average strikes across ITM and OTM tranches.' },
        { kind: 'rule', text: 'RSUs and restricted stock have no strike: count them all.' },
        { kind: 'rule', text: 'Convertible is **either** shares (ITM) **or** debt (OTM). Never both.' },
        { kind: 'rule', text: 'Outstanding vs. exercisable: the older convention counted only exercisable (vested) options; many banks now count all options outstanding because most unvested options eventually vest. In an M&A context, count all outstanding at the offer price, since unvested awards are typically accelerated, cashed out or rolled into acquirer awards per the merger agreement. Bank-dependent: state your assumption.' },
        { kind: 'rule', text: 'Warrants: same TSM math as options. PSUs: count at target or expected payout. Unvested RSUs: usually counted in full.' },
        { kind: 'rule', text: 'Implied share price is circular: diluted shares depend on price, price depends on diluted shares. Models iterate.' },
        { kind: 'rule', text: 'Convertible preferred: same logic as convertible bonds. ITM means shares, otherwise preferred in the bridge.' },
      ],
    },
    {
      title: 'Matching multiples',
      items: [
        {
          kind: 'table',
          headers: ['Metric', 'Before or after interest?', 'Pair with'],
          rows: [
            ['Revenue', 'Before', 'EV'],
            ['EBITDA', 'Before', 'EV'],
            ['EBIT', 'Before', 'EV'],
            ['EBITDA − CapEx', 'Before', 'EV'],
            ['Unlevered FCF', 'Before', 'EV'],
            ['EBITDAR', 'Before (and pre-rent)', 'EV including leases'],
            ['Net income / EPS', 'After', 'Equity value (P/E)'],
            ['Levered FCF', 'After', 'Equity value'],
            ['Book value of equity', 'After', 'Equity value (P/B)'],
          ],
        },
        { kind: 'rule', text: 'Test: does the metric deduct interest (and preferred dividends)? Yes, use equity value. No, use EV.' },
        { kind: 'rule', text: 'Mismatches: EV / Net Income, Equity Value / EBITDA, Equity Value / Revenue. They let leverage distort the multiple.' },
        { kind: 'rule', text: 'Every bridge item keeps the numerator consistent with the denominator.' },
        { kind: 'qa', q: 'Why is EV/EBITDA the most common multiple?', a: 'Capital-structure neutral, before D&A policy differences, and closer to operating cash flow than net income.' },
        { kind: 'qa', q: 'When is P/E still useful?', a: 'Banks and insurers (debt is operating, so EV is not meaningful), and for EPS-focused public market investors.' },
      ],
    },
    {
      title: 'Transactions and edge cases',
      items: [
        { kind: 'rule', text: 'Equity value changes when common shareholders\' equity changes. EV changes only when net operating assets change.' },
        {
          kind: 'table',
          caption: 'Mechanical effects (ignoring market reaction)',
          headers: ['Transaction', 'Equity value', 'EV'],
          rows: [
            ['Issue shares, hold cash', 'Up', 'No change'],
            ['Issue debt, hold cash', 'No change', 'No change'],
            ['Pay dividend', 'Down', 'No change'],
            ['Buy back stock with cash', 'Down', 'No change'],
            ['Issue debt to buy back stock', 'Down', 'No change'],
            ['Repay debt with cash', 'No change', 'No change'],
            ['Buy PP&E with cash', 'No change', 'Up'],
            ['Buy PP&E with debt', 'No change', 'Up'],
            ['Issue preferred, buy PP&E', 'No change', 'Up'],
            ['Issue preferred, buy financial investments', 'No change', 'No change (preferred +, investments −)'],
            ['Raise debt to pay a dividend', 'Down', 'No change'],
            ['Acquire a company with cash', 'No change', 'Up by target EV'],
            ['Acquire a company with stock', 'Up by stock issued', 'Up by target EV'],
            ['Acquire a company with new debt', 'No change', 'Up by target EV'],
            ['Share price rises (no transaction)', 'Up', 'Up by the same $'],
          ],
        },
        { kind: 'rule', text: 'Public-company **equity value cannot be negative**. **EV can** (cash > equity + claims). Implied equity value can be negative; per-share value floors at zero.' },
        { kind: 'rule', text: 'EV is capital-structure neutral in theory (Modigliani-Miller, no taxes). In practice: tax shield (`PV ≈ t × D` for perpetual debt) adds value, distress costs and fees subtract it.' },
        { kind: 'rule', text: 'Capital structure changes tend to move equity value much more than EV.' },
      ],
    },
    {
      title: 'Interviewer follow-ups',
      items: [
        { kind: 'qa', q: 'Why market value for equity but book value for debt?', a: 'Equity has an observable daily price; most debt does not trade, and its market value is usually close to book unless rates or credit quality moved a lot. Use market value for distressed debt.' },
        { kind: 'qa', q: 'Share price rises 10%. What happens to EV?', a: 'Equity value rises by about 10% (a bit more if extra options or converts move into the money), and EV rises by the same dollar amount because net debt did not change.' },
        { kind: 'qa', q: 'Options exactly at the money?', a: 'Zero net shares: proceeds buy back every share issued. Same for anything with strike at or above the price.' },
        { kind: 'qa', q: 'RSUs when the stock falls a lot?', a: 'Still count all of them. RSUs have no strike, so they never go out of the money.' },
        { kind: 'qa', q: 'What about PSUs?', a: 'Performance-based RSUs. Count at target or at the expected payout and say which; in a deal the merger agreement usually fixes the number.' },
        { kind: 'qa', q: 'Warrants?', a: 'Treat like options with the treasury stock method.' },
        { kind: 'qa', q: 'In an M&A model, which share price goes into TSM?', a: 'The offer price per share, which makes the diluted share count and the purchase price circular.' },
        { kind: 'qa', q: 'How does GAAP diluted EPS differ from your bridge?', a: 'EPS uses the average share price over the period and counts all dilutive options; the bridge uses today\'s price (or the offer price). For convertibles, ASU 2020-06 made the if-converted method the GAAP EPS rule.' },
        { kind: 'qa', q: 'Convertible only slightly out of the money?', a: 'Standard answer: leave it as debt at face value. Some analysts value it as debt plus an option; say so if pushed.' },
        { kind: 'qa', q: 'Why not add accounts payable or deferred revenue?', a: 'They are operating liabilities, part of working capital the business runs on, not financing. EBITDA already reflects them.' },
        { kind: 'qa', q: 'Difference between equity value and shareholders\' equity?', a: 'Equity value is market price times diluted shares. Shareholders\' equity is the balance sheet book figure. Book equity can be negative (losses, big buybacks); market equity cannot.' },
        { kind: 'qa', q: 'Is current EV the takeover price?', a: 'No. It is a market snapshot. A buyer usually pays a control premium over the current share price, plus fees, so the purchase EV is higher.' },
        { kind: 'qa', q: 'NCI: book or market value?', a: 'Book value by default because that is what is disclosed. Market value is better if the subsidiary is listed or you can value it.' },
        { kind: 'qa', q: 'Equity investments: book or market value?', a: 'Carrying value by default; market value if the associate is listed.' },
        { kind: 'qa', q: 'Unfunded pension: why after tax?', a: 'Contributions are usually tax-deductible, so the cash cost of closing the gap is lower than the headline deficit. Conventions vary; some banks add it pre-tax.' },
        { kind: 'qa', q: 'Do credit analysts treat operating leases as debt?', a: 'Often yes. Lenders and rating agencies commonly look at lease-adjusted leverage, for example (Debt + Lease liabilities) / EBITDAR.' },
        { kind: 'qa', q: 'Deferred tax liabilities in the bridge?', a: 'Usually ignored. Some practitioners treat a DTL that will actually reverse into cash taxes as debt-like.' },
        { kind: 'qa', q: 'Restricted or trapped cash?', a: 'Exclude it or haircut it. Only subtract cash a buyer could actually use.' },
        { kind: 'qa', q: 'Company raises debt to pay a dividend. EV?', a: 'Unchanged. Debt up, equity value down by the same amount.' },
        { kind: 'qa', q: 'Company buys another company with stock. Equity value and EV?', a: 'Equity value up by the stock issued. EV up by the target\'s EV (purchase equity value plus assumed debt, minus acquired cash).' },
        { kind: 'qa', q: 'Company buys another company with cash. Equity value and EV?', a: 'Equity value unchanged mechanically. EV up by the target\'s EV: cash fell, assumed debt rose, and a new operating business came in.' },
        { kind: 'qa', q: 'Getting from implied EV to implied share price?', a: 'Subtract debt, preferred and NCI, add cash and investments, then divide by diluted shares. Iterate, because dilution depends on the price.' },
        { kind: 'qa', q: 'Mezzanine, PIK notes, revolver draws?', a: 'All debt. Add them.' },
        { kind: 'qa', q: 'Which value for banks and insurers?', a: 'Equity value: P/E and P/BV. Debt is part of their operations, so EV is not meaningful.' },
      ],
    },
    {
      title: 'From interview reports and prep guides',
      items: [
        { kind: 'rule', text: 'What candidates and prep sites report, swept in late 2026. Frequency notes reflect agreement across prep guides and candidate write-ups, not a count of interviews.' },
        { kind: 'rule', text: 'EV vs. equity value is the most consistently reported technical topic for first rounds, alongside accounting and valuation. Expect the definition, the bridge, and at least one "why is this item in it" follow-up.' },
        { kind: 'rule', text: 'The category that trips people most is the event question: "the company does X, what happens to equity value and EV?" Two rules sort nearly all of them: cash is non-operating, and EV moves only when net operating assets move. Say both rules out loud, then apply them.' },
        { kind: 'rule', text: 'Interviewers chain events: issue stock, then use the cash for a factory, then for an acquisition. Re-run the two rules at each step instead of reasoning from the previous answer.' },
        { kind: 'qa', q: 'Reported first-round question: how does NCI flow through the three statements?', a: 'Say Parent owns 80% of a Sub earning `$50`. IS: consolidated net income includes all `$50`; a line below it takes out the `$10` attributable to NCI to reach net income to Parent. BS: NCI sits in equity and grows by `$10` less any dividends paid to the outside owners. CFS (US GAAP): starts from consolidated net income, so the `$10` is already in; dividends paid to the minority show up in financing.' },
        { kind: 'qa', q: 'And an equity-method stake?', a: 'Own 25% of an associate earning `$40`. IS: `$10` of equity income, below operating income (so not in EBITDA). CFS: subtract the `$10` as non-cash, add back cash dividends received, say `$4`. BS: the investment rises `10 − 4 = $6`. That is why the stake is subtracted in the bridge: its value is in market cap but its earnings are not in EBITDA.' },
        { kind: 'qa', q: 'Going backward from an implied EV to a share price: which signs?', a: 'Subtract debt, preferred and NCI; add cash and investments; divide by **diluted** shares. Implied EV `1,200`, debt `300`, cash `100` gives equity `1,000`. Flipping the signs gives `1,400`, a 40% overstatement. Some study notes get this step backwards by reusing the forward-bridge signs, so check the direction every time.' },
        { kind: 'qa', q: 'Issue `$100` of preferred to buy `$100` of bonds or real estate held as investments. EV?', a: 'Unchanged. Preferred (added) rises `100` and non-operating investments (subtracted) rise `100`. Compare with buying a factory, where EV rises. Also note preferred dividends are not tax-deductible, unlike interest.' },
        { kind: 'qa', q: 'Negative EV follow-up: "so cash exceeds market cap plus debt?"', a: 'Yes mechanically, but say what it means: the market values the operating business below zero (expected cash burn), or doubts the cash is really available. Give a type, such as a cash-rich biotech with failed trials.' },
        { kind: 'qa', q: 'Is NCI usually big?', a: 'Often small, and some practitioners skip it when immaterial. Interviewers still want the consistency logic: if 100% of the sub\'s EBITDA is in the denominator, the outside stake belongs in the numerator.' },
      ],
    },
    {
      title: 'Rapid-fire Q&A',
      items: [
        { kind: 'qa', q: 'EV vs. equity value in one line?', a: 'EV is the operating business to all investors, net of cash; equity value is the common shareholders\' slice.' },
        { kind: 'qa', q: 'Why add debt?', a: 'Lenders have a claim on the business a buyer must repay or assume, and EBITDA services it.' },
        { kind: 'qa', q: 'Why add preferred?', a: 'Senior, debt-like claim with fixed dividends that is not in the common share price.' },
        { kind: 'qa', q: 'Why add NCI?', a: 'Consolidated EBITDA includes 100% of majority-owned subs; NCI adds the value of the part you do not own.' },
        { kind: 'qa', q: 'Why subtract cash but not AR or PP&E?', a: 'Cash does not produce EBITDA and the buyer gets it back; operating assets produce the EBITDA you are valuing.' },
        { kind: 'qa', q: 'Why subtract equity investments?', a: 'Their earnings are below EBITDA, but their value is in market cap.' },
        { kind: 'qa', q: 'Basic or diluted shares?', a: 'Diluted. ITM options, RSUs and ITM converts are claims on equity a buyer must pay.' },
        { kind: 'qa', q: 'OTM options?', a: 'Ignore them. Nobody exercises to overpay.' },
        { kind: 'qa', q: 'Convertible: debt or equity?', a: 'Shares if ITM (and remove from debt), debt if OTM.' },
        { kind: 'qa', q: 'Company issues $100 of debt and keeps the cash. EV?', a: 'Unchanged. Debt +100 and cash +100 cancel.' },
        { kind: 'qa', q: 'Company pays a $50 dividend. EV?', a: 'Unchanged. Equity value and cash both fall 50.' },
        { kind: 'qa', q: 'Debt-funded $100 buyback?', a: 'Equity value −100, debt +100, EV unchanged, share price unchanged mechanically.' },
        { kind: 'qa', q: 'Can EV be negative?', a: 'Yes, if cash exceeds equity value plus debt and other claims. Usually signals expected cash burn.' },
        { kind: 'qa', q: 'Can equity value exceed EV?', a: 'Yes, whenever cash and non-operating assets exceed debt, preferred and NCI.' },
        { kind: 'qa', q: 'Which uses EV: EV/EBITDA or P/E?', a: 'EV/EBITDA. P/E uses equity value because net income is after interest.' },
        { kind: 'qa', q: 'Operating leases in EV?', a: 'Only if EBITDA excludes the lease cost: yes under IFRS 16 (or with EBITDAR), usually no under US GAAP with standard EBITDA.' },
      ],
    },
  ],

  sources: [
    { name: 'Wall Street Prep: Treasury Stock Method', url: 'https://www.wallstreetprep.com/knowledge/treasury-stock-method/' },
    { name: 'Mergers & Inquisitions: Enterprise Value vs. Equity Value, the complete guide', url: 'https://mergersandinquisitions.com/equity-value-enterprise-value' },
    { name: 'Breaking Into Wall Street: Equity Value and Enterprise Value interview questions', url: 'https://breakingintowallstreet.com/kb/equity-value-enterprise-value/equity-value-and-enterprise-value-interview-questions-what-to-expect/' },
    { name: 'Wall Street Prep: What is Enterprise Value?', url: 'https://www.wallstreetprep.com/knowledge/enterprise-value/' },
    { name: 'Corporate Finance Institute: Minority interest in enterprise value', url: 'https://corporatefinanceinstitute.com/resources/knowledge/finance/minority-interest' },
    { name: 'Aswath Damodaran (NYU Stern): What debt should you subtract?', url: 'https://pages.stern.nyu.edu/%7eadamodar/New_Home_Page/valquestions/debttosubtract.htm' },
    { name: 'EisnerAmper: ASC 842 and equity valuation', url: 'https://www.eisneramper.com/insights/litigation-services/asc-842-equity-valuation-impact-0326/' },
    { name: 'Mergers & Inquisitions: Investment banking interview questions and answers', url: 'https://mergersandinquisitions.com/investment-banking-interview-questions-and-answers/' },
    { name: 'Aced: Moelis summer analyst interview guide (2026, candidate-reported questions)', url: 'https://www.aced.io/guides/moelis-investment-banking-summer-analyst-interview' },
    { name: 'Breaking Into Wall Street, Financial Modeling Fundamentals: Accounting guide (study material)' },
    { name: '"Valuation & Financial Modeling" lecture slides: DCF to share price (course study material)' },
  ],
}
