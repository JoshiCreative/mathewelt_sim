# Konzept: Studien-Modus mit Protokoll

**Status:** Entwurf vom 15.11.2026 zur Abstimmung mit Josh. Es ist noch nichts gebaut. Die Regeländerung in `CLAUDE.md` ist am 15.11.2026 mit Joshs Freigabe eingetragen (Punkte 1 und 3 unten erledigt). Gebaut wird erst nach der Antwort der PH. Grundlage: `docs/workshop-plan.md` (Abschnitt „Datensicherung"). Rechtliches klärt die PH-Datenschutzbeauftragte (Entwurf der Anfrage: `docs/datenschutz/`). Das hier ist keine Rechtsberatung.

## Ziel
Nach dem Workshop soll sich zeigen, was die Kinder im Tool getan haben (Antworten, Hilfen, Versuche), damit der Nachtest auf Papier besser gedeutet werden kann. Die öffentliche Version bleibt datenfrei.

## Regeln
- Das Protokoll läuft **nur im Studien-Modus** (Schalter im Lehrkraft-Bereich, standardmäßig aus). Ohne Schalter wird nichts gespeichert (wie bisher: nur die Moduswahl in `sessionStorage`).
- Kein Name, kein Freitext, keine Browser-Kennung, keine externen Anfragen.
- Der Code ist eine Nummer von der Liste der Lehrkraft. Die Liste bleibt in der Schule. Keine Initialen, keine Geburtstage.
- Speicherort nur auf dem Gerät. Export als CSV, danach Löschen auf dem Gerät.

## Was pro Station gespeichert wird
| Feld | Beispiel | Hinweis |
|---|---|---|
| `code` | `07` | aus dem Studien-Modus |
| `station` | `sieger` | Schlüssel der Station, nicht der Titel |
| `erste_antwort` | `1` | Index der zuerst gewählten Option; bei Säulen: leer |
| `letzte_antwort` | `0` | |
| `versuche` | `2` | Zahl der Antworten bis richtig |
| `tipps` | `1` | genutzte Tipps |
| `sekunden` | `34` | Zeit auf der Station, gerundet |
| `zuege` | `11` | nur Säulen-Werkstatt: Zahl der Umstapel-Züge |
| `zeitstempel` | Tag + Uhrzeit | nur für die Reihenfolge, auf Minuten gerundet |

Mit dem Fehlertyp der ersten Antwort (z. B. „Summe", „Höchstwert") lässt sich später auswerten, welche Fehlvorstellung auftrat. Dafür bekommt jede falsche Option einen Schlüssel (`fehler: "summe"`).

## Bausteine und Tests (testgetrieben, im LOGIC-Block)
Tests zuerst, rot sehen, dann bauen.
1. `protokollEintrag(station, verlauf)` baut aus Rohdaten (Antworten, Zeiten, Tipps) einen Eintrag. Tests: nur eine Antwort, mehrere Versuche, 0 Tipps, keine Antwort (leer, nicht 0), Umstapel-Züge.
2. `csvZeilen(eintraege)` erzeugt die CSV (Kopfzeile, Komma/Semikolon-Wahl für deutsches Excel, Anführungszeichen). Tests: leere Liste, Sonderzeichen, Reihenfolge der Spalten stabil.
3. `codeGueltig(text)`: nur Ziffern, 1 bis 3 Stellen, kein Name. Tests: Initialen, Geburtsdatum, leer, Leerzeichen.
4. `loescheAlle()` im Oberflächenteil (nicht im LOGIC-Block, weil `localStorage`).
5. Test, der prüft, dass **im Normalmodus keine** `localStorage`-Schreibzugriffe passieren (Regel-Test in `tests/html-regeln.test.mjs`, nach dem Muster der vorhandenen Regeltests).

## Oberfläche (Lehrkraft-Bereich)
- Schalter „Studien-Modus" mit Hinweis in einfachen Worten, Feld „Code", Knöpfe „CSV exportieren" und „Alles auf diesem iPad löschen" (mit zweitem Tippen zur Bestätigung, kein `alert()`).
- Wenn der Studien-Modus an ist, steht für Kinder sichtbar ein kleiner Hinweis („Studien-Modus an"). So wird er nicht versehentlich benutzt.
- Rückmeldung nach Export und Löschen nennt nur, was wirklich passiert ist (auch ohne Zwischenablage und bei gesperrtem Download).

## Offene Punkte (vor dem Bauen klären)
1. **Regeländerung `CLAUDE.md`:** bisher „keine personenbezogenen Daten von Kindern", nur Moduswahl in `sessionStorage`. Vorschlag für den neuen Wortlaut: „Im Studien-Modus (Schalter, standardmäßig aus) wird ein Protokoll mit anonymem Code auf dem Gerät gespeichert. Kein Name, kein Freitext. Export und Löschen im Lehrkraft-Bereich." Nur mit Freigabe.
2. **Eintrag im Lernprotokoll:** Am 11.10.2026 wurde ein Forschungsmodus bewusst abgelehnt. Die neue Entscheidung dort festhalten, mit Begründung (Wirksamkeitstest, Workshop).
3. **Widerspruch:** `qa-pruefer` erlaubt `localStorage` „mit anonymem Code", `CLAUDE.md` bisher nicht. Nach der Freigabe in beiden Dateien denselben Satz verwenden.
4. **Rückmeldung der PH:** Speicherdauer, Löschfrist, ob der Code als personenbezogen gilt, Einwilligungen. Davon hängt ab, wie viel gespeichert werden darf. Vorläufig gilt die Tabelle oben als Höchstmaß.
5. **Safari:** `localStorage` wird nach 7 Tagen ohne Besuch gelöscht, im Privatmodus fehlt er. Beides **am iPad prüfen** (ab 30.11.), nicht annehmen.
6. **Zeitmessung:** ob Sekunden pro Station wirklich nötig sind oder ob Versuche und Tipps reichen. Weniger Daten sind datenschutzfreundlicher.

## Aufwand (Schätzung)
Logik mit Tests 3 bis 4 Stunden, Oberfläche und Export 3 bis 4 Stunden, Test am iPad 1 bis 2 Stunden. Passt in den Dezember (siehe `docs/workshop-plan.md`).
