import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// Prüft die Projektregeln aus CLAUDE.md für alle Tool-Dateien.
const wurzel = fileURLToPath(new URL("..", import.meta.url));

function toolDateien() {
  const dateien = [];
  if (existsSync(join(wurzel, "index.html"))) dateien.push("index.html");
  dateien.push("vorlage/tool-vorlage.html");
  const toolsOrdner = join(wurzel, "tools");
  if (existsSync(toolsOrdner)) {
    for (const eintrag of readdirSync(toolsOrdner, { withFileTypes: true })) {
      if (eintrag.isDirectory() && existsSync(join(toolsOrdner, eintrag.name, "index.html"))) {
        dateien.push(`tools/${eintrag.name}/index.html`);
      }
    }
  }
  return dateien;
}

// Sucht Farbangaben (Hex, rgb/rgba/hsl/hsla, white/black) als Werte.
// IDs (#lp-weiter {), url(#...), href="#..." und JS-Strings mit '#...' zählen nicht.
function farbStellen(zeile) {
  const fund = [];
  for (const m of zeile.matchAll(/#[0-9a-fA-F]+(?![\w-])/g)) {
    const laenge = m[0].length - 1;
    if (![3, 4, 6, 8].includes(laenge)) continue;
    const davor = zeile.slice(0, m.index);
    const danach = zeile.slice(m.index + m[0].length);
    if (/(url\(\s*["']?|href=["']?|['"`])$/.test(davor)) continue; // Verweis oder JS-String
    if (/^\s*[{,.>:\[+~]/.test(danach) && !/[:=]\s*$/.test(davor)) continue; // Selektor
    if (!/(^|[\s:=,(])$/.test(davor)) continue;
    fund.push(m[0]);
  }
  for (const m of zeile.matchAll(/\b(?:rgba?|hsla?)\(/gi)) fund.push(m[0]);
  for (const m of zeile.matchAll(/[:=]\s*["']?[^;{}"'<>]*?\b(white|black)\b/gi)) fund.push(m[1]);
  return fund;
}

for (const datei of toolDateien()) {
  const html = readFileSync(join(wurzel, datei), "utf8");
  describe(`Projektregeln: ${datei}`, () => {
    it('hat <html lang="de">', () => {
      assert.match(html, /<html[^>]*\blang="de"/i);
    });
    it("hat ein Viewport-Meta für Tablets", () => {
      assert.match(html, /<meta[^>]*name="viewport"/i);
    });
    it("lädt keine externen Skripte, Stylesheets oder Schriften", () => {
      assert.doesNotMatch(html, /<script[^>]+\bsrc=/i);
      assert.doesNotMatch(html, /<link[^>]+href=["']https?:/i);
      assert.doesNotMatch(html, /@import\s+url\(\s*["']?https?:/i);
    });
    if (datei === "index.html") {
      // Säulen aus Kästchen: Die Kästchen müssen quadratisch sein (gleiche Kantenlänge für
      // Breite und Höhe), damit Bildschirm und Heft zusammenpassen.
      it("Säulen-Kästchen (.saeule .k) sind quadratisch", () => {
        const regel = html.match(/\.saeule \.k\s*\{([^}]*)\}/);
        assert.ok(regel, "Regel `.saeule .k` fehlt");
        const wert = (name) => {
          const m = regel[1].match(new RegExp(`(?:^|[;\\s])${name}\\s*:\\s*([^;]+)`));
          return m ? m[1].trim() : null;
        };
        assert.equal(wert("width"), "var(--einh)", "Breite muss var(--einh) sein (keine Prozent, kein max-width)");
        assert.equal(wert("height"), "var(--einh)", "Höhe muss var(--einh) sein");
        assert.equal(wert("max-width"), null, "max-width würde das Kästchen wieder verzerren");
        assert.equal(wert("aspect-ratio"), null, "nicht nötig, Breite und Höhe sind gleich");
      });
      // Der Lernpfad soll sich wie eine Geschichte anfühlen, nicht wie Aufgabe 1, 2, 3 (Ablaufplan Umbau).
      it("Lernpfad-Texte enthalten kein „Teil 1/2/3“, „Aufgabe 1/2/3“ und keine Nummerierung der Lernphasen", () => {
        const start = html.indexOf("const LP_STATIONEN");
        const ende = html.indexOf("function lpNochmalText");
        assert.ok(start > 0 && ende > start, "LP_STATIONEN nicht gefunden");
        // Kommentare ausblenden, nur sichtbare Texte prüfen
        const text = html.slice(start, ende).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
        assert.doesNotMatch(text, /Teil\s*[123]\b/);
        assert.doesNotMatch(text, /Aufgabe\s*\d/);
        assert.doesNotMatch(text, /Beobachten|Vorhersagen|Selbst machen/);
        assert.doesNotMatch(html, /const TEILE\b/, "die alte Leiste TEILE ist ersetzt");
      });
      // Einführung wie im Heft: Der Titel nimmt die Lösung ("Wasser aufteilen", "gerecht verteilen") nicht vorweg.
      it("Seitentitel und Willkommensfenster erzählen vom Schulfest, ohne Wasser balancieren/aufteilen", () => {
        const titel = html.match(/<title>([^<]*)<\/title>/);
        assert.ok(titel, "<title> fehlt");
        assert.match(titel[1], /Schulfest/);
        assert.doesNotMatch(titel[1], /Wasser/);
        const willkommen = html.match(/id="willkommen-titel">([^<]*)</);
        assert.ok(willkommen, "Willkommens-Titel fehlt");
        assert.match(willkommen[1], /Schulfest/);
      });
      it("Der Titel in der Kopfzeile wechselt mit dem Modus: Lernpfad erzählt, Labor nennt die Aufgabe", () => {
        const lern = html.match(/const TITEL_LERNPFAD = "([^"]+)"/);
        const labor = html.match(/const TITEL_LABOR = "([^"]+)"/);
        assert.ok(lern && labor, "TITEL_LERNPFAD und TITEL_LABOR fehlen");
        assert.match(lern[1], /Schulfest/);
        assert.doesNotMatch(lern[1], /aufteilen|verteilen/);
        assert.match(labor[1], /Wasser aufteilen/);
        assert.match(html, /id="seitentitel"/);
      });
      it("Die Leitfrage im Lernpfad fragt nach dem fairen Vergleich, nicht nach dem Wasser aufteilen", () => {
        const frage = html.match(/class="lp-leitfrage">([\s\S]*?)<\/p>/);
        assert.ok(frage, "Leitfrage fehlt");
        assert.match(frage[1], /fair/i);
        assert.doesNotMatch(frage[1], /aufteilen|verteilen/);
      });
      it("Der Lernpfad beginnt mit der Einführung (Hallo!, Die Teams) vor \"Das Schulfest\"", () => {
        const start = html.indexOf("const LP_STATIONEN");
        const stationen = [...html.slice(start).matchAll(/titel: "([^"]+)"/g)].map((m) => m[1]);
        assert.deepEqual(stationen.slice(0, 3), ["Hallo!", "Die Teams", "Das Schulfest"]);
      });
      // Freies Labor, Teilschritt B: ein Tisch ohne Teams (docs/ablaufplan-umbau-aufgabe1.md)
      it("Freies Labor: kein Team-Vergleich mehr (Überschrift und Vergleichstext)", () => {
        assert.doesNotMatch(html, /Simulation &(amp;)? Auswertung/);
        assert.doesNotMatch(html, /Was fällt dir beim Vergleich auf/);
        assert.doesNotMatch(html, /Ausgleichswerte der beiden Gruppen/);
      });
      it("Freies Labor: nur ein Tisch, die Mathe-Asse-Karte ist außerhalb des Lernpfads ausgeblendet", () => {
        assert.match(html, /body:not\(\.lernpfad\)\s+\.team-card\.team-m\s*\{\s*display:\s*none/);
        assert.match(html, /const TISCH_NAME = "Tisch";/);
      });
      it("Freies Labor: Presets laden Unicorns- bzw. Mathe-Asse-Werte auf den Tisch", () => {
        assert.match(html, /onclick="loadPreset\(1\)">Unicorns-Werte</);
        assert.match(html, /onclick="loadPreset\(2\)">Mathe-Asse-Werte</);
        assert.doesNotMatch(html, /Medaillen-Struktur/);
      });
      it("Freies Labor: Einleitung und Pipette nennen keine Teams", () => {
        const intro = html.match(/<p class="intro">([\s\S]*?)<\/p>/);
        assert.ok(intro, "Einleitung fehlt");
        assert.doesNotMatch(intro[1], /Team/);
        assert.doesNotMatch(html, /Team: Keins|Team: \$\{teamSymbol\}/);
        assert.doesNotMatch(html, /\$\{ort\}[A-Za-zÄÖÜäöüß]/, "Nach „Am Tisch“ fehlt ein Leerzeichen");
      });
      // Spoiler-Regel: In der Übung bekäme ein neues Kind genau den Ausgleichswert (kindDazuAnfaenger),
      // "− Kind" verteilt den Unterschied sichtbar. Deshalb vor "Schätzung festlegen" keine Kinder dazu oder weg.
      it("Übung: „+ Kind“ und „− Kind“ sind bis zur festgelegten Schätzung gesperrt", () => {
        assert.match(html, /function changeCount\(key, delta\) \{\s*if \([^)]*uebungOffen\(\)/,
          "changeCount muss bei uebungOffen() sofort abbrechen");
        assert.match(html, /btn-add-\$\{key\}`\)\.disabled = [^;]*uebungOffen\(\)/,
          "renderTeam muss „+ Kind“ bei uebungOffen() sperren");
      });
      it("Übung: „Nochmal üben“ startet mit den Übungs-Startmengen, nicht mit den zuletzt geänderten Bechern", () => {
        const f = html.match(/function uebungNochmal\(\) \{([\s\S]*?)\n    \}/);
        assert.ok(f, "uebungNochmal fehlt");
        assert.match(f[1], /stufeStarten\(\)/);
        assert.doesNotMatch(f[1], /resetToOriginal\(\)/);
      });
      it("Übung: „Simulation zurücksetzen“ geht in der Übung ebenfalls zu den Übungs-Startmengen", () => {
        const f = html.match(/function resetToOriginal\(\) \{([\s\S]*?)\n    \}/);
        assert.ok(f, "resetToOriginal fehlt");
        assert.match(f[1], /if \(uebung\.aktiv\) \{\s*stufeStarten\(\);\s*return;\s*\}/);
      });
      it("Übung: Startmengen kommen aus uebungSatz, auch im Expertenmodus (keine leeren Becher)", () => {
        const f = html.match(/function stufeStarten\(\) \{([\s\S]*?)\n    \}/);
        assert.ok(f, "stufeStarten fehlt");
        assert.match(f[1], /if \(uebung\.aktiv\) \{[\s\S]*?uebungSatz\(uebungSatzNr\)/);
        assert.ok(f[1].indexOf("uebung.aktiv") < f[1].indexOf('stufe === "experte"'),
          "Die Übung muss vor dem Expertenmodus geprüft werden");
      });
      it("Übung: „Nochmal üben“ nimmt den nächsten Satz", () => {
        const f = html.match(/function uebungNochmal\(\) \{([\s\S]*?)\n    \}/);
        assert.match(f[1], /uebungSatzNr\+\+/);
      });
      it("Übung: Meldungen zu Kind dazu/weg nennen vor der Prüfung keinen Wert", () => {
        const f = html.match(/function changeCount\(key, delta\) \{([\s\S]*?)\r?\n    \}\r?\n/);
        assert.ok(f, "changeCount fehlt");
        const n = (f[1].match(/uebung\.aktiv && !valuesRevealed/g) || []).length;
        assert.ok(n >= 2, "dazu und weg brauchen je eine neutrale Übungs-Meldung");
      });
      it("Übung: Meldungen gehen in die sichtbare Meldung unter den Knöpfen (Stufen-Box ist dort ausgeblendet)", () => {
        assert.match(html, /function stufeMeldung\(text\) \{ document\.getElementById\(uebung\.aktiv \? "meldung-aktion" : "stufe-meldung"\)/);
      });
      it("Übung: Pipette ist bis zur festgelegten Schätzung gesperrt", () => {
        assert.match(html, /const canTake = !uebungOffen\(\) &&/);
      });
      it("Übung: „Schätzung festlegen“ zeichnet die Becher neu (Pfeile werden frei)", () => {
        const f = html.match(/function uebungFestlegen\(\) \{([\s\S]*?)\r?\n    \}/);
        assert.ok(f, "uebungFestlegen fehlt");
        assert.match(f[1], /renderTeam\('u'\)/);
      });
      it("Übung: Tipps in drei Stufen (Bereich, Anzahl, Summe)", () => {
        const f = html.match(/const UEBUNG_TIPPS = \[([\s\S]*?)\];/);
        assert.ok(f);
        assert.equal((f[1].match(/"[^"]+"/g) || []).length, 3);
      });
      it("Etappe Würfel: mindestens 8 Stationen, nur die letzte ist „letzte“, „Geschafft ✓“ führt weiter", () => {
        assert.ok((html.match(/etappe: "wuerfel"/g) || []).length >= 8);
        const geschafft = html.match(/titel: "Geschafft ✓",([\s\S]*?)sperre: \(\) => null/);
        assert.ok(geschafft, "Station „Geschafft ✓“ fehlt");
        assert.doesNotMatch(geschafft[1], /letzte: true/, "„Geschafft ✓“ ist nicht mehr die letzte Station");
        const wende = html.match(/titel: "Würfel geschafft ✓",([\s\S]*?)sperre: \(\) => null/);
        assert.ok(wende && !/letzte: true/.test(wende[1]), "„Würfel geschafft ✓“ führt weiter zum Schnippen");
        const sende = html.match(/titel: "Schnippen geschafft ✓",([\s\S]*?)sperre: \(\) => null/);
        assert.ok(sende && !/letzte: true/.test(sende[1]), "„Schnippen geschafft ✓“ führt weiter zum Seilspringen");
        const seilEnde = html.match(/titel: "Seilspringen geschafft ✓",([\s\S]*?)sperre: \(\) => null/);
        assert.ok(seilEnde && !/letzte: true/.test(seilEnde[1]), "„Seilspringen geschafft ✓“ führt weiter zur Tabelle");
        const tabEnde = html.match(/titel: "Tabelle geschafft ✓",([\s\S]*?)sperre: \(\) => null/);
        assert.ok(tabEnde && !/letzte: true/.test(tabEnde[1]), "„Tabelle geschafft ✓“ führt weiter zur Klasse");
        const ende = html.match(/titel: "Klasse geschafft ✓",([\s\S]*?)sperre: \(\) => null/);
        assert.ok(ende && /letzte: true/.test(ende[1]), "Die letzte Station ist „Klasse geschafft ✓“");
        assert.equal((html.match(/letzte: true/g) || []).length, 1, "Genau eine Station ist „letzte“");
      });
      it("Würfel-Werkstatt: eigene Teams uw/mw, 10 Zeilen, Becher-Ansicht ausgeblendet, Höhe mit --zeilen", () => {
        assert.match(html, /team: "uw"/);
        assert.match(html, /team: "mw"/);
        assert.match(html, /body\.lp-wuerfel \{ --zeilen: 10;/);
        assert.match(html, /el\("saeulen-ansichtgruppe"\)\.hidden = !!team\.max/);
        assert.match(html, /body\.lp-schnippen \{ --zeilen: 30;/);
        assert.match(html, /stapleUm\(saeulen, von, i, lpSaeulenMax\(\)\)/);
      });
      it("ZORRO-Station: Summe 20 und Olivias Wert stehen nur in den Tipps und der Rückmeldung, nicht im Auftrag", () => {
        const f = html.match(/titel: "Team ZORRO",([\s\S]*?)sperre:/);
        assert.ok(f, "Station „Team ZORRO“ fehlt");
        const auftrag = f[1].match(/auftrag: \(\) => `([^`]*)`/);
        assert.ok(auftrag);
        assert.doesNotMatch(auftrag[1], /20|17|Olivia hat/);
      });
      it("Würfel-Stationen: kein Titel verrät die Antwort, Tipps verweisen nicht auf die ausgeblendete Becher-Ansicht", () => {
        assert.doesNotMatch(html, /titel: "Gleich gut\?"/);
        const w = html.match(/titel: "Würfel umstapeln",([\s\S]*?)sperre:/);
        assert.ok(w, "Station „Würfel umstapeln“ fehlt");
        assert.doesNotMatch(w[1], /In der Ansicht/);
      });
      it("Etappe Schnippen: mindestens 9 Stationen, ZORRO-Säulen mit „ungleich“, Summe 100 nicht im Auftrag", () => {
        assert.ok((html.match(/etappe: "schnippen"/g) || []).length >= 9);
        assert.match(html, /ungleich: true,\s*team: "zs"/);
        const f = html.match(/titel: "Team ZORRO",\s*summe: "tipp",\s*tipps: \["Durchschnitt 20([\s\S]*?)sperre:/);
        assert.ok(f, "ZORRO-Summen-Station fehlt");
        const auftrag = f[1].match(/auftrag: \(\) => `([^`]*)`/);
        assert.ok(auftrag);
        assert.doesNotMatch(auftrag[1], /100/);
      });
      it("Etappe Seilspringen: mindestens 12 Stationen, ZORRO-Säulen „ungleich“, Summe 65 und fünfter Wert 14 nicht im Auftrag", () => {
        assert.ok((html.match(/etappe: "seil"/g) || []).length >= 12);
        assert.match(html, /ungleich: true,\s*team: "zj"/);
        const z = html.match(/titel: "Team ZORRO",\s*summe: "tipp",\s*tipps: \["Durchschnitt 13([\s\S]*?)sperre:/);
        assert.ok(z, "ZORRO-Summen-Station fehlt");
        const az = z[1].match(/auftrag: \(\) => `([^`]*)`/);
        assert.ok(az);
        assert.doesNotMatch(az[1], /65/);
        const p = html.match(/titel: "Partnertausch",([\s\S]*?)sperre:/);
        assert.ok(p, "Station „Partnertausch“ fehlt");
        const ap = p[1].match(/auftrag: \(\) => `([^`]*)`/);
        assert.ok(ap);
        assert.doesNotMatch(ap[1], /65|\b14 Sprünge|fünfte Kind hat 14/);
      });
      it("Etappe Tabelle: mindestens 8 Stationen, Tabelle ohne Summe, Aufträge nennen weder 136 noch 15,1 noch 9 als Antwort", () => {
        assert.ok((html.match(/etappe: "tabelle"/g) || []).length >= 8);
        const t = html.match(/function lpHaeufigkeitTabelle\(\) \{([\s\S]*?)\r?\n    \}/);
        assert.ok(t, "lpHaeufigkeitTabelle fehlt");
        assert.doesNotMatch(t[1], /summe\(|Summe|durchschnitt/i);
        const k = html.match(/titel: "Die Tabelle",([\s\S]*?)sperre:/);
        assert.ok(k);
        const ak = k[1].match(/auftrag: \(\) => "([^"]*)"/);
        assert.ok(ak);
        assert.doesNotMatch(ak[1], /\b9\b/);
        const w = html.match(/titel: "Gleichgewicht",([\s\S]*?)sperre:/);
        assert.ok(w);
        const aw = w[1].match(/auftrag: \(\) => "([^"]*)"/);
        assert.ok(aw);
        assert.doesNotMatch(aw[1], /15/);
      });
      it("Etappe Klasse: mindestens 8 Stationen, Diagramm und Tabelle ohne Summe, Aufträge nennen weder 25 noch 525 noch 21 als Antwort", () => {
        assert.ok((html.match(/etappe: "klasse"/g) || []).length >= 8);
        const d = html.match(/function lpKlassenDiagramm\([^)]*\) \{([\s\S]*?)\r?\n    \}/);
        assert.ok(d, "lpKlassenDiagramm fehlt");
        assert.doesNotMatch(d[1], /summe\(|Summe|durchschnitt/i);
        const k = html.match(/titel: "Wie viele Kinder\?",([\s\S]*?)sperre:/);
        assert.ok(k, "Station „Wie viele Kinder?“ fehlt");
        const ak = k[1].match(/auftrag: \(\) => "([^"]*)"/);
        assert.ok(ak);
        assert.doesNotMatch(ak[1], /\b25\b/);
        const r = html.match(/titel: "Klasse rechnen",([\s\S]*?)sperre:/);
        assert.ok(r, "Station „Klasse rechnen“ fehlt");
        const ar = r[1].match(/auftrag: \(\) => `([^`]*)`/);
        assert.ok(ar);
        assert.doesNotMatch(ar[1], /\b21\b/, "der Durchschnitt steht nicht im Auftrag");
        const s = html.match(/titel: "Alle Weiten zusammen",([\s\S]*?)sperre:/);
        assert.ok(s, "Summen-Station „Alle Weiten zusammen“ fehlt");
        const as = s[1].match(/auftrag: \(\) => "([^"]*)"/);
        assert.ok(as);
        assert.doesNotMatch(as[1], /525/);
        assert.match(s[1], /summe: "tipp"/, "Die Summe 525 kommt nur über den Tipp");
        assert.match(s[1], /KLASSE_SUMME_OPTIONEN/);
      });
      it("Klasse: Station „Das rote ▲“ (links mehr Kinder, trotzdem Gleichgewicht) trennt Kinderzählen von Abstand mal Kinder", () => {
        const z = html.match(/titel: "Das rote ▲",([\s\S]*?)sperre:/);
        assert.ok(z, "Station „Das rote ▲“ fehlt");
        assert.match(z[1], /kinderSeiten\(/);
        assert.match(z[1], /lpFrage\("klRot",/);
        const w = html.match(/titel: "Wippe",([\s\S]*?)sperre:/);
        assert.ok(w);
        assert.doesNotMatch(w[1], /Zähle nicht nur die Kinder/, "bei den Schätzwerten führt auch Kinderzählen zum Ziel");
      });
      it("Klasse: Behauptungen sind gemischt, auch eine wahre („zwischen kleinstem und größtem Wert“), richtige Positionen wechseln", () => {
        const z = html.match(/titel: "Kleinster und größter Wert",([\s\S]*?)sperre:/);
        assert.ok(z, "Station „Kleinster und größter Wert“ fehlt");
        assert.match(z[1], /lpFrage\("klZwischen", \["Stimmt", "Stimmt nicht"\], 0,/, "wahre Aussage: „Stimmt“ ist richtig");
        assert.match(html, /lpFrage\("klHaeufig", \["Stimmt", "Stimmt nicht"\], 1,/);
        assert.match(html, /lpFrage\("klMitte", \["Stimmt nicht", "Stimmt"\], 0,/);
      });
      it("Klasse: Wird die Schätzung geändert, gilt die alte Wippe-Antwort nicht mehr; Beschriftung heißt „deine Schätzung“ statt „dein Tipp“", () => {
        const f = html.match(/function lpAntworte\(schluessel, i\) \{([\s\S]*?)\r?\n    \}/);
        assert.ok(f, "lpAntworte fehlt");
        assert.match(f[1], /klSchaetz[\s\S]*klWippe/);
        assert.doesNotMatch(html, /dein Tipp"/, "„dein Tipp“ ist leicht mit dem Tipp-Knopf zu verwechseln");
      });
      it("Rechnungen mit Zahlen stehen als Bruch (bruch), nicht als „…, geteilt durch 7“ oder „a : b“ im Text", () => {
        const zeilen = html.split(/\r?\n/);
        const treffer = [];
        zeilen.forEach((z, i) => {
          if (/^\s*(\/\/|\/\*)/.test(z)) return; // Kommentare
          if (/const vorlesen = /.test(z)) return; // der Vorlese-Text im Bruch selbst
          if (/geteilt durch \$\{/i.test(z)) treffer.push(`Zeile ${i + 1}: geteilt durch \${…}`);
          if (/\)\} : \$\{|\} : \$\{/.test(z) && !/Rest/.test(z)) treffer.push(`Zeile ${i + 1}: a : b`);
          if (/\) : \d/.test(z) && !/Rest/.test(z)) treffer.push(`Zeile ${i + 1}: (…) : n`);
        });
        assert.equal(treffer.length, 0, "Diese Rechnungen bitte mit bruch(zaehler, nenner) zeigen:\n" + treffer.join("\n"));
      });
      it("Bruch hat Bruchstrich über CSS und bricht lange Zähler um", () => {
        assert.match(html, /\.bruch \.bz \{[^}]*border-bottom/);
        assert.match(html, /\.bruch \.bz \{[^}]*white-space: normal/);
      });
      it("Stationstitel der Klasse verraten keine Antwort", () => {
        assert.doesNotMatch(html, /titel: "Der Durchschnitt ist 21/);
        assert.doesNotMatch(html, /titel: "21/);
        assert.doesNotMatch(html, /titel: "Nicht der häufigste/);
        assert.doesNotMatch(html, /titel: "Kein Kind/);
      });
      it("Die Schätz-Station nutzt nur die Schätzoptionen (ohne 21) und lässt jede Antwort weiter", () => {
        const s = html.match(/titel: "Klasse schätzen",([\s\S]*?)sperre: \(\) => ([^\r\n]*)/);
        assert.ok(s, "Station „Klasse schätzen“ fehlt");
        assert.match(s[1], /KLASSE_SCHAETZ_OPTIONEN/);
        assert.match(s[1], /lpVermutung\(/);
        assert.doesNotMatch(s[1], /\b21\b/);
      });
      it("Stationstitel der Tabelle verraten keine Antwort", () => {
        assert.doesNotMatch(html, /titel: "Der Durchschnitt ist 15/);
        assert.doesNotMatch(html, /titel: "Nicht 15/);
      });
      it("Stationstitel der Seil-Etappe verraten keine Antwort", () => {
        assert.doesNotMatch(html, /titel: "Nur eine Möglichkeit/);
        assert.doesNotMatch(html, /titel: "Gleich gut/);
      });
      it("Lehrkraft-Dialog: Passwort nur in der Konstante, Eingabefeld als Passwortfeld, nichts wird gespeichert", () => {
        assert.equal((html.match(/Arithmetik/g) || []).length, 1, "Das Passwort steht genau einmal im Code (nur im LOGIC-Block)");
        assert.match(html, /id="lk-pw" type="password"/);
        assert.match(html, /function lehrkraftSpringe\(id\)/);
        const f = html.match(/function lehrkraftSpringe\(id\) \{([\s\S]*?)\r?\n    \}/);
        assert.ok(f);
        assert.doesNotMatch(f[1], /lpAntworten = |localStorage|sessionStorage/);
        const g = html.match(/function lehrkraftPruefen\(\) \{([\s\S]*?)\r?\n    \}/);
        assert.ok(g);
        assert.doesNotMatch(g[1], /localStorage|sessionStorage/);
      });
      it("Der Lehrkraft-Knopf ist in der Kopfleiste und im Willkommensfenster erreichbar, kein Labor-Zugang ohne Passwort aus dem Willkommensfenster", () => {
        assert.match(html, /id="btn-lehrkraft"/);
        assert.match(html, /onclick="lehrkraftOeffnen\(\)">Für Lehrkräfte</);
        assert.doesNotMatch(html, /onclick="lehrkraftLabor\(\)">Freies Labor \(für Lehrkräfte\)/);
      });
      it("Textfeld im Labor hat tippbare Satzanfänge", () => {
        assert.match(html, /function satzanfang\(text\)/);
        assert.ok((html.match(/onclick="satzanfang\('/g) || []).length >= 3);
      });
      it("Übung: Der Hinweis „Pipette noch voll“ verschwindet, sobald die Pipette leer ist", () => {
        const f = html.match(/function uebungZeigen\(\) \{([\s\S]*?)\n    \}/);
        assert.ok(f, "uebungZeigen fehlt");
        assert.match(f[1], /if \(pipetteBuffer === 0\) uebung\.hinweis = "";/);
      });
      it("Kästchen und Achse nutzen dieselbe Einheit (--einh)", () => {
        const stapel = html.match(/\.saeule \.stapel\s*\{([^}]*)\}/);
        assert.ok(stapel && /height:\s*calc\(var\(--einh\)\s*\*\s*var\(--zeilen\)\)/.test(stapel[1]),
          "Der Stapel muss --zeilen mal --einh hoch sein (Standard 20, Würfel 10)");
        assert.match(html, /:root\s*\{\s*--zeilen:\s*20;\s*\}/, "--zeilen hat den Standard 20");
      });
      it("Farben in index.html nur über :root-Variablen", () => {
        // Den ersten :root-Block (bis zur schließenden Klammer) ausblenden, Zeilen bleiben erhalten.
        const start = html.search(/:root\s*\{/);
        const ende = start < 0 ? -1 : html.indexOf("}", start);
        const ohneRoot = start < 0 ? html
          : html.slice(0, start) + html.slice(start, ende + 1).replace(/[^\n]/g, " ") + html.slice(ende + 1);
        const treffer = [];
        ohneRoot.split("\n").forEach((zeile, i) => {
          const fund = farbStellen(zeile);
          if (fund.length) treffer.push(`Zeile ${i + 1}: ${fund.join(", ")}  |  ${zeile.trim().slice(0, 90)}`);
        });
        assert.equal(treffer.length, 0,
          `Farben außerhalb von :root gefunden (bitte als Variable in :root anlegen):\n${treffer.join("\n")}`);
      });
    }
  });
}
