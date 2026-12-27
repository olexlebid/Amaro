// Contact facts shared by the sub-pages (same values as Footer.astro, the main version).
// Will move to the `settings` collection once it exists (CLAUDE.md §6.2).
export const contact = {
  phone: "+49 177 299 80 96",
  phoneHref: "tel:+491772998096",
  whatsapp: "https://wa.me/491772998096",
  mail: "info@tanzschule-amaro.de",
  instagram: "https://www.instagram.com/tanzschule.amaro/",
  street: "Badenstedter Str. 132",
  city: "30455 Hannover",
  hours: [
    ["Mo – Mi", "16:00 – 20:00"],
    ["Do – Fr", "16:00 – 19:00"],
    ["Sa – So", "geschlossen · Kurse laufen"],
  ],
} as const;
