/* ================= Klassenhierarchie: scenarios, diagram engine, page, exercises ================= */
/* Notation as in the Programmierung exams (Giesl): a box with name, attributes, methods; "-" private, "+" any other
   visibility; one arrow type from subclass to superclass or interface; another arrow for "uses an object of type". */

/* ---------- scenarios (own tasks in the style of the exam, not exam questions) ----------
   text: sentences [M, tag]; tags: abs (abstract superclass), sub (subclass), conc (superclass stays concrete),
         iface (interface for an ability), attr (attribute), arr (array attribute + uses arrow)
   items: n name, k kind (class | abstract | interface), up direct superclass / interfaces, why (reason for the kind)
   attrs: [type, name, class]; meths: [signature, class]; traps: wrong arrow 'A>B' → explanation
   b: part b) as a cloze: code lines with {0}, {1} … gaps; gaps: [correct, wrong options with explanation] */
const KH_SC = [
{ id: 'stream', worked: 1, title: M('Streamingdienst', 'Streaming service'),
  text: [
    [M('Jeder Inhalt eines Streamingdienstes ist ein Film oder eine Serie.', 'Every item of content on a streaming service is a film or a series.'), 'abs'],
    [M('Jeder Inhalt hat einen Titel und ein Erscheinungsjahr.', 'Every item of content has a title and a year of release.'), 'attr'],
    [M('Bei Filmen ist die Dauer in Minuten interessant.', 'For films, the length in minutes matters.'), 'attr'],
    [M('Dokumentarfilme sind spezielle Filme.', 'Documentaries are special films.'), 'sub'],
    [M('Für Dokumentarfilme wird ein Thema gespeichert (Text).', 'For documentaries a topic is stored (text).'), 'attr'],
    [M('Es gibt auch Filme, die keine Dokumentarfilme sind.', 'There are also films that are not documentaries.'), 'conc'],
    [M('Eine Serie besteht aus beliebig vielen Episoden.', 'A series consists of any number of episodes.'), 'arr'],
    [M('Jede Episode hat eine Nummer und eine Dauer in Minuten.', 'Every episode has a number and a length in minutes.'), 'attr'],
    [M('Filme und Episoden kann man herunterladen. Dafür haben sie die Methoden void herunterladen() und int getGroesse(), die die Größe in Megabyte liefert.', 'Films and episodes can be downloaded. For this they have the methods void herunterladen() and int getGroesse(), which returns the size in megabytes.'), 'iface']
  ],
  items: [
    { n: 'Inhalt', k: 'abstract', up: [], why: M('„Jeder Inhalt ist ein Film oder eine Serie“: Es gibt keine Objekte, die nur Inhalt sind. Also abstract.', '“Every item is a film or a series”: there are no objects that are just content. So abstract.') },
    { n: 'Herunterladbar', k: 'interface', up: [], why: M('Herunterladen können Filme und Episoden. Eine Episode ist kein Inhalt, Film hat schon die Oberklasse Inhalt. Eine gemeinsame Fähigkeit quer zur Hierarchie wird ein Interface.', 'Films and episodes can be downloaded. An episode is not content, and Film already has the superclass Inhalt. A shared ability across the hierarchy becomes an interface.') },
    { n: 'Film', k: 'class', up: ['Inhalt', 'Herunterladbar'], why: M('Es gibt Filme, die keine Dokumentarfilme sind. Film braucht also eigene Objekte und ist nicht abstract.', 'There are films that are not documentaries. So Film needs objects of its own and is not abstract.') },
    { n: 'Serie', k: 'class', up: ['Inhalt'], why: M('Eine Serie ist ein konkreter Inhalt ohne weitere Unterarten.', 'A series is a concrete kind of content with no further subtypes.') },
    { n: 'Dokumentarfilm', k: 'class', up: ['Film'], why: M('„Dokumentarfilme sind spezielle Filme“: Unterklasse von Film.', '“Documentaries are special films”: a subclass of Film.') },
    { n: 'Episode', k: 'class', up: ['Herunterladbar'], why: M('Eine Episode ist kein Inhalt (man kann sie nicht allein anbieten), aber herunterladbar.', 'An episode is not content (it is not offered on its own), but it can be downloaded.') }
  ],
  attrs: [['String', 'titel', 'Inhalt'], ['int', 'jahr', 'Inhalt'], ['int', 'dauer', 'Film'], ['String', 'thema', 'Dokumentarfilm'], ['Episode[]', 'episoden', 'Serie'], ['int', 'nummer', 'Episode'], ['int', 'dauer', 'Episode']],
  meths: [['void herunterladen()', 'Herunterladbar'], ['int getGroesse()', 'Herunterladbar']],
  traps: { 'Serie>Episode': M('Eine Serie ist keine Episode, sie besteht aus Episoden. „Besteht aus beliebig vielen“ wird ein Attribut Episode[] mit benutzt-Pfeil.', 'A series is not an episode, it consists of episodes. “Consists of any number of” becomes an attribute Episode[] with a uses arrow.'),
           'Episode>Inhalt': M('Episoden werden nicht einzeln angeboten; der Text nennt nur Filme und Serien als Inhalte.', 'Episodes are not offered on their own; the text names only films and series as content.'),
           'Inhalt>Herunterladbar': M('Dann wären auch Serien herunterladbar. Der Text nennt nur Filme und Episoden.', 'Then series would be downloadable too. The text names only films and episodes.') },
  b: { sig: 'public static int speicherBedarf(Inhalt[] inhalte)',
    task: M('Schreiben Sie eine Methode, die zurückgibt, wie viel Speicher alle herunterladbaren Inhalte im Array brauchen. Bei einer Serie zählen alle ihre Episoden. Gehen Sie davon aus, dass es passende Selektoren gibt (getEpisoden()).', 'Write a method that returns how much storage all downloadable items in the array need. For a series, all its episodes count. Assume suitable selectors exist (getEpisoden()).'),
    code: ['public static int speicherBedarf(Inhalt[] inhalte) {', '  int summe = 0;', '  for (Inhalt i : inhalte) {', '    if (i {0}) {', '      summe = summe + {1};', '    }', '    if (i instanceof Serie) {', '      for (Episode e : {2}) {', '        summe = summe + {3};', '      }', '    }', '  }', '  return summe;', '}'],
    gaps: [
      ['instanceof Herunterladbar', ['instanceof Film', M('Dann zählt nur, was ein Film ist. Herunterladbar könnten auch andere Klassen sein; mit dem Interface ist die Methode auch für spätere Klassen richtig.', 'Then only films count. Other classes could be downloadable too; with the interface the method stays correct for later classes.')], ['== Herunterladbar', M('Mit == vergleicht man Werte oder Referenzen, keine Typen. Den Typ prüft instanceof.', '== compares values or references, not types. instanceof checks the type.')]],
      ['((Herunterladbar) i).getGroesse()', ['i.getGroesse()', M('Der statische Typ von i ist Inhalt, und Inhalt hat keine Methode getGroesse(). Der Compiler lehnt das ab; erst der Cast macht die Methode sichtbar.', 'The static type of i is Inhalt, and Inhalt has no method getGroesse(). The compiler rejects this; only the cast makes the method visible.')], ['(Herunterladbar) i.getGroesse()', M('Der Punkt bindet stärker als der Cast: Hier würde das Ergebnis von i.getGroesse() gecastet. Es fehlen Klammern um den Cast.', 'The dot binds more tightly than the cast: this would cast the result of i.getGroesse(). Brackets around the cast are missing.')]],
      ['((Serie) i).getEpisoden()', ['i.getEpisoden()', M('i hat den statischen Typ Inhalt; getEpisoden() gibt es nur in Serie. Ohne Cast übersetzt das nicht.', 'i has the static type Inhalt; getEpisoden() exists only in Serie. Without a cast it does not compile.')], ['((Serie) i).episoden', M('Das Attribut episoden ist private (Datenkapselung). Von außen geht der Zugriff nur über den Selektor.', 'The attribute episoden is private (encapsulation). From outside, access goes only through the selector.')]],
      ['e.getGroesse()', ['e.groesse', M('Es gibt kein Attribut groesse, nur die Methode getGroesse() aus dem Interface.', 'There is no attribute groesse, only the method getGroesse() from the interface.')], ['Episode.getGroesse()', M('getGroesse() ist eine Objektmethode, keine static-Methode. Man ruft sie auf einem Objekt auf: e.getGroesse().', 'getGroesse() is an instance method, not a static one. You call it on an object: e.getGroesse().')]]
    ] } },
{ id: 'bib', title: M('Bibliothek', 'Library'),
  text: [
    [M('Jedes Medium in der Bibliothek ist ein Buch, eine DVD oder eine Zeitschrift.', 'Every medium in the library is a book, a DVD or a magazine.'), 'abs'],
    [M('Jedes Medium hat einen Titel und ein Erscheinungsjahr.', 'Every medium has a title and a year of publication.'), 'attr'],
    [M('Bei Büchern ist die Seitenzahl interessant, bei DVDs die Laufzeit in Minuten.', 'For books the number of pages matters, for DVDs the running time in minutes.'), 'attr'],
    [M('Zeitschriften haben eine Ausgabennummer.', 'Magazines have an issue number.'), 'attr'],
    [M('Bücher, DVDs und Laptops können ausgeliehen werden. Dafür haben sie die Methoden void ausleihen(String leser) und boolean istVerfuegbar().', 'Books, DVDs and laptops can be borrowed. For this they have the methods void ausleihen(String leser) and boolean istVerfuegbar().'), 'iface'],
    [M('Laptops sind keine Medien; bei ihnen ist nur die Inventarnummer interessant.', 'Laptops are not media; for them only the inventory number matters.'), 'attr'],
    [M('Ein Regal hat eine Nummer und enthält beliebig viele Medien.', 'A shelf has a number and holds any number of media.'), 'arr']
  ],
  items: [
    { n: 'Medium', k: 'abstract', up: [], why: M('„Jedes Medium ist ein Buch, eine DVD oder eine Zeitschrift“: Es gibt keine Objekte, die nur Medium sind. Also abstract.', '“Every medium is a book, a DVD or a magazine”: there are no objects that are just a medium. So abstract.') },
    { n: 'Ausleihbar', k: 'interface', up: [], why: M('Ausleihen können Bücher, DVDs und Laptops. Laptops sind keine Medien, und Buch hat schon die Oberklasse Medium. Die gemeinsame Fähigkeit wird ein Interface.', 'Books, DVDs and laptops can be borrowed. Laptops are not media, and Buch already has the superclass Medium. The shared ability becomes an interface.') },
    { n: 'Buch', k: 'class', up: ['Medium', 'Ausleihbar'], why: M('Ein Buch ist ein konkretes Medium; es gibt Buch-Objekte.', 'A book is a concrete medium; there are book objects.') },
    { n: 'DVD', k: 'class', up: ['Medium', 'Ausleihbar'], why: M('Eine DVD ist ein konkretes Medium.', 'A DVD is a concrete medium.') },
    { n: 'Zeitschrift', k: 'class', up: ['Medium'], why: M('Eine Zeitschrift ist ein konkretes Medium, aber nicht ausleihbar.', 'A magazine is a concrete medium, but it cannot be borrowed.') },
    { n: 'Laptop', k: 'class', up: ['Ausleihbar'], why: M('Laptops sind eigene Objekte, aber keine Medien.', 'Laptops are objects of their own, but not media.') },
    { n: 'Regal', k: 'class', up: [], why: M('Ein Regal ist ein eigenes Ding mit Nummer. Es steht in keiner „ist ein“-Beziehung.', 'A shelf is a thing of its own with a number. It is in no “is a” relation.') }
  ],
  attrs: [['String', 'titel', 'Medium'], ['int', 'jahr', 'Medium'], ['int', 'seiten', 'Buch'], ['int', 'laufzeit', 'DVD'], ['int', 'ausgabe', 'Zeitschrift'], ['int', 'inventarNr', 'Laptop'], ['int', 'nummer', 'Regal'], ['Medium[]', 'medien', 'Regal']],
  meths: [['void ausleihen(String leser)', 'Ausleihbar'], ['boolean istVerfuegbar()', 'Ausleihbar']],
  traps: { 'Regal>Medium': M('Ein Regal ist kein Medium, es enthält Medien. „Enthält beliebig viele“ wird ein Attribut Medium[] mit benutzt-Pfeil, kein Vererbungspfeil.', 'A shelf is not a medium, it holds media. “Holds any number of” becomes an attribute Medium[] with a uses arrow, not an inheritance arrow.'),
           'Laptop>Medium': M('Der Text sagt ausdrücklich: Laptops sind keine Medien. Sonst hätten Laptops auch Titel und Erscheinungsjahr.', 'The text says explicitly: laptops are not media. Otherwise laptops would have a title and a year too.'),
           'Zeitschrift>Ausleihbar': M('Zeitschriften kann man laut Text nicht ausleihen.', 'According to the text, magazines cannot be borrowed.'),
           'Medium>Ausleihbar': M('Dann wären auch Zeitschriften ausleihbar. Der Text nennt nur Bücher, DVDs und Laptops.', 'Then magazines could be borrowed too. The text names only books, DVDs and laptops.') },
  b: { sig: 'public static int zaehleVerfuegbar(Medium[] medien)',
    task: M('Schreiben Sie eine Methode, die zählt, wie viele Medien im Array ausleihbar und gerade verfügbar sind.', 'Write a method that counts how many media in the array can be borrowed and are currently available.'),
    code: ['public static int zaehleVerfuegbar(Medium[] medien) {', '  int anzahl = 0;', '  for (Medium m : medien) {', '    if (m {0} && {1}) {', '      anzahl++;', '    }', '  }', '  return {2};', '}'],
    gaps: [
      ['instanceof Ausleihbar', ['instanceof Buch', M('Dann zählen DVDs nicht mit, obwohl man sie auch ausleihen kann. Prüfe auf das Interface, nicht auf eine einzelne Klasse.', 'Then DVDs are not counted, although they can be borrowed too. Check for the interface, not for a single class.')], ['instanceof Medium', M('Jedes Element des Arrays ist ein Medium; diese Prüfung ist immer wahr und sagt nichts über das Ausleihen.', 'Every element of the array is a medium; this check is always true and says nothing about borrowing.')]],
      ['((Ausleihbar) m).istVerfuegbar()', ['m.istVerfuegbar()', M('Der statische Typ von m ist Medium, und Medium hat keine Methode istVerfuegbar(). Ohne Cast übersetzt das nicht.', 'The static type of m is Medium, and Medium has no method istVerfuegbar(). Without a cast it does not compile.')], ['(Ausleihbar m).istVerfuegbar()', M('So sieht ein Cast nicht aus: Der Zieltyp steht allein in Klammern vor dem Ausdruck, (Ausleihbar) m, und das Ganze noch einmal in Klammern.', 'That is not how a cast looks: the target type stands alone in brackets before the expression, (Ausleihbar) m, and the whole thing in brackets again.')]],
      ['anzahl', ['medien.length', M('Das ist die Größe des Arrays, nicht die Zahl der verfügbaren Medien.', 'That is the size of the array, not the number of available media.')], ['anzahl > 0', M('Die Methode liefert int, anzahl > 0 ist aber ein boolean. Das übersetzt nicht; zurückgegeben wird die Zahl selbst.', 'The method returns int, but anzahl > 0 is a boolean. That does not compile; the number itself is returned.')]]
    ] } },
{ id: 'zoo', title: M('Zoo', 'Zoo'),
  text: [
    [M('Jedes Tier im Zoo ist ein Säugetier, ein Vogel oder ein Fisch.', 'Every animal in the zoo is a mammal, a bird or a fish.'), 'abs'],
    [M('Jedes Tier hat einen Namen und ein Alter in Jahren.', 'Every animal has a name and an age in years.'), 'attr'],
    [M('Bei Säugetieren ist die Tragzeit in Tagen interessant, bei Vögeln die Flügelspannweite in Metern (Kommazahl).', 'For mammals the gestation period in days matters, for birds the wingspan in metres (a decimal number).'), 'attr'],
    [M('Bei Fischen wird gespeichert, ob sie im Salzwasser leben.', 'For fish it is stored whether they live in salt water.'), 'attr'],
    [M('Pinguine sind spezielle Vögel, Delfine sind spezielle Säugetiere.', 'Penguins are special birds, dolphins are special mammals.'), 'sub'],
    [M('Es gibt auch Vögel und Säugetiere, die weder Pinguine noch Delfine sind.', 'There are also birds and mammals that are neither penguins nor dolphins.'), 'conc'],
    [M('Fische, Pinguine und Delfine können schwimmen. Sie haben die Methoden void schwimmen() und int getTauchtiefe(), die die größte Tauchtiefe in Metern liefert.', 'Fish, penguins and dolphins can swim. They have the methods void schwimmen() and int getTauchtiefe(), which returns the greatest diving depth in metres.'), 'iface'],
    [M('Ein Gehege hat eine Fläche in Quadratmetern (Kommazahl) und beliebig viele Tiere.', 'An enclosure has an area in square metres (a decimal number) and any number of animals.'), 'arr']
  ],
  items: [
    { n: 'Tier', k: 'abstract', up: [], why: M('„Jedes Tier ist ein Säugetier, ein Vogel oder ein Fisch“: keine Objekte, die nur Tier sind. Also abstract.', '“Every animal is a mammal, a bird or a fish”: no objects that are just an animal. So abstract.') },
    { n: 'Schwimmfaehig', k: 'interface', up: [], why: M('Schwimmen können Fische, Pinguine und Delfine: drei verschiedene Zweige der Hierarchie. Pinguin hat schon die Oberklasse Vogel, Delfin die Oberklasse Saeugetier. Also ein Interface.', 'Fish, penguins and dolphins can swim: three different branches of the hierarchy. Pinguin already has the superclass Vogel, Delfin the superclass Saeugetier. So an interface.') },
    { n: 'Saeugetier', k: 'class', up: ['Tier'], why: M('Es gibt Säugetiere, die keine Delfine sind. Saeugetier braucht eigene Objekte, also nicht abstract.', 'There are mammals that are not dolphins. Saeugetier needs objects of its own, so not abstract.') },
    { n: 'Vogel', k: 'class', up: ['Tier'], why: M('Es gibt Vögel, die keine Pinguine sind. Also nicht abstract.', 'There are birds that are not penguins. So not abstract.') },
    { n: 'Fisch', k: 'class', up: ['Tier', 'Schwimmfaehig'], why: M('Ein Fisch ist ein konkretes Tier.', 'A fish is a concrete animal.') },
    { n: 'Pinguin', k: 'class', up: ['Vogel', 'Schwimmfaehig'], why: M('„Pinguine sind spezielle Vögel“: Unterklasse von Vogel.', '“Penguins are special birds”: a subclass of Vogel.') },
    { n: 'Delfin', k: 'class', up: ['Saeugetier', 'Schwimmfaehig'], why: M('„Delfine sind spezielle Säugetiere“: Unterklasse von Saeugetier.', '“Dolphins are special mammals”: a subclass of Saeugetier.') },
    { n: 'Gehege', k: 'class', up: [], why: M('Ein Gehege ist kein Tier, es enthält Tiere.', 'An enclosure is not an animal, it contains animals.') }
  ],
  attrs: [['String', 'name', 'Tier'], ['int', 'alter', 'Tier'], ['int', 'tragzeit', 'Saeugetier'], ['double', 'spannweite', 'Vogel'], ['boolean', 'salzwasser', 'Fisch'], ['double', 'flaeche', 'Gehege'], ['Tier[]', 'tiere', 'Gehege']],
  meths: [['void schwimmen()', 'Schwimmfaehig'], ['int getTauchtiefe()', 'Schwimmfaehig']],
  traps: { 'Gehege>Tier': M('Ein Gehege ist kein Tier, es enthält Tiere: Attribut Tier[] mit benutzt-Pfeil.', 'An enclosure is not an animal, it contains animals: an attribute Tier[] with a uses arrow.'),
           'Vogel>Schwimmfaehig': M('Nicht alle Vögel schwimmen. Nur Pinguine bekommen den Pfeil zum Interface.', 'Not all birds swim. Only Pinguin gets the arrow to the interface.'),
           'Saeugetier>Schwimmfaehig': M('Nicht alle Säugetiere schwimmen. Nur Delfine bekommen den Pfeil zum Interface.', 'Not all mammals swim. Only Delfin gets the arrow to the interface.'),
           'Tier>Schwimmfaehig': M('Dann könnte jedes Tier schwimmen. Der Text nennt nur Fische, Pinguine und Delfine.', 'Then every animal could swim. The text names only fish, penguins and dolphins.'),
           'Pinguin>Fisch': M('Ein Pinguin ist ein Vogel, kein Fisch. Gemeinsam ist beiden nur das Schwimmen: dafür gibt es das Interface.', 'A penguin is a bird, not a fish. All they share is swimming: that is what the interface is for.') },
  b: { sig: 'public static int maxTauchtiefe(Tier[] tiere)',
    task: M('Schreiben Sie eine Methode, die die größte Tauchtiefe aller schwimmfähigen Tiere im Array zurückgibt, oder 0, wenn keines schwimmen kann.', 'Write a method that returns the greatest diving depth of all animals in the array that can swim, or 0 if none of them can.'),
    code: ['public static int maxTauchtiefe(Tier[] tiere) {', '  int max = 0;', '  for (Tier t : tiere) {', '    if ({0}) {', '      int tiefe = {1};', '      if ({2}) {', '        max = tiefe;', '      }', '    }', '  }', '  return max;', '}'],
    gaps: [
      ['t instanceof Schwimmfaehig', ['t instanceof Fisch', M('Dann fehlen Pinguine und Delfine, die auch schwimmen.', 'Then penguins and dolphins are missing, although they swim too.')], ['t.instanceof(Schwimmfaehig)', M('instanceof ist ein Operator, keine Methode: t instanceof Schwimmfaehig.', 'instanceof is an operator, not a method: t instanceof Schwimmfaehig.')]],
      ['((Schwimmfaehig) t).getTauchtiefe()', ['t.getTauchtiefe()', M('Der statische Typ von t ist Tier; Tier kennt getTauchtiefe() nicht. Erst nach dem Cast auf Schwimmfaehig ist die Methode sichtbar.', 'The static type of t is Tier; Tier does not know getTauchtiefe(). Only after the cast to Schwimmfaehig is the method visible.')], ['new Schwimmfaehig().getTauchtiefe()', M('Von einem Interface kann man keine Objekte erzeugen, und gemeint ist ja das Tier t.', 'You cannot create objects of an interface, and what is meant is the animal t anyway.')]],
      ['tiefe > max', ['tiefe < max', M('Damit merkst du dir die kleinere Tiefe; gesucht ist die größte.', 'This keeps the smaller depth; the greatest one is wanted.')], ['max > tiefe', M('Das ist dieselbe Bedingung wie tiefe < max: Sie sucht das Minimum.', 'That is the same condition as tiefe < max: it looks for the minimum.')]]
    ] } },
{ id: 'home', title: M('Smart Home', 'Smart home'),
  text: [
    [M('Jedes Gerät in einer Wohnung ist eine Lampe, ein Thermostat, ein Lautsprecher oder ein Rauchmelder.', 'Every device in a flat is a lamp, a thermostat, a speaker or a smoke detector.'), 'abs'],
    [M('Jedes Gerät hat eine Seriennummer (Text) und den Namen des Raums, in dem es steht.', 'Every device has a serial number (text) and the name of the room it is in.'), 'attr'],
    [M('Lampen haben eine Helligkeit in Prozent, Lautsprecher eine Lautstärke (ganze Zahl).', 'Lamps have a brightness in per cent, speakers a volume (a whole number).'), 'attr'],
    [M('Ein Thermostat speichert die gewünschte Temperatur als Kommazahl, ein Rauchmelder, ob gerade Alarm ist.', 'A thermostat stores the desired temperature as a decimal number, a smoke detector whether there is an alarm right now.'), 'attr'],
    [M('Lampen und Thermostate lassen sich nach Zeitplan steuern. Sie haben die Methoden void planen(int uhrzeit) und int naechsterTermin().', 'Lamps and thermostats can be controlled by a schedule. They have the methods void planen(int uhrzeit) and int naechsterTermin().'), 'iface'],
    [M('Thermostate und Rauchmelder messen etwas. Sie haben die Methode double messen().', 'Thermostats and smoke detectors measure something. They have the method double messen().'), 'iface'],
    [M('Eine Wohnung hat eine Adresse und beliebig viele Geräte.', 'A flat has an address and any number of devices.'), 'arr']
  ],
  items: [
    { n: 'Geraet', k: 'abstract', up: [], why: M('„Jedes Gerät ist eine Lampe, ein Thermostat …“: keine Objekte, die nur Geraet sind. Also abstract.', '“Every device is a lamp, a thermostat …”: no objects that are just a device. So abstract.') },
    { n: 'Planbar', k: 'interface', up: [], why: M('Nach Zeitplan steuern lassen sich nur Lampen und Thermostate, nicht alle Geräte. Eine Fähigkeit nur einiger Unterklassen: Interface.', 'Only lamps and thermostats can be scheduled, not all devices. An ability of only some subclasses: interface.') },
    { n: 'Messend', k: 'interface', up: [], why: M('Messen können Thermostate und Rauchmelder. Ein Thermostat ist zugleich planbar: Er braucht zwei Fähigkeiten, aber Java erlaubt nur eine Oberklasse. Also zwei Interfaces.', 'Thermostats and smoke detectors measure. A thermostat can also be scheduled: it needs two abilities, but Java allows only one superclass. So two interfaces.') },
    { n: 'Lampe', k: 'class', up: ['Geraet', 'Planbar'], why: M('Eine Lampe ist ein konkretes Gerät.', 'A lamp is a concrete device.') },
    { n: 'Thermostat', k: 'class', up: ['Geraet', 'Planbar', 'Messend'], why: M('Ein Thermostat ist ein konkretes Gerät mit zwei Fähigkeiten.', 'A thermostat is a concrete device with two abilities.') },
    { n: 'Lautsprecher', k: 'class', up: ['Geraet'], why: M('Ein Lautsprecher ist ein konkretes Gerät ohne besondere Fähigkeit.', 'A speaker is a concrete device with no special ability.') },
    { n: 'Rauchmelder', k: 'class', up: ['Geraet', 'Messend'], why: M('Ein Rauchmelder ist ein konkretes Gerät, das misst.', 'A smoke detector is a concrete device that measures.') },
    { n: 'Wohnung', k: 'class', up: [], why: M('Eine Wohnung ist kein Gerät, sie enthält Geräte.', 'A flat is not a device, it contains devices.') }
  ],
  attrs: [['String', 'seriennr', 'Geraet'], ['String', 'raum', 'Geraet'], ['int', 'helligkeit', 'Lampe'], ['int', 'lautstaerke', 'Lautsprecher'], ['double', 'solltemperatur', 'Thermostat'], ['boolean', 'alarm', 'Rauchmelder'], ['String', 'adresse', 'Wohnung'], ['Geraet[]', 'geraete', 'Wohnung']],
  meths: [['void planen(int uhrzeit)', 'Planbar'], ['int naechsterTermin()', 'Planbar'], ['double messen()', 'Messend']],
  traps: { 'Wohnung>Geraet': M('Eine Wohnung ist kein Gerät, sie hat Geräte: Attribut Geraet[] mit benutzt-Pfeil.', 'A flat is not a device, it has devices: an attribute Geraet[] with a uses arrow.'),
           'Geraet>Planbar': M('Dann wären auch Lautsprecher und Rauchmelder planbar. Der Text nennt nur Lampen und Thermostate.', 'Then speakers and smoke detectors could be scheduled too. The text names only lamps and thermostats.'),
           'Geraet>Messend': M('Dann würden auch Lampen und Lautsprecher messen. Der Text nennt nur Thermostate und Rauchmelder.', 'Then lamps and speakers would measure too. The text names only thermostats and smoke detectors.'),
           'Planbar>Messend': M('Planen und Messen sind getrennte Fähigkeiten: Lampen planen, messen aber nicht.', 'Scheduling and measuring are separate abilities: lamps can be scheduled but do not measure.'),
           'Messend>Planbar': M('Planen und Messen sind getrennte Fähigkeiten: Rauchmelder messen, lassen sich aber nicht planen.', 'Scheduling and measuring are separate abilities: smoke detectors measure but cannot be scheduled.') },
  b: { sig: 'public static void nachtPlanen(Geraet[] geraete)',
    task: M('Schreiben Sie eine Methode, die jedes planbare Gerät ohne Termin auf 22 Uhr plant. naechsterTermin() liefert −1, wenn noch kein Termin geplant ist.', 'Write a method that schedules every schedulable device without an appointment for 10 pm (22). naechsterTermin() returns −1 if nothing is scheduled yet.'),
    code: ['public static void nachtPlanen(Geraet[] geraete) {', '  for (Geraet g : geraete) {', '    if (g {0}) {', '      Planbar p = {1};', '      if ({2}) {', '        {3};', '      }', '    }', '  }', '}'],
    gaps: [
      ['instanceof Planbar', ['instanceof Lampe', M('Dann werden Thermostate vergessen, obwohl sie auch planbar sind.', 'Then thermostats are forgotten, although they can be scheduled too.')], ['instanceof Geraet', M('Jedes Element ist ein Geraet; die Prüfung ist immer wahr. Gesucht sind die planbaren Geräte.', 'Every element is a Geraet; the check is always true. The schedulable devices are wanted.')]],
      ['(Planbar) g', ['g', M('Der statische Typ von g ist Geraet. Ein Geraet darf man nicht ohne Cast einer Planbar-Variable zuweisen; der Compiler lehnt das ab.', 'The static type of g is Geraet. A Geraet cannot be assigned to a Planbar variable without a cast; the compiler rejects it.')], ['new Planbar()', M('Von einem Interface kann man keine Objekte erzeugen. Gemeint ist das vorhandene Gerät g.', 'You cannot create objects of an interface. What is meant is the existing device g.')]],
      ['p.naechsterTermin() == -1', ['p.naechsterTermin() == 22', M('Gesucht sind Geräte ohne Termin, und das zeigt der Wert −1 an.', 'The devices without an appointment are wanted, and the value −1 indicates that.')], ['g.naechsterTermin() == -1', M('g hat den statischen Typ Geraet; naechsterTermin() gibt es nur in Planbar. Nimm die Variable p.', 'g has the static type Geraet; naechsterTermin() exists only in Planbar. Use the variable p.')]],
      ['p.planen(22)', ['Planbar.planen(22)', M('planen ist eine Objektmethode und braucht ein Objekt: p.planen(22).', 'planen is an instance method and needs an object: p.planen(22).')], ['p.naechsterTermin() = 22', M('Einem Methodenaufruf kann man nichts zuweisen. Geplant wird mit planen(22).', 'You cannot assign to a method call. Scheduling is done with planen(22).')]]
    ] } },
{ id: 'uni', title: M('Hochschule', 'University'),
  text: [
    [M('Jede Person an der Hochschule ist ein Student oder ein Angestellter.', 'Every person at the university is a student or an employee.'), 'abs'],
    [M('Jede Person hat einen Vornamen, einen Nachnamen und ein Geburtsjahr.', 'Every person has a first name, a last name and a year of birth.'), 'attr'],
    [M('Studenten haben eine Matrikelnummer, Angestellte eine Personalnummer.', 'Students have a matriculation number, employees a staff number.'), 'attr'],
    [M('Professoren sind spezielle Angestellte.', 'Professors are special employees.'), 'sub'],
    [M('Für Professoren wird der Name ihres Lehrstuhls gespeichert.', 'For professors the name of their chair is stored.'), 'attr'],
    [M('Es gibt auch Angestellte, die keine Professoren sind, etwa in der Verwaltung.', 'There are also employees who are not professors, for example in administration.'), 'conc'],
    [M('Tutoren sind spezielle Studenten.', 'Tutors are special students.'), 'sub'],
    [M('Die meisten Studenten sind aber keine Tutoren.', 'Most students, however, are not tutors.'), 'conc'],
    [M('Professoren und Tutoren unterrichten. Wer unterrichtet, hat die Methoden void unterrichten(Kurs k) und int getLehrstunden().', 'Professors and tutors teach. Whoever teaches has the methods void unterrichten(Kurs k) and int getLehrstunden().'), 'iface'],
    [M('Ein Kurs hat einen Titel und beliebig viele teilnehmende Studenten.', 'A course has a title and any number of participating students.'), 'arr']
  ],
  items: [
    { n: 'Person', k: 'abstract', up: [], why: M('„Jede Person ist ein Student oder ein Angestellter“: keine Objekte, die nur Person sind. Also abstract.', '“Every person is a student or an employee”: no objects that are just a person. So abstract.') },
    { n: 'Lehrend', k: 'interface', up: [], why: M('Unterrichten Professoren (Angestellte) und Tutoren (Studenten). Ein Tutor ist schon ein Student und kann nicht zusätzlich von Angestellter erben: Java erlaubt nur eine Oberklasse. Also ein Interface.', 'Professors (employees) and tutors (students) teach. A tutor is already a student and cannot also inherit from Angestellter: Java allows only one superclass. So an interface.') },
    { n: 'Student', k: 'class', up: ['Person'], why: M('Die meisten Studenten sind keine Tutoren: Student braucht eigene Objekte, also nicht abstract.', 'Most students are not tutors: Student needs objects of its own, so not abstract.') },
    { n: 'Angestellter', k: 'class', up: ['Person'], why: M('Es gibt Angestellte, die keine Professoren sind. Also nicht abstract.', 'There are employees who are not professors. So not abstract.') },
    { n: 'Tutor', k: 'class', up: ['Student', 'Lehrend'], why: M('„Tutoren sind spezielle Studenten“: Unterklasse von Student.', '“Tutors are special students”: a subclass of Student.') },
    { n: 'Professor', k: 'class', up: ['Angestellter', 'Lehrend'], why: M('„Professoren sind spezielle Angestellte“: Unterklasse von Angestellter.', '“Professors are special employees”: a subclass of Angestellter.') },
    { n: 'Kurs', k: 'class', up: [], why: M('Ein Kurs ist keine Person, er hat Teilnehmer.', 'A course is not a person, it has participants.') }
  ],
  attrs: [['String', 'vorname', 'Person'], ['String', 'nachname', 'Person'], ['int', 'geburtsjahr', 'Person'], ['int', 'matrikelnr', 'Student'], ['int', 'personalnr', 'Angestellter'], ['String', 'lehrstuhl', 'Professor'], ['String', 'titel', 'Kurs'], ['Student[]', 'teilnehmer', 'Kurs']],
  meths: [['void unterrichten(Kurs k)', 'Lehrend'], ['int getLehrstunden()', 'Lehrend']],
  traps: { 'Tutor>Angestellter': M('Ein Tutor ist schon ein spezieller Student. Java erlaubt nur eine Oberklasse; das gemeinsame Unterrichten wird ein Interface.', 'A tutor is already a special student. Java allows only one superclass; the shared teaching becomes an interface.'),
           'Professor>Tutor': M('Ein Professor ist kein Tutor. Gemeinsam ist beiden nur das Unterrichten: dafür das Interface.', 'A professor is not a tutor. All they share is teaching: that is what the interface is for.'),
           'Tutor>Professor': M('Ein Tutor ist kein Professor (er hat keinen Lehrstuhl). Gemeinsam ist nur das Unterrichten.', 'A tutor is not a professor (he has no chair). All they share is teaching.'),
           'Kurs>Student': M('Ein Kurs ist kein Student, er hat Studenten: Attribut Student[] mit benutzt-Pfeil.', 'A course is not a student, it has students: an attribute Student[] with a uses arrow.'),
           'Angestellter>Lehrend': M('Nicht alle Angestellten unterrichten, etwa in der Verwaltung. Nur Professor bekommt den Pfeil.', 'Not all employees teach, for example in administration. Only Professor gets the arrow.'),
           'Student>Lehrend': M('Die meisten Studenten unterrichten nicht. Nur Tutor bekommt den Pfeil.', 'Most students do not teach. Only Tutor gets the arrow.') },
  b: { sig: 'public static int lehrstunden(Person[] personen)',
    task: M('Schreiben Sie eine Methode, die die Lehrstunden aller unterrichtenden Personen im Array zusammenzählt.', 'Write a method that adds up the teaching hours of all teaching persons in the array.'),
    code: ['public static int lehrstunden(Person[] personen) {', '  int summe = 0;', '  for (Person p : personen) {', '    if ({0}) {', '      Lehrend l = {1};', '      summe = summe + {2};', '    }', '  }', '  return summe;', '}'],
    gaps: [
      ['p instanceof Lehrend', ['p instanceof Professor', M('Dann fehlen die Tutoren, die auch unterrichten.', 'Then the tutors are missing, who teach too.')], ['p instanceof Angestellter', M('Nicht jeder Angestellte unterrichtet, und Tutoren sind keine Angestellten.', 'Not every employee teaches, and tutors are not employees.')]],
      ['(Lehrend) p', ['p', M('p hat den statischen Typ Person. Eine Person darf man nicht ohne Cast einer Lehrend-Variable zuweisen.', 'p has the static type Person. A Person cannot be assigned to a Lehrend variable without a cast.')], ['(Professor) p', M('Das übersetzt zwar (Professor implementiert Lehrend), aber bei einem Tutor wirft der Cast zur Laufzeit eine ClassCastException. Caste auf das Interface.', 'This compiles (Professor implements Lehrend), but for a tutor the cast throws a ClassCastException at run time. Cast to the interface.')]],
      ['l.getLehrstunden()', ['p.getLehrstunden()', M('Über p (Typ Person) ist getLehrstunden() nicht sichtbar. Nimm die Variable l vom Typ Lehrend.', 'Through p (type Person), getLehrstunden() is not visible. Use the variable l of type Lehrend.')], ['l.lehrstunden', M('Ein Attribut lehrstunden gibt es nicht (und es wäre private). Die Methode heißt getLehrstunden().', 'There is no attribute lehrstunden (and it would be private). The method is called getLehrstunden().')]]
    ] } },
{ id: 'game', title: M('Computerspiel', 'Computer game'),
  text: [
    [M('Jede Figur in einem Spiel ist ein Held oder ein Monster.', 'Every character in a game is a hero or a monster.'), 'abs'],
    [M('Jede Figur hat einen Namen und Lebenspunkte (ganze Zahl).', 'Every character has a name and hit points (a whole number).'), 'attr'],
    [M('Helden haben einen Erfahrungswert (ganze Zahl).', 'Heroes have an experience value (a whole number).'), 'attr'],
    [M('Magier sind spezielle Helden.', 'Wizards are special heroes.'), 'sub'],
    [M('Magier haben Manapunkte (ganze Zahl).', 'Wizards have mana points (a whole number).'), 'attr'],
    [M('Es gibt auch Helden, die keine Magier sind.', 'There are also heroes who are not wizards.'), 'conc'],
    [M('Jedes Monster ist ein Drache oder ein Skelett.', 'Every monster is a dragon or a skeleton.'), 'abs'],
    [M('Bei Drachen ist die Feuerkraft interessant (ganze Zahl).', 'For dragons the fire power matters (a whole number).'), 'attr'],
    [M('Drachen und Magier können fliegen. Sie haben die Methode void fliegen(int hoehe).', 'Dragons and wizards can fly. They have the method void fliegen(int hoehe).'), 'iface'],
    [M('Alles, was angegriffen werden kann, hat die Methode void schaden(int punkte). Angreifen kann man alle Figuren, aber auch Kisten.', 'Everything that can be attacked has the method void schaden(int punkte). All characters can be attacked, but so can chests.'), 'iface'],
    [M('Kisten sind keine Figuren; sie haben einen Inhalt (Text).', 'Chests are not characters; they have contents (text).'), 'attr'],
    [M('Ein Level hat eine Nummer und beliebig viele Figuren.', 'A level has a number and any number of characters.'), 'arr']
  ],
  items: [
    { n: 'Angreifbar', k: 'interface', up: [], why: M('Angreifen kann man Figuren und Kisten, und Kisten sind keine Figuren. Die gemeinsame Fähigkeit wird ein Interface.', 'Characters and chests can be attacked, and chests are not characters. The shared ability becomes an interface.') },
    { n: 'Figur', k: 'abstract', up: ['Angreifbar'], why: M('„Jede Figur ist ein Held oder ein Monster“: keine Objekte, die nur Figur sind. Also abstract. Alle Figuren sind angreifbar, deshalb geht der Pfeil von Figur selbst zum Interface.', '“Every character is a hero or a monster”: no objects that are just a character. So abstract. All characters can be attacked, so the arrow goes from Figur itself to the interface.') },
    { n: 'Kiste', k: 'class', up: ['Angreifbar'], why: M('Kisten sind eigene Objekte, keine Figuren, aber angreifbar.', 'Chests are objects of their own, not characters, but they can be attacked.') },
    { n: 'Held', k: 'class', up: ['Figur'], why: M('Es gibt Helden, die keine Magier sind: Held braucht eigene Objekte, also nicht abstract.', 'There are heroes who are not wizards: Held needs objects of its own, so not abstract.') },
    { n: 'Flugfaehig', k: 'interface', up: [], why: M('Fliegen können Drachen (Monster) und Magier (Helden): verschiedene Zweige. Also ein Interface.', 'Dragons (monsters) and wizards (heroes) can fly: different branches. So an interface.') },
    { n: 'Monster', k: 'abstract', up: ['Figur'], why: M('„Jedes Monster ist ein Drache oder ein Skelett“: keine Objekte, die nur Monster sind. Also abstract.', '“Every monster is a dragon or a skeleton”: no objects that are just a monster. So abstract.') },
    { n: 'Magier', k: 'class', up: ['Held', 'Flugfaehig'], why: M('„Magier sind spezielle Helden“: Unterklasse von Held.', '“Wizards are special heroes”: a subclass of Held.') },
    { n: 'Drache', k: 'class', up: ['Monster', 'Flugfaehig'], why: M('Ein Drache ist ein konkretes Monster.', 'A dragon is a concrete monster.') },
    { n: 'Skelett', k: 'class', up: ['Monster'], why: M('Ein Skelett ist ein konkretes Monster, das nicht fliegt.', 'A skeleton is a concrete monster that does not fly.') },
    { n: 'Level', k: 'class', up: [], why: M('Ein Level ist keine Figur, es enthält Figuren.', 'A level is not a character, it contains characters.') }
  ],
  attrs: [['String', 'name', 'Figur'], ['int', 'leben', 'Figur'], ['int', 'erfahrung', 'Held'], ['int', 'mana', 'Magier'], ['int', 'feuerkraft', 'Drache'], ['String', 'inhalt', 'Kiste'], ['int', 'nummer', 'Level'], ['Figur[]', 'figuren', 'Level']],
  meths: [['void schaden(int punkte)', 'Angreifbar'], ['void fliegen(int hoehe)', 'Flugfaehig']],
  traps: { 'Kiste>Figur': M('Der Text sagt: Kisten sind keine Figuren. Sonst hätten Kisten auch Namen und Lebenspunkte.', 'The text says: chests are not characters. Otherwise chests would have names and hit points too.'),
           'Level>Figur': M('Ein Level ist keine Figur, es enthält Figuren: Attribut Figur[] mit benutzt-Pfeil.', 'A level is not a character, it contains characters: an attribute Figur[] with a uses arrow.'),
           'Held>Flugfaehig': M('Nicht alle Helden fliegen, nur Magier.', 'Not all heroes fly, only wizards.'),
           'Monster>Flugfaehig': M('Nicht alle Monster fliegen: Skelette nicht.', 'Not all monsters fly: skeletons do not.'),
           'Held>Angreifbar': M('Nicht falsch gedacht, aber überflüssig: Held erbt über Figur schon das Interface Angreifbar.', 'Not wrong as an idea, but redundant: Held already gets the interface Angreifbar through Figur.'),
           'Monster>Angreifbar': M('Überflüssig: Monster erbt über Figur schon das Interface Angreifbar.', 'Redundant: Monster already gets the interface Angreifbar through Figur.'),
           'Magier>Drache': M('Ein Magier ist kein Drache. Gemeinsam ist nur das Fliegen: dafür das Interface.', 'A wizard is not a dragon. All they share is flying: that is what the interface is for.'),
           'Drache>Magier': M('Ein Drache ist kein Magier. Gemeinsam ist nur das Fliegen: dafür das Interface.', 'A dragon is not a wizard. All they share is flying: that is what the interface is for.') },
  b: { sig: 'public static void erdbeben(Angreifbar[] ziele)',
    task: M('Ein Erdbeben fügt jedem Ziel im Array 10 Schadenspunkte zu, außer allem, was fliegen kann. Schreiben Sie die Methode.', 'An earthquake deals 10 damage points to every target in the array, except to everything that can fly. Write the method.'),
    code: ['public static void erdbeben(Angreifbar[] ziele) {', '  for (Angreifbar z : ziele) {', '    if ({0}) {', '      {1};', '    }', '  }', '}'],
    gaps: [
      ['!(z instanceof Flugfaehig)', ['!z instanceof Flugfaehig', M('Das ! bindet stärker als instanceof: Hier würde !z berechnet, und ! geht nur auf boolean. Klammern um den instanceof-Ausdruck.', 'The ! binds more tightly than instanceof: this would compute !z, and ! works only on boolean. Put brackets around the instanceof expression.')], ['!(z instanceof Drache)', M('Dann bekommen Magier Schaden, obwohl sie fliegen können. Prüfe auf die Fähigkeit, nicht auf eine Klasse.', 'Then wizards take damage although they can fly. Check for the ability, not for one class.')], ['z instanceof Flugfaehig', M('Genau umgekehrt: Diese Bedingung trifft nur die fliegenden Ziele.', 'Exactly the other way round: this condition hits only the flying targets.')]],
      ['z.schaden(10)', ['((Figur) z).schaden(10)', M('Unnötiger Cast, und bei einer Kiste falsch: Eine Kiste ist keine Figur, das gibt zur Laufzeit eine ClassCastException. z hat schon den Typ Angreifbar.', 'An unnecessary cast, and wrong for a chest: a chest is not a character, so this gives a ClassCastException at run time. z already has the type Angreifbar.')], ['Angreifbar.schaden(10)', M('schaden ist eine Objektmethode des Interfaces; man ruft sie auf dem Ziel z auf.', 'schaden is an instance method of the interface; you call it on the target z.')]]
    ] } }
];
const KH_POOL = KH_SC.filter(s => !s.worked);
const khSc = id => KH_SC.find(s => s.id === id);
const khItem = (sc, n) => sc.items.find(i => i.n === n);
const khIsIf = (sc, n) => (khItem(sc, n) || {}).k === 'interface';
/* model hierarchy helpers (on the correct solution) */
function khAnc(sc, n, seen = new Set()) { const it = khItem(sc, n); if (!it) return seen; for (const p of it.up) if (!seen.has(p)) { seen.add(p); khAnc(sc, p, seen); } return seen; }
const khDesc = (sc, n) => sc.items.filter(i => khAnc(sc, i.n).has(n)).map(i => i.n);
const khKids = (sc, n) => sc.items.filter(i => i.up.includes(n)).map(i => i.n);

/* ---------- diagram model ----------
   { boxes: [{ n, k, at: [[vis, type, name]], me: [[vis, sig]], dots, hl }], inh: [[child, parent, hl]], uses: [[from, to, hl]] } */
function khModel(sc, o = {}) {
  const show = o.kinds !== false, items = sc.items.filter(i => !o.only || o.only.includes(i.n));
  const boxes = items.map(i => ({ n: i.n, k: show ? i.k : 'class', at: [], me: [] }));
  const B = Object.fromEntries(boxes.map(b => [b.n, b]));
  if (o.attrs !== false) sc.attrs.forEach(([t, n, c]) => B[c] && B[c].at.push(['-', t, n]));
  if (o.meths !== false) sc.meths.forEach(([s, c]) => B[c] && B[c].me.push(['+', s]));
  const inh = [];
  items.forEach(i => i.up.forEach(p => { if (!B[p]) return; if (o.inh === false && !khIsIf(sc, p)) return; if (o.impl === false && khIsIf(sc, p)) return; inh.push([i.n, p]); }));
  boxes.forEach(b => { if (b.k !== 'interface' && o.dots !== false && inh.some(([c, p]) => c === b.n && khIsIf(sc, p)) ) b.dots = true; });
  return { boxes, inh, uses: khUses(boxes) };
}
/* uses arrows follow from attributes whose type is another class of the diagram */
function khUses(boxes) {
  const names = new Set(boxes.map(b => b.n)), out = [];
  boxes.forEach(b => b.at.forEach(([, t]) => { const base = t.replace(/\[\]$/, ''); if (names.has(base) && base !== b.n && !out.some(u => u[0] === b.n && u[1] === base)) out.push([b.n, base]); }));
  return out;
}

/* ---------- layout and SVG ---------- */
const KH = { fs: 12.5, cw: 7.5, lh: 17, px: 9, gx: 30, gy: 62, m: 14 };
function khSize(b) {
  const head = (b.k === 'abstract' || b.k === 'interface' || !b.k) ? 2 : 1;
  const at = b.at.map(a => `${a[0]} ${a[1]} ${a[2]}`), me = b.me.map(m => `${m[0]} ${m[1]}`).concat(b.dots ? ['+ …'] : []);
  const w = Math.max(64, ...[b.label || b.n, '«interface»', ...at, ...me].map((s, i) => (i === 1 && head === 1 ? 0 : s.length * KH.cw)).map(x => x + 2 * KH.px));
  const hh = head * KH.lh + 8, ha = Math.max(1, at.length) * KH.lh + 6, hm = Math.max(1, me.length) * KH.lh + 6;
  return { w: Math.ceil(w), h: hh + ha + hm, hh, ha, hm, atS: at, meS: me, head };
}
function khLayout(D) {
  const N = new Map();
  D.boxes.forEach((b, i) => N.set(b.n, { ...b, ...khSize(b), ord: i, par: [], kid: [] }));
  const inh = D.inh.filter(([c, p]) => N.has(c) && N.has(p) && c !== p);
  inh.forEach(([c, p]) => { if (!N.get(c).par.includes(p)) { N.get(c).par.push(p); N.get(p).kid.push(c); } });
  /* levels: longest path from the roots; cycles are cut */
  const lv = {}, act = new Set();
  const L = n => { if (n in lv) return lv[n]; if (act.has(n)) return -1; act.add(n); let v = 0; for (const p of N.get(n).par) { const x = L(p); if (x >= 0) v = Math.max(v, x + 1); } act.delete(n); return (lv[n] = v); };
  for (const n of N.keys()) L(n);
  /* roots with children move down next to their highest child (interfaces sit just above their classes) */
  for (const [n, x] of N) if (!x.par.length && x.kid.length) { const m = Math.min(...x.kid.map(k => lv[k])) - 1; if (m > lv[n]) lv[n] = m; }
  /* isolated containers sit next to the class they use */
  const iso = [...N.values()].filter(x => !x.par.length && !x.kid.length);
  const host = {};
  iso.forEach(x => { const u = D.uses.find(([f, t]) => f === x.n && N.has(t) && !iso.some(y => y.n === t)); if (u) { host[x.n] = u[1]; lv[x.n] = lv[u[1]]; } });
  const nRows = Math.max(0, ...Object.values(lv)) + 1;
  const rows = Array.from({ length: nRows }, () => []);
  /* dummy nodes for edges that span several rows */
  const segs = []; let dn = 0;
  inh.forEach(([c, p]) => {
    if (!N.get(c).par.includes(p)) return;
    let low = c;
    for (let r = lv[c] - 1; r > lv[p]; r--) { const id = '·' + (dn++); N.set(id, { n: id, dummy: 1, w: 10, h: 0, ord: N.get(c).ord, par: [], kid: [] }); lv[id] = r; segs.push([low, id, c, p]); low = id; }
    segs.push([low, p, c, p]);
  });
  const up = n => segs.filter(s => s[0] === n).map(s => s[1]), dw = n => segs.filter(s => s[1] === n).map(s => s[0]);
  for (const [n, x] of N) if (!host[n]) rows[lv[n]].push(n);
  rows.forEach(r => r.sort((a, b) => N.get(a).ord - N.get(b).ord));
  /* barycentre ordering */
  const pos = () => { const p = {}; rows.forEach(r => r.forEach((n, i) => { p[n] = i; })); return p; };
  for (let it = 0; it < 6; it++) {
    const down = it % 2 === 0;
    const seq = down ? rows.map((_, i) => i) : rows.map((_, i) => nRows - 1 - i);
    for (const r of seq) {
      const P = pos();
      const key = n => { const nb = down ? up(n) : dw(n); return nb.length ? nb.reduce((a, m) => a + P[m], 0) / nb.length : P[n]; };
      const K = Object.fromEntries(rows[r].map(n => [n, key(n)]));
      rows[r].sort((a, b) => K[a] - K[b] || N.get(a).ord - N.get(b).ord);
    }
  }
  /* containers right after their host */
  Object.entries(host).forEach(([n, h]) => { const r = rows[lv[h]]; r.splice(r.indexOf(h) + 1, 0, n); });
  /* rows: heights and y */
  const rowH = rows.map(r => Math.max(10, ...r.map(n => N.get(n).h))), rowY = [];
  rowH.forEach((h, i) => rowY.push(i ? rowY[i - 1] + rowH[i - 1] + KH.gy : KH.m));
  /* x: pack, then relax towards neighbours, keeping the order */
  const cx = {};
  rows.forEach(r => { let x = 0; r.forEach(n => { const w = N.get(n).w; cx[n] = x + w / 2; x += w + KH.gx; }); });
  const sep = (a, b) => (N.get(a).w + N.get(b).w) / 2 + (N.get(a).dummy || N.get(b).dummy ? 14 : KH.gx);
  const place = (r, want) => {
    const F = [], Bk = [];
    r.forEach((n, i) => { F[i] = i ? Math.max(want[n], F[i - 1] + sep(r[i - 1], n)) : want[n]; });
    for (let i = r.length - 1; i >= 0; i--) Bk[i] = i < r.length - 1 ? Math.min(want[r[i]], Bk[i + 1] - sep(r[i], r[i + 1])) : want[r[i]];
    r.forEach((n, i) => { cx[n] = (F[i] + Bk[i]) / 2; });
  };
  for (let it = 0; it < 10; it++) {
    const down = it % 2 === 0, seq = down ? rows.map((_, i) => i) : rows.map((_, i) => nRows - 1 - i);
    for (const r of seq) {
      const want = {};
      rows[r].forEach(n => {
        const nb = (down ? up(n) : dw(n)), all = nb.length ? nb : (down ? dw(n) : up(n));
        want[n] = host[n] ? cx[host[n]] + sep(host[n], n) : all.length ? all.reduce((a, m) => a + cx[m], 0) / all.length : cx[n];
      });
      place(rows[r], want);
    }
  }
  const minX = Math.min(...[...N.keys()].map(n => cx[n] - N.get(n).w / 2));
  const boxes = {};
  for (const [n, x] of N) { const r = lv[n]; boxes[n] = { ...x, x: cx[n] - x.w / 2 - minX + KH.m, y: rowY[r], row: r }; boxes[n].cx = boxes[n].x + x.w / 2; }
  const W = Math.max(120, ...Object.values(boxes).map(b => b.x + b.w)) + KH.m, H = rowY[nRows - 1] + rowH[nRows - 1] + KH.m + 14;
  return { boxes, rows, rowY, rowH, segs, W, H, host };
}
function khSVG(D, o = {}) {
  if (!D.boxes.length) return '';
  const Lo = khLayout(D), B = Lo.boxes;
  const isIf = n => B[n] && B[n].k === 'interface';
  const parts = [];
  /* buses: every upper node with lower neighbours gets its own height in the gap below its row */
  const uppers = {}; Lo.segs.forEach(([lo, upn]) => { (uppers[B[upn].row] = uppers[B[upn].row] || new Set()).add(upn); });
  const busY = {};
  Object.entries(uppers).forEach(([r, set]) => { const a = [...set].sort((p, q) => B[p].cx - B[q].cx); const top = Lo.rowY[r] + Lo.rowH[r], gap = Lo.rowY[+r + 1] - top; a.forEach((n, i) => { busY[n] = top + gap * (i + 1) / (a.length + 1); }); });
  /* where each lower node leaves its top edge (spread if it has several parents) */
  const outX = {};
  Object.keys(B).forEach(n => { const ups = Lo.segs.filter(s => s[0] === n).map(s => s[1]).sort((p, q) => B[p].cx - B[q].cx); ups.forEach((u, j) => { outX[n + '>' + u] = B[n].cx + (j - (ups.length - 1) / 2) * (B[n].dummy ? 0 : 16); }); });
  const hlE = {}; D.inh.forEach(([c, p, h]) => { if (h) hlE[c + '>' + p] = h; });
  /* edges grouped by original edge */
  const chains = {};
  Lo.segs.forEach(s => { const k = s[2] + '>' + s[3]; (chains[k] = chains[k] || []).push(s); });
  const heads = [];
  Object.entries(chains).forEach(([k, ss]) => {
    const pts = [];
    ss.forEach(([lo, upn], i) => {
      const x0 = outX[lo + '>' + upn], y0 = B[lo].dummy ? Lo.rowY[B[lo].row] : B[lo].y, yb = busY[upn], x1 = B[upn].cx;
      if (!i) pts.push([x0, y0]);
      pts.push([x0, yb], [x1, yb]);
      if (B[upn].dummy) pts.push([x1, Lo.rowY[B[upn].row] + Lo.rowH[B[upn].row]]);
      else pts.push([x1, B[upn].y + B[upn].h + 11]);
    });
    const p = ss[0][3], cls = `khe${isIf(p) ? ' impl' : ''}${hlE[k] ? ' ' + hlE[k] : ''}`;
    parts.push(`<path class="${cls}" d="M${pts.map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L')}"/>`);
    heads.push([p, hlE[k]]);
  });
  const seenH = new Set();
  heads.forEach(([p, h]) => { const key = p + (h || ''); if (seenH.has(key)) return; seenH.add(key); const b = B[p], x = b.cx, y = b.y + b.h; parts.push(`<path class="khh${h ? ' ' + h : ''}" d="M${x} ${y} L${x - 7} ${y + 11} L${x + 7} ${y + 11} Z"/>`); });
  /* uses arrows */
  D.uses.forEach(([f, t, h]) => {
    const a = B[f], b = B[t]; if (!a || !b) return;
    let d, tip, ang;
    const rowA = Lo.rows[a.row], adj = a.row === b.row && Math.abs(rowA.indexOf(f) - rowA.indexOf(t)) === 1;
    if (adj) { const y = a.y + Math.min(a.hh + a.ha / 2, b.hh + b.ha / 2), fromR = a.cx < b.cx; const x0 = fromR ? a.x + a.w : a.x, x1 = fromR ? b.x : b.x + b.w; d = `M${x0} ${y} L${x1} ${y}`; tip = [x1, y]; ang = fromR ? 0 : Math.PI; }
    else if (a.row === b.row) { const y = Lo.rowY[a.row] + Lo.rowH[a.row] + 16, x0 = a.x + a.w * 0.8, x1 = b.x + b.w * 0.8; d = `M${x0} ${a.y + a.h} L${x0} ${y} L${x1} ${y} L${x1} ${b.y + b.h}`; tip = [x1, b.y + b.h]; ang = -Math.PI / 2; }
    else {
      const ax = a.cx, ay = a.y + a.h / 2, bx = b.cx, by = b.y + b.h / 2, dx = bx - ax, dy = by - ay;
      const clip = (bb, sx, sy, s) => { const tx = dx ? (bb.w / 2) / Math.abs(dx) : Infinity, ty = dy ? (bb.h / 2) / Math.abs(dy) : Infinity, k = Math.min(tx, ty); return [sx + s * dx * k, sy + s * dy * k]; };
      const p0 = clip(a, ax, ay, 1), p1 = clip(b, bx, by, -1); d = `M${p0[0]} ${p0[1]} L${p1[0]} ${p1[1]}`; tip = p1; ang = Math.atan2(dy, dx);
    }
    const s = 9, l = [tip[0] - s * Math.cos(ang - 0.45), tip[1] - s * Math.sin(ang - 0.45)], r = [tip[0] - s * Math.cos(ang + 0.45), tip[1] - s * Math.sin(ang + 0.45)];
    parts.push(`<path class="khu${h ? ' ' + h : ''}" d="${d}"/><path class="khu-h${h ? ' ' + h : ''}" d="M${l[0].toFixed(1)} ${l[1].toFixed(1)} L${tip[0].toFixed(1)} ${tip[1].toFixed(1)} L${r[0].toFixed(1)} ${r[1].toFixed(1)}"/>`);
  });
  /* boxes */
  Object.values(B).forEach(b => {
    if (b.dummy) return;
    const st = b.k === 'abstract' ? '«abstract»' : b.k === 'interface' ? '«interface»' : !b.k ? '«?»' : '';
    const tl = (s, x, y, cls) => `<text x="${x}" y="${y}" class="${cls}">${esc(s)}</text>`;
    let y = b.y + KH.lh;
    const t = [];
    if (st) { t.push(tl(st, b.cx, y, 'kht st')); y += KH.lh; }
    t.push(tl(b.label || b.n, b.cx, y, 'kht nm' + (b.k === 'abstract' ? ' it' : '')));
    let ya = b.y + b.hh + KH.lh;
    b.atS.forEach(s => { t.push(tl(s, b.x + KH.px, ya, 'kht al')); ya += KH.lh; });
    let ym = b.y + b.hh + b.ha + KH.lh;
    b.meS.forEach((s, i) => { t.push(tl(s, b.x + KH.px, ym, 'kht al' + (b.dots && i === b.meS.length - 1 ? ' dots' : ''))); ym += KH.lh; });
    const sel = o.sel && o.sel === b.n ? ' sel' : '';
    parts.push(`<g class="khb k-${b.k || 'none'}${b.hl ? ' ' + b.hl : ''}${sel}" data-khn="${esc(b.n)}"${o.click ? ' tabindex="0" role="button"' : ''}><title>${esc(b.label || b.n)}</title><rect class="khr" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="3"/><rect class="khhd" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.hh}" rx="3"/><line class="khl" x1="${b.x}" x2="${b.x + b.w}" y1="${b.y + b.hh}" y2="${b.y + b.hh}"/><line class="khl" x1="${b.x}" x2="${b.x + b.w}" y1="${b.y + b.hh + b.ha}" y2="${b.y + b.hh + b.ha}"/>${t.join('')}</g>`);
  });
  const lab = o.label || (lang === 'de' ? 'Klassendiagramm' : 'Class diagram');
  return `<div class="khd-wrap${o.cls ? ' ' + o.cls : ''}"><svg class="khd" viewBox="0 0 ${Lo.W.toFixed(0)} ${Lo.H.toFixed(0)}" width="${Lo.W.toFixed(0)}" height="${Lo.H.toFixed(0)}" role="img" aria-label="${esc(lab)}">${parts.join('')}</svg></div>`;
}

/* ---------- Java from the model ---------- */
const KH_RET = { void: '', int: '0', double: '0.0', boolean: 'false', String: '""' };
/* which class writes the body of an interface method: the classes with a direct arrow to the interface */
function khJavaLines(sc, n, o = {}) {
  const it = khItem(sc, n), L = [];
  const cp = it.up.filter(p => !khIsIf(sc, p)), ip = it.up.filter(p => khIsIf(sc, p));
  const C = (de, en) => [de, en];
  if (it.k === 'interface') {
    L.push([`public interface ${n} {`, ...C('nur Methodenköpfe, keine Attribute', 'method headers only, no attributes')]);
    sc.meths.filter(m => m[1] === n).forEach(([s], i) => L.push([`  ${s};`, ...(i ? ['', ''] : C('ohne Rumpf, implizit public', 'no body, implicitly public'))]));
    L.push(['}', '', '']);
    return L;
  }
  const head = `public ${it.k === 'abstract' ? 'abstract ' : ''}class ${n}${cp.length ? ' extends ' + cp[0] : ''}${ip.length ? ' implements ' + ip.join(', ') : ''} {`;
  const why = [it.k === 'abstract' ? C('abstract: keine eigenen Objekte', 'abstract: no own objects') : null, cp.length ? C('Pfeil zu Klasse → extends', 'arrow to class → extends') : null, ip.length ? C('zu Interface → implements', 'to interface → implements') : null].filter(Boolean);
  L.push([head, why.map(w => w[0]).join('; ') || 'ohne Oberklasse: erbt von Object', why.map(w => w[1]).join('; ') || 'no superclass: inherits from Object']);
  sc.attrs.filter(a => a[2] === n).forEach(([t, a], i) => L.push([`  private ${t} ${a};`, ...(i ? ['', ''] : C('− im Diagramm → private', '− in the diagram → private'))]));
  ip.forEach(I => sc.meths.filter(m => m[1] === I).forEach(([s], i) => {
    const ret = s.split(' ')[0], body = ret === 'void' ? '{ }' : `{ return ${KH_RET[ret] ?? 'null'}; }`;
    L.push([`  public ${s} ${body}`, ...(i ? ['', ''] : C(`aus ${I}, im Diagramm „+ …“`, `from ${I}, “+ …” in the diagram`))]);
  }));
  if (o.sel) sc.attrs.filter(a => a[2] === n).forEach(([t, a]) => L.push([`  public ${t} get${a[0].toUpperCase() + a.slice(1)}() { return ${a}; }`, '', '']));
  L.push(['}', '', '']);
  return L;
}
const khJava = (sc, n, o) => khJavaLines(sc, n, o).map(l => l[0]).join('\n');
/* items in an order where every class comes after its superclass */
function khTopo(sc) { const out = [], seen = new Set(); const go = n => { if (seen.has(n)) return; seen.add(n); khItem(sc, n).up.forEach(go); out.push(n); }; sc.items.forEach(i => go(i.n)); return out; }

/* ---------- solution steps (recipe) ---------- */
function khSteps(sc) {
  const cls = sc.items.filter(i => i.k !== 'interface').map(i => i.n), ifs = sc.items.filter(i => i.k === 'interface').map(i => i.n);
  const abs = sc.items.filter(i => i.k === 'abstract'), conc = sc.items.filter(i => i.k === 'class' && khKids(sc, i.n).some(k => !khIsIf(sc, k)) );
  const hlB = (D, names, h = 'new') => { D.boxes.forEach(b => { if (names.includes(b.n)) b.hl = h; }); return D; };
  const sentences = tags => sc.text.map(([m, t], i) => [i, tags.includes(t)]).filter(x => x[1]).map(x => x[0]);
  const isA = sc.items.flatMap(i => i.up.filter(p => !khIsIf(sc, p)).map(p => `${i.n} → ${p}`));
  const containers = sc.items.filter(i => !i.up.length && !khKids(sc, i.n).length).map(i => i.n);
  const S = [];
  let D = khModel(sc, { only: cls, kinds: false, attrs: false, meths: false, inh: false, dots: false });
  S.push({ D: hlB(D, cls), sent: sc.text.map((_, i) => i), t: M('Klassen finden', 'Find the classes'),
    msg: M(`Jedes Ding mit eigenen Eigenschaften wird ein Kasten: ${cls.join(', ')}. Die Namen stehen fast immer als Substantive im Text.`, `Every thing with properties of its own becomes a box: ${cls.join(', ')}. The names almost always appear as nouns in the text.`) });
  D = khModel(sc, { only: cls, kinds: false, attrs: false, meths: false, dots: false }); D.inh.forEach(e => { e[2] = 'new'; });
  S.push({ D, sent: sentences(['abs', 'sub']), t: M('„ist ein“ wird ein Pfeil', '“is a” becomes an arrow'),
    msg: M(`Wo der Text sagt „jedes X ist ein A oder B“ oder „A sind spezielle X“, zeigt ein Pfeil von der Unterklasse zur Oberklasse: ${isA.join(', ')}.${containers.length ? ` ${containers.join(', ')} bekommt keinen Pfeil: Es ist nichts Spezielleres, es enthält nur andere Objekte.` : ''}`, `Where the text says “every X is an A or a B” or “A are special X”, an arrow points from the subclass to the superclass: ${isA.join(', ')}.${containers.length ? ` ${containers.join(', ')} gets no arrow: it is nothing more special, it only holds other objects.` : ''}`) });
  D = khModel(sc, { only: cls, attrs: false, meths: false, dots: false }); hlB(D, abs.map(a => a.n));
  S.push({ D, sent: sentences(['abs', 'conc']), t: M('abstract oder nicht?', 'abstract or not?'),
    msg: M(`${abs.map(a => a.why.de).join(' ')}${conc.length ? ` Dagegen bleibt ${conc.map(c => c.n).join(' und ')} eine normale Klasse: Es gibt auch Objekte, die zu keiner Unterklasse gehören.` : ''}`, `${abs.map(a => a.why.en).join(' ')}${conc.length ? ` By contrast, ${conc.map(c => c.n).join(' and ')} stays an ordinary class: there are also objects that belong to no subclass.` : ''}`) });
  D = khModel(sc, { attrs: false, meths: false, dots: false }); hlB(D, ifs); D.inh.forEach(e => { if (khIsIf(sc, e[1])) e[2] = 'new'; });
  S.push({ D, sent: sentences(['iface']), t: M('Fähigkeiten werden Interfaces', 'Abilities become interfaces'),
    msg: M(sc.items.filter(i => i.k === 'interface').map(i => i.why.de).join(' ') + ' Gestrichelt gezeichnet, damit man es hier unterscheiden kann; in der Klausur ist es derselbe Pfeil.', sc.items.filter(i => i.k === 'interface').map(i => i.why.en).join(' ') + ' Drawn dashed here so that you can tell it apart; in the exam it is the same arrow.') });
  D = khModel(sc, { meths: false, dots: false }); hlB(D, [...new Set(sc.attrs.map(a => a[2]))]); D.uses.forEach(u => { u[2] = 'new'; });
  const shared = sc.attrs.filter(a => khKids(sc, a[2]).length).map(a => a[1]);
  S.push({ D, sent: sentences(['attr', 'arr']), t: M('Attribute: so hoch wie möglich, so tief wie nötig', 'Attributes: as high as possible, as low as necessary'),
    msg: M(`${shared.length ? `${[...new Set(shared)].join(', ')} ${shared.length > 1 ? 'haben' : 'hat'} jedes Objekt der Oberklasse, also stehen sie dort einmal und werden vererbt. ` : ''}Die übrigen Attribute stehen in der Klasse, für die der Text sie nennt. Alle Attribute sind private (−): Datenkapselung.${sc.attrs.some(a => /\[\]$/.test(a[0])) ? ` „Beliebig viele“ wird ein Array; weil sein Typ eine Klasse aus dem Diagramm ist, zeigt ein benutzt-Pfeil dorthin.` : ''}`, `${shared.length ? `Every object of the superclass has ${[...new Set(shared)].join(', ')}, so they appear there once and are inherited. ` : ''}The other attributes go into the class the text names them for. All attributes are private (−): encapsulation.${sc.attrs.some(a => /\[\]$/.test(a[0])) ? ` “Any number of” becomes an array; since its type is a class of the diagram, a uses arrow points there.` : ''}`) });
  D = khModel(sc); hlB(D, [...new Set(sc.meths.map(m => m[1]))]);
  S.push({ D, sent: sentences(['iface']), t: M('Methoden', 'Methods'),
    msg: M('Die Methoden der Fähigkeiten stehen im Interface (+, öffentlich). In den Klassen, die das Interface implementieren, darf man sie mit „+ …“ abkürzen. Konstruktoren und Selektoren (get/set) schreibt man nicht hin.', 'The methods of the abilities go into the interface (+, public). In the classes that implement the interface you may abbreviate them as “+ …”. Constructors and selectors (get/set) are not written down.') });
  S.push({ D: khModel(sc), sent: [], t: M('Kontrolle', 'Check'),
    msg: M('Letzte Prüfung: Steht jedes Attribut nur einmal? Hat jede Klasse höchstens eine Oberklasse? Sind die Klassen abstract, von denen es keine eigenen Objekte gibt? Sind alle Attribute private? Ist „hat beliebig viele“ ein Attribut und kein Vererbungspfeil?', 'Final check: does each attribute appear only once? Does every class have at most one superclass? Are the classes abstract that have no objects of their own? Are all attributes private? Is “has any number of” an attribute and not an inheritance arrow?') });
  return S;
}
function khStepObjs(sc, scope) {
  return khSteps(sc).map((s, i) => ({ svg: `${khTextHTML(sc, s.sent)}${khSVG(s.D)}`, html: 1, msg: M(`<b class="kh-st-t">${i + 1}. ${esc(s.t.de)}.</b> ${esc(s.msg.de)}`, `<b class="kh-st-t">${i + 1}. ${esc(s.t.en)}.</b> ${esc(s.msg.en)}`) }));
}
function khTextHTML(sc, mark = []) {
  return `<ol class="kh-text">${sc.text.map(([m], i) => `<li class="${mark.includes(i) ? 'on' : ''}">${esc(tx(m))}</li>`).join('')}</ol>`;
}

/* ---------- page widgets ---------- */
const KHP = { note: 'Buch' };
function khWhy() {
  const el = document.getElementById('kh-dup'); if (!el) return;
  const raw = ['Buch', 'DVD', 'Zeitschrift'].map((n, i) => ({ n, k: 'class', at: [['-', 'String', 'titel'], ['-', 'int', 'jahr'], ['-', 'int', ['seiten', 'laufzeit', 'ausgabe'][i]]], me: [] }));
  const a = { boxes: raw.map(b => ({ ...b, at: b.at.map((x, j) => j < 2 ? x : x), hl: '' })), inh: [], uses: [] };
  a.boxes.forEach(b => { b.at = b.at.slice(); });
  const top = { n: 'Medium', k: 'abstract', at: [['-', 'String', 'titel'], ['-', 'int', 'jahr']], me: [], hl: 'new' };
  const b = { boxes: [top, ...raw.map(x => ({ ...x, at: x.at.slice(2) }))], inh: raw.map(x => [x.n, 'Medium']), uses: [] };
  el.innerHTML = `<figure class="kh-fig"><figcaption class="small"><b>${lang === 'de' ? 'Ohne Oberklasse' : 'Without a superclass'}</b> · ${lang === 'de' ? 'titel und jahr stehen dreimal da' : 'titel and jahr appear three times'}</figcaption>${khSVG(a)}</figure><figure class="kh-fig"><figcaption class="small"><b>${lang === 'de' ? 'Mit Oberklasse' : 'With a superclass'}</b> · ${lang === 'de' ? 'einmal in Medium, die Unterklassen erben sie' : 'once in Medium, the subclasses inherit them'}</figcaption>${khSVG(b)}</figure>`;
}
function khNote() {
  const el = document.getElementById('kh-note-d'); if (!el) return;
  const sc = khSc('bib'), D = khModel(sc);
  const lines = khJavaLines(sc, KHP.note);
  el.innerHTML = `<p class="small muted">${lang === 'de' ? 'Tippe auf einen Kasten: Darunter steht derselbe Teil als Java-Code.' : 'Tap a box: the same part appears below as Java code.'}</p>${khSVG(D, { click: 1, sel: KHP.note, cls: 'kh-click' })}<div class="kh-code-h"><b>${esc(KHP.note)}</b> <span class="small muted">${lang === 'de' ? 'in Java' : 'in Java'}</span></div>${cmBlock('kh-note-' + KHP.note, 'java', lines)}`;
}
function khRecipe() {
  const el = document.getElementById('kh-recipe-d'); if (!el) return;
  const sc = khSc('stream');
  const keep = TSTEP['kh-recipe'] ? TSTEP['kh-recipe'].i : 0;
  if (!KHP.rsteps || KHP.rlang !== lang) { KHP.rsteps = khStepObjs(sc); KHP.rlang = lang; }
  el.innerHTML = stepView('kh-recipe', KHP.rsteps);
  if (keep && TSTEP['kh-recipe'].i !== keep) { TSTEP['kh-recipe'].i = keep; el.innerHTML = stepView('kh-recipe', KHP.rsteps); }
}
function khCode() {
  const el = document.getElementById('kh-code-d'); if (!el) return;
  const sc = khSc('stream');
  const lines = khTopo(sc).flatMap((n, i) => (i ? [['', '', '']] : []).concat(khJavaLines(sc, n)));
  el.innerHTML = cmBlock('kh-code-all', 'java', lines);
  const b = document.getElementById('kh-b-d'); if (!b) return;
  b.innerHTML = cmBlock('kh-code-b', 'java', KH_BCODE);
}
const KH_BCODE = [
  ['public static int speicherBedarf(Inhalt[] inhalte) {', 'static: gehört zur Klasse, kein Objekt nötig', 'static: belongs to the class, no object needed'],
  ['  int summe = 0;', '', ''],
  ['  for (Inhalt i : inhalte) {', 'statischer Typ von i: Inhalt', 'static type of i: Inhalt'],
  ['    if (i instanceof Herunterladbar) {', 'dynamischer Typ: ist das Objekt herunterladbar?', 'dynamic type: is the object downloadable?'],
  ['      summe = summe + ((Herunterladbar) i).getGroesse();', 'erst der Cast macht getGroesse() sichtbar', 'only the cast makes getGroesse() visible'],
  ['    }', '', ''],
  ['    if (i instanceof Serie) {', 'Serien selbst sind nicht herunterladbar …', 'series themselves are not downloadable …'],
  ['      for (Episode e : ((Serie) i).getEpisoden()) {', '… ihre Episoden schon; Selektor statt Attribut', '… their episodes are; selector, not the attribute'],
  ['        summe = summe + e.getGroesse();', 'e hat schon den Typ Episode: kein Cast nötig', 'e already has the type Episode: no cast needed'],
  ['      }', '', ''],
  ['    }', '', ''],
  ['  }', '', ''],
  ['  return summe;', '', ''],
  ['}', '', '']
];

/* ---------- exercises ---------- */
const KHT = {
  de: { tag_abs: 'abstrakte Oberklasse mit Unterklassen', tag_sub: 'Unterklasse: Pfeil zur Oberklasse', tag_conc: 'Oberklasse bleibt eine normale Klasse (nicht abstract)', tag_iface: 'Interface mit Methoden, Pfeile von den Klassen', tag_attr: 'Attribut mit einfachem Typ (int, double, boolean, String)', tag_arr: 'Array-Attribut und benutzt-Pfeil',
        k_class: 'Klasse', k_abstract: 'abstrakte Klasse', k_interface: 'Interface', k_none: 'Art wählen', up: 'Pfeil zu', none_up: 'kein Pfeil', where: 'steht in', choose: 'wählen …', vis: 'Sichtbarkeit der Attribute', vis_m: '− private (alle Attribute)', vis_p: '+ öffentlich (alle Attribute)',
        boxes: 'Kästen und Pfeile', members: 'Attribute und Methoden', open: 'noch nicht eingeordnet', live: 'Dein Diagramm', names: 'Die Namen sind vorgeschlagen; du kannst sie im Formular durch eigene ersetzen. Konstruktoren und Selektoren gehören nicht dazu.', nm_h: 'Die Namen kannst du überschreiben, wie in der Klausur. Gültig sind Java-Namen (Buchstaben, Ziffern, _; nicht mit einer Ziffer beginnen). Die Rückmeldung nennt die vorgeschlagenen Namen.', nm_l: 'Eigener Name für {n}', task: 'Aufgabe', yourdiag: 'Dein Diagramm wird beim Ausfüllen gezeichnet.',
        stmt_q: 'Welche Aussagen beschreiben einen echten Fehler im Diagramm? Kreuze genau diese an.', is_err: 'echter Fehler', no_err: 'kein Fehler', ok: 'richtig', bad: 'falsch', h_q: 'Wie beginnt die Klasse {n} in Java?', h_qi: 'Wie beginnt {n} in Java?', a_q: 'Wie wird das Attribut {a} in Java deklariert?', m_q: 'Wie steht die Methode {m} im Interface {n}?',
        gap: 'Lücke', model: 'Musterlösung', model_d: 'Musterdiagramm', code: 'Java-Code der Musterlösung', note: 'Eigene Aufgaben im Stil der Klausuraufgabe „Klassenhierarchie“ (Programmierung, RWTH), keine Originalaufgaben. „Neue Aufgabe“ wählt ein anderes Szenario oder andere Sätze.' },
  en: { tag_abs: 'abstract superclass with subclasses', tag_sub: 'subclass: arrow to the superclass', tag_conc: 'superclass stays an ordinary class (not abstract)', tag_iface: 'interface with methods, arrows from the classes', tag_attr: 'attribute with a simple type (int, double, boolean, String)', tag_arr: 'array attribute and uses arrow',
        k_class: 'class', k_abstract: 'abstract class', k_interface: 'interface', k_none: 'choose kind', up: 'arrow to', none_up: 'no arrow', where: 'goes into', choose: 'choose …', vis: 'Visibility of the attributes', vis_m: '− private (all attributes)', vis_p: '+ public (all attributes)',
        boxes: 'Boxes and arrows', members: 'Attributes and methods', open: 'not placed yet', live: 'Your diagram', names: 'The names are suggestions; you can replace them with your own in the form. Constructors and selectors are not part of it.', nm_h: 'You can overwrite the names, as in the exam. Valid are Java names (letters, digits, _; not starting with a digit). The feedback uses the suggested names.', nm_l: 'Your own name for {n}', task: 'Task', yourdiag: 'Your diagram is drawn as you fill in the form.',
        stmt_q: 'Which statements describe a real mistake in the diagram? Tick exactly those.', is_err: 'real mistake', no_err: 'not a mistake', ok: 'correct', bad: 'wrong', h_q: 'How does the class {n} begin in Java?', h_qi: 'How does {n} begin in Java?', a_q: 'How is the attribute {a} declared in Java?', m_q: 'How does the method {m} appear in the interface {n}?',
        gap: 'Gap', model: 'Model solution', model_d: 'Model diagram', code: 'Java code of the model solution', note: 'Original tasks in the style of the exam task “Klassenhierarchie” (Programmierung, RWTH), not actual exam questions. “New task” picks another scenario or other sentences.' }
};
const kt = (k, rep) => { let s = KHT[lang][k] ?? KHT.de[k] ?? k; if (rep) for (const r in rep) s = s.split('{' + r + '}').join(rep[r]); return s; };
const KH_TAGS = ['abs', 'sub', 'conc', 'iface', 'attr', 'arr'];
const KH_TAGTIP = {
  'abs>sub': M('Der Satz zählt alle Unterarten auf („jedes X ist ein A oder B“). Das bedeutet mehr als einen Pfeil: Es gibt keine Objekte, die nur X sind, also wird X abstract.', 'The sentence lists all subtypes (“every X is an A or a B”). That means more than an arrow: there are no objects that are just X, so X becomes abstract.'),
  'abs>conc': M('„Jedes X ist ein A oder B“ heißt: Es gibt nichts anderes. X hat dann keine eigenen Objekte und wird abstract.', '“Every X is an A or a B” means: there is nothing else. X then has no objects of its own and becomes abstract.'),
  'conc>abs': M('„Es gibt auch X, die keine … sind“ sagt das Gegenteil von abstract: X braucht eigene Objekte und bleibt eine normale Klasse.', '“There are also X that are not …” says the opposite of abstract: X needs objects of its own and stays an ordinary class.'),
  'sub>abs': M('Hier wird nur eine spezielle Art genannt („A sind spezielle X“), nicht alle Arten. Das ist ein Pfeil zur Oberklasse; ob X abstract ist, sagt dieser Satz nicht.', 'Only one special kind is named here (“A are special X”), not all kinds. That is an arrow to the superclass; this sentence does not say whether X is abstract.'),
  'iface>sub': M('„… können …“ mit Methoden, und zwar für Klassen aus verschiedenen Zweigen: Das ist eine Fähigkeit, also ein Interface, kein „ist ein“.', '“… can …” with methods, for classes from different branches: that is an ability, so an interface, not an “is a”.'),
  'iface>abs': M('Die Klassen im Satz haben schon eine Oberklasse oder gehören zu verschiedenen Zweigen. Eine zweite Oberklasse erlaubt Java nicht: Interface.', 'The classes in the sentence already have a superclass or belong to different branches. Java does not allow a second superclass: interface.'),
  'arr>attr': M('„Beliebig viele“ wird ein Array, und weil der Typ eine Klasse aus dem Diagramm ist, kommt ein benutzt-Pfeil dazu.', '“Any number of” becomes an array, and because the type is a class of the diagram, a uses arrow is added.'),
  'arr>sub': M('„Hat/enthält beliebig viele“ ist eine hat-Beziehung, keine ist-ein-Beziehung: Attribut mit Array und benutzt-Pfeil, kein Vererbungspfeil.', '“Has/holds any number of” is a has relation, not an is-a relation: an array attribute and a uses arrow, no inheritance arrow.'),
  'attr>arr': M('Hier geht es um einen einzelnen Wert (Zahl, Text, ja/nein), nicht um beliebig viele Objekte: einfaches Attribut.', 'This is about a single value (number, text, yes/no), not about any number of objects: a simple attribute.')
};
const KHX = [];
/* 6.1 signal words */
KHX.push({ id: 'k1', n: '6.1', title: M('Vom Satz zum Baustein', 'From sentence to building block'), src: M('Teil a, erster Schritt', 'part a, first step'),
  gen(R) { const all = KH_SC.flatMap(sc => sc.text.map(([m, t], i) => ({ sc: sc.id, i, t }))); const pick = []; const used = new Set(); for (const t of rShuf(R, KH_TAGS)) { const c = rShuf(R, all.filter(x => x.t === t && !used.has(x.sc + x.i))); if (c.length) { pick.push(c[0]); used.add(c[0].sc + c[0].i); } } return { q: rShuf(R, pick).slice(0, 5) }; },
  body: () => `<p>${esc(lang === 'de' ? 'Welche Entscheidung im Klassendiagramm verlangt der Satz vor allem?' : 'Which decision in the class diagram does the sentence call for above all?')}</p>`,
  fields: I => I.q.map((q, j) => ({ id: 'q' + j, lab: khSc(q.sc).text[q.i][0], sel: 1, mc: KH_TAGS.map(t => [t, kt('tag_' + t)]) })),
  check: (I, V) => I.q.map((q, j) => { const got = V['q' + j], tp = KH_TAGTIP[q.t + '>' + got]; return { f: 'q' + j, ok: got === q.t, exp: kt('tag_' + q.t), tip: got && got !== q.t ? { m: tp || M(`Der Satz verlangt: ${KHT.de['tag_' + q.t]}.`, `The sentence calls for: ${KHT.en['tag_' + q.t]}.`) } : null }; }),
  hint: M('Signalwörter: „jedes … ist ein … oder …“ → abstract; „… sind spezielle …“ → Pfeil; „es gibt auch …“ → nicht abstract; „… können …“ mit Methoden → Interface; „beliebig viele“ → Array.', 'Signal words: “every … is a … or …” → abstract; “… are special …” → arrow; “there are also …” → not abstract; “… can …” with methods → interface; “any number of” → array.'),
  sol: I => ({ html: `<ol class="kh-sol">${I.q.map(q => `<li><span>${esc(tx(khSc(q.sc).text[q.i][0]))}</span> → <b>${esc(kt('tag_' + q.t))}</b></li>`).join('')}</ol>` }) });

/* 6.2 build the hierarchy */
KHX.push({ id: 'k2', n: '6.2', big: 1, title: M('Entwirf die Klassenhierarchie', 'Design the class hierarchy'), src: M('wie Teil a der Klausuraufgabe', 'like part a of the exam task'),
  gen(R, prev) { const pool = KH_POOL.filter(s => s.id !== prev); return { sc: rPick(R, pool).id }; },
  body: (I, s) => { const sc = khSc(I.sc); return `<p><b>${esc(tx(sc.title))}.</b> ${esc(lang === 'de' ? 'Entwerfen Sie unter Berücksichtigung der Datenkapselung eine geeignete Klassenhierarchie. Fassen Sie Gemeinsamkeiten in Oberklassen oder Interfaces zusammen und markieren Sie Klassen als abstract, wo es sinnvoll ist.' : 'Design a suitable class hierarchy, taking encapsulation into account. Put shared features into superclasses or interfaces and mark classes as abstract where it makes sense.')}</p>${khTextHTML(sc)}<p class="small muted">${esc(kt('names'))}</p>`; },
  fields: () => [], custom: 1,
  check(I, V) {
    const sc = khSc(I.sc), out = [], K = V.k || {}, U = V.u || {};
    const kindOf = n => K[n] || '';
    sc.items.forEach(it => {
      const got = kindOf(it.n);
      const tip = got && got !== it.k ? { m: it.why } : null;
      out.push({ f: 'k:' + it.n, ok: got === it.k, exp: kt('k_' + it.k), tip, lab: it.n });
    });
    sc.items.forEach(it => {
      const got = (U[it.n] || []).filter(p => khItem(sc, p)), want = it.up, extra = got.filter(p => !want.includes(p)), miss = want.filter(p => !got.includes(p));
      let tip = null;
      const gotClassParents = got.filter(p => (kindOf(p) || khItem(sc, p).k) !== 'interface');
      if (extra.length) {
        const q = extra[0], key = it.n + '>' + q;
        if (sc.traps[key]) tip = { m: sc.traps[key] };
        else if (khAnc(sc, it.n).has(q)) tip = { m: M(`Der Pfeil zu ${q} ist überflüssig: ${it.n} erbt das schon über ${want.filter(p => khAnc(sc, p).has(q) || p === q)[0] || want[0]}. Ein Pfeil geht nur zur direkten Oberklasse.`, `The arrow to ${q} is redundant: ${it.n} already inherits it through ${want.filter(p => khAnc(sc, p).has(q) || p === q)[0] || want[0]}. An arrow goes only to the direct superclass.`) };
        else if (khAnc(sc, q).has(it.n)) tip = { m: M(`Der Pfeil zeigt in die falsche Richtung: ${q} ist ein spezielles ${it.n}, nicht umgekehrt. Pfeile zeigen von der Unterklasse zur Oberklasse.`, `The arrow points the wrong way: ${q} is a special ${it.n}, not the other way round. Arrows point from the subclass to the superclass.`) };
        else if (gotClassParents.length > 1) tip = { m: M(`${it.n} hätte zwei Oberklassen (${gotClassParents.join(', ')}). Eine Java-Klasse hat höchstens eine Oberklasse; für eine zusätzliche Fähigkeit nimmt man ein Interface.`, `${it.n} would have two superclasses (${gotClassParents.join(', ')}). A Java class has at most one superclass; for an additional ability you use an interface.`) };
        else tip = { m: M(`${it.n} ist kein ${q} und hat laut Text auch nicht dessen Fähigkeit.`, `${it.n} is not a ${q} and, according to the text, does not have its ability either.`) };
      } else if (miss.length) {
        const q = miss[0];
        tip = { m: khIsIf(sc, q) ? M(`Laut Text hat ${it.n} die Fähigkeit ${q}: Pfeil von ${it.n} zum Interface ${q}.`, `According to the text, ${it.n} has the ability ${q}: an arrow from ${it.n} to the interface ${q}.`) : M(`${it.n} ist ein spezielles ${q}: Pfeil von ${it.n} zu ${q}.`, `${it.n} is a special ${q}: an arrow from ${it.n} to ${q}.`) };
      }
      out.push({ f: 'u:' + it.n, ok: !extra.length && !miss.length, exp: want.length ? want.join(', ') : kt('none_up'), tip, lab: it.n });
    });
    sc.attrs.forEach(([t, a, c], i) => {
      const got = (V.a || {})[i] || '';
      let tip = null;
      if (got && got !== c) {
        const gotIf = (kindOf(got) || (khItem(sc, got) || {}).k) === 'interface';
        if (gotIf) tip = { m: M('Ein Interface hat keine Attribute (höchstens Konstanten). Attribute gehören in eine Klasse.', 'An interface has no attributes (at most constants). Attributes belong in a class.') };
        else if (khAnc(sc, got).has(c)) tip = { m: M(`Zu tief: Laut Text haben alle Objekte von ${c} das Attribut ${a}, nicht nur ${got}. Steht es in ${got}, fehlt es den anderen Unterklassen, und du müsstest es wiederholen. Gemeinsames steht einmal in der Oberklasse.`, `Too low: according to the text, all objects of ${c} have the attribute ${a}, not only ${got}. In ${got} the other subclasses would lack it and you would have to repeat it. Shared things go once into the superclass.`) };
        else if (khAnc(sc, c).has(got)) tip = { m: M(`Zu hoch: Dann hätten auch ${khDesc(sc, got).filter(x => x !== c && !khAnc(sc, x).has(c) && !khAnc(sc, c).has(x) && !khIsIf(sc, x)).slice(0, 3).join(', ') || 'andere Klassen'} das Attribut ${a}. Der Text nennt es nur für ${c}.`, `Too high: then ${khDesc(sc, got).filter(x => x !== c && !khAnc(sc, x).has(c) && !khAnc(sc, c).has(x) && !khIsIf(sc, x)).slice(0, 3).join(', ') || 'other classes'} would have the attribute ${a} too. The text names it only for ${c}.`) };
        else tip = { m: M(`Der Text nennt ${a} für ${c}.`, `The text names ${a} for ${c}.`) };
      }
      out.push({ f: 'a:' + i, ok: got === c, exp: c, tip, lab: `${t} ${a}` });
    });
    sc.meths.forEach(([sg, c], i) => {
      const got = (V.m || {})[i] || '';
      let tip = null;
      if (got && got !== c) tip = { m: khIsIf(sc, c) && khAnc(sc, got).has(c) ? M(`Die Methode gehört ins Interface ${c}: Dann haben sie alle Klassen mit dieser Fähigkeit, und Teil b kann sie über den Typ ${c} aufrufen. In ${got} darf sie zusätzlich stehen (oder als „+ …“).`, `The method belongs in the interface ${c}: then all classes with this ability have it, and part b can call it through the type ${c}. It may also appear in ${got} (or as “+ …”).`) : M(`${sg} gehört zu ${c}.`, `${sg} belongs to ${c}.`) };
      out.push({ f: 'm:' + i, ok: got === c, exp: c, tip, lab: sg });
    });
    out.push({ f: 'vis', ok: V.vis === 'm', exp: kt('vis_m'), tip: V.vis === 'p' ? { m: M('Datenkapselung: Attribute sind private (−). Von außen kommt man nur über Methoden (Selektoren) an sie heran.', 'Encapsulation: attributes are private (−). From outside they are reached only through methods (selectors).') } : null, lab: kt('vis') });
    return out;
  },
  hint: M('Geh das Rezept durch: Klassen finden, „ist ein“-Pfeile, abstract prüfen, Fähigkeiten als Interfaces, Attribute so hoch wie möglich, Methoden in die Interfaces.', 'Go through the recipe: find the classes, “is a” arrows, check abstract, abilities as interfaces, attributes as high as possible, methods into the interfaces.'),
  sol(I) { const sc = khSc(I.sc); return { steps: khStepObjs(sc), code: khTopo(sc).map(n => khJava(sc, n)).join('\n\n') }; } });

/* 6.3 diagram → Java header */
KHX.push({ id: 'k3', n: '6.3', title: M('Vom Diagramm zum Java-Kopf', 'From diagram to Java header'), src: M('Übersetzen', 'translating'),
  gen(R) {
    const sc = rPick(R, KH_SC), cand = sc.items.filter(i => i.up.length || i.k !== 'class'), it = rPick(R, cand);
    const cp = it.up.filter(p => !khIsIf(sc, p)), ip = it.up.filter(p => khIsIf(sc, p));
    const H = (abs, ext, impl, kw = 'class') => `public ${abs ? 'abstract ' : ''}${kw} ${it.n}${ext ? ' extends ' + ext : ''}${impl ? ' implements ' + impl : ''} {`;
    let opts;
    const right = it.k === 'interface' ? `public interface ${it.n} {` : H(it.k === 'abstract', cp[0], ip.join(', '));
    if (it.k === 'interface') opts = [[right, null], [`public abstract class ${it.n} {`, M('Eine abstrakte Klasse ist kein Interface: Eine Klasse kann nur von einer Klasse erben, aber mehrere Interfaces implementieren.', 'An abstract class is not an interface: a class can inherit from only one class but implement several interfaces.')], [`public class ${it.n} {`, M('Im Diagramm steht «interface»: in Java das Schlüsselwort interface.', 'The diagram says «interface»: in Java, the keyword interface.')]];
    else {
      opts = [[right, null]];
      opts.push([H(it.k !== 'abstract', cp[0], ip.join(', ')), it.k === 'abstract' ? M(`${it.n} ist im Diagramm «abstract»: Das Schlüsselwort abstract fehlt.`, `${it.n} is «abstract» in the diagram: the keyword abstract is missing.`) : M(`${it.n} ist im Diagramm nicht abstract. abstract würde new ${it.n}() verbieten.`, `${it.n} is not abstract in the diagram. abstract would forbid new ${it.n}().`)]);
      if (cp.length && ip.length) { opts.push([H(it.k === 'abstract', [cp[0], ...ip].join(', '), ''), M('Interfaces stehen hinter implements, nicht hinter extends. Und extends erlaubt nur eine Klasse.', 'Interfaces go after implements, not after extends. And extends allows only one class.')]); opts.push([H(it.k === 'abstract', ip[0], [cp[0], ...ip.slice(1)].join(', ')), M(`Vertauscht: ${cp[0]} ist eine Klasse (extends), ${ip[0]} ein Interface (implements).`, `Swapped: ${cp[0]} is a class (extends), ${ip[0]} an interface (implements).`)]); }
      else if (ip.length) { opts.push([H(it.k === 'abstract', ip[0], ip.slice(1).join(', ')), M(`${ip[0]} ist ein Interface: implements, nicht extends.`, `${ip[0]} is an interface: implements, not extends.`)]); opts.push([`public interface ${it.n} extends ${ip.join(', ')} {`, M(`${it.n} ist eine Klasse mit eigenen Objekten, kein Interface.`, `${it.n} is a class with objects of its own, not an interface.`)]); }
      else if (cp.length) { opts.push([H(it.k === 'abstract', '', cp[0]), M(`${cp[0]} ist eine Klasse: extends, nicht implements.`, `${cp[0]} is a class: extends, not implements.`)]); opts.push([H(it.k === 'abstract', cp[0] + ', Object', ''), M('extends erlaubt nur eine Klasse. Object ist ohnehin die Oberklasse ganz oben.', 'extends allows only one class. Object is the superclass at the very top anyway.')]); }
      else { opts.push([`public interface ${it.n} {`, M(`${it.n} hat Attribute; ein Interface kann keine Attribute haben.`, `${it.n} has attributes; an interface cannot have attributes.`)]); opts.push([`public final class ${it.n} {`, M(`final verbietet Unterklassen, ${it.n} hat aber welche.`, `final forbids subclasses, but ${it.n} has some.`)]); }
    }
    let q2;
    if (it.k === 'interface') { const m = sc.meths.find(x => x[1] === it.n)[0]; q2 = { kind: 'm', m, opts: [[`${m};`, null], [`${m} { }`, M('Methoden im Interface haben keinen Rumpf; den schreibt die implementierende Klasse.', 'Methods in an interface have no body; the implementing class writes it.')], [`private ${m};`, M('Interface-Methoden sind öffentlich (+). private ergibt hier keinen Sinn.', 'Interface methods are public (+). private makes no sense here.')]] }; }
    else { const own = sc.attrs.filter(a => a[2] === it.n), a = own.length ? rPick(R, own) : rPick(R, sc.attrs.filter(x => !khIsIf(sc, x[2]))); q2 = { kind: 'a', a, opts: [[`private ${a[0]} ${a[1]};`, null], [`public ${a[0]} ${a[1]};`, M('Im Diagramm steht −: private. public verletzt die Datenkapselung.', 'The diagram says −: private. public violates encapsulation.')], [`${a[0]} ${a[1]};`, M('Ohne Modifikator ist das Attribut im ganzen Paket sichtbar. − bedeutet private.', 'Without a modifier the attribute is visible in the whole package. − means private.')], [`private ${a[1]} ${a[0]};`, M('In Java steht der Typ vor dem Namen: private Typ name;', 'In Java the type comes before the name: private type name;')]] }; }
    return { sc: sc.id, n: it.n, o1: rShuf(R, opts.map((o, i) => [i, ...o])), o2: rShuf(R, q2.opts.map((o, i) => [i, ...o])), q2 };
  },
  body: I => { const sc = khSc(I.sc); return `<p>${esc(lang === 'de' ? `Ausschnitt aus dem Szenario „${tx(sc.title)}“. Der markierte Kasten ist ${I.n}.` : `From the scenario “${tx(sc.title)}”. The marked box is ${I.n}.`)}</p>${khSVG(khModel(sc), { sel: I.n })}`; },
  fields: I => [{ id: 'h', lab: kt(khItem(khSc(I.sc), I.n).k === 'interface' ? 'h_qi' : 'h_q', { n: I.n }), mc: I.o1.map(([i, s]) => [String(i), s]), code: 1 }, { id: 'a', lab: I.q2.kind === 'm' ? kt('m_q', { m: I.q2.m, n: I.n }) : kt('a_q', { a: I.q2.a[1] }), mc: I.o2.map(([i, s]) => [String(i), s]), code: 1 }],
  check: (I, V) => [['h', I.o1], ['a', I.o2]].map(([f, o]) => { const got = o.find(x => String(x[0]) === V[f]); return { f, ok: V[f] === '0', exp: o.find(x => x[0] === 0)[1], tip: got && got[2] ? { m: got[2] } : null }; }),
  hint: M('Pfeil zu einer Klasse: extends (nur eine). Pfeile zu Interfaces: implements (beliebig viele, durch Komma getrennt). «abstract» wird abstract, − wird private.', 'Arrow to a class: extends (only one). Arrows to interfaces: implements (any number, separated by commas). «abstract» becomes abstract, − becomes private.'),
  sol: I => { const sc = khSc(I.sc); return { html: cmBlock('kh-sol3-' + I.n, 'java', khJavaLines(sc, I.n)) }; } });

/* 6.4 part b: cloze */
KHX.push({ id: 'k4', n: '6.4', title: M('Teil b: die Methode mit instanceof', 'Part b: the method with instanceof'), src: M('wie Teil b der Klausuraufgabe', 'like part b of the exam task'),
  gen(R, prev) { const sc = rPick(R, KH_SC.filter(s => s.id !== prev && s.id !== 'stream')); return { sc: sc.id, o: sc.b.gaps.map(g => rShuf(R, [g[0], ...g.slice(1).map(x => x[0])])) }; },
  body: (I, s) => { const sc = khSc(I.sc), b = sc.b; const sel = j => `<select class="kh-gap mono" data-xf="g${j}" aria-label="${esc(kt('gap'))} ${j + 1}"><option value="">${j + 1}: …</option>${I.o[j].map(x => `<option value="${esc(x)}" ${s.vals['g' + j] === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
    const res = s.res || [];
    const code = b.code.map(l => esc(l).replace(/\{(\d)\}/g, (_, j) => { const r = res.find(x => x.f === 'g' + j); return `<span class="kh-gw${r ? (r.ok ? ' ok' : ' no') : ''}">${sel(+j)}</span>`; })).join('\n');
    return `<p><b>${esc(tx(sc.title))}.</b> ${esc(tx(b.task))} ${esc(lang === 'de' ? 'Arrays sind nie null und enthalten kein null.' : 'Arrays are never null and contain no null.')}</p><details class="kh-det"><summary>${esc(kt('model_d'))}</summary>${khSVG(khModel(sc))}</details><pre class="code kh-cloze">${code}</pre>`; },
  fields: () => [], cloze: 1,
  check: (I, V) => khSc(I.sc).b.gaps.map((g, j) => { const got = V['g' + j], w = g.slice(1).find(x => x[0] === got); return { f: 'g' + j, ok: got === g[0], exp: g[0], tip: w ? { m: w[1] } : null, lab: `${kt('gap')} ${j + 1}` }; }),
  hint: M('Prüfe mit instanceof auf das Interface oder die Klasse, die die gesuchte Fähigkeit hat. Danach brauchst du einen Cast, damit der Compiler die Methode sieht: ((Typ) x).methode().', 'Check with instanceof for the interface or class that has the ability you need. Then you need a cast so that the compiler sees the method: ((Type) x).method().'),
  sol: I => { const b = khSc(I.sc).b; return { html: `<pre class="code">${esc(b.code.map(l => l.replace(/\{(\d)\}/g, (_, j) => b.gaps[+j][0])).join('\n'))}</pre>` }; } });

/* 6.5 find the mistakes */
function khMutate(sc, R) {
  const D = khModel(sc), B = n => D.boxes.find(b => b.n === n), stm = [];
  const used = new Set();
  const muts = [];
  const shareA = sc.attrs.map((a, i) => [a, i]).filter(([a]) => khKids(sc, a[2]).filter(k => !khIsIf(sc, k)).length >= 2);
  if (shareA.length) muts.push(() => { const [[t, a, c]] = rPick(R, shareA); const kids = khKids(sc, c); B(c).at = B(c).at.filter(x => x[2] !== a); kids.forEach(k => B(k).at.push(['-', t, a])); used.add('a:' + a); used.add(c); return { e: 1, m: M(`Das Attribut ${a} steht in ${kids.join(', ')}. Es gehört einmal in ${c}.`, `The attribute ${a} appears in ${kids.join(', ')}. It belongs once in ${c}.`), w: M(`Alle Objekte von ${c} haben ${a}. Wer es in jede Unterklasse schreibt, wiederholt sich, und Code mit dem Typ ${c} kommt nicht an den Selektor.`, `All objects of ${c} have ${a}. Writing it into every subclass repeats it, and code using the type ${c} cannot reach the selector.`) }; });
  const abs = sc.items.filter(i => i.k === 'abstract');
  if (abs.length) muts.push(() => { const it = rPick(R, abs); if (used.has(it.n)) return null; B(it.n).k = 'class'; used.add(it.n + ':k'); return { e: 1, m: M(`${it.n} müsste abstract sein.`, `${it.n} should be abstract.`), w: it.why }; });
  const cont = sc.items.filter(i => !i.up.length && !khKids(sc, i.n).length);
  if (cont.length) muts.push(() => { const it = cont[0], u = D.uses.find(x => x[0] === it.n); if (!u) return null; D.uses = D.uses.filter(x => x !== u); D.inh.push([it.n, u[1]]); used.add(it.n); return { e: 1, m: M(`${it.n} darf nicht von ${u[1]} erben.`, `${it.n} must not inherit from ${u[1]}.`), w: sc.traps[it.n + '>' + u[1]] || M(`${it.n} hat ${u[1]}-Objekte, ist aber keines: benutzt-Pfeil statt Vererbung.`, `${it.n} has ${u[1]} objects but is not one: a uses arrow instead of inheritance.`) }; });
  muts.push(() => { const c = rPick(R, sc.attrs.filter(a => !used.has('a:' + a[1]))); if (!c) return null; const x = B(c[2]).at.find(y => y[2] === c[1]); if (!x) return null; x[0] = '+'; used.add('a:' + c[1]); return { e: 1, m: M(`${c[1]} in ${c[2]} verletzt die Datenkapselung.`, `${c[1]} in ${c[2]} violates encapsulation.`), w: M('Attribute sind private (−); im Diagramm steht hier +.', 'Attributes are private (−); the diagram shows + here.') }; });
  const ifs = sc.items.filter(i => i.k === 'interface' && sc.items.some(c => c.up.includes(i.n) && c.up.some(p => !khIsIf(sc, p))));
  if (ifs.length) muts.push(() => { const it = rPick(R, ifs); if (used.has(it.n + ':k')) return null; B(it.n).k = 'abstract'; D.boxes.forEach(b => { b.dots = false; }); used.add(it.n + ':k'); const two = sc.items.find(c => c.up.includes(it.n) && c.up.some(p => !khIsIf(sc, p))); return { e: 1, m: M(`${it.n} müsste ein Interface sein.`, `${it.n} should be an interface.`), w: M(`So hätte ${two.n} zwei Oberklassen (${two.up.join(', ')}). Java erlaubt nur eine; die Fähigkeit wird ein Interface.`, `Then ${two.n} would have two superclasses (${two.up.join(', ')}). Java allows only one; the ability becomes an interface.`) }; });
  const picked = [], want = rPick(R, [1, 2, 2, 3]);
  for (const f of rShuf(R, muts)) { if (picked.length >= want) break; const r = f(); if (r) picked.push(r); }
  /* statements that sound plausible but are not mistakes */
  const fake = [];
  const inh = sc.attrs.filter(a => khKids(sc, a[2]).length && !used.has('a:' + a[1]) && !used.has(a[2]));
  if (inh.length) { const [t, a, c] = rPick(R, inh), k = rPick(R, khKids(sc, c).filter(x => !khIsIf(sc, x))); if (k) fake.push({ e: 0, m: M(`In ${k} fehlt das Attribut ${a}.`, `The attribute ${a} is missing in ${k}.`), w: M(`${k} erbt ${a} von ${c}. Geerbtes schreibt man nicht noch einmal hin.`, `${k} inherits ${a} from ${c}. Inherited members are not written down again.`) }); }
  const both = sc.items.filter(i => i.up.length >= 2 && i.up.some(p => !khIsIf(sc, p)) && !used.has(i.up.find(p => khIsIf(sc, p)) + ':k'));
  if (both.length) { const it = rPick(R, both); fake.push({ e: 0, m: M(`${it.n} darf nicht gleichzeitig von einer Klasse erben und ein Interface implementieren.`, `${it.n} must not inherit from a class and implement an interface at the same time.`), w: M('Doch: extends für eine Klasse und implements für beliebig viele Interfaces gehen zusammen.', 'Yes it may: extends for one class and implements for any number of interfaces go together.') }); }
  const conc = sc.items.filter(i => i.k === 'class' && khKids(sc, i.n).some(k => !khIsIf(sc, k)));
  if (conc.length) { const it = rPick(R, conc); fake.push({ e: 0, m: M(`${it.n} müsste abstract sein, weil es Unterklassen hat.`, `${it.n} should be abstract because it has subclasses.`), w: M(`Unterklassen allein machen eine Klasse nicht abstract. ${it.why.de}`, `Subclasses alone do not make a class abstract. ${it.why.en}`) }); }
  const dots = D.boxes.filter(b => b.dots);
  if (dots.length) { const b = rPick(R, dots); fake.push({ e: 0, m: M(`In ${b.n} fehlen die Methoden des Interfaces.`, `The methods of the interface are missing in ${b.n}.`), w: M('„+ …“ kürzt die implementierten Methoden ab; das ist in der Klausur ausdrücklich erlaubt.', '“+ …” abbreviates the implemented methods; the exam explicitly allows this.') }); }
  if (cont.length && !used.has(cont[0].n)) { const u = D.uses.find(x => x[0] === cont[0].n); if (u) fake.push({ e: 0, m: M(`${u[0]} müsste von ${u[1]} erben, weil es ${u[1]}-Objekte enthält.`, `${u[0]} should inherit from ${u[1]} because it holds ${u[1]} objects.`), w: sc.traps[u[0] + '>' + u[1]] || M('Enthalten ist eine hat-Beziehung: Attribut und benutzt-Pfeil, keine Vererbung.', 'Holding is a has relation: an attribute and a uses arrow, not inheritance.') }); }
  fake.push({ e: 0, m: M('Im Diagramm fehlen die Konstruktoren.', 'The constructors are missing in the diagram.'), w: M('Konstruktoren und Selektoren schreibt man in dieser Klausuraufgabe ausdrücklich nicht hin.', 'In this exam task, constructors and selectors are explicitly left out.') });
  fake.push({ e: 0, m: M('Für String fehlt ein eigener Kasten.', 'A box of its own for String is missing.'), w: M('Vordefinierte Klassen wie String bekommen keinen Kasten.', 'Predefined classes such as String get no box.') });
  const st = rShuf(R, [...picked, ...rShuf(R, fake).slice(0, 5 - picked.length)]);
  D.uses = khUses(D.boxes).filter(u => !D.inh.some(e => e[0] === u[0] && e[1] === u[1]));
  return { D, st };
}
KHX.push({ id: 'k5', n: '6.5', title: M('Finde die Fehler', 'Find the mistakes'), src: M('Korrektur wie in der Klausur', 'marking as in the exam'),
  gen(R, prev) { const sc = rPick(R, KH_POOL.filter(s => s.id !== prev)); const { D, st } = khMutate(sc, R); return { sc: sc.id, D, st }; },
  body: I => { const sc = khSc(I.sc); return `<p>${esc(lang === 'de' ? `Ein Entwurf zum Szenario „${tx(sc.title)}“. ${kt('stmt_q')}` : `A design for the scenario “${tx(sc.title)}”. ${kt('stmt_q')}`)}</p><details class="kh-det"><summary>${esc(lang === 'de' ? 'Aufgabentext' : 'Task text')}</summary>${khTextHTML(sc)}</details>${khSVG(I.D)}`; },
  fields: I => I.st.map((s, j) => ({ id: 's' + j, lab: s.m, chk: 1 })),
  check: (I, V) => I.st.map((s, j) => { const got = V['s' + j] === '1'; return { f: 's' + j, ok: got === !!s.e, exp: kt(s.e ? 'is_err' : 'no_err'), tip: got !== !!s.e ? { m: s.w } : null }; }),
  hint: M('Prüfe drei Dinge: Steht etwas doppelt, das in die Oberklasse gehört? Hat eine Klasse zwei Oberklassen? Ist „hat beliebig viele“ als Vererbung gezeichnet? Und denk daran: Geerbtes steht nicht noch einmal im Kasten.', 'Check three things: is something duplicated that belongs in the superclass? Does a class have two superclasses? Is “has any number of” drawn as inheritance? And remember: inherited members do not appear in the box again.'),
  sol: I => { const sc = khSc(I.sc); return { html: `<ul class="kh-sol">${I.st.map(s => `<li><b>${esc(kt(s.e ? 'is_err' : 'no_err'))}:</b> ${esc(tx(s.m))} <span class="muted">${esc(tx(s.w))}</span></li>`).join('')}</ul><p class="small"><b>${esc(kt('model_d'))}</b></p>${khSVG(khModel(sc))}` }; } });

/* ---------- state ---------- */
const KHKEY = 'hoarelab-classes';
let KHS = (() => { try { const j = JSON.parse(localStorage.getItem(KHKEY)); if (j && j.v === 1) return j; } catch (e) {} return { v: 1, x: {} }; })();
function khSave() { try { localStorage.setItem(KHKEY, JSON.stringify(KHS)); } catch (e) {} }
const KHI = {};
const khDef = id => KHX.find(d => d.id === id);
function khSt(id) { return KHS.x[id] || (KHS.x[id] = { seed: newSeed(), vals: {} }); }
function khInst(def) { const s = khSt(def.id); if (!KHI[def.id] || KHI[def.id].seed !== s.seed) KHI[def.id] = { seed: s.seed, I: def.gen(tRng(s.seed), s.prev), sol: null }; return KHI[def.id]; }

/* ---------- 6.2 form and live diagram ---------- */
const khLab = (V, n) => khNameOk((V.nm || {})[n]) ? V.nm[n].trim() : n;
const khNameOk = s => typeof s === 'string' && /^[A-Za-zÄÖÜäöüß_$][A-Za-z0-9ÄÖÜäöüß_$]*$/.test(s.trim());
function khStudentModel(sc, V) {
  const K = V.k || {}, U = V.u || {};
  const boxes = sc.items.map(i => ({ n: i.n, label: khLab(V, i.n), k: K[i.n] || '', at: [], me: [] }));
  const B = Object.fromEntries(boxes.map(b => [b.n, b]));
  const ty = t => t.replace(/^(\w+)(\[\])?$/, (m, b, arr) => (B[b] ? B[b].label : b) + (arr || ''));
  sc.attrs.forEach(([t, a], i) => { const c = (V.a || {})[i]; if (B[c]) B[c].at.push([V.vis === 'p' ? '+' : V.vis === 'm' ? '-' : '?', ty(t), a]); });
  sc.meths.forEach(([sg], i) => { const c = (V.m || {})[i]; if (B[c]) B[c].me.push(['+', sg]); });
  const inh = []; sc.items.forEach(i => (U[i.n] || []).forEach(p => { if (B[p] && p !== i.n) inh.push([i.n, p]); }));
  boxes.forEach(b => { if (b.k !== 'interface' && inh.some(([c, p]) => c === b.n && B[p].k === 'interface')) b.dots = true; });
  const uses = []; sc.attrs.forEach(([t, , c], i) => { const base = t.replace(/\[\]$/, ''); const at = (V.a || {})[i]; if (B[base] && B[at] && at !== base && !uses.some(u => u[0] === at && u[1] === base)) uses.push([at, base]); });
  return { boxes, inh, uses: uses.filter(u => !inh.some(e => e[0] === u[0] && e[1] === u[1])) };
}
function khFormHTML(def, I, s) {
  const sc = khSc(I.sc), V = s.vals, res = s.res || [];
  const R = f => res.find(r => r.f === f);
  const mark = r => r ? (r.ok ? '<span class="kh-ok" aria-label="richtig">✓</span>' : '<span class="kh-no" aria-label="falsch">✗</span>') : '';
  const fbk = r => r && !r.ok ? `<span class="lxexp">${esc(txt('expected'))} <span class="mono">${esc(r.exp)}</span></span>${dgBox(r.tip)}` : '';
  const names = sc.items.map(i => i.n);
  const rows = sc.items.map(it => {
    const k = (V.k || {})[it.n] || '', up = (V.u || {})[it.n] || [], rk = R('k:' + it.n), ru = R('u:' + it.n);
    const nm = (V.nm || {})[it.n] ?? '', bad = nm.trim() && !khNameOk(nm);
    return `<div class="kh-row"><div class="kh-rh"><input class="mono kh-nm${bad ? ' bad' : ''}" data-khnm="${esc(it.n)}" value="${esc(nm)}" placeholder="${esc(it.n)}" aria-label="${esc(kt('nm_l', { n: it.n }))}" spellcheck="false" autocomplete="off" maxlength="30"><select data-khk="${esc(it.n)}" aria-label="${esc(it.n)}: ${esc(kt('k_none'))}"><option value="">${esc(kt('k_none'))}</option>${['class', 'abstract', 'interface'].map(x => `<option value="${x}" ${k === x ? 'selected' : ''}>${esc(kt('k_' + x))}</option>`).join('')}</select>${mark(rk)}</div>${fbk(rk)}<div class="kh-up"><span class="small muted">${esc(kt('up'))}</span>${names.filter(n => n !== it.n).map(n => `<button type="button" class="kh-chip mono" data-khu="${esc(it.n)}" data-p="${esc(n)}" aria-pressed="${up.includes(n)}">${esc(khLab(V, n))}</button>`).join('')}${mark(ru)}</div>${fbk(ru)}</div>`;
  }).join('');
  const opt = (sel) => `<option value="">${esc(kt('choose'))}</option>${names.map(n => `<option value="${esc(n)}" ${sel === n ? 'selected' : ''}>${esc(khLab(V, n))}</option>`).join('')}`;
  const mem = sc.attrs.map(([t, a], i) => { const r = R('a:' + i); return `<div class="kh-mrow"><span class="mono kh-mn">${esc(t)} ${esc(a)}</span><select data-kha="${i}" aria-label="${esc(a)}: ${esc(kt('where'))}">${opt((V.a || {})[i])}</select>${mark(r)}${fbk(r)}</div>`; }).join('')
    + sc.meths.map(([sg], i) => { const r = R('m:' + i); return `<div class="kh-mrow"><span class="mono kh-mn">${esc(sg)}</span><select data-khm="${i}" aria-label="${esc(sg)}: ${esc(kt('where'))}">${opt((V.m || {})[i])}</select>${mark(r)}${fbk(r)}</div>`; }).join('');
  const rv = R('vis');
  const vis = `<fieldset class="lxf tex-fs"><legend>${esc(kt('vis'))}</legend><div class="lxmc tex-mc">${[['m', kt('vis_m')], ['p', kt('vis_p')]].map(([v, l]) => `<label class="lxopt"><input type="radio" name="kh-vis-${s.nm || def.id}" data-khv="${v}" ${V.vis === v ? 'checked' : ''}> <span>${esc(l)}</span></label>`).join('')}</div>${mark(rv)}${fbk(rv)}</fieldset>`;
  return `<div class="kh-build"><div class="kh-form"><h4>${esc(kt('boxes'))}</h4><p class="small muted">${esc(kt('nm_h'))}</p>${rows}<h4>${esc(kt('members'))}</h4>${mem}${vis}</div><div class="kh-live"><h4>${esc(kt('live'))}</h4><div class="kh-live-d" data-khlive>${khLiveHTML(sc, V)}</div></div></div>`;
}
function khLiveHTML(sc, V) {
  const D = khStudentModel(sc, V);
  const openA = sc.attrs.filter((_, i) => !(V.a || {})[i]).map(([t, a]) => `${t} ${a}`), openM = sc.meths.filter((_, i) => !(V.m || {})[i]).map(m => m[0]);
  const open = [...openA, ...openM];
  return khSVG(D, { label: kt('live') }) + (open.length ? `<p class="small muted kh-open"><b>${esc(kt('open'))}:</b> ${open.map(x => `<span class="mono">${esc(x)}</span>`).join(' · ')}</p>` : '');
}

/* ---------- rendering of cards ---------- */
function khFieldHTML(def, f, s, res) {
  const v = s.vals[f.id] ?? '', it = res ? res.find(r => r.f === f.id) : null;
  const lab = esc(tx(f.lab));
  if (f.sel) return `<div class="lxf kh-self"><span class="kh-q">${lab}</span><span class="row"><select data-xf="${f.id}" aria-label="${lab}"><option value="">${esc(kt('choose'))}</option>${f.mc.map(([k, l]) => `<option value="${esc(k)}" ${v === k ? 'selected' : ''}>${esc(tx(l))}</option>`).join('')}</select>${it ? (it.ok ? '<span class="kh-ok">✓</span>' : '<span class="kh-no">✗</span>') : ''}</span>${it && !it.ok ? `<span class="lxexp">${esc(txt('expected'))} ${esc(tx(it.exp))}</span>${dgBox(it.tip)}` : ''}</div>`;
  if (f.chk) return `<label class="lxopt kh-chk ${it ? (it.ok ? 'right' : 'wrong') : ''}"><input type="checkbox" data-xf="${f.id}" ${v === '1' ? 'checked' : ''}> <span>${lab}</span>${it ? `<span class="small ${it.ok ? 'kh-okt' : 'kh-not'}">${esc(it.exp)}</span>` : ''}</label>${it && !it.ok ? dgBox(it.tip) : ''}`;
  const inp = `<div class="lxmc tex-mc${f.code ? ' kh-codeopts' : ''}">${f.mc.map(([k, l]) => `<label class="lxopt ${it && !it.ok && tx(l) === tx(it.exp) ? 'right' : ''}"><input type="radio" name="kx-${def.id}-${f.id}" data-xf="${f.id}" value="${esc(k)}" ${v === k ? 'checked' : ''}> <span class="${f.code ? 'mono' : ''}">${esc(tx(l))}</span></label>`).join('')}</div>`;
  const fb = it ? (it.ok ? dgBox(null) : `<span class="lxexp">${esc(txt('expected'))} <span class="${f.code ? 'mono' : ''}">${esc(tx(it.exp))}</span></span>${dgBox(it.tip)}`) : '';
  return `<fieldset class="lxf tex-fs"><legend>${lab}${it ? (it.ok ? ' <span class="kh-ok">✓</span>' : ' <span class="kh-no">✗</span>') : ''}</legend>${inp}${fb}</fieldset>`;
}
function khCardHTML(def) {
  const s = khSt(def.id), X = khInst(def), I = X.I, res = s.res || null;
  const pts = res ? res.filter(r => r.ok).length : 0, tot = res ? res.length : 0;
  const badge = res ? `<span class="lxbadge ${pts === tot ? 'full' : pts ? 'part' : 'zero'}">${esc(txt('score', { p: pts, t: tot }))}</span>` : '';
  let sol = '';
  if (s.sol) {
    if (!X.sol || X.slang !== lang) { X.sol = def.sol(I); X.slang = lang; }
    const S = X.sol;
    sol = `<div class="tex-sol"><span class="lab">${esc(lt('solution'))}</span>${S.html || ''}${S.steps ? stepView('kh-sol-' + def.id + '-' + X.seed + lang, S.steps) : ''}${S.code ? `<details class="kh-det"><summary>${esc(kt('code'))}</summary><pre class="code">${esc(S.code)}</pre></details>` : ''}</div>`;
  }
  const hint = s.hint ? `<div class="fb info"><span class="lab">${esc(txt('hint'))}</span><span>${esc(tx(def.hint))}</span></div>` : '';
  const fields = def.fields(I);
  const fieldsHTML = def.custom ? khFormHTML(def, I, s) : def.cloze ? khClozeFb(def, s) : `<div class="lxfields">${fields.map(f => khFieldHTML(def, f, s, res)).join('')}</div>`;
  const ans = JSON.stringify(s.vals).slice(0, 280);
  return `<article class="xt tex kh-x${def.big ? ' kh-big' : ''}" data-khx="${def.id}" id="khx-${def.id}">
    <div class="xt-h"><span class="xt-n">${def.n}</span><h3>${esc(tx(def.title))}</h3><span class="tex-src">${esc(tx(def.src))}</span>${badge}</div>
    ${def.body(I, s)}
    ${fieldsHTML}
    <div class="row"><button type="button" class="btn primary" data-ka="check">${esc(txt('check'))}</button><button type="button" class="btn" data-ka="hint" aria-pressed="${!!s.hint}">${esc(txt('hint'))}</button><button type="button" class="btn" data-ka="sol" aria-expanded="${!!s.sol}">${esc(s.sol ? txt('solhide') : txt('sol'))}</button><button type="button" class="btn ghost" data-ka="new">↻ ${esc(txt('fresh'))}</button>${reportLink({ area: 'Klassenhierarchie', id: def.id + '#' + X.seed, name: tx(def.title), answer: ans })}</div>
    ${hint}${sol}
  </article>`;
}
function khClozeFb(def, s) {
  const res = s.res; if (!res) return '';
  const bad = res.filter(r => !r.ok);
  if (!bad.length) return dgBox(null);
  return `<div class="kh-cfb">${bad.map(r => `<div><b>${esc(r.lab)}:</b> <span class="lxexp">${esc(txt('expected'))} <span class="mono">${esc(r.exp)}</span></span>${dgBox(r.tip)}</div>`).join('')}</div>`;
}
function khScrollSel(root) { (root || document).querySelectorAll('.khd-wrap').forEach(w => { const g = w.querySelector('.khb.sel'); if (!g || w.scrollWidth <= w.clientWidth) return; const r = g.getBoundingClientRect(), wr = w.getBoundingClientRect(); w.scrollLeft += r.left - wr.left - (wr.width - r.width) / 2; }); }
function renderKhEx() {
  const root = document.getElementById('kh-ex-d'); if (!root) return;
  root.innerHTML = `<p class="small muted">${esc(kt('note'))}</p><div class="xts">${KHX.map(khCardHTML).join('')}</div>`;
  requestAnimationFrame(() => khScrollSel(root));
}
function khRerender(id, focusSel) {
  const el = document.getElementById('khx-' + id); if (!el) return;
  const tmp = document.createElement('div'); tmp.innerHTML = khCardHTML(khDef(id)); const neu = tmp.firstElementChild; el.replaceWith(neu);
  if (focusSel) neu.querySelector(focusSel)?.focus({ preventScroll: true });
  requestAnimationFrame(() => khScrollSel(neu));
}
/* selector that finds the same control again after a card is redrawn */
function khFocusSel(el) {
  if (!el || !el.closest || !el.closest('[data-khx]')) return null;
  for (const k of ['khnm', 'khk', 'kha', 'khm', 'khv', 'xf', 'ka']) if (el.dataset && el.dataset[k] !== undefined) { const at = 'data-' + k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()); return `[${at}="${CSS.escape(el.dataset[k])}"]${el.dataset.p ? `[data-p="${CSS.escape(el.dataset.p)}"]` : ''}`; }
  if (el.dataset && el.dataset.khu) return `[data-khu="${CSS.escape(el.dataset.khu)}"][data-p="${CSS.escape(el.dataset.p)}"]`;
  return null;
}
function khLive(card) {
  const id = card.dataset.khx, def = khDef(id), I = khInst(def).I, box = card.querySelector('[data-khlive]');
  if (box) box.innerHTML = khLiveHTML(khSc(I.sc), khSt(id).vals);
}
function khCollect(card, s) {
  card.querySelectorAll('[data-xf]').forEach(i => { if (i.type === 'radio') { if (i.checked) s.vals[i.dataset.xf] = i.value; } else if (i.type === 'checkbox') s.vals[i.dataset.xf] = i.checked ? '1' : ''; else s.vals[i.dataset.xf] = i.value; });
}
function khClick(e) {
  if (stepClick(e)) return true;
  const nb = e.target.closest('#kh-note-d [data-khn]'); if (nb) { KHP.note = nb.dataset.khn; khNote(); document.querySelector(`#kh-note-d [data-khn="${CSS.escape(KHP.note)}"]`)?.focus({ preventScroll: true }); return true; }
  const ub = e.target.closest('[data-khu]');
  if (ub) { const card = ub.closest('[data-khx]'), s = khSt(card.dataset.khx), U = s.vals.u || (s.vals.u = {}), n = ub.dataset.khu, p = ub.dataset.p, a = U[n] || (U[n] = []); const i = a.indexOf(p); if (i >= 0) a.splice(i, 1); else a.push(p); ub.setAttribute('aria-pressed', String(i < 0)); khSave(); khLive(card); return true; }
  const b = e.target.closest('[data-ka]'); if (!b) return false;
  const card = b.closest('[data-khx]'), id = card.dataset.khx, def = khDef(id), s = khSt(id), a = b.dataset.ka;
  if (a === 'check') {
    if (!def.custom) khCollect(card, s);
    s.res = def.check(khInst(def).I, s.vals); gcEvent('klassen-geprueft-' + def.id);
    s.res.forEach(r => { try { stRecord('oo-design', r.ok, r.tip); } catch (er) {} });
  }
  if (a === 'hint') s.hint = !s.hint;
  if (a === 'sol') s.sol = !s.sol;
  if (a === 'new') { const I = khInst(def).I; KHS.x[id] = { seed: newSeed(), vals: {}, prev: I.sc }; }
  khSave(); khRerender(id, `[data-ka="${a}"]`);
  return true;
}
function khChange(e) {
  if (cmToggle(e)) return true;
  const card = e.target.closest('[data-khx]'); if (!card) return false;
  const s = khSt(card.dataset.khx), t = e.target;
  if (t.dataset.khnm) { (s.vals.nm = s.vals.nm || {})[t.dataset.khnm] = t.value; khSave(); const id = card.dataset.khx; setTimeout(() => khRerender(id, khFocusSel(document.activeElement)), 0); return true; }
  if (t.dataset.khk) { (s.vals.k = s.vals.k || {})[t.dataset.khk] = t.value; }
  else if (t.dataset.kha !== undefined) { (s.vals.a = s.vals.a || {})[t.dataset.kha] = t.value; }
  else if (t.dataset.khm !== undefined) { (s.vals.m = s.vals.m || {})[t.dataset.khm] = t.value; }
  else if (t.dataset.khv) { s.vals.vis = t.dataset.khv; }
  else if (t.dataset.xf) { khCollect(card, s); khSave(); return true; }
  else return false;
  khSave(); khLive(card); return true;
}
function renderClasses() {
  try { khWhy(); khNote(); khRecipe(); khCode(); renderKhEx(); } catch (e) { console.error(e); }
}
function initClasses() {
  const view = document.getElementById('view-classes'); if (!view) return;
  view.addEventListener('click', khClick);
  view.addEventListener('change', khChange);
  view.addEventListener('input', e => { const t = e.target.closest('[data-khnm]'); if (!t) return; const card = t.closest('[data-khx]'), s = khSt(card.dataset.khx); (s.vals.nm = s.vals.nm || {})[t.dataset.khnm] = t.value; t.classList.toggle('bad', !!t.value.trim() && !khNameOk(t.value)); khSave(); khLive(card); });
  view.addEventListener('keydown', e => { const nb = e.target.closest('#kh-note-d [data-khn]'); if (nb && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); nb.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
}

/* ---------- Täglich: two short task types ---------- */
const KH_TAGWHY = {
  abs: M('„Jedes X ist ein A, B oder C“ zählt alle Arten auf. Es gibt also keine Objekte, die nur X sind: X wird abstract, und A, B, C bekommen einen Pfeil zu X.', '“Every X is an A, B or C” lists all kinds. So there are no objects that are just X: X becomes abstract, and A, B, C get an arrow to X.'),
  sub: M('„A sind spezielle X“: A ist eine Unterklasse, also ein Pfeil von A zu X (extends).', '“A are special X”: A is a subclass, so an arrow from A to X (extends).'),
  conc: M('„Es gibt auch X, die keine … sind“: X braucht eigene Objekte und bleibt eine normale Klasse, obwohl es Unterklassen hat.', '“There are also X that are not …”: X needs objects of its own and stays an ordinary class, even though it has subclasses.'),
  iface: M('Eine Fähigkeit mit Methoden, die Klassen aus verschiedenen Zweigen teilen: ein Interface mit diesen Methoden, Pfeile von den Klassen dorthin (implements).', 'An ability with methods shared by classes from different branches: an interface with these methods, arrows from the classes to it (implements).'),
  attr: M('Ein einzelner Wert (Zahl, Text, ja/nein) wird ein private Attribut in der Klasse, für die der Text ihn nennt, so hoch wie möglich.', 'A single value (number, text, yes/no) becomes a private attribute in the class the text names it for, as high as possible.'),
  arr: M('„Beliebig viele“ Objekte einer anderen Klasse werden ein Array-Attribut, dazu ein benutzt-Pfeil. Das ist eine hat-Beziehung, keine Vererbung.', '“Any number of” objects of another class become an array attribute, plus a uses arrow. That is a has relation, not inheritance.')
};
function khDailyS(seed) {
  const R = tRng(seed), tag = rPick(R, KH_TAGS);
  const q = rPick(R, KH_SC.flatMap(sc => sc.text.map(([m, t]) => ({ m, t }))).filter(x => x.t === tag));
  return {
    topic: 'khs', link: '#kh-words', kind: 'mc', xp: { tag, q: q.m }, answer: KH_TAGS.indexOf(tag),
    opts: KH_TAGS.map(t => M(KHT.de['tag_' + t], KHT.en['tag_' + t])),
    body() { return `<p>${esc(lang === 'de' ? 'Welche Entscheidung im Klassendiagramm verlangt dieser Satz aus einem Aufgabentext vor allem?' : 'Which decision in the class diagram does this sentence from a task text call for above all?')}</p><blockquote class="dl-khq">${esc(tx(q.m))}</blockquote>`; },
    check(v) { if (v.a === undefined || v.a === '') return { err: '' }; const got = KH_TAGS[+v.a]; return { ok: got === tag, tip: got !== tag ? { m: KH_TAGTIP[tag + '>' + got] || KH_TAGWHY[tag] } : null }; },
    solution() { return `<p><b>${esc(kt('tag_' + tag))}.</b> ${esc(tx(KH_TAGWHY[tag]))}</p>`; }
  };
}
function khDailyH(seed) {
  const I = khDef('k3').gen(tRng(seed)), sc = khSc(I.sc), isIf = khItem(sc, I.n).k === 'interface';
  return {
    topic: 'khh', link: '#kh-code', kind: 'mc', xp: { sc, n: I.n, right: I.o1.find(o => o[0] === 0)[1] }, mono: true, answer: I.o1.findIndex(o => o[0] === 0),
    opts: I.o1.map(o => o[1]),
    body() { return `<p>${esc(kt(isIf ? 'h_qi' : 'h_q', { n: I.n }))} ${esc(lang === 'de' ? `(Szenario „${tx(sc.title)}“, der markierte Kasten)` : `(scenario “${tx(sc.title)}”, the marked box)`)}</p>${khSVG(khModel(sc, { only: [I.n, ...khItem(sc, I.n).up, ...khKids(sc, I.n)] }), { sel: I.n })}`; },
    check(v) { if (v.a === undefined || v.a === '') return { err: '' }; const o = I.o1[+v.a]; return { ok: o[0] === 0, tip: o[0] !== 0 && o[2] ? { m: o[2] } : null }; },
    solution() { return `<p>${esc(lang === 'de' ? 'Pfeil zu einer Klasse: extends (nur eine). Pfeile zu Interfaces: implements. «abstract» wird abstract.' : 'Arrow to a class: extends (only one). Arrows to interfaces: implements. «abstract» becomes abstract.')}</p><pre class="code">${esc(khJava(sc, I.n))}</pre>`; }
  };
}
