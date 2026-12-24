// English docs (FXR-3988). What you set, what you see, what you decide. No calculation paths, no inner
// order of the checks. Every statement was compared with the application on 2026-12-24; what it does
// not do is not claimed here. Keys and anchors must match de.ts.
import { a, calc, limit, shotIn, table } from './parts';
import type { DocOverview, DocSet } from './types';

const shot = shotIn('en');

export const OVERVIEW_EN: DocOverview = {
  title: 'What FixedR does',
  description: 'The FixedR docs: what you set, what you see and what you decide. One trade on many accounts, a warning before you send, phone app, journal, charts.',
  lead: 'For traders with several accounts at several firms. You set entry and stop once. FixedR works out the size per account from your risk in R and the rules of the firm, and warns with numbers before the order leaves.',
  html: `<p>A challenge account, base risk 0.50 % per trade. The account stands at +2.40 %. This is how the next trade reads in the application:</p>
${shot('risk', 'Risk of one account for the next trade', { cls: 'wide' })}
${calc('Numbers from the capture · sample data', [['Base risk', '0.50 %'], ['Account is above +1 %', '0.75 %'], ['Rounded to whole contracts', '3 contracts'], ['Risk of this trade', '0.60 %']])}
<p>You set the steps at which the risk rises or falls yourself. Next to it you see how much is left to the daily loss, the total loss and the target.</p>`,
};

export const DOCS_EN: DocSet = {
  'one-trade-many-accounts': {
    title: 'One trade on many accounts',
    nav: 'One trade, many accounts',
    description: 'You set entry and stop once. Each account gets its own size, by your risk and the rules of its firm.',
    lead: 'If you trade three accounts at two firms, you place the same idea three times: three sizes, two rule books, all in your head and against the clock. In FixedR you place it once.',
    figure: shot('accounts', '“Accounts” view with the preview of the next trades', { cls: 'wide-only', cap: '“Accounts” view' }) + shot('next-trade', 'Preview of the next trades for three accounts', { cls: 'narrow-only' }),
    sections: [
      { id: 'risk', h: 'Risk in R, size per account', html: `
<p>You set the risk per trade. FixedR works out the size for each account separately: from the distance to the stop, the state of the account and the rule book of the firm.</p>
<p>How the number comes about is shown next to it. In the example: 0.50 % base risk, 0.75 % because the account is above +1 %, 0.60 % after rounding to three contracts.</p>
${shot('risk', 'Risk of one account for the next trade', { cls: 'wide' })}
<p>If it does not work out in whole contracts, your setting applies: stay strictly below the risk, at least one contract, or the nearest size.</p>` },
      { id: 'steps', h: 'Steps and brakes', html: `
<p>The risk can be fixed or follow the state of the account. You define the steps yourself, for example smaller below −1 % and larger from +4 %. On top of that there are brakes:</p>
<ul>
<li><b>Brake after losses.</b> After a number of losses in a row the risk gets smaller until a win comes.</li>
<li><b>Brake for the day.</b> From a daily loss in R on, no new trades until tomorrow.</li>
<li><b>Secure once the target is reached.</b> As soon as the target is reached, the risk gets smaller.</li>
</ul>
${shot('steps', 'Risk by account balance in steps, with the brakes below', { cls: 'wide' })}` },
      { id: 'distribution', h: 'Distribution with a preview', html: `
<p>Per firm you decide where every trade goes: to all accounts, to one account in turn, or to several in turn. If the firm forbids copying, one account per trade is left.</p>
${shot('firm', 'Distribution within the firm: all accounts, one in turn or several in turn', { cls: 'wide' })}
<p>You see what follows before it counts: the next trades, with the risk for each account. You can play the preview through. Set one trade to a win or a loss and the following ones are worked out again.</p>` },
      { id: 'platforms', h: 'Two platforms, one ticket', html: `
<p>MetaTrader 5 and NinjaTrader 8, CFD and futures. One order can go to accounts on both platforms.</p>
<p>If you read EURUSD and execute in the 6E future, switch on “Trade linked instrument” in the order ticket. Inverted pairs such as USDJPY and 6J do not work with it yet.</p>
<p>The stop sits with the broker, not with us. Limit and stop entries that are still waiting in NinjaTrader are held by the FixedR add-on on your machine. NinjaTrader has to be running for that.</p>` },
      { id: 'lifecycle', h: 'When an account is over', html: `
<p>You remove the account. Its terminal is closed, trades and statistics are kept. It cannot be switched on again.</p>` },
      { id: 'not', h: 'What it is not', html: `
<ul>
<li>Not a trade copier that repeats a trade blindly without knowing the rule book of the account.</li>
<li>Not a bot and no signals. You place every trade yourself.</li>
<li>No guessing: an account without an assigned programme gets no trade, the others do.</li>
</ul>` },
    ],
  },

  'warning-before-sending': {
    title: 'A warning before you send',
    nav: 'A warning before you send',
    description: 'Before sending, each account shows how much room is left to its limits. FixedR warns with numbers, you decide.',
    short: 'Before an order leaves, FixedR shows how much room is left on each account involved. When it gets tight you get a warning with numbers, and you decide. Only reached limits of your firm, the window around news and any order without a stop are locked.',
    sections: [
      { id: 'checked', h: 'What is checked', html: table(['Limit', 'Comes from', 'What happens'], [
        ['Daily loss and total loss, fixed or trailing', 'Rule book of the firm', 'When room gets short: smaller size or a warning with numbers. When the limit is reached: locked'],
        ['Your own, tighter limits', 'Your setting', 'Warning with numbers'],
        ['Open risk across all positions', 'Rule book of the firm and your setting', 'Warning with numbers'],
        ['Risk per trade', 'Rule book of the firm and your setting', 'Above your value: warning. Above the maximum risk of the firm: locked'],
        ['Contracts and lots', 'Rule book of the firm', 'Smaller size. When the maximum is in use: locked'],
        ['Consistency: share of the best day', 'Rule book of the firm', 'Smaller risk, so that a win does not exceed the share. When it is reached: pause until the day changes'],
        ['News window', 'Economic calendar and rule book of the firm', 'No trade is opened inside the window, open trades are closed before it'],
        ['Stop present', 'FixedR', 'Without a stop no order leaves'],
      ]) },
      { id: 'see', h: 'What you see', html: `
<p>The order ticket shows for each account: the risk of this trade in percent, the size in contracts or lots, and how much is left to the daily loss and the total loss. The “Accounts” view adds the balance and the distance to the target.</p>
${shot('risk', 'Risk and distance to the limits of one account', { cls: 'wide' })}
${calc('Example · numbers from the capture', [['Risk of this trade', '0.60 %'], ['Daily loss, still free', '2.00 %'], ['Total loss, still free', '4.00 %'], ['To the target', '3.60 %'], ['Result', 'no warning']])}
<p>If the trade does not fit the free room, your setting applies: FixedR makes it smaller or does not send it for this account.</p>` },
      { id: 'decide', h: 'What you decide', html: `
${shot('order-open-trade', 'Order window with a warning: open risk and this trade together exceed the trader’s own limit', { cls: 'phone' })}
<p>A warning holds the order and asks you. You can change the trade, skip the account or confirm with “Send anyway”. The confirmation covers this account and this reason.</p>
<p>You set your own limits per account, for example a daily loss tighter than the firm’s.</p>
${shot('limits', 'Settings of one account with its own daily loss', { cls: 'wide' })}
<blockquote>“Own limits are stricter than the firm. FixedR warns there, you decide when sending.” <cite>Wording in the application</cite></blockquote>
<p>If you want to bind yourself, switch on strict mode. It turns the limits you choose into locks for a fixed time and cannot be switched off before then.</p>` },
      { id: 'fixed', h: 'What is fixed', html: `
<ul>
<li><b>The stop.</b> Without a stop no order leaves. The risk of a trade is settled before the trade exists.</li>
<li><b>The window around news.</b> It applies to every account and cannot be overridden. You can only make it longer.</li>
<li><b>The reached limit of the firm.</b> Once the daily loss or the total loss is reached, the account takes no more trades.</li>
<li><b>Firm and broker.</b> What they reject, they still reject. FixedR does not change that.</li>
</ul>
${limit('Limit of the promise', 'A warning is a net, not a guarantor. It works with the state FixedR receives from the platform and does not prevent a loss.')}` },
      { id: 'scope', h: 'What this page does not describe', html: `
<p>The docs explain what you set, what you see and what happens next. Calculation paths and the internal order of the checks are not part of them.</p>` },
    ],
  },

  'phone-app': {
    title: 'Phone app with the same accounts',
    nav: 'Phone app',
    description: 'The same accounts, the same state, plus alerts on your phone. For Android.',
    lead: 'The same accounts, the same state, plus alerts on your phone. For the hours away from your desk.',
    figure: shot('phone', 'Chart of the phone app with a running trade, stop and target in R', { cls: 'phone' }),
    sections: [
      { id: 'shows', h: 'What you see', html: `
<ul>
<li><b>Start.</b> Today, open trades and what fired last.</li>
<li><b>Trades.</b> Open trades and waiting orders with account, quantity, entry, stop, target and result in R. Closed trades as well.</li>
<li><b>Alerts.</b> Whatever you set as an alert on your computer, as soon as it fires. More under ${a('en', '/docs/alerts', 'Alerts')}.</li>
</ul>` },
      { id: 'pair', h: 'Pairing', html: `
<ol class="steps">
<li>Open FixedR on your computer and add a mobile client. A QR code appears.</li>
<li>Choose “Pair device” in the app and scan the code.</li>
</ol>
<p>You do not need a second FixedR account for this.</p>` },
      { id: 'private', h: 'Who can read along', html: `
<p>Nobody in between. The key is in the QR code. The relay server only passes on encrypted messages it cannot open.</p>` },
      { id: 'limits', h: 'What you should know', html: `
<ul>
<li>The app exists for Android. There is no version for the iPhone.</li>
<li>Your computer has to be running. State and alerts come from FixedR on your desk, not from the cloud.</li>
</ul>` },
    ],
  },

  journal: {
    title: 'A journal that fills itself',
    nav: 'Journal',
    description: 'The plan is in the order ticket, the result is in the trade. Both are in the journal without typing.',
    lead: 'A journal that asks for typing is kept for a week. This one comes from the order: the plan is in the order ticket, the result is in the trade.',
    figure: shot('journal', 'Journal overview of one month in R', { cls: 'wide' }),
    sections: [
      { id: 'automatic', h: 'What appears by itself', html: `
<ul>
<li><b>The entry.</b> Symbol, direction, entry, stop, target and size, as soon as a position exists at the broker.</li>
<li><b>The course.</b> Opening, partial close, moved stop, close.</li>
<li><b>The result in R.</b> Costs are deducted as far as they are known.</li>
<li><b>The pictures.</b> One capture per open chart of the symbol at entry, at exit and at every change. Can be switched off per account.</li>
</ul>
<p>FixedR has to be open for this. Without an open chart there is no picture.</p>` },
      { id: 'yours', h: 'What comes from you', html: `
<ul>
<li><b>Your rating before the trade.</b> A level such as A+, A or B. After the opening it is locked, so that it stays honest.</li>
<li><b>Properties per strategy.</b> You define what you want to record for every trade of that strategy.</li>
<li><b>Tags</b> for setup, mistake, market phase and execution.</li>
<li><b>Notes</b> on the market, your self-assessment and the review.</li>
</ul>
<p>How much of it you use is up to you. The entry exists without it.</p>` },
      { id: 'review', h: 'Going through a trade', html: `
<p>In the review you go trade by trade: on the left the captures in every timeframe, on the right the steps of the trade with time and price. For each step you can write down what it teaches you.</p>
${shot('journal-trade', 'Review of a trade: capture of the chart with the steps next to it')}` },
      { id: 'manual', h: 'Trades that do not come from FixedR', html: `
<p>Closed trades you placed directly in NinjaTrader are added afterwards and marked as such. They have no plan and therefore no R. For MetaTrader this does not exist.</p>` },
      { id: 'export', h: 'Taking it with you', html: `
<p>The user menu has “Export my data”. You get a ZIP file with journal, trades, strategies and captures. Passwords are not included.</p>` },
    ],
  },

  charts: {
    title: 'Charts with footprint and tick candles',
    nav: 'Charts',
    description: 'Footprint, tick and second candles, your own timeframes, drawings that stay, and the trade right on the chart.',
    lead: 'Footprint, tick and second candles, your own timeframes such as M90. Drawings stay where you left them, and you manage the trade where you see it.',
    figure: `<div class="pair">${shot('chart', 'Chart with a running trade, stop, target and levels', { cap: 'Chart' })}${shot('footprint', 'Footprint candles with bid and ask per price level', { cap: 'Footprint' })}</div>`,
    sections: [
      { id: 'timeframes', h: 'Timeframes', html: `
<p>Besides the usual timeframes there are second and tick candles. You add your own under “Custom”: ticks, seconds, minutes or hours.</p>
<p>Tick and second candles only reach back a few days.</p>` },
      { id: 'footprint', h: 'Footprint and CVD', html: `
<p>The footprint shows for each candle what was traded at every price level, CVD the running sum of it. Both need futures data from NinjaTrader. For CFD symbols from MetaTrader this data does not exist.</p>` },
      { id: 'indicators', h: 'Indicators', html: `
<p>About a hundred standard indicators are included, plus candle patterns and FixedR’s own indicators:</p>
<ul>
<li><b>Sessions &amp; Pivots</b> and <b>Opening Gaps</b> for the course of the day</li>
<li><b>Market Structure</b>, <b>Order Blocks</b> and <b>Imbalances</b></li>
<li><b>Liquidity Levels</b>, <b>SR Zones</b> and <b>Auto Key Levels</b></li>
<li><b>Economic Calendar</b>: releases as marks on the chart</li>
</ul>` },
      { id: 'drawings', h: 'Drawings', html: `
<p>More than sixty tools, from the trendline to a note on the chart. Every drawing is saved by itself and is back the next time you open the chart. You can store styles as templates. Select several drawings with Ctrl and click, go back with Ctrl+Z.</p>` },
      { id: 'layouts', h: 'Several charts, several monitors', html: `
<p>Ten layouts, from a single chart to a grid. Each tile has its own symbol, timeframe and indicators. You can link timeframe, crosshair and scrolling. Further windows go on other monitors.</p>` },
      { id: 'trade', h: 'Managing the trade on the chart', html: `
<p>With the long and short tool you draw entry, stop and target. On the open trade you drag stop and target, move the stop to the entry or close a part.</p>
<p>If you want to keep yourself from interfering, open with “Set and Forget”. After that, moving the stop to the entry is the only change left.</p>` },
    ],
  },

  planning: {
    title: 'Planning on the chart',
    nav: 'Planning',
    description: 'See the week with its news before it begins, and create plans per symbol.',
    lead: 'A trading week has a shape you know in advance: when news comes and which days are quiet. Planning puts it below your charts.',
    figure: shot('week', 'Week calendar with the important releases per day', { cls: 'wide', cap: 'Week calendar' }),
    sections: [
      { id: 'plan', h: 'Creating a plan', html: `
<p>For each symbol you write down what you are waiting for:</p>
<ul>
<li>Direction: long, short or both</li>
<li>Strategy and the period in which the plan is valid</li>
<li>Criteria that have to occur</li>
<li>Note and captures from the chart</li>
</ul>
<p>A plan waits, is triggered, expires or is discarded. At the end of the week you see what became of your ideas.</p>` },
      { id: 'calendar', h: 'The economic calendar', html: `
<p>The calendar shows day, week or month. You filter by impact (high, medium, low) and by the symbols of your charts. Times are in the time zone you set in the footer.</p>` },
      { id: 'window', h: 'How it connects to the news window', html: `
<p>The same dates decide when an account takes no new trade. You do not enter them again. What happens inside the window is described under ${a('en', '/docs/warning-before-sending#fixed', 'A warning before you send')}.</p>` },
    ],
  },

  alerts: {
    title: 'Alerts',
    nav: 'Alerts',
    description: 'An alert is attached to what you have drawn and reaches you on your computer and your phone.',
    lead: 'FixedR keeps watching the charts when you do not. You set an alert where you are working anyway: at the level, on the line, on the pattern.',
    sections: [
      { id: 'types', h: 'What can fire an alert', html: table(['Alert', 'Fires when'], [
        ['Price', 'the price touches a level, crosses it or closes beyond it'],
        ['Trendline and channel', 'the price reaches the line. The trigger moves with the line'],
        ['Candle pattern', 'a pattern you selected appears'],
        ['Your own range', 'the price leaves the range you defined'],
        ['Move', 'the price moves as far as you specify'],
        ['VWAP and Fibonacci', 'the price reaches the line or level'],
        ['Time', 'the moment has come'],
      ]) },
      { id: 'arrive', h: 'How it reaches you', html: `
<p>As a notification with sound on your computer and as a message in the ${a('en', '/docs/phone-app', 'phone app')}. You set sound, volume and expiry per alert. An alert that fires too often is suspended instead of flooding you.</p>` },
      { id: 'limits', h: 'What an alert is not', html: `
<p>It places no order and protects no position. What holds a trade is the stop at the broker. Your computer has to be running for alerts to fire.</p>` },
    ],
  },

  'metrics-in-r': {
    title: 'Metrics in R',
    nav: 'Metrics in R',
    description: 'Win rate, average, profit factor and losing streak in R, so that they survive a change of account size.',
    lead: 'Every statistic in currency starts over when your account size changes. In R the same number still means the same next year.',
    figure: shot('metrics', 'Month calendar with the result per day in R and a column for the week', { cls: 'wide' }),
    sections: [
      { id: 'numbers', h: 'The numbers', html: table(['Metric', 'Answers'], [
        ['Win rate', 'How often you win. On its own it decides nothing'],
        ['Average in R', 'What a typical trade brings'],
        ['Profit factor', 'What the winners bring compared with the losers'],
        ['Largest drawdown in R', 'How deep it went along the way'],
        ['Longest losing streak', 'What you have to sit through for the strategy to work'],
        ['Expectancy per strategy', 'What a trade of this strategy is worth on average'],
      ]) },
      { id: 'calendar', h: 'The calendar', html: `
<p>A month you read in seconds: every day with its result in R, next to it the week. The colour shows the result or how well you kept to the plan.</p>` },
      { id: 'breakdown', h: 'Breaking it down', html: `
<p>A total hides what you would have to change. You split it by symbol, session, weekday, time of day, strategy, direction, holding time and your own properties.</p>` },
      { id: 'missing', h: 'Trades without R', html: `
<p>A trade without a known stop has no definable risk. FixedR leaves it out of the sums and tells you how many there are.</p>` },
    ],
  },

  'replay-and-backtest': {
    title: 'Replay and backtest',
    nav: 'Replay and backtest',
    description: 'Trade past prices candle by candle, with results in R. For practice, not the main thing.',
    lead: 'FixedR is not a backtest tool. Everything for practice is there all the same: you trade past prices like live, and the future stays hidden.',
    sections: [
      { id: 'modes', h: 'Two kinds', html: table(['', 'Backtest', 'Real-time simulation'], [
        ['Clock', 'pause, one candle on, one step back', 'keeps running, no pause and no step back, 1× to 60×'],
        ['Costs', 'if you want', 'spread, commission and slippage always'],
        ['Prop challenge', 'no', 'if you want, with the rules of a programme'],
        ['Meant for', 'understanding a setup', 'deciding against the clock'],
      ]) },
      { id: 'session', h: 'A session', html: `
<p>You choose a point in time, jump to the next place that interests you, and trade. The session remembers the point in time and the trades. You close it and carry on there later.</p>` },
      { id: 'challenge', h: 'Simulating a challenge', html: `
<p>In the real-time simulation the rules of a programme can run along: target, drawdown, daily loss, consistency, minimum days and deadline. At the end it says passed or failed.</p>` },
      { id: 'result', h: 'The result', html: `
<p>Every session ends with win rate, sum and average in R, a curve and the largest drawdown. The trades are in the same journal as your others.</p>` },
      { id: 'ladder', h: 'From the idea to the account', html: `
<p>A strategy goes through four stages: draft, backtest, test, live and prop. The ladder only guides. You can trade at any time, even without a strategy.</p>
${shot('ladder', 'Four stages of a strategy: draft, backtest, test, live and prop', { cls: 'wide' })}
${limit('Limit of the practice', 'A replay is the market without the money. It trains the method. It does not simulate the fear.')}` },
    ],
  },

  'what-is-r': {
    title: 'What is R?',
    nav: 'What is R?',
    description: 'R is the risk you fix before the trade. Results are multiples of it.',
    short: 'R is what you are prepared to lose on a trade, fixed by your stop before you enter. If the trade hits the stop, that is −1 R. If you close at twice the risk, it is +2 R.',
    sections: [
      { id: 'example', h: 'An example', html: `
${calc('Risk 0.50 % per trade', [['Stop hit', '−1 R · −0.50 %'], ['Closed at the entry', '0 R'], ['Closed at twice the risk', '+2 R · +1.00 %']])}
<p>The same calculation holds on the small and the large account, for EURUSD and the NQ, this month and next year. That is why results in R can be compared and amounts cannot.</p>` },
      { id: 'no-money', h: 'Why there is no money on the screen', html: `
<p>FixedR shows results in R and percent. There is no money mode and no switch for one. Three reasons:</p>
<ul>
<li><b>Your firm measures in percent.</b> Drawdown, daily loss, target and consistency are shares of the account. What counts is your distance to them.</li>
<li><b>An amount does not say whether it is appropriate.</b> After moving to a larger account you lose the yardstick. In R it stays the same.</li>
<li><b>A running amount turns into rent, dinner, a salary.</b> That is when you move stops. The number helps with no decision, because you already know your risk.</li>
</ul>
<p>The exception is the account size. It comes from the programme of your firm, or you enter it.</p>` },
      { id: 'chips', h: 'Isn’t that like casino chips?', html: `
<p>No. A chip hides the risk: no fixed loss, the next bet is always possible. R fixes the risk before the trade exists. The money leaves the screen, the risk is on it.</p>` },
      { id: 'process', h: 'Four questions for your strategy', html: `
<p>FixedR does not give you a strategy. It keeps a place for your answers to four questions:</p>
<ol>
<li><b>What exactly is my strategy?</b> As steps, not as a feeling.</li>
<li><b>Do I recognise my setup reliably?</b> Before the trade, not after.</li>
<li><b>What do the numbers say?</b> In R, comparable across accounts and months.</li>
<li><b>Do I stick to it when it counts?</b> Only the record shows that.</li>
</ol>
<p>R does not save a bad strategy. It makes it visible sooner.</p>` },
    ],
  },

  'rules-per-firm': {
    title: 'Rules per firm',
    nav: 'Rules per firm',
    description: 'If the rule book of your firm is on file, it comes ready to the account. You copy no limits from a PDF.',
    lead: 'Every prop firm writes its own version of drawdown, daily loss and target. In FixedR you choose firm and programme, the rule book comes with it.',
    sections: [
      { id: 'assign', h: 'Assigning a programme', html: `
<p>When you add an account you choose firm and programme. Risk and limits for this kind of account are then already filled in, and you can change them per account.</p>
${shot('new-account', 'New account: firm, programme, platform and name', { cls: 'wide' })}
<p>If FixedR does not recognise the firm of an account, it asks you. Until then the account gets no trade.</p>` },
      { id: 'firms', h: 'Which firms there are', html: `
<p>Apex, FTMO, IQ Capital and Lucid are maintained, each with its programmes. More are in preparation. We maintain the rule books and deliver changes. What a firm does not state is shown as not documented.</p>` },
      { id: 'target', h: 'Target reached', html: `
<p>When a challenge account reaches its profit target, FixedR closes the open trades. That is the default. You can switch it off after a confirmation.</p>` },
      { id: 'closing', h: 'Closing time and overnight', html: `
<p>If the firm names a time by which everything must be closed, FixedR closes the positions in time and takes no new ones until the next session. If the firm forbids holding without naming a time, FixedR tells you so. Then you watch it yourself.</p>` },
      { id: 'payout', h: 'Before the payout', html: `
<p>If you want, FixedR closes an account as soon as it meets all conditions for the payout, and warns before every further trade. That way you do not gamble away what is already earned. It is not the default.</p>` },
      { id: 'limits', h: 'What you should know', html: limit('Limit of the promise', 'Firms change their rules. What your firm writes is always decisive. If something is missing or wrong, tell us.') },
    ],
  },

  'first-steps': {
    title: 'First steps',
    nav: 'First steps',
    description: 'Install, sign in, connect an account and place the first trade in R.',
    lead: 'FixedR is not open yet. This is what the start looks like as soon as you can install it.',
    sections: [
      { id: 'install', h: 'Installing and signing in', html: `
<p>You need Windows 10 or 11 and an account at a prop firm that offers MetaTrader 5 or NinjaTrader 8.</p>
<ol class="steps">
<li>Open the installation file. FixedR installs for your Windows user.</li>
<li>Register with an email address and a password. The licence belongs to this account, you do not enter a key.</li>
<li>Sign in. For this and for the licence check you need the internet.</li>
</ol>
<p>You can close open trades and change their stop even without a licence.</p>` },
      { id: 'connect', h: 'Connecting an account', html: `
<p><b>MetaTrader 5.</b> Enter firm, server, account number and password, choose the programme. FixedR starts the terminal itself. The password is kept in the Windows Credential Manager and is not sent to us.</p>
<p><b>NinjaTrader 8.</b> Close NinjaTrader, start FixedR, open NinjaTrader. The add-on is then in place and NinjaTrader reports its accounts itself.</p>
<p>FixedR is made for accounts at prop firms, not for private accounts.</p>` },
      { id: 'trade', h: 'The first trade', html: `
<ol class="steps">
<li>Begin with a test account in test mode. You see the whole way into the journal.</li>
<li>Set entry and stop on the chart. Size and risk per account are in the order ticket.</li>
<li>Look at the room left to the limits and send.</li>
</ol>` },
      { id: 'guides', h: 'Guides in the application', html: `
<p>The “First steps” list shows what is done and what is missing. Short guides lead you on the real screen, for example to your first alert or your own limit. You find them with the search field at the top or with Ctrl+K.</p>
${shot('way', 'List of first steps with finished and open items', { cls: 'wide' })}` },
      { id: 'settings', h: 'Language, colours, time zone', html: `
<p>FixedR comes in German and English, light and dark. You set the time zone in the footer.</p>` },
      { id: 'stuck', h: 'When something is stuck', html: `
<p>If FixedR does not start or the installation fails, the page ${a('en', '/hilfe', 'FixedR Help')} explains what to do. What leaves your computer and what does not is on ${a('en', '/trust', 'Trust')}.</p>` },
    ],
  },
};
