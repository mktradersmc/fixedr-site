// German docs (FXR-3988). What you set, what you see, what you decide. No calculation paths, no inner
// order of the checks. Every statement was compared with the application on 2026-12-24; what it does
// not do is not claimed here. Keys and anchors must match en.ts.
import { a, calc, limit, shotIn, table } from './parts';
import type { DocOverview, DocSet } from './types';

const shot = shotIn('de');

export const OVERVIEW_DE: DocOverview = {
  title: 'Was FixedR tut',
  description: 'Die FixedR Docs: was du einstellst, was du siehst und was du entscheidest. Ein Trade auf viele Konten, Warnung vor dem Senden, Handy-App, Journal, Charts.',
  lead: 'Für Trader mit mehreren Konten bei mehreren Firmen. Du setzt Entry und Stop einmal. FixedR rechnet je Konto die Größe aus deinem Risiko in R und den Regeln der Firma, und warnt mit Zahlen, bevor die Order rausgeht.',
  html: `<p>Ein Challenge-Konto, Grundrisiko 0,50 % je Trade. Das Konto steht bei +2,40 %. So liest sich der nächste Trade im Programm:</p>
${shot('risk', 'Risiko eines Kontos für den nächsten Trade', { cls: 'wide' })}
${calc('Zahlen aus der Aufnahme · Beispieldaten', [['Grundrisiko', '0,50 %'], ['Konto steht über +1 %', '0,75 %'], ['gerundet auf ganze Kontrakte', '3 Kontrakte'], ['Risiko dieses Trades', '0,60 %']])}
<p>Die Stufen, ab wann das Risiko steigt oder sinkt, stellst du selbst ein. Daneben steht, wie viel bis Tagesverlust, Gesamtverlust und Ziel bleibt.</p>`,
};

export const DOCS_DE: DocSet = {
  'one-trade-many-accounts': {
    title: 'Ein Trade auf viele Konten',
    nav: 'Ein Trade, viele Konten',
    description: 'Du setzt Entry und Stop einmal. Jedes Konto bekommt seine eigene Größe, nach deinem Risiko und den Regeln seiner Firma.',
    lead: 'Wer drei Konten bei zwei Firmen handelt, setzt dieselbe Idee dreimal: drei Größen, zwei Regelwerke, alles im Kopf und unter Zeitdruck. In FixedR setzt du sie einmal.',
    figure: shot('accounts', 'Ansicht „Konten“ mit der Vorschau der nächsten Trades', { cls: 'wide-only', cap: 'Ansicht „Konten“' }) + shot('next-trade', 'Vorschau der nächsten Trades für drei Konten', { cls: 'narrow-only' }),
    sections: [
      { id: 'risk', h: 'Risiko in R, Größe je Konto', html: `
<p>Du gibst das Risiko je Trade vor. Die Größe rechnet FixedR für jedes Konto einzeln: aus dem Abstand zum Stop, dem Stand des Kontos und dem Regelwerk der Firma.</p>
<p>Wie die Zahl zustande kommt, steht dabei. Im Beispiel: 0,50 % Grundrisiko, 0,75 % weil das Konto über +1 % steht, 0,60 % nach dem Runden auf drei Kontrakte.</p>
${shot('risk', 'Risiko eines Kontos für den nächsten Trade', { cls: 'wide' })}
<p>Geht es nicht in ganzen Kontrakten auf, gilt deine Einstellung: streng unter dem Risiko bleiben, mindestens ein Kontrakt oder die nächstliegende Größe.</p>` },
      { id: 'steps', h: 'Stufen und Bremsen', html: `
<p>Das Risiko darf fest sein oder dem Stand des Kontos folgen. Du legst die Stufen selbst fest, zum Beispiel kleiner unter −1 % und größer ab +4 %. Dazu kommen Bremsen:</p>
<ul>
<li><b>Bremse nach Verlusten.</b> Nach einer Zahl von Verlusten in Folge wird das Risiko kleiner, bis ein Gewinn kommt.</li>
<li><b>Bremse am Tag.</b> Ab einem Tagesverlust in R kommen bis morgen keine neuen Trades.</li>
<li><b>Ab erreichtem Ziel sichern.</b> Sobald das Ziel erreicht ist, wird das Risiko kleiner.</li>
</ul>
${shot('steps', 'Risiko nach Kontostand in Stufen, darunter die Bremsen', { cls: 'wide' })}` },
      { id: 'distribution', h: 'Verteilung mit Vorschau', html: `
<p>Je Firma legst du fest, an wen jeder Trade geht: an alle Konten, reihum an ein Konto oder reihum an mehrere. Verbietet die Firma das Kopieren, bleibt ein Konto je Trade.</p>
${shot('firm', 'Verteilung in der Firma: alle Konten, ein Konto reihum oder mehrere reihum', { cls: 'wide' })}
<p>Was daraus folgt, siehst du, bevor es zählt: die nächsten Trades, je Konto mit Risiko. Die Vorschau lässt sich durchspielen. Stell einen Trade auf Gewinn oder Verlust, und die folgenden rechnen sich neu.</p>` },
      { id: 'platforms', h: 'Zwei Plattformen, ein Ticket', html: `
<p>MetaTrader 5 und NinjaTrader 8, CFD und Futures. Eine Order kann an Konten auf beiden Plattformen gehen.</p>
<p>Liest du EURUSD und führst im 6E-Future aus, schaltest du im Orderticket „Verknüpftes Instrument handeln“ ein. Umgekehrt notierte Paare wie USDJPY und 6J gehen damit noch nicht.</p>
<p>Der Stop liegt beim Broker, nicht bei uns. Limit- und Stop-Einstiege, die in NinjaTrader noch warten, hält das FixedR-Add-on auf deinem Rechner. NinjaTrader muss dafür laufen.</p>` },
      { id: 'lifecycle', h: 'Wenn ein Konto zu Ende ist', html: `
<p>Du entfernst das Konto. Sein Terminal wird beendet, Trades und Statistik bleiben erhalten. Wieder einschalten lässt es sich nicht.</p>` },
      { id: 'not', h: 'Was es nicht ist', html: `
<ul>
<li>Kein Trade-Copier, der einen Trade blind wiederholt, ohne das Regelwerk des Kontos zu kennen.</li>
<li>Kein Bot und keine Signale. Jeden Trade setzt du selbst.</li>
<li>Kein Raten: Ein Konto ohne zugeordnetes Programm bekommt keinen Trade, die anderen schon.</li>
</ul>` },
    ],
  },

  'warning-before-sending': {
    title: 'Warnung vor dem Senden',
    nav: 'Warnung vor dem Senden',
    description: 'Vor dem Senden steht je Konto da, wie viel Raum bis zu den Grenzen bleibt. FixedR warnt mit Zahlen, du entscheidest.',
    short: 'Bevor eine Order rausgeht, zeigt FixedR, wie viel Raum jedem beteiligten Konto bleibt. Wird es eng, steht dort eine Warnung mit Zahlen, und du entscheidest. Gesperrt sind nur erreichte Grenzen deiner Firma, das Fenster um Nachrichten und jede Order ohne Stop.',
    sections: [
      { id: 'checked', h: 'Was geprüft wird', html: table(['Grenze', 'Kommt von', 'Was geschieht'], [
        ['Tagesverlust und Gesamtverlust, fest oder nachziehend', 'Regelwerk der Firma', 'Wird der Raum knapp: kleinere Größe oder Warnung mit Zahlen. Ist die Grenze erreicht: gesperrt'],
        ['Eigene, engere Grenzen', 'Deine Einstellung', 'Warnung mit Zahlen'],
        ['Offenes Risiko über alle Positionen', 'Regelwerk der Firma und deine Einstellung', 'Warnung mit Zahlen'],
        ['Risiko je Trade', 'Regelwerk der Firma und deine Einstellung', 'Über deinem Wert: Warnung. Über dem Höchstrisiko der Firma: gesperrt'],
        ['Kontrakte und Lots', 'Regelwerk der Firma', 'Kleinere Größe. Ist die Höchstzahl belegt: gesperrt'],
        ['Konsistenz: Anteil des besten Tages', 'Regelwerk der Firma', 'Kleineres Risiko, damit ein Gewinn den Anteil nicht sprengt. Ist er erreicht: Pause bis zum Tageswechsel'],
        ['Nachrichtenfenster', 'Wirtschaftskalender und Regelwerk der Firma', 'Im Fenster wird kein Trade eröffnet, offene Trades werden vorher geschlossen'],
        ['Stop vorhanden', 'FixedR', 'Ohne Stop geht keine Order raus'],
      ]) },
      { id: 'see', h: 'Was du siehst', html: `
<p>Im Orderticket steht je Konto: das Risiko dieses Trades in Prozent, die Größe in Kontrakten oder Lots und wie viel bis Tagesverlust und Gesamtverlust bleibt. Die Ansicht „Konten“ zeigt dazu den Stand und den Abstand zum Ziel.</p>
${shot('risk', 'Risiko und Abstand zu den Grenzen eines Kontos', { cls: 'wide' })}
${calc('Beispiel · Zahlen aus der Aufnahme', [['Risiko dieses Trades', '0,60 %'], ['Tagesverlust, noch frei', '2,00 %'], ['Gesamtverlust, noch frei', '4,00 %'], ['Bis zum Ziel', '3,60 %'], ['Ergebnis', 'keine Warnung']])}
<p>Passt der Trade nicht in den freien Raum, gilt deine Einstellung: FixedR verkleinert ihn oder sendet ihn für dieses Konto nicht.</p>` },
      { id: 'decide', h: 'Was du entscheidest', html: `
<p>Eine Warnung hält die Order an und fragt dich. Du kannst den Trade ändern, das Konto auslassen oder mit „Trotzdem senden“ bestätigen. Die Bestätigung gilt für dieses Konto und diesen Grund.</p>
${shot('order-open-trade', 'Orderfenster mit Warnung: offenes Risiko und dieser Trade liegen zusammen über der eigenen Grenze', { cls: 'phone' })}
<p>Eigene Grenzen stellst du je Konto ein, zum Beispiel einen Tagesverlust, der enger ist als der der Firma.</p>
${shot('limits', 'Eigene Grenzen eines Kontos', { cls: 'wide' })}
<blockquote>„Eigene Grenzen sind strenger als die Firma. FixedR warnt dort, du entscheidest beim Senden.“ <cite>Wortlaut im Programm</cite></blockquote>
<p>Willst du dich selbst binden, schaltest du den strengen Modus ein. Er macht aus deinen gewählten Grenzen für eine feste Zeit Sperren und lässt sich bis dahin nicht abschalten.</p>` },
      { id: 'fixed', h: 'Was fest ist', html: `
<ul>
<li><b>Der Stop.</b> Ohne Stop geht keine Order raus. Das Risiko eines Trades steht damit fest, bevor es ihn gibt.</li>
<li><b>Das Fenster um Nachrichten.</b> Es gilt für jedes Konto und lässt sich nicht übergehen. Du kannst es nur verlängern.</li>
<li><b>Die erreichte Grenze der Firma.</b> Ist Tagesverlust oder Gesamtverlust erreicht, nimmt das Konto keinen Trade mehr an.</li>
<li><b>Firma und Broker.</b> Was sie ablehnen, lehnen sie weiter ab. Daran ändert FixedR nichts.</li>
</ul>
${limit('Grenze der Zusage', 'Eine Warnung ist ein Netz, kein Garant. Sie rechnet mit dem Stand, den FixedR von der Plattform bekommt, und verhindert keinen Verlust.')}` },
      { id: 'scope', h: 'Was diese Seite nicht beschreibt', html: `
<p>Die Docs erklären, was du einstellst, was du siehst und was daraufhin geschieht. Rechenwege und die innere Reihenfolge der Prüfungen gehören nicht dazu.</p>` },
    ],
  },

  'phone-app': {
    title: 'Handy-App mit denselben Konten',
    nav: 'Handy-App',
    description: 'Dieselben Konten, derselbe Stand, dazu Alarme aufs Handy. Für Android.',
    lead: 'Dieselben Konten, derselbe Stand, dazu Alarme aufs Handy. Für die Stunden, in denen du nicht am Rechner sitzt.',
    figure: shot('phone', 'Chart der Handy-App mit laufendem Trade, Stop und Ziel in R', { cls: 'phone' }),
    sections: [
      { id: 'shows', h: 'Was du siehst', html: `
<ul>
<li><b>Start.</b> Der heutige Tag, offene Trades und was zuletzt ausgelöst hat.</li>
<li><b>Trades.</b> Offene Trades und wartende Orders mit Konto, Menge, Einstieg, Stop, Ziel und Ergebnis in R. Dazu die geschlossenen Trades.</li>
<li><b>Alarme.</b> Was du am Rechner als Alarm gesetzt hast, sobald es auslöst. Mehr dazu unter ${a('de', '/docs/alerts', 'Alarme')}.</li>
</ul>` },
      { id: 'pair', h: 'Koppeln', html: `
<ol class="steps">
<li>FixedR am Rechner öffnen und einen mobilen Client hinzufügen. Es erscheint ein QR-Code.</li>
<li>In der App „Gerät koppeln“ wählen und den Code scannen.</li>
</ol>
<p>Ein zweites FixedR-Konto brauchst du dafür nicht.</p>` },
      { id: 'private', h: 'Wer mitlesen kann', html: `
<p>Niemand dazwischen. Der Schlüssel steckt im QR-Code. Der Vermittlungsserver reicht nur verschlüsselte Nachrichten weiter, die er nicht öffnen kann.</p>` },
      { id: 'limits', h: 'Was du wissen solltest', html: `
<ul>
<li>Die App gibt es für Android. Eine Fassung für das iPhone gibt es nicht.</li>
<li>Der Rechner muss laufen. Stand und Alarme kommen von FixedR auf deinem Schreibtisch, nicht aus der Cloud.</li>
</ul>` },
    ],
  },

  journal: {
    title: 'Journal, das sich selbst füllt',
    nav: 'Journal',
    description: 'Der Plan steht im Orderticket, das Ergebnis im Trade. Beides liegt im Journal, ohne dass du etwas tippst.',
    lead: 'Ein Journal, das Tippen verlangt, wird eine Woche lang geführt. Dieses entsteht aus der Order: Der Plan steht im Orderticket, das Ergebnis im Trade.',
    figure: shot('journal', 'Journal-Übersicht eines Monats in R', { cls: 'wide' }),
    sections: [
      { id: 'automatic', h: 'Was von selbst entsteht', html: `
<ul>
<li><b>Der Eintrag.</b> Symbol, Richtung, Einstieg, Stop, Ziel und Größe, sobald eine Position beim Broker liegt.</li>
<li><b>Der Verlauf.</b> Eröffnung, Teilschluss, verschobener Stop, Schluss.</li>
<li><b>Das Ergebnis in R.</b> Kosten sind abgezogen, soweit sie bekannt sind.</li>
<li><b>Die Bilder.</b> Je offenem Chart des Symbols eine Aufnahme beim Einstieg, beim Ausstieg und bei jeder Änderung. Je Konto abschaltbar.</li>
</ul>
<p>FixedR muss dafür geöffnet sein. Ohne offenen Chart gibt es kein Bild.</p>` },
      { id: 'yours', h: 'Was von dir kommt', html: `
<ul>
<li><b>Einschätzung vor dem Trade.</b> Eine Stufe wie A+, A oder B. Nach der Eröffnung ist sie gesperrt, damit sie ehrlich bleibt.</li>
<li><b>Merkmale je Strategie.</b> Du legst fest, was du bei jedem Trade dieser Strategie festhalten willst.</li>
<li><b>Tags</b> für Setup, Fehler, Marktphase und Ausführung.</li>
<li><b>Notizen</b> zu Markt, Selbstbewertung und Nachbetrachtung.</li>
</ul>
<p>Was du davon nutzt, entscheidest du. Der Eintrag steht auch ohne.</p>` },
      { id: 'review', h: 'Einen Trade durchgehen', html: `
<p>In der Durchsicht gehst du Trade für Trade durch: links die Aufnahmen in jedem Zeitrahmen, rechts die Schritte des Trades mit Uhrzeit und Kurs. Zu jedem Schritt kannst du festhalten, was er dich lehrt.</p>
${shot('journal-trade', 'Durchsicht eines Trades: Aufnahme im Chart, daneben die Schritte')}` },
      { id: 'manual', h: 'Trades, die nicht aus FixedR kommen', html: `
<p>Geschlossene Trades, die du direkt in NinjaTrader gesetzt hast, übernimmt FixedR nachträglich und kennzeichnet sie. Sie haben keinen Plan und deshalb kein R. Für MetaTrader gibt es das nicht.</p>` },
      { id: 'export', h: 'Mitnehmen', html: `
<p>Im Benutzermenü steht „Meine Daten exportieren“. Du bekommst eine ZIP-Datei mit Journal, Trades, Strategien und Aufnahmen. Passwörter sind nicht enthalten.</p>` },
    ],
  },

  charts: {
    title: 'Charts mit Footprint und Tick-Kerzen',
    nav: 'Charts',
    description: 'Footprint, Tick- und Sekundenkerzen, eigene Zeitrahmen, Zeichnungen, die bleiben, und der Trade direkt im Chart.',
    lead: 'Footprint, Tick- und Sekundenkerzen, eigene Zeitrahmen wie M90. Zeichnungen bleiben, wo du sie gelassen hast, und den Trade führst du dort, wo du ihn siehst.',
    figure: `<div class="pair">${shot('chart', 'Chart mit laufendem Trade, Stop, Ziel und Levels', { cap: 'Chart' })}${shot('footprint', 'Footprint-Kerzen mit Bid und Ask je Preisstufe', { cap: 'Footprint' })}</div>`,
    sections: [
      { id: 'timeframes', h: 'Zeitrahmen', html: `
<p>Neben den üblichen Zeitrahmen gibt es Sekunden- und Tick-Kerzen. Eigene legst du über „Benutzerdefiniert“ an: Ticks, Sekunden, Minuten oder Stunden.</p>
<p>Tick- und Sekundenkerzen reichen nur einige Tage zurück.</p>` },
      { id: 'footprint', h: 'Footprint und CVD', html: `
<p>Der Footprint zeigt je Kerze, was auf jeder Preisstufe gehandelt wurde, CVD die laufende Summe daraus. Beides braucht Futures-Daten aus NinjaTrader. Für CFD-Symbole aus MetaTrader gibt es diese Daten nicht.</p>` },
      { id: 'indicators', h: 'Indikatoren', html: `
<p>Rund hundert Standardindikatoren sind dabei, dazu Kerzenmuster und eigene Indikatoren von FixedR:</p>
<ul>
<li><b>Sessions &amp; Pivots</b> und <b>Opening Gaps</b> für den Tagesablauf</li>
<li><b>Market Structure</b>, <b>Order Blocks</b> und <b>Imbalances</b></li>
<li><b>Liquidity Levels</b>, <b>SR Zones</b> und <b>Auto Key Levels</b></li>
<li><b>Economic Calendar</b>: Veröffentlichungen als Marken im Chart</li>
</ul>` },
      { id: 'drawings', h: 'Zeichnungen', html: `
<p>Über sechzig Werkzeuge, von der Trendlinie bis zur Notiz im Chart. Jede Zeichnung wird von selbst gespeichert und ist beim nächsten Öffnen wieder da. Stile speicherst du als Vorlage. Mehrere Zeichnungen wählst du mit Strg und Klick, zurück geht es mit Strg+Z.</p>` },
      { id: 'layouts', h: 'Mehrere Charts, mehrere Monitore', html: `
<p>Zehn Anordnungen, vom Einzelchart bis zum Raster. Jede Kachel hat ihr eigenes Symbol, ihren Zeitrahmen und ihre Indikatoren. Zeitrahmen, Fadenkreuz und Bildlauf kannst du koppeln. Weitere Fenster legst du auf andere Monitore.</p>` },
      { id: 'trade', h: 'Den Trade im Chart führen', html: `
<p>Mit dem Long- und Short-Werkzeug zeichnest du Einstieg, Stop und Ziel. Am offenen Trade ziehst du Stop und Ziel, setzt den Stop auf Einstieg oder schließt einen Teil.</p>
<p>Willst du dich davor schützen, nachzufassen, eröffnest du mit „Set and Forget“. Danach lässt sich höchstens noch der Stop auf Einstieg setzen.</p>` },
    ],
  },

  planning: {
    title: 'Planung am Chart',
    nav: 'Planung',
    description: 'Die Woche mit ihren Nachrichten sehen, bevor sie beginnt, und Pläne je Symbol anlegen.',
    lead: 'Eine Handelswoche hat eine Form, die du vorher kennst: wann Nachrichten kommen und welche Tage ruhig sind. Die Planung legt sie unter deine Charts.',
    figure: shot('week', 'Wochenkalender mit den wichtigen Veröffentlichungen je Tag', { cls: 'wide', cap: 'Wochenkalender' }),
    sections: [
      { id: 'plan', h: 'Einen Plan anlegen', html: `
<p>Je Symbol hältst du fest, worauf du wartest:</p>
<ul>
<li>Richtung: Long, Short oder beide</li>
<li>Strategie und Zeitraum, in dem der Plan gilt</li>
<li>Kriterien, die eintreten müssen</li>
<li>Notiz und Aufnahmen aus dem Chart</li>
</ul>
<p>Ein Plan wartet, wird ausgelöst, verfällt oder wird verworfen. So siehst du am Ende der Woche, was aus deinen Ideen geworden ist.</p>` },
      { id: 'calendar', h: 'Der Wirtschaftskalender', html: `
<p>Der Kalender zeigt Tag, Woche oder Monat. Du filterst nach Wirkung (hoch, mittel, niedrig) und auf die Symbole deiner Charts. Die Zeiten stehen in der Zeitzone, die du in der Fußzeile einstellst.</p>` },
      { id: 'window', h: 'Verbindung zum Nachrichtenfenster', html: `
<p>Dieselben Termine bestimmen, wann ein Konto keinen neuen Trade annimmt. Du tippst sie nicht extra ein. Was im Fenster geschieht, steht unter ${a('de', '/docs/warning-before-sending#fixed', 'Warnung vor dem Senden')}.</p>` },
    ],
  },

  alerts: {
    title: 'Alarme',
    nav: 'Alarme',
    description: 'Ein Alarm hängt an dem, was du gezeichnet hast, und kommt am Rechner und auf dem Handy an.',
    lead: 'FixedR beobachtet die Charts weiter, wenn du es nicht tust. Du setzt einen Alarm dort, wo du ohnehin arbeitest: am Level, an der Linie, am Muster.',
    sections: [
      { id: 'types', h: 'Was einen Alarm auslösen kann', html: table(['Alarm', 'Löst aus, wenn'], [
        ['Preis', 'der Kurs ein Level berührt, kreuzt oder dahinter schließt'],
        ['Trendlinie und Kanal', 'der Kurs die Linie erreicht. Der Auslöser wandert mit der Linie'],
        ['Kerzenmuster', 'ein gewähltes Muster entsteht'],
        ['Eigener Bereich', 'der Kurs den Bereich verlässt, den du festgelegt hast'],
        ['Bewegung', 'der Kurs sich so weit bewegt, wie du angibst'],
        ['VWAP und Fibonacci', 'der Kurs die Linie oder Stufe erreicht'],
        ['Uhrzeit', 'der Zeitpunkt da ist'],
      ]) },
      { id: 'arrive', h: 'Wie er dich erreicht', html: `
<p>Als Hinweis und Ton am Rechner und als Nachricht in der ${a('de', '/docs/phone-app', 'Handy-App')}. Ton, Lautstärke und Ablauf stellst du je Alarm ein. Ein Alarm, der zu oft auslöst, wird angehalten, statt dich zu überschwemmen.</p>` },
      { id: 'limits', h: 'Was ein Alarm nicht ist', html: `
<p>Er setzt keine Order und sichert keine Position. Was einen Trade hält, ist der Stop beim Broker. Der Rechner muss laufen, damit Alarme entstehen.</p>` },
    ],
  },

  'metrics-in-r': {
    title: 'Kennzahlen in R',
    nav: 'Kennzahlen in R',
    description: 'Trefferquote, Durchschnitt, Profit-Faktor und Verlustserie in R, damit sie den Wechsel der Kontogröße überstehen.',
    lead: 'Jede Statistik in Währung fängt von vorn an, sobald sich deine Kontogröße ändert. In R bedeutet dieselbe Zahl nächstes Jahr noch dasselbe.',
    figure: shot('metrics', 'Monatskalender mit dem Ergebnis je Tag in R und einer Spalte für die Woche', { cls: 'wide' }),
    sections: [
      { id: 'numbers', h: 'Die Zahlen', html: table(['Kennzahl', 'Beantwortet'], [
        ['Trefferquote', 'Wie oft du gewinnst. Allein entscheidet sie nichts'],
        ['Durchschnitt in R', 'Was ein typischer Trade bringt'],
        ['Profit-Faktor', 'Was die Gewinner im Verhältnis zu den Verlierern bringen'],
        ['Größter Drawdown in R', 'Wie tief es zwischendurch ging'],
        ['Längste Verlustserie', 'Was du aushalten musst, damit die Strategie wirken kann'],
        ['Erwartungswert je Strategie', 'Was ein Trade dieser Strategie im Schnitt wert ist'],
      ]) },
      { id: 'calendar', h: 'Der Kalender', html: `
<p>Ein Monat, den du in Sekunden liest: jeder Tag mit seinem Ergebnis in R, daneben die Woche. Die Farbe zeigt das Ergebnis oder wie gut du dich an den Plan gehalten hast.</p>` },
      { id: 'breakdown', h: 'Aufschlüsseln', html: `
<p>Eine Gesamtzahl versteckt, was du ändern müsstest. Du teilst sie auf nach Symbol, Session, Wochentag, Uhrzeit, Strategie, Richtung, Haltedauer und deinen eigenen Merkmalen.</p>` },
      { id: 'missing', h: 'Trades ohne R', html: `
<p>Ein Trade ohne bekannten Stop hat kein bestimmbares Risiko. FixedR zählt ihn nicht in die Summen und sagt dir, wie viele es sind.</p>` },
    ],
  },

  'replay-and-backtest': {
    title: 'Replay und Backtest',
    nav: 'Replay und Backtest',
    description: 'Vergangene Kurse Kerze für Kerze handeln, mit Ergebnissen in R. Zum Üben, nicht als Hauptsache.',
    lead: 'FixedR ist kein Backtest-Werkzeug. Zum Üben ist trotzdem alles da: Du handelst vergangene Kurse wie live, und die Zukunft bleibt verdeckt.',
    sections: [
      { id: 'modes', h: 'Zwei Arten', html: table(['', 'Backtest', 'Echtzeit-Simulation'], [
        ['Uhr', 'anhalten, eine Kerze weiter, einen Schritt zurück', 'läuft durch, ohne Pause und ohne Rücksprung, 1× bis 60×'],
        ['Kosten', 'auf Wunsch', 'Spread, Kommission und Slippage immer'],
        ['Prop-Challenge', 'nein', 'auf Wunsch, mit den Regeln eines Programms'],
        ['Gedacht für', 'ein Setup verstehen', 'unter Zeitdruck entscheiden'],
      ]) },
      { id: 'session', h: 'Eine Sitzung', html: `
<p>Du wählst einen Zeitpunkt, springst zur nächsten Stelle, die dich interessiert, und handelst. Die Sitzung merkt sich Zeitpunkt und Trades. Du schließt sie und machst später dort weiter.</p>` },
      { id: 'challenge', h: 'Eine Challenge simulieren', html: `
<p>In der Echtzeit-Simulation können die Regeln eines Programms mitlaufen: Ziel, Drawdown, Tagesverlust, Konsistenz, Mindesttage und Frist. Am Ende steht bestanden oder gescheitert.</p>` },
      { id: 'result', h: 'Das Ergebnis', html: `
<p>Jede Sitzung endet mit Trefferquote, Summe und Durchschnitt in R, einer Kurve und dem größten Drawdown. Die Trades liegen im selben Journal wie deine übrigen.</p>` },
      { id: 'ladder', h: 'Von der Idee zum Konto', html: `
<p>Eine Strategie geht in vier Stufen: Entwurf, Backtest, Test, Live und Prop. Die Leiter führt nur. Handeln kannst du jederzeit, auch ohne Strategie.</p>
${shot('ladder', 'Vier Stufen einer Strategie: Entwurf, Backtest, Test, Live und Prop', { cls: 'wide' })}
${limit('Grenze der Übung', 'Ein Replay ist der Markt ohne das Geld. Es übt die Methode. Die Angst simuliert es nicht.')}` },
    ],
  },

  'what-is-r': {
    title: 'Was ist R?',
    nav: 'Was ist R?',
    description: 'R ist das Risiko, das du vor dem Trade festlegst. Ergebnisse sind Vielfache davon.',
    short: 'R ist das, was du bei einem Trade zu verlieren bereit bist, festgelegt durch deinen Stop, bevor du einsteigst. Läuft der Trade in den Stop, sind das −1 R. Schließt du beim Doppelten, sind es +2 R.',
    sections: [
      { id: 'example', h: 'Ein Beispiel', html: `
${calc('Risiko 0,50 % je Trade', [['Stop getroffen', '−1 R · −0,50 %'], ['Am Einstieg geschlossen', '0 R'], ['Beim Doppelten des Risikos geschlossen', '+2 R · +1,00 %']])}
<p>Dieselbe Rechnung gilt auf dem kleinen und dem großen Konto, bei EURUSD und beim NQ, diesen Monat und nächstes Jahr. Deshalb lassen sich Ergebnisse in R vergleichen und Beträge nicht.</p>` },
      { id: 'no-money', h: 'Warum kein Geld auf dem Schirm steht', html: `
<p>FixedR zeigt Ergebnisse in R und Prozent. Einen Geldmodus oder einen Schalter dafür gibt es nicht. Drei Gründe:</p>
<ul>
<li><b>Deine Firma misst in Prozent.</b> Drawdown, Tagesverlust, Ziel und Konsistenz sind Anteile des Kontos. Was zählt, ist dein Abstand dazu.</li>
<li><b>Ein Betrag sagt nichts darüber, ob er angemessen ist.</b> Nach dem Wechsel auf ein größeres Konto fehlt dir der Maßstab. In R bleibt er derselbe.</li>
<li><b>Ein laufender Betrag wird zur Miete, zum Abendessen, zum Gehalt.</b> Genau dann verschiebst du Stops. Die Zahl hilft dir bei keiner Entscheidung, denn dein Risiko kennst du schon.</li>
</ul>
<p>Die Ausnahme ist die Kontogröße. Sie kommt aus dem Programm deiner Firma, oder du gibst sie ein.</p>` },
      { id: 'chips', h: 'Ist das nicht wie Casino-Chips?', html: `
<p>Nein. Ein Chip versteckt das Risiko: kein festgelegter Verlust, der nächste Einsatz ist immer möglich. R legt das Risiko fest, bevor es den Trade gibt. Das Geld verschwindet vom Schirm, das Risiko steht darauf.</p>` },
      { id: 'process', h: 'Vier Fragen an deine Strategie', html: `
<p>FixedR gibt dir keine Strategie vor. Es hält Platz für deine Antworten auf vier Fragen:</p>
<ol>
<li><b>Was genau ist meine Strategie?</b> Als Schritte, nicht als Gefühl.</li>
<li><b>Erkenne ich mein Setup zuverlässig?</b> Vor dem Trade, nicht danach.</li>
<li><b>Was sagen die Zahlen?</b> In R, über Konten und Monate vergleichbar.</li>
<li><b>Halte ich mich daran, wenn es zählt?</b> Das zeigt nur die Aufzeichnung.</li>
</ol>
<p>R rettet keine schlechte Strategie. Es macht sie schneller sichtbar.</p>` },
    ],
  },

  'rules-per-firm': {
    title: 'Regeln je Firma',
    nav: 'Regeln je Firma',
    description: 'Ist das Regelwerk deiner Firma hinterlegt, kommt es fertig aufs Konto. Du tippst keine Grenzen aus einem PDF ab.',
    lead: 'Jede Prop Firm schreibt ihre eigene Fassung von Drawdown, Tagesverlust und Ziel. In FixedR wählst du Firma und Programm, das Regelwerk kommt dazu.',
    sections: [
      { id: 'assign', h: 'Ein Programm zuordnen', html: `
<p>Beim Anlegen eines Kontos wählst du Firma und Programm. Risiko und Grenzen für diese Art von Konto sind dann schon eingetragen, ändern kannst du sie je Konto.</p>
${shot('new-account', 'Neues Konto: Firma, Programm, Plattform und Name', { cls: 'wide' })}
<p>Erkennt FixedR die Firma eines Kontos nicht, fragt es dich. Bis dahin bekommt das Konto keinen Trade.</p>` },
      { id: 'firms', h: 'Welche Firmen es gibt', html: `
<p>Gepflegt werden Apex, FTMO, IQ Capital und Lucid, je Firma mit ihren Programmen. Weitere sind in Vorbereitung. Wir pflegen die Regelwerke und liefern Änderungen aus. Was eine Firma nicht nennt, steht im Programm als „nicht belegt“ da.</p>` },
      { id: 'target', h: 'Ziel erreicht', html: `
<p>Erreicht ein Challenge-Konto sein Gewinnziel, schließt FixedR die offenen Trades. Das ist voreingestellt. Ausschalten kannst du es nach einer Rückfrage.</p>` },
      { id: 'closing', h: 'Zwangsschluss und Nacht', html: `
<p>Nennt die Firma eine Uhrzeit, zu der alles geschlossen sein muss, schließt FixedR die Positionen rechtzeitig und nimmt bis zur nächsten Sitzung keine neuen an. Verbietet die Firma das Halten, ohne eine Uhrzeit zu nennen, sagt FixedR dir das. Dann achtest du selbst darauf.</p>` },
      { id: 'payout', h: 'Vor der Auszahlung', html: `
<p>Auf Wunsch schließt FixedR ein Konto, sobald es alle Bedingungen für die Auszahlung erfüllt, und warnt vor jedem weiteren Trade. So verspielst du nicht, was schon verdient ist. Voreingestellt ist das nicht.</p>` },
      { id: 'limits', h: 'Was du wissen solltest', html: limit('Grenze der Zusage', 'Firmen ändern ihre Regeln. Maßgeblich ist immer, was deine Firma schreibt. Fehlt etwas oder stimmt etwas nicht, sag uns Bescheid.') },
    ],
  },

  'first-steps': {
    title: 'Erste Schritte',
    nav: 'Erste Schritte',
    description: 'Installieren, anmelden, ein Konto verbinden und den ersten Trade in R setzen.',
    lead: 'FixedR ist noch nicht offen. So sieht der Anfang aus, sobald du es installieren kannst.',
    sections: [
      { id: 'install', h: 'Installieren und anmelden', html: `
<p>Du brauchst Windows 10 oder 11 und ein Konto bei einer Prop Firm, die MetaTrader 5 oder NinjaTrader 8 anbietet.</p>
<ol class="steps">
<li>Die Installationsdatei öffnen. FixedR richtet sich für deinen Windows-Benutzer ein.</li>
<li>Mit E-Mail-Adresse und Passwort registrieren. Die Lizenz gehört zu diesem Konto, einen Schlüssel tippst du nicht ein.</li>
<li>Anmelden. Dafür und für die Prüfung der Lizenz brauchst du Internet.</li>
</ol>
<p>Offene Trades kannst du auch ohne Lizenz schließen und ihren Stop ändern.</p>` },
      { id: 'connect', h: 'Ein Konto verbinden', html: `
<p><b>MetaTrader 5.</b> Firma, Server, Kontonummer und Passwort eingeben, Programm wählen. FixedR startet das Terminal selbst. Das Passwort liegt im Windows-Tresor und wird nicht an uns gesendet.</p>
<p><b>NinjaTrader 8.</b> NinjaTrader schließen, FixedR starten, NinjaTrader öffnen. Das Add-on ist dann eingerichtet, und NinjaTrader meldet seine Konten selbst.</p>
<p>FixedR ist für Konten bei Prop Firms gemacht, nicht für private Konten.</p>` },
      { id: 'trade', h: 'Der erste Trade', html: `
<ol class="steps">
<li>Mit einem Testkonto im Testmodus beginnen. So siehst du den ganzen Weg bis ins Journal.</li>
<li>Einstieg und Stop im Chart setzen. Größe und Risiko je Konto stehen im Orderticket.</li>
<li>Den Raum bis zu den Grenzen ansehen und senden.</li>
</ol>` },
      { id: 'guides', h: 'Anleitungen im Programm', html: `
<p>Die Liste „Erste Schritte“ zeigt, was erledigt ist und was fehlt. Kurze Anleitungen führen dich am echten Bildschirm, etwa zum ersten Alarm oder zur eigenen Grenze. Du findest sie über das Suchfeld oben oder mit Strg+K.</p>
${shot('way', 'Liste der ersten Schritte mit erledigten und offenen Punkten', { cls: 'wide' })}` },
      { id: 'settings', h: 'Sprache, Farben, Zeitzone', html: `
<p>FixedR gibt es auf Deutsch und Englisch, hell und dunkel. Die Zeitzone stellst du in der Fußzeile ein.</p>` },
      { id: 'stuck', h: 'Wenn etwas klemmt', html: `
<p>Startet FixedR nicht oder scheitert die Installation, hilft die Seite ${a('de', '/hilfe', 'FixedR Hilfe')}. Was deinen Rechner verlässt und was nicht, steht unter ${a('de', '/trust', 'Vertrauen')}.</p>` },
    ],
  },
};
