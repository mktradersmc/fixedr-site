<!--
  FXR-3074 — Vorlage einer Newsletter-Ausgabe (Text-Fassung). Aufbau nach FXR-3027 Abschnitt 2:
  vier Saeulen, fuenf Minuten Lesezeit, Absender Michael, englisch (E-C321).
  [[...]]  = beim Setzen fuellen; die Pruefung (tools/check-newsletter-issue.mjs --final) lehnt jede uebrige [[...]] ab.
  {{ ... }} = Platzhalter des Versanddienstes (Brevo), bleiben stehen.
  [IMPRINT] = bleibt bis FXR-3028 (Impressum) entschieden ist; --final lehnt ihn ab.
-->
Subject: [[subject]]
Preheader: [[one sentence that is not the first sentence of the letter]]

Hi,

[[Opening paragraph — Michael, in his own words, two to four sentences. What happened since the last issue.]]

## Rule Watch

[[Paste the approved Rule Watch draft (fixedr-server tools/rule-watch-draft.js). Every line has the date we checked and the source. "unchanged since …" and "could not check …" are valid lines.]]

## Real time

[[One session from "The week, played through": one trade under time pressure, what the clock did to the decision. In R, never in money.]]

## One rule, explained

[[One rule mechanic (consistency, end-of-day check, trailing limit) with one example in round numbers. No firm logo, no firm name unless the rule is quoted with source and date.]]

## Builder's note

[[Three sentences: what changed in FixedR, what was broken, what a founder said (only with permission).]]

Michael
Founder, FixedR

—
You're getting this because you joined the waitlist on fixedr.com and confirmed your address. Unsubscribe with one click: {{ unsubscribe }}
[IMPRINT] · FixedR is software, not investment advice. Trading involves risk of loss.
