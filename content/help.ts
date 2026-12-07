import type { AppLocale, CoreLocale } from "@/i18n/routing";
import { CORE_LOCALES } from "@/i18n/routing";

/**
 * Help centre: short "how do I…" pages for people who already use Dulce, in the style of
 * "here are your options, the pros and cons of each, and what we'd pick". Not SEO guides
 * (those are content/articles): no CTA, no byline, one task per page.
 *
 * Bodies: content/help/<id>/<locale>.mdx for every core locale (en, es, de, fr, it).
 * Other site languages (fi, nl, nb, sv, ru) show the English page with a notice, noindex.
 *
 * The app opens these pages from Settings › Help › How-to guides and from the
 * "What Dulce can do" explainers, by id (dulce-app `src/constants/links.ts` `helpUrl`).
 * Never rename an id: installed app versions link to it.
 */
export type HelpId = "apple-watch" | "iphone-glance" | "alerts" | "family" | "sensor" | "not-updating" | "carelink" | "tv";

export type HelpIcon = "watch" | "lock" | "bell" | "users" | "plug" | "refresh" | "tv";

export type HelpArticle = {
  id: HelpId;
  icon: HelpIcon;
  title: Record<CoreLocale, string>;
  description: Record<CoreLocale, string>;
  dateModified: string;
};

export const HELP: readonly HelpArticle[] = [
  {
    id: "apple-watch",
    icon: "watch",
    title: {
      en: "See your glucose on Apple Watch",
      es: "Ver tu glucosa en el Apple Watch",
      de: "Glukose auf der Apple Watch sehen",
      fr: "Voir ta glycémie sur l'Apple Watch",
      it: "Vedere la glicemia su Apple Watch",
    },
    description: {
      en: "Three ways to keep up with your readings on Apple Watch: the watch-face complication, the Smart Stack card and the watch app, with the pros and cons of each.",
      es: "Tres formas de seguir tus lecturas en el Apple Watch: la complicación de la esfera, la tarjeta del Smart Stack y la app del reloj, con pros y contras.",
      de: "Drei Wege, deine Werte auf der Apple Watch zu sehen: Komplikation auf dem Zifferblatt, Smart-Stack-Karte und Watch-App, jeweils mit Vor- und Nachteilen.",
      fr: "Trois façons de suivre tes valeurs sur l'Apple Watch : la complication du cadran, la carte du Smart Stack et l'app de la montre, avec les avantages et limites.",
      it: "Tre modi per seguire la glicemia su Apple Watch: la complicazione sul quadrante, la scheda dello Smart Stack e l'app dell'orologio, con pro e contro di ognuno.",
    },
    dateModified: "2026-11-09",
  },
  {
    id: "iphone-glance",
    icon: "lock",
    title: {
      en: "See your glucose without opening the app",
      es: "Ver tu glucosa sin abrir la app",
      de: "Glukose sehen, ohne die App zu öffnen",
      fr: "Voir ta glycémie sans ouvrir l'app",
      it: "Vedere la glicemia senza aprire l'app",
    },
    description: {
      en: "See your glucose without opening the app: Lock Screen Live Activity, Dynamic Island, widgets and StandBy. Which to use and how to turn it on.",
      es: "Ver tu glucosa sin abrir la app: Live Activity en la pantalla de bloqueo, Dynamic Island, widgets y StandBy. Cuál usar y cómo activarlo, paso a paso.",
      de: "Glukose sehen, ohne die App zu öffnen: Live-Aktivität auf dem Sperrbildschirm, Dynamic Island, Widgets und StandBy. Welche passt und wie du sie einschaltest.",
      fr: "Voir ta glycémie sans ouvrir l'app : Live Activity sur l'écran verrouillé, Dynamic Island, widgets et StandBy. Laquelle choisir et comment l'activer, pas à pas.",
      it: "Vedere la glicemia senza aprire l'app: Live Activity sulla schermata di blocco, Dynamic Island, widget e StandBy. Quale usare e come attivarla.",
    },
    dateModified: "2026-11-09",
  },
  {
    id: "alerts",
    icon: "bell",
    title: {
      en: "Set up alerts that suit you",
      es: "Configurar alertas a tu medida",
      de: "Alarme passend einrichten",
      fr: "Régler des alertes qui te conviennent",
      it: "Impostare avvisi su misura",
    },
    description: {
      en: "How Dulce alerts work: set your low and high limits, the critical low alert, early warnings and sounds, plus a setup many people use at night. Alerts are free.",
      es: "Cómo funcionan las alertas de Dulce: límites de bajo y alto, alerta de bajo crítico, avisos tempranos y sonidos, y una configuración habitual para la noche.",
      de: "So funktionieren die Alarme in Dulce: untere und obere Grenze, kritischer Tiefwert, Frühwarnungen und Töne, plus eine Einrichtung, die viele nachts nutzen.",
      fr: "Comment fonctionnent les alertes de Dulce : limites basse et haute, hypo critique, alertes précoces et sons, avec une config que beaucoup utilisent la nuit.",
      it: "Come funzionano gli avvisi di Dulce: limiti basso e alto, ipoglicemia critica, avvisi anticipati e suoni, più una configurazione usata spesso di notte.",
    },
    dateModified: "2026-11-09",
  },
  {
    id: "family",
    icon: "users",
    title: {
      en: "Share your glucose with family",
      es: "Compartir tu glucosa con la familia",
      de: "Glukose mit der Familie teilen",
      fr: "Partager ta glycémie avec ta famille",
      it: "Condividere la glicemia con la famiglia",
    },
    description: {
      en: "Let a parent, partner or friend see your glucose live on their own iPhone: how to invite someone, what followers see, messages and what happens if you sign out.",
      es: "Deja que tu pareja, un familiar o un amigo vea tu glucosa en directo en su iPhone: cómo invitar, qué ven los seguidores, mensajes y qué pasa si cierras sesión.",
      de: "Lass Partner, Eltern oder Freunde deine Glukose live auf ihrem iPhone sehen: Einladen, was Follower sehen, Nachrichten und was beim Abmelden passiert.",
      fr: "Permets à un proche, un conjoint ou un ami de voir ta glycémie en direct sur son iPhone : inviter, ce que voient les abonnés, les messages, et la déconnexion.",
      it: "Fai vedere la tua glicemia in tempo reale sull'iPhone di un familiare, del partner o di un amico: come invitare, cosa vedono i follower e la disconnessione.",
    },
    dateModified: "2026-11-09",
  },
  {
    id: "sensor",
    icon: "plug",
    title: {
      en: "Connect your sensor",
      es: "Conectar tu sensor",
      de: "Sensor verbinden",
      fr: "Connecter ton capteur",
      it: "Collegare il sensore",
    },
    description: {
      en: "Connect your sensor to Dulce: FreeStyle Libre 2 and 3 via LibreLinkUp, Dexcom G6, G7 and ONE+ via Share, Medtronic CareLink and Nightscout. How each works.",
      es: "Conecta tu sensor a Dulce: FreeStyle Libre 2 y 3 con LibreLinkUp, Dexcom G6, G7 y ONE+ con Share, Medtronic CareLink y Nightscout. Cómo funciona cada uno.",
      de: "Verbinde deinen Sensor mit Dulce: FreeStyle Libre 2 und 3 über LibreLinkUp, Dexcom G6, G7 und ONE+ über Share, Medtronic CareLink und Nightscout. So geht es.",
      fr: "Connecte ton capteur à Dulce : FreeStyle Libre 2 et 3 via LibreLinkUp, Dexcom G6, G7 et ONE+ via Share, Medtronic CareLink et Nightscout. Comment chacun marche.",
      it: "Collega il sensore a Dulce: FreeStyle Libre 2 e 3 con LibreLinkUp, Dexcom G6, G7 e ONE+ con Share, Medtronic CareLink e Nightscout. Come funziona ciascuno.",
    },
    dateModified: "2026-11-16",
  },
  {
    id: "not-updating",
    icon: "refresh",
    title: {
      en: "Readings not updating",
      es: "Las lecturas no se actualizan",
      de: "Werte aktualisieren sich nicht",
      fr: "Les valeurs ne se mettent pas à jour",
      it: "I valori non si aggiornano",
    },
    description: {
      en: "Old number on the Lock Screen, watch or widget? Check the reading time, your sensor app, the sharing service and iOS settings, in this order, to find the cause.",
      es: "¿Número antiguo en la pantalla de bloqueo, el reloj o un widget? Revisa en orden la hora de la lectura, la app del sensor, el servicio de compartir y iOS.",
      de: "Alter Wert auf Sperrbildschirm, Uhr oder Widget? Prüfe der Reihe nach Messzeit, Sensor-App, Freigabedienst und iOS-Einstellungen, um die Ursache zu finden.",
      fr: "Ancienne valeur sur l'écran verrouillé, la montre ou un widget ? Vérifie dans l'ordre l'heure de la valeur, l'app du capteur, le partage et les réglages iOS.",
      it: "Valore vecchio sulla schermata di blocco, sull'orologio o in un widget? Controlla in ordine ora della lettura, app del sensore, condivisione e impostazioni iOS.",
    },
    dateModified: "2026-11-09",
  },
  {
    id: "carelink",
    icon: "plug",
    title: {
      en: "Use CareLink in Dulce and Medtronic's app together",
      es: "Usar CareLink en Dulce y en la app de Medtronic a la vez",
      de: "CareLink in Dulce und der Medtronic-App gleichzeitig nutzen",
      fr: "Utiliser CareLink dans Dulce et l'app Medtronic en même temps",
      it: "Usare CareLink in Dulce e nell'app Medtronic insieme",
    },
    description: {
      en: "Why one CareLink login can't be used in two apps at once, and how to create a separate care partner login for Dulce so both it and Medtronic's app keep working.",
      es: "Por qué una misma cuenta de CareLink no sirve para dos apps a la vez y cómo crear una cuenta de cuidador solo para Dulce, para que ambas apps sigan funcionando.",
      de: "Warum ein CareLink-Konto nicht in zwei Apps gleichzeitig funktioniert und wie du ein eigenes Betreuerkonto für Dulce einrichtest, damit beide Apps weiterlaufen.",
      fr: "Pourquoi un même compte CareLink ne marche pas dans deux apps à la fois, et comment créer un compte d'aidant pour Dulce afin que les deux apps marchent.",
      it: "Perché un solo account CareLink non basta per due app insieme e come creare un account di care partner per Dulce, così entrambe le app continuano a funzionare.",
    },
    dateModified: "2026-11-16",
  },
  {
    id: "tv",
    icon: "tv",
    title: {
      en: "See your glucose on your TV",
      es: "Ver tu glucosa en la tele",
      de: "Glukose auf dem Fernseher sehen",
      fr: "Voir ta glycémie sur la télé",
      it: "Vedere la glicemia sulla TV",
    },
    description: {
      en: "Show your glucose full screen on a smart TV: open dulceglucosa.com/tv in the TV's browser, link it with a code from your phone, and turn on the alarm sound.",
      es: "Muestra tu glucosa a pantalla completa en una smart TV: abre dulceglucosa.com/tv en el navegador de la tele, vincúlala con un código y activa el sonido.",
      de: "Zeig deine Glukose im Vollbild auf dem Smart-TV: dulceglucosa.com/tv im Browser des Fernsehers öffnen, per Code mit dem Handy verbinden, Alarmton einschalten.",
      fr: "Affiche ta glycémie en plein écran sur une télé connectée : ouvre dulceglucosa.com/tv dans son navigateur, associe-la avec un code et active le son d'alarme.",
      it: "Mostra la glicemia a schermo intero su una smart TV: apri dulceglucosa.com/tv nel browser della TV, collegala con un codice e attiva il suono d'allarme.",
    },
    dateModified: "2026-12-07",
  },
];

export function getHelp(id: string): HelpArticle | undefined {
  return HELP.find((h) => h.id === id);
}

/** The language a help page's text is in: its own for core locales, English for the rest. */
export function helpLocale(locale: AppLocale): CoreLocale {
  return (CORE_LOCALES as readonly string[]).includes(locale) ? (locale as CoreLocale) : "en";
}
