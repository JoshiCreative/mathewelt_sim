import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { loadLogic } from "./helpers/loadLogic.mjs";
import { ausgleichSuite } from "./shared/ausgleich.suite.mjs";
import { modusSuite } from "./shared/modus.suite.mjs";

// Testet die Logik des MatheWelt-Tools im Hauptordner (index.html).
// Solange index.html keinen LOGIC-Block mit `const LOGIK` hat, werden die Tests
// übersprungen. Schritt 1 im START-PROMPT.md legt den Block an.
const pfad = fileURLToPath(new URL("../index.html", import.meta.url));
const L = loadLogic(pfad);

if (L) {
  describe("MatheWelt index.html", () => {
    ausgleichSuite(L);
    modusSuite(L);

    // Spoiler-Regel: Wann darf die Summe sichtbar sein?
    describe("summeSichtbar", () => {
      it("ja: immer sichtbar", () => {
        assert.equal(L.summeSichtbar("ja", 0, 2, false), true);
      });
      it("nein: nie sichtbar, auch nach Antwort und Tipps", () => {
        assert.equal(L.summeSichtbar("nein", 0, 2, false), false);
        assert.equal(L.summeSichtbar("nein", 2, 2, true), false);
      });
      it("tipp: ohne Tipp und unbeantwortet versteckt", () => {
        assert.equal(L.summeSichtbar("tipp", 0, 2, false), false);
      });
      it("tipp: nach 1 von 2 Tipps noch versteckt", () => {
        assert.equal(L.summeSichtbar("tipp", 1, 2, false), false);
      });
      it("tipp: nach 2 von 2 Tipps sichtbar", () => {
        assert.equal(L.summeSichtbar("tipp", 2, 2, false), true);
      });
      it("tipp: nach richtiger Antwort sichtbar, auch ohne Tipps", () => {
        assert.equal(L.summeSichtbar("tipp", 0, 2, true), true);
      });
      it("unbekannte Einstellung: versteckt (Spoiler-Regel geht vor)", () => {
        assert.equal(L.summeSichtbar("irgendwas", 0, 2, false), false);
      });
      it("fehlende Einstellung (undefined): versteckt", () => {
        assert.equal(L.summeSichtbar(undefined, 0, 2, false), false);
      });
      it("tipp ohne vorhandene Tipps: versteckt, solange unbeantwortet", () => {
        assert.equal(L.summeSichtbar("tipp", 0, 0, false), false);
      });
      it("tipp ohne vorhandene Tipps: sichtbar nach richtiger Antwort", () => {
        assert.equal(L.summeSichtbar("tipp", 0, 0, true), true);
      });
    });

    // Balkenwaage: Neigung in Grad (links schwerer = negativ, linke Seite sinkt)
    describe("waageNeigung", () => {
      it("(14, 6) ergibt genau -12 Grad (8 ml mal 1,5)", () => {
        assert.equal(L.waageNeigung(14, 6), -12);
      });
      it("(11, 9) ist -3 Grad", () => {
        assert.equal(L.waageNeigung(11, 9), -3);
      });
      it("(9, 11) ist 3 Grad", () => {
        assert.equal(L.waageNeigung(9, 11), 3);
      });
      it("(10, 10) und (0, 0) sind 0 Grad", () => {
        assert.equal(L.waageNeigung(10, 10), 0);
        assert.equal(L.waageNeigung(0, 0), 0);
      });
      it("(20, 0) wird auf -12 Grad begrenzt", () => {
        assert.equal(L.waageNeigung(20, 0), -12);
      });
      it("Rundungsunterschied unter der Toleranz gibt 0", () => {
        assert.equal(L.waageNeigung(10.004, 10), 0);
      });
      it("eigenes Maximum wird beachtet", () => {
        assert.equal(L.waageNeigung(0, 20, 5), 5);
      });
    });

    // Säulen-Werkstatt: Kästchen umstapeln (1 Kästchen = 1 ml, ganze Zahlen)
    describe("stapleUm und alleGleich", () => {
      const zorro = [14, 9, 17, 11, 9]; // Summe 60, Ausgleichswert 12
      it("ZORRO: ein Kästchen von Säule 2 auf Säule 1", () => {
        assert.deepEqual(L.stapleUm(zorro, 2, 1), [14, 10, 16, 11, 9]);
      });
      it("Summe 60 bleibt nach vielen Schritten", () => {
        let w = zorro;
        for (const [v, n] of [[2, 1], [0, 4], [2, 3], [1, 0], [3, 2]]) w = L.stapleUm(w, v, n);
        assert.equal(L.summe(w), 60);
      });
      it("aus leerer Säule geht nichts (null)", () => {
        assert.equal(L.stapleUm([0, 5], 0, 1), null);
      });
      it("Ziel würde über 20 steigen (null)", () => {
        assert.equal(L.stapleUm([20, 3], 1, 0), null);
      });
      it("von gleich nach gibt null", () => {
        assert.equal(L.stapleUm(zorro, 1, 1), null);
      });
      it("ungültige Indizes geben null", () => {
        assert.equal(L.stapleUm(zorro, -1, 1), null);
        assert.equal(L.stapleUm(zorro, 5, 1), null);
        assert.equal(L.stapleUm(zorro, 1, 5), null);
        assert.equal(L.stapleUm(zorro, 1.5, 1), null);
        assert.equal(L.stapleUm(zorro, 1, 0.5), null);
      });
      it("Eingabe wird nicht verändert", () => {
        const w = [14, 9, 17, 11, 9];
        L.stapleUm(w, 2, 1);
        assert.deepEqual(w, [14, 9, 17, 11, 9]);
      });
      it("alleGleich: true bei lauter 12", () => {
        assert.equal(L.alleGleich([12, 12, 12, 12, 12]), true);
      });
      it("alleGleich: false bei ungleichen, leeren und einzelnen Werten", () => {
        assert.equal(L.alleGleich([12, 12, 13]), false);
        assert.equal(L.alleGleich([]), false);
        assert.equal(L.alleGleich([7]), false);
      });
      it("Greedy (höchste auf niedrigste) endet bei [12, 12, 12, 12, 12]", () => {
        let w = zorro;
        let schritte = 0;
        while (!L.alleGleich(w) && schritte++ < 100) {
          const hoch = w.indexOf(Math.max(...w));
          const tief = w.indexOf(Math.min(...w));
          w = L.stapleUm(w, hoch, tief);
        }
        assert.deepEqual(w, [12, 12, 12, 12, 12]);
        assert.equal(L.alleGleich(w), true);
      });
    });

    // Sieger-Vergleich (Heft Aufgabe 1d): Wer hat den größeren Ausgleichswert?
    describe("siegerTeam und summeTaeuscht", () => {
      const unicorns = [15, 17, 12, 20];    // Summe 64, 4 Kinder, Ausgleichswert 16
      const asse = [13, 15, 15, 14, 18];    // Summe 75, 5 Kinder, Ausgleichswert 15
      it("Aufgabe 1: Unicorns (16) schlagen Mathe-Asse (15) -> 0", () => {
        assert.equal(L.siegerTeam(unicorns, asse), 0);
      });
      it("Reihenfolge getauscht gibt 1", () => {
        assert.equal(L.siegerTeam(asse, unicorns), 1);
      });
      it("gleicher Ausgleichswert gibt 2 (Aufgabe 2: beide 3)", () => {
        assert.equal(L.siegerTeam([4, 4, 3, 1], [3, 2, 4, 1, 5]), 2);
      });
      it("Rundungsunterschied unter der Toleranz zählt als gleich", () => {
        assert.equal(L.siegerTeam([0.1 + 0.2], [0.3]), 2);
      });
      it("leeres Team gibt null, nicht 0 oder 1", () => {
        assert.equal(L.siegerTeam([], asse), null);
        assert.equal(L.siegerTeam(unicorns, []), null);
        assert.equal(L.siegerTeam([], []), null);
      });
      it("0 ml in einem Becher zählt mit (Team [0, 4] gegen [1, 1])", () => {
        assert.equal(L.siegerTeam([0, 4], [1, 1]), 0);
      });
      it("Eingabe wird nicht verändert", () => {
        const u = [15, 17, 12, 20];
        L.siegerTeam(u, asse);
        assert.deepEqual(u, [15, 17, 12, 20]);
      });
      it("Aufgabe 1: Die Summe täuscht (Mathe-Asse 75 > Unicorns 64)", () => {
        assert.equal(L.summeTaeuscht(unicorns, asse), true);
      });
      it("Aufgabe 3: Summe und Ausgleichswert nennen denselben Sieger", () => {
        // Unicorns 84 / 4 = 21, Mathe-Asse 110 / 5 = 22
        assert.equal(L.summeTaeuscht([28, 19, 20, 17], [25, 23, 18, 19, 25]), false);
      });
      it("leeres Team: täuscht nicht", () => {
        assert.equal(L.summeTaeuscht([], asse), false);
      });
    });

    // Fairness-Prüfer: Wer gewinnt nach welcher Regel? (Marla: höchster Wert, Monika: Summe)
    describe("siegerNachRegel", () => {
      const u = [15, 17, 12, 20];        // Summe 64, 4 Kinder
      const m = [13, 15, 15, 14, 18];    // Summe 75, 5 Kinder
      it("höchster Wert: Unicorns (20 gegen 18) -> 0", () => {
        assert.equal(L.siegerNachRegel("hoechster", u, m), 0);
      });
      it("Summe: Mathe-Asse (75 gegen 64) -> 1", () => {
        assert.equal(L.siegerNachRegel("summe", u, m), 1);
      });
      it("niedrigster Wert: Mathe-Asse (13 gegen 12) -> 1", () => {
        assert.equal(L.siegerNachRegel("niedrigster", u, m), 1);
      });
      it("Ausgleich: Unicorns (16 gegen 15) -> 0", () => {
        assert.equal(L.siegerNachRegel("ausgleich", u, m), 0);
      });
      it("ein Kind mit 15 ml mehr bei den Unicorns kippt die Summe auf die Unicorns", () => {
        assert.equal(L.siegerNachRegel("summe", u.concat([15]), m), 0);
      });
      it("dasselbe Kind lässt den Ausgleich unverändert (Unicorns 15,8 gegen 15 gewinnen weiter)", () => {
        assert.equal(L.siegerNachRegel("ausgleich", u.concat([15]), m), 0);
      });
      it("ein Kind mit 0 ml bei den Mathe-Asse kippt den Ausgleich auf die Unicorns nicht (75/6 = 12,5 < 16)", () => {
        assert.equal(L.siegerNachRegel("ausgleich", u, m.concat([0])), 0);
      });
      it("Gleichstand gibt 2 (Aufgabe 2: Ausgleich 3 gegen 3)", () => {
        assert.equal(L.siegerNachRegel("ausgleich", [4, 4, 3, 1], [3, 2, 4, 1, 5]), 2);
        assert.equal(L.siegerNachRegel("hoechster", [5, 1], [5, 2]), 2);
      });
      it("ausgleich stimmt mit siegerTeam überein", () => {
        assert.equal(L.siegerNachRegel("ausgleich", u, m), L.siegerTeam(u, m));
      });
      it("leeres Team gibt null", () => {
        for (const regel of ["hoechster", "niedrigster", "summe", "ausgleich"]) {
          assert.equal(L.siegerNachRegel(regel, [], m), null, regel);
          assert.equal(L.siegerNachRegel(regel, u, []), null, regel);
        }
      });
      it("unbekannte Regel gibt null, kein Absturz", () => {
        assert.equal(L.siegerNachRegel("quatsch", u, m), null);
        assert.equal(L.siegerNachRegel(undefined, u, m), null);
      });
      it("Eingabe wird nicht verändert", () => {
        const a = [15, 17, 12, 20];
        L.siegerNachRegel("niedrigster", a, m);
        assert.deepEqual(a, [15, 17, 12, 20]);
      });
      it("die drei Regeln nennen für Wettbewerb 1 nicht alle denselben Sieger (deshalb ist der Streit echt)", () => {
        const sieger = new Set(["hoechster", "summe", "niedrigster"].map((r) => L.siegerNachRegel(r, u, m)));
        assert.ok(sieger.size > 1);
      });
      it("wertNachRegel: die Zahlen, die der Prüfer anzeigt", () => {
        assert.equal(L.wertNachRegel("hoechster", u), 20);
        assert.equal(L.wertNachRegel("summe", m), 75);
        assert.equal(L.wertNachRegel("niedrigster", u), 12);
        assert.equal(L.wertNachRegel("ausgleich", u), 16);
        assert.equal(L.wertNachRegel("hoechster", []), null);
        assert.equal(L.wertNachRegel("quatsch", u), null);
      });
    });

    // Optionales Spiel "Goldtaler-Tiefen": zufällige Runden, Tipps zum Fehler, Goldtaler und Ebenen
    describe("Spiel: spielRunde, spielAufgabe, spielTipp, spielAntwort, spielTreppe", () => {
      // fester Zufall (mulberry32) für reproduzierbare Tests
      const zufall = (seed) => () => {
        seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      const bereich = { leicht: [3, 3], mittel: [4, 5], schwer: [5, 6] };
      it("jede Runde: ganze Werte 0 bis 20, Summe durch Anzahl teilbar, nicht alle gleich, passende Anzahl", () => {
        for (const stufe of ["leicht", "mittel", "schwer"]) {
          for (let s = 1; s <= 200; s++) {
            const w = L.spielRunde(stufe, zufall(s));
            assert.ok(w.length >= bereich[stufe][0] && w.length <= bereich[stufe][1], `${stufe} ${s}: ${w.length} Becher`);
            assert.ok(w.every((x) => Number.isInteger(x) && x >= 0 && x <= L.MAX_ML), `${stufe} ${s}: ${w}`);
            assert.equal(L.summe(w) % w.length, 0, `${stufe} ${s}: ${w}`);
            assert.equal(L.istAusgeglichen(w), false, `${stufe} ${s}: ${w}`);
          }
        }
      });
      it("schwer: immer mindestens ein leerer Becher (0 ml)", () => {
        for (let s = 1; s <= 200; s++) assert.ok(L.spielRunde("schwer", zufall(s)).includes(0), `seed ${s}`);
      });
      it("leicht und mittel: kein leerer Becher", () => {
        for (const stufe of ["leicht", "mittel"]) for (let s = 1; s <= 100; s++) assert.ok(!L.spielRunde(stufe, zufall(s)).includes(0), `${stufe} ${s}`);
      });
      it("verschiedene Zufallswerte geben verschiedene Runden (jedes Spiel anders)", () => {
        const runden = new Set();
        for (let s = 1; s <= 50; s++) runden.add(JSON.stringify(L.spielRunde("mittel", zufall(s))));
        assert.ok(runden.size > 20);
      });
      it("unbekannte Stufe wird wie leicht behandelt, ohne Absturz", () => {
        assert.equal(L.spielRunde("quatsch", zufall(1)).length, 3);
        assert.equal(L.spielRunde(undefined, zufall(1)).length, 3);
      });
      it("spielAufgabe: vier Antworten, die richtige ist der Ausgleichswert und dabei", () => {
        for (const stufe of ["leicht", "mittel", "schwer"]) {
          for (let s = 1; s <= 100; s++) {
            const a = L.spielAufgabe(stufe, zufall(s));
            assert.equal(a.optionen.length, 4, `${stufe} ${s}`);
            assert.ok(a.optionen.includes(a.richtig), `${stufe} ${s}`);
            assert.equal(a.richtig, L.ausgleichswert(a.werte));
          }
        }
      });
      it("spielTipp: nennt den Fehler, verrät die Lösung nicht", () => {
        const w = [15, 17, 12, 20];
        assert.equal(L.spielTipp("richtig", w), "");
        const hoechster = L.spielTipp("hoechster", w);
        assert.match(hoechster, /einzelne|allein/i);
        assert.match(L.spielTipp("falscheAnzahl", w), /4/);
        for (const art of ["hoechster", "niedrigster", "haeufigster", "mitte", "falscheAnzahl", "andere"]) {
          assert.ok(L.spielTipp(art, w).length > 10, art);
          assert.doesNotMatch(L.spielTipp(art, w), /\b16\b/, `${art} verrät die Lösung`);
        }
      });
      it("spielTipp: unbekannte Art und null geben einen allgemeinen Tipp, keinen Absturz", () => {
        assert.ok(L.spielTipp(null, [1, 2]).length > 5);
        assert.ok(L.spielTipp("quatsch", [1, 2]).length > 5);
      });
      it("spielAntwort: richtig gibt einen Goldtaler, falsch ändert nichts", () => {
        const s0 = { ebene: 1, gold: 0, treppe: false, fertig: false };
        assert.deepEqual(L.spielAntwort(s0, true), { ebene: 1, gold: 1, treppe: false, fertig: false });
        assert.deepEqual(L.spielAntwort(s0, false), s0);
      });
      it("spielAntwort: beim vierten Goldtaler erscheint die Treppe", () => {
        const s3 = { ebene: 1, gold: 3, treppe: false, fertig: false };
        assert.deepEqual(L.spielAntwort(s3, true), { ebene: 1, gold: 4, treppe: true, fertig: false });
      });
      it("spielAntwort: eingabe wird nicht verändert; bei freier Treppe zählt eine Antwort nicht weiter", () => {
        const s = { ebene: 1, gold: 4, treppe: true, fertig: false };
        assert.deepEqual(L.spielAntwort(s, true), s);
        const kopie = { ...s }; L.spielAntwort(s, true);
        assert.deepEqual(s, kopie);
      });
      it("spielTreppe: nächste Ebene mit 0 Goldtalern", () => {
        assert.deepEqual(L.spielTreppe({ ebene: 1, gold: 4, treppe: true, fertig: false }), { ebene: 2, gold: 0, treppe: false, fertig: false });
      });
      it("spielTreppe: nach der letzten Ebene ist das Spiel fertig", () => {
        const r = L.spielTreppe({ ebene: L.SPIEL_EBENEN, gold: 4, treppe: true, fertig: false });
        assert.equal(r.fertig, true);
      });
      it("spielTreppe: ohne freie Treppe passiert nichts", () => {
        const s = { ebene: 1, gold: 2, treppe: false, fertig: false };
        assert.deepEqual(L.spielTreppe(s), s);
      });
      it("Konstanten: 4 Goldtaler für die Treppe, 3 Ebenen", () => {
        assert.equal(L.GOLD_FUER_TREPPE, 4);
        assert.equal(L.SPIEL_EBENEN, 3);
      });
    });

    // Zugang zum Freien Labor: Antwort auf "Was haben wir über den Ausgleichswert gelernt? Wie kann man ihn noch nennen?"
    // Schlagwörter in vier Gruppen: gleich (gerecht, gleich viel), rechnung, proKind, name (Durchschnitt, Mittelwert).
    // Zugang bei mindestens zwei Bedeutungsgruppen UND einem Namen. Der Text bleibt im Speicher, nichts wird geschickt.
    describe("pruefeZugang und ZUGANG_BAUSTEINE", () => {
      it("gute Antwort in eigenen Worten: gleich viel, Summe geteilt durch Anzahl, Durchschnitt", () => {
        const r = L.pruefeZugang("Alle haben gleich viel. Man rechnet die Summe geteilt durch die Anzahl. Das heißt auch Durchschnitt.");
        assert.equal(r.ok, true);
        assert.deepEqual(r.fehlt, []);
      });
      it("Mittelwert zählt als Name, Groß- und Kleinschreibung egal", () => {
        assert.equal(L.pruefeZugang("JEDES KIND hat GLEICH VIEL, das ist der MITTELWERT").ok, true);
      });
      it("Wortstämme: gerecht verteilt, Durchschnittswert", () => {
        assert.equal(L.pruefeZugang("man verteilt gerecht auf jeden, Durchschnittswert").ok, true);
      });
      it("Umlaute: gleichmäßig", () => {
        assert.equal(L.pruefeZugang("gleichmäßig, jedes Kind, Durchschnitt").ok, true);
      });
      it("ohne Namen: kein Zugang, es fehlt der Name", () => {
        const r = L.pruefeZugang("Jedes Kind hat gleich viel, Summe geteilt durch Anzahl");
        assert.equal(r.ok, false);
        assert.deepEqual(r.fehlt, ["name"]);
      });
      it("nur eine Bedeutungsgruppe plus Name: kein Zugang, es fehlt die Bedeutung", () => {
        const r = L.pruefeZugang("Das ist der Durchschnitt, alle haben gleich viel");
        assert.equal(r.ok, false);
        assert.deepEqual(r.fehlt, ["bedeutung"]);
      });
      it("das Wort Ausgleichswert allein reicht nicht (die Frage nennt es schon)", () => {
        const r = L.pruefeZugang("Der Ausgleichswert ist der Ausgleichswert.");
        assert.equal(r.ok, false);
        assert.deepEqual(r.fehlt, ["bedeutung", "name"]);
      });
      it("leere Eingabe, nur Leerzeichen und fehlende Eingabe: kein Zugang, kein Absturz", () => {
        assert.equal(L.pruefeZugang("").ok, false);
        assert.equal(L.pruefeZugang("   ").ok, false);
        assert.equal(L.pruefeZugang().ok, false);
        assert.equal(L.pruefeZugang(undefined, undefined).ok, false);
      });
      it("Rückgabe nennt die getroffenen Gruppen", () => {
        const r = L.pruefeZugang("gleich viel und Durchschnitt");
        assert.equal(r.gruppen.gleich, true);
        assert.equal(r.gruppen.name, true);
        assert.equal(r.gruppen.rechnung, false);
      });
      it("Die Rechnung vollständig (geteilt UND Summe/Anzahl) zählt als volle Bedeutung, mit Namen genügt sie", () => {
        assert.equal(L.pruefeZugang("Summe geteilt durch die Anzahl, das ist der Durchschnitt").ok, true);
        assert.equal(L.pruefeZugang("man teilt alles durch die Anzahl der Kinder, Mittelwert").ok, true);
      });
      it("Nur ein Teil der Rechnung (nur geteilt oder nur Summe) reicht allein nicht", () => {
        assert.equal(L.pruefeZugang("geteilt, Durchschnitt").ok, false);
        assert.equal(L.pruefeZugang("die Summe, Durchschnitt").ok, false);
      });
      it("Tippfehler werden toleriert (Durschnitt, gleichfiel, Mittelwehrt)", () => {
        assert.equal(L.pruefeZugang("gleichfiel, jedes Kind, Durschnitt").ok, true);
        assert.equal(L.pruefeZugang("gleichviel, jedes Kind, Mittelwehrt").ok, true);
      });
      it("\"unfair\" zählt nicht als \"fair\"", () => {
        const r = L.pruefeZugang("unfair, jedes Kind, Durchschnitt");
        assert.equal(r.gruppen.gleich, false);
        assert.equal(r.ok, false);
      });
      it("Bausteine: die vier richtigen Sätze zusammen geben Zugang", () => {
        const richtig = L.ZUGANG_BAUSTEINE.filter((b) => !b.falsch).map((b) => b.id);
        assert.equal(richtig.length, 4);
        assert.equal(L.pruefeZugang("", richtig).ok, true);
      });
      it("Bausteine: zwei Bedeutungssätze plus Name genügen", () => {
        const id = (g) => L.ZUGANG_BAUSTEINE.find((b) => b.gruppe === g).id;
        assert.equal(L.pruefeZugang("", [id("gleich"), id("proKind"), id("name")]).ok, true);
      });
      it("Bausteine: ohne den Namens-Satz kein Zugang", () => {
        const id = (g) => L.ZUGANG_BAUSTEINE.find((b) => b.gruppe === g).id;
        assert.equal(L.pruefeZugang("", [id("gleich"), id("rechnung"), id("proKind")]).ok, false);
      });
      it("Bausteine: ein falscher Satz verhindert den Zugang, auch bei sonst richtiger Antwort", () => {
        const richtig = L.ZUGANG_BAUSTEINE.filter((b) => !b.falsch).map((b) => b.id);
        const falsch = L.ZUGANG_BAUSTEINE.find((b) => b.falsch).id;
        const r = L.pruefeZugang("", [...richtig, falsch]);
        assert.equal(r.ok, false);
        assert.equal(r.falsch, true);
      });
      it("Bausteine: falsche Sätze enthalten selbst kein Schlagwort", () => {
        for (const b of L.ZUGANG_BAUSTEINE.filter((x) => x.falsch)) {
          const r = L.pruefeZugang(b.text);
          assert.equal(Object.values(r.gruppen).some(Boolean), false, b.text);
        }
      });
      it("Bausteine: richtige Sätze treffen ihre Gruppe und haben eindeutige Ids", () => {
        for (const b of L.ZUGANG_BAUSTEINE.filter((x) => !x.falsch)) {
          assert.equal(L.pruefeZugang(b.text).gruppen[b.gruppe], true, b.text);
        }
        const ids = L.ZUGANG_BAUSTEINE.map((b) => b.id);
        assert.equal(new Set(ids).size, ids.length);
      });
      it("Bausteine: unbekannte Ids werden ignoriert", () => {
        assert.equal(L.pruefeZugang("", ["gibtsnicht"]).ok, false);
      });
    });

    // Üben im Freien Labor: Schätz-Regler und Auswertung der Schätzung
    describe("schaetzSchritt und uebungAuswertung", () => {
      it("schaetzSchritt: +1 und -1", () => {
        assert.equal(L.schaetzSchritt(10, 1, 1), 11);
        assert.equal(L.schaetzSchritt(10, -1, 1), 9);
      });
      it("schaetzSchritt: bleibt zwischen 0 und 20", () => {
        assert.equal(L.schaetzSchritt(0, -1, 1), 0);
        assert.equal(L.schaetzSchritt(20, 1, 1), 20);
        assert.equal(L.schaetzSchritt(19.5, 1, 1), 20);
      });
      it("schaetzSchritt: Halbe Schritte (Expertenstufe) ohne Rundungsfehler", () => {
        assert.equal(L.schaetzSchritt(10, 1, 0.5), 10.5);
        assert.equal(L.schaetzSchritt(10.5, -1, 0.5), 10);
        let w = 10;
        for (let i = 0; i < 7; i++) w = L.schaetzSchritt(w, 1, 0.1);
        assert.equal(w, 10.7);
      });
      it("schaetzSchritt: ungültige Eingaben ändern nichts oder geben null", () => {
        assert.equal(L.schaetzSchritt(10, 0, 1), 10);
        assert.equal(L.schaetzSchritt(undefined, 1, 1), null);
        assert.equal(L.schaetzSchritt(NaN, 1, 1), null);
      });
      it("uebungAuswertung: Unicorns, Schätzung 20 = höchster Wert, Ausgleichswert 16", () => {
        assert.deepEqual(L.uebungAuswertung([15, 17, 12, 20], 20), { art: "hoechster", wert: 16 });
      });
      it("uebungAuswertung: richtige Schätzung", () => {
        assert.deepEqual(L.uebungAuswertung([13, 15, 15, 14, 18], 15), { art: "richtig", wert: 15 });
      });
      it("uebungAuswertung: Dezimalzahlen (Experte)", () => {
        assert.deepEqual(L.uebungAuswertung([1, 2], 1.5), { art: "richtig", wert: 1.5 });
      });
      it("uebungAuswertung: leeres Team oder ungültige Schätzung gibt null", () => {
        assert.equal(L.uebungAuswertung([], 5), null);
        assert.equal(L.uebungAuswertung([15, 17], null), null);
        assert.equal(L.uebungAuswertung([15, 17], undefined), null);
      });
    });

    // Heft Wettbewerb 2 „Würfel ziehen“: jedes Kind zieht 5 Mal, gezählt werden die roten Würfel (0 bis 5)
    describe("WUERFEL_TEAMS (Heft Wettbewerb 2)", () => {
      it("Schlüssel uw, mw, zw; Namen und Symbole wie in TEAMS", () => {
        assert.deepEqual(Object.keys(L.WUERFEL_TEAMS).sort(), ["mw", "uw", "zw"]);
        assert.deepEqual(L.WUERFEL_TEAMS.uw.namen, L.TEAMS.u.namen);
        assert.deepEqual(L.WUERFEL_TEAMS.mw.namen, L.TEAMS.m.namen);
        assert.deepEqual(L.WUERFEL_TEAMS.zw.namen, L.TEAMS.z.namen);
        assert.equal(L.WUERFEL_TEAMS.uw.symbol, L.TEAMS.u.symbol);
        assert.equal(L.WUERFEL_TEAMS.mw.name, "Mathe-Asse");
      });
      it("Werte aus dem Heft: Unicorns 4,4,3,1 (Summe 12), Mathe-Asse 3,2,4,1,5 (Summe 15), beide Ausgleichswert 3", () => {
        assert.deepEqual(L.WUERFEL_TEAMS.uw.start, [4, 4, 3, 1]);
        assert.deepEqual(L.WUERFEL_TEAMS.mw.start, [3, 2, 4, 1, 5]);
        assert.equal(L.ausgleichswert(L.WUERFEL_TEAMS.uw.start), 3);
        assert.equal(L.ausgleichswert(L.WUERFEL_TEAMS.mw.start), 3);
      });
      it("beide Teams sind gleich gut (siegerTeam gibt 2), die Summe täuscht aber", () => {
        assert.equal(L.siegerTeam(L.WUERFEL_TEAMS.uw.start, L.WUERFEL_TEAMS.mw.start), 2);
        assert.equal(L.summeTaeuscht(L.WUERFEL_TEAMS.uw.start, L.WUERFEL_TEAMS.mw.start), true);
      });
      it("ZORRO: Summe 20, Ausgleichswert 4, Olivia hat 3", () => {
        assert.deepEqual(L.WUERFEL_TEAMS.zw.start, [5, 4, 5, 3, 3]);
        assert.equal(L.summe(L.WUERFEL_TEAMS.zw.start), 20);
        assert.equal(L.ausgleichswert(L.WUERFEL_TEAMS.zw.start), 4);
      });
      it("alle Werte liegen zwischen 0 und WUERFEL_MAX (5 Züge)", () => {
        assert.equal(L.WUERFEL_MAX, 5);
        for (const t of Object.values(L.WUERFEL_TEAMS)) {
          assert.equal(t.start.length, t.namen.length);
          assert.ok(t.start.every(w => Number.isInteger(w) && w >= 0 && w <= L.WUERFEL_MAX));
        }
      });
      it("die Säulen der Würfel-Stationen sind höchstens WUERFEL_ZEILEN (10) Kästchen hoch", () => {
        assert.equal(L.WUERFEL_ZEILEN, 10);
        for (const t of Object.values(L.WUERFEL_TEAMS)) assert.ok(Math.max(...t.start) <= L.WUERFEL_ZEILEN);
      });
    });

    // Heft Wettbewerb 3 „Chips schnippen“ (cm): Säulen bis 30 Kästchen, 1 Kästchen = 1 cm
    describe("SCHNIPPEN_TEAMS (Heft Wettbewerb 3)", () => {
      it("Schlüssel us, ms, zs; Namen und Symbole wie in TEAMS", () => {
        assert.deepEqual(Object.keys(L.SCHNIPPEN_TEAMS).sort(), ["ms", "us", "zs"]);
        assert.deepEqual(L.SCHNIPPEN_TEAMS.us.namen, L.TEAMS.u.namen);
        assert.deepEqual(L.SCHNIPPEN_TEAMS.ms.namen, L.TEAMS.m.namen);
        assert.deepEqual(L.SCHNIPPEN_TEAMS.zs.namen, L.TEAMS.z.namen);
        assert.equal(L.SCHNIPPEN_TEAMS.us.symbol, L.TEAMS.u.symbol);
      });
      it("Werte aus dem Heft: Unicorns 28,19,20,17 (Ø 21), Mathe-Asse 25,23,18,19,25 (Ø 22)", () => {
        assert.deepEqual(L.SCHNIPPEN_TEAMS.us.start, [28, 19, 20, 17]);
        assert.deepEqual(L.SCHNIPPEN_TEAMS.ms.start, [25, 23, 18, 19, 25]);
        assert.equal(L.summe(L.SCHNIPPEN_TEAMS.us.start), 84);
        assert.equal(L.summe(L.SCHNIPPEN_TEAMS.ms.start), 110);
        assert.equal(L.ausgleichswert(L.SCHNIPPEN_TEAMS.us.start), 21);
        assert.equal(L.ausgleichswert(L.SCHNIPPEN_TEAMS.ms.start), 22);
      });
      it("Sieger sind die Mathe-Asse (siegerTeam gibt 1), die Summe täuscht hier nicht", () => {
        assert.equal(L.siegerTeam(L.SCHNIPPEN_TEAMS.us.start, L.SCHNIPPEN_TEAMS.ms.start), 1);
        assert.equal(L.summeTaeuscht(L.SCHNIPPEN_TEAMS.us.start, L.SCHNIPPEN_TEAMS.ms.start), false);
      });
      it("ZORRO startet mit 5 mal 20 (Summe 100, Ausgleichswert 20)", () => {
        assert.deepEqual(L.SCHNIPPEN_TEAMS.zs.start, [20, 20, 20, 20, 20]);
        assert.equal(L.summe(L.SCHNIPPEN_TEAMS.zs.start), 100);
      });
      it("Säulen höchstens SCHNIPPEN_ZEILEN (30) hoch, jedes Team trägt max, einheit und schnippen", () => {
        assert.equal(L.SCHNIPPEN_ZEILEN, 30);
        for (const t of Object.values(L.SCHNIPPEN_TEAMS)) {
          assert.equal(t.max, 30);
          assert.equal(t.einheit, "cm");
          assert.equal(t.schnippen, true);
          assert.equal(t.start.length, t.namen.length);
          assert.ok(Math.max(...t.start) <= L.SCHNIPPEN_ZEILEN);
        }
      });
      it("WUERFEL_TEAMS tragen max 10 und die Einheit 🔴", () => {
        for (const t of Object.values(L.WUERFEL_TEAMS)) { assert.equal(t.max, 10); assert.equal(t.einheit, "🔴"); }
      });
    });

    // Heft Wettbewerb 4 „Seilspringen“: Sprünge in einer Minute, Säulen wie beim Wasser bis 20 Kästchen
    describe("SEIL_TEAMS (Heft Wettbewerb 4)", () => {
      it("Schlüssel uj, mj, zj; Namen und Symbole wie in TEAMS", () => {
        assert.deepEqual(Object.keys(L.SEIL_TEAMS).sort(), ["mj", "uj", "zj"]);
        assert.deepEqual(L.SEIL_TEAMS.uj.namen, L.TEAMS.u.namen);
        assert.deepEqual(L.SEIL_TEAMS.mj.namen, L.TEAMS.m.namen);
        assert.deepEqual(L.SEIL_TEAMS.zj.namen, L.TEAMS.z.namen);
        assert.equal(L.SEIL_TEAMS.uj.symbol, L.TEAMS.u.symbol);
      });
      it("Werte aus dem Heft: Unicorns 15,12,16,13 (Summe 56, Ø 14), Mathe-Asse 13,17,18,16,16 (Summe 80, Ø 16)", () => {
        assert.deepEqual(L.SEIL_TEAMS.uj.start, [15, 12, 16, 13]);
        assert.deepEqual(L.SEIL_TEAMS.mj.start, [13, 17, 18, 16, 16]);
        assert.equal(L.summe(L.SEIL_TEAMS.uj.start), 56);
        assert.equal(L.summe(L.SEIL_TEAMS.mj.start), 80);
        assert.equal(L.ausgleichswert(L.SEIL_TEAMS.uj.start), 14);
        assert.equal(L.ausgleichswert(L.SEIL_TEAMS.mj.start), 16);
      });
      it("Sieger sind die Mathe-Asse (siegerTeam gibt 1)", () => {
        assert.equal(L.siegerTeam(L.SEIL_TEAMS.uj.start, L.SEIL_TEAMS.mj.start), 1);
      });
      it("Der Durchschnitt der Unicorns (14) kommt bei ihnen nicht als Wert vor und ist nicht der häufigste", () => {
        assert.ok(!L.SEIL_TEAMS.uj.start.includes(14));
        assert.equal(L.haeufigsterWert(L.SEIL_TEAMS.uj.start), null);
      });
      it("ZORRO startet mit 5 mal 13 (Summe 65, Ø 13)", () => {
        assert.deepEqual(L.SEIL_TEAMS.zj.start, [13, 13, 13, 13, 13]);
        assert.equal(L.summe(L.SEIL_TEAMS.zj.start), 65);
      });
      it("Jedes Team trägt max 20 (wie Wasser), einheit „Anz.“, einheitText „Sprünge“; alle Werte passen", () => {
        for (const t of Object.values(L.SEIL_TEAMS)) {
          assert.equal(t.max, 20);
          assert.equal(t.einheit, "Anz.");
          assert.equal(t.einheitText, "Sprünge");
          assert.equal(t.start.length, t.namen.length);
          assert.ok(Math.max(...t.start) <= t.max);
        }
      });
      it("teamDaten findet die Seil-Teams", () => {
        assert.equal(L.teamDaten("uj"), L.SEIL_TEAMS.uj);
        assert.equal(L.teamDaten("zj"), L.SEIL_TEAMS.zj);
      });
    });

    describe("Seilspringen rückwärts: SEIL_SUMMEN, PARTNER_WERTE, SEIL_PARTNER_OPTIONEN", () => {
      it("Ø 13 bei 5 Kindern gibt 65, und 65 steht genau einmal in SEIL_SUMMEN, nicht am Rand, mit dem Durchschnitt 13 als Fehler", () => {
        assert.equal(L.summeAusDurchschnitt(13, 5), 65);
        const i = L.SEIL_SUMMEN.indexOf(65);
        assert.equal(L.SEIL_SUMMEN.filter(x => x === 65).length, 1);
        assert.ok(i > 0 && i < L.SEIL_SUMMEN.length - 1);
        assert.ok(L.SEIL_SUMMEN.includes(13));
        assert.equal(new Set(L.SEIL_SUMMEN).size, L.SEIL_SUMMEN.length);
      });
      it("Partnertausch: vier Werte 9, 11, 15, 16 (Summe 51) ergeben als fünften Wert 14, der unter ihnen nicht vorkommt", () => {
        assert.deepEqual(L.PARTNER_WERTE, [9, 11, 15, 16]);
        assert.equal(L.summe(L.PARTNER_WERTE), 51);
        assert.equal(L.fehlenderWert(13, 5, L.PARTNER_WERTE, 20), 14);
        assert.ok(!L.PARTNER_WERTE.includes(14));
      });
      it("SEIL_PARTNER_OPTIONEN: 14 genau einmal, nicht am Rand, mit dem Durchschnitt 13 als Fehler", () => {
        const i = L.SEIL_PARTNER_OPTIONEN.indexOf(14);
        assert.equal(L.SEIL_PARTNER_OPTIONEN.filter(x => x === 14).length, 1);
        assert.ok(i > 0 && i < L.SEIL_PARTNER_OPTIONEN.length - 1);
        assert.ok(L.SEIL_PARTNER_OPTIONEN.includes(13));
        assert.equal(new Set(L.SEIL_PARTNER_OPTIONEN).size, L.SEIL_PARTNER_OPTIONEN.length);
      });
      it("nur eine Lösung: mit jedem anderen fünften Wert ändert sich der Durchschnitt", () => {
        for (const x of [0, 5, 13, 15, 20]) {
          assert.notEqual(L.ausgleichswert([...L.PARTNER_WERTE, x]), 13);
        }
        assert.equal(L.ausgleichswert([...L.PARTNER_WERTE, 14]), 13);
      });
    });

    // Heft Wettbewerb 5 „Ergebnisse zusammenfassen“: Häufigkeitstabelle der Sprünge beider Teams
    describe("HAEUFIGKEIT (Heft Wettbewerb 5)", () => {
      const H = () => L.HAEUFIGKEIT;
      it("Werte 12 bis 18 und die Häufigkeiten aus dem Heft", () => {
        assert.deepEqual(H().werte, [12, 13, 14, 15, 16, 17, 18]);
        assert.deepEqual(H().u, [1, 1, 0, 1, 1, 0, 0]);
        assert.deepEqual(H().m, [0, 1, 0, 0, 2, 1, 1]);
      });
      it("zusammengezählt: Gesamt 1,2,0,1,3,1,1; 9 Kinder", () => {
        assert.deepEqual(L.haeufigkeitGesamt(H().u, H().m), [1, 2, 0, 1, 3, 1, 1]);
        assert.equal(L.summeHaeufigkeit(L.haeufigkeitGesamt(H().u, H().m)), 9);
      });
      it("die Tabelle passt zu den Einzelwerten der Teams (Seilspringen)", () => {
        const u = L.werteAusHaeufigkeit(H().werte, H().u);
        const m = L.werteAusHaeufigkeit(H().werte, H().m);
        assert.deepEqual([...u].sort((a, b) => a - b), [...L.SEIL_TEAMS.uj.start].sort((a, b) => a - b));
        assert.deepEqual([...m].sort((a, b) => a - b), [...L.SEIL_TEAMS.mj.start].sort((a, b) => a - b));
      });
      it("Summe 136, Durchschnitt 136 geteilt durch 9, nicht ganzzahlig", () => {
        const g = L.haeufigkeitGesamt(H().u, H().m);
        const alle = L.werteAusHaeufigkeit(H().werte, g);
        assert.equal(L.summe(alle), 136);
        assert.ok(Math.abs(L.durchschnittAusHaeufigkeit(H().werte, g) - 136 / 9) < 1e-9);
        assert.equal(L.auf1Stelle(L.durchschnittAusHaeufigkeit(H().werte, g)), 15.1);
        assert.equal(Number.isInteger(L.durchschnittAusHaeufigkeit(H().werte, g)), false);
      });
      it("der Durchschnitt aller ist nicht das Mittel der Teamdurchschnitte (14 und 16 geben 15)", () => {
        const g = L.haeufigkeitGesamt(H().u, H().m);
        assert.notEqual(L.durchschnittAusHaeufigkeit(H().werte, g), (14 + 16) / 2);
      });
      it("häufigster Wert ist 16 und nicht der Durchschnitt", () => {
        const g = L.haeufigkeitGesamt(H().u, H().m);
        assert.equal(L.haeufigsterWert(L.werteAusHaeufigkeit(H().werte, g)), 16);
        assert.notEqual(16, L.auf1Stelle(L.durchschnittAusHaeufigkeit(H().werte, g)));
      });
      it("ungültige Angaben geben null", () => {
        assert.equal(L.durchschnittAusHaeufigkeit([12, 13], [0, 0]), null);
        assert.equal(L.durchschnittAusHaeufigkeit([12, 13], [1]), null);
        assert.equal(L.durchschnittAusHaeufigkeit(null, [1]), null);
        assert.equal(L.werteAusHaeufigkeit([12, 13], [1]), null);
        assert.equal(L.haeufigkeitGesamt([1, 2], [1]), null);
        assert.equal(L.summeHaeufigkeit(null), null);
      });
    });

    describe("Gleichgewichtspunkt (Wippe)", () => {
      const g = () => L.haeufigkeitGesamt(L.HAEUFIGKEIT.u, L.HAEUFIGKEIT.m);
      it("Moment am Durchschnitt ist 0, links davon positiv (rechts schwerer), rechts davon negativ", () => {
        const w = L.HAEUFIGKEIT.werte;
        assert.ok(Math.abs(L.gleichgewichtsmoment(w, g(), 136 / 9)) < 1e-9);
        assert.ok(L.gleichgewichtsmoment(w, g(), 14) > 0);
        assert.ok(L.gleichgewichtsmoment(w, g(), 16) < 0);
      });
      it("nächster Wert zum Gleichgewicht ist 15", () => {
        assert.equal(L.gleichgewichtNaechster(L.HAEUFIGKEIT.werte, g()), 15);
      });
      it("ungültige Angaben geben null", () => {
        assert.equal(L.gleichgewichtNaechster([], []), null);
        assert.equal(L.gleichgewichtsmoment([12], [1, 2], 12), null);
      });
    });

    describe("Antwortzahlen der Etappe Tabelle", () => {
      it("TABELLE_ANZAHL_OPTIONEN: 9 genau einmal, nicht am Rand, mit 7 (Spalten) und 136 (Summe) als Fehler", () => {
        const i = L.TABELLE_ANZAHL_OPTIONEN.indexOf(9);
        assert.equal(L.TABELLE_ANZAHL_OPTIONEN.filter(x => x === 9).length, 1);
        assert.ok(i > 0 && i < L.TABELLE_ANZAHL_OPTIONEN.length - 1);
        assert.ok(L.TABELLE_ANZAHL_OPTIONEN.includes(7) && L.TABELLE_ANZAHL_OPTIONEN.includes(136));
        assert.equal(new Set(L.TABELLE_ANZAHL_OPTIONEN).size, L.TABELLE_ANZAHL_OPTIONEN.length);
      });
    });

    // Rechnungen "Summe geteilt durch Anzahl" werden als echter Bruch gezeigt (Fachdidaktik: kein "…, geteilt durch 7" als Text)
    describe("bruch (Bruchdarstellung für Rechnungen)", () => {
      it("Zähler oben, Nenner unten, mit Bruchstrich-Klassen", () => {
        const h = L.bruch(64, 4);
        assert.match(h, /<span class="bz">64<\/span>/);
        assert.match(h, /<span class="bn">4<\/span>/);
        assert.match(h, /class="bruch"/);
      });
      it("Vorlese-Text: „64 geteilt durch 4“, Malpunkt wird zu „mal“", () => {
        assert.match(L.bruch(64, 4), /aria-label="64 geteilt durch 4"/);
        assert.match(L.bruch("12·1 + 13·2", 7), /aria-label="12 mal 1 \+ 13 mal 2 geteilt durch 7"/);
        assert.match(L.bruch("4 · 14 + 5 · 16", 9), /aria-label="4 mal 14 \+ 5 mal 16 geteilt durch 9"/);
      });
      it("ist als Mathe-Element für Vorlese-Software gekennzeichnet", () => {
        assert.match(L.bruch(1, 2), /role="math"/);
      });
    });

    // Heft Wettbewerb 6 „Klassendurchschnitt“: 25 Kinder der 6a, Weite in cm
    describe("KLASSE (Heft Wettbewerb 6)", () => {
      const K = () => L.KLASSE;
      const alle = () => L.werteAusHaeufigkeit(K().werte, K().h);
      it("Werte 17 bis 28 und die Häufigkeiten aus dem Heft", () => {
        assert.deepEqual(K().werte, [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28]);
        assert.deepEqual(K().h, [3, 2, 4, 5, 0, 3, 3, 1, 3, 0, 0, 1]);
      });
      it("25 Kinder, Summe 525, Durchschnitt 21", () => {
        assert.equal(L.summeHaeufigkeit(K().h), 25);
        assert.equal(L.summe(alle()), 525);
        assert.equal(L.durchschnittAusHaeufigkeit(K().werte, K().h), 21);
      });
      it("der Durchschnitt 21 kommt als Wert nicht vor (0 Kinder)", () => {
        assert.equal(L.haeufigkeitVon(K().werte, K().h, 21), 0);
        assert.equal(L.haeufigkeitVon(K().werte, K().h, 20), 5);
        assert.equal(L.haeufigkeitVon(K().werte, K().h, 99), null);
      });
      it("der Durchschnitt ist weder der häufigste Wert (20) noch die Mitte von Kleinstem und Größtem (22,5)", () => {
        assert.equal(L.haeufigsterWert(alle()), 20);
        assert.equal(L.mitteMinMax(alle()), 22.5);
        assert.notEqual(L.durchschnittAusHaeufigkeit(K().werte, K().h), 20);
        assert.notEqual(L.durchschnittAusHaeufigkeit(K().werte, K().h), 22.5);
      });
    });

    describe("momentSeiten und schwerereSeite (Wippe bei Wettbewerb 6)", () => {
      const w = () => L.KLASSE.werte, h = () => L.KLASSE.h;
      it("beim Durchschnitt 21 sind beide Seiten gleich schwer (31 und 31)", () => {
        assert.deepEqual(L.momentSeiten(w(), h(), 21), { links: 31, rechts: 31 });
        assert.equal(L.schwerereSeite(w(), h(), 21), "gleich");
      });
      it("bei 20 ist rechts schwerer (17 gegen 42), bei 22 links", () => {
        assert.deepEqual(L.momentSeiten(w(), h(), 20), { links: 17, rechts: 42 });
        assert.equal(L.schwerereSeite(w(), h(), 20), "rechts");
        assert.equal(L.schwerereSeite(w(), h(), 22), "links");
      });
      it("kinderSeiten: beim Durchschnitt 21 stehen links 14 Kinder, rechts 11, und doch ist die Wippe im Gleichgewicht", () => {
        assert.deepEqual(L.kinderSeiten(w(), h(), 21), { links: 14, rechts: 11 });
        assert.deepEqual(L.kinderSeiten(w(), h(), 20), { links: 9, rechts: 11 });
        assert.equal(L.schwerereSeite(w(), h(), 21), "gleich");
        assert.equal(L.kinderSeiten([1, 2], [1], 1), null);
      });
      it("rechts minus links ist die Summe minus Wert mal Anzahl", () => {
        for (const p of [18, 20, 22, 24, 26]) {
          const m = L.momentSeiten(w(), h(), p);
          assert.equal(m.rechts - m.links, 525 - p * 25);
        }
      });
      it("ungültige Angaben geben null", () => {
        assert.equal(L.momentSeiten([1, 2], [1], 1), null);
        assert.equal(L.momentSeiten(null, [1], 1), null);
        assert.equal(L.schwerereSeite([1, 2], [1, 1], NaN), null);
      });
    });

    describe("Antwortzahlen der Etappe Klasse", () => {
      it("KLASSE_ANZAHL_OPTIONEN: 25 genau einmal, nicht am Rand, mit 12 (Spalten) und 28 (größter Wert) als Fehler", () => {
        const o = L.KLASSE_ANZAHL_OPTIONEN;
        const i = o.indexOf(25);
        assert.equal(o.filter(x => x === 25).length, 1);
        assert.ok(i > 0 && i < o.length - 1);
        assert.ok(o.includes(12) && o.includes(28));
        assert.equal(new Set(o).size, o.length);
        assert.ok(!o.includes(525), "die Summe darf nicht als Antwort auftauchen (Spoiler)");
      });
      it("KLASSE_SCHAETZ_OPTIONEN: nie genau der Durchschnitt, aber der häufigste Wert und ein Wert nahe der Mitte sind dabei", () => {
        const o = L.KLASSE_SCHAETZ_OPTIONEN;
        assert.ok(!o.includes(21));
        assert.ok(o.includes(20) && o.includes(22));
        assert.ok(o.some(x => x < 21) && o.some(x => x > 21));
        assert.ok(o.every(x => L.KLASSE.werte.includes(x)));
        assert.equal(new Set(o).size, o.length);
      });
      it("KLASSE_DURCHSCHNITT_OPTIONEN: 21 einmal, nicht am Rand; 20 (häufigster Wert), 22,5 (Mitte) und 25 (Zahl der Kinder) als Fehler", () => {
        const o = L.KLASSE_DURCHSCHNITT_OPTIONEN;
        const i = o.indexOf(21);
        assert.equal(o.filter(x => x === 21).length, 1);
        assert.ok(i > 0 && i < o.length - 1);
        assert.ok(o.includes(20) && o.includes(22.5) && o.includes(25));
        assert.ok(!o.includes(525));
        assert.equal(new Set(o).size, o.length);
      });
      it("KLASSE_SUMME_OPTIONEN: 525 einmal, nicht am Rand; 500 (alle 20), 270 (jede Weite einmal) und 700 (alle 28) als Fehler", () => {
        const o = L.KLASSE_SUMME_OPTIONEN;
        const i = o.indexOf(525);
        assert.equal(o.filter(x => x === 525).length, 1);
        assert.ok(i > 0 && i < o.length - 1);
        assert.equal(L.summe(L.KLASSE.werte), 270);
        assert.ok(o.includes(500) && o.includes(270) && o.includes(700));
        assert.equal(new Set(o).size, o.length);
        assert.ok(!o.includes(21), "der Durchschnitt darf nicht als Summe auftauchen");
      });
      it("Schätzoptionen: für jede gilt, auf welcher Seite die Wippe schwerer ist (nie gleich)", () => {
        for (const p of L.KLASSE_SCHAETZ_OPTIONEN) {
          const s = L.schwerereSeite(L.KLASSE.werte, L.KLASSE.h, p);
          assert.ok(s === "links" || s === "rechts", String(p));
        }
        const seiten = new Set(L.KLASSE_SCHAETZ_OPTIONEN.map(p => L.schwerereSeite(L.KLASSE.werte, L.KLASSE.h, p)));
        assert.equal(seiten.size, 2, "beide Seiten kommen vor, die Antwort hängt vom Tipp des Kindes ab");
      });
    });

    // Lehrkraft-Option: Passwort „Arithmetik“ öffnet Sprungknöpfe zu jeder Etappe (Bequemlichkeit, kein Schutz vor Kindern,
    // das Passwort steht im Quelltext)
    describe("pruefeLehrkraftPasswort", () => {
      it("„Arithmetik“ stimmt, auch mit Leerzeichen am Rand", () => {
        assert.equal(L.pruefeLehrkraftPasswort("Arithmetik"), true);
        assert.equal(L.pruefeLehrkraftPasswort("  Arithmetik "), true);
      });
      it("falsche, leere oder ungültige Eingaben stimmen nicht", () => {
        for (const x of ["", "arithmetik", "Arithmetik1", "Arith", "Mathe", null, undefined, 123, {}]) {
          assert.equal(L.pruefeLehrkraftPasswort(x), false, String(x));
        }
      });
    });

    describe("etappeStartIndex", () => {
      const ids = ["schulfest", "schulfest", "streit", "fair", "fair", "wuerfel"];
      it("gibt die erste Station der Etappe", () => {
        assert.equal(L.etappeStartIndex(ids, "schulfest"), 0);
        assert.equal(L.etappeStartIndex(ids, "streit"), 2);
        assert.equal(L.etappeStartIndex(ids, "fair"), 3);
        assert.equal(L.etappeStartIndex(ids, "wuerfel"), 5);
      });
      it("unbekannte Etappe oder ungültige Liste gibt -1", () => {
        assert.equal(L.etappeStartIndex(ids, "seil"), -1);
        assert.equal(L.etappeStartIndex([], "fair"), -1);
        assert.equal(L.etappeStartIndex(null, "fair"), -1);
      });
    });

    describe("teamDaten", () => {
      it("findet Wasser-, Würfel- und Schnippen-Teams, sonst undefined", () => {
        assert.equal(L.teamDaten("u"), L.TEAMS.u);
        assert.equal(L.teamDaten("mw"), L.WUERFEL_TEAMS.mw);
        assert.equal(L.teamDaten("zs"), L.SCHNIPPEN_TEAMS.zs);
        assert.equal(L.teamDaten("xx"), undefined);
      });
    });

    describe("summeAusDurchschnitt und ZORRO_SUMMEN (rückwärts bei Aufgabe 3d)", () => {
      it("Ø 20 bei 5 Kindern gibt 100", () => {
        assert.equal(L.summeAusDurchschnitt(20, 5), 100);
      });
      it("ungültige Angaben geben null", () => {
        assert.equal(L.summeAusDurchschnitt(20, 0), null);
        assert.equal(L.summeAusDurchschnitt(NaN, 5), null);
        assert.equal(L.summeAusDurchschnitt(20, 2.5), null);
      });
      it("ZORRO_SUMMEN enthält 100 genau einmal, den Durchschnitt 20 als Fehler, die richtige nicht am Rand", () => {
        const i = L.ZORRO_SUMMEN.indexOf(100);
        assert.equal(L.ZORRO_SUMMEN.filter(x => x === 100).length, 1);
        assert.ok(L.ZORRO_SUMMEN.includes(20));
        assert.ok(i > 0 && i < L.ZORRO_SUMMEN.length - 1);
        assert.equal(new Set(L.ZORRO_SUMMEN).size, L.ZORRO_SUMMEN.length);
      });
    });

    describe("fehlenderWert (rückwärts: Summe = Durchschnitt mal Anzahl)", () => {
      it("ZORRO: Durchschnitt 4, 5 Kinder, vier bekannte Werte 5, 4, 5, 3 gibt 3", () => {
        assert.equal(L.fehlenderWert(4, 5, [5, 4, 5, 3]), 3);
      });
      it("0 ist erlaubt (auch das Kind mit 0 zählt)", () => {
        assert.equal(L.fehlenderWert(4, 5, [5, 5, 5, 5]), 0);
      });
      it("unmöglich: negativ, nicht ganzzahlig oder über dem Höchstwert gibt null", () => {
        assert.equal(L.fehlenderWert(4, 5, [5, 5, 5, 6]), null);
        assert.equal(L.fehlenderWert(3.5, 5, [1, 1, 1, 1]), null);
        assert.equal(L.fehlenderWert(4, 5, [1, 1, 1, 1], L.WUERFEL_MAX), null);
      });
      it("ungültige Angaben geben null", () => {
        assert.equal(L.fehlenderWert(4, 0, []), null);
        assert.equal(L.fehlenderWert(NaN, 5, [1]), null);
        assert.equal(L.fehlenderWert(4, 5, null), null);
      });
    });

    describe("ZORRO_OPTIONEN (Antwortzahlen für Olivia)", () => {
      it("enthält die richtige Zahl genau einmal und den Durchschnitt 4 als typischen Fehler", () => {
        const richtig = L.fehlenderWert(4, 5, [5, 4, 5, 3]);
        assert.equal(L.ZORRO_OPTIONEN.filter(o => o === richtig).length, 1);
        assert.ok(L.ZORRO_OPTIONEN.includes(4));
        assert.equal(new Set(L.ZORRO_OPTIONEN).size, L.ZORRO_OPTIONEN.length);
      });
      it("die richtige Zahl steht nicht an erster oder letzter Stelle", () => {
        const i = L.ZORRO_OPTIONEN.indexOf(L.fehlenderWert(4, 5, [5, 4, 5, 3]));
        assert.ok(i > 0 && i < L.ZORRO_OPTIONEN.length - 1);
      });
    });

    describe("UEBUNG_SAETZE und uebungSatz (mehrere Startmengen für die Übung)", () => {
      const heftWerte = ["15,17,12,20", "13,15,15,14,18"];
      it("mindestens 3 Sätze, je 4 Kinder, Becher zwischen 0 und 20 ml", () => {
        assert.ok(L.UEBUNG_SAETZE.length >= 3);
        for (const s of L.UEBUNG_SAETZE) {
          assert.equal(s.length, 4);
          assert.ok(s.every(w => Number.isInteger(w) && w >= 0 && w <= L.MAX_ML));
        }
      });
      it("jeder Satz hat einen ganzzahligen Ausgleichswert und ist nicht schon ausgeglichen", () => {
        for (const s of L.UEBUNG_SAETZE) {
          assert.ok(L.istGanzzahligTeilbar(s));
          assert.ok(new Set(s).size > 1);
        }
      });
      it("die Ausgleichswerte der Sätze sind alle verschieden", () => {
        const a = L.UEBUNG_SAETZE.map(s => L.ausgleichswert(s));
        assert.equal(new Set(a).size, a.length);
      });
      it("Ausgleichswert ist nie die Mitte von Minimum und Maximum, nie der Median, nie der häufigste Wert", () => {
        for (const s of L.UEBUNG_SAETZE) {
          const a = L.ausgleichswert(s);
          const sortiert = [...s].sort((x, y) => x - y);
          const median = (sortiert[1] + sortiert[2]) / 2;
          assert.notEqual(a, L.mitteMinMax(s), `Mitte bei ${s}`);
          assert.notEqual(a, median, `Median bei ${s}`);
          assert.notEqual(a, L.haeufigsterWert(s), `häufigster Wert bei ${s}`);
        }
      });
      it("kein Satz ist ein Heft-Team und kein Ausgleichswert ist 15 oder 16", () => {
        for (const s of L.UEBUNG_SAETZE) {
          assert.ok(!heftWerte.includes(s.join(",")));
          assert.ok(![15, 16].includes(L.ausgleichswert(s)));
        }
      });
      it("uebungSatz(i) wiederholt sich der Reihe nach und gibt eine Kopie", () => {
        const n = L.UEBUNG_SAETZE.length;
        assert.deepEqual(L.uebungSatz(0), L.UEBUNG_SAETZE[0]);
        assert.deepEqual(L.uebungSatz(n), L.UEBUNG_SAETZE[0]);
        assert.deepEqual(L.uebungSatz(n + 1), L.UEBUNG_SAETZE[1]);
        const k = L.uebungSatz(0);
        k[0] = 99;
        assert.notEqual(L.UEBUNG_SAETZE[0][0], 99);
      });
      it("uebungSatz: ungültiger Index fällt auf den ersten Satz", () => {
        assert.deepEqual(L.uebungSatz(-1), L.UEBUNG_SAETZE[0]);
        assert.deepEqual(L.uebungSatz(NaN), L.UEBUNG_SAETZE[0]);
      });
      it("der Start der Schätzung ist kein Ausgleichswert eines Satzes", () => {
        for (const s of L.UEBUNG_SAETZE) assert.notEqual(L.ausgleichswert(s), L.UEBUNG_START_SCHAETZUNG);
      });
    });

    // Vermutung vom Schulfest ("Wer hat wohl gewonnen?") mit dem fairen Ergebnis vergleichen
    describe("vermutungAuswertung", () => {
      const u = [15, 17, 12, 20], m = [13, 15, 15, 14, 18];
      it("Unicorns vermutet (0): richtig, denn die Unicorns gewinnen fair", () => {
        assert.equal(L.vermutungAuswertung(0, u, m), "richtig");
      });
      it("Mathe-Asse vermutet (1): falsch", () => {
        assert.equal(L.vermutungAuswertung(1, u, m), "falsch");
      });
      it("nicht sicher (2): unsicher, weder richtig noch falsch", () => {
        assert.equal(L.vermutungAuswertung(2, u, m), "unsicher");
      });
      it("Gleichstand (Aufgabe 2): eine Team-Vermutung ist weder richtig noch falsch -> gleich", () => {
        const a = [4, 4, 3, 1], b = [3, 2, 4, 1, 5];
        assert.equal(L.vermutungAuswertung(0, a, b), "gleich");
        assert.equal(L.vermutungAuswertung(1, a, b), "gleich");
        assert.equal(L.vermutungAuswertung(2, a, b), "unsicher");
      });
      it("Reihenfolge der Teams: Mathe-Asse als Team A, Vermutung 0 ist dann falsch", () => {
        assert.equal(L.vermutungAuswertung(0, m, u), "falsch");
        assert.equal(L.vermutungAuswertung(1, m, u), "richtig");
      });
      it("keine Vermutung, ungültiger Index oder leeres Team gibt null", () => {
        assert.equal(L.vermutungAuswertung(undefined, u, m), null);
        assert.equal(L.vermutungAuswertung(3, u, m), null);
        assert.equal(L.vermutungAuswertung(-1, u, m), null);
        assert.equal(L.vermutungAuswertung(0.5, u, m), null);
        assert.equal(L.vermutungAuswertung(0, [], m), null);
        assert.equal(L.vermutungAuswertung(2, u, []), null);
      });
    });

    // Schätzstation: Antwortzahlen und Art der Schätzung (aus den Teamwerten, nicht fest verdrahtet)
    describe("schaetzOptionen und schaetzArt", () => {
      const u = [15, 17, 12, 20], m = [13, 15, 15, 14, 18], z = [14, 9, 17, 11, 9];
      const alleTeams = { u, m, z };
      it("Unicorns: [12, 13, 16, 20] (13 = 64 durch 5 statt durch 4 geteilt, gerundet)", () => {
        assert.deepEqual(L.schaetzOptionen(u), [12, 13, 16, 20]);
      });
      it("Mathe-Asse: [13, 15, 18, 19] (19 = 75 durch 4 statt durch 5 geteilt, gerundet)", () => {
        assert.deepEqual(L.schaetzOptionen(m), [13, 15, 18, 19]);
      });
      it("Unicorns: die richtige Zahl ist auch die Mitte, aber ein Ablenker mit falscher Anzahl ist dabei", () => {
        const o = L.schaetzOptionen(u);
        assert.ok(o.some((x) => L.schaetzArt(u, x) === "falscheAnzahl"));
      });
      it("ZORRO: enthält 12, 17, 9 und die Zahl für die falsche Anzahl (15)", () => {
        const o = L.schaetzOptionen(z);
        for (const x of [12, 17, 9, 15]) assert.ok(o.includes(x), `fehlt ${x}`);
        assert.equal(o.length, 4);
      });
      it("jedes Team: genau 4 verschiedene ganze Zahlen, aufsteigend, 0 bis 20", () => {
        for (const [k, w] of Object.entries(alleTeams)) {
          const o = L.schaetzOptionen(w);
          assert.equal(o.length, 4, k);
          assert.equal(new Set(o).size, 4, k);
          assert.deepEqual(o, [...o].sort((a, b) => a - b), k);
          assert.ok(o.every((x) => Number.isInteger(x) && x >= 0 && x <= L.MAX_ML), k);
        }
      });
      it("jedes Team: richtige Zahl, höchster und niedrigster Wert sind dabei", () => {
        for (const [k, w] of Object.entries(alleTeams)) {
          const o = L.schaetzOptionen(w);
          for (const x of [L.ausgleichswert(w), Math.max(...w), Math.min(...w)]) assert.ok(o.includes(x), `${k}: ${x}`);
        }
      });
      it("nicht ganzzahliger Ausgleichswert und leere Liste geben []", () => {
        assert.deepEqual(L.schaetzOptionen([1, 2]), []);
        assert.deepEqual(L.schaetzOptionen([]), []);
      });
      it("Eingabe wird nicht verändert", () => {
        const w = [15, 17, 12, 20];
        L.schaetzOptionen(w);
        assert.deepEqual(w, [15, 17, 12, 20]);
      });
      it("Art: Unicorns 16 richtig, 20 höchster, 12 niedrigster, 13 falsche Anzahl (64 : 5 gerundet), 14 andere", () => {
        assert.equal(L.schaetzArt(u, 16), "richtig");
        assert.equal(L.schaetzArt(u, 20), "hoechster");
        assert.equal(L.schaetzArt(u, 12), "niedrigster");
        assert.equal(L.schaetzArt(u, 13), "falscheAnzahl");
        assert.equal(L.schaetzArt(u, 14), "andere");
      });
      it("Art: Mathe-Asse 19 ist falsche Anzahl (75 : 4 gerundet)", () => {
        assert.equal(L.schaetzArt(m, 19), "falscheAnzahl");
      });
      it("Art: Mathe-Asse 15 richtig, auch wenn es der häufigste Wert ist; 18 höchster; 13 niedrigster", () => {
        assert.equal(L.schaetzArt(m, 15), "richtig");
        assert.equal(L.schaetzArt(m, 18), "hoechster");
        assert.equal(L.schaetzArt(m, 13), "niedrigster");
      });
      it("Art: ZORRO 12 richtig, 9 häufigster, 13 Mitte, 15 falsche Anzahl, 17 höchster", () => {
        assert.equal(L.schaetzArt(z, 12), "richtig");
        assert.equal(L.schaetzArt(z, 9), "haeufigster");
        assert.equal(L.schaetzArt(z, 13), "mitte");
        assert.equal(L.schaetzArt(z, 15), "falscheAnzahl");
        assert.equal(L.schaetzArt(z, 17), "hoechster");
      });
      it("Art: Zahl und leere Liste ungültig gibt null", () => {
        assert.equal(L.schaetzArt([], 5), null);
        assert.equal(L.schaetzArt(u, null), null);
        assert.equal(L.schaetzArt(u, undefined), null);
      });
      it("jede Antwort aus schaetzOptionen hat eine Art (kein null)", () => {
        for (const [k, w] of Object.entries(alleTeams)) {
          for (const x of L.schaetzOptionen(w)) assert.notEqual(L.schaetzArt(w, x), null, `${k}: ${x}`);
        }
      });
    });

    // Teamdaten aus dem Heft (Wettbewerb 1, Wasser). ZORRO hat hier ausgedachte Wasserwerte.
    describe("TEAMS", () => {
      it("kennt u, m und z", () => {
        assert.deepEqual(Object.keys(L.TEAMS).sort(), ["m", "u", "z"]);
      });
      it("Unicorns: 15, 17, 12, 20 mit Ausgleichswert 16", () => {
        assert.deepEqual(L.TEAMS.u.start, [15, 17, 12, 20]);
        assert.equal(L.TEAMS.u.name, "Unicorns");
        assert.equal(L.ausgleichswert(L.TEAMS.u.start), 16);
      });
      it("Mathe-Asse: 13, 15, 15, 14, 18 mit Ausgleichswert 15", () => {
        assert.deepEqual(L.TEAMS.m.start, [13, 15, 15, 14, 18]);
        assert.equal(L.TEAMS.m.name, "Mathe-Asse");
        assert.equal(L.ausgleichswert(L.TEAMS.m.start), 15);
      });
      it("ZORRO: Summe 60, Ausgleichswert 12", () => {
        assert.equal(L.TEAMS.z.name, "ZORRO");
        assert.equal(L.summe(L.TEAMS.z.start), 60);
        assert.equal(L.ausgleichswert(L.TEAMS.z.start), 12);
      });
      it("Heft-Namen: Unicorns Marla, Andi, Hakan, Francy; Mathe-Asse Harald, Sarah, Monika, Chris, Flo", () => {
        assert.deepEqual(L.TEAMS.u.namen, ["Marla", "Andi", "Hakan", "Francy"]);
        assert.deepEqual(L.TEAMS.m.namen, ["Harald", "Sarah", "Monika", "Chris", "Flo"]);
        assert.deepEqual(L.TEAMS.z.namen, ["Zoran", "Otto", "Riva", "Renée", "Olivia"]);
      });
      it("jedes Team: gleich viele Namen wie Werte, alle Werte 0 bis 20 (Becher max. 20 ml)", () => {
        for (const [k, t] of Object.entries(L.TEAMS)) {
          assert.equal(t.namen.length, t.start.length, `Team ${k}`);
          assert.ok(t.start.every((w) => Number.isInteger(w) && w >= 0 && w <= L.MAX_ML), `Team ${k}`);
        }
      });
      it("jedes Team hat ein eigenes Symbol (Unterscheidung nicht nur über Farbe)", () => {
        const symbole = Object.values(L.TEAMS).map((t) => t.symbol);
        assert.ok(symbole.every((s) => typeof s === "string" && s.length > 0));
        assert.equal(new Set(symbole).size, symbole.length);
      });
    });

    // Hilfen für die Rückmeldung bei Fehlvorstellungen (LZ6): häufigster Wert, Mitte
    describe("haeufigsterWert und mitteMinMax", () => {
      it("ZORRO: häufigster Wert 9, Mitte 13", () => {
        assert.equal(L.haeufigsterWert([14, 9, 17, 11, 9]), 9);
        assert.equal(L.mitteMinMax([14, 9, 17, 11, 9]), 13);
      });
      it("Mathe-Asse: häufigster Wert 15, Mitte 15,5", () => {
        assert.equal(L.haeufigsterWert([13, 15, 15, 14, 18]), 15);
        assert.equal(L.mitteMinMax([13, 15, 15, 14, 18]), 15.5);
      });
      it("Unicorns: kein häufigster Wert (alle verschieden), Mitte 16", () => {
        assert.equal(L.haeufigsterWert([15, 17, 12, 20]), null);
        assert.equal(L.mitteMinMax([15, 17, 12, 20]), 16);
      });
      it("Gleichstand beim häufigsten Wert gibt null", () => {
        assert.equal(L.haeufigsterWert([1, 1, 2, 2]), null);
      });
      it("leere Liste gibt null", () => {
        assert.equal(L.haeufigsterWert([]), null);
        assert.equal(L.mitteMinMax([]), null);
      });
      it("Eingabe wird nicht verändert", () => {
        const w = [3, 1, 2];
        L.mitteMinMax(w); L.haeufigsterWert(w);
        assert.deepEqual(w, [3, 1, 2]);
      });
    });

    // Etappen der Lernpfad-Geschichte (Leiste oben): Reihenfolge, Status, Sichtbarkeit
    describe("ETAPPEN, etappenStatus und sichtbareEtappen", () => {
      const ids = ["fair", "wort", "sieger"];
      it("ETAPPEN: elf Etappen in der Reihenfolge des Ablaufplans, mit Name und Symbol", () => {
        assert.deepEqual(L.ETAPPEN.map((e) => e.id),
          ["schulfest", "streit", "fair", "wort", "sieger", "ueben", "wuerfel", "schnippen", "seil", "tabelle", "klasse"]);
        assert.ok(L.ETAPPEN.every((e) => e.name && e.symbol));
      });
      it("ETAPPEN: Namen und Ids sind eindeutig", () => {
        assert.equal(new Set(L.ETAPPEN.map((e) => e.id)).size, L.ETAPPEN.length);
        assert.equal(new Set(L.ETAPPEN.map((e) => e.name)).size, L.ETAPPEN.length);
      });
      it("Status: davor fertig, aktuelle aktiv, danach offen", () => {
        assert.deepEqual(L.etappenStatus(ids, "wort"), ["fertig", "aktiv", "offen"]);
      });
      it("Status: erste Etappe, nichts fertig", () => {
        assert.deepEqual(L.etappenStatus(ids, "fair"), ["aktiv", "offen", "offen"]);
      });
      it("Status: Zwischenseite (pause) zählt die aktuelle Etappe als fertig", () => {
        assert.deepEqual(L.etappenStatus(ids, "wort", true), ["fertig", "fertig", "offen"]);
      });
      it("Status: unbekannte Etappe: alles offen, kein Absturz", () => {
        assert.deepEqual(L.etappenStatus(ids, "gibtsnicht"), ["offen", "offen", "offen"]);
        assert.deepEqual(L.etappenStatus(ids, undefined), ["offen", "offen", "offen"]);
      });
      it("Status: leere Liste gibt leere Liste", () => {
        assert.deepEqual(L.etappenStatus([], "fair"), []);
      });
      it("sichtbare Etappen: nur die mit Stationen, in ETAPPEN-Reihenfolge, ohne Doppelte", () => {
        assert.deepEqual(L.sichtbareEtappen(["sieger", "fair", "fair", "sieger", "fair"]), ["fair", "sieger"]);
      });
      it("sichtbare Etappen: unbekannte Ids werden ignoriert, leere Liste gibt leere Liste", () => {
        assert.deepEqual(L.sichtbareEtappen(["fair", "quatsch"]), ["fair"]);
        assert.deepEqual(L.sichtbareEtappen([]), []);
      });
      it("die Leiste springt nie rückwärts: Status folgt der Reihenfolge", () => {
        const sicht = L.sichtbareEtappen(["fair", "fair", "sieger", "sieger"]);
        const rang = { fertig: 0, aktiv: 1, offen: 2 };
        for (const aktuell of sicht) {
          const s = L.etappenStatus(sicht, aktuell).map((z) => rang[z]);
          assert.deepEqual(s, [...s].sort((a, b) => a - b), `aktuell ${aktuell}`);
        }
      });
    });

    // Umgießen von einem Becher in den anderen (Waage am Lernpfad-Anfang)
    describe("umgiessen", () => {
      it("[14, 6] von 0 gibt [13, 7]", () => {
        assert.deepEqual(L.umgiessen([14, 6], 0), [13, 7]);
      });
      it("von 1 gießt in die andere Richtung", () => {
        assert.deepEqual(L.umgiessen([14, 6], 1), [15, 5]);
      });
      it("Summe bleibt 20 nach mehreren Schritten", () => {
        let w = [14, 6];
        for (let i = 0; i < 3; i++) w = L.umgiessen(w, 0);
        w = L.umgiessen(w, 1);
        assert.equal(L.summe(w), 20);
      });
      it("aus leerem Becher geht nichts (null)", () => {
        assert.equal(L.umgiessen([0, 10], 0), null);
      });
      it("Ziel würde über 20 ml steigen (null)", () => {
        assert.equal(L.umgiessen([5, 20], 0), null);
      });
      it("Eingabe wird nicht verändert", () => {
        const w = [14, 6];
        L.umgiessen(w, 0);
        assert.deepEqual(w, [14, 6]);
      });
      it("ungültiger Index gibt null", () => {
        assert.equal(L.umgiessen([14, 6], 2), null);
        assert.equal(L.umgiessen([14, 6], -1), null);
      });
      it("Array-Länge ungleich 2 gibt null", () => {
        assert.equal(L.umgiessen([14], 0), null);
        assert.equal(L.umgiessen([14, 6, 4], 0), null);
        assert.equal(L.umgiessen([], 0), null);
      });
      it("viermal von 0 gibt [10, 10], Waage steht gerade", () => {
        let w = [14, 6];
        for (let i = 0; i < 4; i++) w = L.umgiessen(w, 0);
        assert.deepEqual(w, [10, 10]);
        assert.equal(L.waageNeigung(w[0], w[1]), 0);
      });
    });
  });
} else {
  describe(
    "MatheWelt index.html",
    { skip: "index.html fehlt oder hat noch keinen LOGIC-Block (siehe START-PROMPT.md, Schritt 1)" },
    () => {
      it("Logik-Tests", () => {});
    }
  );
}
