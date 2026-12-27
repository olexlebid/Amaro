// EXAMPLE timetable (from the redesign draft), shared by /kursplan,
// /gesellschaftstanz and /hip-hop-mini-kids so the pages never contradict each
// other. Every place that shows it says "Beispielzeiten". Replace with the
// owners' `schedule` collection / Nimbus once available (CLAUDE.md §6.1).
// Age groups and names follow the main version (src/content/groups).
export const DAY_NAMES = {
  mo: "Montag",
  di: "Dienstag",
  mi: "Mittwoch",
  do: "Donnerstag",
  fr: "Freitag",
  sa: "Samstag",
  so: "Sonntag",
} as const;

export type Day = keyof typeof DAY_NAMES;
export type Audience = "kids" | "teens" | "adults" | "paare";
export type AgeFilter = "3-6" | "6-9" | "9-12" | "12-16" | "adults" | "paare";

export interface Lesson {
  day: Day;
  time: string;
  title: string;
  label: string;
  filter: AgeFilter;
  audience: Audience;
}

export const AGE_FILTERS: { value: AgeFilter; label: string }[] = [
  { value: "3-6", label: "3–6 Jahre" },
  { value: "6-9", label: "6–9 Jahre" },
  { value: "9-12", label: "9–12 Jahre" },
  { value: "12-16", label: "12–16 Jahre & Crews" },
  { value: "adults", label: "Erwachsene" },
  { value: "paare", label: "Paare" },
];

const audienceOf: Record<AgeFilter, Audience> = {
  "3-6": "kids",
  "6-9": "kids",
  "9-12": "kids",
  "12-16": "teens",
  adults: "adults",
  paare: "paare",
};

const lesson = (day: Day, time: string, title: string, filter: AgeFilter, label: string): Lesson => ({
  day,
  time,
  title,
  filter,
  label,
  audience: audienceOf[filter],
});

export const lessons: Lesson[] = [
  lesson("mo", "16:00 – 17:00", "Whazz up", "12-16", "Crew"),
  lesson("mo", "17:00 – 18:00", "Bionic", "12-16", "Crew"),
  lesson("mo", "18:00 – 19:00", "The Boss", "12-16", "Crew"),
  lesson("mo", "19:00 – 20:00", "HipHop Adults", "adults", "ab 16 Jahren"),
  lesson("mo", "19:30 – 20:45", "Grundkurs", "paare", "Paare"),
  lesson("mo", "20:00 – 21:30", "Drilla", "12-16", "Crew"),
  lesson("di", "16:00 – 17:00", "Dela Dance", "12-16", "Crew"),
  lesson("di", "17:00 – 18:15", "HipHop Classic", "adults", "ab 30 Jahren"),
  lesson("di", "18:30 – 19:45", "Leveste", "12-16", "Crew"),
  lesson("di", "20:00 – 21:15", "Paarkurs", "paare", "Paare"),
  lesson("mi", "15:30 – 16:30", "HipHop Kids", "9-12", "9–12 Jahre"),
  lesson("mi", "16:30 – 17:45", "Sharksbite", "12-16", "Crew"),
  lesson("mi", "19:00 – 20:15", "Aufbaukurs", "paare", "Paare"),
  lesson("do", "16:45 – 17:30", "HipHop Mini-Kids", "6-9", "6–9 Jahre"),
  lesson("do", "17:00 – 18:00", "HipHop Kids", "9-12", "9–12 Jahre"),
  lesson("do", "18:00 – 19:15", "The Boss", "12-16", "Crew"),
  lesson("do", "19:30 – 20:45", "HipHop Adults", "adults", "ab 16 Jahren"),
  lesson("do", "20:30 – 21:45", "Clubprogramm", "paare", "Paare"),
  lesson("fr", "15:00 – 15:45", "Kindertanz", "3-6", "3–6 Jahre"),
  lesson("fr", "16:30 – 17:15", "HipHop Mini-Kids", "6-9", "6–9 Jahre"),
  lesson("fr", "18:00 – 19:15", "HipHop Juniors", "12-16", "12–16 Jahre"),
  lesson("fr", "19:00 – 20:15", "Crashkurs", "paare", "Paare · 3 Abende"),
  lesson("fr", "20:30 – 22:00", "Übungsabend", "paare", "Paare"),
  lesson("so", "16:30 – 17:30", "Paarkurs II", "paare", "Paare"),
  lesson("so", "17:30 – 18:45", "Grundkurs", "paare", "Paare"),
  lesson("so", "19:30 – 21:00", "Clubtanz", "paare", "Paare"),
];
