# Workshop-Plan Februar 2027

**Stand:** 15.11.2026, mit Josh abgestimmt. Ergänzt `docs/plan-aufgaben.md` (dort stehen die Inhalte der Aufgaben). Zeit- und Aufwandsangaben sind Schätzungen.

## Rahmen
- Workshop mit 6. Klassen, 90 Minuten, **rein digital** mit der Mathewelt. Die Klassen kommen an die PH.
- Geräte: iPads der PH. Josh hat ab 30.11.2026 ein eigenes iPad zum Testen.
- Arbeitszeit: 12–16 Stunden pro Monat, bis zum Workshop etwa 35–45 Stunden.
- Der Nachtest (Papier) liegt **nach** den 90 Minuten. Ein Vortest ist noch nicht geplant, aber sinnvoll (siehe unten).
- Damit ist die offene Frage aus `docs/plan-aufgaben.md` beantwortet: ein Workshop-Termin, keine Reihe.

## Stand am 15.11.2026
- Fertig: Heft-Aufgabe 1 als Lernpfad (10 Stationen: Waage, Becher, Schätzen, Säulen-Werkstatt) und das Freie Labor. 103 Tests grün. `index.html` hat 2285 Zeilen.
- Fehlt: Aufgaben 2–7, Vorlesen-Knopf, Sieger-Vergleich mit Satzbaustein, Datensicherung, Test am echten iPad, Workshop-Ablauf.
- Schrift im Lernpfad teils 12–14 px (Checkliste verlangt 16 px).

## Umfang
Wunsch ist das ganze Heft. Das ganze Heft in voller Tiefe passt weder in die Arbeitszeit noch in 90 Minuten. Deshalb:

- **Kurzfassungen:** pro Aufgabe drei bis vier Stationen (Vorhersage → Selbst machen → Rechnung oder Deutung).
- **Sicher:** Aufgaben 1–4.
- **Wenn es gut läuft:** Aufgaben 5 und 6 (Häufigkeit, Wippe). Entscheidung am 15.01.2027.
- **Nach dem Workshop:** Aufgabe 7, Einstiegs-Check, Langfassungen.
- Schnelle Kinder arbeiten im Freien Labor weiter.

## Zeitplan
| Zeitraum | Stunden | Inhalt |
|---|---|---|
| Rest November | ca. 6 | Aufgabe 1 abschließen (Sieger-Vergleich, Satzbaustein). Protokoll planen. Datenschutz anstoßen: Datenschutzbeauftragte der PH, Lehrkraft wegen Einwilligung und Vortest ansprechen. |
| Dezember | 12–16 | Ab 30.11. alles am iPad durchspielen, Funde beheben (Schrift, Touch). Vorlesen-Knopf. Protokoll-Baustein mit Export und Löschknopf, früh am iPad testen. Aufgabe 2 als Kurzfassung. |
| Januar | 12–16 | Aufgaben 3 und 4 als Kurzfassung. Vor- und Nachtest aus dem Diagnosebogen kürzen. Einwilligungen einsammeln, Vortest über die Lehrkraft. 15.01.: Entscheidung Wippe. Einmal auf dem ältesten PH-iPad durchspielen. Ende Januar Probelauf mit Stoppuhr. |
| Februar bis Workshop | ca. 6 | Nur Fehler beheben. Ablaufplan für 90 Minuten, Geräte-Checkliste, Export üben. |

Ab dem Probelauf Ende Januar kommen keine neuen Funktionen mehr dazu.

## Datensicherung in der Mathewelt
**Wichtig:** Bisher gilt in `CLAUDE.md` „keine personenbezogenen Daten von Kindern". Das Protokoll ändert diese Regel. Die Änderung der `CLAUDE.md` braucht Joshs ausdrückliche Freigabe und ist noch offen. Im Lernprotokoll vom 11.10.2026 wurde ein Forschungsmodus bewusst abgelehnt; die neue Entscheidung dort festhalten.

- **Studien-Modus:** Das Protokoll läuft nur, wenn der Studien-Modus eingeschaltet ist. Die öffentliche Version bleibt datenfrei.
- **Was gespeichert wird:** pro Station erste und letzte Antwort, Zahl der Versuche und Tipps, Zeit, Zahl der Umstapel-Züge. Kein Name, kein Freitext, keine Browser-Kennung.
- **Code:** Nummer von der Liste der Lehrkraft. Die Liste bleibt in der Schule. Derselbe Code steht auf Vor- und Nachtest. Keine Codes aus Initialen oder Geburtstagen.
- **Speicherort:** nur auf dem iPad (`localStorage`). Kein Server, keine Cloud.
- **Export:** Nach jeder Klasse pro iPad eine CSV exportieren, auf ein verschlüsseltes PH-Laufwerk legen, dann die Daten auf dem Gerät löschen (Löschknopf im Lehrkraft-Bereich).
- **Technik:** Protokoll-Logik mit Tests im LOGIC-Block. `index.html` wird die 3000-Zeilen-Grenze voraussichtlich vor Aufgabe 4 erreichen; dann die Aufteilung neu entscheiden.
- **Rechtliches (mit der PH klären, keine Rechtsberatung):** Einwilligung der Eltern und Zustimmung der Kinder, Infoblatt, Genehmigung der Schulleitung (je nach Bundesland auch der Schulbehörde), Löschfrist, Widerruf über den Code. Der Vorlauf dauert Wochen und muss im Dezember starten.

## iPads vorbereiten
- Start ohne Internet: PH-Laptop als kleiner Webserver oder PH-Webspace. Lokale HTML-Dateien öffnet Safari nach bisherigem Wissen nicht mit JavaScript (am iPad prüfen).
- Kein Privatmodus (Speicher geht verloren), kein Homescreen-Symbol (eigener Speicher, Download unzuverlässig).
- Safari-Download-Ort auf „Auf meinem iPad" statt iCloud Drive.
- Geführter Zugriff an, automatische Sperre aus (Safari lädt Hintergrund-Tabs neu).
- Am selben Tag exportieren: Safari löscht `localStorage` nach 7 Tagen ohne Besuch der Seite.

## Wirksamkeitstest
- Nachtest auf Papier nach den 90 Minuten.
- Ein Nachtest allein zeigt keinen Zuwachs. Empfohlen: **Vortest auf Papier in der Schule**, einige Tage vorher über die Lehrkraft, etwa 10 Minuten. Ersatz: kurzer Vortest zu Beginn an der PH (kostet etwa 10 der 90 Minuten) oder ein digitaler Einstiegs-Check im Tool (etwa 4–6 Stunden Bauzeit).
- Grundlage: gekürzter Diagnosebogen, zwei gleich schwere Fassungen.
- Grenze der Aussage: ohne Vergleichsgruppe zeigt das Ergebnis einen Lernzuwachs, aber keinen Beweis, dass er vom Tool kommt.

## Modelle und Agenten
| Rolle | Modell | Hinweis |
|---|---|---|
| Hauptsitzung (Master, Browser-Durchspielen) | Opus | Fable nur für die Planung eines neuen Bausteins |
| `entwickler` | sonnet | bleibt |
| `gui-designer` | sonnet | bleibt |
| `didaktik-pruefer` | opus (bisher sonnet) | prüft zusätzlich, ob das Protokoll erfasst, was der Test misst |
| `qa-pruefer` | haiku | prüft zusätzlich: kein Name und kein Freitext im Protokoll, Export und Löschen funktionieren |
| `tester` | sonnet | bleibt (Modell am 15.11.2026 eingetragen) |
| `designer` | – | am 15.11.2026 in `gui-designer` zusammengelegt und entfernt |
| `browser-tester` | sonnet | neu 15.11.2026: spielt die Oberfläche im Browser durch, nur lesen |
| `kontrast-pruefer` | haiku | neu 15.11.2026: rechnet Kontraste nach `docs/gestaltung.md` |
| `spoiler-pruefer` | opus | neu 15.11.2026: prüft die Spoiler- und Tipp-Regel |

- Neuer Befehl `/durchspielen`: jede Station mit falscher Antwort, richtiger Antwort und Randfällen in 1024×768 und 768×1024 spielen.
- `/team` nur für neue Bausteine, kleine Korrekturen direkt in der Hauptsitzung.
- Widerspruch bereinigen: `qa-pruefer` erlaubt `localStorage` „mit anonymem Code", `CLAUDE.md` erlaubt bisher nur die Moduswahl in `sessionStorage`.

## Offene Punkte
- Freigabe für die Regeländerung in `CLAUDE.md` (Studien-Modus mit Protokoll).
- Vortest: Weg A (Schule), B (an der PH) oder C (digital)?
- Wie viele Klassen kommen, und an welchem Tag im Februar?
- Aufteilung der `index.html`, wenn die 3000 Zeilen erreicht sind.
