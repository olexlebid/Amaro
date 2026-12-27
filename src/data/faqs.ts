// All FAQ copy in one place: each course page shows its own category, /faq
// shows every category. Will move to the `faq` collection (CLAUDE.md §6.2).
export type FaqKey = "allgemein" | "kinder" | "schueler" | "hochzeit" | "paare" | "teams" | "location";

interface FaqCategory {
  label: string;
  items: { question: string; answer: string }[];
}

const q = (question: string, answer: string) => ({ question, answer });

export const faqs: Record<FaqKey, FaqCategory> = {
  // Same questions as the Startseite.
  allgemein: {
    label: "Allgemein",
    items: [
      q("Was soll ich zur ersten Probestunde anziehen?", "Bequeme Kleidung und Sportschuhe reichen völlig. Für Kinder empfehlen wir Turnschuhe ohne dunkle Sohle, die den Boden markieren."),
      q("Dürfen Eltern beim Unterricht zuschauen?", "Ja, bei der ersten Probestunde sind Eltern jederzeit willkommen. Danach lassen wir den Kindern gern ihren eigenen Raum."),
      q("Brauche ich für den Paartanzkurs einen festen Partner?", "Nein, wir gleichen unsere Gruppen aktiv aus. Auch alleine kann man bei uns einsteigen."),
      q("Wie läuft die Anmeldung ab?", "Über unser Buchungssystem wählst du Kurs, Alter und einen freien Termin und meldest dich in wenigen Minuten online an. Kein Anruf nötig."),
      q("Sind die Kurse mit dem Bildungspaket (BuT) kombinierbar?", "Ja, unsere Kinder- und Jugendkurse sind mit BuT kombinierbar. Sprich uns bei der Anmeldung einfach darauf an."),
    ],
  },
  kinder: {
    label: "Kindertanz & Hip-Hop",
    items: [
      q("Was soll mein Kind zur ersten Stunde anziehen?", "Bequeme Kleidung, in der es sich gut bewegen kann, und saubere Turnschuhe ohne abfärbende Sohle. Mehr braucht es nicht."),
      q("Wie läuft die Probestunde ab?", "Ankommen, aufwärmen, erste Moves, zeigen: vier Beats, eine Stunde. Danach entscheidet ihr in Ruhe, ob die Gruppe passt."),
      q("Darf ich beim Unterricht zuschauen?", "Bei der Probestunde auf jeden Fall. Im regulären Training tanzen die Kinder meist lieber unter sich."),
      q("Mein Kind ist eher schüchtern. Ist Tanzen trotzdem etwas für es?", "Gerade dann. Niemand muss allein vortanzen, die Gruppen sind klein und das Selbstvertrauen wächst mit jeder Stunde."),
      q("Was passiert bei verpassten Stunden?", "Verpasste Stunden könnt ihr in Absprache in einer passenden Gruppe nachholen."),
      q("Wird der Kurs finanziell gefördert?", "Viele Krankenkassen bezuschussen Kinder- und Jugendkurse, außerdem sind sie mit dem Bildungspaket (BuT) kombinierbar."),
    ],
  },
  schueler: {
    label: "Schülerkurse",
    items: [
      q("Muss ich mit einem Partner oder einer Partnerin kommen?", "Nein, du kannst dich auch allein anmelden. Wir sorgen während des Kurses für einen fairen Wechsel der Partner."),
      q("Was zieht man zum Abiball an?", "Anzug oder Kleid und Schuhe mit glatter Sohle, in denen du gut drehen kannst. Wir geben dir vorher Tipps im Kurs."),
      q("Ich habe noch nie getanzt. Passt der Kurs trotzdem zu mir?", "Ja. Im Grundkurs starten alle bei null, niemand hat einen Vorsprung."),
      q("Ist der Kurs mit dem Bildungspaket (BuT) kombinierbar?", "Ja. Sprecht uns bei der Anmeldung einfach darauf an, wir helfen beim Antrag."),
    ],
  },
  hochzeit: {
    label: "Hochzeitstanz",
    items: [
      q("Wann sollten wir mit dem Üben anfangen?", "Ideal sind zwei bis drei Monate vor der Hochzeit. Aber auch vier Wochen reichen für einen Crashkurs oder das Privatstunden-Paket. Später Anfang ist besser als kein Anfang."),
      q("Wir haben noch keinen Song. Ist das ein Problem?", "Überhaupt nicht. Bringt zwei, drei Favoriten mit. Wir sagen euch ehrlich, welcher sich gut tanzen lässt, und helfen bei der Auswahl."),
      q("Sollte ich in den Hochzeitsschuhen trainieren?", "Spätestens bei der Generalprobe, ja. Davor reichen bequeme Schuhe mit glatter Sohle. Beim langen Kleid hilft ein Übungsrock."),
      q("Können wir eine eigene Choreografie zu unserem Song bekommen?", "Ja. In den Privatstunden und im Hochzeits-Paket entsteht eure eigene Choreo, abgestimmt auf Song, Kleid und Location."),
      q("Was ist der Musikschnitt im Paket?", "Wir kürzen und mischen euren Song passgenau zur Choreo, damit der Tanz genau dann endet, wenn ihr es wollt."),
      q("Klappt das wirklich, wenn wir beide zwei linke Füße haben?", "Ja. Die Choreo passt sich euch an, nicht umgekehrt. Fast alle Paare starten ohne Vorerfahrung."),
    ],
  },
  paare: {
    label: "Gesellschaftstanz",
    items: [
      q("Was passiert, wenn wir wegen einer Dienstreise einen Termin verpassen?", "Kein Problem. Bei uns verfällt keine Stunde einfach so: Ihr holt versäumte Termine in Absprache mit uns in einer anderen Gruppe nach."),
      q("Was, wenn einer von uns schon tanzen kann und der andere nicht?", "Dann startet ihr gemeinsam im Grundkurs oder Crashkurs. Wer schon tanzen kann, lernt dabei das Führen bzw. Folgen neu kennen. Das macht beiden Spaß."),
      q("In welchen Schuhen sollten wir kommen?", "Bequeme Schuhe mit glatter Sohle. Turnschuhe mit Gummisohle bremsen bei Drehungen, Tanzschuhe braucht ihr am Anfang nicht."),
      q("Können wir jederzeit einsteigen, oder nur zu Kursbeginn?", "Grund- und Paarkurse haben feste Starttermine. In Aufbaukurse und das Clubprogramm steigt ihr auch unterjährig ein."),
    ],
  },
  teams: {
    label: "Masterclass & Teams",
    items: [
      q("Brauche ich Wettkampferfahrung fürs Casting?", "Nein. Wir schauen auf Musikalität, Lerntempo und Einsatz. Alles andere bringen wir dir bei."),
      q("Kann ich eine offene Masterclass besuchen, ohne Mitglied zu sein?", "Ja. Offene Masterclasses sind für alle: ein Termin, ein Ticket, keine Mitgliedschaft."),
      q("Wie oft trainieren die Teams?", "Zwei- bis dreimal pro Woche, vor Turnieren auch öfter."),
      q("Ab welchem Alter kann ich mich bewerben?", "Das hängt vom Team ab. Schreib uns dein Alter in die Bewerbung, wir sagen dir, welche Crew passt."),
    ],
  },
  location: {
    label: "Feiern bei uns",
    items: [
      q("Können wir einen eigenen Caterer mitbringen?", "Ja, bei der Wahl eures Caterings seid ihr völlig frei. Auf Wunsch empfehlen wir euch gern Partner aus der Umgebung."),
      q("Gibt es genug Parkplätze für unsere Gäste?", "Ja. Kostenlose Parkplätze liegen direkt vor der Tür, eure Gäste müssen nicht im Viertel suchen."),
      q("Wie kurzfristig können wir eine Anfrage stellen?", "Fragt einfach an. Gerade unter der Woche sind auch kurzfristige Termine oft noch frei."),
      q("Können wir unseren eigenen DJ mitbringen?", "Natürlich. Wenn ihr keinen habt, vermitteln wir euch jemanden aus unserem Netzwerk."),
      q("Können wir den Saal vorher besichtigen?", "Ja, sehr gern. Vereinbart einfach einen kostenlosen Besichtigungstermin."),
    ],
  },
};
