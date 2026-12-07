/**
 * Texts for dulceglucosa.com/tv. The shared ones (link steps, ages, states)
 * come from the Chrome extension's 20 languages (extension/locales), so the
 * TV and the extension say the same thing. The few TV-only ones are below,
 * in the site's 10 languages; other languages fall back to English for those.
 */

import bg from "@/extension/locales/bg.json";
import da from "@/extension/locales/da.json";
import de from "@/extension/locales/de.json";
import el from "@/extension/locales/el.json";
import en from "@/extension/locales/en.json";
import es from "@/extension/locales/es.json";
import es_419 from "@/extension/locales/es_419.json";
import et from "@/extension/locales/et.json";
import fi from "@/extension/locales/fi.json";
import fr from "@/extension/locales/fr.json";
import it from "@/extension/locales/it.json";
import ja from "@/extension/locales/ja.json";
import ka from "@/extension/locales/ka.json";
import ko from "@/extension/locales/ko.json";
import nb from "@/extension/locales/nb.json";
import nl from "@/extension/locales/nl.json";
import pt_BR from "@/extension/locales/pt_BR.json";
import pt_PT from "@/extension/locales/pt_PT.json";
import ru from "@/extension/locales/ru.json";
import sv from "@/extension/locales/sv.json";

type Flat = Record<string, string>;

const SHARED: Record<string, Flat> = { bg, da, de, el, en, es, es_419, et, fi, fr, it, ja, ka, ko, nb, nl, pt_BR, pt_PT, ru, sv };

const TV_EN = {
  tvTitle: "Dulce on your TV",
  linkTv: "Link this TV",
  soundTurnOn: "Turn on alarm sound",
  soundIsOn: "Alarm sound on",
  silence: "Silence 30 min",
  low: "Low",
  high: "High",
  fullscreen: "Full screen",
  unlinkTv: "Unlink this TV",
  pressAgain: "Press again to unlink",
  person: "Person",
  howItWorks: "How it works",
  tvNote: "Not a medical device. Keep the alerts on your phone: this TV only sounds while this page is open.",
};
type TvKey = keyof typeof TV_EN;

const TV: Record<string, Partial<Record<TvKey, string>>> = {
  en: TV_EN,
  es: {
    howItWorks: "Cómo funciona",
    tvTitle: "Dulce en tu tele",
    linkTv: "Vincula esta tele",
    soundTurnOn: "Activar el sonido de alarma",
    soundIsOn: "Sonido de alarma activado",
    silence: "Silenciar 30 min",
    low: "Bajo",
    high: "Alto",
    fullscreen: "Pantalla completa",
    unlinkTv: "Desvincular esta tele",
    pressAgain: "Pulsa otra vez para desvincular",
    person: "Persona",
    tvNote: "No es un dispositivo médico. Mantén las alertas del móvil activadas: la tele solo suena mientras esta página está abierta.",
  },
  de: {
    howItWorks: "So funktioniert es",
    tvTitle: "Dulce auf deinem Fernseher",
    linkTv: "Diesen Fernseher verbinden",
    soundTurnOn: "Alarmton einschalten",
    soundIsOn: "Alarmton an",
    silence: "30 Min. stumm",
    low: "Niedrig",
    high: "Hoch",
    fullscreen: "Vollbild",
    unlinkTv: "Diesen Fernseher trennen",
    pressAgain: "Zum Trennen noch einmal drücken",
    person: "Person",
    tvNote: "Kein Medizinprodukt. Lass die Alarme auf dem Handy an: der Fernseher klingelt nur, solange diese Seite offen ist.",
  },
  fr: {
    howItWorks: "Comment ça marche",
    tvTitle: "Dulce sur votre télé",
    linkTv: "Associer cette télé",
    soundTurnOn: "Activer le son d’alarme",
    soundIsOn: "Son d’alarme activé",
    silence: "Silence 30 min",
    low: "Bas",
    high: "Haut",
    fullscreen: "Plein écran",
    unlinkTv: "Dissocier cette télé",
    pressAgain: "Appuyez encore pour dissocier",
    person: "Personne",
    tvNote: "Pas un dispositif médical. Gardez les alertes du téléphone : la télé ne sonne que tant que cette page est ouverte.",
  },
  it: {
    howItWorks: "Come funziona",
    tvTitle: "Dulce sulla tua TV",
    linkTv: "Collega questa TV",
    soundTurnOn: "Attiva il suono d’allarme",
    soundIsOn: "Suono d’allarme attivo",
    silence: "Silenzia 30 min",
    low: "Basso",
    high: "Alto",
    fullscreen: "Schermo intero",
    unlinkTv: "Scollega questa TV",
    pressAgain: "Premi di nuovo per scollegare",
    person: "Persona",
    tvNote: "Non è un dispositivo medico. Tieni attivi gli avvisi sul telefono: la TV suona solo mentre questa pagina è aperta.",
  },
  fi: {
    howItWorks: "Näin se toimii",
    tvTitle: "Dulce televisiossa",
    linkTv: "Yhdistä tämä televisio",
    soundTurnOn: "Laita hälytysääni päälle",
    soundIsOn: "Hälytysääni päällä",
    silence: "Hiljennä 30 min",
    low: "Matala",
    high: "Korkea",
    fullscreen: "Koko näyttö",
    unlinkTv: "Poista tämän television yhteys",
    pressAgain: "Paina uudelleen poistaaksesi",
    person: "Henkilö",
    tvNote: "Ei lääkinnällinen laite. Pidä puhelimen hälytykset päällä: televisio hälyttää vain, kun tämä sivu on auki.",
  },
  nl: {
    howItWorks: "Zo werkt het",
    tvTitle: "Dulce op je tv",
    linkTv: "Deze tv koppelen",
    soundTurnOn: "Alarmgeluid aanzetten",
    soundIsOn: "Alarmgeluid aan",
    silence: "30 min stil",
    low: "Laag",
    high: "Hoog",
    fullscreen: "Volledig scherm",
    unlinkTv: "Deze tv ontkoppelen",
    pressAgain: "Druk nogmaals om te ontkoppelen",
    person: "Persoon",
    tvNote: "Geen medisch hulpmiddel. Laat de meldingen op je telefoon aan: de tv geeft alleen geluid zolang deze pagina open is.",
  },
  nb: {
    howItWorks: "Slik fungerer det",
    tvTitle: "Dulce på TV-en",
    linkTv: "Koble til denne TV-en",
    soundTurnOn: "Slå på alarmlyd",
    soundIsOn: "Alarmlyd på",
    silence: "Demp i 30 min",
    low: "Lav",
    high: "Høy",
    fullscreen: "Fullskjerm",
    unlinkTv: "Koble fra denne TV-en",
    pressAgain: "Trykk igjen for å koble fra",
    person: "Person",
    tvNote: "Ikke medisinsk utstyr. Behold varslene på telefonen: TV-en lager bare lyd mens denne siden er åpen.",
  },
  sv: {
    howItWorks: "Så fungerar det",
    tvTitle: "Dulce på tv:n",
    linkTv: "Koppla den här tv:n",
    soundTurnOn: "Slå på larmljud",
    soundIsOn: "Larmljud på",
    silence: "Tysta 30 min",
    low: "Lågt",
    high: "Högt",
    fullscreen: "Helskärm",
    unlinkTv: "Koppla från den här tv:n",
    pressAgain: "Tryck igen för att koppla från",
    person: "Person",
    tvNote: "Inte en medicinteknisk produkt. Behåll larmen i telefonen: tv:n låter bara medan den här sidan är öppen.",
  },
  ru: {
    howItWorks: "Как это работает",
    tvTitle: "Dulce на телевизоре",
    linkTv: "Подключить этот телевизор",
    soundTurnOn: "Включить звук тревоги",
    soundIsOn: "Звук тревоги включён",
    silence: "Тишина 30 мин",
    low: "Низкий",
    high: "Высокий",
    fullscreen: "Во весь экран",
    unlinkTv: "Отключить этот телевизор",
    pressAgain: "Нажмите ещё раз, чтобы отключить",
    person: "Человек",
    tvNote: "Не медицинское изделие. Не отключайте оповещения на телефоне: телевизор подаёт звук, только пока эта страница открыта.",
  },
};

/** "pt-BR" → pt_BR, "es-MX" → es_419, "de-AT" → de; unknown → en. */
export function pickLang(browser: string | undefined): string {
  const tag = (browser || "en").replace("-", "_");
  if (SHARED[tag]) return tag;
  const base = tag.split("_")[0]!.toLowerCase();
  if (base === "es" && tag !== "es_ES" && tag.length > 2) return "es_419";
  if (base === "pt") return "pt_PT";
  if (base === "no" || base === "nn") return "nb";
  return SHARED[base] ? base : "en";
}

/** The help page in the site's language for this TV ("/help/tv" for English). */
export function helpHref(lang: string): string {
  const base = lang.split("_")[0]!;
  return ["es", "de", "fr", "it", "fi", "nl", "nb", "sv", "ru"].includes(base) ? `/${base}/help/tv` : "/help/tv";
}

export interface Texts {
  lang: string;
  /** Shared text with $1 filled in. */
  t: (key: string, sub?: string) => string;
  tv: (key: TvKey) => string;
}

export function textsFor(lang: string): Texts {
  const shared = SHARED[lang] ?? en;
  const tvBase = lang.split("_")[0]!;
  const tvMap = TV[tvBase] ?? TV_EN;
  return {
    lang,
    t: (key, sub) => {
      const s = shared[key] ?? (en as Flat)[key] ?? key;
      return sub == null ? s : s.replace("$1", sub);
    },
    tv: (key) => tvMap[key] ?? TV_EN[key],
  };
}
