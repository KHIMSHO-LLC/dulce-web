import { Link } from "@/i18n/navigation";
import type { AppLocale, CoreLocale } from "@/i18n/routing";
import { CORE_LOCALES } from "@/i18n/routing";
import { CURRENT_UPDATED, LEGAL_ARCHIVE, dayBefore, type LegalDoc } from "@/lib/legalVersions";

/**
 * "What changed in this update" box at the top of the privacy policy and the terms, with a link to
 * the previous version (archived at /legal/<doc>/<version>). Update the bullets with every new
 * version of the text. Languages without their own legal text show the English box.
 */
type Copy = {
  heading: (date: string) => string;
  previous: (until: string) => string;
  items: Record<LegalDoc, string[]>;
};

const COPY: Record<CoreLocale, Copy> = {
  en: {
    heading: (date) => `What changed in this update (${date})`,
    previous: (until) => `Previous version (valid until ${until})`,
    items: {
      privacy: [
        "Added: notes or carbs a follower may add for you (only if you allow it for that follower) stay on the relay until your phone picks them up, at most 7 days; the friend characters you pick, and your day streak if you share it, are kept on the relay and shown to your followers (section 2.4).",
        "Added for Android: reading workouts from Health Connect, if you allow Exercise; like Apple Health workouts on iPhone, they stay on your phone, Dulce only reads them, and only the optional AI texts can include a workout’s type and length (section 2.2.1). Sharing install and purchase events with Meta now also applies to Android: off by default, the same switch in Settings, and no advertising ID (section 2.2.2).",
      ],
      terms: [
        "Saved chart history now includes your logbook, and sharing shows followers only the shared entries (sections 2 and 8.1).",
      ],
    },
  },
  es: {
    heading: (date) => `Qué cambia en esta versión (${date})`,
    previous: (until) => `Versión anterior (vigente hasta el ${until})`,
    items: {
      privacy: [
        "Añadido: las notas o carbohidratos que un seguidor puede añadirte (solo si lo permites para ese seguidor) se quedan en el relay hasta que tu teléfono los recoge, como máximo 7 días; los personajes amigos que eliges, y tu racha de días si la compartes, se guardan en el relay y se muestran a tus seguidores (apartado 2.4).",
        "Añadido en Android: lectura de entrenamientos de Health Connect, si permites Ejercicio; como los entrenamientos de Apple Salud en iPhone, se quedan en tu teléfono, Dulce solo los lee y solo los textos de IA opcionales pueden incluir el tipo y la duración de un entrenamiento (apartado 2.2.1). Compartir eventos de instalación y compra con Meta ahora también se aplica a Android: desactivado por defecto, el mismo interruptor en Ajustes y sin ID de publicidad (apartado 2.2.2).",
      ],
      terms: [
        "El historial guardado incluye ahora tu diario, y al compartir los seguidores solo ven las entradas compartidas (apartados 2 y 8.1).",
      ],
    },
  },
  de: {
    heading: (date) => `Was sich in dieser Fassung ändert (${date})`,
    previous: (until) => `Vorherige Fassung (gültig bis ${until})`,
    items: {
      privacy: [
        "Neu: Notizen oder Kohlenhydrate, die ein Follower dir hinzufügen kann (nur wenn du es für diese Person erlaubst), bleiben auf dem Relay, bis dein Telefon sie abholt, höchstens 7 Tage; die gewählten Freund-Figuren und, wenn du sie teilst, deine Tagesserie werden auf dem Relay gespeichert und deinen Followern gezeigt (Abschnitt 2.4).",
        "Neu auf Android: Lesen von Workouts aus Health Connect, wenn du den Zugriff auf Training erlaubst; wie Apple-Health-Workouts auf dem iPhone bleiben sie auf deinem Telefon, Dulce liest sie nur, und nur die optionalen KI-Texte können Art und Dauer eines Workouts enthalten (Abschnitt 2.2.1). Das Teilen von Installations- und Kaufereignissen mit Meta gilt jetzt auch für Android: standardmäßig aus, derselbe Schalter in den Einstellungen und keine Werbe-ID (Abschnitt 2.2.2).",
      ],
      terms: [
        "Der gespeicherte Kurvenverlauf umfasst jetzt dein Logbuch; beim Teilen sehen Follower nur die geteilten Einträge (Abschnitte 2 und 8.1).",
      ],
    },
  },
  fr: {
    heading: (date) => `Ce qui change dans cette version (${date})`,
    previous: (until) => `Version précédente (en vigueur jusqu'au ${until})`,
    items: {
      privacy: [
        "Ajout : les notes ou glucides qu’un abonné peut t’ajouter (seulement si tu l’autorises pour cet abonné) restent sur le relais jusqu’à ce que ton téléphone les récupère, au maximum 7 jours ; les personnages amis choisis, et ta série de jours si tu la partages, sont gardés sur le relais et montrés à tes abonnés (section 2.4).",
        "Ajout sur Android : lecture des séances de sport depuis Health Connect, si tu autorises l’exercice ; comme les séances Apple Santé sur iPhone, elles restent sur ton téléphone, Dulce ne fait que les lire et seuls les textes IA facultatifs peuvent inclure le type et la durée d’une séance (section 2.2.1). Le partage des événements d’installation et d’achat avec Meta s’applique maintenant aussi à Android : désactivé par défaut, le même interrupteur dans Réglages et aucun identifiant publicitaire (section 2.2.2).",
      ],
      terms: [
        "L’historique enregistré inclut maintenant ton journal ; en partageant, tes abonnés ne voient que les entrées partagées (sections 2 et 8.1).",
      ],
    },
  },
  it: {
    heading: (date) => `Cosa cambia in questa versione (${date})`,
    previous: (until) => `Versione precedente (valida fino al ${until})`,
    items: {
      privacy: [
        "Aggiunto: le note o i carboidrati che un follower può aggiungerti (solo se lo consenti per quel follower) restano sul relay finché il tuo telefono non li riceve, al massimo 7 giorni; i personaggi amici scelti, e la tua serie di giorni se la condividi, sono conservati sul relay e mostrati ai tuoi follower (sezione 2.4).",
        "Aggiunto su Android: lettura degli allenamenti da Health Connect, se consenti l’accesso all’esercizio fisico; come gli allenamenti di Apple Salute su iPhone, restano sul tuo telefono, Dulce li legge soltanto e solo i testi IA facoltativi possono includere il tipo e la durata di un allenamento (sezione 2.2.1). La condivisione degli eventi di installazione e acquisto con Meta vale ora anche per Android: disattivata per impostazione predefinita, lo stesso interruttore in Impostazioni e nessun ID pubblicità (sezione 2.2.2).",
      ],
      terms: [
        "La cronologia salvata include ora il tuo diario; condividendo, i follower vedono solo le voci condivise (sezioni 2 e 8.1).",
      ],
    },
  },
};

export function legalCopyLocale(locale: AppLocale): CoreLocale {
  return (CORE_LOCALES as readonly string[]).includes(locale) ? (locale as CoreLocale) : "en";
}

export function LegalChanges({ doc, locale }: { doc: LegalDoc; locale: AppLocale }) {
  const copy = COPY[legalCopyLocale(locale)];
  const previous = LEGAL_ARCHIVE[doc][0];
  const href =
    doc === "privacy"
      ? ({ pathname: "/legal/privacy/[version]", params: { version: previous.version } } as const)
      : ({ pathname: "/legal/terms/[version]", params: { version: previous.version } } as const);
  return (
    <aside className="my-8 rounded-[18px] border border-white/10 bg-glass px-5 py-4 [&_p]:mt-0">
      <p>
        <strong>{copy.heading(CURRENT_UPDATED[doc])}</strong>
      </p>
      <ul>
        {copy.items[doc].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {previous ? (
        <p>
          <Link href={href}>{copy.previous(dayBefore(CURRENT_UPDATED[doc]))}</Link>
        </p>
      ) : null}
    </aside>
  );
}

const ARCHIVE_NOTICE: Record<CoreLocale, (from: string, until: string) => string> = {
  en: (from, until) => `This is an earlier version, valid from ${from} until ${until}. It no longer applies.`,
  es: (from, until) => `Esta es una versión anterior, vigente del ${from} al ${until}. Ya no se aplica.`,
  de: (from, until) => `Dies ist eine frühere Fassung, gültig vom ${from} bis ${until}. Sie gilt nicht mehr.`,
  fr: (from, until) => `Ceci est une version précédente, en vigueur du ${from} au ${until}. Elle ne s'applique plus.`,
  it: (from, until) => `Questa è una versione precedente, valida dal ${from} al ${until}. Non si applica più.`,
};

const CURRENT_LINK: Record<CoreLocale, string> = {
  en: "Read the current version",
  es: "Lee la versión actual",
  de: "Zur aktuellen Fassung",
  fr: "Lire la version actuelle",
  it: "Leggi la versione attuale",
};

export function ArchivedNotice({ doc, locale, version }: { doc: LegalDoc; locale: AppLocale; version: string }) {
  const l = legalCopyLocale(locale);
  const list = LEGAL_ARCHIVE[doc];
  const i = list.findIndex((v) => v.version === version);
  const nextStart = i > 0 ? list[i - 1].validFrom : CURRENT_UPDATED[doc];
  return (
    <aside className="my-8 rounded-[18px] border border-ember/35 bg-ember/10 px-5 py-4 [&_p]:mt-0">
      <p>
        <strong>{ARCHIVE_NOTICE[l](list[i]?.validFrom ?? version, dayBefore(nextStart))}</strong>{" "}
        <Link href={doc === "privacy" ? "/legal/privacy" : "/legal/terms"}>{CURRENT_LINK[l]}</Link>
      </p>
    </aside>
  );
}
