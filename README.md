# Hoare Lab

Interaktive Lernseite zum Hoare-Kalkül für das erste Studienjahr Informatik (Vorlesung *Programmierung*, RWTH Aachen) – auf Deutsch und Englisch.

Interactive study site for Hoare logic in the first year of computer science (*Programmierung* lecture, RWTH Aachen) – in German and English.

## Inhalt / Contents

Aufbau: **Erstes Jahr** (Startseite) → **Programmierung** (Modulübersicht) → Seiten zu **Java**, **Haskell**, **Prolog** und zum **Hoare-Kalkül**, dazu Übungen und Klausur-Simulation.

- **Java, Haskell, Prolog:** Entstehung und Problem, Entwicklung, Einsatz heute, Kapitel der Vorlesung, erstes Beispiel.
- **Bäume:** warum Bäume wichtig sind, Begriffe (antippbarer Baum), Durchläufe Schritt für Schritt, Spielwiesen für Suchbaum, AVL-Baum und Max-Heap, derselbe Baum in Java/Haskell/Prolog, das gemeinsame „Rezept“ aller Baum-Methoden (fünf Methoden nebeneinander, gleiche Teile in gleicher Farbe, dazu eine eigene Methode zusammensetzen und testen), die vollständige Klasse Baum mit den Namen der Vorlesung (Knoten, wert, links, rechts, wurzel: Durchläufe, Suchen, Einfügen rekursiv und iterativ, Löschen mit drei Fällen; mit javac getestet), Java Schritt für Schritt (aktive Zeile, Aufrufstapel und Baum in einer Animation; insert mit Kästchen und Pfeilen, richtige und fehlerhafte Version), 17 generierte Übungen in vier Stufen (Grundlagen, Suchbäume, Programmieren, AVL/Heaps/Rot-Schwarz/Beweise) mit Prüfung, typischen Fehlern und Lösung Schritt für Schritt; dazu Lückentext, Parsons-Aufgabe (Zeilen ordnen) und „Finde den Fehler“ für Java.
- **Klassenhierarchie:** die Klausuraufgabe zu Vererbung (Teil a: Klassendiagramm aus einem Text entwerfen, Teil b: Methode mit instanceof und Cast). Notation der Klausur mit antippbarem Diagramm und Java daneben, Signalwörter im Aufgabentext, abstrakte Klasse gegen Interface, ein Rezept in sieben Schritten mit wachsendem Diagramm, Teil b mit den vier typischen Fehlern; fünf Übungen (Satz → Baustein, Hierarchie entwerfen mit live gezeichnetem Diagramm und Fehlerdiagnose, Java-Kopf, Teil b als Lückentext, Fehler finden). Eigene Szenarien; der ganze Java-Code ist mit javac geprüft.
- **Hausaufgaben mit Lösung:** Übungsblatt 6 (HA 3 Rekursion/binäre Suche, HA 5 MinMaxTree) mit Aufgaben sinngemäß, Lösung Schritt für Schritt und kommentiertem, getestetem Java-Code; Selbstkontrolle für die Tabelle in 3a, Rechner für die binäre Suche (gleiche double-Arithmetik wie Java), Abbildung 2 als Minimax-Schritte und TicTacToe gegen die Lösung – mit mitlaufendem Code daneben: Aufbau des Codes (Spielschleife, unfold, makeMove, score) und jede Runde Zeile für Zeile, das Brett folgt der Animation.
- **Täglich:** fünf kurze Aufgaben pro Tag mit Wiederholung nach dem Leitner-Prinzip (1, 3, 7, 14 Tage); Themen Hoare, Java, Haskell, Prolog, ab Woche 8 Bäume („Was liefert diese Java-Methode für diesen Baum?“, mit derselben Animation wie auf der Bäume-Seite) und ab Woche 9 Klassenhierarchie (Satz → Baustein, Java-Kopf zu einem Kasten). Jede offene Aufgabe lässt sich mit „Thema tauschen“ gegen eine Aufgabe zu einem frei gewählten Thema tauschen, auch zu einem, das laut Plan noch nicht dran war.
- **Hoare-Kalkül:** Motivation, Geschichte, die sieben Regeln, Rückwärts-Rechner für die Zuweisungsregel, Invarianten-Tracer, Terminierung, Spickzettel.
- **Übungen (11):** geführte Aufgaben mit gegebener oder selbst zu findender Schleifeninvariante, dazu if/else und Arrays. Ein Prüfer testet Invarianten automatisch und zeigt Gegenbeispiele.
- **Klausur:** Übersicht mit vier Trainings: Hoare-Simulation (Zeitlimit, Punkte) sowie Klausur-Training für Java, Haskell und Prolog. Prolog-Programmieraufgaben testet ein eingebautes Mini-Prolog, Haskell-Typen werden bis auf Umbenennung der Typvariablen verglichen.

## Aufbau / Structure

- `index.html` – die fertige Seite (eine Datei, ohne Abhängigkeiten außer Google Fonts).
- `src/` – Quelltexte: `src.html` (Markup, CSS und alle Seiteninhalte), `core.js` (Parser, Auswertung, Prüfer), `langengines.js` (Mini-Prolog, Haskell-Typvergleich), `lx.js` (Klausur-Training der Sprachen), `wiki.js` (Wikipedia-Links für Fachbegriffe), `exercises.js` und `exercises2.js` (Aufgaben), `app.js` (Oberfläche), `trees.js` (Bäume: Datenstrukturen, Zeichnungen, Spielwiesen), `trcode.js` (Bäume: Code-Blöcke mit Kommentar-Schalter), `trex.js` (Bäume: Übungen), `trjava.js` (Bäume in Java: Rezept, Klasse Baum, Code-und-Baum-Animation, Speicherbild, Schreibübungen 3.4–3.6), `kh.js` (Klassenhierarchie: Szenarien, Diagramm-Layout und SVG in Klausur-Notation, Übungen 6.1–6.5), `hw.js` (Hausaufgaben mit Lösung), `anim.js` (animierter Ablauf für Schleifen und Rekursion).
- Neu bauen / rebuild: `cd src && python3 build.py`

Unabhängige Lernhilfe, kein offizielles Angebot der RWTH Aachen.
