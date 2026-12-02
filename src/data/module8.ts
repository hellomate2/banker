import type { Module } from '../types'

// Time-sensitive facts in this module are dated. Market levels are as of
// 30 November 2026 (FRED); policy rate as of the 28 October 2026 FOMC statement.

export const module8: Module = {
  id: 'superday',
  number: 8,
  title: 'The Superday Playbook: Fit, Markets & Deals',
  shortTitle: 'Superday Playbook',
  tagline: "Technicals get you to the table. Your story, your read on markets, and how you carry yourself through five back-to-back conversations decide whether anyone fights for you in the debrief.",
  overview: [
    "Most of a Superday is not modeling. It is a string of 30-minute conversations where bankers ask why you want this job, what you did on your resume, what is happening in markets, and whether you can talk about a deal like someone who reads the news for a living. Then they meet afterward and compare notes.",
    "That debrief is the thing to prepare for. Each interviewer walks out with one or two sentences about you. If your story changes between rooms, if you go blank on where the 10-year yield is, or if you pitch a deal without a view, those sentences get short. Consistency and specifics are what make an interviewer willing to say \"hire\".",
    "This module gives you frameworks to adapt. Every template has [brackets] for your own details. The market facts are dated (late November 2026) and cited, because they go stale in weeks: Lesson 4 teaches you the routine for keeping them current right up to the morning of your interview.",
  ],
  lessons: [
    // ------------------------------------------------------------------ L1
    {
      id: 'superday-format',
      title: 'How recruiting and a Superday actually work',
      minutes: 12,
      hook: "A Superday is five or so separate interviews that end in one meeting where your interviewers vote. You are preparing for that meeting.",
      intuition: [
        "Banks get far more applications than they can interview, so the process is a funnel. You apply online, a first screen cuts the pile, and the survivors are invited to a final round where several bankers meet you on the same day. Offers usually go out soon after.",
        "At Goldman the first screen for students is a recorded video interview. The firm's own student careers page says selected applicants complete a recorded HireVue video interview, and only those selected after it move on to a Superday (checked December 2026). Nobody is on the other end: you see a question, get a short prep window, and answer to the camera. Candidates commonly report behavioral and motivation questions here, with the heavy technicals saved for later.",
        "The final round is the **Superday**. Mergers & Inquisitions describes the typical North American version as 3 to 6 back-to-back interviews of about 30 minutes, mostly one-on-one, sometimes two-on-one, with bankers anywhere from analyst to managing director. Expect a mix in every room: your story, a few technical questions, something about markets or a deal, then your questions for them.",
        "After the last interview the bankers compare notes. A candidate who was solid everywhere but memorable nowhere often loses to one who had two interviewers say \"I want this person on my team.\" That is why the same guide stresses fit and consistency: the people in that room are checking whether your story held up across all of them.",
        "Formats move around by year, division, office and whether the day is virtual or in person. Treat everything here as the common pattern and confirm the details in your invitation email, with your recruiter, and with anyone you know who interviewed in the last cycle.",
      ],
      analogy: {
        title: "Mental model: the jury room",
        body: [
          "A test has an answer key. A jury has five people who each saw a slightly different version of you and now have to agree. You win juries with a consistent story and with one or two people who become your advocates.",
          "So treat each interview as its own first impression, and treat the whole day as one argument. Your resume walkthrough, your reason for banking and your \"why Goldman\" should sound the same in room one and room five, just told to a different person.",
        ],
      },
      terms: [
        { term: "First round / video interview", definition: "A recorded, one-way interview (often run on HireVue-style platforms). You see a question, get brief prep time, and answer on camera. Used to screen large applicant pools." },
        { term: "Superday", definition: "The final round: several back-to-back interviews on one day, in person or virtual, followed by a debrief among the interviewers." },
        { term: "Fit questions", definition: "Questions about you: resume walkthrough, why banking, why this firm, teamwork, failure, leadership. They test motivation, self-awareness and whether people want to work 80-hour weeks next to you." },
        { term: "Debrief", definition: "The meeting after the Superday where interviewers share notes and decide. Inconsistency between rooms is one of the fastest ways to lose support." },
        { term: "Global Banking & Markets", definition: "Goldman's segment that houses investment banking (advisory and underwriting) alongside FICC and equities trading. Its other reported segments are Asset & Wealth Management and Platform Solutions (per the firm's Q3 2026 earnings release)." },
      ],
      worked: [
        {
          title: "Budgeting one 30-minute interview",
          setup: "A typical Superday slot is about `30` minutes. Plan where the minutes go so you never run out of time before your own questions.",
          steps: [
            { label: "Greeting, small talk, settling in", math: "3 min" },
            { label: "\"Walk me through your resume\"", math: "2 min", note: "Your 90-second version plus a follow-up. Long stories eat the clock." },
            { label: "Their questions (fit, technicals, markets)", math: "6 questions × 3 min = 18 min" },
            { label: "Your questions for them", math: "5 min" },
            { label: "Close and thank-you", math: "2 min" },
            { label: "Check the total", math: "3 + 2 + 18 + 5 + 2 = 30 min  ✓" },
          ],
          takeaway: "If your resume walk takes five minutes, you have spent a sixth of the interview on the one answer they could have read off the page.",
        },
        {
          title: "Planning the whole day",
          setup: "Say you have `5` interviews of `30` minutes with `10`-minute gaps between them.",
          steps: [
            { label: "Interview time", math: "5 × 30 = 150 min" },
            { label: "Gaps between interviews", math: "4 gaps × 10 = 40 min" },
            { label: "Total day", math: "150 + 40 = 190 min ≈ 3 hr 10 min" },
            { label: "Use each gap", note: "Write down the interviewer's name, two things you discussed, and anything you promised to follow up on. These feed your thank-you notes and stop you repeating yourself." },
          ],
          takeaway: "Three hours of being \"on\" is tiring. Eat beforehand, bring water, and use the gaps for notes. Leave the phone in your bag.",
        },
      ],
      keyPoints: [
        "Typical path: online application, recorded video interview, Superday, offer decision soon after.",
        "Goldman's student careers page describes a recorded HireVue video interview for selected applicants, followed by a Superday for those who pass (checked December 2026).",
        "Superdays commonly mean 3 to 6 back-to-back 30-minute interviews, mostly one-on-one, with analysts through MDs.",
        "Every room mixes fit, technicals and markets. The debrief rewards consistency and an advocate or two.",
        "Etiquette: business formal unless told otherwise, know every interviewer's name, take notes between rooms, send a short specific thank-you to each person the same day.",
        "Always have 2 or 3 specific questions ready for each interviewer, tailored to their seniority.",
      ],
    },

    // ------------------------------------------------------------------ L2
    {
      id: 'your-story',
      title: 'Your story: resume walk, why banking, why Goldman',
      minutes: 14,
      hook: "\"Walk me through your resume\" is the first question in almost every room. A tight 90-second answer sets the tone for the next 28 minutes.",
      intuition: [
        "The interviewer has your resume in front of them. They are asking you to narrate it because they want to hear the **thread**: why each step led to the next, and why it all ends with you sitting here wanting this job. A list of bullet points is the wrong answer.",
        "The best stories are chronological and short. Where you started, what pulled you toward finance, what you did about it, what you learned, and why banking is the natural next step. Each experience earns one sentence on what you did and one on what it taught you.",
        "\"Why banking\" needs reasons that are specific to the job, not to money or prestige. Good reasons sound like: you want to be close to big corporate decisions, you like learning a lot fast, you liked a specific part of a past experience (building a model, working on a team toward a deadline), and you have talked to bankers who described the work.",
        "\"Why Goldman\" is where most candidates sound generic. The fix is evidence only you have: a conversation with a specific person, a deal the firm advised on that you studied, a group you want to join and why. Interviewers can tell instantly whether you did the work.",
        "Do not invent drama. If your path into finance was gradual, say so. A believable, consistent story beats a cinematic one that falls apart on the follow-up question.",
      ],
      analogy: {
        title: "Mental model: a pitch book about yourself",
        body: [
          "A banker's pitch to a client has a headline, a few supporting points and a clear ask. Your story works the same way. The headline is \"I'm a [year] studying [major] at [school], and I want to do investment banking.\" The supporting points are your experiences. The ask is this job.",
          "Every page in a pitch book exists to support the recommendation. Every sentence in your walkthrough should exist to explain why you are here. Cut anything that doesn't.",
        ],
      },
      terms: [
        { term: "Resume walkthrough", definition: "A 60 to 120 second chronological story of your background ending in why you want this role. Also called \"tell me about yourself\"." },
        { term: "The thread", definition: "The logic connecting each step of your story. Interviewers probe the transitions: why did you join that club, why that internship, why finance now." },
        { term: "Why banking", definition: "Two or three reasons tied to the actual work (transactions, learning curve, team, exposure to senior decisions) plus evidence you know what the job involves." },
        { term: "Why this firm", definition: "Reasons that would not apply to any bank: specific people you spoke with, the group you want, deals you studied, how the firm is structured." },
        { term: "Spike", definition: "The one or two things that make you memorable. Pick them deliberately and make sure they appear in the walkthrough." },
      ],
      worked: [
        {
          title: "Timing a 90-second walkthrough",
          setup: "Read your draft aloud with a timer and count the words. Suppose your timed pace is `150` words per minute, so 90 seconds is `225` words. Split it across five beats.",
          steps: [
            { label: "Total word budget", math: "150 × 1.5 = 225 words" },
            { label: "Beat 1: who you are and where you started", math: "30 words ≈ 12 sec" },
            { label: "Beat 2: school, major, what pulled you toward finance", math: "40 words ≈ 16 sec" },
            { label: "Beat 3: your most relevant experience, what you did, what you learned", math: "70 words ≈ 28 sec" },
            { label: "Beat 4: second experience or activity, what it added", math: "50 words ≈ 20 sec" },
            { label: "Beat 5: why banking, why here, why today", math: "35 words ≈ 14 sec" },
            { label: "Check", math: "30 + 40 + 70 + 50 + 35 = 225 words; 12 + 16 + 28 + 20 + 14 = 90 sec  ✓" },
          ],
          takeaway: "Most of the time goes to your best experience and the ending. Childhood origin stories get one sentence at most.",
        },
        {
          title: "Annotated template: fill in your own details",
          setup: "Every bracket is yours to fill. Nothing here should be copied word for word. The annotations explain what each line is doing.",
          steps: [
            { label: "Open with the headline", math: "\"I'm a [year] at [school] studying [major], and I'm interested in investment banking.\"", note: "Tells them where the story ends before you start." },
            { label: "The spark, one sentence", math: "\"I got interested in finance when [specific moment: a class, a club project, a job, a company you followed].\"", note: "Specific and true. Skip it if there was no single moment." },
            { label: "Experience 1: action and lesson", math: "\"At [org/role], I [did a concrete thing, ideally with a number], which taught me [skill or insight].\"", note: "One action, one lesson. Verbs: built, analyzed, led, pitched." },
            { label: "Experience 2: what it added", math: "\"Then at [org/role], I [concrete thing]. That's where I realized I liked [part of the work that resembles banking].\"" },
            { label: "Evidence you know the job", math: "\"Talking with [bankers you met, by role or group] about [what they described], I [why it appealed].\"" },
            { label: "Close", math: "\"That's why I'm excited about [division/group] at Goldman, especially [one specific reason].\"", note: "Hand the conversation back. Stop talking." },
          ],
          takeaway: "Headline, two experiences with lessons, evidence you understand the job, specific close. The interviewer should be able to repeat your story in one sentence in the debrief.",
        },
      ],
      keyPoints: [
        "Walkthrough: chronological, 60 to 120 seconds, ending at why this job. Weight it toward your strongest experience.",
        "Why banking: tie reasons to the actual work and show you have talked to people who do it. Never lead with money or prestige.",
        "Why Goldman: specific people, a specific group, deals you studied. If the answer would work at any bank, rewrite it.",
        "Tell the same story in every room. Interviewers compare notes.",
        "Rehearse aloud with a timer. Written answers always run longer when spoken.",
      ],
    },

    // ------------------------------------------------------------------ L3
    {
      id: 'behavioral',
      title: 'Behavioral questions: STAR without sounding rehearsed',
      minutes: 12,
      hook: "\"Tell me about a time...\" questions test whether you will be a good analyst at 2 a.m. The structure of your answer is half the evidence.",
      intuition: [
        "Bankers ask about teamwork, failure and leadership because analyst life is mostly those three things under time pressure. They want to see that you can work with difficult people, own a mistake without excuses, and step up when nobody told you to.",
        "The trap is rambling. You start with background, wander through the details, and run out of time before saying what you did. The fix is a simple order: the situation, your task, the actions you took, and the result. That is **STAR**.",
        "Spend most of your time on **Action**, and say \"I\", not \"we\". The interviewer is hiring you, not your club. Then close with a result, ideally a number, and one sentence on what you learned. For failure questions the lesson is the whole point.",
        "Build a small bank of 5 or 6 real stories that can flex: one about a team conflict, one about a mistake, one where you led, one under a deadline, one where you persuaded someone. Most behavioral questions map onto one of them.",
      ],
      analogy: {
        title: "Mental model: a deal tombstone with a footnote",
        body: [
          "A tombstone announces a closed deal in one line: who, what, size. A good STAR answer has a one-line headline you could put on a tombstone, then the footnote explaining how you got it done.",
          "Lead with the headline: \"The time I had to rebuild our club's budget model two days before a presentation.\" The interviewer now knows where you are going and will follow the details.",
        ],
      },
      terms: [
        { term: "STAR", definition: "Situation, Task, Action, Result. A structure for behavioral answers. Some add a final L for Lesson." },
        { term: "Story bank", definition: "5 or 6 prepared, true stories that you can adapt to teamwork, failure, leadership, conflict, deadline and persuasion questions." },
        { term: "Ownership", definition: "Taking clear responsibility for your part of an outcome, especially a bad one. The thing failure questions are testing." },
        { term: "Managing up", definition: "Communicating early and clearly with someone senior about priorities, timing and trade-offs. Central to the \"overloaded\" curveball." },
      ],
      worked: [
        {
          title: "Budgeting a 2-minute STAR answer",
          setup: "Behavioral answers should land between about 90 seconds and 2 minutes. At a timed `150` words per minute, 2 minutes is `300` words.",
          steps: [
            { label: "Word budget", math: "150 × 2 = 300 words" },
            { label: "Situation + Task (20%)", math: "0.20 × 300 = 60 words ≈ 24 sec" },
            { label: "Action (60%)", math: "0.60 × 300 = 180 words ≈ 72 sec", note: "Three specific things you did, in order, with \"I\"." },
            { label: "Result + Lesson (20%)", math: "0.20 × 300 = 60 words ≈ 24 sec" },
            { label: "Check", math: "60 + 180 + 60 = 300 words; 24 + 72 + 24 = 120 sec  ✓" },
          ],
          takeaway: "If your Situation is longer than your Action, the story is about the setting instead of you.",
        },
        {
          title: "Annotated failure answer (template)",
          setup: "Fill in a real, moderate failure: something that mattered, that was your fault, and that you fixed or learned from. Not a disguised strength.",
          steps: [
            { label: "Headline", math: "\"The time I [missed a deadline / made an error in an analysis / misjudged a teammate] on [project].\"" },
            { label: "Situation and task, briefly", math: "\"I was responsible for [your piece] and [what was at stake].\"" },
            { label: "What went wrong, owned", math: "\"I [specific mistake] because I [honest cause: didn't check, overcommitted, assumed].\"", note: "No blaming teammates or circumstances." },
            { label: "What you did about it", math: "\"As soon as I realized, I [told the person affected], [fixed it by...], and [limited the damage by...].\"" },
            { label: "Result", math: "\"[Outcome, with a number if you have one].\"" },
            { label: "Lesson and proof you applied it", math: "\"Since then I [concrete habit], and on [later project] that meant [result].\"", note: "The second half is what separates strong answers." },
          ],
          takeaway: "A failure answer is scored on ownership and on the change you made afterward. The size of the failure matters much less.",
        },
      ],
      keyPoints: [
        "STAR: Situation, Task, Action, Result, plus a Lesson. Spend about 60% on Action.",
        "Say \"I\". Quantify the result when you honestly can.",
        "Prepare 5 or 6 true stories that flex across teamwork, failure, leadership, conflict, deadlines and persuasion.",
        "Failure: real mistake, owned, fixed, and a habit you changed. Weakness: real, with a plan you are already following.",
        "Overload questions: communicate early, prioritize with the senior person, never silently miss a deadline.",
      ],
    },

    // ------------------------------------------------------------------ L4
    {
      id: 'markets',
      title: 'Market awareness: rates, stocks, M&A, IPOs, private credit',
      minutes: 15,
      hook: "Every banker reads the same morning news. If you can talk about it with numbers, a date and a view, you sound like a colleague instead of a student.",
      intuition: [
        "Interviewers ask \"what's going on in the markets?\" for two reasons. It shows whether you actually follow the business you want to join, and it tests whether you can connect a headline to its effect on deals. A list of headlines fails the second test.",
        "Five things carry most of the conversation. The **policy rate** (what the Fed is doing), **long-term yields** (the 10-year Treasury, which drives borrowing costs and valuations), **equity markets** (the S&P 500), **deal activity** (M&A and IPOs), and **private credit** (the non-bank lenders who now fund many buyouts).",
        "As of 30 November 2026: the Fed's target range is `3.75% to 4.00%`. The FOMC raised it by a quarter point on 16 September 2026, citing elevated inflation, then held on 28 October in a 10 to 2 vote, with both dissenters preferring another hike. The 10-year Treasury yield was `4.93%`, up from `4.18%` at the end of 2025. The S&P 500 closed November at `7,344.73`, down about 3% for the month and up about 7% for the year.",
        "Deals: Mergermarket reported global M&A of about `$4.44tn` in the first nine months of 2026, up 27% year over year and second only to 2021 for that period, with more than 72% of it in the first half. Momentum slowed in the third quarter, and financial sponsor investment was down 11%. On IPOs, SpaceX priced a `$75bn` IPO at `$135` a share on 11 June 2026, which Renaissance Capital called the largest IPO ever.",
        "Private credit: a Congressional Research Service note from April 2026 put the U.S. market at nearly `$2 trillion` (citing a Fidelity estimate) and described several non-traded private credit funds receiving redemption requests above their usual cap of about 5% of NAV per quarter in early 2026. The worry centers on software-heavy loan books and on funds that promise periodic liquidity while holding illiquid loans.",
        "These numbers will be stale by the time you read this. The skill is the routine: know where to check each number, update it the week of your interview, and always say the date. \"As of yesterday's close\" is a phrase that earns credibility.",
      ],
      analogy: {
        title: "Mental model: rates are the price of time",
        body: [
          "Higher rates make future cash worth less today, so valuations get pressured. They make debt more expensive, so leveraged buyers can borrow less for the same EBITDA. And they make CEOs more cautious about big bets.",
          "But 2026 is a useful reminder that rates are one input among several. The 10-year rose about 75 basis points over the year and global M&A still ran well ahead of 2025 through September, driven by large strategic deals. Good answers hold both ideas at once.",
        ],
      },
      terms: [
        { term: "Federal funds target range", definition: "The overnight rate the Fed targets. Moves short-term borrowing costs, including the floating rates on leveraged loans. `3.75% to 4.00%` as of the 28 October 2026 FOMC statement." },
        { term: "10-year Treasury yield", definition: "The benchmark long-term risk-free rate. Feeds into mortgage rates, corporate bond yields, discount rates and equity valuations. `4.93%` on 30 November 2026 (FRED)." },
        { term: "Basis point (bp)", definition: "One hundredth of a percentage point. A move from `4.18%` to `4.93%` is `+75bp`." },
        { term: "Strategic vs. sponsor M&A", definition: "Strategics are operating companies buying for synergies, often with stock. Sponsors are private equity funds buying with debt, so they are more rate-sensitive." },
        { term: "Private credit / direct lending", definition: "Loans made by non-bank funds directly to companies, often to finance buyouts. Competes with bank-led leveraged loans and high-yield bonds." },
        { term: "Semi-liquid fund / non-traded BDC", definition: "A vehicle that holds illiquid loans but lets investors redeem periodically, typically capped at about 5% of NAV per quarter." },
      ],
      worked: [
        {
          title: "Turning levels into talking points",
          setup: "S&P 500 closes from FRED: `6,845.50` on 31 Dec 2025, `7,580.07` on 30 Oct 2026, `7,344.73` on 30 Nov 2026. 10-year yield: `4.18%` on 31 Dec 2025, `4.93%` on 30 Nov 2026.",
          steps: [
            { label: "S&P 500, November", math: "(7,344.73 − 7,580.07) ÷ 7,580.07 = −235.34 ÷ 7,580.07 ≈ -{−3.1%}" },
            { label: "S&P 500, year to date", math: "(7,344.73 − 6,845.50) ÷ 6,845.50 = 499.23 ÷ 6,845.50 ≈ +{7.3%}" },
            { label: "10-year yield move this year", math: "4.93% − 4.18% = 0.75% = +{75bp}" },
            { label: "Say it in one breath", note: "\"As of the end of November, the S&P is up about 7% on the year after a roughly 3% drop in November, and the 10-year is near 4.9%, about 75 basis points higher than where it started the year.\"" },
          ],
          takeaway: "Two levels, two changes, one date. That sentence alone puts you ahead of most candidates.",
        },
        {
          title: "Why higher rates shrink a buyout (illustrative)",
          setup: "Hypothetical target with `$100m` EBITDA. Lenders require `EBITDA ÷ interest` of at least `2.0x`. Compare an all-in borrowing cost of `8.0%` with `9.5%`.",
          steps: [
            { label: "Maximum interest the company can carry", math: "100 ÷ 2.0 = 50" },
            { label: "Maximum debt at 8.0%", math: "50 ÷ 8.0% = 625  →  6.3x EBITDA" },
            { label: "Maximum debt at 9.5%", math: "50 ÷ 9.5% ≈ 526  →  5.3x EBITDA" },
            { label: "Lost borrowing capacity", math: "625 − 526 ≈ -{99}", note: "The sponsor must write a bigger equity check or pay a lower price." },
          ],
          takeaway: "A 1.5-point rise in borrowing cost cut debt capacity by about a full turn of EBITDA. That is the mechanism behind \"higher rates slow sponsor M&A\".",
        },
        {
          title: "The weekly routine (about 4 hours a week)",
          setup: "Market facts expire. A fixed routine keeps you current without cramming the night before.",
          steps: [
            { label: "Daily, 20 minutes", math: "WSJ markets + FT or Bloomberg headlines", note: "Note one rates item, one equities item, one deal." },
            { label: "Weekly, 30 minutes", math: "Pull levels from FRED (SP500, DGS10) and the latest FOMC statement", note: "Write the date next to each number." },
            { label: "Weekly, 30 minutes", math: "Read one bank's public research or outlook piece", note: "Many banks, Goldman included, post M&A and markets outlooks on their public sites." },
            { label: "Weekly, 45 minutes", math: "Pick one new deal announcement and read the press release", note: "Find the 8-K exhibit on SEC EDGAR: price, multiple, synergies, financing, advisors." },
            { label: "Weekly, 15 minutes", math: "Update a one-page sheet: rates, S&P, M&A trend, IPOs, private credit, your two deals, your stock" },
            { label: "Total", math: "7 × 20 + 30 + 30 + 45 + 15 = 140 + 120 = 260 min ≈ 4.3 hr", note: "Trim the daily reading to 15 minutes and it is about 3.75 hours." },
          ],
          takeaway: "The one-page sheet is the product. Re-read it the morning of every interview and update anything older than a week.",
        },
      ],
      keyPoints: [
        "Know five things with dates: Fed range, 10-year yield, S&P 500 level and trend, M&A and IPO activity, one private credit theme.",
        "As of late November 2026: Fed `3.75% to 4.00%` (hiked in September, held in October); 10-year `4.93%`; S&P 500 `7,344.73`, down about 3% in November, up about 7% YTD.",
        "2026 M&A: about `$4.44tn` through September, up 27%, with a third-quarter slowdown; sponsor investment down 11%. SpaceX's `$75bn` IPO in June set a record.",
        "Always connect a fact to deals: rates drive debt capacity, valuations and CEO confidence.",
        "Never give a market number without a date, and update everything the week of your interview.",
      ],
    },

    // ------------------------------------------------------------------ L5
    {
      id: 'deals-and-pitches',
      title: '"Walk me through a recent deal" and "pitch me a stock"',
      minutes: 15,
      hook: "Both questions ask the same thing: can you take a public event, explain why it happened, and say whether it made sense, in about two minutes.",
      intuition: [
        "When a banker asks about a recent deal, they are checking whether you read past the headline. Anyone can say \"Company A bought Company B.\" A candidate who can give the price, the multiple, why the buyer did it, how it was paid for and what could go wrong sounds like someone who could work on the next one.",
        "Use a fixed order so you never freeze: **headline** (who, what, when, how much), **rationale** (why the buyer wanted it), **valuation** (multiple, premium, synergies), **structure and financing** (cash, stock, debt), **your view and risks**, then **status**. Six beats, about two minutes.",
        "Pick a deal you can defend under follow-up questions. That means you have read the actual press release, you know the numbers, and you have a view. It also means checking whether the firm you are interviewing with advised on it, which is easy to find in the release and gives you a natural question for your interviewer.",
        "A stock pitch has a similar spine with a different ending: a **recommendation** (buy or sell, with a target), **two or three reasons** the market is mispricing it, **valuation** that gets you to the target, **catalysts** that will make the market notice, and **risks** with what would change your mind. Banking interviewers mostly want to see structured thinking, so a mid-cap you understand beats a mega-cap everyone already owns.",
      ],
      analogy: {
        title: "Real-world anchor: Kimberly-Clark and Kenvue",
        body: [
          "On 3 November 2025, Kimberly-Clark (Huggies, Kleenex) agreed to buy Kenvue (Tylenol, Neutrogena, Listerine) in a cash-and-stock deal valuing Kenvue at about `$48.7bn` of enterprise value. The joint release listed PJT Partners and J.P. Morgan as Kimberly-Clark's financial advisors, and Centerview and Goldman Sachs as Kenvue's.",
          "It is a clean teaching deal: a strategic buyer, a mix of cash and stock, a clear synergy story, a visible market reaction (the AP reported that Kimberly-Clark's shares slumped more than 13% on announcement day), antitrust remedies, and a completed close on 2 November 2026. The worked example below walks through it in the six-beat order.",
        ],
      },
      terms: [
        { term: "Enterprise value (deal)", definition: "Equity purchase price plus the target's net debt assumed. The number multiples are quoted on." },
        { term: "Exchange ratio", definition: "Shares of the buyer issued per target share in a stock deal. Fixes the share count, so the value received moves with the buyer's stock price." },
        { term: "Run-rate synergies", definition: "Annual cost savings or extra profit expected once integration is complete, excluding one-time costs to achieve them." },
        { term: "Accretion / dilution", definition: "Whether the buyer's EPS goes up or down after the deal. Companies often guide to accretion \"by year 2\" once synergies arrive." },
        { term: "Remedy", definition: "A commitment (often a divestiture) a regulator requires to approve a deal." },
        { term: "Catalyst", definition: "A specific, datable event (earnings, product launch, spin-off, buyback) that could close the gap between price and your target." },
      ],
      worked: [
        {
          title: "Walk me through a recent deal: Kimberly-Clark / Kenvue",
          setup: "Terms from the 3 November 2025 announcement (SEC 8-K exhibit): each Kenvue share received `$3.50` cash plus `0.14625` Kimberly-Clark shares, worth `$21.01` total at Kimberly-Clark's 31 October 2025 close. EV about `$48.7bn`, about `14.3x` Kenvue LTM adjusted EBITDA, or `8.8x` including `$2.1bn` of expected run-rate synergies.",
          steps: [
            { label: "Beat 1, headline", note: "Kimberly-Clark agreed in November 2025 to buy Kenvue for about $48.7bn of EV in cash and stock; the deal closed on 2 November 2026." },
            { label: "Implied Kimberly-Clark share price behind the $21.01", math: "(21.01 − 3.50) ÷ 0.14625 = 17.51 ÷ 0.14625 ≈ $119.73" },
            { label: "Mix of consideration", math: "Cash 3.50 ÷ 21.01 ≈ 17%; stock ≈ 83%", note: "Mostly stock, so Kenvue holders share the combined company's risk. Pro forma ownership about 54% Kimberly-Clark, 46% Kenvue." },
            { label: "Beat 2, rationale", note: "Complementary consumer health and personal care brands, broader category and geographic reach, Kimberly-Clark's commercial engine applied to Kenvue's brands. Combined 2025 projected revenue about $32bn and adjusted EBITDA about $7bn." },
            { label: "Beat 3, valuation: implied Kenvue LTM adjusted EBITDA", math: "48.7 ÷ 14.3 ≈ $3.4bn" },
            { label: "Check the synergy-adjusted multiple", math: "48.7 ÷ (3.4 + 2.1) = 48.7 ÷ 5.5 ≈ 8.8x  ✓", note: "Synergies: about $1.9bn cost plus $500m revenue-driven profit, less about $300m reinvestment; about $2.5bn of cash costs to achieve." },
            { label: "Beat 4, structure and financing", note: "Committed financing from JPMorgan; part of the cash funded by Kimberly-Clark's planned sale of a 51% stake in its International Family Care and Professional business. Guided to adjusted EPS accretion by year 2." },
            { label: "Beat 5, your view and risks", note: "Bull case: if the $2.1bn arrives, the buyer paid under 9x synergized EBITDA. Bear case: the market's negative reaction suggests doubts about integration, leverage and Kenvue-specific risks; synergies take years and cost $2.5bn to achieve." },
            { label: "Beat 6, status", note: "Shareholders of both companies approved on 29 January 2026; New Zealand's Commerce Commission cleared it on 24 August 2026 on condition that Kenvue's feminine hygiene business in New Zealand and Australia be sold; closed 2 November 2026." },
          ],
          takeaway: "Six beats, real numbers, a view, and a dated status. Then stop and let them pick which beat to push on.",
        },
        {
          title: "Pitch me a stock: the arithmetic of a target price (hypothetical)",
          setup: "Hypothetical Company X trades at `$80`. Consensus next-year EPS is `$5.00`, so it trades at `16x`. Peers trade near `20x`. Your thesis says EPS will be `$5.50` and the multiple re-rates to `18x`. Bear case: EPS `$4.75` at `15x`.",
          steps: [
            { label: "Current multiple", math: "80 ÷ 5.00 = 16x" },
            { label: "Bull target", math: "5.50 × 18 = $99" },
            { label: "Upside", math: "(99 − 80) ÷ 80 = 19 ÷ 80 ≈ +{24%}" },
            { label: "Bear value", math: "4.75 × 15 = $71.25" },
            { label: "Downside", math: "(71.25 − 80) ÷ 80 = −8.75 ÷ 80 ≈ -{−11%}" },
            { label: "Reward to risk", math: "24 ÷ 11 ≈ 2.2 to 1", note: "Name the catalyst that gets you there and the one data point that would make you sell." },
          ],
          takeaway: "A pitch is a recommendation plus a number. Thesis, valuation, catalyst, risk, in that order, in under two minutes.",
        },
      ],
      keyPoints: [
        "Deal walk in six beats: headline, rationale, valuation, structure and financing, your view and risks, status.",
        "Read the actual press release (the 8-K exhibit on EDGAR). It lists price, multiples, synergies, financing and advisors.",
        "Kimberly-Clark / Kenvue: about $48.7bn EV, $3.50 cash + 0.14625 shares, 14.3x LTM adjusted EBITDA or 8.8x with $2.1bn synergies; closed 2 November 2026.",
        "Stock pitch: recommendation and target, 2 or 3 reasons the market is wrong, valuation, catalysts, risks and what would change your mind.",
        "Prepare one deal you like, one you are skeptical of, and one stock. Know them cold, with dates.",
      ],
    },

    // ------------------------------------------------------------------ L6
    {
      id: 'mental-math',
      title: 'Mental math, IRR shortcuts and brainteasers',
      minutes: 12,
      hook: "Bankers check numbers in their heads all day. A quick, calm estimate tells them you will catch the error in a deck before the client does.",
      intuition: [
        "Interviewers drop arithmetic into conversation: what is 15% of 640, what IRR is 3x in five years, a stock fell 20% and then rose 20%, where is it now. They care less about the exact answer than about whether you have a method and stay calm.",
        "Most of it rests on a few tricks. Percent changes are always measured from the starting value. Products near a round number collapse with the difference of squares. And compounding has anchors you can memorize, so IRR questions become lookups plus a little interpolation.",
        "Estimation questions (how many gas stations are in the U.S.?) are about structure. State your assumptions out loud, round aggressively, compute, and then sanity-check the answer against something you know. A clean structure with a rough answer beats a precise number you cannot explain.",
        "Brainteasers are rarer than they used to be, but they still appear. When one does, slow down, restate it, and think aloud. The classic ones are designed so the fast intuitive answer is wrong.",
      ],
      terms: [
        { term: "Percent change", definition: "`(New − Old) ÷ Old`. Up 25% and down 20% can describe the same two prices, depending on which one you start from." },
        { term: "Difference of squares", definition: "`(a − b)(a + b) = a² − b²`. Turns `48 × 52` into `2,500 − 4`." },
        { term: "Rule of 72", definition: "Years to double ≈ `72 ÷ annual rate (%)`. Works best between about 6% and 25%." },
        { term: "IRR (single in, single out)", definition: "`MOIC^(1/years) − 1`. Use anchors: 2x in 5 years ≈ 15%, 2.5x ≈ 20%, 3x ≈ 25%." },
        { term: "Fermi estimate", definition: "A rough estimate built from stated assumptions. Graded on structure and sanity checks." },
      ],
      worked: [
        {
          title: "Percent changes that trip people up",
          setup: "A stock moves between `$80` and `$100`. Separately, a position rises 50% and then falls 50%.",
          steps: [
            { label: "From 80 to 100", math: "(100 − 80) ÷ 80 = 20 ÷ 80 = +{25%}" },
            { label: "From 100 back to 80", math: "(80 − 100) ÷ 100 = -{−20%}", note: "Same $20, different base." },
            { label: "Up 50% then down 50%", math: "100 × 1.5 = 150  →  150 × 0.5 = 75  →  -{−25%}" },
            { label: "To get back from a 20% loss", math: "1 ÷ 0.8 − 1 = 25% gain needed" },
          ],
          takeaway: "Always ask \"percent of what?\" Losses need bigger percentage gains to recover.",
        },
        {
          title: "Fast multiplication and percentages",
          setup: "No calculator. Use round numbers and known squares.",
          steps: [
            { label: "35 × 45", math: "(40 − 5)(40 + 5) = 1,600 − 25 = 1,575" },
            { label: "48 × 52", math: "(50 − 2)(50 + 2) = 2,500 − 4 = 2,496" },
            { label: "17 × 23", math: "(20 − 3)(20 + 3) = 400 − 9 = 391" },
            { label: "15% of 640", math: "10% = 64; 5% = 32  →  64 + 32 = 96" },
            { label: "12% of 450", math: "10% = 45; 2% = 9  →  54" },
            { label: "7 × 1.15 (growth on a base)", math: "7 + 7 × 0.15 = 7 + 1.05 = 8.05" },
          ],
          takeaway: "Break every product into a round number plus a small correction.",
        },
        {
          title: "IRR from a multiple, in your head",
          setup: "Single investment, single exit, no interim cash.",
          steps: [
            { label: "2x in 5 years", math: "1.15^5 ≈ 2.01  →  ≈ 15%" },
            { label: "3x in 5 years", math: "1.25^5 ≈ 3.05  →  ≈ 25%" },
            { label: "2x in 4 years by the Rule of 72", math: "72 ÷ 4 = 18%  (exact: 2^(1/4) − 1 ≈ 18.9%)" },
            { label: "3x in 4 years", math: "1.3^4 = 1.69 × 1.69 ≈ 2.86 (a bit short)  →  ≈ 32%  (exact 3^(1/4) − 1 ≈ 31.6%)" },
            { label: "3x in 6 years", math: "1.2^6 = 1.44 × 1.44 × 1.44 ≈ 2.99  →  ≈ 20%" },
          ],
          takeaway: "Memorize the 15 / 20 / 25% anchors for 2x / 2.5x / 3x over five years, then nudge: shorter hold, higher IRR.",
        },
        {
          title: "Estimation: gas stations in the U.S. (structure, not a fact)",
          setup: "Every input is an assumption you state out loud. Round to keep the math easy.",
          steps: [
            { label: "Population (round)", math: "≈ 300m people" },
            { label: "Cars, assuming 1 per 1.5 people", math: "300 ÷ 1.5 = 200m cars" },
            { label: "Fill-ups, assuming once a week", math: "200m ÷ 7 ≈ 28.6m per day" },
            { label: "Capacity per station, assuming 8 pumps × 2 fills/hour × 16 hours", math: "8 × 2 × 16 = 256  →  call it 250 per day" },
            { label: "Stations needed", math: "28.6m ÷ 250 ≈ 114,000" },
            { label: "Sensitivity", note: "If cars fill every 10 days instead of 7, demand falls by 30%, and so does the estimate. Say which assumption you are least sure of." },
          ],
          takeaway: "Population, usage, frequency, capacity, divide, sanity-check. The interviewer is grading the chain.",
        },
      ],
      keyPoints: [
        "Percent change is always from the starting value. Up 50% then down 50% leaves you down 25%.",
        "Difference of squares turns near-round products into one subtraction.",
        "IRR anchors: 2x / 2.5x / 3x over 5 years ≈ 15% / 20% / 25%. Rule of 72 for doubling.",
        "Estimation: say assumptions, round, compute, sanity-check, name the weakest assumption.",
        "Brainteasers: restate the question, distrust your first instinct, think aloud.",
      ],
    },
  ],

  questions: [
    // ------------------------------------------------------------------ EASY
    {
      id: 'e1',
      kind: 'easy',
      lessonId: 'superday-format',
      prompt: "Do you have any questions for me?",
      answer: [
        "Always yes. Have two or three ready for each interviewer, and make at least one specific to them (their group, their path, something they mentioned earlier in the conversation).",
        "Tailor to seniority. Analysts: day-to-day work, what surprised them, how they learned. Associates and VPs: what separates strong analysts, how the group's deal flow has changed. MDs: where they see the business going, what client conversations are like right now.",
        "Avoid anything you could look up, anything about compensation or hours, and \"how did I do?\".",
      ],
      script:
        "Yes, thanks. You mentioned you joined [group] after [their earlier role or path]. What made you choose that group, and what does a strong first-year analyst there do differently from an average one? And given how [current market theme, e.g. higher long-term rates] has played out this year, how has that changed the conversations you're having with clients?",
    },
    {
      id: 'e2',
      kind: 'easy',
      lessonId: 'your-story',
      prompt: "Walk me through your resume.",
      answer: [
        "Chronological, 60 to 120 seconds, ending at why you want this job. Lead with a one-line headline so the listener knows where you are going.",
        "Give each major experience one sentence on what you did and one on what you learned, and spend the most time on the experience closest to banking.",
        "Finish with why banking and why this firm, then stop and let them choose what to ask about.",
      ],
      script:
        "Sure. I'm a [year] at [school] studying [major]. I got interested in finance when [specific moment]. At [org/role], I [concrete action with a number], which taught me [lesson]. Then at [org/role], I [concrete action], and that's where I realized I liked [part of the work that resembles banking]. Talking with [bankers you met] about [what they described] made it clear that banking is where I'd learn fastest, which is why I'm excited about [group] here.",
    },
    {
      id: 'e3',
      kind: 'easy',
      lessonId: 'your-story',
      prompt: "Why investment banking?",
      answer: [
        "Two or three reasons tied to the actual work: exposure to major corporate decisions, the speed of learning, working in small teams toward deadlines, and the skills it builds.",
        "Support each reason with evidence from your own experience or conversations with bankers. Show you know what the job involves, including the hours.",
        "Avoid leading with money, prestige or \"exit opportunities\".",
      ],
      script:
        "Three reasons. First, I want to be close to the biggest decisions companies make, and in banking you see a deal from the strategic question through to execution. Second, I learn best under pressure in small teams. At [experience], [one sentence of evidence]. Third, I've spoken with [bankers you met], and what they described, [specific detail], matched what I enjoyed most about [experience]. I know the hours are demanding, and I'd rather spend them learning this fast.",
    },
    {
      id: 'e4',
      kind: 'easy',
      lessonId: 'your-story',
      prompt: "Why Goldman Sachs?",
      answer: [
        "Use evidence nobody else has: people you spoke with, the group you want and why, and a deal or piece of public research from the firm that you studied.",
        "Facts you can state from public sources: Goldman's investment banking sits in its Global Banking & Markets segment, which also includes FICC and equities. Its Q3 2026 earnings release reported investment banking fees of $3.22bn, up 21% year over year. It was among the joint bookrunners on SpaceX's June 2026 IPO and advised Kenvue on its sale to Kimberly-Clark.",
        "Do not just say \"the brand\" or \"the best bank\". Every candidate says that.",
      ],
      script:
        "Two things. First, the people. I spoke with [name or role] in [group], and [specific thing they said] stuck with me because [why it matters to you]. Second, the work. I studied [deal Goldman advised on, e.g. Kenvue's sale to Kimberly-Clark], and I was interested in [specific aspect]. I'd like to start in [group] because [reason], and Goldman's position in [area] means I'd see that kind of work early.",
    },
    {
      id: 'e5',
      kind: 'easy',
      lessonId: 'behavioral',
      prompt: "Tell me about a time you worked on a team that faced a difficult challenge.",
      answer: [
        "Use STAR with a one-line headline. Keep situation and task short and spend most of the time on what you personally did.",
        "Show a specific action that helped the team: dividing work, resolving a disagreement, catching a mistake, or keeping a deadline.",
        "End with a result (a number if you have one) and one sentence on what you would carry into an analyst class.",
      ],
      script:
        "The one that comes to mind is [headline]. Our team of [number] had to [task] by [deadline], and [the challenge]. I [first action], then [second action], and when [complication] came up, I [third action]. We [result, with a number if possible]. What I took from it is [lesson], and it's how I'd approach a deal team with a tight timeline.",
    },
    {
      id: 'e6',
      kind: 'easy',
      lessonId: 'markets',
      prompt: "What's going on in the markets right now?",
      answer: [
        "Give levels, changes and a date, then connect them to deals. Update every number the week of your interview.",
        "As of 30 November 2026: Fed funds target range 3.75% to 4.00% after a September hike and an October hold; 10-year Treasury 4.93%, up about 75bp on the year; S&P 500 7,344.73, down about 3% in November and up about 7% YTD.",
        "Deals: global M&A about $4.44tn through September (Mergermarket), up 27%, but slowing in Q3, with financial sponsor investment down 11%. SpaceX's $75bn IPO in June was the largest ever. Private credit funds have faced elevated redemption requests.",
      ],
      script:
        "As of [date], the Fed is at [range] after [last move], and the 10-year is around [level], up [change] this year because [reason in one clause]. The S&P is at about [level], [change] year to date. For banking, the interesting part is that M&A has been strong anyway, about [figure] through [period] per [source], driven by large strategic deals, while sponsor activity has been softer because financing costs more. I'm watching [one theme] next.",
    },
    {
      id: 'e7',
      kind: 'easy',
      lessonId: 'deals-and-pitches',
      prompt: "Walk me through a recent deal you've followed.",
      answer: [
        "Six beats: headline, rationale, valuation, structure and financing, your view and risks, status.",
        "Example: Kimberly-Clark / Kenvue. About $48.7bn EV; $3.50 cash plus 0.14625 Kimberly-Clark shares per Kenvue share ($21.01 at announcement); about 14.3x LTM adjusted EBITDA or 8.8x with $2.1bn run-rate synergies; closed 2 November 2026.",
        "Have a view. Know the risks. Know who advised.",
      ],
      script:
        "One I've followed is [buyer]'s acquisition of [target], announced [date] at about [EV]. The logic was [rationale in one sentence]. The price was about [multiple], or [synergy-adjusted multiple] including [synergies]. It was paid with [cash/stock mix] and financed by [source]. I think it [makes sense / is risky] because [reason], and the main risk is [risk]. It [closed on date / is pending approval from whom].",
    },
    {
      id: 'e8',
      kind: 'easy',
      lessonId: 'mental-math',
      prompt: "Revenue went from $80m to $100m. What's the growth rate? If it falls back to $80m next year, what's the decline?",
      answer: [
        "Growth: (100 − 80) ÷ 80 = 25%.",
        "Decline: (80 − 100) ÷ 100 = −20%. Same dollar change, different base.",
        "Bonus point: to recover from a 20% drop you need a 25% gain.",
      ],
      script:
        "Going from 80 to 100 is a 20 million increase on a base of 80, so that's 25% growth. Falling back from 100 to 80 is the same 20 million, but now measured against 100, so it's a 20% decline. The asymmetry is why a 20% drop needs a 25% gain to get back to even.",
    },

    // ------------------------------------------------------------------ HARD
    {
      id: 'h1',
      kind: 'hard',
      lessonId: 'superday-format',
      prompt: "Where else are you interviewing, and is Goldman your first choice?",
      direct:
        "Be honest and brief. Say you are recruiting at a few banks (by category, not a long list), that you are focused on [group] work, and give one specific reason this firm is at the top of your list. Do not pretend you have no other options, and do not run down other banks.",
      steps: [
        "Acknowledge the process: \"I'm recruiting at a handful of banks, mostly for [group/product] roles.\"",
        "Stay consistent: the same groups and reasons you gave in your walkthrough.",
        "Give one specific reason for this firm (a person, a group, a deal).",
        "If it is genuinely your first choice, say so plainly. If you are not sure, say you would be very excited to get an offer here and why.",
        "Never invent a competing offer to create urgency.",
      ],
      trap:
        "Saying \"only Goldman\" (not credible), listing every bank in a way that suggests you are spraying applications, criticizing a competitor, or claiming an offer you do not have. Interviewers compare notes, and a story that changes between rooms is worse than an honest one.",
    },
    {
      id: 'h2',
      kind: 'hard',
      lessonId: 'your-story',
      prompt: "Why banking and not consulting or private equity directly?",
      direct:
        "Contrast on the work itself. Consulting gives advice on operations and strategy; banking executes transactions where the advice ends in a signed deal and a capital markets outcome. Private equity invests the firm's own capital and rarely hires undergraduates straight into deals; banking gives broad exposure across many companies and transactions first. Then tie it to your own evidence.",
      steps: [
        "Show you understand each job: consulting (operational and strategic advice, long engagements), PE (investing capital, owning outcomes), banking (advising on and executing transactions).",
        "Name what draws you to banking specifically: transaction execution, capital markets, valuation, seeing many deals early.",
        "Support it with your own experience: \"When I [experience], the part I liked was [deal-like element].\"",
        "If asked about PE later in your career, acknowledge it honestly but make clear banking is the job you want now and would commit to fully.",
      ],
      trap:
        "Saying banking is \"the best way to get into PE\" (you just told them you plan to leave), or describing consulting dismissively. Another ding: not knowing what consultants or PE investors actually do, which suggests you have not done the homework.",
    },
    {
      id: 'h3',
      kind: 'hard',
      lessonId: 'behavioral',
      prompt: "Your MD asks for something overnight, and you are already overloaded with work for a VP on another deal. What do you do?",
      direct:
        "Say yes to the MD's request in spirit, then immediately make the conflict visible. Tell the MD what you are already working on and when it is due, propose a timeline or a scoped-down version, and loop in the VP so the seniors decide priorities. Never silently miss either deadline.",
      steps: [
        "Clarify the ask: what exactly is needed, in what form, by when, and for what meeting.",
        "Estimate both workloads honestly (\"the MD's request is about four hours; the VP's model is about six\").",
        "Communicate right away, not at 3 a.m.: tell the MD you are on the VP's [deliverable] due [time] and ask how to prioritize.",
        "Offer options: a first version by a set time, help from another analyst, or a short extension on the less urgent item.",
        "Inform the VP so nobody is surprised. Then deliver what you committed to, and flag any slippage early.",
      ],
      trap:
        "\"I'd just pull an all-nighter and do both\" sounds committed but ignores the risk of two half-finished products with errors. Equally bad: refusing the MD, or choosing a priority yourself without telling either senior. They are testing communication and judgment far more than stamina.",
    },
    {
      id: 'h4',
      kind: 'hard',
      lessonId: 'markets',
      prompt: "Where do you see rates in a year, and how would that affect M&A?",
      direct:
        "Anchor on today, give a view with a reason, then give the M&A effect in both directions. As of late November 2026 the Fed is at 3.75% to 4.00% after hiking in September and holding in October, with two dissenters wanting another hike, and the 10-year is about 4.9%. If inflation stays sticky, rates stay high or rise, which keeps pressure on sponsor deals but leaves strategic stock deals relatively unaffected. If inflation cools and the Fed eases, financing costs fall and sponsor activity should pick up.",
      steps: [
        "State current levels with a date and source (FOMC statement, FRED).",
        "Give a base case with one reason (e.g. the October statement described inflation as elevated and growth as strong, which argues against near-term cuts).",
        "Explain the channels: borrowing costs and debt capacity, valuation multiples through discount rates, CEO and board confidence.",
        "Split by buyer: sponsors are rate-sensitive (debt-funded); strategics paying in stock less so. 2026 data fits: total M&A up 27% through September while financial sponsor investment fell 11% (Mergermarket).",
        "Quantify the debt channel if asked: at a 2.0x coverage minimum, $100m EBITDA supports $625m of debt at 8.0% but only about $526m at 9.5%.",
        "Close with what would change your view (inflation prints, the next FOMC decision, credit spreads).",
      ],
      trap:
        "Giving a confident point forecast with no reasoning, not knowing current levels, or saying \"higher rates kill M&A\" when 2026 shows near-record strategic activity alongside higher rates. Interviewers want a framework and a reasoned view; nobody expects you to call rates correctly.",
    },
    {
      id: 'h5',
      kind: 'hard',
      lessonId: 'markets',
      prompt: "What is one thing in markets that surprised you recently?",
      direct:
        "Pick something from the last few weeks, state what you expected, what happened, and why you think it happened, with dates and numbers. Example from 2026: the Fed raised rates in September after cutting in late 2025, and the 10-year rose about 75bp on the year, yet global M&A through September was the second-strongest on record. Expectation: higher rates would cool dealmaking. Reality: large strategic deals kept going while sponsor deals slowed.",
      steps: [
        "Choose something recent and specific. Check it is still true the week of your interview.",
        "State your prior expectation in one sentence.",
        "State what actually happened, with a number and date.",
        "Give your explanation (and acknowledge it might be incomplete).",
        "Say what you are watching next to see if you are right.",
      ],
      trap:
        "Naming something months old, giving a headline with no explanation, or picking a topic you cannot defend for two follow-up questions. Also weak: a surprise with no prior (\"I was surprised stocks went up\"). The answer is scored on reasoning.",
    },
    {
      id: 'h6',
      kind: 'hard',
      lessonId: 'deals-and-pitches',
      prompt: "Tell me about a deal you think was a mistake.",
      direct:
        "Pick a deal with a clear, defensible flaw, judge it on what was knowable at the time, and use a framework: price paid versus value created, synergy assumptions, strategic fit, financing risk, execution. A classic historical example is the AOL and Time Warner merger, announced in 2000, which ended in large write-downs and a separation in 2009. For a recent deal, argue the skeptic's case fairly and say what would prove you wrong.",
      steps: [
        "Choose a deal you know well. Check whether this firm advised on it; if so, choose another or be especially fair.",
        "State the thesis the buyer gave.",
        "Identify the flaw: overpaying, synergies that depended on things outside management's control, poor fit, too much leverage, or bad timing.",
        "Separate hindsight from judgment: what could the buyer have known when it signed?",
        "Say what you would have done instead (lower price, more stock, walk away).",
        "If using a recent deal, note the market's reaction as evidence (e.g. a buyer's stock falling on announcement) and name the data that would show the deal working.",
      ],
      trap:
        "Pure hindsight (\"it was a mistake because the stock fell\"), refusing to answer (\"every deal has merits\"), or trashing a deal the interviewer's own firm advised on without knowing it. Weak candidates also cannot name the price or the stated rationale.",
    },
    {
      id: 'h7',
      kind: 'hard',
      lessonId: 'deals-and-pitches',
      prompt: "Pitch me a stock. Why is the market wrong?",
      direct:
        "Recommendation first, with a target and time frame. Then two or three specific reasons the market is mispricing it, the valuation that gets you to the target, a catalyst, and the risks with what would change your mind. The \"why is the market wrong\" part is the core: name what consensus believes and why you see it differently.",
      steps: [
        "Recommendation: \"I'd buy [company] at about [price], with a 12-month target of [target], roughly [x]% upside.\"",
        "Consensus view: \"The market thinks [belief], which is why it trades at [multiple] versus peers at [multiple].\"",
        "Your edge: one or two reasons, with evidence (segment data, pricing, a new product, a cost program).",
        "Valuation: your EPS or EBITDA estimate × a justified multiple = target. Show the bear case too.",
        "Catalyst: a datable event within your time frame.",
        "Risks: the one or two things that would break the thesis, and the signal that would make you sell.",
      ],
      trap:
        "Pitching a mega-cap everyone owns with no differentiated view, having no valuation or target, citing only things you like about the product, or being unable to name a single risk. Also a ding: pitching a stock you have not checked within the last week.",
    },
    {
      id: 'h8',
      kind: 'hard',
      lessonId: 'mental-math',
      prompt: "A deal returns 3x in 4 years. What's the IRR, roughly? What if it takes 6 years?",
      direct:
        "About 32% over 4 years: 1.3^4 is about 2.86, a little short of 3, so it is slightly above 30%. Over 6 years it is about 20%: 1.2^6 is about 2.99. Two extra years cut the IRR by about 12 points with the same multiple.",
      steps: [
        "4 years: try 30%. 1.3² = 1.69; 1.69² ≈ 2.86. Just under 3, so nudge up: ≈ 32% (exact 3^(1/4) − 1 ≈ 31.6%).",
        "6 years: try 20%. 1.2² = 1.44; 1.44³ = 1.44 × 1.44 × 1.44 ≈ 2.07 × 1.44 ≈ 2.99. So ≈ 20%.",
        "Sanity check with anchors: 3x in 5 years ≈ 25%, which sits between 32% and 20%.",
        "Point to make: MOIC is unchanged, so the time difference is the entire IRR gap.",
      ],
      trap:
        "Dividing the total gain by years (200% ÷ 4 = 50%) ignores compounding and is badly wrong. Freezing and asking for a calculator is the other ding. Say \"roughly\", show the anchor, and move on.",
    },
  ],

  cheatSheet: [
    {
      title: 'Superday format & etiquette',
      items: [
        { kind: 'rule', text: "Typical path: application → recorded video interview → Superday → offer decision. Goldman's student careers page calls the first interview a recorded HireVue video interview (checked December 2026)." },
        { kind: 'rule', text: "Superday (M&I's typical description): `3 to 6` back-to-back interviews of about `30` minutes, mostly one-on-one, with analysts through MDs." },
        { kind: 'rule', text: "Each room mixes: your story, a few technicals, markets or a deal, then your questions." },
        { kind: 'rule', text: "The debrief decides. Consistency across rooms plus one or two advocates wins." },
        { kind: 'table', caption: 'One 30-minute interview', headers: ['Segment', 'Minutes'], rows: [
          ['Greeting', '3'],
          ['Resume walk', '2'],
          ['Their questions (~6)', '18'],
          ['Your questions', '5'],
          ['Close', '2'],
        ] },
        { kind: 'qa', q: 'What to wear?', a: 'Business formal unless the invitation says otherwise.' },
        { kind: 'qa', q: 'Between interviews?', a: 'Write the name, two topics discussed, and any follow-up you promised.' },
        { kind: 'qa', q: 'Thank-you notes?', a: 'One per interviewer, same day, short, referencing something specific you discussed.' },
        { kind: 'qa', q: "Don't know a technical answer?", a: "Say how you would think about it, give your best attempt, and offer to follow up. Never bluff." },
        { kind: 'qa', q: 'Virtual Superday?', a: 'Quiet room, camera at eye level, tested link, notes off-screen, resume printed.' },
        { kind: 'qa', q: 'Good questions for an analyst?', a: 'What surprised you in your first months? How did you get up the learning curve?' },
        { kind: 'qa', q: 'Good questions for a VP or MD?', a: 'What separates the best analysts? How have client conversations changed this year?' },
        { kind: 'qa', q: 'Questions to avoid?', a: 'Pay, hours, anything on the website, "how did I do?".' },
      ],
    },
    {
      title: 'Your story',
      items: [
        { kind: 'formula', label: 'Resume walk (90 sec)', formula: 'Headline → spark → experience 1 (action + lesson) → experience 2 → evidence you know the job → why here' },
        { kind: 'rule', text: "Word budget: timed pace × minutes. At `150` wpm, 90 seconds ≈ `225` words." },
        { kind: 'rule', text: 'Why banking: 2 or 3 reasons about the work, each backed by your own evidence. No money, prestige or exit talk.' },
        { kind: 'rule', text: 'Why Goldman: people you spoke with, the group and why, a deal or public research you studied.' },
        { kind: 'rule', text: "Public facts you can use: IB sits in Global Banking & Markets; Q3 2026 IB fees `$3.22bn`, `+21%` YoY; a joint bookrunner on SpaceX's June 2026 IPO; advised Kenvue on its sale to Kimberly-Clark." },
        { kind: 'qa', q: 'Tell me about yourself?', a: 'Same as the resume walk. Same story in every room.' },
        { kind: 'qa', q: 'Why this group?', a: 'What the group does, what draws you, who you talked to.' },
        { kind: 'qa', q: 'Biggest weakness?', a: 'A real one, not a disguised strength, plus the specific habit you are using to fix it.' },
        { kind: 'qa', q: 'Why not consulting?', a: 'Banking ends in an executed transaction; you want valuation, capital markets and deal execution.' },
        { kind: 'qa', q: 'Why not PE now?', a: 'Banking first gives breadth across many companies and deals; you want that exposure. Never call banking a stepping stone.' },
        { kind: 'qa', q: 'Where do you see yourself in 5 years?', a: 'Growing in banking, taking on client responsibility, expert in your sector. Keep it credible.' },
      ],
    },
    {
      title: 'Behavioral (STAR)',
      items: [
        { kind: 'table', caption: '2-minute STAR at 150 wpm', headers: ['Part', 'Share', 'Words', 'Seconds'], rows: [
          ['Situation + Task', '20%', '60', '24'],
          ['Action', '60%', '180', '72'],
          ['Result + Lesson', '20%', '60', '24'],
        ] },
        { kind: 'rule', text: 'Lead with a one-line headline. Say "I". Quantify the result.' },
        { kind: 'rule', text: 'Story bank: team conflict, failure, leadership, deadline, persuasion, ethical call.' },
        { kind: 'qa', q: 'Failure?', a: 'Real, owned, fixed, and a habit you changed. Prove the change with a later example.' },
        { kind: 'qa', q: 'Leadership?', a: 'A time you stepped up without a title, organized people, and got a result.' },
        { kind: 'qa', q: 'Conflict with a teammate?', a: 'Focus on how you understood their view and found a solution, not on who was right.' },
        { kind: 'qa', q: 'Disagreed with someone senior?', a: 'Raised it privately with evidence, accepted the decision, executed fully.' },
        { kind: 'qa', q: 'Overloaded and given more?', a: 'Clarify, estimate, tell both seniors early, offer options, deliver. Never silently miss a deadline.' },
        { kind: 'qa', q: 'Made a mistake on a model?', a: 'Flag it immediately to the person who owns the output, fix it, explain the check you added.' },
        { kind: 'qa', q: 'Ethical dilemma?', a: 'Escalate to the right person or compliance; never stay silent.' },
      ],
    },
    {
      title: 'Markets snapshot (as of 30 Nov 2026; update before your interview)',
      items: [
        { kind: 'table', caption: 'Levels and changes', headers: ['Item', 'Level', 'Change', 'Source'], rows: [
          ['Fed funds target', '3.75% to 4.00%', '+25bp on 16 Sep 2026; held 28 Oct (10 to 2)', 'FOMC statements'],
          ['10-year Treasury', '4.93%', '+75bp vs 4.18% at end-2025', 'FRED DGS10'],
          ['S&P 500', '7,344.73', '≈ −3.1% in Nov; ≈ +7.3% YTD', 'FRED SP500'],
          ['Global M&A, 9M26', '≈ $4.44tn', '+27% YoY; Q3 slowdown', 'Mergermarket'],
          ['Sponsor investment, 9M26', '≈ $584bn', '−11% YoY', 'Mergermarket'],
          ['Largest IPO', 'SpaceX, $75bn at $135', 'Priced 11 Jun 2026', 'Renaissance Capital'],
          ['U.S. private credit', 'Nearly $2tn', 'Redemption requests above caps in early 2026', 'CRS (Apr 2026)'],
        ] },
        { kind: 'rule', text: '1bp = 0.01%. A move from `4.18%` to `4.93%` is `+75bp`.' },
        { kind: 'rule', text: 'Higher rates → less debt capacity, lower valuations, more cautious boards. Sponsors feel it more than stock-paying strategics.' },
        { kind: 'rule', text: 'Debt capacity at a `2.0x` coverage floor: `$100m` EBITDA supports `$625m` at 8.0%, about `$526m` at 9.5%.' },
        { kind: 'qa', q: 'What did the Fed do last?', a: 'Held at 3.75% to 4.00% on 28 Oct 2026 after a September hike; two dissenters wanted another hike. Check the December decision.' },
        { kind: 'qa', q: 'Private credit worry?', a: 'Semi-liquid funds holding illiquid loans faced redemption requests above the usual ~5% NAV quarterly cap; software-heavy loan books are a focus.' },
        { kind: 'qa', q: 'Why did M&A stay strong with higher rates?', a: 'Large strategic deals, often stock-funded, carried volume; sponsor activity was weaker.' },
        { kind: 'qa', q: 'IPO market in 2026?', a: "SpaceX's $75bn IPO in June was the largest ever; check recent pricings before you interview." },
      ],
    },
    {
      title: 'Weekly market routine',
      items: [
        { kind: 'rule', text: 'Daily (15 to 20 min): WSJ markets, FT or Bloomberg headlines. One rates item, one equities item, one deal.' },
        { kind: 'rule', text: 'Weekly: pull S&P 500 and 10-year from FRED; re-read the latest FOMC statement at federalreserve.gov.' },
        { kind: 'rule', text: "Weekly: one bank's public outlook or research piece." },
        { kind: 'rule', text: 'Weekly: one new deal. Read the press release (8-K exhibit on SEC EDGAR): price, multiple, synergies, financing, advisors.' },
        { kind: 'rule', text: 'Keep a one-page sheet with a date next to every number. Re-read it the morning of each interview.' },
        { kind: 'qa', q: 'Where to check a deal is real and current?', a: 'The companies\' press release or 8-K on EDGAR, then a reputable outlet for status (approvals, close).' },
      ],
    },
    {
      title: 'Deal walk & stock pitch',
      items: [
        { kind: 'formula', label: 'Deal walk (6 beats)', formula: 'Headline → rationale → valuation → structure & financing → view & risks → status' },
        { kind: 'formula', label: 'Stock pitch', formula: 'Recommendation + target → consensus vs. your view → valuation → catalyst → risks / what changes your mind' },
        { kind: 'formula', label: 'Target price', formula: 'Your EPS × justified P/E', note: 'Show a bear case too and quote reward-to-risk.' },
        { kind: 'formula', label: 'Mixed consideration per share', formula: 'Cash + exchange ratio × acquirer share price' },
        { kind: 'table', caption: 'Kimberly-Clark / Kenvue (announced 3 Nov 2025; closed 2 Nov 2026)', headers: ['Item', 'Value'], rows: [
          ['Consideration per Kenvue share', '$3.50 cash + 0.14625 KMB shares = $21.01 (at 31 Oct 2025 close)'],
          ['Enterprise value', '≈ $48.7bn'],
          ['Multiple', '≈ 14.3x LTM adj. EBITDA; ≈ 8.8x with synergies'],
          ['Run-rate synergies', '≈ $2.1bn ($1.9bn cost + $0.5bn revenue profit − $0.3bn reinvestment)'],
          ['Costs to achieve', '≈ $2.5bn'],
          ['Pro forma ownership', '≈ 54% KMB / 46% Kenvue'],
          ['Accretion guidance', 'Adjusted EPS accretive by year 2'],
          ['Advisors', 'KMB: PJT, J.P. Morgan. Kenvue: Centerview, Goldman Sachs'],
          ['Regulatory', 'NZ Commerce Commission cleared 24 Aug 2026 subject to sale of Kenvue feminine hygiene business in NZ and Australia'],
        ] },
        { kind: 'qa', q: 'What makes a good deal to discuss?', a: 'Recent, public, you know the numbers, you have a view, and you have checked who advised.' },
        { kind: 'qa', q: 'Deal that was a mistake?', a: 'Judge on what was knowable at signing: price, synergy assumptions, fit, financing. AOL / Time Warner (2000) is the classic.' },
        { kind: 'qa', q: 'Why did the acquirer use stock?', a: 'Shares risk with target holders, preserves cash and the credit rating, useful when the buyer thinks its stock is fairly or richly valued.' },
        { kind: 'qa', q: 'How do you evaluate synergies?', a: 'Cost synergies are more reliable than revenue synergies; check timing, costs to achieve, and whether the market believes them.' },
      ],
    },
    {
      title: 'Mental math & brainteasers',
      items: [
        { kind: 'formula', label: 'Percent change', formula: '(New − Old) ÷ Old' },
        { kind: 'formula', label: 'Recovery gain after a loss L', formula: '1 ÷ (1 − L) − 1', note: '20% loss → 25% gain; 50% loss → 100% gain.' },
        { kind: 'formula', label: 'Difference of squares', formula: '(a − b)(a + b) = a² − b²', note: '48 × 52 = 2,496; 35 × 45 = 1,575.' },
        { kind: 'formula', label: 'IRR from MOIC', formula: 'MOIC^(1/n) − 1' },
        { kind: 'formula', label: 'Rule of 72', formula: 'Years to double ≈ 72 ÷ rate' },
        { kind: 'table', caption: 'MOIC → IRR anchors', headers: ['MOIC', '4 yrs', '5 yrs', '6 yrs'], rows: [
          ['2.0x', '≈ 19%', '≈ 15%', '≈ 12%'],
          ['2.5x', '≈ 26%', '≈ 20%', '≈ 16.5%'],
          ['3.0x', '≈ 32%', '≈ 25%', '≈ 20%'],
        ] },
        { kind: 'rule', text: 'Percent of a number: build from 10% and 1% (15% of 640 = 64 + 32 = 96).' },
        { kind: 'rule', text: 'Estimation: state assumptions, round, compute, sanity-check, name the weakest assumption.' },
        { kind: 'qa', q: 'Up 50% then down 50%?', a: 'Down 25%: 100 → 150 → 75.' },
        { kind: 'qa', q: 'Bat and ball cost $1.10; bat costs $1.00 more. Ball?', a: '$0.05 (ball x, bat x + 1.00, so 2x + 1.00 = 1.10).' },
        { kind: 'qa', q: 'Angle between clock hands at 3:15?', a: '7.5°. Hour hand moves 0.5° per minute: 90 + 7.5 = 97.5° vs minute hand 90°.' },
        { kind: 'qa', q: '2x in 4 years, IRR?', a: 'About 19% (Rule of 72 says 18%).' },
        { kind: 'qa', q: '3x in 4 years, IRR?', a: 'About 32%. Not 50%: compounding.' },
      ],
    },
  ],

  sources: [
    { name: 'Federal Reserve: FOMC statement, 28 October 2026', url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm' },
    { name: 'Federal Reserve: FOMC statement, 16 September 2026', url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm' },
    { name: 'Federal Reserve: FOMC statement, 10 December 2025', url: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20251210a.htm' },
    { name: 'FRED: S&P 500 (SP500) daily closes', url: 'https://fred.stlouisfed.org/series/SP500' },
    { name: 'FRED: 10-Year Treasury Constant Maturity (DGS10)', url: 'https://fred.stlouisfed.org/series/DGS10' },
    { name: 'Mergermarket (ION Analytics): Global M&A momentum slows in 3Q26 after record-chasing first half (1 Oct 2026)', url: 'https://ionanalytics.com/insights/mergermarket/global-ma-momentum-slows-in-3q26-after-record-chasing-first-half/' },
    { name: 'Renaissance Capital: SpaceX prices record-setting $75 billion IPO at $135 (11 Jun 2026)', url: 'https://www.renaissancecapital.com/IPO-Center/News/119775/SpaceX-prices-record-setting-$75-billion-IPO-at-$135-as-expected' },
    { name: 'Congressional Research Service: Private Credit Funds Redemption Restrictions (IN12674, updated 2 Apr 2026)', url: 'https://www.everycrsreport.com/reports/IN12674.html' },
    { name: 'Kimberly-Clark and Kenvue joint announcement, SEC 8-K Exhibit 99.1 (3 Nov 2025)', url: 'https://www.sec.gov/Archives/edgar/data/1944048/000110465925105218/tm2529895d1_ex99-1.htm' },
    { name: 'Associated Press (via ABC7): Kimberly-Clark buying Tylenol maker Kenvue in $48.7B deal (3 Nov 2025)', url: 'https://abc7.com/post/kimberly-clark-buying-tylenol-maker-kenvue-cash-stock-deal-worth-487b/18108997/' },
    { name: 'Kimberly-Clark and Kenvue joint release on shareholder approval, SEC 8-K Exhibit 99.1 (29 Jan 2026)', url: 'https://www.sec.gov/Archives/edgar/data/1944048/000194404826000008/exhibit991-jointpressrelea.htm' },
    { name: 'New Zealand Commerce Commission: clears Kimberly-Clark / Kenvue subject to divestment (24 Aug 2026)', url: 'https://comcom.govt.nz/news-and-media/news-and-events/2026/commission-clears-merger-of-kimberly-clark-and-kenvue-subject-to-divestment/' },
    { name: 'Kimberly-Clark: completion of Kenvue acquisition, SEC 8-K Exhibit 99.1 (2 Nov 2026)', url: 'https://www.sec.gov/Archives/edgar/data/0000055785/000110465926120990/tm2628636d1_ex99-1.htm' },
    { name: 'Goldman Sachs Q3 2026 earnings results, SEC 8-K (13 Oct 2026)', url: 'https://www.sec.gov/Archives/edgar/data/0000886982/000088698226000529/a3q26gsearningsresults.htm' },
    { name: 'Goldman Sachs Careers: Students, Prepare (video interview description)', url: 'https://www.goldmansachs.com/careers/students/prepare' },
    { name: 'Mergers & Inquisitions: The Investment Banking Superday Interview', url: 'https://mergersandinquisitions.com/superday' },
  ],
}
