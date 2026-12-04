/* ---------------------------------------------------------------------------
   EvoD Trader — indicator catalogue
   ---------------------------------------------------------------------------
   This is the ONLY file you edit to change what the site lists.
   index.html renders a card for every entry below, in order.

   Fields
     name        Display name. Use the published title.
     tagline     One line. What it tells you, not how it works.
     blurb       Two or three sentences of real detail.
     platform    "TradingView" | "ThinkOrSwim" | "MetaTrader 5"
     status      "published" | "private" | "wip"
     version     Shown as a chip. Optional — omit or leave "".
     tradingview Public script URL. LEAVE EMPTY until you've published it;
                 an empty string hides the button and shows a status chip.
     source      Path in this repo. Becomes a "Source" link.
     points      Bullets. Keep to 3-4, concrete over promotional.
--------------------------------------------------------------------------- */

const INDICATORS = [
  {
    name: "EvoD Trader Risk Gauge (RG)",
    tagline: "Volatility measured in dollars, not points.",
    blurb:
      "Converts the charted symbol's ATR into account dollars and prints it as a two-line readout in its own pane. An ATR of 25 is $50 of movement on MNQ and $500 on NQ — same number on screen, ten times the risk.",
    platform: "TradingView",
    status: "published",
    version: "v1.0",
    tradingview: "https://www.tradingview.com/script/JWC2ygOM-EvoD-Trader-Risk-Gauge-RG/",
    source: "EvoD_RiskGauge.pine",
    points: [
      "Point value read from TradingView's own symbol spec, so futures, stocks and forex all resolve with no hardcoded symbol list.",
      "Cross-check table for ES/MES, NQ/MNQ, YM/MYM, RTY/M2K, CL/MCL, GC/MGC that flags a bad feed instead of silently overriding it.",
      "Scales to position size, and can plot the ATR curve itself to replace a separate ATR indicator."
    ]
  },
  {
    name: "EvoD Trader Range",
    tagline: "Range-breakout backtester for any instrument, any market open.",
    blurb:
      "Backtests range-breakout, mid-range-cross and wick-rejection strategies anchored to the New York, London or Tokyo open, or the CME's daily reopen. Twelve signal families run through one real exit simulation — entry, stop, scale-out, recorded outcome — into a single consolidated table.",
    platform: "TradingView",
    status: "published",
    version: "",
    tradingview: "https://www.tradingview.com/script/0U67bc6C-EvoD-Trader-Range/",
    source: "EvoD_Trader_Range.pine",
    points: [
      "Range shape and market are independent pickers, so IB / ORB / EvoD ORB compose with any of three market opens.",
      "Unified stop model: the tighter of body-or-wick ± ATR versus a quarter-range cap, so R/R to the first target is never worse than 1:1.",
      "Per-signal and signal-by-weekday statistics, with reach rates alongside realised P&L."
    ]
  },
  {
    name: "EvoD Trader Tim Vesh inspired Keltner Channels",
    tagline: "Two bands a side, and alerts when price tags any of them.",
    blurb:
      "A two-pair Keltner channel — an inner and an outer band on each side of the basis — with touch detection on all four. One band per side answers \"is price extended?\" with a yes or a no; two turn that into a gradient, and the shaded zone between them is where the distinction lives.",
    platform: "TradingView",
    status: "published",
    version: "",
    tradingview: "https://www.tradingview.com/script/Wk0BhBdD-EvoD-Trader-Tim-Vesh-inspired-Keltner-Channels/",
    source: "EvoD_Keltner_Touch_Alerts.pine",
    points: [
      "A touch is the wick or the close, your choice, with an optional tolerance measured against each band’s own width so it scales with volatility.",
      "Each band re-arms independently and fires on the first touch, instead of on every bar price rides along it.",
      "Six alert conditions, plus a single dynamic alert that covers all four bands and names the price level it fired at."
    ]
  },
  {
    name: "EvoD Keltner Touch Alerts (MT5)",
    tagline: "The Keltner touch alerts, ported to MetaTrader 5.",
    blurb:
      "A MetaTrader 5 build of the Keltner touch-alert indicator, for traders working outside TradingView.",
    platform: "MetaTrader 5",
    status: "private",
    version: "",
    tradingview: "",
    source: "EvoD_Keltner_Touch_Alerts.mq5",
    points: [
      "Same band logic as the Pine version.",
      "Drops into the MT5 Indicators folder."
    ]
  },
  {
    name: "EvoD BOL Strategy",
    tagline: "Breakout-long strategy for ThinkOrSwim.",
    blurb:
      "The breakout-long signal family from EvoD Trader Range, written for ThinkOrSwim. Carries the failure-confirmation stop: a breakout that closes back inside the range two bars after entry is treated as a stop-out rather than left to bleed against a wide ATR stop.",
    platform: "ThinkOrSwim",
    status: "private",
    version: "",
    tradingview: "",
    source: "EvoD_BOL_Strategy_TOS.ts",
    points: [
      "Failure-confirmation stop on top of the ATR / quartile stop.",
      "Mirrors the BOL logic in the Pine backtester for cross-platform parity."
    ]
  },
  {
    name: "EvoD Trade Log",
    tagline: "Per-trade export for offline analysis.",
    blurb:
      "Emits one row per simulated trade so results can be analysed in Python rather than read off an on-chart table. The 546-trade export this produced is what validated the current engine.",
    platform: "TradingView",
    status: "private",
    version: "",
    tradingview: "",
    source: "EvoD_Trader_TradeLog.pine",
    points: [
      "Next-open fills and fixed take-profit / stop-loss, so the export reflects achievable entries.",
      "A 1-minute-resolution variant is included for finer trigger timing.",
      "Analysis tooling lives in tools/ in the same repository."
    ]
  },
  {
    name: "EvoD OHLCV Export",
    tagline: "Bar data out of TradingView via Pine Logs.",
    blurb:
      "Writes OHLCV bars to the Pine Logs panel for copying into an external analysis pipeline. Useful for small windows; TradingView's log panel is not built for bulk export, so a data API is the better path at scale.",
    platform: "TradingView",
    status: "private",
    version: "",
    tradingview: "",
    source: "EvoD_OHLCV_Export.pine",
    points: [
      "CSV-shaped rows, ready to paste.",
      "Bounded by TradingView's intraday calculation-bar limit — shorter timeframes cover less calendar history."
    ]
  }
];

/* Repository the "Source" links point at. */
const REPO_URL = "https://github.com/brianseim/EvoDTrader";

/* Shown under the hero. Keep it to one or two sentences. */
const INTRO =
  "Pine Script and cross-platform trading tools, built for futures traders working real risk limits on prop accounts. Everything here is open source.";
