// German content of the eight feature pages under /de/product/ (FXR-3379).
//
// Same shape and the same keys as `produktseiten.ts`; the layout picks the language
// from the route. The block at the end breaks the build when a page or a block exists
// in English only — a German page must never fall back to English text silently.
//
// Wording: natural German, informal address ("du"), not a word-for-word translation.
// Product name, tier names and trading terms (Drawdown, Stop Loss, Setup, Replay, R)
// stay English.
import { SEITEN, type Produktseite } from './produktseiten';

export const SEITEN_DE: Record<string, Produktseite> = {
  accounts: {
    eyebrow: 'Der Trade',
    h1: 'Die Regeln folgen dem Trader, nicht dem Login.',
    tabs: ['Order', 'Konten', 'Regeln'],
    chrom: '3 Konten · 2 konfiguriert',
    lede: 'Ein Prop-Trader hat selten nur ein Konto. Verschiedene Firmen, verschiedene Plattformen, verschiedene Kontogrößen – und ein gerissenes Limit auf einem davon endet immer gleich, egal, was die anderen drei gerade gemacht haben. Ein Ticket, je Konto geprüft und bemessen, schließt diese Lücke.',
    claim: 'Die Regeln gehören zum Trader, nicht zu einem Login. FixedR wendet dieselbe Order auf jedes deiner Konten an – jedes nach seinem eigenen Risiko bemessen, die Limits der jeweiligen Firma schon geprüft.',
    bloecke: [
      {
        h2: 'Eine Order, mehrere Konten, kein Raten',
        ps: [
          'Du gibst die Order einmal auf. FixedR bemisst sie für jedes Konto nach dessen eigenem Risiko – nie blind von einem anderen kopiert, denn zwei unterschiedlich große Konten mit derselben Kontraktzahl tragen nicht dasselbe Risiko. Du entscheidest, an welche Konten die Order geht: an alle oder an eine Auswahl.',
          'Ein Konto, das nicht konfiguriert ist, bekommt keine geratene Größe. Es stoppt die Verteilung mit einem lauten Fehler – Schweigen hieße hier: eine Position, die niemand bewusst bemessen hat.',
        ],
        punkte: [
          { b: 'Je Konto bemessen.', t: 'Jedes Ticket wird aus dem eigenen Risiko des Kontos berechnet, nicht kopiert.' },
          { b: 'Auswahl treffen.', t: 'Alle Konten oder einige ausgewählte, je Order.' },
          { b: 'Kein stilles Raten.', t: 'Ein unkonfiguriertes Konto hält die Order mit einer klaren Fehlermeldung an.' },
        ],
      },
      {
        h2: 'Firmenregeln, geprüft, bevor die Order rausgeht',
        ps: [
          'Drawdown-Limit, Tagesverlustlimit, Flatten-Zeit – jede Prop Firm schreibt ihre eigene Fassung davon, und ein Verstoß auf einem einzigen Konto kann dieses Konto auf der Stelle beenden. FixedR prüft die Regel für jedes Konto, bevor die Order gesendet wird, auf allen Konten zugleich – nicht erst, wenn die Ausführung zurückkommt und sich nichts mehr rückgängig machen lässt.',
        ],
        punkte: [
          { b: 'Drawdown und Tagesverlust.', t: 'Geprüft gegen das Limit des Kontos, nicht gegen ein allgemeines.' },
          { b: 'Flatten-Zeit.', t: 'Durchgesetzt auf dem Konto, zu dem sie gehört – du musst sie dir nicht extra merken.' },
          { b: 'Vorher, nicht nachher.', t: 'Die Prüfung läuft, bevor die Order rausgeht, auf allen Konten zugleich.' },
        ],
      },
      {
        h2: 'Regelprofile statt abgetippter Zahlen',
        ps: [
          'Das Regelwerk jeder Prop Firm liegt als gepflegtes Profil vor – nicht als Zahlenreihe, die du aus einem PDF überträgst und hoffst, dass sie stimmt. Du weist das Profil dem Konto zu, und die Limits von oben sind die der Firma, aktuell gehalten.',
        ],
      },
      {
        h2: 'Schutz der Auszahlung',
        ps: [
          'Sobald ein Konto auszahlungsreif ist, kann FixedR den Handel darauf pausieren, bis das Geld wirklich draußen ist. Die meisten Risikowerkzeuge schützen dich vor einem Verlust. Dieses schützt einen Gewinn, den es schon gibt – vor dem einen Trade danach, der ihn wieder zunichtemacht.',
        ],
      },
      {
        h2: 'Risiko, das einer Regel folgt, nicht einer Laune',
        ps: [
          '1 R muss nicht für immer derselbe Anteil sein. Kleiner im Drawdown, größer kurz vor dem Ziel – vorab als Regel ins Kontoprofil geschrieben, nicht in dem Moment entschieden, in dem ein Trade verlockend aussieht.',
        ],
      },
      {
        h2: 'Ein Konto-Lebenszyklus, der seine Historie behält',
        ps: [
          'Eine gescheiterte Challenge wird archiviert, nicht gelöscht – Trades und Statistiken bleiben erreichbar. Bevor ein noch offenes Konto ausgeblendet wird, fragt FixedR nach; ein Fehlklick entfernt also nie etwas, das du noch handelst.',
        ],
        punkte: [
          { b: 'Archiviert, nicht gelöscht.', t: 'Eine gescheiterte Challenge behält ihre vollständige Historie.' },
          { b: 'Fragt erst nach.', t: 'Ein aktives Konto auszublenden braucht eine Bestätigung, nicht nur einen Klick.' },
          { b: 'Umkehrbar.', t: 'Ein Schalter holt geschlossene Konten wieder in die Ansicht.' },
        ],
      },
      {
        h2: 'Den Datenfeed im Blick, nicht nur das Konto',
        ps: [
          'Ein Konto zeigt nur dann Grün, wenn wirklich Kerzen ankommen. Wird der Feed still, wechselt es auf Gelb, statt fälschlich grün zu bleiben, und drei Stufen der Selbstheilung versuchen, die Verbindung zu reparieren – meist, bevor du überhaupt etwas bemerkst.',
        ],
      },
      {
        h2: 'Was weiterhin am Broker hängt',
        ps: [
          'Der Stop selbst liegt beim Broker, nicht bei uns. Sollte FixedR offline gehen, schließt eine bereits platzierte Order mit angehängtem Stop trotzdem dort, wo er gesetzt wurde – die Software überwacht die Regel und setzt sie durch, sie steht nicht zwischen deinem Stop und dem Markt.',
        ],
      },
    ],
  },
  charts: {
    eyebrow: 'Der Trade',
    h1: 'Das Werkzeug, mit dem du deine Analyse aufschreibst.',
    tabs: ['NQ · M15', 'ES · M15', '+'],
    chrom: '62 Werkzeuge · automatisch gespeichert',
    lede: 'Ein Level, eine Trendlinie, eine Notiz im Chart – nichts davon ist etwas wert, wenn es verschwindet, sobald du das Fenster schließt. In FixedR wird die Analyse im Chart gezeichnet, gespeichert, und du kannst dich darauf verlassen, dass sie morgen noch da ist.',
    claim: 'Eine Analyse, die nur in deinem Kopf existiert, ist noch keine Analyse. FixedR ist das Werkzeug, mit dem du sie aufschreibst – und es behält, was du geschrieben hast.',
    bloecke: [
      {
        h2: 'Über sechzig Werkzeuge',
        ps: [
          'Trendlinien, Fibonacci-Werkzeuge, Notizen direkt im Chart, ein Positionsrechner und einiges mehr – der Zeichenkasten ist keine kurze Liste des Naheliegenden. Was auch immer dein Setup markiert haben will: Dafür gibt es ein eigenes Werkzeug, keinen Behelf mit den zwei oder drei, die eben dabei waren.',
        ],
      },
      {
        h2: 'Gespeichert, ohne zu fragen',
        ps: [
          'Jede Zeichnung wird automatisch gespeichert und beim nächsten Öffnen des Charts wiederhergestellt. Ein Fenster zu schließen ist keine Entscheidung, die Arbeit darin wegzuwerfen – eine Analyse, an der du zwanzig Minuten gebaut hast, liegt genau dort, wo du sie verlassen hast.',
        ],
      },
      {
        h2: 'Dieselben Werkzeuge, live und im Replay',
        ps: [
          'Eine Trendlinie aus dem Replay ist kein minderwertiges Wegwerfobjekt gegenüber einer live gezeichneten – es ist dieselbe Art von Objekt, mit demselben Werkzeug, auf demselben Chart. Erst das macht Übung wirklich übertragbar.',
        ],
        punkte: [
          { b: 'Ein Werkzeugsatz.', t: 'Kein eigener, abgespeckter Zeichenkasten für das Replay.' },
          { b: 'Derselbe Objekttyp.', t: 'Eine Replay-Zeichnung und eine Live-Zeichnung sind gleich, nicht nur ähnlich.' },
        ],
      },
      {
        h2: 'Einmal gestalten, überall wiederverwenden',
        ps: [
          'Stilvorlagen, Mehrfachauswahl und Gruppierung sorgen dafür, dass du eine wiederkehrende Markierung nicht jedes Mal von Hand neu gestaltest. Leg das Aussehen einmal fest, wende es auf die nächsten zwanzig Linien an und verschiebe die Gruppe als Ganzes, wenn der Chart umsortiert werden muss.',
        ],
        punkte: [
          { b: 'Stilvorlagen.', t: 'Ein Aussehen einmal festgelegt, auf jede neue Zeichnung dieser Art angewendet.' },
          { b: 'Mehrfachauswahl und Gruppierung.', t: 'Mehrere Zeichnungen gemeinsam verschieben oder umgestalten.' },
        ],
      },
      {
        h2: 'Indikatoren, die zur Plattform gehören',
        ps: [
          'Support and Resistance, ICT Sessions, News-Marker, Kerzenmuster, Market Structure und Fair Value Gaps gehören zum Standardumfang. Sie liegen im Chart neben deinen eigenen Zeichnungen – nicht in einem getrennten Bereich, den du erst mit ihnen abgleichen müsstest.',
        ],
      },
      {
        h2: 'Eine Zeichnung, die zu einem Trade gehört',
        ps: [
          'Klick ein Objekt im Chart an, und es hängt an einem Trade, nicht bloß an einer Fensterposition. Die Markierung, mit der du einen Einstieg begründet hast, bleibt mit diesem Einstieg verbunden – lange nachdem der Chart weitergelaufen ist.',
        ],
      },
      {
        h2: 'Was die Werkzeuge nicht leisten',
        ps: [
          'Werkzeuge ersetzen keine Strategie. Sie machen eine vorhandene überprüfbar – ein Setup, auf das du im Chart zeigen kannst, ist ein Setup, über das sich streiten lässt. Nur solche lohnt es sich zu handeln.',
        ],
      },
    ],
  },
  workspaces: {
    eyebrow: 'Der Trade',
    h1: 'Aus einer Anordnung von Fenstern wird eine Struktur.',
    tabs: ['London Open', 'NY Session', '+'],
    chrom: 'Layout 3 von 10 · gespeichert',
    lede: 'Vier Charts auf einen Bildschirm legen kann jeder. Ob es hilft, entscheidet eine andere Frage: Was macht jeder einzelne dort – und übersteht der Aufbau es, geschlossen und morgen wieder geöffnet zu werden?',
    claim: 'Eine Anordnung von Fenstern ist noch keine Struktur. Sie wird eine, sobald du benennst, wofür jeder Chart da ist.',
    bloecke: [
      {
        h2: 'Ein Symbol, mehrere Timeframes, nebeneinander',
        ps: [
          'Dasselbe Instrument in mehreren Timeframes gleichzeitig, jede Kachel mit eigenem Symbol, eigenem Timeframe und eigenen Indikatoren. Nichts zwingt die Kacheln, zueinander zu passen – ein Arbeitsbereich kann genauso gut vier verschiedene Symbole zeigen wie ein Symbol viermal.',
        ],
      },
      {
        h2: 'Eine Rolle, keine Position',
        ps: [
          'Jeder Chart in einem Arbeitsbereich kann eine Rolle bekommen – HTF, MTF, LTF. Die Synchronisierung folgt dieser Rolle, nicht dem Platz der Kachel auf dem Bildschirm. Schieb die Fenster um, und der höhere Timeframe bleibt der höhere Timeframe; er wird nicht still zum mittleren, nur weil er die Ecke gewechselt hat.',
          'Das ist der Unterschied zwischen einer Anordnung von Fenstern und einer benannten Struktur. Die Charts gehören zusammen, weil du gesagt hast, wofür jeder da ist.',
        ],
        punkte: [
          { b: 'HTF, MTF, LTF.', t: 'Eine Rolle je Chart, unabhängig vom Platz auf dem Bildschirm.' },
          { b: 'Die Synchronisierung folgt der Rolle.', t: 'Kacheln umzustellen ändert nicht, was sie bedeuten.' },
        ],
      },
      {
        h2: 'Zehn Layouts',
        ps: [
          'Geteilte Ansichten, ein 2×2-Raster und einige mehr – die Form des Arbeitsbereichs wählst du aus einem Satz, der dafür gebaut ist, wie Charts tatsächlich verglichen werden, statt alles in ein einziges festes Raster zu pressen.',
        ],
      },
      {
        h2: 'Gespeicherte Anordnungen',
        ps: [
          'Ein Arbeitsbereich ist ein Zustand, zu dem du zurückkehrst – nichts, was du jeden Morgen neu aufbaust. Schließen, wieder öffnen, und Kacheln, Rollen und Layout sind genau dort, wo du sie verlassen hast.',
        ],
      },
      {
        h2: 'Timeframes, die die Plattformen nicht bieten',
        ps: [
          'Eigene Timeframes wie M90 stehen neben den üblichen – Intervalle, die die Plattformen darunter von sich aus nicht anbieten, hier eine ganz normale Auswahl auf jeder Kachel.',
        ],
      },
      {
        h2: 'Was dir mehr Charts nicht bringen',
        ps: [
          'Mehr Charts bedeuten nicht mehr Klarheit – die Rolle schon. Vier Fenster, zu denen nichts gesagt ist, erzeugen Rauschen; dieselben vier Fenster mit zugewiesenem HTF, MTF und LTF ergeben eine einzige Aussage über den Markt.',
        ],
      },
    ],
  },
  backtesting: {
    eyebrow: 'Üben und auswerten',
    h1: 'Handle die Vergangenheit in deinem eigenen Tempo.',
    tabs: ['Replay · NQ', 'Session 14', '+'],
    chrom: 'setzt dort fort, wo du aufgehört hast',
    lede: 'Die meisten Trader testen eine Strategie, indem sie durch einen Chart scrollen und sich den Einstieg vorstellen. Das misst das Gedächtnis, nicht die Methode. Das Replay verdeckt die Zukunft, gibt dir die Uhr in die Hand und zwingt dich, dich festzulegen, bevor du siehst, was als Nächstes passiert.',
    claim: 'Ein Backtest ist nur dann etwas wert, wenn der Trade so hineingeht wie ein echter. In FixedR tut er das – dasselbe Orderticket, derselbe verpflichtende Stop, dieselbe aus deinem Risiko berechnete Größe, dasselbe Ergebnis in R.',
    bloecke: [
      {
        h2: 'Die Uhr gehört dir',
        ps: [
          'Abspielen, anhalten, eine Kerze weiter oder in einem Tempo laufen lassen, das du wählst. Spring vor zu der Session, die du untersuchen willst – oder zurück, wenn dir auffällt, dass das Setup früher begonnen hat als gedacht. Es geht nicht darum, schnell fertig zu werden, sondern dieselbe Entscheidung zu treffen wie live, mit denselben Informationen wie live.',
        ],
        punkte: [
          { b: 'Schritt und Tempo.', t: 'Kerze für Kerze oder durchlaufend im gewählten Tempo.' },
          { b: 'Springen in beide Richtungen.', t: 'Vor zu einer Session, zurück, wenn das Setup früher begann.' },
          { b: 'Mehrere Symbole, eine Uhr.', t: 'Korrelierte Märkte laufen zusammen, so wie damals.' },
          { b: 'Zeichnen wie live.', t: 'Dieselben Werkzeuge, auf denselben Charts, genauso gespeichert.' },
        ],
      },
      {
        h2: 'Orders, die sich wie Orders verhalten',
        ps: [
          'Market-, Limit- und Stop-Einstiege, ein Stop Loss und ein Ziel, Teilverkäufe, wenn du etwas herausnimmst. Die Positionsgröße ergibt sich aus deinem Stop-Abstand und dem gewählten Risiko – genau wie auf einem Live-Konto, weil es derselbe Mechanismus ist und keine vereinfachte Kopie davon.',
          'Ein Test, in dem du mit einer runden Kontraktzahl und ohne Stop einsteigst, misst eine andere Strategie als die, die du wirklich handelst. Hier prägt die Bedingung, die deinen Live-Handel prägt – kein Stop, kein Trade –, auch den Test.',
        ],
      },
      {
        h2: 'Eine Sitzung, zu der du zurückkommen kannst',
        ps: [
          'Einen Markt ordentlich zu testen dauert länger als eine Sitzung am Stück. Eine Replay-Sitzung in FixedR behält ihren Zustand: das Symbol, den Zeitpunkt, die Charts, die du angeordnet hast, die Trades, die du schon genommen hast. Du schließt sie und machst dort weiter, wo du aufgehört hast.',
        ],
        punkte: [
          { b: 'Der Zustand bleibt.', t: 'Zeit, Charts, Trades – die Sitzung ist ein Ort, kein einzelner Durchlauf.' },
          { b: 'Eine eigene Auswertung.', t: 'Jede Sitzung und jedes Symbol bekommt eine eigene Auswertung in R.' },
        ],
      },
      {
        h2: 'Von der Idee zu etwas Testbarem',
        ps: [
          'Beschreib das Setup in deinen eigenen Worten – die Bedingungen, was es ungültig macht, wohin der Stop gehört – und du bekommst ein Regelwerk zurück, das ausdrücklich genug aufgeschrieben ist, um es gegen echte Kerzen laufen zu lassen.',
          'Eine ungeschriebene Strategie lässt sich nicht brechen und deshalb auch nicht verbessern. Die Strategien, die FixedR mitbringt, funktionieren genauso: Ihre Trades sind in den Chart gezeichnet, Einstieg, Stop und Ziel als Bänder – du prüfst den Mechanismus, indem du ihn ansiehst, statt einer Summenzeile zu vertrauen.',
        ],
      },
      {
        h2: 'Wofür die Aufzeichnung da ist',
        ps: [
          'Jeder Replay-Trade landet in derselben Aufzeichnung wie ein Live-Trade, in R. Ein Monat Übung und ein Monat Handel sind vergleichbar, und die Routine, die du im Replay aufbaust, ist die Routine, die du schon kennst, wenn es zählt. Die ehrliche Grenze gehört auch hierher: Ein Replay ist der Markt ohne das Geld. Es trainiert die Methode. Die Angst simuliert es nicht.',
        ],
      },
    ],
  },
  journal: {
    eyebrow: 'Üben und auswerten',
    h1: 'Das Journal füllt sich von selbst, weil die Order zuerst hier gesetzt wurde.',
    tabs: ['Journal', 'Eintrag #412', ''],
    chrom: 'geschrieben beim Einstieg · geschlossen 10:14',
    lede: 'FixedR sitzt dort, wo der Einstieg passiert. Es setzt die Order, bemisst sie nach dem Risiko, das du festgelegt hast, und schreibt weiter mit, solange der Trade offen ist – nicht nachträglich, aus der Erinnerung. Es gibt keine zweite, spätere Fassung des Trades, in der sich eine Regel still verbiegen könnte.',
    claim: 'Ein Journal, das Tippen verlangt, wird eine Woche lang geführt und dann nicht mehr. Eines, das sich selbst füllt, ist im dritten Monat noch da.',
    bloecke: [
      {
        h2: 'Keine zweite Fassung des Trades',
        ps: [
          'FixedR platziert die Order. Es berechnet die Größe aus dem Stop, den du gezeichnet hast, und dem Risiko, das du gewählt hast, und die Aufzeichnung läuft weiter, solange die Position offen ist. Protokolliert wird die Größe, die tatsächlich gehandelt wurde – keine Zahl, die später aus dem Gedächtnis eingetippt wird, in welche Richtung das Gedächtnis auch gerade rundet.',
        ],
      },
      {
        h2: 'Der Plan neben dem Ergebnis',
        ps: [
          'Was du vorhattest und was tatsächlich passiert ist, steht am selben Ort – ohne einen eigenen Schritt, um das eine oder das andere aufzuschreiben. Der Plan war das Orderticket; das Ergebnis ist der Trade, so wie er geschlossen wurde. Beides zu vergleichen heißt, zwei Felder in einem Eintrag zu lesen.',
        ],
      },
      {
        h2: 'Setup, Regeltreue, Ergebnis',
        ps: ['Drei Dinge tragen einen Eintrag, und jedes beantwortet eine andere Frage.'],
        punkte: [
          { b: 'Setup.', t: 'Zu welcher benannten Idee der Trade gehört – beim Einstieg festgehalten, nicht im Rückblick entschieden.' },
          { b: 'Regeltreue.', t: 'Ob der Trade dem Plan entsprach, der für ihn geschrieben wurde – Größe, Stop, Ziel.' },
          { b: 'Ergebnis.', t: 'Wo der Trade geschlossen hat, in R, neben dem Setup und der Prüfung, zu denen er gehört.' },
        ],
      },
      {
        h2: 'Der Chart, in dem Moment',
        ps: [
          'Jeder Eintrag behält einen Screenshot des Charts, wie er aussah, als die Entscheidung fiel – keinen Chart, den du später aufrufst und so lange nachzeichnest, bis das Setup sauberer aussieht, als es war. Das ist der Unterschied zwischen einer Aufzeichnung und einer Rekonstruktion.',
        ],
      },
      {
        h2: 'Tags und Strategie',
        ps: [
          'Jeder Eintrag gehört zu einer benannten Strategie und kann zusätzlich Tags tragen. Eine Auswertung, die fragt, wie die Pullback-Strategie in diesem Monat lief, stellt eine Frage, die das Etikett schon beantwortet.',
        ],
      },
      {
        h2: 'Notizen – und der Teil, der sich nie automatisieren lässt',
        ps: [
          'Unter den Feldern gibt es eine einfache Textnotiz für alles, was der automatische Teil ausgelassen hat – warum du den Trade wirklich genommen hast, wie sich die Session angefühlt hat. Dort erzwingt nichts eine Struktur; das Format sind deine eigenen Worte.',
          'Journale scheitern meist aus einem langweiligen Grund: Sie sind Arbeit, die nach dem Trade anfällt – genau dann, wenn die Lust darauf am geringsten ist. Ein Journal, das sich selbst füllt, ist das, das nach vier Wochen noch da ist.',
        ],
      },
    ],
  },
  metrics: {
    eyebrow: 'Üben und auswerten',
    h1: 'Eine Bilanz, die den Kontowechsel übersteht.',
    tabs: ['Kennzahlen', 'Kalender', 'Je Symbol'],
    chrom: 'alle Konten · in R',
    lede: 'Jede Statistik in Währung fängt von vorn an, sobald sich deine Kontogröße ändert. Durchschnittlicher Gewinn, schlechtester Tag, bester Monat – alles hört auf, vergleichbar zu sein, sobald du skalierst. Als Vielfaches des Risikos, das du selbst festgelegt hast, bleiben sie es.',
    claim: 'Eine Zahl nützt nur, wenn sie nächstes Jahr dasselbe bedeutet. In R gemessen tut deine das – dieselbe Routine liest sich auf einem kleinen Konto genauso wie auf einem großen.',
    bloecke: [
      {
        h2: 'Die Zahlen – und wofür jede da ist',
        ps: [
          'Keine Wand aus Kacheln. Ein kurzer Satz, der die Fragen beantwortet, die ein Trader nach einer Woche wirklich stellt: Habe ich öfter gewonnen als verloren, war der durchschnittliche Gewinner größer als der durchschnittliche Verlierer, und ist unterm Strich etwas herausgekommen?',
        ],
        punkte: [
          { b: 'Trefferquote.', t: 'Wie oft, nicht wie viel – für sich allein entscheidet sie nichts.' },
          { b: 'Durchschnittliches R.', t: 'Was ein typischer Trade gebracht hat, gemessen in deiner eigenen Risikoeinheit.' },
          { b: 'Erwartungswert.', t: 'Die beiden oberen zusammen: was ein Trade im Schnitt wert ist.' },
          { b: 'Netto in Prozent.', t: 'Der Maßstab des Kontos selbst – der, den auch deine Firma anlegt.' },
        ],
      },
      {
        h2: 'Je Symbol, je Woche, je Sitzung',
        ps: [
          'Eine Gesamtzahl versteckt genau das, was du ändern müsstest. Nach Symbolen aufgeschlüsselt zeigt sich meist, dass der Edge in zweien davon steckt und der Rest Rauschen mit Kommission ist. Nach Wochen aufgeschlüsselt sieht eine Phase der Disziplin anders aus als eine Glückssträhne. Nach Replay-Sitzungen aufgeschlüsselt ist Übung kein Gefühl mehr dafür, wie es lief.',
        ],
      },
      {
        h2: 'Der Kalender',
        ps: [
          'Tage als Felder, in R. Ein Monat, den du in zwei Sekunden liest: wo die Serien lagen, welcher Tag den Rhythmus gebrochen hat, wie viel vom Ergebnis an einem einzigen Nachmittag entstand. Skaliere von einem kleinen Evaluation-Konto auf ein großes Funded-Konto, und der Kalender liest sich genau gleich.',
          'Er ist auch die billigste Ehrlichkeitsprüfung, die es gibt. Ein einzelnes übergroßes Feld sagt mehr über einen Monat als jeder Durchschnitt.',
        ],
      },
      {
        h2: 'Serien und das tiefste Loch',
        ps: [
          'Zwei Zahlen, die entscheiden, ob eine Strategie für dich handelbar ist und nicht nur im Prinzip: die längste Verlustserie, die sie tatsächlich hervorgebracht hat, und der tiefste Drawdown, durch den sie auf dem Weg zu ihrem Ergebnis gegangen ist. Eine Methode mit gutem Durchschnitt und einer Serie, die du nicht aussitzen kannst, ist keine Methode, die du nutzen kannst.',
        ],
      },
      {
        h2: 'Die Muster, die du von innen nicht siehst',
        ps: [
          'Verhalten zeigt sich in den Daten, lange bevor du es in Worten zugeben würdest. Eine Positionsgröße, die nach zwei Verlusten nach oben kriecht. Verlierer, die mehrfach so lange gehalten werden wie Gewinner. Eine messbar schlechtere Stunde spät am Tag. Die Aufzeichnung sagt es nüchtern, aus deinen eigenen Trades.',
          'Die Reihenfolge zählt: erst der Spiegel, dann die Deutung – und die nur als Angebot. Die Aufzeichnung sagt dir, was du getan hast. Was du daraus machst, bleibt deine Entscheidung.',
        ],
      },
      {
        h2: 'Der Monatsbericht über das, was nicht passiert ist',
        ps: [
          'Schutz ist unsichtbar, wenn er funktioniert. Einmal im Monat zählt die Aufzeichnung zusammen, was still nicht schiefgegangen ist: Orders, die exakt in der Größe blieben, Stops, die nie verschoben wurden, Sessions, die am Limit beendet statt fortgesetzt wurden. Das ist die Antwort auf die einzige Frage, die zählt, wenn sich ein Abo verlängert: Was bringt mir das eigentlich?',
        ],
      },
    ],
  },
  alerts: {
    eyebrow: 'Drumherum',
    h1: 'Es erreicht dich, bevor du wieder am Bildschirm bist.',
    tabs: ['NQ · M15', 'Alarme · 3', 'Kalender'],
    chrom: 'Handy gekoppelt',
    lede: 'FixedR beobachtet die Charts auch dann, wenn du es nicht tust. Setz einen Alarm einmal, auf dem Objekt, mit dem du ohnehin arbeitest – nicht als Zahl in einer Liste, an die du denken musst –, und er kommt zu dir, statt dass du nach ihm suchen musst.',
    claim: 'Ein Alarm zählt nur, wenn er dich erreicht, bevor der Kurs das Level erreicht. FixedR schickt ihn auf dein Handy, nicht nur in einen Chart, auf den du längst nicht mehr schaust.',
    bloecke: [
      {
        h2: 'An dem befestigt, was du gezeichnet hast, nicht eingetippt',
        ps: [
          'Ein Preisalarm löst an einem Level aus, das du im Chart markiert hast. Ein Trendlinien-Alarm ist dieselbe Idee für eine schräge Linie: Der Auslöser folgt dem aktuellen Wert der Linie, weil er am gezeichneten Objekt hängt – nicht an einer Zahl von dem Tag, an dem du sie gezogen hast.',
        ],
        punkte: [
          { b: 'Preisniveaus.', t: 'Löst an einem Level aus, das einmal direkt im Chart markiert wurde.' },
          { b: 'Trendlinien.', t: 'An der gezeichneten Linie befestigt – der Auslöser wandert mit ihr.' },
          { b: 'Kerzenmuster.', t: 'Erkannte Formen, ohne dass du am Bildschirm danach Ausschau hältst.' },
          { b: 'Eigene Bereiche.', t: 'Ein Band, das du festlegst, kein einzelner Preis.' },
        ],
      },
      {
        h2: 'Auf deinem Handy, ohne zweites Konto',
        ps: [
          'Alarme kommen auf dein Handy, auch wenn das Cockpit geschlossen ist. Ein Handy zu koppeln heißt: einmal einen QR-Code scannen, vom Cockpit zum Gerät – kein Konto, das du bei uns anlegen müsstest, und kein Login außer dem, der schon auf deinem Schreibtisch steht.',
          'Die Handy-App ist für Android gebaut. Eine iOS-Version gibt es nicht – das ist der ehrliche Stand von heute, keine Fußnote zum Überlesen.',
        ],
      },
      {
        h2: 'Der Kalender, auf den du sowieso schaust',
        ps: [
          'Ein Wirtschaftskalender – nach Tag, Woche oder Monat – sitzt im selben Fenster wie deine Charts; nach News zu sehen ist also kein eigener Gang auf eine andere Website. Im Chart selbst zeigen Marker genau, wo eine Veröffentlichung lag, auf den Kerzen, die sie bewegt hat.',
        ],
      },
      {
        h2: '„Ein Netz, kein Garant.“',
        ps: [
          'Der News-Schutz arbeitet als Leiter, nicht als einzelner Schalter: Je näher eine wichtige Veröffentlichung rückt, desto strenger wird die Einschränkung – zuerst sinkt die Größe, dann sind keine neuen Einstiege mehr möglich, dann kann eine offene Position glattgestellt werden, wenn die Veröffentlichung nah und groß genug ist. Er fängt das meiste ab, was dich sonst erwischen würde; er verspricht nicht, dass jede Veröffentlichung ruhig endet.',
        ],
      },
      {
        h2: 'Wer entscheidet',
        ps: [
          'Der Server, der deine Alarme und deinen Kalender beobachtet, sendet nie eine Order. Er beobachtet und sagt dir Bescheid. Die Entscheidung zu handeln – Größe ändern, aussteigen, stillhalten – bleibt bei dir, und die Position selbst liegt bei deinem Broker, nicht bei FixedR. Ein Alarm ist eine Erinnerung, keine Absicherung. Was einen Trade wirklich hält, ist der Stop, der beim Broker liegt.',
        ],
      },
    ],
  },
  start: {
    eyebrow: 'Drumherum',
    h1: 'Dein erster Trade in R, in fünfzehn Minuten.',
    tabs: ['Start', 'Order', 'Anleitungen · 2/6'],
    chrom: 'Demokonto verbunden',
    lede: 'Verbinde ein Demokonto, platziere einen in R bemessenen Trade und sieh einmal zu, wie die Größenberechnung und die Anzeige des Abstands zum Limit ihre Arbeit tun. Dieser Ablauf ist das ganze Versprechen des Produkts – erlebt statt beschrieben. Deshalb kommt er zuerst, nicht nach einem Einstellungsbildschirm.',
    claim: 'Fünfzehn Minuten sollen dir zeigen, was das Cockpit tut – nicht, wie seine Menüs heißen.',
    bloecke: [
      {
        h2: 'Die ersten fünfzehn Minuten entscheiden',
        ps: [
          'Verbinde ein Demokonto, setz einen ersten in R bemessenen Trade und sieh die Größenberechnung und die Limit-Anzeige einmal arbeiten, an einer echten Order. Wer vorher erst Indikatoren konfigurieren soll, hat den Moment verloren, bevor er begonnen hat – die geführte Einrichtung ist dafür da, das Erlebnis nach vorn und die Konfiguration dahinter zu stellen.',
        ],
      },
      {
        h2: 'Nicht noch ein Werkzeug, in das du investierst und hoffst',
        ps: [
          'Backtesting- und Journal-Werkzeuge sind als Gattung Investitionen: Du zahlst, steckst Wochen an Arbeit hinein und erfährst erst später, ob es sich gelohnt hat. FixedR ist so gebaut, dass es schon beim allerersten Trade anders ist. Klick einen Einstieg und einen Stop an, wähl einen Bruchteil einer Risikoeinheit, und die Größe wird sofort berechnet; der Trade läuft dann in R, der Abstand zum Tageslimit steht direkt daneben.',
        ],
      },
      {
        h2: 'Sechs Anleitungen, jede mit einer Aufgabe',
        ps: [
          'Eine allgemeine Klickstrecke lehrt „weiter, weiter, weiter“ und nichts über das Warum. Sechs gezielte Anleitungen ersetzen sie – ein Konto verbinden, einen bemessenen Trade platzieren, die Limit-Anzeige lesen und so weiter –, jede mit einer Sprechblase, die auf das echte Bedienelement auf dem echten Bildschirm zeigt, nicht auf einen Screenshot davon.',
        ],
      },
      {
        h2: 'Eine Aufgabenliste, keine einmalige Tour',
        ps: [
          'Die Anleitungen klickst du nicht weg, um sie nie wiederzusehen. Eine Aufgabenliste hält dieselben Punkte dauerhaft bereit: was noch offen ist, mit einem direkten Sprung dorthin, wo es zu Hause ist. Hinweispunkte sitzen an den Teilen des Cockpits, deren Einrichtung noch nicht abgeschlossen ist.',
          'Die Startübersicht entscheidet selbst, was sie vor sich hat: Ein frisches Cockpit zeigt eine Checkliste zur Einrichtung, ein laufendes zeigt stattdessen die Zahlen der Woche.',
        ],
      },
      {
        h2: 'Strg+K – und kein Menü, das du lernen musst',
        ps: [
          'Mit Strg+K öffnet sich eine Befehlspalette, die die ganze Anwendung als Text durchsucht – jedes Konto, jede Einstellung, jeden Bereich. Etwas zu finden heißt, seinen Namen zu tippen, nicht sich zu erinnern, unter welchem Menü es abgelegt war.',
        ],
      },
      {
        h2: 'Einmal installiert, auf deinem eigenen Rechner',
        ps: [
          'FixedR ist eine Windows-Anwendung mit Installer. Kein Cloud-Konto hält deine Einrichtung, kein Browser-Tab hält sie am Leben – sie läuft auf dem Rechner vor dir, genauso wie am Tag zuvor.',
          'Fünfzehn Minuten vermitteln die Mechanik: ein Konto verbinden, einen Trade bemessen, ein Limit lesen. Die Strategie vermitteln sie nicht – zu entscheiden, was du handelst und wann, bleibt deine Arbeit, wie immer schon.',
        ],
      },
    ],
  },
};

// Parity with the English source: same pages, same number of blocks, same number of
// points per block. A page added in English without German wording stops the build.
for (const [slug, en] of Object.entries(SEITEN)) {
  const de = SEITEN_DE[slug];
  if (!de) throw new Error(`produktseiten.de: the page "${slug}" has no German wording.`);
  if (de.bloecke.length !== en.bloecke.length) {
    throw new Error(`produktseiten.de: "${slug}" has ${de.bloecke.length} German blocks, English has ${en.bloecke.length}.`);
  }
  en.bloecke.forEach((block, i) => {
    const deBlock = de.bloecke[i];
    if (deBlock.ps.length !== block.ps.length || (deBlock.punkte?.length ?? 0) !== (block.punkte?.length ?? 0)) {
      throw new Error(`produktseiten.de: "${slug}", block ${i + 1} differs in paragraphs or points from the English page.`);
    }
  });
}
for (const slug of Object.keys(SEITEN_DE)) {
  if (!SEITEN[slug]) throw new Error(`produktseiten.de: "${slug}" exists in German only.`);
}
