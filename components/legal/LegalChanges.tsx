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
        "Added: optional AI texts (night review, what repeats, “Why?”, Ask Dulce), off until you agree in the app: summary facts from your phone go through our relay to Anthropic, never your name or sensor account, and nothing is kept on our servers; with a separate agreement they include your logged carbs and insulin amounts, and Dulce never gives dose advice; an answer you report is kept 90 days and emailed to support. Also: sharing hours for followers and reading Apple Health workouts on your phone (sections 2.2.1, 2.4, 2.11).",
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
        "Añadido: textos con IA opcionales (repaso de la noche, lo que se repite, «¿Por qué?», Pregunta a Dulce), desactivados hasta que aceptes en la app: unos datos resumidos de tu teléfono pasan por nuestro relay a Anthropic, nunca tu nombre ni tu cuenta del sensor, y no se guarda nada en nuestros servidores; con una aceptación aparte incluyen tus carbohidratos e insulina registrados, y Dulce nunca da consejos de dosis; una respuesta que informas se conserva 90 días y se envía a soporte por correo. Además: horario de uso compartido para seguidores y lectura de entrenamientos de Apple Salud en tu teléfono (apartados 2.2.1, 2.4 y 2.11).",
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
        "Neu: optionale KI-Texte (Nachtauswertung, was sich wiederholt, „Warum?“, Frag Dulce), aus, bis du in der App zustimmst: zusammengefasste Angaben von deinem Telefon laufen über unser Relay zu Anthropic, nie dein Name oder Sensorkonto, und auf unseren Servern bleibt nichts gespeichert; mit gesonderter Zustimmung enthalten sie deine eingetragenen Kohlenhydrate und Insulinmengen, und Dulce gibt nie Dosisempfehlungen; eine gemeldete Antwort wird 90 Tage aufbewahrt und per E-Mail an den Support geschickt. Außerdem: Freigabezeiten für Follower und das Lesen von Apple-Health-Workouts auf deinem Telefon (Abschnitte 2.2.1, 2.4 und 2.11).",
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
        "Ajout : textes par IA facultatifs (bilan de la nuit, ce qui se répète, « Pourquoi ? », Demande à Dulce), désactivés tant que tu n’acceptes pas dans l’app : des éléments résumés de ton téléphone passent par notre relais jusqu’à Anthropic, jamais ton nom ni ton compte du capteur, et rien n’est conservé sur nos serveurs ; avec un accord distinct, ils incluent tes glucides et doses d’insuline notés, et Dulce ne donne jamais de conseil de dose ; une réponse signalée est conservée 90 jours et envoyée au support par e-mail. Aussi : heures de partage pour les abonnés et lecture des séances Apple Santé sur ton téléphone (sections 2.2.1, 2.4 et 2.11).",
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
        "Aggiunto: testi con IA facoltativi (riepilogo della notte, cosa si ripete, «Perché?», Chiedi a Dulce), disattivati finché non accetti nell’app: dati riepilogativi dal tuo telefono passano dal nostro relay ad Anthropic, mai il tuo nome o l’account del sensore, e sui nostri server non resta nulla; con un consenso separato includono carboidrati e insulina registrati, e Dulce non dà mai indicazioni di dose; una risposta segnalata viene conservata 90 giorni e inviata al supporto per email. Inoltre: orari di condivisione per i follower e lettura degli allenamenti di Apple Salute sul tuo telefono (sezioni 2.2.1, 2.4 e 2.11).",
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
