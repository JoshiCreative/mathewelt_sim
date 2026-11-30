# Ablaufplan: Umbau der Mathewelt nach dem Heft (Wettbewerb 1 bis Brücke zu Wettbewerb 2)

**Stand:** 15.11.2026, Entwurf zur Freigabe durch Josh. Es ist noch nichts gebaut. Quelle: Heft „Auf dem Schulfest" (Sproesser & Till, 13.03.2025, die Word-Datei), Arbeitsfassung in `docs/arbeitsheft-aufgaben.md`. Zeitangaben sind Schätzungen.

## Was Josh will (Zusammenfassung)
1. Die Mathewelt folgt dem Heft: Ausgangssituation, **Marla gegen Monika**, „Wie nennen wir das?", „Wer hat recht?".
2. Die Kinder werden **durch eine Geschichte geführt**, nicht durch „Aufgabe 1, 2, 3". Es soll sich interaktiv anfühlen.
3. Das **Freie Labor bleibt als Option**. Es wird zusätzlich der **Abschluss nach 1d** (es ersetzt den externen „Ausgleichen"-Link aus dem Heft).
4. **Säulen bestehen aus quadratischen Kästchen**, damit Darstellung und Heft zusammenpassen und die Kinder später vom Bildschirm ins Heft übertragen können.
5. Der Weg führt hin zu **Wettbewerb 2 (Würfel ziehen)**.

## Befund im jetzigen Stand
- **Kästchen nicht quadratisch:** `.saeule .k` hat Breite `72 %` (höchstens 70 px) und Höhe `--einh` (10 bis 20 px), siehe `index.html` Zeile 30 und 604. Das muss zuerst geändert werden.
- Der Lernpfad beginnt mit einer Waage und zwei Bechern (14 und 6 ml). Das steht **nicht im Heft**. Danach kommen Unicorns und Mathe-Asse, und Marla und Monika fehlen ganz.
- Die Ausgleichswerte 16 und 15 werden **vorgesagt** (Teil 1), bevor das Kind selbst ausgleicht. Im Heft findet das Kind sie selbst (1b, 1c) und begründet erst dann (1d).
- Die Stationsleiste „1. Beobachten, 2. Vorhersagen, 3. Selbst machen" wirkt wie Nummerieren von Aufgaben.
- Die Teile 2 und 3 laufen mit Team ZORRO. Im Heft gehört ZORRO zu **Wettbewerb 2c** (Würfel, fünften Wert bestimmen).

## Neuer Ablauf als Geschichte
Anzeige oben: eine **Etappenleiste mit Symbolen** statt „Teil 1, 2, 3". Wettbewerbe heißen „Wettbewerb", nie „Aufgabe". Jede Station: ein Auftrag, höchstens zwei Sätze, „Weiter" unten fest, Spoiler- und Tipp-Regel wie bisher.

| Etappe | Inhalt (Heft) | Interaktion |
|---|---|---|
| **1. Das Schulfest** | Ausgangssituation. Wettbewerb 1 „Wasser balancieren". Ergebnisse als Becher der Unicorns (15, 17, 12, 20) und der Mathe-Asse (13, 15, 15, 14, 18). | Kind schaut an. Erste Vermutung: „Wer hat wohl gewonnen?" (Unicorns, Mathe-Asse, kann man nicht sagen). Die Vermutung wird gemerkt und später aufgegriffen. |
| **2. Marla und Monika streiten** | Die zwei Sprechblasen aus dem Heft: Marla „höchster Wert", Monika „Summe höher". | Kind prüft beide Aussagen selbst: Höchster Wert antippen (20 gegen 18), Summe per Tipp (64 gegen 75). Frage: „Wer hat recht?" Auswahl: Marla, Monika, beide, keiner. Dann Satzbausteine zum Antippen für „Marlas Vorschlag ist nicht fair, weil …" und „Monikas Vorschlag ist nicht fair, weil …". Fairness-Prüfer (siehe unten). |
| **3. Wie machen wir es fair?** | Heft 1b und 1c. | Erst Wasser umschütten (Becher), dann dasselbe als Säulen mit quadratischen Kästchen. Zuerst Unicorns, dann Mathe-Asse (Tippkarten 1 bis 4 als gestufte Tipps). Das Kind findet die Werte selbst. Vor dem Umstapeln schätzt es („Was wird es wohl?"). |
| **4. Wie nennen wir das?** | Wort **Ausgleichswert** mit Erklärung. Brücke zur Rechnung: 64 geteilt durch 4, 75 geteilt durch 5. | Kind verbindet Wasser, Säulen und Rechnung. Satzbaustein: „Wenn alle gleich viel hätten, …" (LZ4, LZ7). |
| **5. Wer hat gewonnen? Wer hat recht?** | Heft 1d. Die zwei bestehenden Stationen („Wer gewinnt?", „Satz beenden") ziehen hierher um. | Kind begründet, warum der Ausgleichswert fairer ist als Marla und Monika, und nennt den Sieger. Die Vermutung aus Etappe 1 wird aufgegriffen („Du hattest … vermutet"). |
| **6. Freies Labor: Übe das Ausgleichen** | Ersatz für den Link „Ausgleichen" im Heft. | Das Freie Labor öffnet **zu dieser Station**, mit der Aufgabe „Ändere Wasserhöhen und Anzahl der Becher. Schätze den Ausgleichswert, dann prüfe." Rückweg zum Lernpfad per Knopf. Das Labor bleibt außerdem immer über den Knopf oben erreichbar (Lehrkräfte, schnelle Kinder). |
| **7. Brücke zu Wettbewerb 2** | Heft Wettbewerb 2 „Würfel ziehen": Tabelle 4, 4, 3, 1 und 3, 2, 4, 1, 5. | Kind sieht die neue Tabelle und vermutet: „Wer hat besser abgeschnitten? Wie könnte man das herausfinden?" Es soll die Idee „ausgleichen" selbst übertragen. Danach geht es in Wettbewerb 2 weiter (Würfeltürme, später gebaut). Bis dahin endet der Lernpfad hier mit „Das wird gleich ausprobiert" und dem Weg zum Freien Labor. |

### Fairness-Prüfer (neue Logik, testgetrieben)
`siegerNachRegel(regel, teamA, teamB)` mit den Regeln `"hoechster"`, `"summe"`, `"ausgleich"`. Tests (zuerst rot): Aufgabe 1 gibt Unicorns, Mathe-Asse, Unicorns. Ein Kind mit 0 ml dazu ändert bei „summe" den Sieger nicht, ein weiteres Kind mit 15 ml schon. Leeres Team gibt `null`. Das Kind kann so Marlas und Monikas Regel selbst „anschalten", ein Kind hinzufügen und sehen, dass der Sieger kippt. Der Ausgleichswert bleibt gerecht. (Fehlerfalle „Summe statt Durchschnitt", `docs/lernziele.md`.)

## Quadratische Kästchen (Querschnitt, gilt für alle Säulen im Tool)
- Eine Kantenlänge `--k` für Breite **und** Höhe des Kästchens. Achse und Gitter nutzen dasselbe `--k` (also 1 Kästchen = 1 Einheit = 1 ml, quadratisch).
- Die antippbare Säule bleibt mindestens 44 px breit, auch wenn das Kästchen schmaler ist. Das Kästchen steht mittig darin.
- Regeltest in `tests/html-regeln.test.mjs`: Breite und Höhe von `.saeule .k` verwenden dieselbe Variable.
- Querformat 1024×768: Bei 20 Kästchen Höhe ergibt sich etwa 16 bis 20 px Kantenlänge. Ob das auf dem iPad gut zu erkennen und zu treffen ist, **muss am iPad geprüft werden** (ab 30.11.). Wird es zu klein, bleibt als Ausweg, die Achse nur so hoch zu zeichnen, wie die Werte reichen (bei Unicorns und Mathe-Asse bis 20, beim Würfeln nur bis 5, dort werden die Kästchen größer).
- Kästchen und Wasser: Beim Umschalten Säulen ↔ Becher bleiben dieselben Mengen sichtbar (1 Kästchen = 1 ml).

## Schritte und Aufwand
| Nr. | Schritt | Stunden |
|---|---|---|
| 1 | Quadratische Kästchen (Regeltest rot, dann CSS), Browser-Prüfung | 1,5 |
| 2 | Säulen-Werkstatt für beliebige Teams verallgemeinern (Unicorns, Mathe-Asse, ZORRO). Logik mit Tests, Werte nicht mehr fest an ZORRO | 3 |
| 3 | Etappenleiste und Stationsgerüst für die Geschichte (ohne „Aufgabe 1, 2, 3") | 2 |
| 4 | Etappen 1 und 2: Ausgangssituation, Sprechblasen, `siegerNachRegel`, Fairness-Prüfer, Satzbausteine | 3,5 |
| 5 | Etappe 3: Umschütten und Säulen für beide Teams, Schätzen davor, Tipps | 2,5 |
| 6 | Etappen 4 und 5: Wort, Rechnung, Sieger und Begründung (vorhandene Stationen umbauen) | 1,5 |
| 7 | Etappe 6: Freies Labor als Abschluss mit Rückweg | 1,5 |
| 8 | Etappe 7: Brücke zu Wettbewerb 2 | 1 |
| 9 | Durchspielen im Browser (richtig, falsch, Randfälle, Hoch- und Querformat), `didaktik-pruefer`, `spoiler-pruefer`, `kontrast-pruefer`, `qa-pruefer`, Doku anpassen | 2,5 |
| | **Summe** | **ca. 19** |

**Ehrlich zum Zeitplan:** 19 Stunden sind mehr als der ganze Dezember (12 bis 16 Stunden) und lassen kaum Platz für iPad-Test, Vorlesen-Knopf, Protokoll und Wettbewerb 2. Zwei Wege:
- **Kernfassung (ca. 12 Stunden):** Schritte 1, 3, 4, 6, 7 und 8 sowie eine kleine Fassung von 5 (nur Säulen, Umschütten nur als Ansicht „Becher"), Schritt 2 nur so weit nötig, Schritt 9 kürzer. Das ist mein Vorschlag.
- **Volle Fassung (ca. 19 Stunden):** alles, dafür rutscht Wettbewerb 2 in den Januar und die Entscheidung am 15.01.2027 zur Wippe fällt wahrscheinlich weg.

## Stand Schritt 2 (15.11.2026)
- Erledigt: `TEAMS` (Unicorns, Mathe-Asse, ZORRO) im LOGIC-Block mit Tests, `haeufigsterWert` und `mitteMinMax`, die Werkstatt läuft pro Station mit einem Team (Feld `team`), Säulen je Team getrennt.
- **Abweichung vom Plan, bewusst:** Die bestehenden Stationen laufen vorerst weiter mit **ZORRO**, nicht mit den Unicorns. Grund: Teil 1 nennt die Ausgleichswerte 16 und 15 schon, die Schätzstation wäre mit Unicorns reiner Spoiler. Die Umstellung kommt in Schritt 5, wenn die Kinder die Werte selbst finden.
- **Für Schritt 5 merken (Fund des `spoiler-pruefer`):** Tipps, Auftrag, Rückmeldungen und Antwortkarten der Station „Schätzen" nennen ZORRO und feste Zahlen (9, 12, 13, 15). Beim Wechsel auf ein anderes Team müssen alle diese Texte mitwechseln, am besten aus `TEAMS` erzeugt.

## Stand Schritt 3 (15.11.2026)
- Erledigt: `ETAPPEN`, `etappenStatus`, `sichtbareEtappen` im LOGIC-Block mit Tests; die Leiste zeigt nur Etappen mit Stationen, springt nie rückwärts, nicht antippbar. Jede Station trägt `etappe`. Ein Regeltest sorgt dafür, dass im Lernpfad kein „Teil 1/2/3“ und keine „Aufgabe 1/2/3“ mehr steht. Die Zwischenseite heißt „Weiter geht's: erst schätzen“.
- Vorläufige Zuordnung: Alle Stationen bis zum Umstapeln gehören zu „Fair machen“, die Sieger-Stationen zu „Wer gewinnt?“. Mit Schritt 4 bis 8 kommen die übrigen Etappen dazu.
- **Offene Gestaltungsfragen (Vorschläge von `didaktik-pruefer`, nicht umgesetzt, weil Josh Namen und Symbole am 15.11. freigegeben hat):**
  - „Fair machen“ und „Üben“ klingen wie Aufträge. Alternativen: „Wie machen wir es fair?“ bzw. „Gerecht teilen“; „Selbst ausprobieren“ oder „Im Labor“.
  - 🎪 (Schulfest) und 🧪 (Üben) passen schlecht. Alternativen: 🎈 oder 🏫; ✏️ oder 💧.
  - Offene und fertige Etappen zeigen nur das Symbol. Wer 🔤 oder 🧪 sieht, errät den Inhalt nicht. Alternative: Namen klein unter dem Symbol (am iPad prüfen).
- **Kontrast (Fund `kontrast-pruefer`):** Texte bestehen alle (mindestens 4,76 zu 1). Die hellen Chip-Ränder der offenen und fertigen Etappen haben nur etwa 1,4 bis 1,5 zu 1. `docs/gestaltung.md` verlangt dafür nichts, die Chips sind nicht antippbar. Beim iPad-Test ansehen.

## Stand Schritt 4 (15.11.2026)
- Erledigt: Entwurf `vorlage/entwurf-streit.html` (von Josh freigegeben), `wertNachRegel` und `siegerNachRegel` mit Tests (153 grün), sechs neue Stationen am Anfang des Lernpfads: „Das Schulfest“ (Etappe Schulfest), „Zwei Meinungen“, „Stimmt Monikas Satz?“ (früher „Die Becher ansehen“), „Fairness-Prüfer“, „Marlas Vorschlag“, „Monikas Vorschlag“ (Etappe Marla und Monika). Die Leiste zeigt jetzt vier Etappen.
- **Abweichungen vom Entwurf, begründet:**
  - Die Frage heißt „Wessen Vorschlag ist wohl fair?“ statt „Wer hat wohl recht?“, denn beide Sätze stimmen sachlich (höchster Einzelwert 20, höhere Summe 75).
  - Der Prüfer-Auftrag wechselt: erst „Probiere alle drei Regeln“, dann „Gib den Unicorns ein Kind dazu“ (immer genau ein Auftrag).
  - Regeltexte kürzer („Nur der höchste Wert zählt.“), damit sie die Begründung nicht vorwegnehmen. Der Kind-Hinweis ist eine offene Frage.
  - Marlas und Monikas Begründung haben gestufte Tipps. Optionen ohne Zahlen, richtige Antwort wechselt die Stelle.
  - Auf den Etappen Schulfest und Marla und Monika ist das Abzeichen „Ausgleichswert ?“ an den Bechern ausgeblendet (das Wort kommt erst bei „Neues Wort“).
  - Der Prüfer rechnet mit den festen Heft-Werten, die Stationen „Das Schulfest“ und „Stimmt Monikas Satz?“ setzen die Becher beim Zurückgehen wieder auf die Heft-Werte.
- **Offen für spätere Schritte:**
  - Die Vermutungen („vermutung“, „recht“) werden noch nicht wieder aufgegriffen („Du hattest gedacht …“). Das kommt in Schritt 6 (Etappe Wer gewinnt?).
  - „Stimmt Monikas Satz?“ ist Ja/Nein (50 % Raten, der Tipp führt zur Lösung). Ein Folgeschritt wäre die Frage „Welches Team hat mehr?“ nach einem Fehlversuch.
  - Brücke „Fair wäre: alle haben gleich viel“ und der Satzbaustein „Wenn alle gleich viel hätten …“ fehlen in dieser Etappe, sie kommen mit Schritt 5 und 6.
  - Die Station „Neues Wort: Ausgleichswert“ hängt noch in der Etappe „fair“, nicht in „wort“.
  - Beim Willkommensfenster lohnt ein Blick, ob hinter ihm das Wort „Ausgleichswert“ im Kopf-Text durchscheint (nicht geprüft).
- **Kontrast:** Der „gewinnt“-Text nutzt jetzt `--primaer-dunkel`, der Hover-Schleier ist bei den Regel-Knöpfen aus (sonst 4,41 zu 1).

## Stand Schritt 5 (15.11.2026)
- Erledigt: `schaetzArt` und `schaetzOptionen` im LOGIC-Block mit Tests (165 grün). Die Etappe „Fair machen“ läuft jetzt so: Waage (zwei Becher) → Neues Wort → „Jetzt die Teams“ (Zwischenseite) → Schätzen mit den **Unicorns** → Umstapeln Unicorns → Umstapeln Mathe-Asse → „Stimmt dein Ergebnis?“ (Knopf „exakt ausgleichen“, Vergleich mit den selbst gefundenen Werten) → „Was ist gleich geblieben?“. ZORRO ist aus dem Lernpfad raus und liegt in `TEAMS` für Wettbewerb 2.
- Die Kinder finden 16 und 15 jetzt selbst. Die Werte stehen erst nach dem eigenen Umstapeln im Lernpfad (am sichtbaren Text jeder Station nachgeprüft).
- **Abweichungen vom Plan, begründet:**
  - Die Schätzung bekommt keine sofortige Rückmeldung („Gute Schätzung!“), auch keine Textzeile. Das Auftauchen einer Bestätigung hätte die richtige Zahl verraten, und im Hochformat fehlten 26 px. Die Auswertung kommt nach dem Umstapeln („Du hattest 20 geschätzt, den höchsten Wert.“).
  - Der Zähler erscheint beim Schätzen nur nach dem letzten Tipp, nicht schon bei richtiger Schätzung.
  - Das Zurücksetzen der Becher auf die Heft-Werte passiert nur noch beim Betreten einer Station (`lpStartwerteSichern`), nicht bei jedem Neuzeichnen. Sonst hätte die Kontroll-Station ihr Ergebnis nie zeigen können.
- **Offen für spätere Schritte:**
  - Brücke zur Rechnung (LZ2): Nur in der Schluss-Meldung („64 geteilt durch 4 ist 16“), das Kind rechnet nicht selbst. Eigene Station in der Etappe „Neues Wort“ (Schritt 6).
  - „Durchschnitt ≠ Mitte“ (LZ6): Bei den Unicorns ist die Mitte von 12 und 20 gleich 16, deshalb kommen „Mitte“ und „häufigster Wert“ beim Schätzen nicht als Antwort vor. Bei den Mathe-Asse (Mitte 15,5, Ausgleichswert 15) lässt sich der Unterschied zeigen, in den Aufgaben 5 und 6.
  - Im Hochformat (768×1024) läuft die Station „Schätzen“ mit beiden Tipps und Zähler um etwa 50 px über die Fußleiste, alle anderen Zustände passen. Beim iPad-Test ansehen.
  - Mathe-Asse schätzen nicht noch einmal (Heft sagt „genauso vorgehen“). Eine kleine Ja/Nein-Frage „mehr oder weniger als bei den Unicorns?“ wäre ein Ausbau.

## Stand Schritt 6 (15.11.2026)
- Erledigt: `vermutungAuswertung` im LOGIC-Block mit Tests (173 grün). Der Lernpfad hat jetzt 21 Stationen und fünf Etappen in der Leiste: Schulfest, Marla und Monika, Fair machen, Neues Wort, Wer gewinnt?.
- Neu in „Neues Wort“: „Wie nennen wir das?“ (das Wort „Ausgleichswert“ kommt erst nach dem eigenen Finden von 16 und 15, mit Erklärung „wie viel jedes Kind hat, wenn alle gleich viel haben“), „Was ist gleich geblieben?“ (jetzt hier, mit eigenen Rückmeldungen und der Summe, die gleich blieb) und „Welche Rechnung passt?“ (Brücke zur Rechnung: 75 geteilt durch 5; falsche Wege: durch 4 geteilt, nur die Summe, höchster minus niedrigster Wert).
- Neu in „Wer gewinnt?“: „Fairer Vergleich“ greift die Vermutung vom Schulfest wieder auf („Du hattest die Mathe-Asse vermutet. Fair verglichen gewinnen aber die Unicorns.“), neue Station „Wer hat recht?“ (Ausgleichswert statt höchster Wert oder Summe) greift die Vermutung „Wessen Vorschlag ist fair?“ auf. „Geschafft ✓“ nennt Unicorns und Mathe-Asse statt ZORRO, kürzer.
- **Wichtiger Fund (Spoiler-Prüfer):** Der „?“-Tooltip am Ausgleichswert-Abzeichen erklärt den Begriff wörtlich und wird vorgelesen. In „Wie nennen wir das?“ bleibt das Abzeichen deshalb verborgen, bis die Frage richtig beantwortet ist (`badgeAus` der Station). In den Etappen davor ist es per CSS ausgeblendet.
- **Aus dem Didaktik-Bericht umgesetzt:** Tipps sprechen bei Bechern von Bechern (nicht Säulen), Rückmeldungen nennen die richtige Option nicht mehr beim Namen, Optionen gemischt und ähnlich lang, Titel „Welche Rechnung passt?“ (es wird eine Rechnung gewählt, nicht gerechnet), Abschlussseite kürzer.
- **Offen:**
  - „Satz beenden“ und „Wer hat recht?“ wirken ähnlich (beide: Summe, höchster Wert, Ausgleichswert). Beide bleiben, weil Satzbaustein und „Wer hat recht?“ aus Joshs Wunsch stammen. Entscheidung, ob eine wegfällt, bei Josh.
  - Das Kind rechnet nicht selbst, es wählt die Rechnung (LZ2 halb). Eine Eingabe mit Zahlen wäre ein Ausbau.
  - Der „?“-Tooltip bleibt am Becher-Abzeichen nur per Hover/Fokus bedienbar (Regel „Tooltips brauchen eine Tap-Alternative“). Am iPad prüfen und ggf. nacharbeiten.
  - LZ3 (Tabelle), LZ5 (rückwärts) und der Vorlesen-Knopf (LZ8) sind noch nicht da.

## Stand Schritt 7 (15.11.2026)
- Erledigt: `schaetzSchritt` und `uebungAuswertung` im LOGIC-Block mit Tests (181 grün). Neue Lernpfad-Station „Üben im Labor“ (Etappe „Üben“, freiwillig) führt per Knopf ins Freie Labor. Dort erscheint die Übungs-Karte: Plus/Minus-Regler für beide Teams, „Schätzung festlegen“, danach „exakt ausgleichen“ und die Auswertung („Du hattest 14 geschätzt … Gerecht verteilt sind es 16. Probe: 4 mal 16 ist 64 ml.“). „Zurück zum Lernpfad“ setzt den Lernpfad **an derselben Stelle mit allen Antworten** fort. Der Kopfknopf „Zum Freien Labor“ bleibt unverändert, das Labor bleibt freie Option ohne Karte.
- **Entschieden nach meinen Vorschlägen (Josh hat die drei Fragen nicht einzeln beantwortet):** Schätzung für beide Teams, Rückweg nur über den Übungs-Knopf (der Kopfknopf „Zum Lernpfad“ startet weiter von vorn), Textfeld „Deine mathematische Entdeckung“ ist im Übungs-Modus ausgeblendet.
- **Spoiler-Schutz im Labor (Funde des Prüfers):** Bis „Schätzung festlegen“ sind Ausgleichslinie und „exakt ausgleichen“ gesperrt, Abzeichen, Info-Box und Summen verborgen. Meldungen bei „Kind dazu/weg“ nennen dann nur die Kinderzahl (vorher: „Der Ausgleichswert bleibt 16 ml“). Das Lob nach dem Ausgleichen kommt erst nach der Festlegung. Die Schätzung startet leer („? ml“), „Festlegen“ ist erst nach beiden Reglern frei. Die Übung nutzt **andere Startmengen** (40 : 4 und 55 : 5) als der Lernpfad, sonst wäre das Schätzen nur Erinnern. Zwei gestufte Tipps (Tipp 2 zeigt die Summe).
- **Bekannte Grenzen:**
  - Gleicht das Kind die Becher von Hand aus, bevor es die Schätzung festlegt, steht der Wert an den Bechern. Das habe ich nicht gesperrt (das Kind hat ihn selbst gefunden), die Schätzung ist dann aber umgangen.
  - Nach „Festlegen“ lassen sich Becher und im Expertenmodus die Mengen noch ändern, die Auswertung vergleicht mit den aktuellen Bechern.
  - Die Übungs-Karte ist etwa 500 px hoch, die Becher liegen im Labor darunter. Am iPad prüfen, ob das Scrollen stört.
  - LZ5 (rückwärts denken) steckt nur in der „Probe“-Zeile. Eine echte Rückwärts-Aufgabe im Experten-Modus („Ziel-Durchschnitt wählen, Becher bauen“) wäre ein späterer Ausbau (Wettbewerb 2c).
  - Die Etappe „Üben“ enthält jetzt auch „Geschafft ✓“. Mit Schritt 8 (Würfel-Brücke) wird die Reihenfolge noch einmal angepasst.

## Einführung wie im Heft (15.11.2026, auf Joshs Wunsch)
- Neu: zwei Startseiten im Lernpfad vor „Das Schulfest“: „Hallo!“ (Schulfest an der Walschule, Klasse 6a, Ziel „fairer Vergleich“) und „Die Teams“ (beide Teams mit Symbol und allen neun Namen aus `TEAMS`). Je zwei kurze Sätze, ohne die Wörter „Durchschnitt“ und „Ausgleichswert“.
- Der Titel in der Kopfzeile wechselt mit dem Modus: Im Lernpfad „Mathewelt: Auf dem Schulfest“, im Freien Labor weiter „Mathewelt – Wasser aufteilen“. Der Seitentitel im Browser und das Willkommensfenster erzählen ebenfalls vom Schulfest. Auch die Leitfrage „Unsere Frage: Wie vergleicht man Teams fair?“ ersetzt „Wie kann man Wasser gerecht aufteilen?“ (nahm die Lösung vorweg). Ein Regeltest sichert das.
- Hinter dem Willkommensfenster ist der Hintergrund ausgeblendet (das Labor nannte dort schon „Ausgleichswert“).
- Der Heft-Satz „Dabei lernt ihr einen neuen Begriff kennen – den Durchschnitt“ fehlt bewusst: „Durchschnitt“ kommt erst ab Heft-Aufgabe 3. Der Hinweis zur Kleingruppe steht klein im Willkommensfenster.
- Offen: Vorlesen-Knopf für die neuen Seiten (Dezember).

## Umbau Freies Labor, Teilschritt A: Durchschnitt und Tor (15.11.2026)
- Erledigt: Station „Noch ein Name“ (Durchschnitt), „Tor zum Freien Labor“ mit Frage, Freitext oder acht Sätzen zum Antippen (vier richtig, vier falsch, der Name als Wahl zwischen Durchschnitt, Höchstwert, häufigster Wert), `pruefeZugang` im LOGIC-Block (Schlagwortgruppen, Tippfehler, „unfair“ zählt nicht, volle Rechnung zählt doppelt), drei gestufte Tipps, Ausweg nach drei Fehlversuchen. Das Labor ist für Kinder bis zum Tor gesperrt (Kopfknopf 🔒), Lehrkraft über das Willkommensfenster. 205 Tests grün, im Browser geprüft.
- **Offen:** (1) Der Lehrkraft-Knopf im Willkommensfenster ist für Kinder sichtbar, die Sperre ist nur didaktisch. Idee: Code oder langes Drücken. (2) Die Namensfrage ist nach „Noch ein Name“ Wiedererkennen. (3) Nicht committet, nicht am iPad geprüft. (4) Teilschritt B (teamfreier Tisch, Auswertungsblock raus, `CLAUDE.md`-Regel „Pipette innerhalb eines Tischs“) und C (Übung auf einem Tisch) stehen noch aus; Schüler-Code und Protokoll warten auf die PH.

## Umbau Freies Labor, Teilschritt B: ein Tisch ohne Teams (29.11.2026)
- Entschieden von Josh: ein Tisch; nur der Team-Vergleich fliegt raus (Knöpfe und „Deine mathematische Entdeckung“ bleiben); Presets laden auf den Tisch; Übung in B nur minimal angepasst.
- Erledigt: Im Labor ist die Mathe-Asse-Karte ausgeblendet, die erste Karte heißt „Tisch“ (Holzfarbe statt Teamfarbe, Becher „Kind 1, 2, …“, intern weiter `data.u`). Überschrift „Simulation & Auswertung“ und Team-Vergleich in der Info-Box sind weg. Einleitung, Pipette, „Kind dazu/weg“ und Lob sagen „am Tisch“. Presets „Unicorns-Werte“ und „Mathe-Asse-Werte“ (die alten Werte von Preset 2 bleiben Startwerte der Übung). Übungs-Karte mit einer Schätzung. `CLAUDE.md`: „Pipette … im Freien Labor an einem Tisch“. Der Lernpfad zeigt unverändert beide Teams mit Namen. 209 Tests grün, im Browser geprüft (Quer- und Hochformat).
- Nach den Prüfern umgesetzt: Tooltip „Ausgleichswert“ kürzer und ohne „Team“, Lob ergänzt um „Das Wasser ist nur umgefüllt, zusammen ist es gleich viel.“, toter Code (`congratulatedM`, `.active-u/-m`) entfernt.
- **Spoiler-Fund (stammt aus Schritt 7, im Browser bestätigt), zuerst in C beheben:** In der Übung vor „Schätzung festlegen“ bekommt ein neues Kind („+ Kind“) genau den Ausgleichswert, sein Becher zeigt ihn (z. B. 10 ml). „− Kind“ verteilt den Unterschied sichtbar. Vorschlag: beide Knöpfe in der Übung bis zur Festlegung sperren.
- **Weitere Funde für C:** Meldungen zu Kind dazu/weg und das Lob erscheinen in der Übung nicht (die Stufen-Box mit `#stufe-meldung` ist dort ausgeblendet). Mit gespeicherter Stufe „experte“ startet die Übung mit leeren Bechern. Didaktik: Satz „Du kannst vorher die Becher ändern.“ unklar, Regler-Beschriftung „Tisch“ überflüssig, Textfeld braucht Satzanfänge zum Antippen (LZ8).
- **Behoben (29.11.2026, Beginn Teilschritt C):** „+ Kind“ und „− Kind“ sind in der Übung bis „Schätzung festlegen“ gesperrt. „Nochmal üben“ und „Simulation zurücksetzen“ gehen in der Übung zu den Übungs-Startmengen zurück, nicht zu den zuletzt geänderten Bechern. Der Hinweis „Pipette noch voll“ verschwindet, wenn die Pipette leer ist. 213 Tests grün, im Browser geprüft.
- **Noch offen für C (Spoiler-Prüfer):** Jede Runde startet mit denselben Übungs-Startmengen (Ausgleichswert 10), ab Runde 2 ist Schätzen nur Erinnern. Vorschlag: mehrere Startmengen-Sätze mit verschiedenem Ausgleichswert abwechseln.
- **Erledigt Teilschritt C (29.11.2026):**
  - Vier Startmengen-Sätze mit verschiedenem Ausgleichswert (10, 6, 13, 11), im LOGIC-Block (`UEBUNG_SAETZE`, `uebungSatz`); „Nochmal üben“ nimmt den nächsten. Der Start der Schätzung ist jetzt 8, damit das erste Tippen nie schon die Lösung ist.
  - Im Expertenmodus startet die Übung mit gefüllten Bechern (halbe ml als Schritt), nicht mehr leer.
  - Meldungen zu „Kind dazu/weg“ nennen in der Übung vor der Prüfung weder Menge noch Summe noch Ausgleichswert („Gleiche jetzt wieder aus.“).
  - Text „Danach kannst du Kinder dazu- oder wegnehmen und umschütten.“ statt des unklaren Satzes; Beschriftung „Tisch“ am Regler entfernt.
  - Textfeld „Deine mathematische Entdeckung“ hat vier tippbare Satzanfänge (LZ8). In der Übung ist das Textfeld ausgeblendet.
  - Nach dem Spoiler-Prüfer: Sätze 1 und 2 ersetzt, damit Ausgleichswert, Mitte von Minimum und Maximum, Median und häufigster Wert nie zusammenfallen (Satz 1: 14, 4, 18, 4; Satz 2: 0, 2, 4, 18); Startsatz zufällig; Pipette bis zur festgelegten Schätzung gesperrt; Meldungen der Übung erscheinen unter den Knöpfen (die Stufen-Box ist dort ausgeblendet, vorher waren sie unsichtbar); dritter Tipp („Wie viele Kinder sind es? Auch ein leerer Becher zählt mit.“), die Summe zeigt erst Tipp 3.
  - Eigener Fehler beim Beheben: „Schätzung festlegen“ zeichnete die Becher nicht neu, die Pfeile blieben gesperrt. Im Browser entdeckt, mit Test gesichert.
  - 244 Tests grün, im Browser geprüft (1024x768 und 768x1024, Experte und Anfänger). Nicht am iPad geprüft.
- **Offen:** Lob in der Übung nach Ausgleichen von Hand nennt den Wert (bewusst: das Kind hat ihn selbst gefunden). Die Meldung bei „Kind dazu/weg“ außerhalb der Übung nennt weiter den Ausgleichswert (freies Labor, bewusst so gelassen). Nicht am iPad geprüft.

## Optionales Spiel „Goldtaler-Tiefen“ (29.11.2026, auf Joshs Wunsch)
- Idee aus dem Dungeon-Spiel „Term-Tiefen“ (Klasse 7, Terme). Übernommen sind nur **Goldtaler und Ebenen**; Monster, Heiltrank, Zeitlimit, Charakterwahl und Autospeichern sind bewusst nicht dabei (Datenschutzregel, kein Zeitdruck).
- **Platz im Tool (Korrektur von Josh, 29.11.2026):** Das Spiel gehört ans **Ende der gesamten Mathewelt**, also erst nach allen Aufgaben des Hefts. Der Lernpfad bleibt unverändert. Der Knopf auf „Geschafft ✓“ ist deshalb wieder entfernt; der Spielcode (`spielStarten()` usw.) ist fertig, aber noch nirgends verlinkt. Er wird erst am Schluss verknüpft.
- Ablauf (nach Verlinkung am Ende): Start über einen freiwilligen Knopf. Drei Stufen (leicht 3 Becher, mittel 4 bis 5, schwer 5 bis 6 mit leerem Becher). Pro Runde zufällige Becher mit ganzzahligem Ausgleichswert, vier Antwortzahlen (`schaetzOptionen`), Tipp zum Fehler (`spielTipp`, `schaetzArt`), drei gestufte Tipps (Summe ab Tipp 2). Ein Goldtaler nur bei richtiger **erster** Antwort (gegen Durchraten), vier Goldtaler öffnen die Treppe, 3 Ebenen. „Zurück“ kehrt zu „Geschafft ✓“ zurück. Nichts wird gespeichert.
- Logik im LOGIC-Block mit festem Zufall testbar (228 Tests grün). Arbeitstitel „Goldtaler-Tiefen“.
- **Spätere Ausbauten (nicht gebaut):** Monster mit HP-Balken (Behauptung „Die größere Summe gewinnt“ widerlegen), Heiltrank mit Rückwärts-Aufgabe (Heft 2c, 4d), ausschaltbares Zeitlimit, Charakterwahl, mehr Ebenen. Noch nicht am iPad geprüft.

## Etappe „Würfel“ (Heft Wettbewerb 2, 29.11.2026)
- Entschieden von Josh: nach dem erfolgreichen Üben weiter zu den Würfeln, alles 2a bis 2c.
- Ablauf: „Geschafft ✓“ führt mit „Weiter“ zu **Würfel ziehen** (dieselben Teams, 5 Züge, rote Würfel zählen) → **Wer war besser?** (Ergebnisse als rote Punkte, Vermutung) → **Würfel umstapeln** (Unicorns) → **Jetzt die Mathe-Asse** → **Gleich gut?** (Ø 3 und Ø 3, die Summe täuscht: 12 gegen 15) → **Warum gleich gut?** → **Team ZORRO** (rückwärts, Ø 4, Olivia gesucht = 3, Summe 20 erst über die Tipps) → **Würfel geschafft ✓** (Ende, Weg zum Freien Labor).
- Technik: `WUERFEL_TEAMS` (Schlüssel uw, mw, zw), `fehlenderWert`, `ZORRO_OPTIONEN` im LOGIC-Block; `TEAMS` mit den Wasserwerten blieb unverändert. Säulen für Würfel 10 statt 20 Kästchen hoch mit größeren Kästchen (`body.lp-wuerfel`, `--zeilen`), Becher-Ansicht ausgeblendet. Die Wasser-Station „Geschafft ✓“ hat den Labor-Knopf nicht mehr (das Labor öffnet über die Kopfleiste).
- Nach dem Didaktik-Prüfer: „Je mehr rote, desto besser“ ersetzt (legt die Summe nahe), Satz „Dieselben Teams treten noch einmal an“, ZORRO wird eingeführt („Ein drittes Team“), Fachwort „Durchschnitt (Ausgleichswert)“, Rückmeldung bei 2 und 5 nimmt zuerst die Wahl des Kindes auf, richtige Antwort bei „Warum gleich gut?“ nicht mehr an Stelle 3, Endseite mit Satz „Ausgleichswert oder Durchschnitt: …“.
- Nach dem Spoiler-Prüfer: Titel „Gleich gut?“ verriet die Antwort, jetzt „Fair vergleichen“; Begründungs-Optionen neu formuliert (nicht mehr wörtlich wie bei der Wasser-Frage); Tipps und Rückmeldungen fragen „wenn alle gleich viele hätten“ statt nach unsichtbaren Säulen; Tipp 4 verweist nicht mehr auf die ausgeblendete Ansicht; ZORRO hat `summe: "tipp"`. 260 Tests grün.
- **Offen (vom Prüfer genannt, bewusst nicht gebaut):** Heft 2a (Steckwürfel verteilen, enaktiv) fehlt am Bildschirm; der symbolische Schritt „zusammen, geteilt durch Kinder“ steht nur in Tipp 2 und in der Meldung nach dem Umstapeln; „mehrere Lösungen“ (LZ5) und Gleichgewichtspunkt (LZ6) kommen erst mit Aufgabe 3 und 5. Nicht am iPad geprüft; das Vorlesen fehlt noch.

## Etappe „Schnippen“ (Heft Wettbewerb 3, 29.11.2026)
- Entschieden von Josh (Empfehlungen): Säulen mit 30 Zeilen und kleineren quadratischen Kästchen (1 Kästchen = 1 cm), die Schnur aus 3a nur als Balken, keine eigene Schnur-Station.
- Ablauf: „Würfel geschafft ✓“ → **Chips schnippen** → **Wer war besser?** (Weiten als Balken mit cm, Vermutung) → **Weiten umstapeln** (Unicorns) → **Jetzt die Mathe-Asse** → **Fair vergleichen** (Mathe-Asse 22 cm gegen Unicorns 21 cm; die Summe täuscht hier nicht) → **Warum die Mathe-Asse?** → **Team ZORRO** (Ø 20, 5 Kinder, Summe 100 rückwärts) → **Was sagt Chris?** (Vermutung „Ø 20 heißt, alle haben 20“) → **Viele Möglichkeiten** (ZORRO-Säulen starten alle bei 20, Ziel „nicht mehr alle gleich“, die Summe bleibt 100) → **Was bleibt gleich?** (Gesamtmenge, Bezug zu Wasser und Würfeln, Heft 3c) → **Schnippen geschafft ✓** (Merkkasten: zeichnen, rechnen, deuten; Weg zum Freien Labor).
- Technik: `SCHNIPPEN_TEAMS` (us, ms, zs), `SCHNIPPEN_ZEILEN` 30, `teamDaten`, `summeAusDurchschnitt`, `ZORRO_SUMMEN` im LOGIC-Block. Teams tragen `max` und `einheit`; die Werkstatt zeichnet Achse und Höhe daraus (`body.lp-schnippen`, `--zeilen` 30, `--einh` 9 bis 14 px, im Hochformat kleiner). Neues Stationsfeld `ungleich`: Alle gleich hoch ist dort der Start, nicht das Ziel; das Umstapeln bleibt bedienbar, die Meldung ist neutral.
- Nach den Prüfern: Antwort-Positionen gemischt (Sieger Index 1, Grund Index 2, ZORRO-Summe Index 2, Olivia Index 1), richtige Begründung nicht mehr die längste und ohne Zahlen, Fair vergleichen auf „Summe per Tipp“, Auftrag verweist nicht mehr auf unsichtbare Säulen, „Viele Möglichkeiten“ mit positivem Auftrag und Beispiel 18, 19, 20, 21, 22, Merkkasten mit Zeichnen und „nicht der Höchstwert“.
- **Offen:** Die Schnur aus 3a fehlt (nur Balken). Der Zähler ab Tipp 3 beim Umstapeln bleibt eine dokumentierte Ausnahme. Die 10-px-Kästchen sind am iPad nicht geprüft (Zählen, Treffen). Modus Anfänger/Experte spielt in der Etappe keine Rolle. Das Vorlesen fehlt noch.

## Etappe „Seilspringen“ (Heft Wettbewerb 4, 29.11.2026)
- Ablauf: „Schnippen geschafft ✓“ führt jetzt mit „Weiter“ zu zwölf neuen Stationen: **Seilspringen** (Sprünge in einer Minute) → **Wer war besser?** (Karten mit Balken, Vermutung) → **Sprünge umstapeln** (Unicorns, 1 Kästchen = 1 Sprung) → **Jetzt die Mathe-Asse** → **Rechnen** (passende Rechnung für die Unicorns, Heft 4a rechnerisch) → **Fair vergleichen** (Mathe-Asse 16 gegen Unicorns 14) → **Was bedeutet 14?** (Bedeutung deuten, Heft 4b) → **Team ZORRO** (Ø 13, 5 Kinder, Summe 65 rückwärts) → **Viele Möglichkeiten** (ZORRO-Säulen alle 13, Ziel „nicht alle gleich“, Beispiel 10, 11, 12, 13, 19 aus dem Heft) → **Partnertausch** (vier Werte 9, 11, 15, 16 genannt, fünfter gesucht = 14; die 14 kommt unter den genannten nicht vor) → **Wie viele Möglichkeiten?** (nur eine, Gegenstück zu „viele“) → **Seilspringen geschafft ✓** (Merkkasten, Weg zum Freien Labor).
- Technik: `SEIL_TEAMS` (uj, mj, zj; Säulen wie beim Wasser bis 20 Kästchen, Achse „Anz.“), `PARTNER_WERTE`, `SEIL_SUMMEN`, `SEIL_PARTNER_OPTIONEN` im LOGIC-Block; `teamDaten` und `lpWeitenKarten` verallgemeinert (Einheit „Sprünge“). Das Station-Feld `ungleich` aus der Schnippen-Etappe wird wiederverwendet.
- Bewusst so: Der Durchschnitt 14 der Unicorns kommt bei ihnen nicht als Wert vor und ist nicht der häufigste Wert (bei den Mathe-Asse wäre 16 zugleich häufigster Wert, das hätte „Bedeutung“ vernebelt). Der Partnertausch ist eine Auswahlfrage mit festen Werten; echtes Vorgeben eigener Werte (Heft 4d) ist nicht gebaut.
- Das Ende des Lernpfads ist jetzt „Seilspringen geschafft ✓“ (nur eine Station mit `letzte`).
- Nach den Prüfern: Tipp 1 bei „Was bedeutet 14?“ verriet die richtige Option fast wörtlich (jetzt erst die Zahlen, der Satz zur gleichen Verteilung ist der letzte Tipp); „Rechnen“-Tipp 2 nannte schon „durch 4“; die ZORRO-Summen sind jetzt Fehlertypen (18 = 13 plus 5, 13 = Durchschnitt, 52 = 13 mal 4) statt 60 und 70, zwischen denen 65 erratbar war; die gesuchte 14 stand als erster genannter Partner-Wert da (jetzt 9, 11, 15, 16); Sprache „wenn alle gleich oft springen“; Merkkasten mit „nicht der beste Wert“.
- **Offen (Didaktik-Prüfer, nicht gebaut):** Partnertausch mit echten Säulen und verstellbarer fünfter Säule statt Auswahlfrage; die Mathe-Asse nur rechnen lassen, um die Wiederholung zu brechen; Wasser kommt in dieser Etappe nicht mehr vor (LZ7).

## Etappe „Tabelle“ (Heft Wettbewerb 5, 29.11.2026)
- Ablauf: „Seilspringen geschafft ✓“ führt mit „Weiter“ zu acht neuen Stationen: **Alle zusammen** (Einführung) → **Die Tabelle** (Häufigkeitstabelle 12 bis 18, „Wie viele Kinder sind es insgesamt?“, LZ3; Fehler: 7 = Spalten, 136 = Summe, 16 = ein Wert) → **Eine Vermutung** (14 und 16, wie ist es bei allen: genau 15, mehr, weniger) → **Rechenweg** (Wert mal Häufigkeit, geteilt durch 9; Fehler: Werte addieren und durch 7 teilen, Häufigkeiten addieren) → **Noch ein Rechenweg** (4·14 + 5·16, geteilt durch 9) → **Genau rechnen** (136 geteilt durch 9, nicht ganzzahlig: ungefähr 15,1; die Vermutung wird aufgegriffen) → **Gleichgewicht** (Säulendiagramm, ▲ bei 12 bis 18, richtig 15; der häufigste Wert 16 ist die Falle) → **Tabelle geschafft ✓** (Merkkasten, Weg zum Freien Labor).
- Technik im LOGIC-Block: `HAEUFIGKEIT`, `summeHaeufigkeit`, `haeufigkeitGesamt`, `werteAusHaeufigkeit`, `durchschnittAusHaeufigkeit`, `auf1Stelle`, `gleichgewichtsmoment`, `gleichgewichtNaechster` (der richtige Punkt wird aus den Daten berechnet, nicht fest eingetragen), `TABELLE_ANZAHL_OPTIONEN`. Die Wippe nutzt das Moment (Summe Häufigkeit mal Abstand) für die Richtung in der Rückmeldung.
- Nach den Prüfern: „Rechenweg“ hatte nur eine Option mit dem Malzeichen „·“ (und die war die längste): jetzt gibt es einen Ablenker mit den richtigen Produkten, aber „geteilt durch 7“, die richtige Rechnung steht an Index 2; „Noch ein Rechenweg“ mit „Ja“ zuerst (Index 0); Wippen-Tipp 2 löste schon auf (jetzt „Probiere ein ▲ aus“, die 15,1 erst im letzten Tipp); „Bei 15 ist die Wippe fast im Gleichgewicht“ statt „im Gleichgewicht“ (rechnerisch stimmt es erst beim Durchschnitt 15,1); die Einführungsseite zeigt die Tabelle, auf die sie verweist; „Genau rechnen“ hat `summe: "ja"`, passend zum Auftrag; der Rest wird als „15 Rest 1“ und „Rest verteilen“ eingeführt (ohne „ungefähr 15,9“); der Merkkasten erklärt den Gleichgewichtspunkt und nennt den Ausgleichswert.
- **Offen (bewusst nicht gebaut):** Die Kinder bauen die Tabelle nicht aus den neun Einzelwerten selbst auf (Diagnose: 0 von 7 schaffen sie); „Wert mal Häufigkeit“ ist als Auswahl fertig statt als Teilrechnung („Wie viele Sprünge machen die 3 Kinder mit 16?“). Die Kinder zeichnen das Säulendiagramm nicht selbst und es gibt keinen Umschalter „Tabelle ↔ einzelne Kinder“; die Wippe ist eine Auswahlfrage statt eines verschiebbaren ▲. Im Querformat 1024×768 ragt die Seite „Gleichgewicht“ nach falscher Antwort noch um bis zu 11 px über. Nicht am iPad geprüft.

## Etappe „Klasse“ (Heft Wettbewerb 6, 30.11.2026)
- Anlass: Josh schrieb in seiner Mail an Christoph Till „6 Aufgaben“; gebaut waren 5. Jetzt stimmt es. „Tabelle geschafft ✓“ führt weiter (kein „letzte“ mehr), das Ende des Lernpfads ist „Klasse geschafft ✓“ mit dem Weg zum Freien Labor.
- Daten: Schnipp-Spiel der ganzen 6a, 25 Kinder, Weiten 17 bis 28 cm, Summe 525, Durchschnitt **21**. Der Durchschnitt kommt als Wert nicht vor (0 Kinder bei 21), der häufigste Wert ist 20, die Mitte von Kleinstem und Größtem ist 22,5. So trennt der Datensatz die drei Fehlvorstellungen aus dem Heft.
- Ablauf (12 Stationen): **Die ganze Klasse** (Säulendiagramm, „Wo kein Kästchen steht, war kein Kind“) → **Wie viele Kinder?** (25; Fehler 28 = größter Wert, 12 = Säulen, 9 = nicht leere Säulen) → **Klasse schätzen** (Vermutung, ▲ bei „deine Schätzung“; 21 steht nicht zur Wahl) → **Alle Weiten zusammen** (Wert mal Häufigkeit, 525; Fehler 500 = alle 20, 270 = jede Weite einmal, 700 = alle 28; Summe nur per Tipp) → **Klasse rechnen** (525 geteilt durch 25; Fehler 22,5 = Mitte oder alle Weiten einmal, 25 = Kinderzahl, 20 = häufigster Wert; danach rotes ▲ bei 21 und Rückgriff auf die Schätzung) → **Wippe** (Seite hängt von der Schätzung des Kindes ab, Rückfall 20) → **Das rote ▲** (links 14 Kinder, rechts 11, trotzdem Gleichgewicht: Kinder mal Abstand) → **Die höchste Säule** (Marla: „immer der Wert mit den meisten Kindern“, stimmt nicht) → **Genau hinschauen** (kein Kind bei 21) → **Die Mitte** (Andi, stimmt nicht) → **Kleinster und größter Wert** (Chris, **stimmt**) → **Klasse geschafft ✓**.
- Technik im LOGIC-Block: `KLASSE`, `KLASSE_ANZAHL_OPTIONEN`, `KLASSE_SCHAETZ_OPTIONEN`, `KLASSE_SUMME_OPTIONEN`, `KLASSE_DURCHSCHNITT_OPTIONEN`, `haeufigkeitVon`, `momentSeiten`, `kinderSeiten`, `schwerereSeite`. Neu in der Oberfläche: `lpKlassenDiagramm(marker, markerText)` (▲ immer mit Wort), `klasseSchaetzWert`, `lpKlasseSchaetzText`, Tipps dürfen Funktionen sein (`lpTippsHtml`). Ändert das Kind die Schätzung, wird die alte Wippe-Antwort gelöscht.
- Nach den Prüfern: Spoiler-Prüfer: zwei „immer“-Aussagen waren beide falsch, deshalb eine wahre Aussage („Kleinster und größter Wert“) ergänzt; „dein Tipp“ umbenannt in „deine Schätzung“ (Verwechslung mit dem Tipp-Knopf); Wippe-Tipp 2 spricht von Schritten statt Kästchen. Didaktik-Prüfer: Bei den fünf Schätzwerten führt schon Kinderzählen zur richtigen Seite, der Hinweis „Zähle nicht nur die Kinder“ war dort falsch und ist weg; die Station „Das rote ▲“ trennt es sauber. Raten bei „Klasse rechnen“ erschwert durch die Summen-Station; 22,5 wird auch als „alle Weiten einmal addiert“ erklärt; „nicht immer“ statt „nicht“ im Merkkasten wie im Heft.
- **Offen (bewusst nicht gebaut):** Das ▲ ist nicht verschiebbar (Auswahl statt Ziehen); der Hebel „Kinder mal Abstand“ wird nur in der Wippe-Tipp-Reihe und der Station „Das rote ▲“ erklärt, für Klasse 4 ist die Wippe vermutlich schwer (im Anfängermodus optional machen?). Rückwärts (LZ5) und Deutung in eigenen Worten (LZ4) kommen hier nicht vor. Nicht am iPad geprüft; Vorlesen fehlt. Querformat und Hochformat im Browser-Fenster (1024×768, 768×1024, 375 Breite) ohne Überlauf gesehen.

## Darstellung von Rechnungen: Bruch statt Text (30.11.2026, Korrektur von Josh)
- Josh: „Darstellung ist fachdidaktisch inakzeptabel, hier ist ein Bruch notwendig, das gilt für sämtliche Rechnungen, die so dargestellt sind.“ Vorher stand dort z. B. „12·1 + 13·2 + …, geteilt durch 7“ als Text.
- Jetzt gibt es `bruch(zaehler, nenner)` im LOGIC-Block (Zähler oben, Strich, Nenner unten, `role="math"`, Vorlese-Satz im `aria-label`, Malpunkt wird zu „mal“, langer Zähler bricht um). Umgestellt sind alle Stellen mit Zahlen: Wasser „Welche Rechnung passt?“, Merkkästen von Wasser, Schnippen, Seilspringen, Tabelle (Rechenwege, Sarahs Rechnung, 136/9), Klasse (525/25, (17+28)/2), „Viele Möglichkeiten“, Spiel-Tipp und die Schluss-Meldung bei den Säulen. Rechnungen stehen jetzt als „Bruch = Ergebnis“.
- Ein Regel-Test sucht im Quelltext nach „geteilt durch ${…}“ und „a : b“ in Texten (Division mit Rest „135 : 9 = 15 Rest 1“ bleibt bewusst als Schulform). Wörtliche Sätze ohne Zahlen („alles zusammen, geteilt durch die Zahl der Kinder“) blieben stehen.
- **Offen:** In den Auswahlknöpfen steht der Kreis (○) bei breiten Brüchen über dem Bruch statt links davon. Nicht am iPad geprüft; ob der Vorlese-Satz im `aria-label` bei VoiceOver gut klingt, ist nicht geprüft.

## Lehrkraft-Option: Sprung zu jeder Etappe (29.11.2026, auf Joshs Wunsch)
- Knopf 🔑 in der Kopfleiste (Lernpfad und Labor) und „Für Lehrkräfte“ im Willkommensfenster öffnen einen Dialog. Nach dem Passwort stehen Sprungknöpfe für alle Etappen (Schulfest bis Seilspringen) und das Freie Labor bereit. Der Sprung setzt nur die Station; Antworten werden nicht zurückgesetzt. Wer das Passwort kennt, darf auch ins Labor (`laborFrei`).
- **Ehrlich zur Sicherheit:** Das Passwort „Arithmetik“ steht im Quelltext (`LEHRKRAFT_PASSWORT` im LOGIC-Block). Es hält Kinder nur vom Zufall ab, nicht von jemandem, der in den Quelltext schaut. Es schützt keine Daten, denn es werden keine gespeichert (Eingabe wird nach dem Prüfen geleert, nichts in `localStorage` oder `sessionStorage`).
- Das Freie Labor ist aus dem Willkommensfenster nicht mehr ohne Passwort erreichbar (vorher gab es dort einen offenen Lehrkraft-Knopf).
- Nach einem Sprung ist „Weiter“ gesperrt, bis die Frage der Station beantwortet ist; wer weiter springen will, nutzt den Dialog erneut.

## Reihenfolge und Arbeitsweise
- Jeder Schritt: Test zuerst (rot), dann bauen (grün), `npm test` mit Anzahl nennen, ein Thema pro Commit auf Deutsch.
- Plan Mode bei allem über etwa 30 Zeilen Änderung (Schritte 2 bis 8). `entwickler` und `gui-designer` **nie gleichzeitig** an `index.html`.
- Nach Schritt 1, 4 und 7 jeweils Browser-Test durch mich und `browser-tester`, dann `spoiler-pruefer` und `didaktik-pruefer` (Spoiler: „Summe per Tipp" in Etappe 2, Ausgleichswerte erst nach eigener Lösung in Etappe 3).
- Entwurf zuerst: Die Sprechblasen-Szene und die Etappenleiste bekommen einen kurzen Entwurf in `vorlage/` zur Freigabe, wie bei den Säulen. Zwei Runden höchstens.
- Zahlen im Ablauf (16, 15, 64, 75, 20) kommen aus den Daten, nicht hartkodiert in Texten, damit nichts auseinanderläuft.

## Entschieden am 15.11.2026 (Josh)
- **Kernfassung** (ca. 12 Stunden).
- **ZORRO wandert nach Wettbewerb 2**, die Vorhersage läuft mit den echten Teams (Vorschlag 1 angenommen).
- **Etappenleiste** ersetzt „1. Beobachten, 2. Vorhersagen, 3. Selbst machen" (Vorschlag 3 angenommen).
- **Umschütten nur über Säulen und Becher-Ansicht**, die Pipette bleibt im Freien Labor (Vorschlag 2 angenommen).

Die ursprüngliche Fragestellung steht zur Nachvollziehbarkeit darunter.

## Ursprüngliche Entscheidungsfragen
1. **ZORRO verschieben?** Im Heft gehört ZORRO zu Wettbewerb 2c. Im neuen Ablauf finden die Kinder die Werte 16 und 15 selbst, also kann die Vorhersage mit den echten Teams laufen. **Vorschlag: ja**, ZORRO wandert in Wettbewerb 2 (Rückwärtsaufgabe). Das ändert die Entscheidung vom 08.11.2026 („ZORRO für Vorhersage"). Der Grund damals (Teil 1 nannte die Werte schon) fällt weg.
2. **Umschütten:** Wasser umschütten mit Pipette (Becher antippen, ml aufnehmen, in anderen Becher geben) oder nur Säulen mit Becher-Ansicht? **Vorschlag:** Kernfassung nur Säulen und Becher-Ansicht, Pipette bleibt im Freien Labor.
3. **Etappenleiste:** Die Leiste „1. Beobachten, 2. Vorhersagen, 3. Selbst machen" ersetzen. Die didaktische Reihenfolge (Beobachten, Vorhersage, selbst machen) bleibt **intern** erhalten. **Vorschlag:** ersetzen durch Symbole der Etappen.
4. **Kernfassung oder volle Fassung?** (siehe Zeitplan oben).

## Später anpassen, wenn freigegeben
- `docs/plan-aufgaben.md` (Aufgabe 1, ZORRO-Entscheidung), `docs/workshop-plan.md` (Zeitplan Dezember), `docs/didaktik.md` (Stationsleiste).
- Diese Datei ist der Plan. `CLAUDE.md` bleibt unverändert.

## Nicht geprüft
- Wie die quadratischen Kästchen auf dem iPad aussehen und wie gut sie sich treffen lassen.
- Ob die Sprechblasen-Szene für die 4. Klasse zu viel Text hat (Vorlesen-Knopf fehlt noch).
