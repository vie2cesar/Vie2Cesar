/**
 * ════════════════════════════════════════════════════════════════
 *  CONTENU ÉDITORIAL — source unique de vérité pour tout le site.
 *  Tous les textes sont extraits du livre « La Vie de César ».
 *  ⚠️ = seuls éléments restant à fournir par le client (prix, URL Amazon).
 * ════════════════════════════════════════════════════════════════
 */

export const book = {
  title: "La Vie de César",
  // Conforme à la couverture validée.
  subtitle: "Le manifeste de ceux qui refusent une vie ordinaire",
  author: "César III",

  // Bandeau de couverture (haut de la couverture papier).
  coverTagline: ["Certains acceptent la vie qu'on leur donne.", "D'autres la construisent."],

  // Accroche d'ouverture du livre (page 2).
  hook:
    "Il y a ceux qui héritent d'une vie. Et il y a ceux qui décident d'en construire une. Ceci est l'histoire des seconds, et c'est aussi, peut-être, la tienne.",

  // Avant-propos condensé (texte du livre, pages 3-4).
  pitch: [
    "César n'a jamais existé. Et pourtant, tu le connais déjà.",
    "Tu l'as croisé dans le regard de cet enfant qui refusait de se taire en classe parce qu'on lui demandait d'être sage plutôt que vrai. Tu l'as senti en toi, certains soirs, quand une voix intérieure te disait que la vie que tu menais n'était pas celle pour laquelle tu étais venu sur cette terre.",
    "Ce livre n'est pas un manuel. Il ne te donnera pas dix habitudes pour réussir, ni cinq techniques pour devenir riche avant trente ans. La réussite ne se résume jamais à une liste.",
    "Ce livre est une transformation. Une traversée. Une confrontation. Tu vas suivre César de l'enfance à la maturité, sur plus de vingt ans — le voir refuser, douter, échouer, se relever.",
  ],

  // ⚠️ À renseigner par le client.
  ebookPrice: "9,99 €", // ⚠️ prix d'affichage — garder cohérent avec le Price Stripe
  amazonUrl: "https://www.amazon.fr/dp/PLACEHOLDER_ASIN", // ⚠️ URL Amazon du broché
};

/** Prologue « Le Toit » — extraits du texte du livre (pages 7-8). */
export const prologue = {
  label: "Prologue",
  title: "Le Toit",
  lead: "César avait trente ans, et il était seul sur le toit.",
  lines: [
    "En contrebas, la ville scintillait de ces milliers de lumières qui, vues d'en haut, ressemblent toujours à des promesses plutôt qu'à des fenêtres.",
    "Vingt-trois ans séparaient l'enfant du toit. Vingt-trois ans de refus, de discipline, de chutes, de silence, de patience.",
    "Il n'avait jamais construit pour être vu construire. Il avait construit parce qu'un feu, allumé un jour dans un garage froid, ne s'était jamais éteint.",
  ],
};

/**
 * Les 5 parties + chapitres réels + citation tirée d'une « page de réflexion ».
 */
export const parts: {
  numeral: string;
  index: string;
  title: string;
  quote: string;
  chapters: string[];
}[] = [
  {
    numeral: "I",
    index: "01",
    title: "L'Enfance et le Refus",
    quote: "La médiocrité n'est pas un manque de talent. C'est un manque de refus.",
    chapters: ["L'Enfant qui Refusait", "Le Feu Invisible", "Le Prix de la Différence"],
  },
  {
    numeral: "II",
    index: "02",
    title: "L'Épreuve du Réel",
    quote:
      "Ne juge jamais une journée à son résultat immédiat, mais à la régularité de l'effort fourni.",
    chapters: ["La Voie que Tout le Monde Suit", "La Première Cassure", "La Discipline Comme Religion"],
  },
  {
    numeral: "III",
    index: "03",
    title: "La Traversée Silencieuse",
    quote: "L'argent ne suit jamais celui qui le poursuit. Il suit celui qui devient indispensable.",
    chapters: [
      "Le Silence Avant la Tempête",
      "La Voix du Doute",
      "La Valeur Avant l'Argent",
      "L'Argent et ses Mensonges",
    ],
  },
  {
    numeral: "IV",
    index: "04",
    title: "Le Pouvoir et ses Épreuves",
    quote:
      "L'homme qui maîtrise ses réactions devient, sans bruit, plus puissant que celui qui maîtrise les autres.",
    chapters: ["La Liberté n'est pas ce que tu crois", "Le Pouvoir sans Visage", "La Maîtrise de Soi"],
  },
  {
    numeral: "V",
    index: "05",
    title: "L'Héritage et le Destin",
    quote:
      "Le destin n'attend pas qu'on le mérite. Il attend qu'on le construise, pierre après pierre, jusqu'à ce qu'il devienne une évidence.",
    chapters: ["L'Héritage", "César"],
  },
];

/** Épilogue. */
export const epilogue = { label: "Épilogue", title: "Construis ta propre Vie de César" };

/** Section « Extraits » — 3 citations courtes du livre. */
export const excerpts: { text: string; source: string }[] = [
  {
    text: "Personne ne naît résigné. On le devient, à force qu'on nous explique que rêver est dangereux.",
    source: "Partie I · L'Enfance et le Refus",
  },
  {
    text: "La maîtrise de soi n'est pas l'absence d'émotion. C'est l'autorité retrouvée sur elle.",
    source: "Partie IV · Le Pouvoir et ses Épreuves",
  },
  {
    text: "On ne devient pas César en un jour. On le devient refus après refus, jusqu'à ce que le doute lui-même se taise.",
    source: "Épilogue",
  },
];

/** Bio auteur — volontairement discrète (pseudonyme). */
export const authorBio = {
  name: "César III",
  text:
    "César III écrit sous un nom qui n'est pas le sien. C'est un choix, pas une coquetterie : ce qui compte n'est pas qui tient la plume, mais ce que le livre fait à celui qui le lit. Un seul livre. Tout y est dit.",
};

/** Navigation — ancres internes. */
export const nav = [
  { label: "Le Toit", href: "#toit" },
  { label: "Le manifeste", href: "#manifeste" },
  { label: "Le livre", href: "#parties" },
  { label: "Extraits", href: "#extraits" },
  { label: "L'auteur", href: "#auteur" },
  { label: "Se procurer", href: "#acquerir" },
];
