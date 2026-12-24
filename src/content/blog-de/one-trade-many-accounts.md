---
title: "Ein Trade, viele Konten: verteilen, ohne das Risiko zu verdoppeln"
description: "Ein Setup über mehrere Prop-Konten zu handeln vervielfacht die Handgriffe, nicht die Entscheidungen. Wie diszipliniertes Verteilen eines Trades wirklich funktionieren sollte."
date: 2026-08-21
---

Ernsthafte Prop-Trader führen selten nur ein Konto. Die Rechnung drängt zu mehreren: Konten bei verschiedenen Firmen, manche in der Evaluation, manche funded, oft in unterschiedlicher Größe. Das Trading ändert sich nicht – ein gutes Setup ist ein gutes Setup –, aber die *Handgriffe* vervielfachen sich. Eine Entscheidung muss jetzt auf vier oder sechs Konten ankommen, korrekt, im selben Moment.

Genau bei dieser Vervielfachung wird aus einem sauberen System still ein Risikoproblem. Kein Marktrisiko – ein operatives. Und operatives Risiko hat eine eigene Handschrift: Es taucht weder in deiner Analyse noch in deinem Backtest noch in deinem Journal auf. Es taucht als das Konto auf, das du nicht zerschießen wolltest.

## Das Kopierproblem, ehrlich beschrieben

Einen Trade auf vielen Konten zu platzieren klingt nach einem gelösten Problem. Kopierwerkzeuge gibt es seit Jahren. Sieh dir aber an, was alles stimmen muss, damit ein Trade über mehrere Konten *korrekt* ist, und das Problem wird weniger banal:

Das Risiko muss **je Konto** stimmen. Konten unterscheiden sich in der Größe, im verbleibenden Drawdown, in den Regeln der Firma. „Überall dieselbe Positionsgröße“ ist genau falsch: Eine Stückzahl, die auf einem Konto einen bescheidenen Anteil riskiert, kann auf einem kleineren eine überdimensionierte Wette sein. Richtig ist, das Risiko zu fixieren – derselbe Prozentsatz, dasselbe R – und für jedes Konto eine *andere* Positionsgröße abzuleiten.

Der Stop muss **überall** existieren. Ein verteilter Trade, der auf fünf Konten mit Stop ankommt und auf dem sechsten ohne, ist nicht verteilt worden. Er hat fünf geplante Trades und eine unbegrenzte Verbindlichkeit erzeugt – und die unbegrenzte liegt auf dem Konto, das du zuletzt bemerkst.

Der Fehler muss **sichtbar** sein. Lehnt ein Konto die Order ab – Verbindung weg, Symbol nicht zugeordnet, Margin anders als erwartet –, muss der Trader das *jetzt* wissen, nicht beim Abgleich am Tagesende. Denn eine nur teilweise verteilte Position ist eine Position, die du nicht in der Größe hältst, in der du sie zu halten glaubst.

Stimmen alle drei Punkte, ist der Handel über mehrere Konten wirklich eine Entscheidung mit mehreren Ausführungen: Dein Risiko je Konto bleibt bei dem R, das du gewählt hast, und ein weiteres Konto vergrößert die Fläche, ohne eine einzige Entscheidung hinzuzufügen. Stimmt einer davon nicht, hast du eine Maschine gebaut, die Positionen erzeugt, die du nicht wolltest.

## Der Fehler, für den niemand plant: die hilfsbereite Vermutung

Hier ist das unbequeme Muster in viel Trading-Automatisierung und in Software überhaupt: Stößt ein Werkzeug auf eine Lücke in seiner Konfiguration, füllt es die Lücke mit einer Vermutung und macht weiter.

Das Symbol ist für diesen Broker nicht zugeordnet? Nimm den nächstbesten Treffer. Kein Risiko-Prozentsatz für dieses Konto gesetzt? Greif auf einen Standardwert zurück. Die Kontraktspezifikation fehlt? Nimm die übliche an. Jede einzelne Vermutung ist gut gemeint und meistens richtig. Genau das macht das Muster gefährlich – *meistens richtig* heißt, dass sich die Vermutungen über Monate still ansammeln, unsichtbar, weil nichts kaputtgeht, bis zu der einen Session, in der ein Standardwert nicht zur Wirklichkeit passt. Dann geht ein Trade auf das falsche Instrument raus oder in einer Größe, die aus einer Annahme statt aus einer Entscheidung berechnet wurde – auf einem echten Funded-Konto mit echten Drawdown-Regeln.

Hör dich um, und du findest die Geschichten: das korrelierte Symbol, das eben doch nicht derselbe Markt war, die Ersatz-Lotgröße, die für eine Kontoklasse in Ordnung und für eine andere absurd war. Der gemeinsame Nenner ist nie böse Absicht und selten überhaupt ein Fehler im engen Sinn. Die Software hat getan, wofür sie gebaut wurde. Sie wurde gebaut, um zu raten.

Bei einem Werkzeug, das einem Menschen zuarbeitet, der selbst entscheidet, ist Raten manchmal vertretbar. Bei einem System, das Risiko auf Evaluation- und Funded-Konten platziert – Konten, auf denen ein einziger überdimensionierter Fehler Monate an Arbeit beenden kann –, ist es das nicht. Die Folgen sind ungleich verteilt: Ein lauter Fehler kostet dich einen verpassten Trade; eine stille falsche Vermutung kann dich ein Konto kosten.

## „Ohne Konfiguration wird nichts geraten“

Die Alternative ist ein Grundsatz, und er verdient es, so deutlich gesagt zu werden, wie wir ihn intern sagen: **Die Software rät nie.** Ist ein Konto für einen Trade nicht vollständig konfiguriert – Risikoparameter, Symbolzuordnung, alles, was die Berechnung braucht –, improvisiert das System keinen Wert und macht weiter. Es hält an, laut, und sagt dir genau, welches Konto es ist und was genau fehlt.

Im Kleinen ist das unbequemer. Gelegentlich unterbricht dich ein harter Fehler, wo ein freundlicheres Werkzeug einfach weitergeschnurrt hätte. Diese Unterbrechung ist die Funktion. Sie bedeutet, dass jeder Trade, der *wirklich* rausgeht, vollständig aus Entscheidungen berechnet wurde, die du tatsächlich getroffen hast – dein Risiko-Prozentsatz, dein Stop, deine Zuordnungen – und nie aus einem Standardwert, von dem du nichts wusstest.

Es gibt einen tieferen Grund, das zu wollen, jenseits des einen katastrophalen Fehlers: **[überprüfbares Vertrauen](/de/trust)**. Bei einem ratenden System kannst du dich nie ganz entspannen, weil du nicht aufzählen kannst, was es in deinem Namen angenommen hat. Bei einem System, das sich weigert, ist der Vertrag einfach: Hat es ausgeführt, dann deine Konfiguration und sonst nichts. Konnte es nicht, hat es das gesagt, bevor es eine Order gab. Vertrauen in Trading-Software entsteht nicht dadurch, dass das Werkzeug schlau ist. Es entsteht dadurch, dass das Werkzeug *berechenbar* ist – vor allem, was seine eigenen Grenzen angeht.

Das entspricht übrigens der Art, wie die Drawdown-Regeln selbst funktionieren. Auch Prop Firms raten nicht in deinem Namen; das Limit ist das Limit. Ein Werkzeug, das zwischen dir und diesen Regeln sitzt, sollte sich mindestens an diesen Maßstab halten.

## Wie das in der Praxis aussieht

Dieser Grundsatz trägt die Art, wie [FixedR](/de/docs/one-trade-many-accounts) Trades verteilt. Ein Trade – ein Instrument, eine Richtung, ein verpflichtender Stop, ein Risiko in R – wird auf deine Prop-Konten aufgefächert, und die Positionsgröße wird je Konto unabhängig aus dessen eigener Konfiguration abgeleitet. Überall dasselbe R, überall andere Stückzahlen – so ist es gebaut. Und fehlt einem Konto in der Auswahl die Konfiguration, um diese Ableitung ehrlich zu machen, schlägt die Verteilung für dieses Konto laut und sofort fehl, statt still etwas Plausibles zu senden. Es funktioniert mit MetaTrader und NinjaTrader; der Grundsatz ändert sich nicht mit der Plattform darunter.

Das Ergebnis ist die Fassung des Handels über mehrere Konten, die das Richtige skaliert. Die Zahl deiner Entscheidungen bleibt bei eins. Dein Risiko je Konto bleibt bei dem R, das du vor dem Einstieg festgelegt hast. Was sich vervielfacht, ist nur die Ausführung – und die Ausführung ist, anders als das Urteil, genau der Teil, den man einer Software anvertrauen sollte, gerade weil sie sich weigert, überhaupt ein Urteil zu fällen.

Eine Entscheidung, viele Konten, null Vermutungen. Wenn das die Art von Cockpit ist, die du zwischen dir und deinen Funded-Konten haben willst, [trag dich in die Warteliste ein](/de/waitlist).
