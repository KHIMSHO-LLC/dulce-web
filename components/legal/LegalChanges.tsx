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
        "Added for iPhone: if you turn on Sleep, Dulce reads your sleep times from Apple Health to show them on your chart and in the night review; they stay on your phone (section 2.2.1).",
        "Added: the barcode lookup can use a second Open Food Facts address, and your phone remembers scanned products and the carbs you type in from a pack (section 2.8).",
        "Added: what the relay keeps to limit free months from invites to 12 per person in 365 days and to refuse self-invites (section 2.5).",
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
        "Añadido en iPhone: si activas Sueño, Dulce lee tus horas de sueño de Apple Salud para mostrarlas en tu gráfica y en el resumen de la noche; se quedan en tu teléfono (apartado 2.2.1).",
        "Añadido: la consulta de códigos de barras puede usar una segunda dirección de Open Food Facts, y tu teléfono recuerda los productos escaneados y los carbohidratos que escribes a partir de un envase (apartado 2.8).",
        "Añadido: qué guarda el relay para limitar los meses gratis por invitaciones a 12 por persona en 365 días y para rechazar que alguien se invite a sí mismo (apartado 2.5).",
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
        "Neu auf dem iPhone: Wenn du Schlaf einschaltest, liest Dulce deine Schlafzeiten aus Apple Health, um sie in deiner Kurve und im Nachtrückblick zu zeigen; sie bleiben auf deinem Telefon (Abschnitt 2.2).",
        "Neu: Die Barcode-Abfrage kann eine zweite Adresse von Open Food Facts nutzen, und dein Telefon merkt sich gescannte Produkte und die Kohlenhydrate, die du von einer Packung eingibst (Abschnitt 2.8).",
        "Neu: was das Relay speichert, um Gratismonate aus Einladungen auf 12 pro Person in 365 Tagen zu begrenzen und Selbsteinladungen abzulehnen (Abschnitt 2.5).",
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
        "Ajout sur iPhone : si tu actives Sommeil, Dulce lit tes heures de sommeil dans Apple Santé pour les afficher sur ta courbe et dans le bilan de nuit ; elles restent sur ton téléphone (section 2.2).",
        "Ajout : la recherche par code-barres peut utiliser une deuxième adresse d’Open Food Facts, et ton téléphone se souvient des produits scannés et des glucides que tu saisis d’après un emballage (section 2.8).",
        "Ajout : ce que le relais conserve pour limiter les mois gratuits des invitations à 12 par personne sur 365 jours et refuser les auto-invitations (section 2.5).",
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
        "Aggiunto su iPhone: se attivi Sonno, Dulce legge i tuoi orari di sonno da Apple Salute per mostrarli sul grafico e nel riepilogo della notte; restano sul tuo telefono (sezione 2.2).",
        "Aggiunto: la ricerca dei codici a barre può usare un secondo indirizzo di Open Food Facts, e il telefono ricorda i prodotti scansionati e i carboidrati che inserisci leggendoli da una confezione (sezione 2.8).",
        "Aggiunto: cosa conserva il relay per limitare i mesi gratis degli inviti a 12 per persona in 365 giorni e per rifiutare gli autoinviti (sezione 2.5).",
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
