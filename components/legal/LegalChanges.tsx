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
        "Added: since 24 December 2026, for Dexcom accounts on Dexcom’s US service, our relay’s requests to Dexcom pass through a forwarding server we operate at DigitalOcean in New York, which does not store or log them (sections 2.3, 7 and 8).",
        "Added: invite codes in the iPhone app (Settings › Invite friends): the relay stores your code, its counts and which installation used a code, and RevenueCat or Apple are used to give the free month (section 2.5).",
        "Added: with your separate agreement, AI texts can include the meal and the foods you picked from Dulce’s food list (section 2.11).",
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
        "Añadido: desde el 24 de diciembre de 2026, en las cuentas del servicio estadounidense de Dexcom, las peticiones de nuestro relay a Dexcom pasan por un servidor de reenvío que operamos en DigitalOcean, en Nueva York, que no las guarda ni las registra (apartados 2.3, 7 y 8).",
        "Añadido: códigos de invitación en la app para iPhone (Ajustes › Invita a tus amigos): el relay guarda tu código, sus contadores y qué instalación usó un código, y se usan RevenueCat o Apple para dar el mes gratis (apartado 2.5).",
        "Añadido: con tu aceptación aparte, los textos de IA pueden incluir la comida y los alimentos que elegiste en la lista de alimentos de Dulce (apartado 2.11).",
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
        "Neu: Seit dem 24. Dezember 2026 laufen bei Konten im US-Dienst von Dexcom die Anfragen unseres Relays an Dexcom über einen von uns betriebenen Weiterleitungsserver bei DigitalOcean in New York, der sie weder speichert noch protokolliert (Abschnitte 2.3, 7 und 8).",
        "Neu: Einladungscodes in der iPhone-App (Einstellungen › Freunde einladen): das Relay speichert deinen Code, seine Zähler und welche Installation einen Code genutzt hat; für den Gratismonat werden RevenueCat oder Apple genutzt (Abschnitt 2.5).",
        "Neu: Mit deiner gesonderten Zustimmung können KI-Texte die Mahlzeit und die aus der Lebensmittelliste von Dulce gewählten Lebensmittel enthalten (Abschnitt 2.11).",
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
        "Ajout : depuis le 24 décembre 2026, pour les comptes du service américain de Dexcom, les requêtes de notre relais vers Dexcom passent par un serveur de transfert que nous exploitons chez DigitalOcean à New York, qui ne les stocke pas et ne les journalise pas (sections 2.3, 7 et 8).",
        "Ajout : codes d’invitation dans l’app iPhone (Réglages › Invite tes amis) : le relais conserve ton code, ses compteurs et quelle installation a utilisé un code, et RevenueCat ou Apple servent à offrir le mois gratuit (section 2.5).",
        "Ajout : avec ton accord distinct, les textes IA peuvent inclure le repas et les aliments choisis dans la liste d’aliments de Dulce (section 2.11).",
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
        "Aggiunto: dal 24 dicembre 2026, per gli account sul servizio statunitense di Dexcom, le richieste del nostro relay a Dexcom passano da un server di inoltro che gestiamo presso DigitalOcean a New York, che non le conserva né le registra (sezioni 2.3, 7 e 8).",
        "Aggiunto: codici invito nell’app per iPhone (Impostazioni › Invita gli amici): il relay conserva il tuo codice, i suoi contatori e quale installazione ha usato un codice, e per dare il mese gratis si usano RevenueCat o Apple (sezione 2.5).",
        "Aggiunto: con il tuo consenso separato, i testi IA possono includere il pasto e gli alimenti scelti dall’elenco di alimenti di Dulce (sezione 2.11).",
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
