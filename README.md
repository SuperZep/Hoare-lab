# Hoare Lab

Interaktive Lernseite zum Hoare-Kalkül für das erste Studienjahr Informatik (Vorlesung *Programmierung*, RWTH Aachen) – auf Deutsch und Englisch.

Interactive study site for Hoare logic in the first year of computer science (*Programmierung* lecture, RWTH Aachen) – in German and English.

## Inhalt / Contents

Aufbau: **Erstes Jahr** (Startseite) → **Programmierung** (Modulübersicht) → Seiten zu **Java**, **Haskell**, **Prolog** und zum **Hoare-Kalkül**, dazu Übungen und Klausur-Simulation.

- **Java, Haskell, Prolog:** Entstehung und Problem, Entwicklung, Einsatz heute, Kapitel der Vorlesung, erstes Beispiel.
- **Bäume:** warum Bäume wichtig sind, Begriffe (antippbarer Baum), Durchläufe Schritt für Schritt, Spielwiesen für Suchbaum, AVL-Baum und Max-Heap, derselbe Baum in Java/Haskell/Prolog, Java Schritt für Schritt (aktive Zeile, Aufrufstapel und Baum in einer Animation; insert mit Kästchen und Pfeilen, richtige und fehlerhafte Version), 17 generierte Übungen in vier Stufen (Grundlagen, Suchbäume, Programmieren, AVL/Heaps/Rot-Schwarz/Beweise) mit Prüfung, typischen Fehlern und Lösung Schritt für Schritt; dazu Lückentext, Parsons-Aufgabe (Zeilen ordnen) und „Finde den Fehler“ für Java.
- **Hausaufgaben mit Lösung:** Übungsblatt 6 (HA 3 Rekursion/binäre Suche, HA 5 MinMaxTree) mit Aufgaben sinngemäß, Lösung Schritt für Schritt und kommentiertem, getestetem Java-Code; Selbstkontrolle für die Tabelle in 3a, Rechner für die binäre Suche (gleiche double-Arithmetik wie Java), Abbildung 2 als Minimax-Schritte und TicTacToe gegen die Lösung.
- **Hoare-Kalkül:** Motivation, Geschichte, die sieben Regeln, Rückwärts-Rechner für die Zuweisungsregel, Invarianten-Tracer, Terminierung, Spickzettel.
- **Übungen (11):** geführte Aufgaben mit gegebener oder selbst zu findender Schleifeninvariante, dazu if/else und Arrays. Ein Prüfer testet Invarianten automatisch und zeigt Gegenbeispiele.
- **Klausur:** Übersicht mit vier Trainings: Hoare-Simulation (Zeitlimit, Punkte) sowie Klausur-Training für Java, Haskell und Prolog. Prolog-Programmieraufgaben testet ein eingebautes Mini-Prolog, Haskell-Typen werden bis auf Umbenennung der Typvariablen verglichen.

## Aufbau / Structure

- `index.html` – die fertige Seite (eine Datei, ohne Abhängigkeiten außer Google Fonts).
- `src/` – Quelltexte: `src.html` (Markup, CSS und alle Seiteninhalte), `core.js` (Parser, Auswertung, Prüfer), `langengines.js` (Mini-Prolog, Haskell-Typvergleich), `lx.js` (Klausur-Training der Sprachen), `wiki.js` (Wikipedia-Links für Fachbegriffe), `exercises.js` und `exercises2.js` (Aufgaben), `app.js` (Oberfläche), `trees.js` (Bäume: Datenstrukturen, Zeichnungen, Spielwiesen), `trcode.js` (Bäume: Code-Blöcke mit Kommentar-Schalter), `trex.js` (Bäume: Übungen), `trjava.js` (Bäume in Java: Code-und-Baum-Animation, Speicherbild, Schreibübungen 3.4–3.6), `hw.js` (Hausaufgaben mit Lösung), `anim.js` (animierter Ablauf für Schleifen und Rekursion).
- Neu bauen / rebuild: `cd src && python3 build.py`

Unabhängige Lernhilfe, kein offizielles Angebot der RWTH Aachen.
