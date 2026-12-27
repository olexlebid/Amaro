// Verbatim Google reviews, used by the Startseite wall and the course pages.
export interface Review {
  quote: string;
  author: string;
  // Set when the review is not in German, so it is announced with the right voice (WCAG 3.1.2).
  lang?: string;
}

export const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/HJWZPPzghJUC49Z69";

export const rowOne: Review[] = [
  {
    quote: "Bei der Tanzschule Amaro haben wir nicht nur Spaß beim Tanzen, wir haben auch viele neue Freunde kennengelernt!",
    author: "Annalena & Amalia, Hip Hop",
  },
  {
    quote: "Wir haben unseren Hochzeitstanz bei Martin gelernt und möchten uns ganz herzlich dafür bedanken. Er ist ein wirklich großartiger Tanzlehrer und hat sich viel Zeit für uns genommen …",
    author: "Lida M, Hochzeitstanz",
  },
  {
    quote: "Spaß steht natürlich an erster Stelle – aber meine Tochter ist selbstsicherer und mutiger durch das Tanzen geworden. Danke!",
    author: "Nicole & Ennie, Kindertanz",
  },
  {
    quote: "Hervorragende Tanzschule! Die Tanzschule Amaro hat vielleicht nicht die Reputation und den Ruf der „großen“ Tanzschule in Hannover, steht ihr aber qualitativ in Nichts nach …",
    author: "FJ G, Hip Hop",
  },
];

export const rowTwo: Review[] = [
  {
    quote: "Meine Verlobte und ich haben hier für unseren Hochzeitstanz geübt. Martin ist ein toller Lehrer und Mensch; er hat uns wirklich einen schönen Tanz beigebracht. Wir können die Tanzschule wirklich …",
    author: "DeJoo, Hip Hop",
  },
  {
    quote: "Three years ago, we decided to enroll our daughter in dance classes here, and it has proven to be absolutely the right decision. The school has a professional …",
    author: "Yi Wan, Hochzeitstanz",
    // Review text is in English — announced with the right voice (WCAG 3.1.2).
    lang: "en",
  },
  {
    quote: "Die Tanzschule Amaro war für uns bei der Vorbereitung auf unseren Hochzeitstanz ein absoluter Glückstreffer. Wir sind beides Anfänger, aber Martin war für uns der perfekte Tanzlehrer, da er …",
    author: "Be Nhy, Kindertanz",
  },
  {
    quote: "Sehr nettes Team. Preis Top. Und das wichtigste, durch euch haben wir zu unserer Hochzeit so richtig geglänzt. Dankeschön",
    author: "Annalena und Amalia, Hip Hop",
  },
];
