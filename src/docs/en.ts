// English docs (FXR-3988). What you set, what you see, what you decide. No calculation paths, no inner
// order of the checks. Every statement was compared with the application on 2026-12-24; what it does
// not do is not claimed here. Keys and anchors must match de.ts. The English is written as English, not
// translated from the German: same facts, its own sentences. Terms follow the application (daily loss,
// total loss, rule set, program).
import { a, calc, limit, shotIn, table } from './parts';
import type { DocOverview, DocSet } from './types';

const shot = shotIn('en');

export const OVERVIEW_EN: DocOverview = {
  title: 'What FixedR does',
  description: 'The FixedR docs: what you set, what you see and what you decide. In the order you work: practise, execute, measure.',
  lead: 'These pages tell you what you set in FixedR, what you then see, and what stays your call. They follow the order you work in: practise, execute, measure.',
  html: `<p>Take a challenge account with a base risk of 0.50 % per trade, currently at +2.40 %. This is how FixedR shows the next trade:</p>
${shot('risk', 'Risk of one account for the next trade', { cls: 'wide' })}
${calc('Numbers from the capture · sample data', [['Base risk', '0.50 %'], ['Account is above +1 %', '0.75 %'], ['Rounded to whole contracts', '3 contracts'], ['Risk of this trade', '0.60 %']])}
<p>You choose the steps at which the risk goes up or down. Right beside it you see how much room is left to the daily loss limit, the total loss limit and the target.</p>`,
};

export const DOCS_EN: DocSet = {
  'one-trade-many-accounts': {
    title: 'One trade on many accounts',
    nav: 'One trade, many accounts',
    description: 'You set entry and stop once. Every account gets its own size, based on your risk and its firm’s rules.',
    lead: 'Trade three accounts at two firms and you place every idea three times: three sizes, two sets of rules, all in your head, with the clock running. In FixedR you place it once.',
    figure: shot('accounts', '“Accounts” view with the preview of the next trades', { cls: 'wide-only', cap: '“Accounts” view' }) + shot('next-trade', 'Preview of the next trades for three accounts', { cls: 'narrow-only' }),
    sections: [
      { id: 'risk', h: 'Risk in R, size per account', html: `
<p>You set the risk per trade. FixedR works out the size for each account on its own, from the distance to your stop, where the account stands and the firm’s rule set.</p>
<p>It also shows how it got there. In the example: 0.50 % base risk, 0.75 % because the account is above +1 %, 0.60 % after rounding to three contracts.</p>
${shot('risk', 'Risk of one account for the next trade', { cls: 'wide' })}
<p>When the risk doesn’t divide into whole contracts, your setting decides: stay strictly under the risk, trade at least one contract, or take the nearest size.</p>` },
      { id: 'steps', h: 'Steps and brakes', html: `
<p>Your risk can be fixed, or it can follow the account. You choose the steps, for example smaller below −1 % and larger from +4 %. Then there are the brakes:</p>
<ul>
<li><b>Brake after losses.</b> After a set number of losses in a row, the risk drops until you book a win.</li>
<li><b>Brake for the day.</b> Once the day is down by a set amount in R, there are no new trades until tomorrow.</li>
<li><b>Protect the target.</b> Once the target is reached, the risk drops.</li>
</ul>
${shot('steps', 'Risk by account balance in steps, with the brakes below', { cls: 'wide' })}` },
      { id: 'distribution', h: 'Distribution with a preview', html: `
<p>For each firm you decide who gets a trade: every account, one account at a time in rotation, or several in rotation. If the firm doesn’t allow copying, it stays one account per trade.</p>
${shot('firm', 'Distribution within the firm: all accounts, one in turn or several in turn', { cls: 'wide' })}
<p>You see what that leads to before it counts: the next trades, with the risk for each account. You can play the preview forward. Mark a trade as a win or a loss, and the ones after it are worked out again.</p>` },
      { id: 'platforms', h: 'Two platforms, one order window', html: `
<p>MetaTrader 5 and NinjaTrader 8, CFDs and futures. A single order can go to accounts on both.</p>
<p>If you read EURUSD but trade the 6E future, switch on “Trade linked instrument” in the order window. Inverted pairs such as USDJPY and 6J don’t work with it yet.</p>
<p>Your stop sits with the broker, not with us. Limit and stop entries still waiting in NinjaTrader are held by the FixedR add-on on your machine, so NinjaTrader has to be running.</p>` },
      { id: 'lifecycle', h: 'When an account is finished', html: `
<p>You remove it. Its terminal is closed; its trades and statistics stay. You can’t switch it back on.</p>` },
      { id: 'not', h: 'What it isn’t', html: `
<ul>
<li>It isn’t a trade copier that repeats a trade blindly, without knowing the account’s rules.</li>
<li>It isn’t a bot and it doesn’t send signals. You place every trade yourself.</li>
<li>It doesn’t guess. An account with no program assigned gets no trade. The others still do.</li>
</ul>` },
    ],
  },

  'warning-before-sending': {
    title: 'A warning before you send',
    nav: 'A warning before you send',
    description: 'Before you send, every account shows how much room it has left. FixedR warns you with numbers. You decide.',
    short: 'Before an order goes out, FixedR shows how much room each account in the trade has left. When it gets tight you get a warning with numbers, and the decision is yours. Only three things are locked: a firm limit that has been reached, the window around news, and any order without a stop.',
    sections: [
      { id: 'checked', h: 'What is checked', html: table(['Limit', 'Comes from', 'What happens'], [
        ['Daily loss and total loss, fixed or trailing', 'The firm’s rule set', 'Room is getting short: a smaller size, or a warning with numbers. Limit reached: locked'],
        ['Your own, tighter limits', 'Your setting', 'A warning with numbers'],
        ['Open risk across all positions', 'The firm’s rule set and your setting', 'A warning with numbers'],
        ['Risk per trade', 'The firm’s rule set and your setting', 'Above your value: a warning. Above the firm’s maximum: locked'],
        ['Contracts and lots', 'The firm’s rule set', 'A smaller size. Maximum already in use: locked'],
        ['Consistency: share of the best day', 'The firm’s rule set', 'A smaller risk, so one win can’t push you over the share. Share reached: paused until the next day'],
        ['News window', 'Economic calendar and the firm’s rule set', 'No trade is opened inside the window, and open trades are closed before it starts'],
        ['A stop is set', 'FixedR', 'No stop, no order'],
      ]) },
      { id: 'see', h: 'What you see', html: `
<p>For each account the order window shows the risk of this trade in percent, the size in contracts or lots, and how much room is left to the daily loss limit and the total loss limit. The “Accounts” view adds the balance and the distance to the target.</p>
${shot('risk', 'Risk and distance to the limits of one account', { cls: 'wide' })}
${calc('Example · numbers from the capture', [['Risk of this trade', '0.60 %'], ['Daily loss, still free', '2.00 %'], ['Total loss, still free', '4.00 %'], ['To the target', '3.60 %'], ['Result', 'no warning']])}
<p>If the trade doesn’t fit into the room that’s left, your setting decides: FixedR makes it smaller, or leaves this account out.</p>` },
      { id: 'decide', h: 'What you decide', html: `
<p>A warning stops the order and asks you. Change the trade, skip the account, or confirm with “Send anyway”. Your confirmation covers this account and this reason, nothing else.</p>
${shot('order-open-trade', 'Order window with a warning: open risk and this trade together exceed the trader’s own limit', { cls: 'phone' })}
<p>You set your own limits per account, for example a daily loss limit tighter than the firm’s.</p>
${shot('limits', 'Settings of one account with its own daily loss', { cls: 'wide' })}
<blockquote>“Own limits are stricter than the firm. FixedR warns there, you decide when sending.” <cite>Wording in the application</cite></blockquote>
<p>If you’d rather tie your own hands, switch on strict mode. For a set period it turns the limits you pick into locks, and you can’t switch it off until that period is over.</p>` },
      { id: 'fixed', h: 'What you can’t override', html: `
<ul>
<li><b>The stop.</b> No stop, no order. That way the risk of a trade is settled before the trade exists.</li>
<li><b>The news window.</b> It applies to every account and can’t be skipped. You can only make it longer.</li>
<li><b>A firm limit that has been reached.</b> Once the daily loss or the total loss is hit, the account takes no more trades.</li>
<li><b>Firm and broker.</b> Whatever they reject, they still reject. FixedR doesn’t change that.</li>
</ul>
${limit('What we don’t promise', 'A warning is a safety net and nothing more. It works with the numbers FixedR gets from your platform. It doesn’t prevent a loss.')}` },
    ],
  },

  'phone-app': {
    title: 'Phone app with the same accounts',
    nav: 'Phone app',
    description: 'The same accounts, the same numbers, plus alerts on your phone. For Android.',
    lead: 'The same accounts, the same numbers, plus alerts on your phone. For the hours you’re not at your desk.',
    figure: shot('phone', 'Chart of the phone app with a running trade, stop and target in R', { cls: 'phone' }),
    sections: [
      { id: 'shows', h: 'What you see', html: `
<ul>
<li><b>Start.</b> Today, your open trades and whatever fired last.</li>
<li><b>Trades.</b> Open trades and waiting orders with account, quantity, entry, stop, target and result in R, plus your closed trades.</li>
<li><b>Alerts.</b> Every alert you set on your computer, the moment it fires. More under ${a('en', '/docs/alerts', 'Alerts')}.</li>
</ul>` },
      { id: 'pair', h: 'Pairing', html: `
<ol class="steps">
<li>Open FixedR on your computer and add a mobile client. A QR code appears.</li>
<li>In the app, choose “Pair device” and scan the code.</li>
</ol>
<p>You don’t need a second FixedR account.</p>` },
      { id: 'private', h: 'Who can see it', html: `
<p>Nobody in between. The key is inside the QR code. The relay server only passes on encrypted messages it can’t open.</p>` },
      { id: 'limits', h: 'Good to know', html: `
<ul>
<li>The app is for Android. There is no iPhone version.</li>
<li>Your computer has to be running. Numbers and alerts come from FixedR on your desk, not from a cloud.</li>
</ul>` },
    ],
  },

  journal: {
    title: 'A journal that fills itself',
    nav: 'Journal',
    description: 'Your plan is in the order window, the result is in the trade. Both end up in the journal without you typing a word.',
    lead: 'A journal you have to type into lasts about a week. This one is built from the order: your plan is in the order window, the result is in the trade.',
    figure: shot('journal', 'Journal overview of one month in R', { cls: 'wide' }),
    sections: [
      { id: 'automatic', h: 'What fills itself in', html: `
<ul>
<li><b>The entry.</b> Symbol, direction, entry, stop, target and size, as soon as the broker has the position.</li>
<li><b>The timeline.</b> Opened, partly closed, stop moved, closed.</li>
<li><b>The result in R.</b> Costs are taken off where they are known.</li>
<li><b>The pictures.</b> One capture of every open chart of that symbol at entry, at exit and at each change. You can turn this off per account.</li>
</ul>
<p>FixedR has to be open for this. No open chart, no picture.</p>` },
      { id: 'yours', h: 'What comes from you', html: `
<ul>
<li><b>Your grade before the trade.</b> A+, A or B, for example. It locks once the trade is open, so it stays honest.</li>
<li><b>Fields per strategy.</b> You decide what you want to record for every trade of a strategy.</li>
<li><b>Tags</b> for setup, mistake, market phase and execution.</li>
<li><b>Notes</b> on the market, on yourself and on the review.</li>
</ul>
<p>Use as much of this as you like. The entry is there either way.</p>` },
      { id: 'review', h: 'Going through a trade', html: `
<p>In the review you go through your trades one at a time: the captures in every timeframe on the left, the steps of the trade with time and price on the right. For each step you can note what it taught you.</p>
${shot('journal-trade', 'Review of a trade: capture of the chart with the steps next to it')}` },
      { id: 'manual', h: 'Trades placed outside FixedR', html: `
<p>Closed trades you placed directly in NinjaTrader are picked up afterwards and marked as such. They have no plan, so they have no R. This isn’t available for MetaTrader.</p>` },
      { id: 'export', h: 'Taking it with you', html: `
<p>The user menu has “Export my data”. You get a ZIP file with your journal, trades, strategies and captures. Passwords aren’t in it.</p>` },
    ],
  },

  charts: {
    title: 'Charts with footprint and tick candles',
    nav: 'Charts',
    description: 'Footprint, tick and second candles, your own timeframes, drawings that stay put, and the trade right on the chart.',
    lead: 'Footprint, tick and second candles, your own timeframes such as M90. Drawings stay where you left them, and you manage the trade where you see it.',
    figure: `<div class="pair">${shot('chart', 'Chart with a running trade, stop, target and levels', { cap: 'Chart' })}${shot('footprint', 'Footprint candles with bid and ask per price level', { cap: 'Footprint' })}</div>`,
    sections: [
      { id: 'timeframes', h: 'Timeframes', html: `
<p>On top of the usual timeframes there are second and tick candles. Add your own under “Custom”: ticks, seconds, minutes or hours.</p>
<p>Tick and second candles only go back a few days.</p>` },
      { id: 'footprint', h: 'Footprint and CVD', html: `
<p>The footprint shows what traded at each price level inside a candle; CVD is the running total. Both need futures data from NinjaTrader. CFD symbols from MetaTrader don’t carry that data.</p>` },
      { id: 'indicators', h: 'Indicators', html: `
<p>Around a hundred standard indicators, candle patterns, and FixedR’s own:</p>
<ul>
<li><b>Sessions &amp; Pivots</b> and <b>Opening Gaps</b> for the shape of the day</li>
<li><b>Market Structure</b>, <b>Order Blocks</b> and <b>Imbalances</b></li>
<li><b>Liquidity Levels</b>, <b>SR Zones</b> and <b>Auto Key Levels</b></li>
<li><b>Economic Calendar</b>: releases as marks on the chart</li>
</ul>` },
      { id: 'drawings', h: 'Drawings', html: `
<p>More than sixty tools, from a trendline to a note on the chart. Every drawing saves itself and is there the next time you open the chart. Save a style as a template. Select several drawings with Ctrl and click, undo with Ctrl+Z.</p>` },
      { id: 'layouts', h: 'Several charts, several monitors', html: `
<p>Ten layouts, from a single chart to a grid. Each tile has its own symbol, timeframe and indicators. Link timeframe, crosshair and scrolling if you want them to move together. Extra windows go on your other monitors.</p>` },
      { id: 'trade', h: 'Managing the trade on the chart', html: `
<p>Draw entry, stop and target with the long or short tool. On an open trade you drag stop and target, move the stop to entry or close part of the position.</p>
<p>If you tend to fiddle with a running trade more than is good for it, open it with “Set and Forget”. After that, moving the stop to entry is the only change left.</p>` },
    ],
  },

  planning: {
    title: 'Planning on the chart',
    nav: 'Planning',
    description: 'See the week and its news before it starts, and keep a plan for each symbol.',
    lead: 'You know when the news is due and which days will be quiet before the week starts. Planning puts that right under your charts.',
    figure: shot('week', 'Week calendar with the important releases per day', { cls: 'wide', cap: 'Week calendar' }),
    sections: [
      { id: 'plan', h: 'Creating a plan', html: `
<p>For each symbol you write down what you’re waiting for:</p>
<ul>
<li>Direction: long, short or both</li>
<li>Strategy, and how long the plan is valid</li>
<li>The criteria that have to be met</li>
<li>A note and captures from the chart</li>
</ul>
<p>A plan waits, triggers, expires or gets dropped. At the end of the week you see what became of your ideas.</p>` },
      { id: 'calendar', h: 'The economic calendar', html: `
<p>The calendar shows a day, a week or a month. Filter by impact (high, medium, low) and by the symbols on your charts. Times are in the time zone you set in the footer.</p>` },
      { id: 'window', h: 'How it ties in with the news window', html: `
<p>The same releases decide when an account takes no new trade. You don’t enter them a second time. What happens inside the window is described under ${a('en', '/docs/warning-before-sending#fixed', 'A warning before you send')}.</p>` },
    ],
  },

  alerts: {
    title: 'Alerts',
    nav: 'Alerts',
    description: 'An alert hangs on what you’ve drawn and reaches you on your computer and on your phone.',
    lead: 'FixedR keeps watching the charts when you don’t. You set an alert where you’re already working: on the level, the line or the pattern.',
    sections: [
      { id: 'types', h: 'What can fire an alert', html: table(['Alert', 'Fires when'], [
        ['Price', 'price touches a level, crosses it or closes beyond it'],
        ['Trendline and channel', 'price reaches the line. The trigger moves with the line'],
        ['Candle pattern', 'a pattern you picked shows up'],
        ['Your own range', 'price leaves the range you defined'],
        ['Move', 'price moves as far as you said'],
        ['VWAP and Fibonacci', 'price reaches the line or the level'],
        ['Time', 'the time you set arrives'],
      ]) },
      { id: 'arrive', h: 'How it reaches you', html: `
<p>As a notification with a sound on your computer, and as a message in the ${a('en', '/docs/phone-app', 'phone app')}. Sound, volume and expiry are set per alert. An alert that fires too often is paused, so it doesn’t bury you.</p>` },
      { id: 'limits', h: 'What an alert isn’t', html: `
<p>It doesn’t place an order and it doesn’t protect a position. The stop at your broker does that. Your computer has to be running for alerts to fire.</p>` },
    ],
  },

  'metrics-in-r': {
    title: 'Metrics in R',
    nav: 'Metrics in R',
    description: 'Win rate, average, profit factor and losing streak in R, so they still mean something after your account size changes.',
    lead: 'Statistics in money start from zero every time your account size changes. In R, a number means next year what it means today.',
    figure: shot('metrics', 'Month calendar with the result per day in R and a column for the week', { cls: 'wide' }),
    sections: [
      { id: 'numbers', h: 'The numbers', html: table(['Metric', 'Tells you'], [
        ['Win rate', 'How often you win. On its own it settles nothing'],
        ['Average in R', 'What a typical trade makes'],
        ['Profit factor', 'What your winners make against what your losers cost'],
        ['Largest drawdown in R', 'How deep it went along the way'],
        ['Longest losing streak', 'What you have to sit through for the strategy to do its work'],
        ['Expectancy per strategy', 'What one trade of this strategy is worth on average'],
      ]) },
      { id: 'calendar', h: 'The calendar', html: `
<p>A month you can read in seconds: each day with its result in R, the week beside it. The colour shows either the result or how well you stuck to your plan.</p>` },
      { id: 'breakdown', h: 'Breaking it down', html: `
<p>A total hides what you’d need to change. Split it by symbol, session, weekday, time of day, strategy, direction, holding time and your own fields.</p>` },
      { id: 'missing', h: 'Trades without R', html: `
<p>A trade with no known stop has no risk you can put a number on. FixedR leaves it out of the totals and tells you how many there are.</p>` },
    ],
  },

  'replay-and-backtest': {
    title: 'Replay and backtest',
    nav: 'Replay and backtest',
    description: 'Trade past prices as if they were live, with results in R. If you like, with the clock running and a challenge’s rules.',
    lead: 'Practising here means trading past prices as if they were live. What comes next stays hidden, and the result is in R.',
    sections: [
      { id: 'modes', h: 'Two modes', html: table(['', 'Backtest', 'Real-time simulation'], [
        ['Clock', 'pause, one candle forward, one step back', 'keeps running: no pause, no rewind, 1× to 60×'],
        ['Costs', 'if you want them', 'spread, commission and slippage, always'],
        ['Prop challenge', 'no', 'if you want, with the rules of a program'],
        ['Good for', 'understanding a setup', 'deciding with the clock running'],
      ]) },
      { id: 'session', h: 'A session', html: `
<p>Pick a point in time, jump to the next spot that interests you, and trade. The session remembers where you were and what you traded. Close it and pick it up later.</p>` },
      { id: 'challenge', h: 'Simulating a challenge', html: `
<p>In the real-time simulation, the rules of a program can run alongside: target, drawdown, daily loss, consistency, minimum days and deadline. At the end it says passed or failed.</p>` },
      { id: 'result', h: 'The result', html: `
<p>Every session ends with win rate, total and average in R, a curve and the largest drawdown. The trades sit in the same journal as all your others.</p>` },
      { id: 'ladder', h: 'From the idea to the account', html: `
<p>A strategy moves through four stages: draft, backtest, test, live and prop. The ladder is a guide and nothing more. You can trade at any time, with or without a strategy.</p>
${shot('ladder', 'Four stages of a strategy: draft, backtest, test, live and prop', { cls: 'wide' })}
${limit('What practice can’t do', 'A replay is the market without the money. It trains the method. It doesn’t simulate the fear.')}` },
    ],
  },

  'what-is-r': {
    title: 'What is R?',
    nav: 'What is R?',
    description: 'R is the risk you fix before the trade. Results are multiples of it.',
    short: 'R is what you’re prepared to lose on a trade, fixed by your stop before you get in. If the trade hits the stop, that’s −1 R. If you close at twice your risk, it’s +2 R.',
    sections: [
      { id: 'example', h: 'An example', html: `
${calc('Risk 0.50 % per trade', [['Stop hit', '−1 R · −0.50 %'], ['Closed at entry', '0 R'], ['Closed at twice the risk', '+2 R · +1.00 %']])}
<p>The sum is the same on a small account and a big one, on EURUSD and on NQ, this month and next year. That’s why you can compare results in R and can’t compare amounts.</p>` },
      { id: 'no-money', h: 'Why there is no money on the screen', html: `
<p>FixedR shows results in R and percent. There is no money mode and no switch for one. Three reasons:</p>
<ul>
<li><b>Your limits are shares of the account.</b> Whether your firm writes drawdown, daily loss and target as a percentage or as an amount, what matters is how far away you are.</li>
<li><b>An amount doesn’t tell you whether it’s reasonable.</b> Move up to a bigger account and your yardstick is gone. In R it stays the same.</li>
<li><b>A running amount turns into rent, into dinner, into a salary.</b> That’s the moment you move your stop. The number helps with no decision, because you already know your risk.</li>
</ul>
<p>The one exception is the account size. It comes from your firm’s program, or you enter it.</p>` },
      { id: 'chips', h: 'Isn’t that like casino chips?', html: `
<p>No. A chip hides the risk: there is no fixed loss, and the next bet is always possible. R fixes the risk before the trade exists. The money leaves the screen. The risk stays on it.</p>` },
      { id: 'process', h: 'Four questions for your strategy', html: `
<p>FixedR doesn’t hand you a strategy. It gives you the place to answer four questions about your own:</p>
<ol>
<li><b>What exactly is my strategy?</b> As steps, not as a feeling.</li>
<li><b>Do I spot my setup reliably?</b> Before the trade, not after it.</li>
<li><b>What do the numbers say?</b> In R, comparable across accounts and months.</li>
<li><b>Do I stick to it when it counts?</b> Only the record can tell you.</li>
</ol>
<p>R won’t rescue a bad strategy. It shows you sooner that it is one.</p>` },
    ],
  },

  'rules-per-firm': {
    title: 'Rules per firm',
    nav: 'Rules per firm',
    description: 'If we have your firm’s rule set, the account comes with it. You don’t copy limits out of a PDF.',
    lead: 'Every prop firm writes its own version of drawdown, daily loss and target. In FixedR you pick the firm and the program, and the rule set comes with them.',
    sections: [
      { id: 'assign', h: 'Assigning a program', html: `
<p>When you add an account you pick the firm and the program. Risk and limits for that kind of account are already filled in, and you can change them per account.</p>
${shot('new-account', 'New account: firm, program, platform and name', { cls: 'wide' })}
<p>If FixedR can’t tell which firm an account belongs to, it asks you. Until you answer, the account gets no trade.</p>` },
      { id: 'firms', h: 'Which firms are covered', html: `
<p>Apex, FTMO, IQ Capital and Lucid, each with its programs. For other firms there is no rule set yet. We maintain these four and ship changes as they come. Where a firm doesn’t state something, FixedR says so instead of guessing.</p>` },
      { id: 'target', h: 'Target reached', html: `
<p>When a challenge account reaches its profit target, FixedR closes the open trades. That’s the default. You can switch it off, and FixedR asks before it does.</p>` },
      { id: 'closing', h: 'Closing time and overnight', html: `
<p>If the firm names a time by which everything must be flat, FixedR closes the positions in time and takes no new ones until the next session. If the firm bans holding but names no time, FixedR tells you, and watching the clock is up to you.</p>` },
      { id: 'payout', h: 'Before the payout', html: `
<p>If you want, FixedR closes an account the moment it meets every condition for the payout, and warns you before each further trade. That keeps you from handing back what you’ve already earned. It’s off by default.</p>` },
      { id: 'limits', h: 'Good to know', html: limit('What we don’t promise', 'Firms change their rules. What your firm writes always wins. If something is missing or wrong, tell us.') },
    ],
  },

  'first-steps': {
    title: 'First steps',
    nav: 'First steps',
    description: 'Install, sign in, connect an account and place your first trade in R.',
    lead: 'FixedR isn’t open yet. This is what getting started looks like once you can install it.',
    sections: [
      { id: 'install', h: 'Installing and signing in', html: `
<p>You need Windows 10 or 11 and an account at a prop firm that offers MetaTrader 5 or NinjaTrader 8.</p>
<ol class="steps">
<li>Open the installer. FixedR installs for your Windows user.</li>
<li>Register with an email address and a password. The licence belongs to that login, so there is no key to type in.</li>
<li>Sign in. You need an internet connection for that and for the licence check.</li>
</ol>
<p>Even without a licence you can close open trades and change their stops.</p>` },
      { id: 'connect', h: 'Connecting an account', html: `
<p><b>MetaTrader 5.</b> Enter firm, server, account number and password, then pick the program. FixedR starts the terminal for you. The password is kept in the Windows Credential Manager and is never sent to us.</p>
<p><b>NinjaTrader 8.</b> Close NinjaTrader, start FixedR, then open NinjaTrader again. The add-on is now in place, and NinjaTrader reports its accounts by itself.</p>
<p>FixedR is built for accounts at prop firms, not for private accounts.</p>` },
      { id: 'trade', h: 'Your first trade', html: `
<ol class="steps">
<li>Start with a test account in test mode. You get to see the whole path, right through to the journal.</li>
<li>Set entry and stop on the chart. The order window shows size and risk for each account.</li>
<li>Check how much room is left to the limits, then send.</li>
</ol>` },
      { id: 'guides', h: 'Guides inside FixedR', html: `
<p>The “First steps” list shows what’s done and what’s still missing. Short guides walk you through on the real screen, to your first alert or your own limit, for example. Find them with the search field at the top or with Ctrl+K.</p>
${shot('way', 'List of first steps with finished and open items', { cls: 'wide' })}` },
      { id: 'settings', h: 'Language, colours, time zone', html: `
<p>FixedR comes in German and English, light and dark. You set the time zone in the footer.</p>` },
      { id: 'stuck', h: 'If something goes wrong', html: `
<p>If FixedR won’t start or the installation fails, ${a('en', '/hilfe', 'FixedR Help')} tells you what to do. What leaves your computer and what doesn’t is on ${a('en', '/trust', 'Trust')}.</p>` },
    ],
  },
};
