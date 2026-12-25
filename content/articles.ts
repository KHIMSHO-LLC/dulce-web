/**
 * Every article on the site. Single source of truth for slugs, titles, dates
 * and authors: the blog index, article pages, author pages, sitemap and
 * JSON-LD all read from here. The body of each article is
 * content/articles/<id>/<locale>.mdx.
 *
 * Adding an article: append an entry (newest last), write the three MDX files,
 * link to it from at least two related articles (`related` + an <ArticleLink>
 * in the body), then run `npm run check:content`.
 *
 * Rules (see content/README.md): only describe what the released app does,
 * real dates (never future), a named author, sources for any medical number.
 */
import type { AppLocale, CoreLocale, ExtraLocale } from "@/i18n/routing";
import type { AuthorId } from "./authors";

/** Every core language, plus fi/nl once the article is translated into them. */
export type Localized<T = string> = Record<CoreLocale, T> & Partial<Record<ExtraLocale, T>>;
/** Fully localized (site chrome: category labels). */
export type AllLocales<T = string> = Record<AppLocale, T>;

export type ArticleCategory = "guide" | "health" | "help";

/**
 * One "Quick questions" entry. Rendered at the end of the article and emitted
 * as FAQPage JSON-LD, so `q` and `a` are plain text (no Markdown) and the
 * first sentence of `a` answers the question outright. `link` is an optional
 * article id shown as "Read more" under the answer.
 */
export type FaqEntry = { q: string; a: string; link?: string };

export type Article = {
  /** Stable id: folder name in content/articles and the App Store campaign (`blog_<id>`). */
  id: string;
  category: ArticleCategory;
  author: AuthorId;
  /** YYYY-MM-DD, never in the future. */
  datePublished: string;
  dateModified: string;
  /** URL slug per language (lowercase, hyphens, no accents). */
  slug: Localized;
  /** <title> and H1. Keep under ~60 characters where possible. */
  title: Localized;
  /** Meta description and card text. 120-160 characters. */
  description: Localized;
  /**
   * The direct answer, 2-3 sentences, shown right under the H1 (what AI answers
   * quote). Plain text. Until written, the page shows `description` there and a
   * TODO marker in development (components/article/Byline.tsx).
   */
  summary?: Localized;
  /** The search queries this article is written to answer (from Search Console / autocomplete). */
  keywords: Localized<string[]>;
  /** Image under /public, used for the card, OpenGraph and the article schema. */
  image: string;
  imageAlt: Localized;
  related: string[];
  /** Quick questions, same count and order in every language. */
  faq?: Localized<FaqEntry[]>;
};

export const CATEGORY_LABEL: Record<ArticleCategory, AllLocales> = {
  guide: { es: "Guía de Dulce", en: "Dulce guide", de: "Dulce-Ratgeber", fr: "Guide Dulce", it: "Guida di Dulce", fi: "Dulce-opas", nl: "Dulce-gids", nb: "Dulce-guide", sv: "Dulce-guide", ru: "Руководство Dulce" },
  health: { es: "Salud", en: "Health", de: "Gesundheit", fr: "Santé", it: "Salute", fi: "Terveys", nl: "Gezondheid", nb: "Helse", sv: "Hälsa", ru: "Здоровье" },
  help: { es: "Ayuda", en: "Help", de: "Hilfe", fr: "Aide", it: "Aiuto", fi: "Ohjeet", nl: "Hulp", nb: "Hjelp", sv: "Hjälp", ru: "Помощь" },
};

export const ARTICLES: readonly Article[] = [
  {
    id: "apple-watch",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-07-08",
    dateModified: "2026-12-23",
    slug: {
      es: "como-ver-glucosa-cgm-en-apple-watch",
      en: "how-to-see-cgm-glucose-on-apple-watch",
      de: "libre-blutzucker-auf-der-apple-watch",
      fr: "freestyle-libre-apple-watch-glycemie",
      it: "freestyle-libre-apple-watch-glicemia",
      nl: "freestyle-libre-op-apple-watch",
      sv: "libre-apple-watch-blodsocker",
      nb: "freestyle-libre-apple-watch",
      fi: "libre-apple-watch-verensokeri",
      ru: "freestyle-libre-na-apple-watch",
    },
    title: {
      es: "Libre 3 y Libre 3 Plus en el Apple Watch: cómo ver tu glucosa",
      en: "Libre 3 and Libre 3 Plus on Apple Watch: how to see your glucose",
      de: "Libre 3 und Libre 3 Plus auf der Apple Watch: Blutzucker anzeigen",
      fr: "Glycémie sur Apple Watch avec FreeStyle Libre 2 et 3",
      it: "Vedere la glicemia del FreeStyle Libre su Apple Watch",
      nl: "Libre 3 en Libre 3 Plus op Apple Watch: zo zie je je glucose",
      sv: "Libre 3 och Libre 3 Plus på Apple Watch: så ser du din glukos",
      nb: "Libre 3 og Libre 3 Plus på Apple Watch: se blodsukkeret",
      fi: "Libre 3 ja Libre 3 Plus Apple Watchissa: näin näet glukoosisi",
      ru: "FreeStyle Libre на Apple Watch: как видеть глюкозу на часах",
    },
    description: {
      es: "Pon tu glucosa del Libre 2, 3 o 3 Plus en la esfera del Apple Watch con LibreLinkUp y Dulce: complicaciones, gráfica y por qué a veces se queda congelada.",
      en: "Put your Libre 2, 3 or 3 Plus glucose on your Apple Watch face with LibreLinkUp and Dulce: complications, the chart, and why watch readings sometimes freeze.",
      de: "So kommt dein Libre 2, 3 oder 3 Plus Wert mit LibreLinkUp und Dulce aufs Zifferblatt der Apple Watch: Komplikationen, Verlauf und warum Werte manchmal hängen.",
      fr: "LibreLink et Apple Watch : comment voir ta glycémie FreeStyle Libre 2 ou 3 au poignet avec LibreLinkUp et Dulce, complication sur le cadran et courbe.",
      it: "Porta la glicemia del Libre 2 o Libre 3 sul quadrante di Apple Watch con LibreLinkUp e Dulce: complicazioni, grafico e perché a volte l'orologio si blocca.",
      nl: "Zet de glucose van je Libre 2, 3 of 3 Plus op je Apple Watch met LibreLinkUp en Dulce: complicaties, de grafiek en waarom metingen soms bevriezen.",
      sv: "Lägg glukosen från din Libre 2, 3 eller 3 Plus på Apple Watch med LibreLinkUp och Dulce: komplikationer, diagrammet och varför värdena ibland fryser.",
      nb: "Få glukosen fra Libre 2, 3 eller 3 Plus på urskiven på Apple Watch med LibreLinkUp og Dulce: komplikasjoner, grafen og hvorfor målingene av og til fryser.",
      fi: "Libre 2-, 3- tai 3 Plus -glukoosi Apple Watchin kellotauluun LibreLinkUpin ja Dulcen avulla: komplikaatiot, käyrä ja miksi kellon lukema joskus jäätyy.",
      ru: "Выведите глюкозу с Libre 2, 3 или 3 Plus на циферблат Apple Watch через LibreLinkUp и Dulce: расширения, график и почему показания иногда замирают.",
    },
    summary: {
      es: "Las apps de Abbott apenas funcionan en el Apple Watch, así que para ver la glucosa de tu FreeStyle Libre en la muñeca necesitas una app que lea tu cuenta de LibreLinkUp, como Dulce. Inicia sesión en Dulce con LibreLinkUp, activa Apple Watch en Ajustes (función de Dulce Pro, con 14 días de prueba gratis) y añade la complicación de Dulce a tu esfera. Sirve cualquier Apple Watch enlazado a tu iPhone, no hace falta que tenga datos móviles.",
      en: "Abbott's apps have very limited Apple Watch support, so to see your FreeStyle Libre glucose on your wrist you need an app that reads your LibreLinkUp account, such as Dulce. Sign in to Dulce with LibreLinkUp, turn on Apple Watch in Settings (a Dulce Pro feature with a 14-day free trial) and add the Dulce complication to your watch face. It works with any Apple Watch paired with your iPhone, no cellular model needed.",
      de: "Abbotts Apps können auf der Apple Watch kaum etwas. Um deinen FreeStyle Libre Wert am Handgelenk zu sehen, brauchst du eine App, die dein LibreLinkUp-Konto liest, zum Beispiel Dulce. Melde dich in Dulce mit LibreLinkUp an, schalte in den Einstellungen Apple Watch ein (eine Dulce Pro Funktion mit 14 Tagen Gratis-Test) und füge die Dulce-Komplikation zu deinem Zifferblatt hinzu. Das klappt mit jeder Apple Watch, die mit deinem iPhone gekoppelt ist, auch ohne Mobilfunk.",
      fr: "Les apps d'Abbott font très peu de choses sur l'Apple Watch : pour voir ta glycémie FreeStyle Libre au poignet, il te faut une app qui lit ton compte LibreLinkUp, comme Dulce. Connecte-toi à Dulce avec LibreLinkUp, active Apple Watch dans les Réglages (fonction Dulce Pro avec 14 jours d'essai gratuit) et ajoute la complication Dulce à ton cadran. Ça marche avec toute Apple Watch jumelée à ton iPhone, même sans modèle cellulaire.",
      it: "Le app di Abbott su Apple Watch fanno ben poco: per vedere la glicemia del FreeStyle Libre al polso ti serve un'app che legga il tuo account LibreLinkUp, come Dulce. Accedi a Dulce con LibreLinkUp, attiva Apple Watch in Impostazioni (funzione Dulce Pro con 14 giorni di prova gratuita) e aggiungi la complicazione di Dulce al quadrante. Funziona con qualsiasi Apple Watch abbinato al tuo iPhone, anche senza modello cellular.",
      nl: "De apps van Abbott ondersteunen de Apple Watch maar heel beperkt, dus om je FreeStyle Libre-glucose om je pols te zien heb je een app nodig die je LibreLinkUp-account leest, zoals Dulce. Log in Dulce in met LibreLinkUp, zet Apple Watch aan in Instellingen (een functie van Dulce Pro, 14 dagen gratis te proberen) en voeg de complicatie van Dulce toe aan je wijzerplaat. Het werkt met elke Apple Watch die met je iPhone is gekoppeld, een model met mobiel netwerk is niet nodig.",
      sv: "Abbotts appar har mycket begränsat stöd för Apple Watch, så för att se din FreeStyle Libre-glukos på handleden behöver du en app som läser ditt LibreLinkUp-konto, till exempel Dulce. Logga in i Dulce med LibreLinkUp, slå på Apple Watch i Inställningar (en funktion i Dulce Pro med 14 dagars gratis provperiod) och lägg till Dulces komplikation på urtavlan. Det fungerar med alla Apple Watch som är parkopplade med din iPhone, ingen modell med mobilnät behövs.",
      nb: "Abbotts apper har svært begrenset støtte for Apple Watch, så for å se FreeStyle Libre-glukosen på håndleddet trenger du en app som leser LibreLinkUp-kontoen din, for eksempel Dulce. Logg på Dulce med LibreLinkUp, slå på Apple Watch under Innstillinger (en Dulce Pro-funksjon med 14 dagers gratis prøveperiode) og legg Dulce-komplikasjonen til på urskiven. Det virker med alle Apple Watch som er sammenkoblet med iPhonen din, du trenger ingen modell med mobilnett.",
      fi: "Abbottin sovellusten Apple Watch -tuki on hyvin rajallinen, joten FreeStyle Libre -glukoosin näkemiseen ranteessa tarvitset sovelluksen, joka lukee LibreLinkUp-tiliäsi, kuten Dulcen. Kirjaudu Dulceen LibreLinkUp-tunnuksilla, ota Apple Watch käyttöön Asetuksissa (Dulce Pro -ominaisuus, 14 päivän ilmainen kokeilu) ja lisää Dulce-komplikaatio kellotauluun. Se toimii kaikissa iPhoneesi pariliitetyissä Apple Watcheissa, mobiiliverkkomallia ei tarvita.",
      ru: "Приложения Abbott почти не поддерживают Apple Watch, поэтому, чтобы видеть глюкозу с FreeStyle Libre на запястье, нужно приложение, которое читает ваш аккаунт LibreLinkUp, например Dulce. Войдите в Dulce с аккаунтом LibreLinkUp, включите Apple Watch в настройках (функция Dulce Pro с бесплатным пробным периодом 14 дней) и добавьте расширение Dulce на циферблат. Подходят Apple Watch, объединённые в пару с вашим iPhone, модель с сотовой связью не нужна.",
    },
    keywords: {
      es: ["freestyle libre apple watch", "libre 3 apple watch", "librelinkup apple watch", "glucosa apple watch", "app glucosa apple watch"],
      en: ["freestyle libre apple watch", "libre 3 apple watch", "librelinkup apple watch", "cgm apple watch", "glucose apple watch complication"],
      de: ["freestyle libre apple watch", "libre 3 apple watch", "librelinkup apple watch", "blutzucker apple watch", "cgm apple watch"],
      fr: ["freestyle libre apple watch", "libre 3 apple watch", "librelinkup apple watch", "glycémie apple watch", "complication glycémie apple watch"],
      it: ["freestyle libre apple watch", "libre 3 apple watch", "librelinkup apple watch", "glicemia apple watch", "sensore glicemia apple watch"],
      nl: ["freestyle libre apple watch","libre 3 apple watch","librelinkup apple watch","glucose apple watch","bloedsuiker op apple watch","libre 3 plus apple watch"],
      sv: ["freestyle libre apple watch","libre 3 apple watch","librelinkup apple watch","blodsocker apple watch","glukos apple watch komplikation"],
      nb: ["freestyle libre apple watch","libre 3 apple watch","librelinkup apple watch","blodsukker apple watch","cgm apple watch","libre 3 plus apple watch"],
      fi: ["libre apple watch","freestyle libre apple watch","libre 3 apple watch","librelinkup apple watch","verensokeri apple watch","glukoosi apple watch komplikaatio"],
      ru: ["freestyle libre apple watch", "libre 3 apple watch", "librelinkup apple watch", "глюкоза на apple watch", "сахар на apple watch", "мониторинг глюкозы apple watch"],
    },
    image: "/guides/covers/apple-watch.webp",
    imageAlt: {
      es: "Apple Watch con Dulce mostrando glucosa 89 y la gráfica de 12 horas, junto a un iPhone",
      en: "Apple Watch with Dulce showing glucose 89 and a 12-hour chart, next to an iPhone",
      de: "Apple Watch mit Dulce, Glukose 89 und 12-Stunden-Verlauf, daneben ein iPhone",
      fr: "Apple Watch avec Dulce affichant une glycémie de 89 et la courbe sur 12 heures, à côté d'un iPhone",
      it: "Apple Watch con Dulce che mostra glicemia 89 e il grafico di 12 ore, accanto a un iPhone",
      nl: "Apple Watch met Dulce die glucose 89 en een grafiek van 12 uur toont, naast een iPhone",
      sv: "Apple Watch med Dulce som visar glukos 89 och ett diagram för 12 timmar, bredvid en iPhone",
      nb: "Apple Watch med Dulce som viser glukose 89 og en graf for 12 timer, ved siden av en iPhone",
      fi: "Apple Watch, jossa Dulce näyttää glukoosin 89 ja 12 tunnin käyrän, iPhonen vieressä",
      ru: "Apple Watch с Dulce: глюкоза 89 и график за 12 часов, рядом iPhone",
    },
    related: ["lock-screen", "alerts", "librelinkup-not-working", "glucose-apps-compared", "apple-watch-glucose"],
    faq: {
      es: [
        { q: "¿Cómo veo la glucosa de mi FreeStyle Libre en el Apple Watch?", a: "Con una app que lea tu cuenta de LibreLinkUp, como Dulce. Inicia sesión en Dulce con tu cuenta de LibreLinkUp, activa Apple Watch en Ajustes (función de Dulce Pro, con 14 días de prueba gratis) y añade la complicación de Dulce a tu esfera." },
        { q: "¿Necesito un Apple Watch con datos móviles?", a: "No. Funciona con cualquier Apple Watch emparejado con tu iPhone." },
        { q: "¿Puedo ver en el reloj la glucosa de mi hijo?", a: "El reloj muestra la glucosa de la cuenta conectada en tu iPhone. Para seguir la glucosa de tu hijo desde tu móvil, con avisos y pantalla de bloqueo, hazte seguidor suyo en Dulce.", link: "child-glucose" },
        { q: "¿Puedo ver la glucosa también en la pantalla de bloqueo del iPhone?", a: "Sí, con la Live Activity de Dulce, que muestra tu glucosa en la pantalla de bloqueo y en la Dynamic Island.", link: "lock-screen" },
        { q: "¿Se puede conectar el Libre 3 o el Libre 3 Plus al Apple Watch?", a: "Sí, a través de LibreLinkUp. Activa el uso compartido en la app que lee tu sensor, inicia sesión en Dulce con tu cuenta de LibreLinkUp y tu glucosa aparece en la app de Dulce para Apple Watch y en sus complicaciones. Funciona igual con Libre 2, 2 Plus, 3 y 3 Plus. El reloj requiere Dulce Pro." },
      ],
      en: [
        { q: "How do I see my FreeStyle Libre glucose on my Apple Watch?", a: "With an app that reads your LibreLinkUp account, like Dulce. Sign in to Dulce with your LibreLinkUp account, turn on Apple Watch in Settings (a Dulce Pro feature with a 14-day free trial) and add the Dulce complication to your watch face." },
        { q: "Do I need a cellular Apple Watch?", a: "No. It works with any Apple Watch paired with your iPhone." },
        { q: "Can I see my child's glucose on my watch?", a: "The watch shows the glucose of the account connected on your iPhone. To follow your child's glucose from your phone, with alerts and the Lock Screen, become their follower in Dulce.", link: "child-glucose" },
        { q: "Can I also see my glucose on the iPhone Lock Screen?", a: "Yes, with Dulce's Live Activity, which shows your glucose on the Lock Screen and in the Dynamic Island.", link: "lock-screen" },
        { q: "Can Libre 3 or Libre 3 Plus connect to Apple Watch?", a: "Yes, through LibreLinkUp. Turn on sharing in the app that reads your sensor, sign in to Dulce with your LibreLinkUp account, and your glucose shows on the Dulce Apple Watch app and its complications. It works the same for Libre 2, 2 Plus, 3 and 3 Plus. Dulce Pro is needed for the watch." },
      ],
      de: [
        { q: "Wie sehe ich meinen FreeStyle Libre Wert auf der Apple Watch?", a: "Mit einer App, die dein LibreLinkUp-Konto liest, zum Beispiel Dulce. Melde dich in Dulce mit deinem LibreLinkUp-Konto an, schalte in den Einstellungen Apple Watch ein (eine Dulce Pro Funktion mit 14 Tagen Gratis-Test) und füge die Dulce-Komplikation zu deinem Zifferblatt hinzu." },
        { q: "Brauche ich eine Apple Watch mit Mobilfunk?", a: "Nein. Es funktioniert mit jeder Apple Watch, die mit deinem iPhone gekoppelt ist." },
        { q: "Kann ich den Zucker meines Kindes auf der Uhr sehen?", a: "Die Uhr zeigt den Zucker des Kontos, das auf deinem iPhone verbunden ist. Um den Zucker deines Kindes auf deinem Handy zu verfolgen, mit Warnungen und Sperrbildschirm, folgst du ihm in Dulce.", link: "child-glucose" },
        { q: "Kann ich den Wert auch auf dem iPhone-Sperrbildschirm sehen?", a: "Ja, mit der Live-Aktivität von Dulce, die deinen Zucker auf dem Sperrbildschirm und in der Dynamic Island zeigt.", link: "lock-screen" },
        { q: "Kann man den Libre 3 oder Libre 3 Plus mit der Apple Watch verbinden?", a: "Ja, über LibreLinkUp. Schalte in der App, die deinen Sensor ausliest, das Teilen ein, melde dich in Dulce mit deinem LibreLinkUp-Konto an, und dein Wert erscheint in der Dulce-App auf der Apple Watch und in ihren Komplikationen. Das gilt genauso für Libre 2, 2 Plus, 3 und 3 Plus. Für die Uhr brauchst du Dulce Pro." },
      ],
      fr: [
        { q: "Comment voir ma glycémie FreeStyle Libre sur l'Apple Watch ?", a: "Avec une app qui lit ton compte LibreLinkUp, comme Dulce. Connecte-toi à Dulce avec ton compte LibreLinkUp, active Apple Watch dans les Réglages (fonction Dulce Pro avec 14 jours d'essai gratuit) et ajoute la complication Dulce à ton cadran." },
        { q: "Faut-il une Apple Watch cellulaire ?", a: "Non. Ça fonctionne avec n'importe quelle Apple Watch jumelée à ton iPhone." },
        { q: "Puis-je voir la glycémie de mon enfant sur ma montre ?", a: "La montre affiche la glycémie du compte connecté sur ton iPhone. Pour suivre la glycémie de ton enfant depuis ton téléphone, avec alertes et écran verrouillé, deviens son abonné dans Dulce.", link: "child-glucose" },
        { q: "Puis-je aussi voir ma glycémie sur l'écran verrouillé de l'iPhone ?", a: "Oui, avec l'Activité en direct de Dulce, qui affiche ta glycémie sur l'écran verrouillé et dans la Dynamic Island.", link: "lock-screen" },
        { q: "Peut-on connecter un Libre 3 ou un Libre 3 Plus à l'Apple Watch ?", a: "Oui, via LibreLinkUp. Active le partage dans l'app qui lit ton capteur, connecte-toi à Dulce avec ton compte LibreLinkUp, et ta glycémie s'affiche dans l'app Dulce sur l'Apple Watch et dans ses complications. C'est pareil pour les Libre 2, 2 Plus, 3 et 3 Plus. La montre nécessite Dulce Pro." },
      ],
      it: [
        { q: "Come vedo la glicemia del FreeStyle Libre su Apple Watch?", a: "Con un'app che legge il tuo account LibreLinkUp, come Dulce. Accedi a Dulce con il tuo account LibreLinkUp, attiva Apple Watch in Impostazioni (funzione Dulce Pro con 14 giorni di prova gratuita) e aggiungi la complicazione di Dulce al quadrante." },
        { q: "Serve un Apple Watch con rete cellulare?", a: "No. Funziona con qualsiasi Apple Watch abbinato al tuo iPhone." },
        { q: "Posso vedere la glicemia di mio figlio sull'orologio?", a: "L'orologio mostra la glicemia dell'account collegato sul tuo iPhone. Per seguire la glicemia di tuo figlio dal telefono, con avvisi e schermata di blocco, diventa suo follower in Dulce.", link: "child-glucose" },
        { q: "Posso vedere la glicemia anche sulla schermata di blocco dell'iPhone?", a: "Sì, con l'Attività in tempo reale di Dulce, che mostra la glicemia sulla schermata di blocco e nella Dynamic Island.", link: "lock-screen" },
        { q: "Si può collegare il Libre 3 o il Libre 3 Plus ad Apple Watch?", a: "Sì, tramite LibreLinkUp. Attiva la condivisione nell'app che legge il sensore, accedi a Dulce con il tuo account LibreLinkUp e la glicemia compare nell'app Dulce su Apple Watch e nelle sue complicazioni. Vale allo stesso modo per Libre 2, 2 Plus, 3 e 3 Plus. L'orologio richiede Dulce Pro." },
      ],
      nl: [
        { q: "Hoe zie ik mijn FreeStyle Libre-glucose op mijn Apple Watch?", a: "Met een app die je LibreLinkUp-account leest, zoals Dulce. Log in Dulce in met je LibreLinkUp-account, zet Apple Watch aan in Instellingen (een functie van Dulce Pro, 14 dagen gratis te proberen) en voeg de complicatie van Dulce toe aan je wijzerplaat." },
        { q: "Heb ik een Apple Watch met mobiel netwerk nodig?", a: "Nee. Het werkt met elke Apple Watch die met je iPhone is gekoppeld." },
        { q: "Kan ik de glucose van mijn kind op mijn horloge zien?", a: "Het horloge toont de glucose van het account dat op je iPhone is verbonden. Wil je de glucose van je kind vanaf je telefoon volgen, met alarmen en het toegangsscherm, word dan volger in Dulce.", link: "child-glucose" },
        { q: "Kan ik mijn glucose ook op het toegangsscherm van de iPhone zien?", a: "Ja, met de Live Activity van Dulce, die je glucose op het toegangsscherm en in het Dynamic Island toont.", link: "lock-screen" },
        { q: "Kan de Libre 3 of Libre 3 Plus verbinden met de Apple Watch?", a: "Ja, via LibreLinkUp. Zet delen aan in de app die je sensor uitleest, log in Dulce in met je LibreLinkUp-account, en je glucose verschijnt in de Apple Watch-app van Dulce en in de complicaties. Het werkt hetzelfde voor Libre 2, 2 Plus, 3 en 3 Plus. Voor het horloge heb je Dulce Pro nodig." },
      ],
      sv: [
        { q: "Hur ser jag min FreeStyle Libre-glukos på Apple Watch?", a: "Med en app som läser ditt LibreLinkUp-konto, som Dulce. Logga in i Dulce med ditt LibreLinkUp-konto, slå på Apple Watch i Inställningar (en funktion i Dulce Pro med 14 dagars gratis provperiod) och lägg till Dulces komplikation på urtavlan." },
        { q: "Behöver jag en Apple Watch med mobilnät?", a: "Nej. Det fungerar med alla Apple Watch som är parkopplade med din iPhone." },
        { q: "Kan jag se mitt barns glukos på klockan?", a: "Klockan visar glukosen för kontot som är anslutet på din iPhone. Vill du följa ditt barns glukos från din telefon, med larm och låsskärmen, blir du följare i Dulce.", link: "child-glucose" },
        { q: "Kan jag också se min glukos på iPhonens låsskärm?", a: "Ja, med Dulces Live-aktivitet, som visar din glukos på låsskärmen och i Dynamic Island.", link: "lock-screen" },
        { q: "Kan Libre 3 eller Libre 3 Plus anslutas till Apple Watch?", a: "Ja, via LibreLinkUp. Slå på delning i appen som läser sensorn, logga in i Dulce med ditt LibreLinkUp-konto, så visas glukosen i Dulces app för Apple Watch och i komplikationerna. Det fungerar likadant för Libre 2, 2 Plus, 3 och 3 Plus. Klockan kräver Dulce Pro." },
      ],
      nb: [
        { q: "Hvordan ser jeg FreeStyle Libre-glukosen min på Apple Watch?", a: "Med en app som leser LibreLinkUp-kontoen din, for eksempel Dulce. Logg på Dulce med LibreLinkUp-kontoen din, slå på Apple Watch under Innstillinger (en Dulce Pro-funksjon med 14 dagers gratis prøveperiode) og legg Dulce-komplikasjonen til på urskiven." },
        { q: "Trenger jeg en Apple Watch med mobilnett?", a: "Nei. Det virker med alle Apple Watch som er sammenkoblet med iPhonen din." },
        { q: "Kan jeg se glukosen til barnet mitt på klokken?", a: "Klokken viser glukosen til kontoen som er koblet til på iPhonen din. For å følge barnets glukose fra telefonen din, med alarmer og på låseskjermen, blir du følger av barnet i Dulce.", link: "child-glucose" },
        { q: "Kan jeg også se glukosen på låseskjermen på iPhone?", a: "Ja, med Live-aktiviteten i Dulce, som viser glukosen på låseskjermen og i Dynamic Island.", link: "lock-screen" },
        { q: "Kan Libre 3 eller Libre 3 Plus kobles til Apple Watch?", a: "Ja, via LibreLinkUp. Slå på deling i appen som leser sensoren, logg på Dulce med LibreLinkUp-kontoen din, så vises glukosen i Dulce-appen på Apple Watch og i komplikasjonene. Det virker likt for Libre 2, 2 Plus, 3 og 3 Plus. Du trenger Dulce Pro for klokken." },
      ],
      fi: [
        { q: "Miten näen FreeStyle Libre -glukoosini Apple Watchissa?", a: "Sovelluksella, joka lukee LibreLinkUp-tiliäsi, kuten Dulcella. Kirjaudu Dulceen LibreLinkUp-tililläsi, ota Apple Watch käyttöön Asetuksissa (Dulce Pro -ominaisuus, 14 päivän ilmainen kokeilu) ja lisää Dulce-komplikaatio kellotauluun." },
        { q: "Tarvitsenko mobiiliverkkoon yhdistyvän Apple Watchin?", a: "Et. Se toimii kaikissa iPhoneesi pariliitetyissä Apple Watcheissa." },
        { q: "Voinko nähdä lapseni glukoosin kellossani?", a: "Kello näyttää sen tilin glukoosin, joka on yhdistetty iPhoneesi. Jos haluat seurata lapsesi glukoosia puhelimellasi hälytysten ja lukitusnäytön kanssa, ryhdy hänen seuraajakseen Dulcessa.", link: "child-glucose" },
        { q: "Voinko nähdä glukoosini myös iPhonen lukitusnäytöllä?", a: "Kyllä, Dulcen Live Activityllä, joka näyttää glukoosisi lukitusnäytöllä ja Dynamic Islandissa.", link: "lock-screen" },
        { q: "Voiko Libre 3 tai Libre 3 Plus yhdistää Apple Watchiin?", a: "Kyllä, LibreLinkUpin kautta. Ota jakaminen käyttöön sensoria lukevassa sovelluksessa, kirjaudu Dulceen LibreLinkUp-tililläsi, niin glukoosisi näkyy Dulcen Apple Watch -sovelluksessa ja sen komplikaatioissa. Sama toimii Libre 2:lle, 2 Plussalle, 3:lle ja 3 Plussalle. Kelloon tarvitaan Dulce Pro." },
      ],
      ru: [
        { q: "Как видеть глюкозу с FreeStyle Libre на Apple Watch?", a: "С помощью приложения, которое читает ваш аккаунт LibreLinkUp, например Dulce. Войдите в Dulce с аккаунтом LibreLinkUp, включите Apple Watch в настройках (функция Dulce Pro с бесплатным пробным периодом 14 дней) и добавьте расширение Dulce на циферблат." },
        { q: "Нужны ли Apple Watch с сотовой связью?", a: "Нет. Достаточно Apple Watch, объединённых в пару с вашим iPhone." },
        { q: "Можно ли видеть на часах глюкозу ребёнка?", a: "Часы показывают глюкозу аккаунта, подключённого на вашем iPhone. Чтобы следить за глюкозой ребёнка со своего телефона, с оповещениями и экраном блокировки, станьте его наблюдателем в Dulce.", link: "child-glucose" },
        { q: "Можно ли видеть глюкозу и на экране блокировки iPhone?", a: "Да, с помощью Live Activity в Dulce: она показывает глюкозу на экране блокировки и в Dynamic Island.", link: "lock-screen" },
        { q: "Можно ли подключить Libre 3 или Libre 3 Plus к Apple Watch?", a: "Да, через LibreLinkUp. Включите общий доступ в приложении, которое читает сенсор, войдите в Dulce с аккаунтом LibreLinkUp, и глюкоза появится в приложении Dulce для Apple Watch и в его расширениях. Это работает одинаково для Libre 2, 2 Plus, 3 и 3 Plus. Для часов нужен Dulce Pro." },
      ],
    },
  },
  {
    id: "time-in-range",
    category: "health",
    author: "giorgi",
    datePublished: "2026-07-12",
    dateModified: "2026-12-25",
    slug: {
      es: "tiempo-en-rango-vs-hba1c",
      en: "time-in-range-vs-a1c",
      de: "zeit-im-zielbereich-vs-hba1c",
      fr: "temps-dans-la-cible-vs-hba1c",
      it: "tempo-nel-range-vs-emoglobina-glicata",
    },
    title: {
      es: "Tiempo en rango vs. HbA1c: qué mide cada uno y cuál mirar",
      en: "Time in range vs. A1C: what each measures and which to watch",
      de: "Zeit im Zielbereich vs. HbA1c: Was beides misst",
      fr: "Temps dans la cible ou HbA1c : ce que mesure chacun",
      it: "Tempo nel range o HbA1c: cosa misura ciascuno",
    },
    description: {
      es: "Qué es el tiempo en rango (70-180 mg/dL), los objetivos del consenso internacional, qué es el GMI y por qué tu HbA1c no cuenta toda la historia.",
      en: "What time in range (70-180 mg/dL) is, the international consensus targets, what GMI means, and why your A1C doesn't tell the whole story.",
      de: "Was Zeit im Zielbereich (70-180 mg/dL) ist, die Zielwerte des internationalen Konsens, was der GMI bedeutet und warum dein HbA1c nicht alles verrät.",
      fr: "Ce qu'est le temps dans la cible (70-180 mg/dL), les objectifs du consensus international, ce que signifie le GMI et pourquoi l'HbA1c ne dit pas tout.",
      it: "Cos'è il tempo nel range (70-180 mg/dL), gli obiettivi del consenso internazionale, cosa significa il GMI e perché la HbA1c non racconta tutto.",
    },
    summary: {
      es: "El tiempo en rango es el porcentaje de lecturas del sensor entre 70 y 180 mg/dL (3,9 a 10,0 mmol/L), mientras que la HbA1c es un análisis de sangre que refleja tu media de unos tres meses. Para la mayoría de adultos con diabetes, el consenso internacional de 2019 marca más del 70% en rango, con menos del 4% por debajo de 70 y menos del 1% por debajo de 54 mg/dL; un 70% en rango equivale más o menos a una HbA1c del 7%. Tu equipo médico puede fijarte otros objetivos.",
      en: "Time in range is the share of your sensor readings between 70 and 180 mg/dL (3.9 to 10.0 mmol/L), while A1C is a blood test that reflects your average over about three months. For most adults with diabetes, the 2019 international consensus target is over 70% in range, with under 4% below 70 and under 1% below 54 mg/dL; 70% in range corresponds roughly to an A1C of 7%. Your care team may set different targets.",
      de: "Die Zeit im Zielbereich ist der Anteil deiner Sensorwerte zwischen 70 und 180 mg/dL (3,9 bis 10,0 mmol/L), der HbA1c dagegen ein Bluttest, der deinen Mittelwert über etwa drei Monate zeigt. Für die meisten Erwachsenen mit Diabetes empfiehlt der internationale Konsens von 2019 über 70% im Zielbereich, unter 4% unter 70 und unter 1% unter 54 mg/dL; 70% im Zielbereich entsprechen ungefähr einem HbA1c von 7%. Dein Diabetes-Team kann andere Ziele festlegen.",
      fr: "Le temps dans la cible est la part de tes mesures du capteur entre 70 et 180 mg/dL (3,9 à 10,0 mmol/L), alors que l'HbA1c est une prise de sang qui reflète ta moyenne sur environ trois mois. Pour la plupart des adultes diabétiques, le consensus international de 2019 vise plus de 70 % dans la cible, moins de 4 % sous 70 et moins de 1 % sous 54 mg/dL ; 70 % dans la cible correspondent à peu près à une HbA1c de 7 %. Ton équipe soignante peut fixer d'autres objectifs.",
      it: "Il tempo nel range è la quota delle letture del sensore tra 70 e 180 mg/dL (da 3,9 a 10,0 mmol/L), mentre l'HbA1c è un esame del sangue che riflette la media di circa tre mesi. Per la maggior parte degli adulti con diabete, il consenso internazionale del 2019 indica oltre il 70% nel range, meno del 4% sotto 70 e meno dell'1% sotto 54 mg/dL; il 70% nel range corrisponde più o meno a una HbA1c del 7%. Il tuo team diabetologico può fissare obiettivi diversi.",
    },
    keywords: {
      es: ["tiempo en rango", "tiempo en rango diabetes", "hemoglobina glicosilada", "gmi diabetes", "tiempo en rango objetivo"],
      en: ["time in range", "time in range vs a1c", "time in range diabetes", "gmi vs a1c", "glucose management indicator"],
      de: ["zeit im zielbereich", "time in range diabetes", "hba1c", "gmi diabetes", "zeit im zielbereich ziel"],
      fr: ["temps dans la cible", "time in range diabète", "temps dans la cible hba1c", "gmi hba1c", "indicateur de gestion du glucose"],
      it: ["tempo nel range", "time in range diabete", "tempo nel range emoglobina glicata", "gmi hba1c", "indicatore di gestione del glucosio"],
    },
    image: "/guides/home-screen.jpg",
    imageAlt: {
      es: "Pantalla de inicio de Dulce con glucosa y barra de tiempo en rango",
      en: "Dulce home screen with glucose and the time in range bar",
      de: "Startbildschirm von Dulce mit Glukose und Balken für die Zeit im Zielbereich",
      fr: "Écran d'accueil de Dulce avec la glycémie et la barre de temps dans la cible",
      it: "Schermata Home di Dulce con la glicemia e la barra del tempo nel range",
    },
    related: ["trends", "blood-sugar-levels", "alerts", "gmi-vs-a1c"],
    faq: {
      es: [
        { q: "¿Qué es un buen tiempo en rango?", a: "Más del 70% entre 70 y 180 mg/dL para la mayoría de adultos con diabetes tipo 1 o tipo 2, según el consenso internacional de 2019, con menos del 4% por debajo de 70 y menos del 1% por debajo de 54. Tu equipo médico puede fijarte otros objetivos." },
        { q: "¿A qué HbA1c equivale un 70% de tiempo en rango?", a: "Aproximadamente a una HbA1c del 7%, según el mismo consenso. Es una aproximación: la HbA1c es un análisis de sangre y puede no coincidir." },
        { q: "¿Cuántos días de datos necesito?", a: "Al menos 14 días, con el sensor puesto el 70% del tiempo, según el consenso. Un solo día dice muy poco.", link: "trends" },
      ],
      en: [
        { q: "What is a good time in range?", a: "Over 70% between 70 and 180 mg/dL for most adults with type 1 or type 2 diabetes, according to the 2019 international consensus, with under 4% below 70 and under 1% below 54. Your care team may set different targets." },
        { q: "What A1C does 70% time in range correspond to?", a: "Roughly an A1C of 7%, according to the same consensus. It's an approximation: A1C is a blood test and may not match." },
        { q: "How many days of data do I need?", a: "At least 14 days, with the sensor worn 70% of the time, according to the consensus. A single day says very little.", link: "trends" },
      ],
      de: [
        { q: "Was ist eine gute Zeit im Zielbereich?", a: "Über 70% zwischen 70 und 180 mg/dL für die meisten Erwachsenen mit Typ-1- oder Typ-2-Diabetes, laut dem internationalen Konsens von 2019, mit unter 4% unter 70 und unter 1% unter 54. Dein Diabetes-Team kann andere Ziele festlegen." },
        { q: "Welchem HbA1c entsprechen 70% Zeit im Zielbereich?", a: "Ungefähr einem HbA1c von 7%, laut demselben Konsens. Das ist eine Annäherung: Der HbA1c ist ein Bluttest und kann abweichen." },
        { q: "Wie viele Tage Daten brauche ich?", a: "Mindestens 14 Tage, bei denen der Sensor 70% der Zeit getragen wurde, laut dem Konsens. Ein einzelner Tag sagt sehr wenig.", link: "trends" },
      ],
      fr: [
        { q: "Qu'est-ce qu'un bon temps dans la cible ?", a: "Plus de 70 % entre 70 et 180 mg/dL pour la plupart des adultes avec un diabète de type 1 ou de type 2, selon le consensus international de 2019, avec moins de 4 % sous 70 et moins de 1 % sous 54. Ton équipe soignante peut fixer d'autres objectifs." },
        { q: "À quelle HbA1c correspondent 70 % de temps dans la cible ?", a: "À une HbA1c d'environ 7 %, selon le même consensus. C'est une approximation : l'HbA1c est une analyse de sang et peut ne pas correspondre." },
        { q: "De combien de jours de données ai-je besoin ?", a: "Au moins 14 jours, avec le capteur porté 70 % du temps, selon le consensus. Une seule journée dit très peu.", link: "trends" },
      ],
      it: [
        { q: "Qual è un buon tempo nel range?", a: "Oltre il 70% tra 70 e 180 mg/dL per la maggior parte degli adulti con diabete di tipo 1 o di tipo 2, secondo il consenso internazionale del 2019, con meno del 4% sotto 70 e meno dell'1% sotto 54. Il tuo team diabetologico può fissare obiettivi diversi." },
        { q: "A quale HbA1c corrisponde il 70% di tempo nel range?", a: "A una HbA1c di circa il 7%, secondo lo stesso consenso. È un'approssimazione: la HbA1c è un esame del sangue e può non coincidere." },
        { q: "Di quanti giorni di dati ho bisogno?", a: "Almeno 14 giorni, con il sensore indossato per il 70% del tempo, secondo il consenso. Un solo giorno dice molto poco.", link: "trends" },
      ],
    },
  },
  {
    id: "family-sharing",
    category: "guide",
    author: "levan",
    datePublished: "2026-07-16",
    dateModified: "2026-12-25",
    slug: {
      es: "compartir-glucosa-cgm-con-familia",
      en: "sharing-cgm-glucose-with-family",
      de: "blutzucker-mit-der-familie-teilen",
      fr: "partager-glycemie-libre-avec-sa-famille",
      it: "condividere-glicemia-libre-con-la-famiglia",
      fi: "libre-verensokerin-jakaminen-perheelle",
      nb: "dele-libre-med-familien",
      nl: "libre-glucose-delen-met-familie",
      ru: "kak-delitsya-glyukozoy-libre-s-semey",
      sv: "dela-blodsocker-med-familjen",
    },
    title: {
      es: "Cómo compartir tu glucosa del Libre con tu familia",
      en: "How to share Libre 3 or Libre 2 data with family",
      de: "So teilst du deinen Libre Blutzucker mit deiner Familie",
      fr: "Comment partager ta glycémie Libre avec ta famille",
      it: "Come condividere la glicemia del Libre con la famiglia",
      fi: "Libre-verensokerin jakaminen perheelle: näin se toimii",
      nb: "Dele Libre med familien: slik ser de glukosen din",
      nl: "Libre delen met familie: laat ze je glucose live zien",
      ru: "Как делиться глюкозой с FreeStyle Libre с семьёй",
      sv: "Dela blodsocker med familjen från din FreeStyle Libre",
    },
    description: {
      es: "Comparte tus lecturas del FreeStyle Libre en tiempo real con toda tu familia en Dulce: invitación por enlace, avisos para ellos y el botón «Estoy bien».",
      en: "Share Libre 3 or Libre 2 glucose data with your family in real time with Dulce: invite them by link, give them alerts and reply “I'm OK” in one tap.",
      de: "Teile deine FreeStyle Libre Werte live mit deiner ganzen Familie in Dulce: Einladung per Link, eigene Warnungen und die Antwort „Mir geht es gut“.",
      fr: "Partage tes mesures FreeStyle Libre en temps réel avec toute ta famille dans Dulce : invitation par lien, alertes pour eux et réponse « Ça va » en un geste.",
      it: "Condividi le letture del FreeStyle Libre in tempo reale con tutta la famiglia in Dulce: invito con link, avvisi per loro e risposta «Sto bene» con un tocco.",
      fi: "Jaa FreeStyle Libre -lukemasi reaaliajassa koko perheelle Dulcessa: kutsu linkillä, omat hälytykset seuraajille ja nopea vastaus ”Olen kunnossa”.",
      nb: "Del FreeStyle Libre-målingene dine med hele familien i sanntid med Dulce: inviter med lenke, egne alarmer til dem og svaret «Jeg har det bra» med ett trykk.",
      nl: "Deel de glucose van je Libre 2 of Libre 3 live met je hele familie in Dulce: nodig ze uit met een link, geef ze eigen alarmen en antwoord met één tik.",
      ru: "Делитесь показаниями FreeStyle Libre со всей семьёй в реальном времени в Dulce: приглашение по ссылке, оповещения для близких и ответ «Я в порядке».",
      sv: "Dela dina FreeStyle Libre-värden i realtid med hela familjen i Dulce: bjud in med en länk, egna larm för dem och svaret ”Jag mår bra” med ett tryck.",
    },
    summary: {
      es: "En Dulce, ve a Ajustes, Compartir en familia, Invitar a alguien y manda el enlace o el código: tus familiares, sin límite, instalan Dulce gratis y ven tu glucosa en tiempo real, con sus propios avisos, sin sensor ni cuenta de Abbott. Compartir es una función de Dulce Pro para quien lleva el sensor, con 14 días de prueba gratis, y los seguidores no pagan nada. Puedes quitar a un seguidor cuando quieras y deja de ver tu glucosa al momento.",
      en: "In Dulce, go to Settings, Family sharing, Invite someone and send the link or code: any number of family members install Dulce for free and see your glucose in real time, with their own alerts, without a sensor or an Abbott account. Sharing is a Dulce Pro feature for the person wearing the sensor, with a 14-day free trial, and followers pay nothing. You can remove a follower at any time and they stop seeing your glucose immediately.",
      de: "Geh in Dulce zu Einstellungen, Familienfreigabe, Jemanden einladen und schick den Link oder den Code: Beliebig viele Familienmitglieder installieren Dulce kostenlos und sehen deinen Zucker in Echtzeit, mit eigenen Warnungen, ohne Sensor und ohne Abbott-Konto. Teilen ist eine Dulce Pro Funktion für die Person mit dem Sensor, mit 14 Tagen Gratis-Test, Follower zahlen nichts. Du kannst Follower jederzeit entfernen, dann sehen sie deinen Wert sofort nicht mehr.",
      fr: "Dans Dulce, va dans Réglages, Partage familial, Inviter quelqu'un et envoie le lien ou le code : tes proches, sans limite, installent Dulce gratuitement et voient ta glycémie en temps réel, avec leurs propres alertes, sans capteur ni compte Abbott. Le partage est une fonction Dulce Pro pour la personne qui porte le capteur, avec 14 jours d'essai gratuit, et les abonnés ne paient rien. Tu peux retirer un abonné quand tu veux, il cesse aussitôt de voir ta glycémie.",
      it: "In Dulce vai su Impostazioni, Condivisione in famiglia, Invita qualcuno e manda il link o il codice: i tuoi familiari, senza limiti, installano Dulce gratis e vedono la tua glicemia in tempo reale, con i propri avvisi, senza sensore né account Abbott. La condivisione è una funzione Dulce Pro per chi porta il sensore, con 14 giorni di prova gratuita, e i follower non pagano nulla. Puoi rimuovere un follower quando vuoi e smette subito di vedere la tua glicemia.",
      fi: "Siirry Dulcessa kohtaan Asetukset, Perhejako, Kutsu joku ja lähetä linkki tai koodi. Kuinka moni perheenjäsen tahansa voi asentaa Dulcen ilmaiseksi ja nähdä glukoosisi reaaliajassa omine hälytyksineen, ilman sensoria tai Abbott-tiliä. Jakaminen on Dulce Pro -ominaisuus sille, jolla sensori on (14 päivän ilmainen kokeilu), ja seuraajat eivät maksa mitään. Voit poistaa seuraajan milloin tahansa, ja hän lakkaa heti näkemästä glukoosiasi.",
      nb: "I Dulce går du til Innstillinger, Familiedeling, Inviter noen og sender lenken eller koden. Så mange du vil i familien kan installere Dulce gratis og se glukosen din i sanntid, med egne alarmer, uten sensor og uten Abbott-konto. Deling er en Dulce Pro-funksjon for den som har sensoren, med 14 dagers gratis prøveperiode, og følgerne betaler ingenting. Du kan fjerne en følger når du vil, og da slutter de å se glukosen din med en gang.",
      nl: "Ga in Dulce naar Instellingen, Delen met familie, Nodig iemand uit en stuur de link of code. Zoveel familieleden als je wilt installeren Dulce gratis en zien je glucose live, met hun eigen alarmen, zonder sensor of account bij Abbott. Delen is een functie van Dulce Pro voor wie de sensor draagt, 14 dagen gratis te proberen, en volgers betalen niets. Je kunt een volger op elk moment verwijderen, en die ziet je glucose dan meteen niet meer.",
      ru: "В Dulce откройте Настройки, затем Семейный доступ, нажмите «Пригласить» и отправьте ссылку или код: сколько угодно близких бесплатно установят Dulce и увидят вашу глюкозу в реальном времени, со своими оповещениями, без сенсора и аккаунта Abbott. Для человека с сенсором семейный доступ входит в Dulce Pro с бесплатным пробным периодом 14 дней, а наблюдатели ничего не платят. Наблюдателя можно удалить в любой момент, и он сразу перестанет видеть вашу глюкозу.",
      sv: "Gå till Inställningar, Familjedelning, Bjud in någon i Dulce och skicka länken eller koden: så många i familjen du vill installerar Dulce gratis och ser din glukos i realtid, med egna larm, utan sensor eller Abbott-konto. Delning är en Dulce Pro-funktion för den som bär sensorn, med 14 dagars gratis provperiod, och följare betalar ingenting. Du kan ta bort en följare när du vill, och då slutar personen se din glukos direkt.",
    },
    keywords: {
      es: ["compartir glucosa familia", "compartir libre con familia", "librelinkup familia", "compartir glucosa libre"],
      en: ["share libre with family", "share glucose with family", "follow libre", "librelinkup follower"],
      de: ["libre teilen", "blutzucker familie teilen", "libre familie", "librelinkup follower"],
      fr: ["partager libre famille", "partager glycémie famille", "suivre glycémie proche", "abonné librelinkup"],
      it: ["condividere libre famiglia", "condividere glicemia famiglia", "seguire glicemia familiare", "follower librelinkup"],
      fi: ["libre jakaminen perheelle", "verensokerin jakaminen", "glukoosin jakaminen perheelle", "libre seuraaja", "librelinkup seuraaja"],
      nb: ["dele libre med familien", "dele blodsukker med familien", "følge libre", "librelinkup følger", "følge blodsukker på mobil"],
      nl: ["libre delen met familie", "glucose delen met familie", "freestyle libre volgen", "librelinkup volger", "bloedsuiker delen", "libre 3 meekijken"],
      ru: ["делиться глюкозой с семьёй", "libre для родителей", "следить за сахаром ребёнка", "librelinkup наблюдатель", "следить за глюкозой близкого", "удалённый мониторинг глюкозы"],
      sv: ["dela libre med familjen", "dela blodsocker med familjen", "följa libre", "librelinkup följare", "dela glukosvärden"],
    },
    image: "/guides/covers/family-sharing.webp",
    imageAlt: {
      es: "Mano sosteniendo un iPhone con la pantalla de seguidores de Dulce",
      en: "Hand holding an iPhone with Dulce's followers screen",
      de: "Hand hält ein iPhone mit dem Follower-Bildschirm von Dulce",
      fr: "Main tenant un iPhone avec l'écran des abonnés de Dulce",
      it: "Mano che tiene un iPhone con la schermata dei follower di Dulce",
      fi: "Käsi pitää iPhonea, jossa on Dulcen seuraajien näyttö",
      nb: "Hånd som holder en iPhone med skjermen for følgere i Dulce",
      nl: "Hand met een iPhone waarop het scherm met volgers van Dulce staat",
      ru: "iPhone в руке с экраном наблюдателей в Dulce",
      sv: "Hand som håller en iPhone med Dulces skärm för följare",
    },
    related: ["alerts", "lock-screen", "librelinkup-not-working", "pet-glucose"],
    faq: {
      es: [
        { q: "¿Cómo puede mi familia ver la glucosa de mi FreeStyle Libre?", a: "Invitándoles desde Dulce. Ve a Ajustes, Compartir en familia, Invitar a alguien, y mándales el enlace o el código. Instalan Dulce gratis y ven tu glucosa en tiempo real, sin sensor ni cuenta de Abbott." },
        { q: "¿Cuántas personas pueden seguirme y cuánto cuesta?", a: "Todas las que quieras, sin límite. Compartir es una función de Dulce Pro para quien lleva el sensor, con 14 días de prueba gratis; los seguidores no pagan nada." },
        { q: "¿Mis seguidores reciben avisos de hipo e hiper?", a: "Sí. Cada seguidor tiene sus propios avisos de glucosa baja y alta, con sus propias horas tranquilas, y las bajadas muy fuertes siempre le llegan. También puede tenerte en su pantalla de bloqueo con una Live Activity.", link: "alerts" },
        { q: "¿Mis seguidores pueden mandarme mensajes?", a: "Sí, mensajes cortos. Un seguidor puede mandarte “¿Estás bien?”, “Revisa tu glucosa” o un texto suyo; te llega como notificación y respondes “Estoy bien” con un toque. Puedes desactivar los mensajes de la familia en Ajustes.", link: "child-glucose" },
      ],
      en: [
        { q: "How can my family see my FreeStyle Libre glucose?", a: "Invite them from Dulce. Go to Settings, Family sharing, Invite someone, and send them the link or the code. They install Dulce for free and see your glucose in real time, with no sensor and no Abbott account." },
        { q: "How many people can follow me, and what does it cost?", a: "As many as you like, there's no limit. Sharing is a Dulce Pro feature for the person wearing the sensor, with a 14-day free trial; followers pay nothing." },
        { q: "Do my followers get low and high alerts?", a: "Yes. Each follower has their own low and high alerts, with their own quiet hours, and very low readings always reach them. They can also have you on their Lock Screen with a Live Activity.", link: "alerts" },
        { q: "Can my followers send me messages?", a: "Yes, short ones. A follower can send “Are you OK?”, “Check your glucose” or their own text; it arrives as a notification and you reply “I'm OK” with one tap. You can turn off messages from family in Settings.", link: "child-glucose" },
      ],
      de: [
        { q: "Wie kann meine Familie meinen FreeStyle Libre Wert sehen?", a: "Lade sie in Dulce ein. Geh zu Einstellungen, Familienfreigabe, Jemanden einladen, und schick ihnen den Link oder den Code. Sie installieren Dulce kostenlos und sehen deinen Zucker in Echtzeit, ohne Sensor und ohne Abbott-Konto." },
        { q: "Wie viele Personen können mir folgen, und was kostet das?", a: "So viele du willst, ohne Limit. Teilen ist eine Dulce Pro Funktion für die Person mit dem Sensor, mit 14 Tagen Gratis-Test; Follower zahlen nichts." },
        { q: "Bekommen meine Follower Warnungen bei Unter- und Überzucker?", a: "Ja. Jeder Follower hat eigene Warnungen für niedrige und hohe Werte, mit eigenen Ruhezeiten, und sehr niedrige Werte kommen immer an. Sie können dich auch mit einer Live-Aktivität auf ihrem Sperrbildschirm haben.", link: "alerts" },
        { q: "Können mir meine Follower Nachrichten schicken?", a: "Ja, kurze. Ein Follower kann dir „Geht es dir gut?“, „Überprüfe deinen Glukosewert“ oder einen eigenen Text schicken; er kommt als Mitteilung an, und du antwortest mit einem Tipp „Mir geht es gut“. Familien-Nachrichten kannst du in den Einstellungen ausschalten.", link: "child-glucose" },
      ],
      fr: [
        { q: "Comment ma famille peut-elle voir ma glycémie FreeStyle Libre ?", a: "En les invitant depuis Dulce. Va dans Réglages, Partage familial, Inviter quelqu'un, et envoie-leur le lien ou le code. Ils installent Dulce gratuitement et voient ta glycémie en temps réel, sans capteur ni compte Abbott." },
        { q: "Combien de personnes peuvent me suivre, et combien ça coûte ?", a: "Autant que tu veux, sans limite. Le partage est une fonction de Dulce Pro pour la personne qui porte le capteur, avec 14 jours d'essai gratuit ; les abonnés ne paient rien." },
        { q: "Mes abonnés reçoivent-ils des alertes d'hypo et d'hyper ?", a: "Oui. Chaque abonné a ses propres alertes de glycémie basse et haute, avec ses propres heures calmes, et les valeurs très basses lui arrivent toujours. Il peut aussi t'avoir sur son écran verrouillé avec une Activité en direct.", link: "alerts" },
        { q: "Mes abonnés peuvent-ils m'envoyer des messages ?", a: "Oui, des messages courts. Un abonné peut t'envoyer « Ça va ? », « Vérifie ta glycémie » ou son propre texte ; il arrive en notification et tu réponds « Ça va » d'un geste. Tu peux désactiver les messages de la famille dans les Réglages.", link: "child-glucose" },
      ],
      it: [
        { q: "Come può la mia famiglia vedere la glicemia del mio FreeStyle Libre?", a: "Invitandola da Dulce. Vai su Impostazioni, Condivisione in famiglia, Invita qualcuno, e manda il link o il codice. Installano Dulce gratis e vedono la tua glicemia in tempo reale, senza sensore né account Abbott." },
        { q: "Quante persone possono seguirmi e quanto costa?", a: "Quante ne vuoi, senza limiti. La condivisione è una funzione di Dulce Pro per chi porta il sensore, con 14 giorni di prova gratuita; i follower non pagano nulla." },
        { q: "I miei follower ricevono avvisi di ipo e iper?", a: "Sì. Ogni follower ha i propri avvisi di glicemia bassa e alta, con le proprie ore di silenzio, e i valori molto bassi gli arrivano sempre. Può anche averti sulla sua schermata di blocco con un'Attività in tempo reale.", link: "alerts" },
        { q: "I miei follower possono mandarmi messaggi?", a: "Sì, brevi. Un follower può mandarti «Tutto bene?», «Controlla la glicemia» o un testo suo; arriva come notifica e rispondi «Sto bene» con un tocco. Puoi disattivare i messaggi dalla famiglia in Impostazioni.", link: "child-glucose" },
      ],
      fi: [
        { q: "Miten perheeni näkee FreeStyle Libre -glukoosini?", a: "Kutsu heidät Dulcesta. Siirry kohtaan Asetukset, Perhejako, Kutsu joku ja lähetä heille linkki tai koodi. He asentavat Dulcen ilmaiseksi ja näkevät glukoosisi reaaliajassa ilman sensoria ja Abbott-tiliä." },
        { q: "Kuinka moni voi seurata minua, ja maksaako se?", a: "Niin moni kuin haluat, rajaa ei ole. Jakaminen on Dulce Pro -ominaisuus sille, jolla sensori on, ja siihen kuuluu 14 päivän ilmainen kokeilu. Seuraajat eivät maksa mitään." },
        { q: "Saavatko seuraajani matalan ja korkean glukoosin hälytykset?", a: "Kyllä. Jokaisella seuraajalla on omat matalan ja korkean hälytyksensä ja omat hiljaiset tuntinsa, ja hyvin matalat lukemat tavoittavat heidät aina. He voivat myös pitää sinut lukitusnäytöllään Live Activityn avulla.", link: "alerts" },
        { q: "Voivatko seuraajat lähettää minulle viestejä?", a: "Kyllä, lyhyitä. Seuraaja voi lähettää viestin ”Oletko kunnossa?”, ”Tarkista glukoosisi” tai oman tekstinsä. Se tulee ilmoituksena, ja vastaat ”Olen kunnossa” yhdellä napautuksella. Voit poistaa perheen viestit käytöstä asetuksista.", link: "child-glucose" },
      ],
      nb: [
        { q: "Hvordan kan familien se glukosen min fra FreeStyle Libre?", a: "Inviter dem fra Dulce. Gå til Innstillinger, Familiedeling, Inviter noen, og send dem lenken eller koden. De installerer Dulce gratis og ser glukosen din i sanntid, uten sensor og uten Abbott-konto." },
        { q: "Hvor mange kan følge meg, og hva koster det?", a: "Så mange du vil, det er ingen grense. Deling er en Dulce Pro-funksjon for den som har sensoren, med 14 dagers gratis prøveperiode. Følgerne betaler ingenting." },
        { q: "Får følgerne mine alarmer når jeg er lav eller høy?", a: "Ja. Hver følger har egne alarmer for lav og høy glukose, med egne stilletimer, og svært lave målinger når alltid frem til dem. De kan også ha deg på låseskjermen med en Live-aktivitet.", link: "alerts" },
        { q: "Kan følgerne mine sende meg meldinger?", a: "Ja, korte meldinger. En følger kan sende «Går det bra?», «Sjekk glukosen din» eller sin egen tekst. Den kommer som et varsel, og du svarer «Jeg har det bra» med ett trykk. Du kan slå av meldinger fra familien i Innstillinger.", link: "child-glucose" },
      ],
      nl: [
        { q: "Hoe kan mijn familie de glucose van mijn FreeStyle Libre zien?", a: "Nodig ze uit vanuit Dulce. Ga naar Instellingen, Delen met familie, Nodig iemand uit en stuur ze de link of de code. Ze installeren Dulce gratis en zien je glucose live, zonder sensor en zonder account bij Abbott." },
        { q: "Hoeveel mensen kunnen me volgen, en wat kost het?", a: "Zoveel als je wilt, er is geen limiet. Delen is een functie van Dulce Pro voor wie de sensor draagt, 14 dagen gratis te proberen. Volgers betalen niets." },
        { q: "Krijgen mijn volgers alarmen bij een lage of hoge waarde?", a: "Ja. Elke volger heeft eigen alarmen voor laag en hoog, met eigen stille uren, en zeer lage waarden bereiken hen altijd. Ze kunnen je ook met een Live Activity op het toegangsscherm van hun iPhone zetten.", link: "alerts" },
        { q: "Kunnen mijn volgers me berichten sturen?", a: "Ja, korte. Een volger kan “Gaat het goed?”, “Controleer je glucose” of een eigen tekst sturen. Het komt binnen als melding en je antwoordt met één tik “Het gaat goed”. Berichten van familie kun je uitzetten in Instellingen.", link: "child-glucose" },
      ],
      ru: [
        { q: "Как семья может видеть мою глюкозу с FreeStyle Libre?", a: "Пригласите близких из Dulce. Откройте Настройки, затем Семейный доступ, нажмите «Пригласить» и отправьте им ссылку или код. Они бесплатно установят Dulce и увидят вашу глюкозу в реальном времени, без сенсора и аккаунта Abbott." },
        { q: "Сколько людей может за мной следить и сколько это стоит?", a: "Сколько угодно, ограничений нет. Для человека с сенсором семейный доступ входит в Dulce Pro с бесплатным пробным периодом 14 дней, а наблюдатели ничего не платят." },
        { q: "Получают ли наблюдатели оповещения о низком и высоком уровне?", a: "Да. У каждого наблюдателя свои оповещения о низком и высоком уровне и свои тихие часы, а очень низкие показания доходят до него всегда. Ещё вашу глюкозу можно вывести на его экран блокировки с помощью Live Activity.", link: "alerts" },
        { q: "Могут ли наблюдатели писать мне сообщения?", a: "Да, короткие. Наблюдатель может отправить «Ты в порядке?», «Проверь глюкозу» или свой текст. Сообщение приходит как уведомление, и вы отвечаете «Я в порядке» одним нажатием. Сообщения от семьи можно выключить в настройках.", link: "child-glucose" },
      ],
      sv: [
        { q: "Hur kan familjen se glukosen från min FreeStyle Libre?", a: "Bjud in dem från Dulce. Gå till Inställningar, Familjedelning, Bjud in någon och skicka länken eller koden. De installerar Dulce gratis och ser din glukos i realtid, utan sensor och utan Abbott-konto." },
        { q: "Hur många kan följa mig, och vad kostar det?", a: "Så många du vill, det finns ingen gräns. Delning är en Dulce Pro-funktion för den som bär sensorn, med 14 dagars gratis provperiod. Följare betalar ingenting." },
        { q: "Får mina följare larm vid låga och höga värden?", a: "Ja. Varje följare har egna larm för lågt och högt, med egna tysta timmar, och mycket låga värden når dem alltid. De kan också ha dig på sin låsskärm med en Live-aktivitet.", link: "alerts" },
        { q: "Kan mina följare skicka meddelanden till mig?", a: "Ja, korta. En följare kan skicka ”Mår du bra?”, ”Kolla din glukos” eller en egen text. Det kommer som en notis och du svarar ”Jag mår bra” med ett tryck. Du kan stänga av meddelanden från familjen i Inställningar.", link: "child-glucose" },
      ],
    },
  },
  {
    id: "lock-screen",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-19",
    dateModified: "2026-12-23",
    slug: {
      es: "glucosa-libre-en-pantalla-de-bloqueo-iphone",
      en: "libre-glucose-on-iphone-lock-screen",
      de: "libre-blutzucker-auf-dem-iphone-sperrbildschirm",
      fr: "glycemie-libre-ecran-verrouille-iphone",
      it: "glicemia-libre-schermata-di-blocco-iphone",
      nl: "libre-glucose-op-iphone-toegangsscherm",
      sv: "libre-glukos-pa-iphone-lasskarmen",
      nb: "libre-blodsukker-pa-laseskjermen-iphone",
      fi: "libre-glukoosi-iphonen-lukitusnaytolla",
      ru: "glyukoza-na-ekrane-blokirovki-iphone",
    },
    title: {
      es: "Glucosa del Libre en la pantalla de bloqueo y Dynamic Island",
      en: "Your Libre glucose on the iPhone Lock Screen and Dynamic Island",
      de: "Libre-Blutzucker auf dem Sperrbildschirm und Dynamic Island",
      fr: "Ta glycémie Libre sur l'écran verrouillé de l'iPhone",
      it: "La glicemia del Libre sulla schermata di blocco dell'iPhone",
      nl: "Libre-glucose op je iPhone-toegangsscherm en Dynamic Island",
      sv: "Libre-glukos på iPhonens låsskärm och i Dynamic Island",
      nb: "Libre-blodsukker på låseskjermen og i Dynamic Island på iPhone",
      fi: "Libre-glukoosi iPhonen lukitusnäytöllä ja Dynamic Islandissa",
      ru: "Глюкоза Libre на экране блокировки iPhone и Dynamic Island",
    },
    description: {
      es: "Cómo ver tu glucosa del FreeStyle Libre en la pantalla de bloqueo del iPhone sin desbloquearlo: Actividad en vivo, Dynamic Island, estilos y límites de iOS.",
      en: "How to see your FreeStyle Libre glucose on the iPhone Lock Screen without unlocking: Live Activity, Dynamic Island, the styles and the iOS limits to know.",
      de: "So siehst du deinen FreeStyle Libre Wert auf dem iPhone-Sperrbildschirm ohne Entsperren: Live-Aktivität, Dynamic Island, Stile und die Grenzen von iOS.",
      fr: "Comment voir ta glycémie FreeStyle Libre sur l'écran verrouillé sans déverrouiller : Activité en direct, Dynamic Island, styles et limites d'iOS à connaître.",
      it: "Come vedere la glicemia del FreeStyle Libre sulla schermata di blocco senza sbloccare: Attività in tempo reale, Dynamic Island, stili e limiti di iOS.",
      nl: "Zo zie je je FreeStyle Libre-glucose op het toegangsscherm van je iPhone zonder ontgrendelen: Live Activity, Dynamic Island, stijlen en grenzen van iOS.",
      sv: "Så ser du din FreeStyle Libre-glukos på iPhonens låsskärm utan att låsa upp: Live-aktivitet, Dynamic Island, stilarna och begränsningarna i iOS.",
      nb: "Slik ser du FreeStyle Libre-glukosen på låseskjermen på iPhone uten å låse opp: Live-aktivitet, Dynamic Island, stilene og begrensningene i iOS.",
      fi: "Näin näet FreeStyle Libre -glukoosisi iPhonen lukitusnäytöllä avaamatta puhelinta: Live Activity, Dynamic Island, tyylit ja iOS:n rajoitukset.",
      ru: "Как видеть глюкозу с FreeStyle Libre на экране блокировки iPhone, не разблокируя его: Live Activity, Dynamic Island, дизайны и ограничения iOS.",
    },
    summary: {
      es: "La app de Libre no muestra tu glucosa en la pantalla de bloqueo del iPhone, pero una Live Activity sí: tu valor, la flecha de tendencia y la hora de la lectura se quedan en la pantalla de bloqueo y en la Dynamic Island. En Dulce, conecta LibreLinkUp, activa Live Activity e isla dinámica en Ajustes y permite las Live Activities de Dulce en los Ajustes del iPhone. Con Dulce Pro se actualiza cada minuto, aunque el móvil esté bloqueado y la app cerrada.",
      en: "The Libre app doesn't show your glucose on the iPhone Lock Screen, but a Live Activity can: your number, trend arrow and reading time stay on the Lock Screen and in the Dynamic Island. In Dulce, connect LibreLinkUp, turn on Live Activity & Dynamic Island in Settings and allow Live Activities for Dulce in the iPhone Settings app. With Dulce Pro it updates every minute, even with the phone locked and the app closed.",
      de: "Die Libre-App zeigt deinen Zucker nicht auf dem Sperrbildschirm des iPhone, eine Live-Aktivität schon: Wert, Trendpfeil und Uhrzeit der Messung bleiben auf dem Sperrbildschirm und in der Dynamic Island. Verbinde in Dulce LibreLinkUp, schalte in den Einstellungen die Live-Aktivität ein und erlaube Live-Aktivitäten für Dulce in den iPhone-Einstellungen. Mit Dulce Pro aktualisiert sie sich jede Minute, auch bei gesperrtem iPhone und geschlossener App.",
      fr: "L'app Libre n'affiche pas ta glycémie sur l'écran verrouillé de l'iPhone, mais une Activité en direct, si : ta valeur, la flèche de tendance et l'heure de la mesure restent sur l'écran verrouillé et dans la Dynamic Island. Dans Dulce, connecte LibreLinkUp, active Activité en direct et Dynamic Island dans les Réglages et autorise les Activités en direct de Dulce dans les Réglages de l'iPhone. Avec Dulce Pro, elle se met à jour chaque minute, même téléphone verrouillé et app fermée.",
      it: "L'app Libre non mostra la glicemia sulla schermata di blocco dell'iPhone, un'Attività in tempo reale sì: valore, freccia di tendenza e ora della lettura restano sulla schermata di blocco e nella Dynamic Island. In Dulce collega LibreLinkUp, attiva Attività in tempo reale e Dynamic Island in Impostazioni e consenti le Attività in tempo reale di Dulce nelle Impostazioni dell'iPhone. Con Dulce Pro si aggiorna ogni minuto, anche con il telefono bloccato e l'app chiusa.",
      nl: "De Libre-app toont je glucose niet op het toegangsscherm van de iPhone, maar een Live Activity wel: je waarde, trendpijl en de tijd van de meting blijven op het toegangsscherm en in het Dynamic Island staan. Verbind in Dulce LibreLinkUp, zet Live Activity en Dynamic Island aan in Instellingen en sta Live Activity's voor Dulce toe in de app Instellingen van je iPhone. Met Dulce Pro werkt hij elke minuut bij, ook met de telefoon vergrendeld en de app gesloten.",
      sv: "Libre-appen visar inte din glukos på iPhonens låsskärm, men en Live-aktivitet gör det: värdet, trendpilen och tiden för mätvärdet ligger kvar på låsskärmen och i Dynamic Island. I Dulce ansluter du LibreLinkUp, slår på Live-aktivitet och Dynamic Island i Inställningar och tillåter Live-aktiviteter för Dulce i iPhonens Inställningar. Med Dulce Pro uppdateras den varje minut, även när telefonen är låst och appen stängd.",
      nb: "Libre-appen viser ikke glukosen på låseskjermen på iPhone, men en Live-aktivitet gjør det: tallet, trendpilen og tidspunktet for målingen blir liggende på låseskjermen og i Dynamic Island. I Dulce kobler du til LibreLinkUp, slår på Live-aktivitet og Dynamic Island under Innstillinger og tillater Live-aktiviteter for Dulce i Innstillinger-appen på iPhonen. Med Dulce Pro oppdateres den hvert minutt, også når telefonen er låst og appen er lukket.",
      fi: "Libre-sovellus ei näytä glukoosia iPhonen lukitusnäytöllä, mutta Live Activity näyttää: lukemasi, trendinuoli ja lukeman aika pysyvät lukitusnäytöllä ja Dynamic Islandissa. Yhdistä Dulce LibreLinkUpiin, ota käyttöön Live Activity ja Dynamic Island Dulcen Asetuksissa ja salli Dulcelle Live Activityt iPhonen Asetukset-apissa. Dulce Prolla se päivittyy joka minuutti, myös puhelimen ollessa lukittuna ja sovelluksen suljettuna.",
      ru: "Приложение Libre не показывает глюкозу на экране блокировки iPhone, но это умеет Live Activity: число, стрелка тренда и время показания остаются на экране блокировки и в Dynamic Island. Подключите LibreLinkUp в Dulce, включите в настройках «Live Activity и Dynamic Island» и разрешите Live Activity (в iOS «Эфир активности») для Dulce в настройках iPhone. С Dulce Pro она обновляется каждую минуту, даже когда телефон заблокирован, а приложение закрыто.",
    },
    keywords: {
      es: ["libre pantalla de bloqueo", "glucosa pantalla de bloqueo", "libre 3 isla dinamica", "dynamic island glucosa", "freestyle libre iphone", "libre 3 plus app iphone", "libre 3 plus moviles compatibles"],
      en: ["libre lock screen", "libre 3 lock screen", "libre live activity", "libre dynamic island", "glucose lock screen iphone", "libre 3 plus app for iphone", "libre 3 plus compatible phones"],
      de: ["libre sperrbildschirm", "blutzucker sperrbildschirm", "libre live aktivität", "dynamic island blutzucker", "libre 3 iphone", "libre 3 plus app iphone", "libre 3 plus kompatible handys"],
      fr: ["libre écran verrouillé", "glycémie écran verrouillé iphone", "libre activité en direct", "libre dynamic island", "libre 3 écran verrouillé", "libre 3 plus app iphone", "libre 3 plus téléphones compatibles"],
      it: ["libre schermata di blocco", "glicemia schermata di blocco iphone", "libre attività in tempo reale", "libre dynamic island", "libre 3 schermata di blocco", "libre 3 plus app iphone", "libre 3 plus telefoni compatibili"],
      nl: ["libre toegangsscherm","glucose toegangsscherm iphone","libre live activity","libre dynamic island","libre 3 plus app iphone","libre 3 plus geschikte telefoons"],
      sv: ["libre låsskärm","libre 3 låsskärm","glukos låsskärm iphone","blodsocker låsskärm iphone","libre dynamic island","libre live-aktivitet","libre 3 plus kompatibla telefoner"],
      nb: ["libre låseskjerm","libre 3 låseskjerm","blodsukker låseskjerm iphone","libre dynamic island","libre live aktivitet","libre 3 plus iphone","libre 3 plus kompatible telefoner"],
      fi: ["libre lukitusnäyttö","verensokeri lukitusnäytöllä","glukoosi lukitusnäyttö iphone","libre live activity","libre dynamic island","libre 3 plus iphone","libre 3 plus yhteensopivat puhelimet"],
      ru: ["глюкоза на экране блокировки", "libre экран блокировки", "libre 3 iphone", "глюкоза dynamic island", "live activity глюкоза", "эфир активности глюкоза", "libre 3 plus приложение iphone", "libre 3 plus совместимые телефоны"],
    },
    image: "/guides/covers/lock-screen.webp",
    imageAlt: {
      es: "Pantalla de bloqueo del iPhone con la Actividad en vivo de Dulce: glucosa 87 y tiempo en rango",
      en: "iPhone Lock Screen with the Dulce Live Activity showing glucose 87 and time in range",
      de: "iPhone-Sperrbildschirm mit der Dulce Live-Aktivität: Glukose 87 und Zeit im Zielbereich",
      fr: "Écran verrouillé de l'iPhone avec l'Activité en direct de Dulce : glycémie 87 et temps dans la cible",
      it: "Schermata di blocco dell'iPhone con l'Attività in tempo reale di Dulce: glicemia 87 e tempo nell'intervallo",
      nl: "Toegangsscherm van een iPhone met de Live Activity van Dulce die glucose 87 en tijd binnen bereik toont",
      sv: "iPhonens låsskärm med Dulces Live-aktivitet som visar glukos 87 och tid inom målområdet",
      nb: "Låseskjermen på iPhone med Dulces Live-aktivitet som viser glukose 87 og tid i målområdet",
      fi: "iPhonen lukitusnäyttö, jossa Dulcen Live Activity näyttää glukoosin 87 ja ajan tavoitealueella",
      ru: "Экран блокировки iPhone с Live Activity Dulce: глюкоза 87 и время в диапазоне",
    },
    related: ["widgets", "apple-watch", "alerts", "glucose-apps-compared"],
    faq: {
      es: [
        { q: "¿Cómo pongo la glucosa del Libre en la pantalla de bloqueo del iPhone?", a: "Con una Live Activity, porque la app de Libre no la muestra ahí. En Dulce, conecta tu cuenta de LibreLinkUp, activa Live Activity e isla dinámica en Ajustes y permite las Live Activities de Dulce en los Ajustes del iPhone." },
        { q: "¿Cada cuánto se actualiza la Live Activity?", a: "Cada minuto con Dulce Pro, aunque el iPhone esté bloqueado y la app cerrada. El número solo puede ser tan reciente como la última lectura que subió la app de Libre del móvil del sensor, así que mira siempre la hora de la lectura." },
        { q: "¿Por qué desaparece la glucosa de la pantalla de bloqueo?", a: "Porque iOS cierra las Live Activities tras un número máximo de horas. Abre Dulce y vuelve. Si Dulce no puede actualizar tu pantalla de bloqueo durante un rato, te manda una notificación discreta para que abras la app." },
        { q: "¿Funciona con el FreeStyle Libre 3 Plus?", a: "Sí. Dulce lee tu glucosa de LibreLinkUp, no del sensor, así que el 3 Plus funciona igual que el Libre 2 o el 3. Activa el uso compartido en la app de Abbott que lee el sensor (FreeStyle Libre 3 o, en algunos países, la app Libre). Ese móvil tiene que estar en la lista de compatibilidad de Abbott; Dulce funciona con iOS 17 o posterior, pero la Actividad en directo y los widgets necesitan iOS 18 o posterior." },
        { q: "¿Es gratis?", a: "La Live Activity es una función de Dulce Pro con 14 días de prueba gratis. Los widgets de glucosa para la pantalla de bloqueo y de inicio son gratis.", link: "widgets" },
      ],
      en: [
        { q: "How do I put my Libre glucose on the iPhone Lock Screen?", a: "With a Live Activity, because the Libre app doesn't show it there. In Dulce, connect your LibreLinkUp account, turn on Live Activity & Dynamic Island in Settings and allow Live Activities for Dulce in the iPhone Settings app." },
        { q: "How often does the Live Activity update?", a: "Every minute with Dulce Pro, even with the iPhone locked and the app closed. The number can only be as fresh as the last reading the Libre app on the sensor phone uploaded, so always check the reading time." },
        { q: "Why does my glucose disappear from the Lock Screen?", a: "Because iOS ends Live Activities after a maximum number of hours. Open Dulce and it comes back. If Dulce can't update your Lock Screen for a while, it sends you a quiet notification to open the app." },
        { q: "Does it work with the FreeStyle Libre 3 Plus?", a: "Yes. Dulce reads your glucose from LibreLinkUp, not from the sensor, so the 3 Plus works just like the Libre 2 or 3. Turn on sharing in the Abbott app that reads the sensor (FreeStyle Libre 3, or the Libre app in some countries). That phone must be on Abbott's compatibility list; Dulce runs on iOS 17 or later, but the Live Activity and the widgets need iOS 18 or later." },
        { q: "Is it free?", a: "The Live Activity is a Dulce Pro feature with a 14-day free trial. Glucose widgets for the Lock Screen and Home Screen are free.", link: "widgets" },
      ],
      de: [
        { q: "Wie bekomme ich meinen Libre Wert auf den iPhone-Sperrbildschirm?", a: "Mit einer Live-Aktivität, denn die Libre-App zeigt ihn dort nicht. Verbinde in Dulce dein LibreLinkUp-Konto, schalte in den Einstellungen die Live-Aktivität ein und erlaube Live-Aktivitäten für Dulce in den iPhone-Einstellungen." },
        { q: "Wie oft aktualisiert sich die Live-Aktivität?", a: "Jede Minute mit Dulce Pro, auch bei gesperrtem iPhone und geschlossener App. Der Wert ist nur so aktuell wie der letzte Wert, den die Libre-App auf dem Sensor-Handy hochgeladen hat, also schau immer auf die Uhrzeit." },
        { q: "Warum verschwindet mein Zucker vom Sperrbildschirm?", a: "Weil iOS Live-Aktivitäten nach einer Höchstzahl an Stunden beendet. Öffne Dulce, dann ist sie wieder da. Wenn Dulce deinen Sperrbildschirm eine Weile nicht aktualisieren kann, schickt es dir eine leise Mitteilung, die App zu öffnen." },
        { q: "Funktioniert das mit dem FreeStyle Libre 3 Plus?", a: "Ja. Dulce liest deine Werte aus LibreLinkUp, nicht vom Sensor, deshalb funktioniert der 3 Plus genau wie Libre 2 oder 3. Schalte das Teilen in der Abbott-App ein, die den Sensor ausliest (FreeStyle Libre 3 oder in manchen Ländern die Libre-App). Dieses Handy muss auf Abbotts Kompatibilitätsliste stehen; Dulce läuft mit iOS 17 oder neuer, aber die Live Activity und die Widgets brauchen iOS 18 oder neuer." },
        { q: "Ist das kostenlos?", a: "Die Live-Aktivität ist eine Dulce Pro Funktion mit 14 Tagen Gratis-Test. Die Glukose-Widgets für Sperr- und Home-Bildschirm sind kostenlos.", link: "widgets" },
      ],
      fr: [
        { q: "Comment afficher ma glycémie Libre sur l'écran verrouillé de l'iPhone ?", a: "Avec une Activité en direct, car l'app Libre ne l'affiche pas à cet endroit. Dans Dulce, connecte ton compte LibreLinkUp, active Activité en direct et Dynamic Island dans les Réglages et autorise les Activités en direct de Dulce dans les Réglages de l'iPhone." },
        { q: "À quelle fréquence l'Activité en direct se met-elle à jour ?", a: "Chaque minute avec Dulce Pro, même iPhone verrouillé et app fermée. Le chiffre ne peut pas être plus récent que la dernière mesure envoyée par l'app Libre du téléphone du capteur, alors regarde toujours l'heure de la mesure." },
        { q: "Pourquoi ma glycémie disparaît-elle de l'écran verrouillé ?", a: "Parce qu'iOS met fin aux Activités en direct après un nombre maximal d'heures. Ouvre Dulce et elle revient. Si Dulce ne peut pas mettre à jour ton écran verrouillé pendant un moment, il t'envoie une notification discrète pour ouvrir l'app." },
        { q: "Est-ce que ça marche avec le FreeStyle Libre 3 Plus ?", a: "Oui. Dulce lit ta glycémie depuis LibreLinkUp, pas depuis le capteur, donc le 3 Plus fonctionne comme les Libre 2 ou 3. Active le partage dans l'app Abbott qui lit le capteur (FreeStyle Libre 3 ou, dans certains pays, l'app Libre). Ce téléphone doit figurer sur la liste de compatibilité d'Abbott ; Dulce fonctionne avec iOS 17 ou plus récent, mais l'Activité en direct et les widgets demandent iOS 18 ou plus récent." },
        { q: "Est-ce gratuit ?", a: "L'Activité en direct est une fonction de Dulce Pro avec 14 jours d'essai gratuit. Les widgets de glycémie pour l'écran verrouillé et l'écran d'accueil sont gratuits.", link: "widgets" },
      ],
      it: [
        { q: "Come metto la glicemia del Libre sulla schermata di blocco dell'iPhone?", a: "Con un'Attività in tempo reale, perché l'app Libre non la mostra lì. In Dulce collega il tuo account LibreLinkUp, attiva Attività in tempo reale e Dynamic Island in Impostazioni e consenti le Attività in tempo reale di Dulce nelle Impostazioni dell'iPhone." },
        { q: "Ogni quanto si aggiorna l'Attività in tempo reale?", a: "Ogni minuto con Dulce Pro, anche con l'iPhone bloccato e l'app chiusa. Il valore può essere solo recente quanto l'ultima lettura caricata dall'app Libre sul telefono del sensore, quindi guarda sempre l'ora della lettura." },
        { q: "Perché la glicemia sparisce dalla schermata di blocco?", a: "Perché iOS chiude le Attività in tempo reale dopo un numero massimo di ore. Apri Dulce e torna. Se Dulce non riesce ad aggiornare la schermata di blocco per un po', ti manda una notifica discreta per aprire l'app." },
        { q: "Funziona con il FreeStyle Libre 3 Plus?", a: "Sì. Dulce legge la glicemia da LibreLinkUp, non dal sensore, quindi il 3 Plus funziona come Libre 2 o 3. Attiva la condivisione nell'app Abbott che legge il sensore (FreeStyle Libre 3 oppure, in alcuni paesi, l'app Libre). Quel telefono deve essere nella lista di compatibilità di Abbott; Dulce funziona con iOS 17 o successivo, ma l'Attività in tempo reale e i widget richiedono iOS 18 o successivo." },
        { q: "È gratis?", a: "L'Attività in tempo reale è una funzione di Dulce Pro con 14 giorni di prova gratuita. I widget della glicemia per la schermata di blocco e la Home sono gratis.", link: "widgets" },
      ],
      nl: [
        { q: "Hoe zet ik mijn Libre-glucose op het toegangsscherm van mijn iPhone?", a: "Met een Live Activity, want de Libre-app toont hem daar niet. Verbind in Dulce je LibreLinkUp-account, zet Live Activity en Dynamic Island aan in Instellingen en sta Live Activity's voor Dulce toe in de app Instellingen van je iPhone." },
        { q: "Hoe vaak werkt de Live Activity bij?", a: "Elke minuut met Dulce Pro, ook als je iPhone vergrendeld is en de app gesloten. Het getal is nooit verser dan de laatste meting die de Libre-app op de sensortelefoon heeft geüpload, dus kijk altijd naar de tijd van de meting." },
        { q: "Waarom verdwijnt mijn glucose van het toegangsscherm?", a: "Omdat iOS Live Activity's na een maximum aantal uren beëindigt. Open Dulce en hij komt terug. Kan Dulce je toegangsscherm een tijdje niet bijwerken, dan stuurt het je een stille melding om de app te openen." },
        { q: "Werkt het met de FreeStyle Libre 3 Plus?", a: "Ja. Dulce leest je glucose uit LibreLinkUp, niet uit de sensor, dus de 3 Plus werkt net als de Libre 2 of 3. Zet delen aan in de app van Abbott die de sensor uitleest (FreeStyle Libre 3, of in sommige landen de app Libre). Die telefoon moet op de compatibiliteitslijst van Abbott staan. Dulce draait op iOS 17 of nieuwer, de Live Activity en de widgets hebben iOS 18 of nieuwer nodig." },
        { q: "Is het gratis?", a: "De Live Activity is een functie van Dulce Pro, die je 14 dagen gratis kunt proberen. Glucosewidgets voor het toegangsscherm en het beginscherm zijn gratis.", link: "widgets" },
      ],
      sv: [
        { q: "Hur får jag min Libre-glukos på iPhonens låsskärm?", a: "Med en Live-aktivitet, eftersom Libre-appen inte visar den där. I Dulce ansluter du ditt LibreLinkUp-konto, slår på Live-aktivitet och Dynamic Island i Inställningar och tillåter Live-aktiviteter för Dulce i iPhonens Inställningar." },
        { q: "Hur ofta uppdateras Live-aktiviteten?", a: "Varje minut med Dulce Pro, även när iPhonen är låst och appen stängd. Värdet kan bara vara så färskt som det senaste mätvärdet som Libre-appen på sensortelefonen laddade upp, så titta alltid på tiden för mätvärdet." },
        { q: "Varför försvinner min glukos från låsskärmen?", a: "För att iOS avslutar Live-aktiviteter efter ett största antal timmar. Öppna Dulce så kommer den tillbaka. Kan Dulce inte uppdatera låsskärmen på ett tag skickar appen en tyst notis om att öppna appen." },
        { q: "Fungerar det med FreeStyle Libre 3 Plus?", a: "Ja. Dulce läser din glukos från LibreLinkUp, inte från sensorn, så 3 Plus fungerar precis som Libre 2 eller 3. Slå på delning i Abbott-appen som läser sensorn (FreeStyle Libre 3, eller Libre-appen i vissa länder). Den telefonen måste finnas på Abbotts kompatibilitetslista. Dulce kräver iOS 17 eller senare, och Live-aktiviteten kräver iOS 18 eller senare." },
        { q: "Är det gratis?", a: "Live-aktiviteten är en funktion i Dulce Pro med 14 dagars gratis provperiod. Glukoswidgetar för låsskärmen och hemskärmen är gratis.", link: "widgets" },
      ],
      nb: [
        { q: "Hvordan får jeg Libre-glukosen på låseskjermen på iPhone?", a: "Med en Live-aktivitet, fordi Libre-appen ikke viser den der. I Dulce kobler du til LibreLinkUp-kontoen din, slår på Live-aktivitet og Dynamic Island under Innstillinger og tillater Live-aktiviteter for Dulce i Innstillinger-appen på iPhonen." },
        { q: "Hvor ofte oppdateres Live-aktiviteten?", a: "Hvert minutt med Dulce Pro, også når iPhonen er låst og appen er lukket. Tallet kan bare være så ferskt som den siste målingen Libre-appen på sensortelefonen lastet opp, så sjekk alltid tidspunktet for målingen." },
        { q: "Hvorfor forsvinner glukosen fra låseskjermen?", a: "Fordi iOS avslutter Live-aktiviteter etter et maksimalt antall timer. Åpne Dulce, så kommer den tilbake. Klarer ikke Dulce å oppdatere låseskjermen på en stund, får du et stille varsel om å åpne appen." },
        { q: "Virker det med FreeStyle Libre 3 Plus?", a: "Ja. Dulce leser glukosen fra LibreLinkUp, ikke fra sensoren, så 3 Plus virker akkurat som Libre 2 eller 3. Slå på deling i Abbott-appen som leser sensoren (FreeStyle Libre 3, eller Libre-appen i noen land). Den telefonen må stå på Abbotts kompatibilitetsliste. Dulce virker med iOS 17 eller nyere, og Live-aktiviteten trenger iOS 18 eller nyere." },
        { q: "Er det gratis?", a: "Live-aktiviteten er en Dulce Pro-funksjon med 14 dagers gratis prøveperiode. Glukose-widgeter for låseskjermen og Hjem-skjermen er gratis.", link: "widgets" },
      ],
      fi: [
        { q: "Miten saan Libre-glukoosini iPhonen lukitusnäytölle?", a: "Live Activityllä, koska Libre-sovellus ei näytä sitä siellä. Yhdistä Dulceen LibreLinkUp-tilisi, ota käyttöön Live Activity ja Dynamic Island Dulcen Asetuksissa ja salli Dulcelle Live Activityt iPhonen Asetukset-apissa." },
        { q: "Kuinka usein Live Activity päivittyy?", a: "Joka minuutti Dulce Prolla, myös iPhonen ollessa lukittuna ja sovelluksen suljettuna. Luku voi olla vain niin tuore kuin viimeisin lukema, jonka sensoripuhelimen Libre-sovellus latasi, joten tarkista aina lukeman aika." },
        { q: "Miksi glukoosini katoaa lukitusnäytöltä?", a: "Koska iOS lopettaa Live Activityt tietyn tuntimäärän jälkeen. Avaa Dulce, niin se palaa. Jos Dulce ei pysty päivittämään lukitusnäyttöäsi vähään aikaan, se lähettää hiljaisen ilmoituksen, jossa pyydetään avaamaan sovellus." },
        { q: "Toimiiko se FreeStyle Libre 3 Plussan kanssa?", a: "Kyllä. Dulce lukee glukoosisi LibreLinkUpista eikä sensorista, joten 3 Plus toimii aivan kuten Libre 2 tai 3. Ota jakaminen käyttöön Abbottin sovelluksessa, joka lukee sensoria (FreeStyle Libre 3 tai joissain maissa Libre-sovellus). Sen puhelimen pitää olla Abbottin yhteensopivuuslistalla. Dulce toimii iOS 17:ssä, mutta Live Activity ja widgetit tarvitsevat iOS 18:n tai uudemman." },
        { q: "Onko se ilmainen?", a: "Live Activity on Dulce Pro -ominaisuus, jossa on 14 päivän ilmainen kokeilu. Glukoosiwidgetit lukitusnäytölle ja kotinäytölle ovat ilmaisia.", link: "widgets" },
      ],
      ru: [
        { q: "Как вывести глюкозу Libre на экран блокировки iPhone?", a: "С помощью Live Activity, потому что само приложение Libre её там не показывает. Подключите в Dulce аккаунт LibreLinkUp, включите в настройках «Live Activity и Dynamic Island» и разрешите Live Activity (в iOS «Эфир активности») для Dulce в настройках iPhone." },
        { q: "Как часто обновляется Live Activity?", a: "С Dulce Pro каждую минуту, даже когда iPhone заблокирован, а приложение закрыто. Число не может быть свежее последнего показания, которое отправило приложение Libre на телефоне с сенсором, поэтому всегда смотрите на время показания." },
        { q: "Почему глюкоза пропадает с экрана блокировки?", a: "Потому что iOS завершает Live Activity после максимального числа часов. Откройте Dulce, и она вернётся. Если Dulce какое-то время не может обновить экран блокировки, вы получите тихое уведомление с просьбой открыть приложение." },
        { q: "Работает ли это с FreeStyle Libre 3 Plus?", a: "Да. Dulce читает глюкозу из LibreLinkUp, а не с сенсора, поэтому 3 Plus работает так же, как Libre 2 или 3. Включите общий доступ в приложении Abbott, которое читает сенсор (FreeStyle Libre 3 или, в некоторых странах, Libre). Этот телефон должен быть в списке совместимости Abbott. Dulce работает на iOS 17 и новее, но для Live Activity и виджетов нужна iOS 18 или новее." },
        { q: "Это бесплатно?", a: "Live Activity входит в Dulce Pro с бесплатным пробным периодом 14 дней. Виджеты глюкозы для экрана блокировки и экрана «Домой» бесплатны.", link: "widgets" },
      ],
    },
  },
  {
    id: "widgets",
    category: "guide",
    author: "levan",
    datePublished: "2026-10-19",
    dateModified: "2026-12-23",
    slug: {
      es: "widget-libre-para-iphone",
      en: "libre-widget-for-iphone",
      de: "libre-widget-fuer-das-iphone",
      fr: "widget-freestyle-libre-iphone",
      it: "widget-freestyle-libre-iphone",
      nl: "libre-widget-iphone",
      sv: "libre-widget-iphone",
      nb: "libre-widget-iphone",
      fi: "libre-widget-iphone",
      ru: "vidzhet-freestyle-libre-dlya-iphone",
    },
    title: {
      es: "Widget del FreeStyle Libre para iPhone: inicio, bloqueo y StandBy",
      en: "FreeStyle Libre 3 widget for iPhone: Home and Lock Screen",
      de: "FreeStyle Libre iPhone-Widget: Home, Sperrbildschirm, StandBy",
      fr: "Widget FreeStyle Libre sur iPhone : accueil et verrouillage",
      it: "Widget FreeStyle Libre per iPhone: Home, blocco e StandBy",
      nl: "Libre widget iPhone: beginscherm, toegangsscherm en StandBy",
      sv: "Libre widget för iPhone: hemskärm, låsskärm och StandBy",
      nb: "Libre widget på iPhone: Hjem-skjerm, låseskjerm og StandBy",
      fi: "Libre-widget iPhoneen: kotinäyttö, lukitusnäyttö ja StandBy",
      ru: "Виджет FreeStyle Libre для iPhone: глюкоза на экране",
    },
    description: {
      es: "La app de Libre no trae widget. Así añades un widget de glucosa del Libre 2 o Libre 3 a la pantalla de inicio, la de bloqueo y el modo StandBy del iPhone.",
      en: "The Libre and LibreLinkUp apps have no widget. Add a Libre 3 or Libre 2 glucose widget to your iPhone Home Screen, Lock Screen and StandBy with Dulce.",
      de: "Die Libre-App hat kein Widget. So fügst du ein Libre 2 oder Libre 3 Glukose-Widget zum Home-Bildschirm, Sperrbildschirm und StandBy deines iPhones hinzu.",
      fr: "L'app Libre n'a pas de widget. Voici comment ajouter un widget de glycémie Libre 2 ou Libre 3 sur l'écran d'accueil, l'écran verrouillé et en StandBy.",
      it: "L'app Libre non ha un widget. Ecco come aggiungere un widget della glicemia Libre 2 o Libre 3 alla schermata Home, alla schermata di blocco e in StandBy.",
      nl: "De Libre-app heeft geen widget. Zo zet je een glucosewidget voor je Libre 2 of Libre 3 op je beginscherm, toegangsscherm en in StandBy op de iPhone.",
      sv: "Libre-appen har ingen widget. Så lägger du till en blodsocker-widget för Libre 2 eller Libre 3 på iPhonens hemskärm, låsskärm och i StandBy.",
      nb: "Libre-appen har ingen widget. Slik legger du en glukose-widget for Libre 2 eller Libre 3 på Hjem-skjermen, låseskjermen og i StandBy på iPhone.",
      fi: "Libre-sovelluksessa ei ole widgettiä. Näin lisäät Libre 2- tai Libre 3 -glukoosiwidgetin iPhonen kotinäytölle, lukitusnäytölle ja StandBy-näkymään.",
      ru: "В приложении Libre нет виджета. Как добавить виджет глюкозы для Libre 2 или Libre 3 на экран «Домой», экран блокировки iPhone и в режим StandBy.",
    },
    summary: {
      es: "Las apps de Abbott (FreeStyle LibreLink, FreeStyle Libre 3 y LibreLinkUp) no tienen widget de glucosa para el iPhone. Dulce lee tus datos de LibreLinkUp y añade widgets gratis para la pantalla de inicio, la pantalla de bloqueo y StandBy. iOS decide cuándo se refrescan los widgets, por eso muestran la antigüedad de la lectura; si quieres un valor que se actualice cada minuto, usa la Live Activity.",
      en: "Abbott's apps (FreeStyle LibreLink, FreeStyle Libre 3 and LibreLinkUp) have no glucose widget for iPhone. Dulce reads your LibreLinkUp data and adds free widgets for the Home Screen, the Lock Screen and StandBy. iOS decides when widgets refresh, so they show how old the reading is; for a number that updates every minute, use the Live Activity.",
      de: "Abbotts Apps (FreeStyle LibreLink, FreeStyle Libre 3 und LibreLinkUp) haben kein Glukose-Widget fürs iPhone. Dulce liest deine LibreLinkUp-Daten und bringt kostenlose Widgets für Home-Bildschirm, Sperrbildschirm und StandBy. Wann Widgets neu laden, entscheidet iOS, deshalb zeigen sie, wie alt der Wert ist; für einen Wert, der sich jede Minute aktualisiert, nimm die Live-Aktivität.",
      fr: "Les apps d'Abbott (FreeStyle LibreLink, FreeStyle Libre 3 et LibreLinkUp) n'ont pas de widget de glycémie pour iPhone. Dulce lit tes données LibreLinkUp et ajoute gratuitement des widgets pour l'écran d'accueil, l'écran verrouillé et StandBy. C'est iOS qui décide quand les widgets se rafraîchissent, ils indiquent donc l'âge de la mesure ; pour une valeur mise à jour chaque minute, utilise l'Activité en direct.",
      it: "Le app di Abbott (FreeStyle LibreLink, FreeStyle Libre 3 e LibreLinkUp) non hanno un widget della glicemia per iPhone. Dulce legge i tuoi dati di LibreLinkUp e aggiunge gratis widget per la Home, la schermata di blocco e StandBy. È iOS a decidere quando aggiornare i widget, per questo mostrano da quanto risale la lettura; per un valore aggiornato ogni minuto usa l'Attività in tempo reale.",
      nl: "De apps van Abbott (FreeStyle LibreLink, FreeStyle Libre 3 en LibreLinkUp) hebben geen glucosewidget voor de iPhone. Dulce leest je LibreLinkUp-gegevens en voegt gratis widgets toe voor het beginscherm, het toegangsscherm en StandBy. iOS bepaalt wanneer widgets verversen, dus ze tonen hoe oud de meting is. Voor een getal dat elke minuut bijwerkt, gebruik je de Live Activity.",
      sv: "Abbotts appar (FreeStyle LibreLink, FreeStyle Libre 3 och LibreLinkUp) har ingen glukoswidget för iPhone. Dulce läser dina LibreLinkUp-data och lägger till gratis widgetar för hemskärmen, låsskärmen och StandBy. iOS bestämmer när widgetar uppdateras, så de visar hur gammalt mätvärdet är. För ett värde som uppdateras varje minut använder du Live-aktiviteten.",
      nb: "Abbotts apper (FreeStyle LibreLink, FreeStyle Libre 3 og LibreLinkUp) har ingen glukose-widget for iPhone. Dulce leser LibreLinkUp-dataene dine og gir deg gratis widgeter for Hjem-skjermen, låseskjermen og StandBy. iOS bestemmer når widgeter oppdateres, så de viser hvor gammel målingen er, og vil du ha et tall som oppdateres hvert minutt, bruker du Live-aktiviteten.",
      fi: "Abbottin sovelluksissa (FreeStyle LibreLink, FreeStyle Libre 3 ja LibreLinkUp) ei ole glukoosiwidgettiä iPhonelle. Dulce lukee LibreLinkUp-tietosi ja tuo ilmaiset widgetit kotinäytölle, lukitusnäytölle ja StandBy-näkymään. iOS päättää, milloin widgetit päivittyvät, joten ne näyttävät lukeman iän. Jos haluat joka minuutti päivittyvän luvun, käytä Live Activityä.",
      ru: "В приложениях Abbott (FreeStyle LibreLink, FreeStyle Libre 3 и LibreLinkUp) нет виджета глюкозы для iPhone. Dulce читает ваши данные LibreLinkUp и добавляет бесплатные виджеты для экрана «Домой», экрана блокировки и режима StandBy («Ожидание»). Когда обновлять виджеты, решает iOS, поэтому они показывают, как давно было показание, а для числа, которое обновляется каждую минуту, есть Live Activity.",
    },
    keywords: {
      es: ["widget libre iphone", "freestyle libre 3 widget iphone", "libre widget", "widget glucosa iphone", "freestyle libre 2 widget", "widget libre 3 plus"],
      en: ["libre widget iphone", "freestyle libre 3 widget", "libre widget", "glucose widget iphone", "cgm widget iphone", "libre 3 plus widget iphone", "libre 3 widget lock screen"],
      de: ["libre widget", "libre 3 widget iphone", "blutzucker widget", "glukose widget", "freestyle libre widget", "libre 3 plus widget"],
      fr: ["widget libre iphone", "widget freestyle libre 3", "widget glycémie iphone", "widget libre", "widget cgm iphone", "widget libre 3 plus"],
      it: ["widget libre iphone", "widget freestyle libre 3", "widget glicemia iphone", "widget libre", "widget sensore glicemia iphone", "widget libre 3 plus"],
      nl: ["libre widget iphone","freestyle libre 3 widget","glucose widget iphone","libre widget","libre 3 plus widget iphone","libre widget toegangsscherm","bloedsuiker widget iphone"],
      sv: ["libre widget iphone","freestyle libre 3 widget","blodsocker widget iphone","glukos widget iphone","libre 3 plus widget","libre widget låsskärm"],
      nb: ["libre widget iphone","freestyle libre 3 widget","blodsukker widget iphone","glukose widget iphone","libre 3 plus widget","libre widget låseskjerm"],
      fi: ["libre widget iphone","freestyle libre widget","libre 3 widget","verensokeri widget iphone","glukoosi widget iphone","libre 3 plus widget","libre lukitusnäyttö widget"],
      ru: ["виджет libre iphone", "виджет freestyle libre", "виджет глюкозы iphone", "виджет сахара в крови iphone", "libre 3 виджет", "libre 3 plus виджет", "виджет глюкозы на экране блокировки"],
    },
    image: "/guides/covers/widgets.webp",
    imageAlt: {
      es: "Widgets de glucosa de Dulce con gráficas en un iPhone",
      en: "Dulce glucose widgets with charts on an iPhone",
      de: "Glukose-Widgets von Dulce mit Verlauf auf einem iPhone",
      fr: "Widgets de glycémie Dulce avec courbes sur un iPhone",
      it: "Widget della glicemia di Dulce con grafici su un iPhone",
      nl: "Glucosewidgets van Dulce met grafieken op een iPhone",
      sv: "Dulces glukoswidgetar med diagram på en iPhone",
      nb: "Glukose-widgeter fra Dulce med grafer på en iPhone",
      fi: "Dulcen glukoosiwidgetit käyrineen iPhonessa",
      ru: "Виджеты глюкозы Dulce с графиками на iPhone",
    },
    related: ["lock-screen", "apple-watch", "librelinkup-not-working"],
    faq: {
      es: [
        { q: "¿Hay un widget del FreeStyle Libre para iPhone?", a: "No de Abbott: LibreLink, Libre 3 y LibreLinkUp no tienen widget de glucosa. Dulce lee tus datos de LibreLinkUp y añade widgets para la pantalla de inicio, la pantalla de bloqueo y StandBy, gratis." },
        { q: "¿Cada cuánto se actualiza el widget de glucosa?", a: "Cuando iOS decide, no cada minuto. iOS limita los refrescos de los widgets para ahorrar batería, así que los widgets de Dulce muestran hace cuánto fue la lectura y tienen un botón para actualizar. Para un número que se actualice cada minuto, usa la Live Activity.", link: "lock-screen" },
        { q: "¿Puedo ver la glucosa en la mesilla por la noche?", a: "Sí, con StandBy. Pon el iPhone a cargar bloqueado y en horizontal, y añade el widget pequeño de Dulce a la vista de StandBy." },
        { q: "¿Hay widget para el Libre 3 Plus o para Dexcom?", a: "Sí. Los widgets de Dulce muestran cualquier sensor que Dulce lee: FreeStyle Libre 2, 2 Plus, 3 y 3 Plus a través de LibreLinkUp, y Dexcom G6, G7 y ONE+ a través de Dexcom Share. Los widgets son gratis.", link: "dexcom" },
        { q: "¿LibreLink tiene widget?", a: "No. Las apps de Abbott FreeStyle LibreLink, Libre 3 y LibreLinkUp no tienen widget para la pantalla de inicio ni para la pantalla de bloqueo del iPhone. Dulce lee tus lecturas a través de LibreLinkUp y añade los widgets Glucose y Glucose chart, gratis." },
      ],
      en: [
        { q: "Is there a FreeStyle Libre widget for iPhone?", a: "Not from Abbott: LibreLink, Libre 3 and LibreLinkUp have no glucose widget. Dulce reads your LibreLinkUp data and adds widgets for the Home Screen, Lock Screen and StandBy, for free." },
        { q: "How often does the glucose widget update?", a: "When iOS decides, not every minute. iOS limits widget refreshes to save battery, so Dulce's widgets show how long ago the reading was and have a refresh button. For a number that updates every minute, use the Live Activity.", link: "lock-screen" },
        { q: "Can I see my glucose on the nightstand at night?", a: "Yes, with StandBy. Charge your locked iPhone on its side in landscape and add the small Dulce widget to the StandBy view." },
        { q: "Is there a widget for Libre 3 Plus or Dexcom?", a: "Yes. Dulce's widgets show any sensor Dulce reads: FreeStyle Libre 2, 2 Plus, 3 and 3 Plus through LibreLinkUp, and Dexcom G6, G7 and ONE+ through Dexcom Share. The widgets are free.", link: "dexcom" },
        { q: "Does LibreLink have a widget?", a: "No. Abbott's FreeStyle LibreLink, Libre 3 and LibreLinkUp apps have no Home Screen or Lock Screen widget on iPhone. Dulce reads your readings through LibreLinkUp and adds Glucose and Glucose chart widgets, free." },
      ],
      de: [
        { q: "Gibt es ein FreeStyle Libre Widget fürs iPhone?", a: "Nicht von Abbott: LibreLink, Libre 3 und LibreLinkUp haben kein Glukose-Widget. Dulce liest deine LibreLinkUp-Daten und bringt kostenlose Widgets für Home-Bildschirm, Sperrbildschirm und StandBy." },
        { q: "Wie oft aktualisiert sich das Glukose-Widget?", a: "Wann iOS entscheidet, nicht jede Minute. iOS begrenzt Widget-Aktualisierungen, um Akku zu sparen, deshalb zeigen die Dulce-Widgets, wie alt der Wert ist, und haben einen Aktualisieren-Knopf. Für einen Wert, der sich jede Minute aktualisiert, nimm die Live-Aktivität.", link: "lock-screen" },
        { q: "Kann ich meinen Zucker nachts auf dem Nachttisch sehen?", a: "Ja, mit StandBy. Lade dein gesperrtes iPhone quer auf und füge das kleine Dulce-Widget zur StandBy-Ansicht hinzu." },
        { q: "Gibt es ein Widget für Libre 3 Plus oder Dexcom?", a: "Ja. Die Widgets von Dulce zeigen jeden Sensor, den Dulce liest: FreeStyle Libre 2, 2 Plus, 3 und 3 Plus über LibreLinkUp sowie Dexcom G6, G7 und ONE+ über Dexcom Share. Die Widgets sind kostenlos.", link: "dexcom" },
        { q: "Hat LibreLink ein Widget?", a: "Nein. Die Apps FreeStyle LibreLink, Libre 3 und LibreLinkUp von Abbott haben auf dem iPhone kein Widget für Home-Bildschirm oder Sperrbildschirm. Dulce liest deine Werte über LibreLinkUp und bringt kostenlose Widgets mit deinem aktuellen Wert oder dem Verlauf." },
      ],
      fr: [
        { q: "Existe-t-il un widget FreeStyle Libre pour iPhone ?", a: "Pas chez Abbott : LibreLink, Libre 3 et LibreLinkUp n'ont pas de widget de glycémie. Dulce lit tes données LibreLinkUp et ajoute gratuitement des widgets pour l'écran d'accueil, l'écran verrouillé et StandBy." },
        { q: "À quelle fréquence le widget de glycémie se met-il à jour ?", a: "Quand iOS le décide, pas chaque minute. iOS limite les actualisations des widgets pour économiser la batterie : les widgets de Dulce affichent donc l'âge de la mesure et ont un bouton d'actualisation. Pour un chiffre mis à jour chaque minute, utilise l'Activité en direct.", link: "lock-screen" },
        { q: "Puis-je voir ma glycémie sur la table de nuit ?", a: "Oui, avec StandBy. Charge ton iPhone verrouillé, posé sur le côté à l'horizontale, et ajoute le petit widget Dulce à la vue StandBy." },
        { q: "Existe-t-il un widget pour le Libre 3 Plus ou le Dexcom ?", a: "Oui. Les widgets de Dulce affichent tout capteur que Dulce lit : FreeStyle Libre 2, 2 Plus, 3 et 3 Plus via LibreLinkUp, et Dexcom G6, G7 et ONE+ via Dexcom Share. Les widgets sont gratuits.", link: "dexcom" },
        { q: "L'app LibreLink a-t-elle un widget ?", a: "Non. Les apps FreeStyle LibreLink, Libre 3 et LibreLinkUp d'Abbott n'ont pas de widget pour l'écran d'accueil ni pour l'écran verrouillé de l'iPhone. Dulce lit tes mesures via LibreLinkUp et ajoute gratuitement les widgets Glucose et Glucose chart." },
      ],
      it: [
        { q: "Esiste un widget del FreeStyle Libre per iPhone?", a: "Non di Abbott: LibreLink, Libre 3 e LibreLinkUp non hanno un widget della glicemia. Dulce legge i tuoi dati di LibreLinkUp e aggiunge gratis widget per la Home, la schermata di blocco e StandBy." },
        { q: "Ogni quanto si aggiorna il widget della glicemia?", a: "Quando lo decide iOS, non ogni minuto. iOS limita gli aggiornamenti dei widget per risparmiare batteria, quindi i widget di Dulce mostrano da quanto risale la lettura e hanno un pulsante per aggiornare. Per un valore aggiornato ogni minuto, usa l'Attività in tempo reale.", link: "lock-screen" },
        { q: "Posso vedere la glicemia sul comodino di notte?", a: "Sì, con StandBy. Ricarica l'iPhone bloccato appoggiato di lato in orizzontale e aggiungi il widget piccolo di Dulce alla vista StandBy." },
        { q: "Esiste un widget per Libre 3 Plus o Dexcom?", a: "Sì. I widget di Dulce mostrano qualsiasi sensore che Dulce legge: FreeStyle Libre 2, 2 Plus, 3 e 3 Plus tramite LibreLinkUp, e Dexcom G6, G7 e ONE+ tramite Dexcom Share. I widget sono gratuiti.", link: "dexcom" },
        { q: "LibreLink ha un widget?", a: "No. Le app di Abbott FreeStyle LibreLink, Libre 3 e LibreLinkUp non hanno un widget per la Home o la schermata di blocco dell'iPhone. Dulce legge le tue letture tramite LibreLinkUp e aggiunge gratis i widget Glucose e Glucose chart." },
      ],
      nl: [
        { q: "Is er een FreeStyle Libre widget voor de iPhone?", a: "Niet van Abbott: LibreLink, Libre 3 en LibreLinkUp hebben geen glucosewidget. Dulce leest je LibreLinkUp-gegevens en voegt gratis widgets toe voor het beginscherm, het toegangsscherm en StandBy." },
        { q: "Hoe vaak werkt de glucosewidget bij?", a: "Wanneer iOS dat bepaalt, niet elke minuut. iOS beperkt hoe vaak widgets verversen om de batterij te sparen, dus de widgets van Dulce tonen hoe lang geleden de meting was en hebben een verversknop. Voor een getal dat elke minuut bijwerkt, gebruik je de Live Activity.", link: "lock-screen" },
        { q: "Kan ik 's nachts mijn glucose op mijn nachtkastje zien?", a: "Ja, met StandBy. Laad je vergrendelde iPhone liggend op zijn kant op en voeg de kleine widget van Dulce toe aan de StandBy-weergave." },
        { q: "Is er een widget voor de Libre 3 Plus of Dexcom?", a: "Ja. De widgets van Dulce tonen elke sensor die Dulce leest: FreeStyle Libre 2, 2 Plus, 3 en 3 Plus via LibreLinkUp, en Dexcom G6, G7 en ONE+ via Dexcom Share. De widgets zijn gratis.", link: "dexcom" },
      ],
      sv: [
        { q: "Finns det en FreeStyle Libre-widget för iPhone?", a: "Inte från Abbott: LibreLink, Libre 3 och LibreLinkUp har ingen glukoswidget. Dulce läser dina LibreLinkUp-data och lägger till widgetar för hemskärmen, låsskärmen och StandBy, gratis." },
        { q: "Hur ofta uppdateras glukoswidgeten?", a: "När iOS bestämmer, inte varje minut. iOS begränsar hur ofta widgetar uppdateras för att spara batteri, så Dulces widgetar visar hur länge sedan mätvärdet kom och har en uppdateringsknapp. För ett värde som uppdateras varje minut använder du Live-aktiviteten.", link: "lock-screen" },
        { q: "Kan jag se min glukos på nattduksbordet på natten?", a: "Ja, med StandBy. Ladda din låsta iPhone liggande på sidan och lägg till den lilla Dulce-widgeten i StandBy-vyn." },
        { q: "Finns det en widget för Libre 3 Plus eller Dexcom?", a: "Ja. Dulces widgetar visar FreeStyle Libre 2, 2 Plus, 3 och 3 Plus via LibreLinkUp, och Dexcom G6, G7 och ONE+ via Dexcom Share. Widgetarna är gratis.", link: "dexcom" },
      ],
      nb: [
        { q: "Finnes det en FreeStyle Libre-widget for iPhone?", a: "Ikke fra Abbott: LibreLink, Libre 3 og LibreLinkUp har ingen glukose-widget. Dulce leser LibreLinkUp-dataene dine og gir deg widgeter for Hjem-skjermen, låseskjermen og StandBy, gratis." },
        { q: "Hvor ofte oppdateres glukose-widgeten?", a: "Når iOS bestemmer det, ikke hvert minutt. iOS begrenser hvor ofte widgeter oppdateres for å spare batteri, så Dulces widgeter viser hvor lenge siden målingen ble tatt og har en oppdateringsknapp. Vil du ha et tall som oppdateres hvert minutt, bruk Live-aktiviteten.", link: "lock-screen" },
        { q: "Kan jeg se glukosen på nattbordet om natten?", a: "Ja, med StandBy. Lad den låste iPhonen liggende på siden og legg den lille Dulce-widgeten til i StandBy-visningen." },
        { q: "Finnes det en widget for Libre 3 Plus eller Dexcom?", a: "Ja. Dulces widgeter viser alle sensorer Dulce leser: FreeStyle Libre 2, 2 Plus, 3 og 3 Plus via LibreLinkUp, og Dexcom G6, G7 og ONE+ via Dexcom Share. Widgetene er gratis.", link: "dexcom" },
      ],
      fi: [
        { q: "Onko FreeStyle Librelle widgettiä iPhoneen?", a: "Ei Abbottilta: LibreLinkissä, Libre 3:ssa ja LibreLinkUpissa ei ole glukoosiwidgettiä. Dulce lukee LibreLinkUp-tietosi ja tuo ilmaiset widgetit kotinäytölle, lukitusnäytölle ja StandBy-näkymään." },
        { q: "Kuinka usein glukoosiwidget päivittyy?", a: "Silloin kun iOS päättää, ei joka minuutti. iOS rajoittaa widgettien päivityksiä akun säästämiseksi, joten Dulcen widgetit näyttävät, kuinka vanha lukema on, ja niissä on päivityspainike. Jos haluat joka minuutti päivittyvän luvun, käytä Live Activityä.", link: "lock-screen" },
        { q: "Voinko nähdä glukoosini yöpöydällä yöllä?", a: "Kyllä, StandByn avulla. Lataa lukittua iPhonea kyljellään vaakasuunnassa ja lisää pieni Dulce-widget StandBy-näkymään." },
        { q: "Onko widgettiä Libre 3 Plussalle tai Dexcomille?", a: "Kyllä. Dulcen widgetit näyttävät minkä tahansa Dulcen lukeman sensorin: FreeStyle Libre 2, 2 Plus, 3 ja 3 Plus LibreLinkUpin kautta sekä Dexcom G6, G7 ja ONE+ Dexcom Sharen kautta. Widgetit ovat ilmaisia.", link: "dexcom" },
      ],
      ru: [
        { q: "Есть ли виджет FreeStyle Libre для iPhone?", a: "У Abbott нет: в LibreLink, Libre 3 и LibreLinkUp нет виджета глюкозы. Dulce читает ваши данные LibreLinkUp и бесплатно добавляет виджеты для экрана «Домой», экрана блокировки и режима StandBy." },
        { q: "Как часто обновляется виджет глюкозы?", a: "Когда решит iOS, а не каждую минуту. iOS ограничивает обновления виджетов, чтобы беречь заряд, поэтому виджеты Dulce показывают, как давно было показание, и на них есть кнопка обновления. Для числа, которое обновляется каждую минуту, используйте Live Activity.", link: "lock-screen" },
        { q: "Можно ли видеть глюкозу ночью на тумбочке?", a: "Да, в режиме StandBy («Ожидание»). Поставьте заблокированный iPhone на зарядку горизонтально и добавьте маленький виджет Dulce на экран StandBy." },
        { q: "Есть ли виджет для Libre 3 Plus или Dexcom?", a: "Да. Виджеты Dulce показывают данные любого сенсора, который читает Dulce: FreeStyle Libre 2, 2 Plus, 3 и 3 Plus через LibreLinkUp, а Dexcom G6, G7 и ONE+ через Dexcom Share. Виджеты бесплатны.", link: "dexcom" },
        { q: "Есть ли виджет в LibreLink?", a: "Нет. В приложениях Abbott FreeStyle LibreLink, Libre 3 и LibreLinkUp нет виджетов для экрана «Домой» и экрана блокировки iPhone. Dulce читает показания через LibreLinkUp и бесплатно добавляет виджеты с глюкозой и с графиком." },
      ],
    },
  },
  {
    id: "alerts",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-19",
    dateModified: "2026-12-23",
    slug: {
      es: "alarmas-de-glucosa-en-el-iphone",
      en: "glucose-alerts-on-iphone",
      de: "blutzucker-alarme-auf-dem-iphone",
      fr: "alertes-glycemie-iphone",
      it: "avvisi-glicemia-iphone",
      fi: "verensokerihalytys-iphone",
      nb: "glukosealarm-iphone",
      nl: "glucose-alarm-iphone",
      ru: "opoveshcheniya-o-glyukoze-na-iphone",
      sv: "blodsocker-larm-iphone",
    },
    title: {
      es: "Alarmas de glucosa en el iPhone: bajas, altas y de noche",
      en: "Glucose alerts on iPhone: lows, highs and night alarms",
      de: "Blutzucker-Alarme am iPhone: tief, hoch und nachts sicher hören",
      fr: "Alertes de glycémie sur iPhone : hypos, hypers et nuit",
      it: "Avvisi di glicemia su iPhone: ipo, iper e come sentirli di notte",
      fi: "Verensokerihälytys iPhoneen: matalat, korkeat ja yö",
      nb: "Glukosealarm på iPhone: lav, høy og alarm om natten",
      nl: "Glucose alarm op je iPhone: laag, hoog en 's nachts",
      ru: "Оповещения о глюкозе на iPhone: низкий, высокий, ночь",
      sv: "Blodsockerlarm på iPhone: lågt, högt och larm på natten",
    },
    description: {
      es: "Avisos de glucosa baja y alta en Dulce: la alerta de baja crítica, las horas tranquilas, el aviso predictivo y cómo oírlos con el iPhone de noche.",
      en: "How to set low and high glucose alerts in Dulce, the critical low alert, quiet hours, the predictive low alert, and how to hear them on your iPhone at night.",
      de: "Warnungen für niedrige und hohe Glukose in Dulce: die kritische Warnung, Ruhezeiten, die vorausschauende Tief-Warnung und wie du sie nachts hörst.",
      fr: "Alertes de glycémie basse et haute dans Dulce : l'alerte d'hypo critique, les heures calmes, l'alerte prédictive et comment les entendre la nuit.",
      it: "Come impostare gli avvisi di glicemia bassa e alta in Dulce, l'avviso di ipo critica, le ore di silenzio, l'avviso predittivo e come sentirli di notte.",
      fi: "Näin asetat matalan ja korkean glukoosin hälytykset Dulcessa: kriittinen matala, hiljaiset tunnit, ennakoiva matala ja miten kuulet hälytykset yöllä.",
      nb: "Slik stiller du inn alarm for lav og høy glukose i Dulce, kritisk lav, stilletimer og forventet lav, og slik hører du alarmen på iPhone om natten.",
      nl: "Stel in Dulce je glucosealarmen voor laag en hoog in, het alarm bij kritiek laag, stille uren en de voorspelde lage waarde, en hoor ze ook 's nachts.",
      ru: "Как настроить в Dulce оповещения о низкой и высокой глюкозе, критически низком уровне, тихие часы и прогноз низкого и как услышать их ночью на iPhone.",
      sv: "Så ställer du in larm för lågt och högt blodsocker i Dulce, larmet vid kritiskt lågt, tysta timmar och förutsagt lågt, och så hör du dem på natten.",
    },
    summary: {
      es: "Dulce tiene avisos de bajada y subida con tus propios umbrales, además de cambio rápido, previsión de bajada y un aviso de hipo crítica a 55 mg/dL o menos, todo en Ajustes → Alertas. El aviso de hipo crítica suena aunque el iPhone esté en silencio o en No molestar; los demás son de serie notificaciones normales que siguen el modo silencio y Concentración. Para oírlos de noche, activa Sonar en silencio y en concentración para el que te importe, o quita el modo silencio y permite Dulce en Dormir. Mantén también las alarmas de la app de tu sensor, porque Dulce es una capa extra, no un producto sanitario.",
      en: "Dulce has low and high alerts with your own thresholds, plus rapid change, predictive low and a critical low alert for 55 mg/dL or less, all under Settings → Alerts. The critical low alert rings even with your iPhone on silent or in Do Not Disturb; the others start out as regular notifications that follow silent mode and Focus. To hear one at night, turn on Ring on silent and in Focus for that alert, or turn silent mode off and allow Dulce in your Sleep Focus. Keep your sensor app's own alarms on too, because Dulce is an extra layer, not a medical device.",
      de: "Dulce hat Warnungen für niedrige und hohe Werte mit deinen eigenen Grenzen, dazu schnelle Änderung, vorausschauende Unterzucker-Warnung und eine kritische Warnung ab 55 mg/dL oder weniger, alles unter Einstellungen → Benachrichtigungen. Die kritische Warnung klingelt auch bei stummem iPhone und „Nicht stören“; die anderen sind zunächst normale Mitteilungen, die Stummmodus und Fokus folgen. Willst du sie nachts hören, schalte für die jeweilige Warnung „Auch stumm und im Fokus klingeln“ ein, oder schalte den Stummmodus aus und erlaube Dulce im Fokus Schlafen. Lass auch die Alarme deiner Sensor-App an, denn Dulce ist eine zusätzliche Hilfe, kein Medizinprodukt.",
      fr: "Dulce propose des alertes d'hypo et d'hyper avec tes propres seuils, plus variation rapide, hypo prévue et une alerte d'hypo critique à 55 mg/dL ou moins, le tout dans Réglages → Alertes. L'alerte d'hypo critique sonne même iPhone en silencieux ou en Ne pas déranger ; les autres sont au départ des notifications normales qui suivent le mode silencieux et Concentration. Pour en entendre une la nuit, active Sonner en silencieux et en Concentration pour cette alerte, ou désactive le mode silencieux et autorise Dulce dans Sommeil. Garde aussi les alarmes de l'app de ton capteur, car Dulce est une aide en plus, pas un dispositif médical.",
      it: "Dulce ha avvisi di ipo e iper con le tue soglie, più variazione rapida, ipo prevista e un avviso di ipo critica a 55 mg/dL o meno, tutto in Impostazioni → Avvisi. L'avviso di ipo critica suona anche con l'iPhone in silenzioso o in Non disturbare; gli altri all'inizio sono normali notifiche che seguono il silenzioso e Full immersion. Per sentirne uno di notte, attiva Suona in silenzioso e in Full immersion per quell'avviso, oppure disattiva il silenzioso e consenti Dulce in Riposo. Tieni attivi anche gli allarmi dell'app del sensore, perché Dulce è un aiuto in più, non un dispositivo medico.",
      fi: "Dulcessa on matalan ja korkean glukoosin hälytykset omilla rajoillasi sekä nopea muutos, ennakoiva matala ja kriittisen matalan hälytys, kun lukema on 55 mg/dL (3,1 mmol/l) tai alle. Ne löytyvät kohdasta Asetukset → Hälytykset. Kriittisen matalan hälytys soi, vaikka iPhone olisi äänettömällä tai Älä häiritse -tilassa, mutta muut noudattavat oletuksena puhelimen ääniasetuksia. Jos haluat kuulla niitä yöllä, ota kyseiselle hälytykselle käyttöön Soi äänettömällä ja Keskittymisessä, tai pidä äänetön tila pois päältä ja salli Dulce Nukkuminen-tilassa. Pidä myös sensorisi oman sovelluksen hälytykset päällä, koska Dulce on lisäkerros eikä lääkinnällinen laite.",
      nb: "Dulce har alarmer for lav og høy glukose med dine egne grenser, pluss rask endring, forventet lav og en alarm ved kritisk lav for 55 mg/dL (3,1 mmol/L) og lavere, alt under Innstillinger → Alarmer. Alarmen ved kritisk lav ringer selv om iPhonen står på lydløs eller i Ikke forstyrr. De andre er i utgangspunktet vanlige varsler som følger lydløs og Fokus. Vil du høre en av dem om natten, slår du på Ring ved lydløs og i Fokus for den alarmen, eller slår av lydløs og tillater Dulce i fokuset Søvn. La alarmene i appen til sensoren stå på også, for Dulce er et ekstra lag og ikke medisinsk utstyr.",
      nl: "Dulce heeft een glucosealarm voor lage en hoge waarden met je eigen grenzen, plus snelle verandering, voorspelde lage waarde en een alarm bij kritiek laag voor 55 mg/dL of lager, allemaal onder Instellingen → Alarmen. Het alarm bij kritiek laag gaat ook af als je iPhone op stil staat of Niet storen aan is. De andere zijn standaard gewone meldingen die de stille modus en Focus volgen. Wil je er 's nachts een horen, zet dan voor dat alarm Afgaan bij stil en in Focus aan, of zet de stille modus uit en laat Dulce toe in je Focus Slaap. Laat ook de alarmen van je sensorapp aan staan, want Dulce is een extra laag en geen medisch hulpmiddel.",
      ru: "В Dulce есть оповещения о низкой и высокой глюкозе с вашими порогами, а также о быстром изменении, прогноз низкого и оповещение о критически низком уровне (55 мг/дл, или 3,1 ммоль/л, и ниже), всё в разделе Настройки → Оповещения. Критически низкий уровень звучит даже в беззвучном режиме и в режиме «Не беспокоить», если разрешены критические уведомления. Остальные по умолчанию подчиняются беззвучному режиму и фокусированию, но для низкой, высокой глюкозы и ряда других можно включить звонок и в этих режимах. Не выключайте сигналы в приложении сенсора: Dulce служит дополнением и не является медицинским изделием.",
      sv: "Dulce har larm för låg och hög glukos med dina egna gränser, plus snabb förändring, förutsagt lågt och ett larm vid kritiskt lågt för 55 mg/dL (cirka 3,1 mmol/L) eller lägre, allt under Inställningar › Larm. Larmet vid kritiskt lågt ringer även när iPhonen är på ljudlöst eller i Stör ej. De andra är från början vanliga notiser som följer ljudlöst läge och Fokus. Vill du höra ett av dem på natten slår du på Ring vid ljudlöst och i Fokus för det larmet, eller stänger av ljudlöst och tillåter Dulce i fokusläget Sömn. Ha också kvar larmen i sensorns egen app, för Dulce är ett extra lager och inte en medicinteknisk produkt.",
    },
    keywords: {
      es: ["alarma glucosa baja", "libre alarmas", "alarma de glucosa", "libre 3 alarma", "alarma glucosa modo silencio"],
      en: ["librelinkup alarms", "libre 3 alarms", "glucose alarm silent mode iphone", "low glucose alert", "cgm alerts iphone"],
      de: ["libre alarm", "libre 3 alarm einstellen", "unterzuckerung alarm", "blutzucker alarm iphone", "librelinkup alarm"],
      fr: ["alarme librelinkup", "alarme libre 3", "alarme glycémie iphone silencieux", "alerte hypoglycémie", "alerte glycémie iphone"],
      it: ["allarmi librelinkup", "allarmi libre 3", "allarme glicemia iphone silenzioso", "avviso ipoglicemia", "avvisi glicemia iphone"],
      fi: ["verensokerihälytys", "verensokerihälytys iphone", "librelinkup hälytykset", "libre 3 hälytykset", "matalan verensokerin hälytys", "glukoosihälytys äänettömällä iphone"],
      nb: ["glukosealarm iphone", "blodsukker alarm", "libre 3 alarm", "librelinkup alarm", "alarm lavt blodsukker", "libre alarm lydløs iphone"],
      nl: ["glucose alarm iphone", "librelinkup alarm", "libre 3 alarm", "hypo alarm iphone", "alarm lage bloedsuiker", "glucose alarm stille modus"],
      ru: ["оповещения о глюкозе iphone", "сигнал низкого сахара", "librelinkup сигналы", "libre 3 сигналы тревоги", "оповещение о гипогликемии ночью", "сигнал глюкозы в беззвучном режиме iphone"],
      sv: ["blodsocker larm iphone", "libre 3 larm", "librelinkup larm", "larm lågt blodsocker", "glukoslarm ljudlöst iphone", "cgm larm iphone"],
    },
    image: "/guides/lock-screen-alerts-watch.jpg",
    imageAlt: {
      es: "Avisos de Dulce en la pantalla de bloqueo: glucosa muy baja y glucosa baja",
      en: "Dulce alerts on the Lock Screen: glucose very low and low glucose",
      de: "Dulce-Warnungen auf dem Sperrbildschirm: Glukose sehr niedrig und Glukose niedrig",
      fr: "Alertes de Dulce sur l'écran verrouillé : glycémie très basse et glycémie basse",
      it: "Avvisi di Dulce sulla schermata di blocco: glicemia molto bassa e glicemia bassa",
      fi: "Dulcen hälytykset lukitusnäytöllä: hyvin matala glukoosi ja matala glukoosi",
      nb: "Alarmer fra Dulce på låseskjermen: svært lav glukose og lav glukose",
      nl: "Alarmen van Dulce op het toegangsscherm: glucose zeer laag en lage glucose",
      ru: "Оповещения Dulce на экране блокировки: очень низкая и низкая глюкоза",
      sv: "Dulces larm på låsskärmen: mycket låg glukos och låg glukos",
    },
    related: ["family-sharing", "lock-screen", "apple-watch"],
    faq: {
      es: [
        { q: "¿Pueden sonar los avisos de glucosa con el iPhone en silencio?", a: "El de hipo crítica, sí. Ante una bajada grave (55 mg/dL o menos) Dulce envía una alerta crítica de iOS, que suena aunque el iPhone esté en silencio o en No molestar si permites las alertas críticas de Dulce. Los demás avisos siguen de serie los ajustes de sonido del iPhone. En Ajustes → Alertas puedes activar Sonar en silencio y en concentración para la glucosa baja, la alta y otros avisos. Las horas tranquilas y las pausas de Dulce los siguen reteniendo." },
        { q: "¿Dulce sustituye las alarmas de la app de Libre?", a: "No. Mantén activadas las alarmas de tu FreeStyle Libre 2 o Libre 3. Dulce es una capa más, no un dispositivo médico." },
        { q: "¿Llegan los avisos con la app cerrada?", a: "Sí. El servidor de Dulce revisa tus lecturas de LibreLinkUp y te manda el aviso: cada minuto con Dulce Pro y cada 5 minutos con la versión gratuita." },
        { q: "¿Puede mi familia recibir mis avisos?", a: "Sí. Tus seguidores pueden recibir sus propios avisos cuando bajas o subes, con sus propias horas tranquilas, y las bajadas muy fuertes siempre les llegan.", link: "family-sharing" },
      ],
      en: [
        { q: "Can glucose alerts ring when my iPhone is on silent?", a: "The critical low alert can. For a severe low (55 mg/dL or less) Dulce sends an iOS critical alert, which rings even on silent and in Do Not Disturb once you allow critical alerts for Dulce. The other alerts follow your iPhone's sound settings by default. Under Settings → Alerts you can turn on Ring on silent and in Focus for low glucose, high glucose and other alerts. Quiet hours and snooze in Dulce still hold those." },
        { q: "Does Dulce replace the Libre app's alarms?", a: "No. Keep your FreeStyle Libre 2 or Libre 3 alarms on. Dulce is an extra layer, not a medical device." },
        { q: "Do alerts arrive with the app closed?", a: "Yes. Dulce's server checks your LibreLinkUp readings and sends you the alert: every minute with Dulce Pro and every 5 minutes with the free version." },
        { q: "Can my family get my alerts?", a: "Yes. Your followers can get their own alerts when you go low or high, with their own quiet hours, and very low readings always reach them.", link: "family-sharing" },
      ],
      de: [
        { q: "Können Zucker-Warnungen klingeln, wenn das iPhone stumm ist?", a: "Die kritische Warnung schon. Bei schwerer Unterzuckerung (55 mg/dL oder weniger) schickt Dulce einen kritischen Hinweis von iOS, der auch bei Stummmodus und „Nicht stören“ klingelt, sobald du Dulce kritische Hinweise erlaubst. Die anderen Warnungen folgen standardmäßig den Toneinstellungen des iPhone. Unter Einstellungen → Benachrichtigungen kannst du für niedrige Glukose, hohe Glukose und weitere Warnungen „Auch stumm und im Fokus klingeln“ einschalten. Ruhezeiten und Stummschalten in Dulce halten sie trotzdem zurück." },
        { q: "Ersetzt Dulce die Alarme der Libre-App?", a: "Nein. Lass die Alarme deines FreeStyle Libre 2 oder Libre 3 eingeschaltet. Dulce ist eine zusätzliche Ebene, kein Medizinprodukt." },
        { q: "Kommen die Warnungen auch bei geschlossener App?", a: "Ja. Der Server von Dulce prüft deine LibreLinkUp-Werte und schickt dir die Warnung: jede Minute mit Dulce Pro und alle 5 Minuten in der kostenlosen Version." },
        { q: "Kann meine Familie meine Warnungen bekommen?", a: "Ja. Deine Follower können eigene Warnungen bekommen, wenn du niedrig oder hoch bist, mit eigenen Ruhezeiten, und sehr niedrige Werte kommen immer bei ihnen an.", link: "family-sharing" },
      ],
      fr: [
        { q: "Les alertes de glycémie peuvent-elles sonner iPhone en silencieux ?", a: "L'alerte d'hypo critique, oui. En cas d'hypo sévère (55 mg/dL ou moins), Dulce envoie une alerte critique iOS, qui sonne même en silencieux et en Ne pas déranger une fois que tu autorises les alertes critiques de Dulce. Les autres alertes suivent par défaut les réglages de son de l'iPhone. Dans Réglages → Alertes, tu peux activer Sonner en silencieux et en Concentration pour la glycémie basse, la glycémie haute et d'autres alertes. Les heures calmes et la suspension dans Dulce les retiennent quand même." },
        { q: "Dulce remplace-t-il les alarmes de l'app Libre ?", a: "Non. Garde les alarmes de ton FreeStyle Libre 2 ou Libre 3 activées. Dulce est une couche de plus, pas un dispositif médical." },
        { q: "Les alertes arrivent-elles avec l'app fermée ?", a: "Oui. Le serveur de Dulce vérifie tes mesures LibreLinkUp et t'envoie l'alerte : chaque minute avec Dulce Pro et toutes les 5 minutes avec la version gratuite." },
        { q: "Ma famille peut-elle recevoir mes alertes ?", a: "Oui. Tes abonnés peuvent recevoir leurs propres alertes quand tu es en hypo ou en hyper, avec leurs propres heures calmes, et les valeurs très basses leur arrivent toujours.", link: "family-sharing" },
      ],
      it: [
        { q: "Gli avvisi di glicemia possono suonare con l'iPhone in silenzioso?", a: "L'avviso di ipo critica sì. Per un'ipo grave (55 mg/dL o meno) Dulce invia un avviso critico di iOS, che suona anche in silenzioso e in Non disturbare dopo che consenti gli avvisi critici di Dulce. Gli altri avvisi seguono di default le impostazioni audio dell'iPhone. In Impostazioni → Avvisi puoi attivare Suona in silenzioso e in Full immersion per la glicemia bassa, quella alta e altri avvisi. Le ore di silenzio e il posticipo in Dulce li trattengono comunque." },
        { q: "Dulce sostituisce gli allarmi dell'app Libre?", a: "No. Tieni attivi gli allarmi del tuo FreeStyle Libre 2 o Libre 3. Dulce è un livello in più, non un dispositivo medico." },
        { q: "Gli avvisi arrivano anche con l'app chiusa?", a: "Sì. Il server di Dulce controlla le tue letture di LibreLinkUp e ti manda l'avviso: ogni minuto con Dulce Pro e ogni 5 minuti con la versione gratuita." },
        { q: "La mia famiglia può ricevere i miei avvisi?", a: "Sì. I tuoi follower possono ricevere i propri avvisi quando sei basso o alto, con le proprie ore di silenzio, e i valori molto bassi arrivano sempre.", link: "family-sharing" },
      ],
      fi: [
        { q: "Voiko glukoosihälytys soida, kun iPhone on äänettömällä?", a: "Kriittisen matalan hälytys voi. Vaikeasta matalasta (55 mg/dL eli 3,1 mmol/l tai alle) Dulce lähettää iOS:n kriittisen hälytyksen, joka soi myös äänettömällä ja Älä häiritse -tilassa, kun olet sallinut kriittiset hälytykset Dulcelle. Muut hälytykset noudattavat oletuksena iPhonen ääniasetuksia. Kohdassa Asetukset → Hälytykset voit ottaa käyttöön Soi äänettömällä ja Keskittymisessä matalalle ja korkealle glukoosille sekä muille hälytyksille. Dulcen hiljaiset tunnit ja torkku pidättävät ne silti." },
        { q: "Korvaako Dulce Libre-sovelluksen hälytykset?", a: "Ei. Pidä FreeStyle Libre 2:n tai Libre 3:n hälytykset päällä. Dulce on lisäkerros, ei lääkinnällinen laite." },
        { q: "Tulevatko hälytykset, kun sovellus on suljettu?", a: "Kyllä. Dulcen palvelin tarkistaa LibreLinkUp-lukemasi ja lähettää hälytyksen: Dulce Prolla joka minuutti ja ilmaisversiossa 5 minuutin välein." },
        { q: "Voiko perheeni saada hälytykseni?", a: "Kyllä. Seuraajasi voivat saada omat hälytyksensä, kun glukoosisi on matala tai korkea, omine hiljaisine tunteineen, ja hyvin matalat lukemat tavoittavat heidät aina.", link: "family-sharing" },
      ],
      nb: [
        { q: "Kan glukosealarmer ringe når iPhonen står på lydløs?", a: "Alarmen ved kritisk lav kan det. Ved en alvorlig lav verdi (55 mg/dL eller 3,1 mmol/L og lavere) sender Dulce et kritisk varsel i iOS, som ringer også på lydløs og i Ikke forstyrr når du har tillatt kritiske varsler for Dulce. De andre alarmene følger i utgangspunktet lydinnstillingene på iPhonen. Under Innstillinger → Alarmer kan du slå på Ring ved lydløs og i Fokus for lav glukose, høy glukose og andre alarmer. Stilletimer og slumring i Dulce holder dem likevel tilbake." },
        { q: "Erstatter Dulce alarmene i Libre-appen?", a: "Nei. La alarmene for FreeStyle Libre 2 eller Libre 3 stå på. Dulce er et ekstra lag, ikke medisinsk utstyr." },
        { q: "Kommer alarmene når appen er lukket?", a: "Ja. Dulces server sjekker LibreLinkUp-målingene dine og sender deg alarmen: hvert minutt med Dulce Pro og hvert 5. minutt med gratisversjonen." },
        { q: "Kan familien få alarmene mine?", a: "Ja. Følgerne dine kan få egne alarmer når du blir lav eller høy, med egne stilletimer, og svært lave målinger når alltid frem til dem.", link: "family-sharing" },
      ],
      nl: [
        { q: "Gaat een glucosealarm af als mijn iPhone op stil staat?", a: "Het alarm bij kritiek laag wel. Bij een zeer lage waarde (55 mg/dL of lager) stuurt Dulce een kritieke melding van iOS. Die gaat af op stil en bij Niet storen, zodra je kritieke meldingen voor Dulce toestaat. De andere alarmen volgen standaard de geluidsinstellingen van je iPhone. Onder Instellingen → Alarmen kun je Afgaan bij stil en in Focus aanzetten voor lage glucose, hoge glucose en andere alarmen. Stille uren en sluimeren in Dulce houden ze toch tegen." },
        { q: "Vervangt Dulce de alarmen van de Libre-app?", a: "Nee. Laat de alarmen van je FreeStyle Libre 2 of Libre 3 aan staan. Dulce is een extra laag, geen medisch hulpmiddel." },
        { q: "Komen alarmen binnen als de app gesloten is?", a: "Ja. De server van Dulce controleert je LibreLinkUp-metingen en stuurt je het alarm: elke minuut met Dulce Pro en elke 5 minuten met de gratis versie." },
        { q: "Kan mijn familie mijn alarmen krijgen?", a: "Ja. Je volgers kunnen hun eigen alarmen krijgen als je laag of hoog zit, met hun eigen stille uren, en zeer lage waarden bereiken hen altijd.", link: "family-sharing" },
      ],
      ru: [
        { q: "Могут ли оповещения о глюкозе звучать, если iPhone в беззвучном режиме?", a: "Да. При очень низком уровне (55 мг/дл, или 3,1 ммоль/л, и ниже) Dulce отправляет критическое уведомление iOS, которое звучит даже в беззвучном режиме и в режиме «Не беспокоить», если вы разрешили критические уведомления для Dulce. Остальные оповещения по умолчанию следуют настройкам звука iPhone, но в разделе Настройки → Оповещения для низкой, высокой глюкозы и ряда других оповещений можно включить звонок в беззвучном режиме и в «Фокусировании». Тихие часы и отсрочка в Dulce всё равно их удерживают." },
        { q: "Заменяет ли Dulce сигналы приложения Libre?", a: "Нет. Не выключайте сигналы FreeStyle Libre 2 или Libre 3. Dulce служит дополнением и не является медицинским изделием." },
        { q: "Приходят ли оповещения, когда приложение закрыто?", a: "Да. Сервер Dulce проверяет ваши показания LibreLinkUp и отправляет оповещение: с Dulce Pro каждую минуту, в бесплатной версии каждые 5 минут." },
        { q: "Может ли семья получать мои оповещения?", a: "Да. Ваши наблюдатели могут получать собственные оповещения о вашем низком или высоком уровне, со своими тихими часами, а очень низкие показания доходят до них всегда.", link: "family-sharing" },
      ],
      sv: [
        { q: "Kan glukoslarm ringa när iPhonen är på ljudlöst?", a: "Larmet vid kritiskt lågt kan det. Vid ett mycket lågt värde (55 mg/dL eller lägre, cirka 3,1 mmol/L) skickar Dulce en kritisk notis i iOS, som ringer även på ljudlöst och i Stör ej när du har tillåtit kritiska notiser för Dulce. De andra larmen följer från början ljudinställningarna på din iPhone. Under Inställningar › Larm kan du slå på Ring vid ljudlöst och i Fokus för låg glukos, hög glukos och andra larm. Tysta timmar och snooze i Dulce håller ändå tillbaka dem." },
        { q: "Ersätter Dulce larmen i Libre-appen?", a: "Nej. Ha kvar larmen för din FreeStyle Libre 2 eller Libre 3 på. Dulce är ett extra lager, inte en medicinteknisk produkt." },
        { q: "Kommer larmen när appen är stängd?", a: "Ja. Dulces server kontrollerar dina LibreLinkUp-värden och skickar larmet till dig: varje minut med Dulce Pro och var 5:e minut med gratisversionen." },
        { q: "Kan familjen få mina larm?", a: "Ja. Dina följare kan få egna larm när du ligger lågt eller högt, med egna tysta timmar, och mycket låga värden når dem alltid.", link: "family-sharing" },
      ],
    },
  },
  {
    id: "librelinkup-not-working",
    category: "help",
    author: "levan",
    datePublished: "2026-10-19",
    dateModified: "2026-12-25",
    slug: {
      es: "librelinkup-no-funciona",
      en: "librelinkup-not-working",
      de: "librelinkup-funktioniert-nicht",
      fr: "librelinkup-ne-fonctionne-pas",
      it: "librelinkup-non-funziona",
      fi: "librelinkup-ei-toimi",
      nl: "librelinkup-werkt-niet",
      nb: "librelinkup-fungerer-ikke",
      sv: "librelinkup-fungerar-inte",
      ru: "librelinkup-ne-rabotaet",
    },
    title: {
      es: "LibreLinkUp no funciona: sin datos recientes o no se actualiza",
      en: "LibreLinkUp not working or no recent data: how to fix it",
      de: "LibreLinkUp funktioniert nicht: keine aktuellen Daten, kein Login",
      fr: "LibreLinkUp ne fonctionne pas : données absentes ou connexion",
      it: "LibreLinkUp non funziona: niente dati o accesso impossibile",
      fi: "LibreLinkUp ei toimi: ei uusia tietoja, ei päivity, kirjautuminen",
      nl: "LibreLinkUp werkt niet: geen recente gegevens, inloggen",
      nb: "LibreLinkUp fungerer ikke: ingen nye data eller pålogging",
      sv: "LibreLinkUp fungerar inte: inga nya data eller inloggning",
      ru: "LibreLinkUp не работает: нет новых данных, не обновляется, вход",
    },
    description: {
      es: "¿LibreLinkUp no funciona? Mira si está caído ahora mismo y arréglalo paso a paso: sin datos recientes, lecturas congeladas o contraseña rechazada.",
      en: "Is LibreLinkUp down, or is it your setup? Check the live status, then fix no recent data, frozen readings or a rejected password, step by step.",
      de: "LibreLinkUp funktioniert nicht? Prüfe den Live-Status und behebe Schritt für Schritt „keine aktuellen Daten“, eingefrorene Werte oder ein abgelehntes Passwort.",
      fr: "LibreLinkUp ne fonctionne pas ? Panne ou réglage ? Vérifie l'état en direct, puis corrige pas à pas : pas de données, mesures figées, mot de passe refusé.",
      it: "LibreLinkUp non funziona o è la tua configurazione? Controlla lo stato in tempo reale, poi risolvi passo passo nessun dato, letture ferme o password rifiutata.",
      fi: "Vaiheittaiset korjaukset, kun LibreLinkUp ei näytä tietoja, lakkaa päivittymästä tai hylkää salasanasi, ja mitä tarkistaa sensoria käyttävän puhelimesta.",
      nl: "Stap voor stap oplossen als LibreLinkUp geen gegevens toont, niet meer bijwerkt of je wachtwoord weigert, en wat je controleert op de telefoon met de sensor.",
      nb: "Trinnvise løsninger når LibreLinkUp ikke viser data, slutter å oppdatere eller avviser passordet ditt, og hva du sjekker på telefonen til den som har sensoren.",
      sv: "Steg för steg när LibreLinkUp inte visar data, slutar uppdateras eller avvisar ditt lösenord, och vad du kontrollerar på telefonen hos den som bär sensorn.",
      ru: "Пошаговые решения, когда LibreLinkUp не показывает данные, перестаёт обновляться или не принимает пароль, и что проверить на телефоне человека с сенсором.",
    },
    summary: {
      es: "Casi todos los problemas de LibreLinkUp son uno de estos tres: no puedes entrar (casi siempre porque escribes la contraseña de LibreLink, que es otra cuenta), entras pero no ves datos (nadie comparte todavía con esa cuenta) o los datos dejan de actualizarse. Las lecturas van sensor → app de Libre → nube de Abbott → LibreLinkUp, así que si se congelan comprueba que el móvil del sensor tiene internet, no ha cerrado la app de Libre y está cerca del sensor.",
      en: "Almost every LibreLinkUp problem is one of three: you can't log in (usually because you're typing your LibreLink password, which belongs to a separate account), you log in but see no data (nobody is sharing with that account yet), or the data stops updating. Readings travel sensor → Libre app → Abbott's cloud → LibreLinkUp, so for frozen data check that the sensor phone has internet, keeps the Libre app running and stays near the sensor.",
      de: "Fast jedes LibreLinkUp-Problem ist eines von dreien: Du kommst nicht rein (meist, weil du das Passwort von LibreLink eingibst, einem anderen Konto), du kommst rein, siehst aber keine Daten (noch teilt niemand mit diesem Konto), oder die Daten werden nicht mehr aktualisiert. Die Werte laufen Sensor → Libre-App → Abbott-Cloud → LibreLinkUp; wenn sie hängen, prüf also, ob das Sensor-Handy Internet hat, die Libre-App nicht beendet wurde und das Handy in der Nähe des Sensors ist.",
      fr: "Presque tous les problèmes de LibreLinkUp se rangent en trois cas : tu n'arrives pas à te connecter (souvent parce que tu tapes le mot de passe de LibreLink, un autre compte), tu te connectes mais ne vois aucune donnée (personne ne partage encore avec ce compte), ou les données ne se mettent plus à jour. Les mesures passent capteur → app Libre → cloud d'Abbott → LibreLinkUp : si elles se figent, vérifie que le téléphone du capteur a internet, n'a pas fermé l'app Libre et reste près du capteur.",
      it: "Quasi tutti i problemi di LibreLinkUp sono uno di questi tre: non riesci ad accedere (di solito perché scrivi la password di LibreLink, che è un altro account), accedi ma non vedi dati (nessuno condivide ancora con quell'account) oppure i dati smettono di aggiornarsi. Le letture passano sensore → app Libre → cloud di Abbott → LibreLinkUp, quindi se si bloccano controlla che il telefono del sensore abbia internet, non abbia chiuso l'app Libre e sia vicino al sensore.",
      fi: "Lähes jokainen LibreLinkUp-ongelma on yksi kolmesta: et pääse kirjautumaan (yleensä koska syötät LibreLink-salasanasi, joka kuuluu eri tilille), kirjaudut mutta et näe tietoja (kukaan ei vielä jaa sille tilille), tai tiedot lakkaavat päivittymästä. Lukemat kulkevat sensori → Libre-sovellus → Abbottin pilvi → LibreLinkUp, joten jäätyneiden tietojen kohdalla tarkista, että sensorin puhelimella on internet, sensori on Bluetooth-kantamalla eikä Libre-sovellusta ole suljettu väkisin.",
      nl: "Bijna elk LibreLinkUp-probleem is een van drie: je kunt niet inloggen (meestal omdat je je LibreLink-wachtwoord typt, dat bij een ander account hoort), je logt in maar ziet geen gegevens (niemand deelt nog met dat account), of de gegevens worden niet meer bijgewerkt. Metingen reizen sensor → Libre-app → cloud van Abbott → LibreLinkUp, dus bij bevroren gegevens controleer je of de telefoon met de sensor internet heeft, de sensor binnen Bluetooth-bereik is en de Libre-app niet geforceerd is afgesloten.",
      nb: "Nesten alle LibreLinkUp-problemer er ett av tre: du kommer ikke inn (vanligvis fordi du skriver inn LibreLink-passordet, som hører til en annen konto), du kommer inn men ser ingen data (ingen deler med kontoen ennå), eller dataene slutter å oppdateres. Målingene går sensor → Libre-appen → Abbotts sky → LibreLinkUp, så ved frosne data sjekker du at sensortelefonen har internett, holder Libre-appen i gang og er nær sensoren.",
      sv: "Nästan alla LibreLinkUp-problem är ett av tre: du kan inte logga in (oftast för att du skriver ditt LibreLink-lösenord, som hör till ett annat konto), du loggar in men ser inga data (ingen delar med kontot än), eller så slutar data att uppdateras. Mätvärdena går sensor → Libre-appen → Abbotts moln → LibreLinkUp, så vid frysta data kontrollerar du att sensortelefonen har internet, håller Libre-appen igång och är nära sensorn.",
      ru: "Почти любая проблема с LibreLinkUp — одна из трёх: не получается войти (обычно потому, что вы вводите пароль от LibreLink, а это другой аккаунт), вход есть, но данных нет (с этим аккаунтом пока никто не делится), или данные перестают обновляться. Показания идут так: сенсор → приложение Libre → облако Abbott → LibreLinkUp, поэтому при замерших данных проверьте, что у телефона с сенсором есть интернет, приложение Libre работает, а сенсор рядом.",
    },
    keywords: {
      es: ["librelinkup no funciona", "librelinkup no muestra datos", "librelinkup no se actualiza", "librelinkup login", "librelink vs librelinkup"],
      en: ["librelinkup not working", "librelinkup no data", "librelinkup not updating", "librelinkup login", "librelink vs librelinkup", "librelinkup app not receiving data"],
      de: ["librelinkup funktioniert nicht", "librelinkup keine daten", "librelinkup aktualisiert nicht", "librelinkup login", "librelink librelinkup unterschied"],
      fr: ["librelinkup ne fonctionne pas", "librelinkup pas de données", "librelinkup ne se met pas à jour", "librelinkup connexion", "librelink ou librelinkup"],
      it: ["librelinkup non funziona", "librelinkup nessun dato", "librelinkup non si aggiorna", "librelinkup accesso", "librelink o librelinkup"],
      fi: ["librelinkup ei toimi", "librelinkup ei näytä tietoja", "librelinkup ei päivity", "librelinkup kirjautuminen", "librelink vai librelinkup"],
      nl: ["librelinkup werkt niet", "librelinkup geen gegevens", "librelinkup geen recente gegevens", "librelinkup inloggen", "librelink of librelinkup", "librelinkup storing"],
      nb: ["librelinkup fungerer ikke", "librelinkup ingen data", "librelinkup oppdateres ikke", "librelinkup pålogging", "librelink eller librelinkup"],
      sv: ["librelinkup fungerar inte", "librelinkup inga data", "librelinkup uppdateras inte", "librelinkup inloggning", "librelink eller librelinkup"],
      ru: ["librelinkup не работает", "librelinkup нет данных", "librelinkup не обновляется", "librelinkup вход", "librelink или librelinkup"],
    },
    image: "/guides/covers/librelinkup-not-working.webp",
    imageAlt: {
      es: "Lista para LibreLinkUp: volver a iniciar sesión, aceptar la invitación, arreglar datos con retraso",
      en: "LibreLinkUp checklist: sign in again, accept the invitation, fix delayed data",
      de: "LibreLinkUp-Checkliste: neu anmelden, Einladung annehmen, verzögerte Daten beheben",
      fr: "Liste LibreLinkUp : se reconnecter, accepter l'invitation, corriger les données en retard",
      it: "Lista per LibreLinkUp: accedi di nuovo, accetta l'invito, risolvi i dati in ritardo",
      fi: "LibreLinkUp-tarkistuslista: kirjaudu uudelleen, hyväksy kutsu, korjaa viivästyneet tiedot",
      nl: "LibreLinkUp-checklist: opnieuw inloggen, uitnodiging accepteren, vertraagde gegevens oplossen",
      nb: "Sjekkliste for LibreLinkUp: logg inn på nytt, godta invitasjonen, fiks forsinkede data",
      sv: "Checklista för LibreLinkUp: logga in igen, godkänn inbjudan, åtgärda fördröjda data",
      ru: "Чек-лист LibreLinkUp: войти снова, принять приглашение, исправить задержку данных",
    },
    related: ["widgets", "family-sharing", "apple-watch", "librelinkup-alternative"],
    faq: {
      es: [
        { q: "¿Por qué no puedo iniciar sesión en LibreLinkUp?", a: "Casi siempre porque estás escribiendo la contraseña de LibreLink. LibreLink y LibreLinkUp son apps distintas con cuentas distintas. Si has probado muchas veces seguidas, espera un minuto, y acepta las condiciones nuevas si la app te las pide." },
        { q: "¿Por qué LibreLinkUp no muestra datos?", a: "Porque nadie comparte todavía con esa cuenta. En el móvil de quien lleva el sensor, abre la app de Libre, entra en Apps conectadas, añade LibreLinkUp con el email exacto de la cuenta de LibreLinkUp y acepta la invitación en LibreLinkUp." },
        { q: "¿Por qué LibreLinkUp va con retraso o se queda congelado?", a: "Casi siempre porque el móvil del sensor no sube lecturas. Necesita internet, con Libre 3 el sensor tiene que estar al alcance del Bluetooth, y la app de Libre no debe cerrarse a la fuerza ni frenarse con el Modo de bajo consumo." },
        { q: "¿Funciona Dulce si LibreLinkUp no recibe datos?", a: "No. Dulce recibe tus lecturas a través de LibreLinkUp, así que si LibreLinkUp no recibe nada, Dulce tampoco. Dulce sí te muestra hace cuánto fue la última lectura y te avisa al iniciar sesión si usas la cuenta equivocada.", link: "family-sharing" },
      ],
      en: [
        { q: "Why can't I log in to LibreLinkUp?", a: "Almost always because you're typing your LibreLink password. LibreLink and LibreLinkUp are separate apps with separate accounts. If you've tried many times in a row, wait a minute, and accept any new terms the app asks for." },
        { q: "Why does LibreLinkUp show no data?", a: "Because nobody is sharing with that account yet. On the phone of the person wearing the sensor, open the Libre app, go to Connected Apps, add LibreLinkUp with the exact email of the LibreLinkUp account and accept the invitation in LibreLinkUp." },
        { q: "Why is LibreLinkUp delayed or frozen?", a: "Almost always because the sensor phone isn't uploading. It needs internet, with Libre 3 the sensor must be within Bluetooth range, and the Libre app must not be force-quit or slowed down by Low Power Mode." },
        { q: "Does Dulce work if LibreLinkUp gets no data?", a: "No. Dulce receives your readings through LibreLinkUp, so if LibreLinkUp gets nothing, neither does Dulce. Dulce does show how long ago the last reading was and tells you at sign-in if you're using the wrong account.", link: "family-sharing" },
      ],
      de: [
        { q: "Warum kann ich mich bei LibreLinkUp nicht anmelden?", a: "Fast immer, weil du das Passwort von LibreLink eingibst. LibreLink und LibreLinkUp sind getrennte Apps mit getrennten Konten. Nach vielen Versuchen hintereinander warte eine Minute, und akzeptiere neue Bedingungen, wenn die App danach fragt." },
        { q: "Warum zeigt LibreLinkUp keine Daten?", a: "Weil noch niemand mit diesem Konto teilt. Öffne auf dem Handy der Person mit dem Sensor die Libre-App, geh zu Verbundene Apps, füge LibreLinkUp mit genau der E-Mail des LibreLinkUp-Kontos hinzu und nimm die Einladung in LibreLinkUp an." },
        { q: "Warum ist LibreLinkUp verzögert oder hängt?", a: "Fast immer, weil das Sensor-Handy keine Werte hochlädt. Es braucht Internet, beim Libre 3 muss der Sensor in Bluetooth-Reichweite sein, und die Libre-App darf weder zwangsbeendet noch vom Stromsparmodus gebremst werden." },
        { q: "Funktioniert Dulce, wenn LibreLinkUp keine Daten bekommt?", a: "Nein. Dulce bekommt deine Werte über LibreLinkUp, also bekommt Dulce nichts, wenn LibreLinkUp nichts bekommt. Dulce zeigt dir aber, wie alt der letzte Wert ist, und sagt dir bei der Anmeldung, wenn du das falsche Konto nutzt.", link: "family-sharing" },
      ],
      fr: [
        { q: "Pourquoi je n'arrive pas à me connecter à LibreLinkUp ?", a: "Presque toujours parce que tu tapes le mot de passe de LibreLink. LibreLink et LibreLinkUp sont deux apps distinctes avec des comptes distincts. Après plusieurs essais d'affilée, attends une minute, et accepte les nouvelles conditions si l'app te le demande." },
        { q: "Pourquoi LibreLinkUp n'affiche aucune donnée ?", a: "Parce que personne ne partage encore avec ce compte. Sur le téléphone de la personne qui porte le capteur, ouvre l'app Libre, va dans Applis connectées, ajoute LibreLinkUp avec l'e-mail exact du compte LibreLinkUp et accepte l'invitation dans LibreLinkUp." },
        { q: "Pourquoi LibreLinkUp est-il en retard ou figé ?", a: "Presque toujours parce que le téléphone du capteur n'envoie rien. Il lui faut Internet, avec le Libre 3 le capteur doit rester à portée Bluetooth, et l'app Libre ne doit être ni fermée de force ni ralentie par le mode Économie d'énergie." },
        { q: "Dulce fonctionne-t-il si LibreLinkUp ne reçoit rien ?", a: "Non. Dulce reçoit tes mesures via LibreLinkUp : si LibreLinkUp ne reçoit rien, Dulce non plus. Dulce t'affiche en revanche l'âge de la dernière mesure et te prévient à la connexion si tu utilises le mauvais compte.", link: "family-sharing" },
      ],
      it: [
        { q: "Perché non riesco ad accedere a LibreLinkUp?", a: "Quasi sempre perché stai scrivendo la password di LibreLink. LibreLink e LibreLinkUp sono app separate con account separati. Dopo molti tentativi di fila aspetta un minuto, e accetta le nuove condizioni se l'app te lo chiede." },
        { q: "Perché LibreLinkUp non mostra dati?", a: "Perché nessuno condivide ancora con quell'account. Sul telefono di chi porta il sensore apri l'app Libre, vai su App collegate, aggiungi LibreLinkUp con l'email esatta dell'account LibreLinkUp e accetta l'invito in LibreLinkUp." },
        { q: "Perché LibreLinkUp è in ritardo o bloccato?", a: "Quasi sempre perché il telefono del sensore non carica. Ha bisogno di Internet, con il Libre 3 il sensore deve restare nel raggio Bluetooth, e l'app Libre non deve essere chiusa a forza né rallentata dal Risparmio energetico." },
        { q: "Dulce funziona se LibreLinkUp non riceve dati?", a: "No. Dulce riceve le letture tramite LibreLinkUp, quindi se LibreLinkUp non riceve nulla non lo riceve nemmeno Dulce. Dulce però mostra da quanto risale l'ultima lettura e ti avvisa all'accesso se usi l'account sbagliato.", link: "family-sharing" },
      ],
      fi: [
        { q: "Miksi en pääse kirjautumaan LibreLinkUpiin?", a: "Lähes aina siksi, että syötät LibreLink-salasanasi. LibreLink ja LibreLinkUp ovat erillisiä sovelluksia erillisillä tileillä. Jos olet yrittänyt monta kertaa peräkkäin, odota minuutti ja hyväksy uudet ehdot, jos sovellus pyytää." },
        { q: "Miksi LibreLinkUp ei näytä tietoja?", a: "Koska kukaan ei vielä jaa sille tilille. Avaa sensoria käyttävän puhelimessa Libre-sovellus, mene kohtaan Yhdistetyt sovellukset, lisää LibreLinkUp LibreLinkUp-tilin tarkalla sähköpostiosoitteella ja hyväksy kutsu LibreLinkUpissa." },
        { q: "Miksi LibreLinkUp on myöhässä tai jumissa?", a: "Lähes aina siksi, ettei sensorin puhelin lähetä lukemia. Se tarvitsee internetin, Libre 3:lla sensorin on oltava Bluetooth-kantamalla, eikä Libre-sovellusta saa sulkea väkisin tai hidastaa virransäästötilalla." },
        { q: "Toimiiko Dulce, jos LibreLinkUp ei saa tietoja?", a: "Ei. Dulce saa lukemasi LibreLinkUpin kautta, joten jos LibreLinkUp ei saa mitään, ei Dulcekaan. Dulce näyttää kuitenkin, kuinka kauan viimeisestä lukemasta on, ja kertoo kirjautuessa, jos käytät väärää tiliä.", link: "family-sharing" },
      ],
      nl: [
        { q: "Waarom kan ik niet inloggen bij LibreLinkUp?", a: "Bijna altijd omdat je het wachtwoord van LibreLink typt. LibreLink en LibreLinkUp zijn aparte apps met aparte accounts. Heb je het vaak achter elkaar geprobeerd, wacht dan een minuut, en accepteer nieuwe voorwaarden als de app erom vraagt." },
        { q: "Waarom toont LibreLinkUp geen gegevens?", a: "Omdat niemand nog met dat account deelt. Open op de telefoon van degene met de sensor de Libre-app, ga naar Verbonden apps, voeg LibreLinkUp toe met het exacte e-mailadres van het LibreLinkUp-account en accepteer de uitnodiging in LibreLinkUp." },
        { q: "Waarom loopt LibreLinkUp achter of staat het stil?", a: "Bijna altijd omdat de telefoon met de sensor niets uploadt. Die heeft internet nodig, bij de Libre 3 moet de sensor binnen Bluetooth-bereik zijn, en de Libre-app mag niet geforceerd worden afgesloten of afgeremd door de energiebesparingsmodus." },
        { q: "Werkt Dulce als LibreLinkUp geen gegevens krijgt?", a: "Nee. Dulce krijgt je metingen via LibreLinkUp, dus als LibreLinkUp niets krijgt, krijgt Dulce ook niets. Dulce laat wel zien hoe lang geleden de laatste meting was en zegt bij het inloggen of je het verkeerde account gebruikt.", link: "family-sharing" },
      ],
      nb: [
        { q: "Hvorfor kommer jeg ikke inn i LibreLinkUp?", a: "Nesten alltid fordi du skriver inn LibreLink-passordet ditt. LibreLink og LibreLinkUp er separate apper med separate kontoer. Har du prøvd mange ganger på rad, vent et minutt, og godta eventuelle nye vilkår appen ber om." },
        { q: "Hvorfor viser ikke LibreLinkUp data?", a: "Fordi ingen deler med den kontoen ennå. Åpne Libre-appen på telefonen til den som har sensoren, gå til Tilkoblede apper, legg til LibreLinkUp med nøyaktig samme e-post som LibreLinkUp-kontoen og godta invitasjonen i LibreLinkUp." },
        { q: "Hvorfor er LibreLinkUp forsinket eller står stille?", a: "Nesten alltid fordi sensortelefonen ikke laster opp. Den trenger internett, med Libre 3 må sensoren være innenfor Bluetooth-rekkevidde, og Libre-appen må ikke tvangsavsluttes eller bremses av strømsparingsmodus." },
        { q: "Fungerer Dulce hvis LibreLinkUp ikke får data?", a: "Nei. Dulce får målingene dine via LibreLinkUp, så får ikke LibreLinkUp noe, får heller ikke Dulce det. Dulce viser likevel hvor lenge siden den siste målingen var, og sier fra ved pålogging hvis du bruker feil konto.", link: "family-sharing" },
      ],
      sv: [
        { q: "Varför kan jag inte logga in i LibreLinkUp?", a: "Nästan alltid för att du skriver ditt LibreLink-lösenord. LibreLink och LibreLinkUp är separata appar med separata konton. Om du har försökt många gånger i rad, vänta en minut och godkänn eventuella nya villkor som appen ber om." },
        { q: "Varför visar LibreLinkUp inga data?", a: "För att ingen delar med det kontot än. Öppna Libre-appen på telefonen hos den som bär sensorn, gå till Anslutna appar, lägg till LibreLinkUp med exakt samma e-post som LibreLinkUp-kontot och godkänn inbjudan i LibreLinkUp." },
        { q: "Varför är LibreLinkUp fördröjt eller fryst?", a: "Nästan alltid för att sensortelefonen inte laddar upp. Den behöver internet, med Libre 3 måste sensorn vara inom Bluetooth-räckvidd, och Libre-appen får inte tvångsavslutas eller bromsas av strömsparläge." },
        { q: "Fungerar Dulce om LibreLinkUp inte får några data?", a: "Nej. Dulce får dina mätvärden via LibreLinkUp, så om LibreLinkUp inte får något får inte Dulce det heller. Dulce visar ändå hur länge sedan det senaste mätvärdet kom och säger till vid inloggningen om du använder fel konto.", link: "family-sharing" },
      ],
      ru: [
        { q: "Почему не получается войти в LibreLinkUp?", a: "Почти всегда потому, что вы вводите пароль от LibreLink. LibreLink и LibreLinkUp — разные приложения с разными аккаунтами. Если вы пробовали много раз подряд, подождите минуту и примите новые условия, если приложение их предлагает." },
        { q: "Почему LibreLinkUp не показывает данные?", a: "Потому что с этим аккаунтом пока никто не делится. На телефоне человека с сенсором откройте приложение Libre, перейдите в «Подключённые приложения», добавьте LibreLinkUp с точной почтой аккаунта LibreLinkUp и примите приглашение в LibreLinkUp." },
        { q: "Почему LibreLinkUp запаздывает или замер?", a: "Почти всегда потому, что телефон с сенсором ничего не отправляет. Ему нужен интернет, с Libre 3 сенсор должен быть в зоне Bluetooth, а приложение Libre нельзя закрывать принудительно или тормозить режимом энергосбережения." },
        { q: "Работает ли Dulce, если LibreLinkUp не получает данных?", a: "Нет. Dulce получает показания через LibreLinkUp, поэтому если LibreLinkUp ничего не получает, Dulce тоже. Но Dulce показывает, сколько прошло с последнего показания, и при входе сообщает, если вы используете не тот аккаунт.", link: "family-sharing" },
      ],
    },
  },
  {
    id: "trends",
    category: "guide",
    author: "levan",
    datePublished: "2026-10-19",
    dateModified: "2026-12-25",
    slug: {
      es: "tendencias-glucosa-tiempo-en-rango-gmi",
      en: "glucose-trends-time-in-range-gmi",
      de: "glukose-trends-zeit-im-zielbereich-gmi",
      fr: "tendances-glycemie-temps-dans-la-cible-gmi",
      it: "andamento-glicemia-tempo-nel-range-gmi",
    },
    title: {
      es: "Tendencias en Dulce: tiempo en rango, media y GMI de tu Libre",
      en: "Trends in Dulce: time in range, average and GMI from your Libre",
      de: "Trends in Dulce: Zeit im Zielbereich, Mittelwert und GMI",
      fr: "Tendances dans Dulce : temps dans la cible, moyenne et GMI",
      it: "Andamento in Dulce: tempo nel range, media e GMI",
    },
    description: {
      es: "Cómo leer la pestaña Tendencias de Dulce: tiempo en rango de 7 a 90 días, glucosa media, GMI y el reparto por mañana, tarde y noche para ver patrones.",
      en: "How to read the Trends tab in Dulce: time in range over 7 to 90 days, average glucose, GMI, and the morning, afternoon and night split that reveals patterns.",
      de: "So liest du den Trends-Tab in Dulce: Zeit im Zielbereich über 7 bis 90 Tage, Mittelwert, GMI und die Aufteilung nach Morgen, Nachmittag und Nacht.",
      fr: "Comment lire l'onglet Tendances de Dulce : temps dans la cible sur 7 à 90 jours, glycémie moyenne, GMI et la répartition matin, après-midi et nuit.",
      it: "Come leggere la scheda Andamento di Dulce: tempo nel range da 7 a 90 giorni, glicemia media, GMI e la divisione mattina, pomeriggio e notte.",
    },
    summary: {
      es: "La pestaña Tendencias de Dulce muestra tu tiempo en rango, tu glucosa media y una HbA1c estimada (GMI) para 7, 14, 30 o 90 días, cada una comparada con el periodo anterior. Debajo, el desglose por día y por mañana, tarde y noche te enseña dónde está de verdad el problema. El GMI se calcula con la media del sensor, así que no coincidirá exactamente con la HbA1c del laboratorio.",
      en: "The Trends tab in Dulce shows your time in range, average glucose and an estimated A1C (GMI) over 7, 14, 30 or 90 days, each compared with the previous period. Below that, a breakdown by day and by morning, afternoon and night shows where the problem actually is. GMI is calculated from your sensor's average, so it won't match a lab A1C exactly.",
      de: "Der Tab Trends in Dulce zeigt deine Zeit im Zielbereich, deine Durchschnittsglukose und einen geschätzten HbA1c (GMI) für 7, 14, 30 oder 90 Tage, jeweils im Vergleich zum vorherigen Zeitraum. Darunter zeigt die Aufteilung nach Tag und nach Morgen, Nachmittag und Nacht, wo das Problem wirklich liegt. Der GMI wird aus dem Mittelwert deines Sensors berechnet und passt deshalb nicht genau zum HbA1c aus dem Labor.",
      fr: "L'onglet Tendances de Dulce affiche ton temps dans la cible, ta glycémie moyenne et une HbA1c estimée (GMI) sur 7, 14, 30 ou 90 jours, chacun comparé à la période précédente. En dessous, le détail par jour et par matin, après-midi et nuit montre où se situe vraiment le problème. Le GMI est calculé à partir de la moyenne de ton capteur, il ne correspondra donc pas exactement à l'HbA1c du laboratoire.",
      it: "La scheda Andamento di Dulce mostra il tempo nel range, la glicemia media e una HbA1c stimata (GMI) su 7, 14, 30 o 90 giorni, ciascuno confrontato con il periodo precedente. Sotto, il dettaglio per giorno e per mattina, pomeriggio e notte mostra dove sta davvero il problema. Il GMI si calcola dalla media del sensore, quindi non coinciderà esattamente con l'HbA1c di laboratorio.",
    },
    keywords: {
      es: ["tiempo en rango libre", "gmi libre", "glucosa media", "patrones de glucosa", "informe glucosa libre"],
      en: ["libre time in range", "gmi calculator", "average glucose", "glucose patterns", "cgm report"],
      de: ["zeit im zielbereich libre", "gmi", "durchschnittlicher blutzucker", "glukose muster", "cgm auswertung"],
      fr: ["temps dans la cible libre", "calcul gmi", "glycémie moyenne", "profil glycémique", "rapport capteur glycémie"],
      it: ["tempo nel range libre", "calcolo gmi", "glicemia media", "profilo glicemico", "report sensore glicemia"],
    },
    image: "/guides/home-screen.jpg",
    imageAlt: {
      es: "Dulce con la gráfica de 12 horas y el tiempo en rango",
      en: "Dulce with the 12-hour chart and time in range",
      de: "Dulce mit dem 12-Stunden-Verlauf und der Zeit im Zielbereich",
      fr: "Dulce avec la courbe sur 12 heures et le temps dans la cible",
      it: "Dulce con il grafico delle 12 ore e il tempo nel range",
    },
    related: ["time-in-range", "hba1c", "logbook", "apple-health", "gmi-vs-a1c"],
    faq: {
      es: [
        { q: "¿Qué muestra la pestaña Tendencias de Dulce?", a: "Tu tiempo en rango, tu glucosa media y una HbA1c estimada (GMI) para 7, 14, 30 o 90 días, cada una comparada con el periodo anterior, además del desglose por día y por franja del día." },
        { q: "¿Por qué la HbA1c estimada no coincide con la del análisis?", a: "Porque es el GMI, calculado a partir de la glucosa media del sensor, mientras que la HbA1c es un análisis de sangre. Es normal que no coincidan del todo.", link: "time-in-range" },
        { q: "¿Puedo cambiar el rango objetivo?", a: "Sí. En Ajustes, Rango objetivo y Objetivo de TIR. Por defecto son 70 a 180 mg/dL y un 70%, los objetivos del consenso para la mayoría de adultos." },
      ],
      en: [
        { q: "What does the Trends tab in Dulce show?", a: "Your time in range, average glucose and an estimated A1C (GMI) over 7, 14, 30 or 90 days, each compared with the previous period, plus breakdowns by day and by time of day." },
        { q: "Why doesn't the estimated A1C match my lab result?", a: "Because it's the GMI, calculated from your sensor's average glucose, while A1C is a blood test. It's normal for them not to match exactly.", link: "time-in-range" },
        { q: "Can I change the target range?", a: "Yes. In Settings, Target range and Time-in-range goal. The defaults are 70 to 180 mg/dL and 70%, the consensus targets for most adults." },
      ],
      de: [
        { q: "Was zeigt der Tab Trends in Dulce?", a: "Deine Zeit im Zielbereich, deine Durchschnittsglukose und einen geschätzten HbA1c (GMI) für 7, 14, 30 oder 90 Tage, jeweils im Vergleich zum vorherigen Zeitraum, dazu die Aufteilung nach Tag und Tageszeit." },
        { q: "Warum stimmt der geschätzte HbA1c nicht mit dem Labor überein?", a: "Weil es der GMI ist, berechnet aus der Durchschnittsglukose des Sensors, während der HbA1c ein Bluttest ist. Dass sie nicht genau übereinstimmen, ist normal.", link: "time-in-range" },
        { q: "Kann ich den Zielbereich ändern?", a: "Ja. In den Einstellungen unter Zielbereich und Ziel für Zeit im Zielbereich. Standard sind 70 bis 180 mg/dL und 70%, die Konsens-Ziele für die meisten Erwachsenen." },
      ],
      fr: [
        { q: "Que montre l'onglet Tendances de Dulce ?", a: "Ton temps dans la cible, ta glycémie moyenne et une HbA1c estimée (GMI) sur 7, 14, 30 ou 90 jours, chacun comparé à la période précédente, plus le détail par jour et par moment de la journée." },
        { q: "Pourquoi l'HbA1c estimée ne correspond-elle pas à celle du laboratoire ?", a: "Parce que c'est le GMI, calculé à partir de la glycémie moyenne du capteur, alors que l'HbA1c est une analyse de sang. Il est normal qu'elles ne coïncident pas exactement.", link: "time-in-range" },
        { q: "Puis-je modifier la plage cible ?", a: "Oui. Dans Réglages, Plage cible et Objectif de temps dans la cible. Par défaut : 70 à 180 mg/dL et 70 %, les objectifs du consensus pour la plupart des adultes." },
      ],
      it: [
        { q: "Cosa mostra la scheda Andamento di Dulce?", a: "Il tempo nel range, la glicemia media e una HbA1c stimata (GMI) su 7, 14, 30 o 90 giorni, ciascuno confrontato con il periodo precedente, più il dettaglio per giorno e per fascia oraria." },
        { q: "Perché la HbA1c stimata non coincide con quella del laboratorio?", a: "Perché è il GMI, calcolato dalla glicemia media del sensore, mentre la HbA1c è un esame del sangue. È normale che non coincidano del tutto.", link: "time-in-range" },
        { q: "Posso cambiare l'intervallo target?", a: "Sì. In Impostazioni, Intervallo target e Obiettivo tempo nel range. Di default sono 70-180 mg/dL e 70%, gli obiettivi del consenso per la maggior parte degli adulti." },
      ],
    },
  },
  {
    id: "logbook",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-19",
    dateModified: "2026-12-23",
    slug: {
      es: "diario-de-diabetes-hidratos-e-insulina",
      en: "diabetes-logbook-carbs-and-insulin",
      de: "diabetes-tagebuch-kohlenhydrate-und-insulin",
      fr: "carnet-diabete-glucides-insuline",
      it: "diario-diabete-carboidrati-insulina",
    },
    title: {
      es: "Diario de diabetes: apunta hidratos e insulina junto a tu Libre",
      en: "Diabetes logbook: log carbs and insulin next to your Libre",
      de: "Diabetes-Tagebuch: Kohlenhydrate und Insulin neben deinem Libre",
      fr: "Carnet de diabète : noter glucides et insuline avec ton Libre",
      it: "Diario del diabete: registra carboidrati e insulina con il Libre",
    },
    description: {
      es: "Cómo registrar hidratos, insulina y glucosa capilar en segundos en el Diario de Dulce y verlos en una sola línea de tiempo con las lecturas del sensor.",
      en: "How to log carbs, insulin and fingerstick glucose in seconds in the Dulce Logbook and see them on one timeline with your sensor readings.",
      de: "So trägst du Kohlenhydrate, Insulin und blutige Messungen in Sekunden ins Dulce-Tagebuch ein und siehst sie auf einer Zeitleiste mit den Sensorwerten.",
      fr: "Comment noter glucides, insuline et glycémie capillaire en quelques secondes dans le Journal de Dulce et les voir sur la même chronologie que ton capteur.",
      it: "Come registrare carboidrati, insulina e glicemia capillare in pochi secondi nel Diario di Dulce e vederli sulla stessa linea del tempo del sensore.",
    },
    summary: {
      es: "El Diario de Dulce te deja apuntar hidratos, insulina (bolo o basal, por separado) y glucosa capilar en segundos, desde la pestaña Diario o con los botones de hidratos e insulina de la pantalla principal. Cada apunte aparece en la misma línea de tiempo que tus lecturas del sensor, así que cada subida tiene su motivo al lado. El Diario es gratis; Dulce Pro solo hace falta para leer datos de Apple Salud.",
      en: "Dulce's Logbook lets you record carbs, insulin (bolus or basal, kept apart) and fingerstick glucose in seconds, from the Logbook tab or the Carbs and Insulin buttons on the home screen. Every entry sits on the same timeline as your sensor readings, so a spike has its reason right next to it. The Logbook is free; Dulce Pro is only needed to read data from Apple Health.",
      de: "Im Logbuch von Dulce trägst du Kohlenhydrate, Insulin (Bolus und Basal getrennt) und Blutzucker aus dem Finger in Sekunden ein, über den Tab Logbuch oder die Knöpfe für Kohlenhydrate und Insulin auf dem Startbildschirm. Jeder Eintrag steht auf derselben Zeitachse wie deine Sensorwerte, so hat jeder Anstieg seinen Grund gleich daneben. Das Logbuch ist kostenlos; Dulce Pro brauchst du nur, um Daten aus Apple Health zu lesen.",
      fr: "Le Journal de Dulce te permet de noter glucides, insuline (bolus et basale séparés) et glycémie capillaire en quelques secondes, depuis l'onglet Journal ou les boutons glucides et insuline de l'écran principal. Chaque entrée apparaît sur la même ligne de temps que tes mesures du capteur, donc chaque pic a sa raison juste à côté. Le Journal est gratuit ; Dulce Pro n'est nécessaire que pour lire les données d'Apple Santé.",
      it: "Il Diario di Dulce ti fa registrare carboidrati, insulina (bolo e basale separati) e glicemia capillare in pochi secondi, dalla scheda Diario o con i pulsanti carboidrati e insulina della schermata principale. Ogni voce compare sulla stessa linea del tempo delle letture del sensore, così ogni picco ha il suo motivo accanto. Il Diario è gratuito; Dulce Pro serve solo per leggere i dati di Salute di Apple.",
    },
    keywords: {
      es: ["diario diabetes app", "app diabetes tipo 1", "registro insulina app", "contar hidratos app", "diario glucosa"],
      en: ["diabetes logbook app", "insulin log app", "carb tracker diabetes", "type 1 diabetes app", "blood sugar log"],
      de: ["diabetes tagebuch app", "insulin tagebuch", "kohlenhydrate app diabetes", "diabetes app", "blutzucker tagebuch"],
      fr: ["carnet diabète app", "app carnet glycémie", "noter insuline app", "compter glucides diabète", "app diabète type 1"],
      it: ["diario diabete app", "app diario glicemia", "registrare insulina app", "contare carboidrati diabete", "app diabete tipo 1"],
    },
    image: "/guides/logbook.jpg",
    imageAlt: {
      es: "Diario de Dulce con registros de insulina e hidratos y el panel para añadir 5,5 u",
      en: "Dulce Logbook with insulin and carb entries and the add-entry sheet at 5.5 u",
      de: "Dulce-Tagebuch mit Insulin- und Kohlenhydrat-Einträgen und dem Eingabefeld mit 5,5 IE",
      fr: "Journal de Dulce avec des entrées d'insuline et de glucides et la fiche d'ajout à 5,5 U",
      it: "Diario di Dulce con voci di insulina e carboidrati e la scheda di inserimento a 5,5 U",
    },
    related: ["trends", "apple-health", "time-in-range"],
    faq: {
      es: [
        { q: "¿Necesito Dulce Pro para el Diario?", a: "No. El Diario y la pestaña Tendencias están en la versión gratuita. Pro solo hace falta para leer datos de Apple Salud." },
        { q: "¿Puedo separar bolo y basal?", a: "Sí. Al apuntar insulina eliges si es bolo o basal, y lo ves así en el Diario." },
        { q: "¿Y si uso mmol/L?", a: "La glucosa manual se escribe en la unidad que tengas elegida en Ajustes, mg/dL o mmol/L." },
      ],
      en: [
        { q: "Do I need Dulce Pro for the Logbook?", a: "No. The Logbook and the Trends tab are in the free version. You only need Pro to read data from Apple Health." },
        { q: "Can I keep bolus and basal apart?", a: "Yes. When you log insulin you choose bolus or basal, and it shows that way in the Logbook." },
        { q: "What if I use mmol/L?", a: "Manual glucose is entered in whichever unit you chose in Settings, mg/dL or mmol/L." },
      ],
      de: [
        { q: "Brauche ich Dulce Pro für das Logbuch?", a: "Nein. Logbuch und Trends sind in der kostenlosen Version enthalten. Pro brauchst du nur, um Daten aus Apple Health zu lesen." },
        { q: "Kann ich Bolus und Basal trennen?", a: "Ja. Beim Eintragen von Insulin wählst du Bolus oder Basal, und so steht es dann im Logbuch." },
        { q: "Und wenn ich mmol/L nutze?", a: "Manuelle Glukose gibst du in der Einheit ein, die du in den Einstellungen gewählt hast, mg/dL oder mmol/L." },
      ],
      fr: [
        { q: "Faut-il Dulce Pro pour le Journal ?", a: "Non. Le Journal et l'onglet Tendances font partie de la version gratuite. Pro n'est nécessaire que pour lire les données d'Apple Santé." },
        { q: "Puis-je séparer bolus et basale ?", a: "Oui. Quand tu notes de l'insuline, tu choisis bolus ou basale, et elle apparaît ainsi dans le Journal." },
        { q: "Et si j'utilise les mmol/L ?", a: "La glycémie manuelle se saisit dans l'unité choisie dans les Réglages, mg/dL ou mmol/L." },
      ],
      it: [
        { q: "Serve Dulce Pro per il Diario?", a: "No. Il Diario e la scheda Andamento sono nella versione gratuita. Pro serve solo per leggere i dati di Salute di Apple." },
        { q: "Posso separare bolo e basale?", a: "Sì. Quando registri l'insulina scegli bolo o basale, e compare così nel Diario." },
        { q: "E se uso i mmol/L?", a: "La glicemia manuale si inserisce nell'unità scelta in Impostazioni, mg/dL o mmol/L." },
      ],
    },
  },
  {
    id: "apple-health",
    category: "guide",
    author: "levan",
    datePublished: "2026-10-19",
    dateModified: "2026-12-23",
    slug: {
      es: "freestyle-libre-y-apple-salud",
      en: "freestyle-libre-and-apple-health",
      de: "freestyle-libre-und-apple-health",
      fr: "freestyle-libre-et-apple-sante",
      it: "freestyle-libre-e-salute-di-apple",
    },
    title: {
      es: "Libre 3 y Apple Salud: lleva tu glucosa a la app Salud",
      en: "Libre 3 and Apple Health: get your readings into Health",
      de: "Libre 3 und Apple Health: Blutzucker in Health bringen",
      fr: "Libre 3 et Apple Santé : ta glycémie dans l'app Santé",
      it: "Libre 3 e Apple Salute: la glicemia nell'app Salute",
    },
    description: {
      es: "Cómo guardar las lecturas de FreeStyle Libre 2, Libre 3 y Libre 3 Plus en Apple Salud con Dulce, gratis en iPhone, y ver insulina y entrenamientos.",
      en: "How to get FreeStyle Libre 2, Libre 3 and Libre 3 Plus readings into Apple Health with Dulce, free on iPhone, and see insulin, carbs and workouts.",
      de: "So speicherst du Werte von FreeStyle Libre 2, Libre 3 und Libre 3 Plus mit Dulce in Apple Health, kostenlos auf dem iPhone, samt Insulin und Trainings.",
      fr: "Comment enregistrer les mesures FreeStyle Libre 2, Libre 3 et Libre 3 Plus dans Apple Santé avec Dulce, gratuitement sur iPhone, et voir tes entraînements.",
      it: "Come salvare le letture di FreeStyle Libre 2, Libre 3 e Libre 3 Plus in Apple Salute con Dulce, gratis su iPhone, e vedere insulina e allenamenti.",
    },
    summary: {
      es: "Sí, las lecturas de FreeStyle Libre 2, Libre 3 y Libre 3 Plus pueden guardarse en Apple Salud. Dulce las lee a través de LibreLinkUp y guarda la glucosa de tu sensor en Apple Salud cada 5 minutos, gratis en iPhone. También puede leer de allí insulina, carbohidratos y entrenamientos, pero no muestra la glucosa que guardan otras apps.",
      en: "Yes, FreeStyle Libre 2, Libre 3 and Libre 3 Plus readings can go into Apple Health. Dulce reads them through LibreLinkUp and saves your sensor glucose to Apple Health every 5 minutes, free on iPhone. It can also read insulin, carbs and workouts from Health, but it doesn't show glucose saved there by other apps.",
      de: "Ja, die Werte von FreeStyle Libre 2, Libre 3 und Libre 3 Plus lassen sich in Apple Health speichern. Dulce liest sie über LibreLinkUp und speichert deine Sensor-Glukose alle 5 Minuten in Apple Health, auf dem iPhone kostenlos. Dulce kann dort auch Insulin, Kohlenhydrate und Trainings lesen, zeigt aber keinen Blutzucker an, den andere Apps dort speichern.",
      fr: "Oui, les mesures des FreeStyle Libre 2, Libre 3 et Libre 3 Plus peuvent aller dans Apple Santé. Dulce les lit via LibreLinkUp et enregistre la glycémie de ton capteur dans Apple Santé toutes les 5 minutes, gratuitement sur iPhone. Dulce peut aussi y lire insuline, glucides et entraînements, mais n'affiche pas la glycémie enregistrée par d'autres apps.",
      it: "Sì, le letture di FreeStyle Libre 2, Libre 3 e Libre 3 Plus possono finire in Apple Salute. Dulce le legge tramite LibreLinkUp e salva la glicemia del sensore in Apple Salute ogni 5 minuti, gratis su iPhone. Può anche leggere da lì insulina, carboidrati e allenamenti, ma non mostra la glicemia salvata da altre app.",
    },
    keywords: {
      es: ["libre apple salud", "freestyle libre apple health", "glucosa apple salud", "libre 3 apple health", "insulina apple salud"],
      en: ["freestyle libre apple health", "libre 3 apple health", "glucose apple health", "librelinkup apple health", "insulin apple health", "libre 3 plus apple health", "libre apple health"],
      de: ["libre apple health", "freestyle libre apple health", "blutzucker apple health", "libre 3 apple health", "insulin apple health"],
      fr: ["freestyle libre apple santé", "libre 3 apple santé", "glycémie apple santé", "librelinkup apple santé", "insuline apple santé"],
      it: ["freestyle libre salute apple", "libre 3 app salute", "glicemia app salute iphone", "librelinkup salute apple", "insulina app salute"],
    },
    image: "/guides/covers/apple-health.webp",
    imageAlt: {
      es: "iPhone con Dulce y la glucosa del sensor, junto al título de la guía de Apple Salud",
      en: "iPhone with Dulce showing sensor glucose, next to the Apple Health guide title",
      de: "iPhone mit Dulce und Sensor-Glukose neben dem Titel der Anleitung zu Apple Health",
      fr: "iPhone avec Dulce et la glycémie du capteur, à côté du titre du guide Apple Santé",
      it: "iPhone con Dulce e la glicemia del sensore, accanto al titolo della guida ad Apple Salute",
    },
    related: ["logbook", "trends", "apple-watch"],
    faq: {
      es: [
        { q: "¿Necesito Apple Salud para usar Dulce?", a: "No. Dulce recibe tu glucosa del sensor conectado, por ejemplo a través de LibreLinkUp. Apple Salud es opcional. Guarda una copia de tus lecturas y añade insulina, carbohidratos y entrenamientos de otras apps." },
        { q: "¿Dulce envía mi glucosa a Apple Salud?", a: "Sí, en el iPhone, si activas Glucosa en Ajustes, dentro de Apple Salud. Dulce guarda allí la glucosa de tu sensor cada 5 minutos. Nunca escribe insulina, carbohidratos ni entrenamientos." },
        { q: "¿Los datos de Apple Salud salen en la Live Activity y el Apple Watch?", a: "El número de glucosa viene siempre de tu sensor. La insulina, los carbohidratos y los entrenamientos de Salud aparecen en el Diario, y el diseño Pulse de la Actividad en vivo también puede mostrar en su gráfica anotaciones del Diario y entrenamientos." },
      ],
      en: [
        { q: "Do I need Apple Health to use Dulce?", a: "No. Dulce gets your glucose from your connected sensor, for example through LibreLinkUp. Apple Health is optional. It keeps a copy of your readings and adds insulin, carbs and workouts from other apps." },
        { q: "Does Dulce send my glucose to Apple Health?", a: "Yes, on iPhone, if you turn on Glucose in Settings, then Apple Health. Dulce saves your sensor glucose there every 5 minutes. It never writes insulin, carbs or workouts." },
        { q: "Does Apple Health data show on the Live Activity and Apple Watch?", a: "The glucose number always comes from your sensor. Insulin, carbs and workouts from Health show in the Logbook, and the Pulse Live Activity design can also show logbook entries and workouts on its chart." },
      ],
      de: [
        { q: "Brauche ich Apple Health, um Dulce zu nutzen?", a: "Nein. Dulce bekommt deinen Blutzucker vom verbundenen Sensor, zum Beispiel über LibreLinkUp. Apple Health ist optional. Es bewahrt eine Kopie deiner Werte auf und ergänzt Insulin, Kohlenhydrate und Trainings aus anderen Apps." },
        { q: "Schickt Dulce meinen Zucker an Apple Health?", a: "Ja, auf dem iPhone, wenn du in den Einstellungen unter Apple Health Glukose einschaltest. Dulce speichert dort alle 5 Minuten deine Sensor-Glukose. Insulin, Kohlenhydrate oder Trainings schreibt Dulce nie." },
        { q: "Erscheinen Apple Health Daten in der Live-Aktivität und auf der Apple Watch?", a: "Der Glukosewert kommt immer von deinem Sensor. Insulin, Kohlenhydrate und Trainings aus Health erscheinen im Logbuch, und das Live-Aktivität-Design Pulse kann in seinem Diagramm auch Logbuch-Einträge und Trainings zeigen." },
      ],
      fr: [
        { q: "Faut-il Apple Santé pour utiliser Dulce ?", a: "Non. Dulce reçoit ta glycémie du capteur connecté, par exemple via LibreLinkUp. Apple Santé est facultatif. Il garde une copie de tes mesures et ajoute l'insuline, les glucides et les entraînements d'autres apps." },
        { q: "Dulce envoie-t-il ma glycémie à Apple Santé ?", a: "Oui, sur iPhone, si tu actives Glycémie dans Réglages, puis Apple Santé. Dulce y enregistre la glycémie de ton capteur toutes les 5 minutes. Dulce n'y écrit jamais d'insuline, de glucides ni d'entraînements." },
        { q: "Les données d'Apple Santé apparaissent-elles dans l'Activité en direct et sur l'Apple Watch ?", a: "Le chiffre de glycémie vient toujours de ton capteur. L'insuline, les glucides et les entraînements de Santé apparaissent dans le Journal, et le style Pulse de l'Activité en direct peut aussi afficher les entrées du Journal et les entraînements sur son graphique." },
      ],
      it: [
        { q: "Serve Salute di Apple per usare Dulce?", a: "No. Dulce riceve la glicemia dal sensore collegato, per esempio tramite LibreLinkUp. Apple Salute è facoltativa. Conserva una copia delle tue letture e aggiunge insulina, carboidrati e allenamenti di altre app." },
        { q: "Dulce invia la mia glicemia a Salute di Apple?", a: "Sì, su iPhone, se attivi Glicemia in Impostazioni, alla voce Apple Salute. Dulce salva lì la glicemia del sensore ogni 5 minuti. Non scrive mai insulina, carboidrati o allenamenti." },
        { q: "I dati di Salute compaiono nell'Attività in tempo reale e su Apple Watch?", a: "Il numero della glicemia arriva sempre dal sensore. Insulina, carboidrati e allenamenti di Salute compaiono nel Diario, e lo stile Pulse dell'Attività in tempo reale può mostrare sul grafico anche le voci del Diario e gli allenamenti." },
      ],
    },
  },
  {
    id: "child-glucose",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-22",
    dateModified: "2026-12-23",
    slug: {
      es: "ver-glucosa-de-mi-hijo-en-el-iphone",
      en: "monitor-child-glucose-on-iphone",
      de: "blutzucker-vom-kind-auf-dem-iphone-sehen",
      fr: "voir-glycemie-de-mon-enfant-sur-iphone",
      it: "vedere-glicemia-di-mio-figlio-su-iphone",
      fi: "lapsen-verensokeri-iphonessa",
      nb: "folge-barnets-blodsukker-iphone",
      nl: "glucose-van-je-kind-volgen-iphone",
      sv: "folja-barnets-blodsocker-iphone",
    },
    title: {
      es: "Cómo ver la glucosa de tu hijo en tu iPhone",
      en: "How to see your child's glucose on your iPhone",
      de: "Den Blutzucker deines Kindes auf dem iPhone sehen",
      fr: "Comment voir la glycémie de ton enfant sur ton iPhone",
      it: "Come vedere la glicemia di tuo figlio sul tuo iPhone",
      fi: "Lapsen verensokerin seuranta omassa iPhonessa",
      nb: "Følge barnets blodsukker på iPhone med Libre",
      nl: "Glucose van je kind volgen op je iPhone: zo werkt het",
      sv: "Följ ditt barns blodsocker på din iPhone",
    },
    description: {
      es: "Para padres y cuidadores: sigue la glucosa del FreeStyle Libre de tu hijo o de tu padre en tu iPhone, con avisos, pantalla de bloqueo y mensajes de un toque.",
      en: "For parents and caregivers: follow your child's or parent's FreeStyle Libre glucose on your iPhone, with alerts, the Lock Screen and one-tap check-in messages.",
      de: "Für Eltern und Angehörige: Verfolge den FreeStyle Libre Wert deines Kindes oder Elternteils auf dem iPhone, mit Warnungen, Sperrbildschirm und Nachrichten.",
      fr: "Parents et aidants : suis la glycémie FreeStyle Libre de ton enfant ou de ton parent sur ton iPhone, avec alertes, écran verrouillé et messages en un geste.",
      it: "Genitori e caregiver: segui la glicemia del FreeStyle Libre di tuo figlio o di un genitore sul tuo iPhone, con avvisi, schermata di blocco e messaggi.",
      fi: "Vanhemmille ja läheisille: seuraa lapsesi tai vanhempasi FreeStyle Libre -glukoosia omasta iPhonestasi, lukitusnäytöllä, hälytyksillä ja pikaviesteillä.",
      nb: "For foreldre og pårørende: følg glukosen fra FreeStyle Libre til barnet ditt på din egen iPhone, med alarmer, låseskjerm og korte meldinger med ett trykk.",
      nl: "Voor ouders en mantelzorgers: volg de FreeStyle Libre-glucose van je kind of ouder op je iPhone, met alarmen, het toegangsscherm en korte berichten.",
      sv: "För föräldrar och anhöriga: följ ditt barns eller din förälders FreeStyle Libre på din iPhone, med larm, låsskärmen och korta meddelanden med ett tryck.",
    },
    summary: {
      es: "Puedes ver la glucosa del FreeStyle Libre de tu hijo en tu propio iPhone, también en la pantalla de bloqueo, con avisos de bajadas y subidas y sin desbloquear el móvil. O tu hijo te invita como seguidor desde Dulce, o tú inicias sesión en Dulce con la cuenta de LibreLinkUp con la que ya comparte. Su móvil tiene que seguir leyendo el sensor con la app de Libre y tener internet, porque así salen las lecturas del sensor.",
      en: "You can see your child's FreeStyle Libre glucose on your own iPhone, Lock Screen included, with low and high alerts and without unlocking your phone. Either your child invites you as a follower from Dulce, or you sign in to Dulce with the LibreLinkUp account they already share with. Their phone has to keep the Libre app reading the sensor and stay online, because that is how readings leave the sensor.",
      de: "Du kannst den FreeStyle Libre Wert deines Kindes auf deinem eigenen iPhone sehen, auch auf dem Sperrbildschirm, mit Warnungen bei niedrigen und hohen Werten und ohne das Handy zu entsperren. Entweder lädt dein Kind dich in Dulce als Follower ein, oder du meldest dich in Dulce mit dem LibreLinkUp-Konto an, mit dem es schon teilt. Sein Handy muss mit der Libre-App den Sensor weiter auslesen und online sein, denn nur so verlassen die Werte den Sensor.",
      fr: "Tu peux voir la glycémie FreeStyle Libre de ton enfant sur ton propre iPhone, écran verrouillé compris, avec des alertes d'hypo et d'hyper et sans déverrouiller ton téléphone. Soit ton enfant t'invite comme abonné depuis Dulce, soit tu te connectes à Dulce avec le compte LibreLinkUp avec lequel il partage déjà. Son téléphone doit continuer à lire le capteur avec l'app Libre et rester connecté, car c'est ainsi que les mesures quittent le capteur.",
      it: "Puoi vedere la glicemia del FreeStyle Libre di tuo figlio sul tuo iPhone, anche sulla schermata di blocco, con avvisi di ipo e iper e senza sbloccare il telefono. O tuo figlio ti invita come follower da Dulce, oppure accedi a Dulce con l'account LibreLinkUp con cui già condivide. Il suo telefono deve continuare a leggere il sensore con l'app Libre ed essere connesso, perché è così che le letture lasciano il sensore.",
      fi: "Näet lapsesi FreeStyle Libre -glukoosin omassa iPhonessasi, myös lukitusnäytöllä, ja saat matalan ja korkean hälytykset avaamatta puhelinta. Joko lapsi kutsuu sinut seuraajaksi Dulcesta, tai kirjaudut Dulceen sillä LibreLinkUp-tilillä, jolle hän jo jakaa lukemansa. Hänen puhelimensa Libre-sovelluksen on luettava sensoria ja puhelimen on oltava yhteydessä internetiin, koska lukemat lähtevät eteenpäin sen kautta.",
      nb: "Du kan se glukosen fra barnets FreeStyle Libre på din egen iPhone, også på låseskjermen, med alarmer for lav og høy og uten å låse opp telefonen. Enten inviterer barnet deg som følger fra Dulce, eller så logger du på Dulce med LibreLinkUp-kontoen de allerede deler med. Telefonen deres må ha Libre-appen som leser sensoren og være på nett, for det er slik målingene kommer videre fra sensoren.",
      nl: "Je kunt de FreeStyle Libre-glucose van je kind op je eigen iPhone volgen, ook op het toegangsscherm, met alarmen voor laag en hoog en zonder je telefoon te ontgrendelen. Je kind nodigt je vanuit Dulce uit als volger, of je logt in Dulce in met het LibreLinkUp-account waarmee al wordt gedeeld. De Libre-app op de telefoon van je kind moet de sensor blijven uitlezen en online zijn, want zo verlaten de metingen de sensor.",
      sv: "Du kan se glukosen från ditt barns FreeStyle Libre på din egen iPhone, även på låsskärmen, med larm för lågt och högt och utan att låsa upp telefonen. Antingen bjuder barnet in dig som följare från Dulce, eller så loggar du in i Dulce med det LibreLinkUp-konto som barnet redan delar med. Barnets telefon måste ha Libre-appen igång mot sensorn och vara uppkopplad, för det är så mätvärdena kommer ut från sensorn.",
    },
    keywords: {
      es: ["ver glucosa de mi hijo", "seguir glucosa hijo", "controlar glucosa hijo a distancia", "app diabetes padres", "libre seguir a mi hijo"],
      en: ["monitor child glucose remotely", "see my child's blood sugar on iphone", "follow child libre", "diabetes app for parents", "caregiver glucose app"],
      de: ["blutzucker kind überwachen", "blutzucker kind handy", "libre kind folgen", "diabetes app eltern", "blutzucker eltern überwachen"],
      fr: ["voir glycémie de mon enfant", "suivre glycémie enfant à distance", "app diabète parents", "glycémie enfant iphone", "aidant diabète app"],
      it: ["vedere glicemia di mio figlio", "monitorare glicemia figlio a distanza", "app diabete genitori", "glicemia bambino iphone", "app glicemia caregiver"],
      fi: ["lapsen verensokerin seuranta", "lapsen verensokeri puhelimeen", "lapsen glukoosi iphone", "libre lapsen seuranta", "diabetes sovellus vanhemmille"],
      nb: ["følge barnets blodsukker", "se barnets blodsukker på iphone", "følge barn med libre", "diabetes app for foreldre", "barn diabetes type 1 app"],
      nl: ["glucose kind volgen", "bloedsuiker kind op afstand volgen", "libre kind volgen", "app voor ouders diabetes type 1", "glucose volgen mantelzorger", "bloedsuiker van mijn kind op iphone"],
      sv: ["följa barnets blodsocker", "se barnets blodsocker på iphone", "följa barn libre", "diabetes app för föräldrar", "app för anhöriga diabetes", "barn diabetes typ 1 app"],
    },
    image: "/guides/family-followers.jpg",
    imageAlt: {
      es: "Pantalla Tus seguidores de Dulce con un mensaje de la familia y el botón Estoy bien",
      en: "Dulce Your followers screen with a family message and the I'm OK button",
      de: "Follower-Bildschirm von Dulce mit einer Nachricht aus der Familie und der Antwort-Schaltfläche",
      fr: "Écran Tes abonnés de Dulce avec un message de la famille et le bouton Ça va",
      it: "Schermata I tuoi follower di Dulce con un messaggio della famiglia e il pulsante Sto bene",
      fi: "Dulcen Seuraajasi-näyttö, jossa on perheen viesti ja painike vastausta varten",
      nb: "Skjermen Følgerne dine i Dulce med en melding fra familien og knappen Jeg har det bra",
      nl: "Scherm met volgers in Dulce met een bericht van familie en de knop Het gaat goed",
      sv: "Dulces skärm för följare med ett meddelande från familjen och knappen Jag mår bra",
    },
    related: ["family-sharing", "alerts", "lock-screen"],
    faq: {
      es: [
        { q: "¿Puedo ver la glucosa de mi hijo en la pantalla de bloqueo de mi iPhone?", a: "Sí. Con Dulce, la glucosa del FreeStyle Libre de tu hijo aparece en tu pantalla de bloqueo con una Live Activity, junto con avisos de bajadas y subidas, sin desbloquear el móvil. Tu hijo te invita como seguidor desde Dulce, o tú inicias sesión en Dulce con la cuenta de LibreLinkUp con la que ya comparte." },
        { q: "¿Mi hijo necesita un iPhone?", a: "Necesita un móvil con la app de Libre que lea su sensor y tenga internet. Para invitarte, ese móvil necesita también Dulce, que está para iPhone y Android. Si solo comparte con tu cuenta de LibreLinkUp, no necesita Dulce: tú abres Dulce en tu iPhone con esa cuenta." },
        { q: "¿Cuánto cuesta seguir a alguien?", a: "Nada para el seguidor. Compartir es una función de Dulce Pro para quien lleva el sensor, con 14 días de prueba gratis, y no tiene límite de seguidores." },
        { q: "¿Sirve para cuidar a un padre o una madre mayor?", a: "Sí. Si su app de Libre comparte con tu cuenta de LibreLinkUp, inicias sesión en Dulce con ella y no tiene que instalar nada más en su móvil." },
      ],
      en: [
        { q: "Can I monitor my child's glucose on my iPhone Lock Screen?", a: "Yes. With Dulce, your child's FreeStyle Libre glucose shows on your Lock Screen as a Live Activity, with low and high alerts, without unlocking your phone. Your child invites you as a follower from Dulce, or you sign in to Dulce with the LibreLinkUp account they already share with." },
        { q: "Does my child need an iPhone?", a: "They need a phone with the Libre app reading their sensor and an internet connection. To invite you, that phone also needs Dulce, which is available for iPhone and Android. If it only shares with your LibreLinkUp account, it doesn't need Dulce: you open Dulce on your iPhone with that account." },
        { q: "How much does it cost to follow someone?", a: "Nothing for the follower. Sharing is a Dulce Pro feature for the person wearing the sensor, with a 14-day free trial, and has no limit on followers." },
        { q: "Does it work for caring for an older parent?", a: "Yes. If their Libre app shares with your LibreLinkUp account, you sign in to Dulce with it and they don't have to install anything else on their phone." },
      ],
      de: [
        { q: "Kann ich den Zucker meines Kindes auf meinem iPhone-Sperrbildschirm sehen?", a: "Ja. Mit Dulce erscheint der FreeStyle Libre Wert deines Kindes als Live-Aktivität auf deinem Sperrbildschirm, mit Warnungen bei niedrigen und hohen Werten, ohne dass du das Handy entsperrst. Dein Kind lädt dich in Dulce als Follower ein, oder du meldest dich in Dulce mit dem LibreLinkUp-Konto an, mit dem es schon teilt." },
        { q: "Braucht mein Kind ein iPhone?", a: "Es braucht ein Handy mit der Libre-App, die den Sensor ausliest, und Internet. Um dich einzuladen, braucht dieses Handy auch Dulce, das es für iPhone und Android gibt. Teilt es nur mit deinem LibreLinkUp-Konto, braucht es Dulce nicht: Dann öffnest du Dulce auf deinem iPhone mit diesem Konto." },
        { q: "Was kostet es, jemandem zu folgen?", a: "Für Follower nichts. Teilen ist eine Dulce Pro Funktion für die Person mit dem Sensor, mit 14 Tagen Gratis-Test, und erlaubt beliebig viele Follower." },
        { q: "Funktioniert das auch für ältere Eltern?", a: "Ja. Wenn ihre Libre-App mit deinem LibreLinkUp-Konto teilt, meldest du dich damit in Dulce an, und sie müssen nichts weiter auf ihrem Handy installieren." },
      ],
      fr: [
        { q: "Puis-je suivre la glycémie de mon enfant sur l'écran verrouillé de mon iPhone ?", a: "Oui. Avec Dulce, la glycémie FreeStyle Libre de ton enfant s'affiche sur ton écran verrouillé en Activité en direct, avec des alertes d'hypo et d'hyper, sans déverrouiller ton téléphone. Ton enfant t'invite comme abonné depuis Dulce, ou tu te connectes à Dulce avec le compte LibreLinkUp avec lequel il partage déjà." },
        { q: "Mon enfant a-t-il besoin d'un iPhone ?", a: "Il lui faut un téléphone avec l'app Libre qui lit son capteur et une connexion Internet. Pour t'inviter, il faut aussi Dulce sur ce téléphone, disponible sur iPhone et Android. S'il partage seulement avec ton compte LibreLinkUp, Dulce n'y est pas nécessaire : tu ouvres Dulce sur ton iPhone avec ce compte." },
        { q: "Combien coûte le fait de suivre quelqu'un ?", a: "Rien pour l'abonné. Le partage est une fonction de Dulce Pro pour la personne qui porte le capteur, avec 14 jours d'essai gratuit, et sans limite d'abonnés." },
        { q: "Est-ce que ça marche pour veiller sur un parent âgé ?", a: "Oui. Si son app Libre partage avec ton compte LibreLinkUp, tu te connectes à Dulce avec ce compte et il n'a rien d'autre à installer sur son téléphone." },
      ],
      it: [
        { q: "Posso seguire la glicemia di mio figlio sulla schermata di blocco del mio iPhone?", a: "Sì. Con Dulce la glicemia del FreeStyle Libre di tuo figlio compare sulla tua schermata di blocco come Attività in tempo reale, con avvisi di ipo e iper, senza sbloccare il telefono. Tuo figlio ti invita come follower da Dulce, oppure accedi a Dulce con l'account LibreLinkUp con cui già condivide." },
        { q: "Mio figlio ha bisogno di un iPhone?", a: "Gli serve un telefono con l'app Libre che legge il sensore e una connessione a Internet. Per invitarti serve anche Dulce su quel telefono, disponibile per iPhone e Android. Se condivide solo con il tuo account LibreLinkUp, Dulce lì non serve: apri Dulce sul tuo iPhone con quell'account." },
        { q: "Quanto costa seguire qualcuno?", a: "Niente per il follower. La condivisione è una funzione di Dulce Pro per chi porta il sensore, con 14 giorni di prova gratuita, e senza limite di follower." },
        { q: "Funziona anche per un genitore anziano?", a: "Sì. Se la sua app Libre condivide con il tuo account LibreLinkUp, accedi a Dulce con quell'account e lui non deve installare nient'altro sul telefono." },
      ],
      fi: [
        { q: "Voinko seurata lapseni glukoosia iPhonen lukitusnäytöltä?", a: "Kyllä. Dulcen avulla lapsesi FreeStyle Libre -glukoosi näkyy lukitusnäytölläsi Live Activitynä, ja saat matalan ja korkean hälytykset avaamatta puhelinta. Lapsi kutsuu sinut seuraajaksi Dulcesta, tai kirjaudut Dulceen sillä LibreLinkUp-tilillä, jolle hän jo jakaa lukemansa." },
        { q: "Tarvitseeko lapseni iPhonen?", a: "Hän tarvitsee puhelimen, jossa Libre-sovellus lukee sensoria ja jossa on internetyhteys. Jotta hän voi itse kutsua sinut, puhelimessa on oltava myös Dulce. Jos puhelin vain jakaa lukemat LibreLinkUp-tilillesi, hän ei tarvitse Dulcea, vaan avaat sen omassa iPhonessasi sillä tilillä." },
        { q: "Mitä seuraaminen maksaa?", a: "Seuraajalle ei mitään. Jakaminen on Dulce Pro -ominaisuus sille, jolla sensori on. Siihen kuuluu 14 päivän ilmainen kokeilu, eikä seuraajien määrällä ole rajaa." },
        { q: "Sopiiko tämä iäkkään vanhemman seuraamiseen?", a: "Kyllä. Jos hänen Libre-sovelluksensa jakaa lukemat LibreLinkUp-tilillesi, kirjaudut Dulceen sillä tilillä, eikä hänen tarvitse asentaa puhelimeensa mitään muuta." },
      ],
      nb: [
        { q: "Kan jeg følge barnets glukose på låseskjermen på iPhonen min?", a: "Ja. Med Dulce vises glukosen fra barnets FreeStyle Libre på låseskjermen din som en Live-aktivitet, med alarmer for lav og høy, uten at du låser opp telefonen. Barnet inviterer deg som følger fra Dulce, eller du logger på Dulce med LibreLinkUp-kontoen de allerede deler med." },
        { q: "Må barnet ha iPhone?", a: "Barnet trenger en telefon med Libre-appen som leser sensoren, og internett. Skal barnet invitere deg fra Dulce, må Dulce være installert på den telefonen. Deler den bare med LibreLinkUp-kontoen din, åpner du Dulce på din iPhone med den kontoen." },
        { q: "Hva koster det å følge noen?", a: "Ingenting for den som følger. Deling er en Dulce Pro-funksjon for den som har sensoren, med 14 dagers gratis prøveperiode, og det er ingen grense for antall følgere." },
        { q: "Fungerer det også for en eldre mor eller far?", a: "Ja. Deler Libre-appen deres med LibreLinkUp-kontoen din, logger du på Dulce med den, og de trenger ikke å installere noe mer på telefonen sin." },
      ],
      nl: [
        { q: "Kan ik de glucose van mijn kind volgen op het toegangsscherm van mijn iPhone?", a: "Ja. Met Dulce staat de FreeStyle Libre-glucose van je kind als Live Activity op je toegangsscherm, met alarmen voor laag en hoog, zonder je telefoon te ontgrendelen. Je kind nodigt je vanuit Dulce uit als volger, of je logt in Dulce in met het LibreLinkUp-account waarmee al wordt gedeeld." },
        { q: "Heeft mijn kind een iPhone nodig?", a: "Je kind heeft een telefoon nodig met de Libre-app die de sensor uitleest en een internetverbinding. Om je uit te nodigen moet Dulce op die telefoon staan. Deelt de telefoon alleen met jouw LibreLinkUp-account, dan open je Dulce op je eigen iPhone met dat account." },
        { q: "Wat kost het om iemand te volgen?", a: "Niets voor de volger. Delen is een functie van Dulce Pro voor wie de sensor draagt, 14 dagen gratis te proberen, zonder limiet op het aantal volgers." },
        { q: "Werkt het ook als ik voor een oudere vader of moeder zorg?", a: "Ja. Deelt de Libre-app met jouw LibreLinkUp-account, dan log je daarmee in Dulce in en hoeft je vader of moeder niets extra op de telefoon te installeren." },
      ],
      sv: [
        { q: "Kan jag se mitt barns blodsocker på iPhonens låsskärm?", a: "Ja. Med Dulce visas glukosen från ditt barns FreeStyle Libre på din låsskärm som en Live-aktivitet, med larm för lågt och högt, utan att du låser upp telefonen. Barnet bjuder in dig som följare från Dulce, eller så loggar du in i Dulce med det LibreLinkUp-konto som barnet redan delar med." },
        { q: "Behöver mitt barn en iPhone?", a: "Barnet behöver en telefon där Libre-appen läser sensorn och en internetanslutning. För att bjuda in dig måste barnet ha Dulce installerat på sin telefon. Delar telefonen bara med ditt LibreLinkUp-konto öppnar du Dulce på din iPhone med det kontot." },
        { q: "Vad kostar det att följa någon?", a: "Ingenting för följaren. Delning är en Dulce Pro-funktion för den som bär sensorn, med 14 dagars gratis provperiod, och det finns ingen gräns för antalet följare." },
        { q: "Fungerar det om jag tar hand om en äldre förälder?", a: "Ja. Om deras Libre-app delar med ditt LibreLinkUp-konto loggar du in i Dulce med det, och de behöver inte installera något mer på sin telefon." },
      ],
    },
  },
  {
    id: "night-lows",
    category: "health",
    author: "giorgi",
    datePublished: "2026-10-23",
    dateModified: "2026-12-23",
    slug: {
      es: "hipoglucemia-nocturna",
      en: "nocturnal-hypoglycemia",
      de: "naechtliche-unterzuckerung",
      fr: "hypoglycemie-nocturne",
      it: "ipoglicemia-notturna",
      nl: "nachtelijke-hypo",
      sv: "nattlig-hypoglykemi",
      nb: "foling-om-natten",
      fi: "yollinen-hypoglykemia",
    },
    title: {
      es: "Hipoglucemia nocturna: cómo evitarla y por qué cuesta notarla",
      en: "Nocturnal hypoglycemia: how to prevent and catch night lows",
      de: "Nächtliche Unterzuckerung: wie du sie vermeidest und erkennst",
      fr: "Hypoglycémie nocturne : comment l'éviter et la repérer",
      it: "Ipoglicemia notturna: come prevenirla e accorgersene in tempo",
      nl: "Nachtelijke hypo: zo voorkom en merk je een hypo 's nachts",
      sv: "Nattlig hypoglykemi: förebygg lågt blodsocker på natten",
      nb: "Føling om natten: slik forebygger og oppdager du den",
      fi: "Yöllinen hypoglykemia: miten ehkäistä ja huomata yön matalat",
    },
    description: {
      es: "Cómo evitar la hipoglucemia nocturna, por qué cuesta notarla, cómo distinguir un falso bajo por compresión y preparar el iPhone para que un aviso te despierte.",
      en: "How to prevent night lows, why they're easy to sleep through, how to spot a compression low, and how to set up your iPhone so an alert can actually wake you.",
      de: "Wie du nächtliche Unterzuckerungen vermeidest, warum man sie verschläft, wie du ein Kompressionstief erkennst und wie dich eine Warnung auf dem iPhone weckt.",
      fr: "Comment éviter l'hypo nocturne, pourquoi on dort pendant, comment repérer une hypo de compression et régler ton iPhone pour qu'une alerte te réveille.",
      it: "Come prevenire l'ipo notturna, perché passa inosservata, come riconoscere un falso calo da compressione e come impostare l'iPhone perché un avviso ti svegli.",
      nl: "Hoe je een nachtelijke hypo voorkomt, waarom je er makkelijk doorheen slaapt, hoe je een compressiehypo herkent en hoe een alarm je op je iPhone echt wekt.",
      sv: "Så förebygger du lågt blodsocker på natten, varför det är lätt att sova sig igenom, hur du känner igen ett tryckfel och hur ett larm faktiskt kan väcka dig.",
      nb: "Slik forebygger du føling om natten, hvorfor den er lett å sove gjennom, hvordan du kjenner igjen en trykkføling og stiller inn iPhonen så en alarm vekker deg.",
      fi: "Miten ehkäistä yöllisiä matalia verensokereita, miksi ne on helppo nukkua yli, miten tunnistaa kompressiomatala ja miten iPhonen hälytys oikeasti herättää.",
    },
    summary: {
      es: "Para evitar la hipoglucemia nocturna, mira la glucosa antes de dormir, ten en cuenta el ejercicio y el alcohol del día, deja el tratamiento de la hipo junto a la cama y configura avisos que de verdad te despierten; si las bajadas se repiten, háblalo con tu equipo médico. Una hipo nocturna es una glucosa por debajo de 70 mg/dL mientras duermes, y cuesta notarla porque durmiendo el cuerpo libera menos adrenalina ante una bajada, así que mucha gente no se despierta. Una caída brusca mientras estás tumbado sobre el sensor también puede ser una falsa bajada por compresión, así que confirma cualquier bajada con tu sensor o un glucómetro.",
      en: "To prevent night lows, check your glucose before bed, count the day's exercise and alcohol, keep hypo treatment by the bed and set up alerts that can actually wake you; if lows keep happening, take them to your care team. A night low is glucose below 70 mg/dL while you sleep, and it is easy to miss because the body releases less adrenaline in response to a low during sleep, so many people don't wake up. A sharp dip while you lie on the sensor can also be a compression low, so confirm any low with your sensor or a fingerstick meter.",
      de: "Um nächtliche Unterzuckerungen zu vermeiden, miss vor dem Schlafengehen, denk an Sport und Alkohol des Tages, leg dir etwas gegen den Unterzucker ans Bett und richte Warnungen ein, die dich wirklich wecken; wiederholen sich die Tiefs, sprich mit deinem Diabetes-Team. Eine nächtliche Unterzuckerung ist ein Wert unter 70 mg/dL im Schlaf, und sie fällt leicht durch, weil der Körper im Schlaf auf einen Unterzucker weniger Adrenalin ausschüttet und viele deshalb nicht aufwachen. Ein steiler Abfall, während du auf dem Sensor liegst, kann auch ein Kompressionstief sein, also prüf jeden niedrigen Wert mit deinem Sensor oder einem Blutzuckermessgerät.",
      fr: "Pour éviter l'hypo nocturne, vérifie ta glycémie au coucher, tiens compte du sport et de l'alcool de la journée, garde ton resucrage près du lit et règle des alertes capables de te réveiller ; si les hypos se répètent, parles-en à ton équipe soignante. Une hypo nocturne, c'est une glycémie sous 70 mg/dL pendant le sommeil, et on la rate facilement parce qu'en dormant le corps libère moins d'adrénaline face à une hypo, si bien que beaucoup ne se réveillent pas. Une chute brutale pendant que tu es couché sur le capteur peut aussi être une fausse hypo par compression : confirme toute hypo avec ton capteur ou un lecteur capillaire.",
      it: "Per prevenire l'ipo notturna, controlla la glicemia prima di dormire, tieni conto di attività fisica e alcol della giornata, tieni vicino al letto il necessario per correggere l'ipo e imposta avvisi che possano davvero svegliarti; se le ipo si ripetono, parlane con il tuo team diabetologico. Un'ipo notturna è una glicemia sotto 70 mg/dL mentre dormi, ed è facile non accorgersene perché nel sonno il corpo rilascia meno adrenalina davanti a un'ipo, quindi molti non si svegliano. Un calo brusco mentre sei sdraiato sul sensore può anche essere un'ipo da compressione, quindi conferma ogni ipo con il sensore o un glucometro da dito.",
      nl: "Een nachtelijke hypo voorkom je door je glucose voor het slapen te meten, rekening te houden met beweging en alcohol van die dag, je hypobehandeling naast je bed te leggen en alarmen in te stellen die je echt kunnen wekken. Blijven ze terugkomen, bespreek ze dan met je behandelteam. Een nachtelijke hypo is glucose onder 70 mg/dL terwijl je slaapt, en je mist hem makkelijk omdat het lichaam tijdens de slaap minder adrenaline aanmaakt bij een hypo, waardoor veel mensen niet wakker worden. Een scherpe daling terwijl je op de sensor ligt, kan ook een compressiehypo zijn, dus controleer elke lage waarde met je sensor of een vingerprik.",
      sv: "För att förebygga låga värden på natten kollar du glukosen innan du lägger dig, räknar med dagens träning och alkohol, har det du behandlar en känning med vid sängen och ställer in larm som faktiskt kan väcka dig. Händer det ofta, ta det med ditt vårdteam. Ett lågt värde på natten är glukos under 70 mg/dL medan du sover, och det är lätt att missa eftersom kroppen frisätter mindre adrenalin som svar på ett lågt värde under sömnen, så många vaknar inte. Ett brant fall medan du ligger på sensorn kan också vara ett tryckfel, så kontrollera varje lågt värde med sensorn eller ett blodprov i fingret.",
      nb: "For å forebygge føling om natten sjekker du glukosen før du legger deg, regner med dagens trening og alkohol, har følingsbehandling ved sengen og stiller inn alarmer som faktisk kan vekke deg. Skjer det igjen og igjen, ta det opp med behandlerne dine. Lavt blodsukker om natten er glukose under 70 mg/dL mens du sover, og det er lett å gå glipp av fordi kroppen skiller ut mindre adrenalin ved en føling under søvn, så mange våkner ikke. Et brått fall mens du ligger på sensoren kan også være en trykkføling, så bekreft enhver lav verdi med sensoren eller et blodsukkerapparat.",
      fi: "Yöllisiä matalia ehkäistään tarkistamalla glukoosi ennen nukkumaanmenoa, huomioimalla päivän liikunta ja alkoholi, pitämällä matalan hoito sängyn vieressä ja asettamalla hälytykset, jotka oikeasti herättävät. Jos matalia tulee toistuvasti, vie asia hoitotiimillesi. Yöllinen matala on alle 70 mg/dL:n glukoosi unen aikana, ja se jää helposti huomaamatta, koska elimistö erittää unessa vähemmän adrenaliinia matalan aikana, joten moni ei herää. Jyrkkä pudotus sensorin päällä maatessa voi olla myös kompressiomatala, joten varmista jokainen matala sensorilla tai sormenpäämittarilla.",
    },
    keywords: {
      es: ["hipoglucemia nocturna", "bajada de glucosa por la noche", "hipoglucemia durmiendo", "falsa hipoglucemia sensor libre", "alarma glucosa noche"],
      en: ["nocturnal hypoglycemia", "low blood sugar at night", "night time lows type 1 diabetes", "compression low libre", "cgm alarm at night"],
      de: ["nächtliche unterzuckerung", "unterzuckerung nachts", "unterzuckerung im schlaf", "kompressionstief libre", "libre alarm nachts"],
      fr: ["hypoglycémie nocturne", "hypo la nuit", "hypoglycémie pendant le sommeil", "hypo de compression libre", "alarme glycémie nuit"],
      it: ["ipoglicemia notturna", "ipo di notte", "ipoglicemia nel sonno", "falsa ipo da compressione libre", "allarme glicemia notte"],
      nl: ["nachtelijke hypo","hypo 's nachts","lage bloedsuiker 's nachts","nachtelijke hypoglykemie","compressiehypo libre","hypo alarm 's nachts"],
      sv: ["nattlig hypoglykemi","lågt blodsocker på natten","känning på natten","hypoglykemi natt typ 1 diabetes","tryckfel libre sensor","cgm larm natt"],
      nb: ["føling om natten","lavt blodsukker om natten","nattlig hypoglykemi","nattlige følinger type 1 diabetes","trykkføling libre","cgm alarm om natten"],
      fi: ["yöllinen hypoglykemia","matala verensokeri yöllä","yöllinen hypo","hypoglykemia yöllä tyypin 1 diabetes","kompressiomatala libre","sensorin hälytys yöllä"],
    },
    image: "/guides/covers/night-lows.webp",
    imageAlt: {
      es: "Ilustración de una curva de glucosa nocturna que baja de 70 hacia las 3 de la madrugada",
      en: "Illustration of an overnight glucose curve dropping below 70 around 3 a.m.",
      de: "Illustration einer nächtlichen Glukosekurve, die gegen 3 Uhr unter 70 fällt",
      fr: "Illustration d'une courbe de glycémie nocturne qui passe sous 70 vers 3 h du matin",
      it: "Illustrazione di una curva glicemica notturna che scende sotto 70 verso le 3",
      nl: "Illustratie van een glucosecurve in de nacht die rond 3 uur onder 70 zakt",
      sv: "Illustration av en glukoskurva under natten som sjunker under 70 runt klockan tre",
      nb: "Illustrasjon av en glukosekurve gjennom natten som faller under 70 rundt klokken tre",
      fi: "Kuva yön glukoosikäyrästä, joka laskee alle 70:n noin kello 3 yöllä",
    },
    related: ["alerts", "time-in-range", "child-glucose"],
    faq: {
      es: [
        { q: "¿Cómo se evita la hipoglucemia nocturna?", a: "Mira la glucosa antes de dormir, ten en cuenta el ejercicio del día (puede seguir bajando la glucosa hasta 24 horas después), come algo si bebes alcohol, deja el tratamiento de la hipo junto a la cama y configura avisos que te despierten. Si las bajadas se repiten, háblalo con tu equipo médico: puede hacer falta ajustar el tratamiento." },
        { q: "¿Qué se considera hipoglucemia nocturna?", a: "Una bajada de glucosa por debajo de 70 mg/dL mientras duermes. La ADA llama nivel 2 a la que baja de 54 mg/dL y nivel 3 al episodio grave en el que necesitas ayuda de otra persona, sea de día o de noche." },
        { q: "¿Por qué no me despierto con una hipoglucemia?", a: "Porque durante el sueño el cuerpo responde con menos adrenalina. En un estudio, solo 1 de 16 personas con diabetes tipo 1 se despertó con una bajada provocada durante el sueño, frente a 10 de 16 sin diabetes." },
        { q: "¿Mi sensor puede marcar una bajada falsa por la noche?", a: "Sí. Si duermes encima del sensor, la presión puede dar una caída brusca que se recupera al darte la vuelta. Ante la duda, trátala como real y confirma con un glucómetro." },
        { q: "¿Suenan los avisos de Dulce con el iPhone en silencio?", a: "El de hipo crítica, sí: con 55 mg/dL o menos llega como alerta crítica de iOS y suena aunque el iPhone esté en silencio, si permites las alertas críticas de Dulce. Los demás avisos siguen de serie el sonido del iPhone. Para oír también otras bajadas, activa Glucosa baja en Sonar en silencio y en concentración, o quita el modo silencio por la noche y permite Dulce en la concentración Dormir.", link: "alerts" },
      ],
      en: [
        { q: "How do I prevent nocturnal hypoglycemia?", a: "Check your glucose before bed, count the day's exercise (it can keep lowering glucose for up to 24 hours), eat when you drink alcohol, keep hypo treatment by the bed and set up alerts that can wake you. If lows keep happening, tell your care team: your treatment may need changing." },
        { q: "What counts as nocturnal hypoglycemia?", a: "A glucose level below 70 mg/dL while you sleep. The ADA calls a drop below 54 mg/dL level 2, and a severe episode where you need someone else's help level 3, day or night." },
        { q: "Why don't I wake up during a low?", a: "Because during sleep the body releases less adrenaline in response to a low. In one study, only 1 of 16 people with type 1 diabetes woke up during a low induced in their sleep, compared with 10 of 16 without diabetes." },
        { q: "Can my sensor show a false low at night?", a: "Yes. Sleeping on the sensor can cause a sharp drop that bounces back once you turn over. If in doubt, treat it as real and confirm with a fingerstick meter." },
        { q: "Do Dulce alerts ring with my iPhone on silent?", a: "The critical low alert does: at 55 mg/dL or less it arrives as an iOS critical alert and rings even on silent, once you allow critical alerts for Dulce. The other alerts follow your iPhone's sound settings by default. To hear other lows too, turn on Low glucose under Ring on silent and in Focus, or turn silent mode off at night and allow Dulce in the Sleep Focus.", link: "alerts" },
      ],
      de: [
        { q: "Wie vermeide ich nächtliche Unterzuckerungen?", a: "Miss vor dem Schlafengehen, denk an den Sport des Tages (er kann den Zucker bis zu 24 Stunden danach senken), iss etwas, wenn du Alkohol trinkst, leg dir etwas gegen den Unterzucker ans Bett und richte Warnungen ein, die dich wecken. Wiederholen sich die Tiefs, sprich mit deinem Diabetes-Team: Vielleicht muss die Behandlung angepasst werden." },
        { q: "Was gilt als nächtliche Unterzuckerung?", a: "Ein Glukosewert unter 70 mg/dL im Schlaf. Die ADA nennt einen Abfall unter 54 mg/dL Stufe 2 und ein schweres Ereignis, bei dem du fremde Hilfe brauchst, Stufe 3, tagsüber wie nachts." },
        { q: "Warum wache ich bei einer Unterzuckerung nicht auf?", a: "Weil der Körper im Schlaf weniger Adrenalin ausschüttet. In einer Studie wachte nur 1 von 16 Menschen mit Typ-1-Diabetes bei einer im Schlaf ausgelösten Unterzuckerung auf, bei Menschen ohne Diabetes waren es 10 von 16." },
        { q: "Kann mein Sensor nachts ein falsches Tief zeigen?", a: "Ja. Liegst du auf dem Sensor, kann der Druck einen steilen Absturz erzeugen, der sich beim Umdrehen wieder erholt. Im Zweifel behandle es als echt und prüf mit einem Blutzuckermessgerät." },
        { q: "Klingeln die Warnungen von Dulce, wenn das iPhone stumm ist?", a: "Die kritische Warnung schon: Bei 55 mg/dL oder weniger kommt sie als kritischer Hinweis von iOS und klingelt auch bei stummem iPhone, sobald du Dulce kritische Hinweise erlaubst. Die anderen Warnungen folgen standardmäßig den Toneinstellungen des iPhone. Willst du auch andere Tiefs hören, schalte unter „Auch stumm und im Fokus klingeln“ Niedrige Glukose ein, oder schalte nachts den Stummmodus aus und erlaube Dulce im Fokus Schlafen.", link: "alerts" },
      ],
      fr: [
        { q: "Comment éviter l'hypoglycémie nocturne ?", a: "Vérifie ta glycémie au coucher, tiens compte du sport de la journée (il peut faire baisser la glycémie jusqu'à 24 heures après), mange si tu bois de l'alcool, garde ton resucrage près du lit et règle des alertes capables de te réveiller. Si les hypos se répètent, parles-en à ton équipe soignante : le traitement doit peut-être être ajusté." },
        { q: "Qu'appelle-t-on hypoglycémie nocturne ?", a: "Une glycémie sous 70 mg/dL pendant le sommeil. L'ADA appelle niveau 2 une baisse sous 54 mg/dL, et niveau 3 un épisode sévère où tu as besoin de l'aide de quelqu'un, de jour comme de nuit." },
        { q: "Pourquoi je ne me réveille pas pendant une hypo ?", a: "Parce que pendant le sommeil, le corps libère moins d'adrénaline face à une hypo. Dans une étude, 1 seule personne sur 16 avec un diabète de type 1 s'est réveillée pendant une hypo provoquée dans son sommeil, contre 10 sur 16 sans diabète." },
        { q: "Mon capteur peut-il afficher une fausse hypo la nuit ?", a: "Oui. Dormir sur le capteur peut provoquer une chute brutale qui remonte dès que tu te retournes. En cas de doute, considère-la comme réelle et vérifie avec un lecteur capillaire." },
        { q: "Les alertes de Dulce sonnent-elles iPhone en silencieux ?", a: "L'alerte d'hypo critique, oui : à 55 mg/dL ou moins, elle arrive comme alerte critique iOS et sonne même en silencieux, une fois que tu autorises les alertes critiques de Dulce. Les autres alertes suivent par défaut les réglages de son de l'iPhone. Pour entendre aussi les autres hypos, active Glycémie basse sous Sonner en silencieux et en Concentration, ou désactive le mode silencieux la nuit et autorise Dulce dans la Concentration Sommeil.", link: "alerts" },
      ],
      it: [
        { q: "Come si previene l'ipoglicemia notturna?", a: "Controlla la glicemia prima di dormire, tieni conto dell'attività fisica della giornata (può abbassare la glicemia fino a 24 ore dopo), mangia qualcosa se bevi alcol, tieni vicino al letto il necessario per correggere l'ipo e imposta avvisi che possano svegliarti. Se le ipo si ripetono, parlane con il tuo team diabetologico: può servire modificare la terapia." },
        { q: "Cosa si intende per ipoglicemia notturna?", a: "Una glicemia sotto 70 mg/dL mentre dormi. L'ADA chiama livello 2 un calo sotto 54 mg/dL e livello 3 un evento grave in cui ti serve l'aiuto di un'altra persona, di giorno come di notte." },
        { q: "Perché non mi sveglio durante un'ipo?", a: "Perché nel sonno il corpo rilascia meno adrenalina in risposta all'ipo. In uno studio si è svegliata solo 1 persona su 16 con diabete di tipo 1 durante un'ipo indotta nel sonno, contro 10 su 16 senza diabete." },
        { q: "Il sensore può mostrare una falsa ipo di notte?", a: "Sì. Dormire sopra il sensore può causare un crollo brusco che rientra appena ti giri. Nel dubbio trattala come vera e verifica con un glucometro da dito." },
        { q: "Gli avvisi di Dulce suonano con l'iPhone in silenzioso?", a: "L'avviso di ipo critica sì: a 55 mg/dL o meno arriva come avviso critico di iOS e suona anche in silenzioso, dopo che consenti gli avvisi critici di Dulce. Gli altri avvisi seguono di default le impostazioni audio dell'iPhone. Per sentire anche le altre ipo, attiva Glicemia bassa in Suona in silenzioso e in Full immersion, oppure di notte disattiva la modalità silenziosa e consenti Dulce nella Full immersion Riposo.", link: "alerts" },
      ],
      nl: [
        { q: "Hoe voorkom ik een nachtelijke hypo?", a: "Meet je glucose voor het slapen, houd rekening met de beweging van die dag (die kan je glucose tot 24 uur later blijven verlagen), eet als je alcohol drinkt, leg je hypobehandeling naast je bed en stel alarmen in die je kunnen wekken. Blijven hypo's terugkomen, vertel het dan je behandelteam: je behandeling moet misschien worden aangepast." },
        { q: "Wanneer spreek je van een nachtelijke hypo?", a: "Bij een glucose onder 70 mg/dL terwijl je slaapt. De ADA noemt een daling onder 54 mg/dL niveau 2, en een ernstige hypo waarbij je hulp van iemand anders nodig hebt niveau 3, overdag en 's nachts." },
        { q: "Waarom word ik niet wakker van een hypo?", a: "Omdat het lichaam tijdens de slaap minder adrenaline aanmaakt bij een hypo. In een studie werd maar 1 van de 16 mensen met diabetes type 1 wakker tijdens een hypo die in hun slaap werd opgewekt, tegenover 10 van de 16 zonder diabetes." },
        { q: "Kan mijn sensor 's nachts een valse hypo tonen?", a: "Ja. Slapen op de sensor kan een scherpe daling geven die herstelt zodra je je omdraait. Twijfel je, behandel het dan als echt en controleer met een vingerprik." },
        { q: "Gaan de alarmen van Dulce af als mijn iPhone op stil staat?", a: "Het alarm bij kritiek laag wel: bij 55 mg/dL of lager komt het binnen als kritieke melding van iOS en gaat het af, ook op stil, zodra je kritieke meldingen voor Dulce toestaat. De andere alarmen volgen standaard de geluidsinstellingen van je iPhone. Wil je ook andere hypo's horen, zet dan Lage glucose aan onder Afgaan bij stil en in Focus, of zet 's nachts de stille modus uit en laat Dulce toe in de focus Slaap.", link: "alerts" },
      ],
      sv: [
        { q: "Hur förebygger jag nattlig hypoglykemi?", a: "Kolla glukosen innan du lägger dig, räkna med dagens träning (den kan fortsätta sänka glukosen i upp till 24 timmar), ät när du dricker alkohol, ha det du behandlar en känning med vid sängen och ställ in larm som kan väcka dig. Händer det ofta, berätta för ditt vårdteam: din behandling kan behöva ändras." },
        { q: "Vad räknas som nattlig hypoglykemi?", a: "Ett glukosvärde under 70 mg/dL medan du sover. ADA kallar ett fall under 54 mg/dL för nivå 2, och en allvarlig händelse där du behöver hjälp av någon annan för nivå 3, dag som natt." },
        { q: "Varför vaknar jag inte när jag har lågt?", a: "För att kroppen frisätter mindre adrenalin som svar på ett lågt värde under sömnen. I en studie vaknade bara 1 av 16 personer med typ 1-diabetes under ett lågt värde som framkallades medan de sov, jämfört med 10 av 16 utan diabetes." },
        { q: "Kan min sensor visa ett falskt lågt värde på natten?", a: "Ja. Sover du på sensorn kan värdet falla brant och sedan gå tillbaka när du vänder dig. Är du osäker, behandla det som verkligt och kontrollera med ett blodprov i fingret." },
        { q: "Ringer Dulces larm när iPhonen är på ljudlöst?", a: "Larmet vid kritiskt lågt gör det: vid 55 mg/dL eller lägre kommer det som en kritisk notis i iOS och ringer även på ljudlöst, när du har tillåtit kritiska notiser för Dulce. De andra larmen följer från början iPhonens ljudinställningar. Vill du höra även andra låga värden slår du på Låg glukos under Ring vid ljudlöst och i Fokus, eller stänger av ljudlöst läge på natten och tillåter Dulce i fokusläget Sömn.", link: "alerts" },
      ],
      nb: [
        { q: "Hvordan forebygger jeg føling om natten?", a: "Sjekk glukosen før du legger deg, regn med dagens trening (den kan fortsette å senke glukosen i opptil 24 timer), spis når du drikker alkohol, ha følingsbehandling ved sengen og still inn alarmer som kan vekke deg. Skjer det igjen og igjen, si fra til behandlerne dine: behandlingen kan trenge endringer." },
        { q: "Hva regnes som føling om natten?", a: "En glukoseverdi under 70 mg/dL mens du sover. ADA kaller et fall under 54 mg/dL nivå 2, og en alvorlig hendelse der du trenger hjelp fra andre nivå 3, både dag og natt." },
        { q: "Hvorfor våkner jeg ikke når jeg har føling?", a: "Fordi kroppen skiller ut mindre adrenalin ved en føling mens du sover. I en studie våknet bare 1 av 16 personer med type 1-diabetes under en føling fremkalt i søvne, mot 10 av 16 uten diabetes." },
        { q: "Kan sensoren vise en falsk føling om natten?", a: "Ja. Ligger du på sensoren, kan det gi et brått fall som retter seg når du snur deg. Er du i tvil, behandle det som ekte og bekreft med et blodsukkerapparat." },
        { q: "Ringer alarmene i Dulce når iPhonen står på lydløs?", a: "Alarmen ved kritisk lav gjør det: ved 55 mg/dL eller lavere kommer den som et kritisk varsel i iOS og ringer selv på lydløs, når du har tillatt kritiske varsler for Dulce. De andre alarmene følger som standard lydinnstillingene på iPhonen. Vil du høre andre lave verdier også, slår du på Lav glukose under Ring ved lydløs og i Fokus, eller lar lydløs være av om natten og tillater Dulce i fokuset Søvn.", link: "alerts" },
      ],
      fi: [
        { q: "Miten ehkäisen yöllistä hypoglykemiaa?", a: "Tarkista glukoosi ennen nukkumaanmenoa, huomioi päivän liikunta (se voi laskea glukoosia jopa 24 tunnin ajan), syö kun juot alkoholia, pidä matalan hoito sängyn vieressä ja aseta hälytykset, jotka voivat herättää sinut. Jos matalia tulee toistuvasti, kerro hoitotiimillesi: hoitoasi voi olla tarpeen muuttaa." },
        { q: "Mikä lasketaan yölliseksi hypoglykemiaksi?", a: "Alle 70 mg/dL:n glukoosi unen aikana. ADA kutsuu alle 54 mg/dL:n laskua tasoksi 2 ja vakavaa tilannetta, jossa tarvitset toisen ihmisen apua, tasoksi 3, niin päivällä kuin yöllä." },
        { q: "Miksi en herää matalan aikana?", a: "Koska unen aikana elimistö erittää matalan aikana vähemmän adrenaliinia. Yhdessä tutkimuksessa vain 1 16:sta tyypin 1 diabeetikosta heräsi unen aikana aiheutettuun matalaan, kun ilman diabetesta olevista heräsi 10 16:sta." },
        { q: "Voiko sensorini näyttää yöllä väärän matalan?", a: "Kyllä. Sensorin päällä nukkuminen voi aiheuttaa jyrkän pudotuksen, joka palautuu, kun käännyt. Jos olet epävarma, pidä sitä todellisena ja varmista sormenpäämittarilla." },
        { q: "Soivatko Dulcen hälytykset, kun iPhone on äänettömällä?", a: "Kriittisen matalan hälytys soi: 55 mg/dL:ssa tai alle se tulee iOS:n kriittisenä hälytyksenä ja soi myös äänettömällä, kun olet sallinut kriittiset hälytykset Dulcelle. Muut hälytykset noudattavat oletuksena iPhonesi ääniasetuksia. Jos haluat kuulla myös muut matalat, ota Matala glukoosi käyttöön kohdassa Soi äänettömällä ja Keskittymisessä, tai pidä äänetön tila yöllä pois päältä ja salli Dulce Nukkuminen-tilassa.", link: "alerts" },
      ],
    },
  },
  {
    id: "libreview",
    category: "help",
    author: "levan",
    datePublished: "2026-10-24",
    dateModified: "2026-12-23",
    slug: {
      es: "libreview",
      en: "libreview",
      de: "libreview",
      fr: "libreview",
      it: "libreview",
      fi: "libreview",
      nl: "libreview",
      nb: "libreview",
      sv: "libreview",
      ru: "libreview",
    },
    title: {
      es: "LibreView iniciar sesión: cómo entrar y ver tu glucosa en vivo",
      en: "LibreView login: how to sign in, and see glucose live",
      de: "LibreView Login: so meldest du dich an und siehst Werte live",
      fr: "LibreView se connecter : comment entrer et voir ta glycémie",
      it: "LibreView login: come accedere e vedere la glicemia",
      fi: "LibreView kirjaudu sisään: näin pääset tilillesi",
      nl: "LibreView inloggen: zo log je in en zie je glucose live",
      nb: "LibreView logg inn: slik logger du på og ser glukosen live",
      sv: "LibreView logga in: så loggar du in och ser glukosen live",
      ru: "LibreView: вход в личный кабинет и глюкоза онлайн",
    },
    description: {
      es: "Entra en libreview.com con el email y la contraseña de tu app de Libre, no de LibreLinkUp. Qué es LibreView, errores al entrar y glucosa en vivo con Dulce.",
      en: "Log in at libreview.com with your Libre app's email and password, not LibreLinkUp. What LibreView is, login fixes, and live glucose on iPhone with Dulce.",
      de: "Melde dich auf libreview.com mit E-Mail und Passwort deiner Libre-App an, nicht LibreLinkUp. Was LibreView ist, Login-Hilfe und Live-Werte mit Dulce.",
      fr: "Connecte-toi sur libreview.com avec l'e-mail et le mot de passe de ton app Libre, pas LibreLinkUp. LibreView expliqué, erreurs et glycémie en direct avec Dulce.",
      it: "Accedi su libreview.com con email e password della tua app Libre, non di LibreLinkUp. Cos'è LibreView, errori di accesso e glicemia in tempo reale con Dulce.",
      fi: "Kirjaudu osoitteessa libreview.com Libre-sovelluksen tunnuksilla, ei LibreLinkUpin. Mikä LibreView on, kirjautumisvirheet ja reaaliaikainen glukoosi Dulcella.",
      nl: "Log in op libreview.com met het e-mailadres en wachtwoord van je Libre-app, niet LibreLinkUp. Wat LibreView is, inlogproblemen en live glucose met Dulce.",
      nb: "Logg på libreview.com med e-post og passord fra Libre-appen, ikke LibreLinkUp. Hva LibreView er, løsninger på påloggingsfeil og glukosen live med Dulce.",
      sv: "Logga in på libreview.com med e-post och lösenord från din Libre-app, inte LibreLinkUp. Vad LibreView är, inloggningsfel och glukosen live med Dulce.",
      ru: "Вход в личный кабинет LibreView (Либре Вью): на libreview.com нужны почта и пароль от приложения Libre, а не LibreLinkUp. Что делать, если вход не работает.",
    },
    summary: {
      es: "Para entrar en LibreView, abre libreview.com y usa el mismo email y contraseña que en la app con la que lees el sensor (FreeStyle LibreLink, FreeStyle Libre 3 o Libre), no tu cuenta de LibreLinkUp, que es otra distinta. Si has olvidado la contraseña, es la misma que la de esa app y se restablece con un enlace por email; según Abbott, las cuentas sin uso en 6 meses pueden borrarse tras un aviso. LibreView guarda tus lecturas y las convierte en informes, como el AGP con el tiempo en rango, para ti y tu centro.",
      en: "To log in to LibreView, go to libreview.com and use the same email and password as the app that reads your sensor (FreeStyle LibreLink, FreeStyle Libre 3 or Libre), not your LibreLinkUp account, which is a separate one. If you forgot the password, it's the same as that app's and is reset through an email link; Abbott says accounts unused for 6 months can be deleted after a notice. LibreView stores your readings and turns them into reports, such as the AGP with time in range, for you and your clinic.",
      de: "Für den LibreView Login öffnest du libreview.com und nutzt dieselbe E-Mail und dasselbe Passwort wie in der App, mit der du den Sensor ausliest (FreeStyle LibreLink, FreeStyle Libre 3 oder Libre), nicht dein LibreLinkUp-Konto, das ein eigenes ist. Ein vergessenes Passwort ist das dieser App und wird über einen Link per E-Mail zurückgesetzt; laut Abbott können Konten, die 6 Monate ungenutzt sind, nach einer Vorwarnung gelöscht werden. LibreView speichert deine Werte und macht daraus Berichte wie das AGP mit der Zeit im Zielbereich, für dich und deine Praxis.",
      fr: "Pour te connecter à LibreView, ouvre libreview.com avec le même e-mail et le même mot de passe que dans l'app qui lit ton capteur (FreeStyle LibreLink, FreeStyle Libre 3 ou Libre), pas ton compte LibreLinkUp, qui est un compte à part. Un mot de passe oublié est celui de cette app et se réinitialise par un lien envoyé par e-mail ; selon Abbott, les comptes inutilisés pendant 6 mois peuvent être supprimés après un avertissement. LibreView stocke tes mesures et en fait des rapports, comme l'AGP avec le temps dans la cible, pour toi et ton centre.",
      it: "Per accedere a LibreView apri libreview.com e usa la stessa email e la stessa password dell'app con cui leggi il sensore (FreeStyle LibreLink, FreeStyle Libre 3 o Libre), non l'account LibreLinkUp, che è un altro. Se hai dimenticato la password, è quella di quell'app e si ripristina con un link via email; secondo Abbott gli account inutilizzati per 6 mesi possono essere cancellati dopo un avviso. LibreView salva le tue letture e le trasforma in report, come l'AGP con il tempo nel range, per te e il tuo centro.",
      fi: "Kirjaudu LibreView'hun osoitteessa libreview.com samalla sähköpostilla ja salasanalla kuin sovelluksessa, jolla luet sensoria (FreeStyle LibreLink, FreeStyle Libre 3 tai Libre), et LibreLinkUp-tililläsi, joka on eri tili. Jos unohdit salasanan, se on sama kuin tuon sovelluksen ja palautetaan kirjautumisnäytön Unohditko salasanan -toiminnolla. LibreView'lla ei ole omaa sovellusta: se on verkkosivusto raportteja varten.",
      nl: "Log in bij LibreView op libreview.com met hetzelfde e-mailadres en wachtwoord als de app waarmee je je sensor uitleest (FreeStyle LibreLink, FreeStyle Libre 3 of Libre), niet met je LibreLinkUp-account, want dat is een ander account. Ben je je wachtwoord vergeten, dan is het hetzelfde als dat van die app en reset je het met Wachtwoord vergeten op het inlogscherm. LibreView heeft geen eigen app: het is een website voor rapporten.",
      nb: "For å logge på LibreView går du til libreview.com og bruker samme e-post og passord som appen som leser sensoren (FreeStyle LibreLink, FreeStyle Libre 3 eller Libre), ikke LibreLinkUp-kontoen, som er en annen. Har du glemt passordet, er det det samme som i den appen og tilbakestilles via en lenke på e-post; ifølge Abbott kan kontoer som ikke er brukt på 6 måneder slettes etter varsel. LibreView lagrer målingene dine og gjør dem om til rapporter, som AGP med tid i målområdet, for deg og klinikken.",
      sv: "För att logga in i LibreView går du till libreview.com och använder samma e-post och lösenord som appen som läser av sensorn (FreeStyle LibreLink, FreeStyle Libre 3 eller Libre), inte ditt LibreLinkUp-konto, som är ett annat. Har du glömt lösenordet är det samma som i den appen och återställs via en länk i ett mejl; enligt Abbott kan konton som inte använts på 6 månader raderas efter ett meddelande. LibreView lagrar dina mätvärden och gör om dem till rapporter, som AGP med tid inom målområdet, för dig och din mottagning.",
      ru: "Чтобы войти в LibreView, откройте libreview.com и используйте ту же почту и пароль, что и в приложении, которое читает сенсор (FreeStyle LibreLink, FreeStyle Libre 3 или Libre), а не аккаунт LibreLinkUp — он отдельный. Если вы забыли пароль, он такой же, как в этом приложении, и сбрасывается по ссылке из письма; по словам Abbott, аккаунты, которыми не пользовались 6 месяцев, могут быть удалены после уведомления. LibreView хранит ваши показания и превращает их в отчёты, например AGP со временем в диапазоне, для вас и вашей клиники.",
    },
    keywords: {
      es: ["libreview", "libreview login", "libreview iniciar sesión", "libreview contraseña olvidada", "libreview app", "libreview vs librelinkup"],
      en: ["libreview", "libreview login", "libreview forgot password", "libreview app", "what is libreview", "libreview vs librelinkup"],
      de: ["libreview", "libreview login", "libreview anmelden", "libreview passwort vergessen", "libreview app", "libreview librelinkup unterschied"],
      fr: ["libreview", "libreview connexion", "libreview se connecter", "libreview mon compte", "libreview mot de passe oublié", "libreview ou librelinkup"],
      it: ["libreview", "libreview accedi", "libreview login", "libreview password dimenticata", "libreview app", "libreview o librelinkup"],
      fi: ["libreview", "libreview kirjautuminen", "libreview kirjaudu sisään", "libreview salasana unohtunut", "libreview sovellus", "libreview vai librelinkup"],
      nl: ["libreview", "libreview inloggen", "libreview aanmelden", "libreview wachtwoord vergeten", "libreview app", "libreview of librelinkup"],
      nb: ["libreview", "libreview logg inn", "libreview glemt passord", "libreview app", "hva er libreview", "libreview eller librelinkup"],
      sv: ["libreview", "libreview logga in", "libreview glömt lösenord", "libreview app", "vad är libreview", "libreview eller librelinkup"],
      ru: ["libreview", "libreview вход", "libreview забыл пароль", "libreview приложение", "что такое libreview", "libreview или librelinkup"],
    },
    image: "/guides/covers/libreview.webp",
    imageAlt: {
      es: "Guía de LibreView: iniciar sesión, restablecer la contraseña, compartir con tu clínica",
      en: "LibreView guide: sign in, reset your password, share with your clinic",
      de: "LibreView-Ratgeber: anmelden, Passwort zurücksetzen, mit der Praxis teilen",
      fr: "Guide LibreView : se connecter, réinitialiser le mot de passe, partager avec son cabinet",
      it: "Guida a LibreView: accedere, reimpostare la password, condividere con il centro",
      fi: "LibreView-opas: kirjaudu, vaihda salasana, jaa vastaanotolle",
      nl: "LibreView-gids: inloggen, wachtwoord herstellen, delen met je zorgverlener",
      nb: "LibreView-guide: logg inn, tilbakestill passordet, del med klinikken",
      sv: "LibreView-guide: logga in, återställ lösenordet, dela med din mottagning",
      ru: "Гид по LibreView: вход, сброс пароля, доступ для клиники",
    },
    related: ["librelinkup-not-working", "time-in-range", "trends"],
    faq: {
      es: [
        { q: "¿Qué es LibreView?", a: "Es la plataforma en la nube de Abbott para los datos de FreeStyle Libre. Tú y tu equipo médico podéis ver en ella informes de tus lecturas, como el AGP con el tiempo en rango." },
        { q: "¿Qué usuario y contraseña uso en LibreView?", a: "Los mismos que en la app con la que lees tu sensor (FreeStyle LibreLink o FreeStyle Libre 3). Si usas esa app, ya tienes cuenta de LibreView." },
        { q: "He olvidado la contraseña de LibreView, ¿qué hago?", a: "Es la misma que la de tu app de Libre. Usa la opción de contraseña olvidada al iniciar sesión y sigue el enlace que Abbott te envía por email. Si sigues sin entrar, contacta con Abbott en tu país." },
        { q: "¿Hay una app de LibreView?", a: "No encontramos ninguna en el App Store (España, Italia y Alemania, octubre de 2026). LibreView se usa en el navegador, en libreview.com; en el móvil tus lecturas están en la app de Libre." },
        { q: "¿Puedo entrar en LibreLinkUp con mi cuenta de LibreView?", a: "No. LibreLinkUp es la app de seguidores y tiene su propia cuenta. Hay que invitarla desde Apps conectadas en la app de Libre de quien lleva el sensor.", link: "librelinkup-not-working" },
        { q: "¿Dulce necesita mi cuenta de LibreView?", a: "No. Dulce inicia sesión con una cuenta de LibreLinkUp con la que compartes tus lecturas. Con tus datos de LibreLink o LibreView no puede entrar." },
      ],
      en: [
        { q: "What is LibreView?", a: "It's Abbott's cloud platform for FreeStyle Libre data. You and your care team can see reports of your readings there, such as the AGP report with time in range." },
        { q: "Which username and password do I use for LibreView?", a: "The same ones as the app you read your sensor with (FreeStyle LibreLink or FreeStyle Libre 3). If you use that app, you already have a LibreView account." },
        { q: "I forgot my LibreView password. What do I do?", a: "It's the same password as your Libre app. Use the forgotten-password option when signing in and follow the link Abbott emails you. If you still can't get in, contact Abbott in your country." },
        { q: "Is there a LibreView app?", a: "We found none on the App Store (Spain, Italy and Germany, October 2026). LibreView is used in a browser at libreview.com; on your phone, your readings are in the Libre app." },
        { q: "Can I log in to LibreLinkUp with my LibreView account?", a: "No. LibreLinkUp is the follower app and has its own account. It has to be invited from Connected Apps in the Libre app of the person wearing the sensor.", link: "librelinkup-not-working" },
        { q: "Does Dulce need my LibreView account?", a: "No. Dulce signs in with a LibreLinkUp account you share your readings with. It can't sign in with your LibreLink or LibreView details." },
      ],
      de: [
        { q: "Was ist LibreView?", a: "Abbotts Cloud-Plattform für FreeStyle-Libre-Daten. Du und dein Diabetesteam könnt dort Berichte deiner Werte ansehen, etwa den AGP-Bericht mit der Zeit im Zielbereich." },
        { q: "Welchen Benutzernamen und welches Passwort nutze ich für LibreView?", a: "Dieselben wie in der App, mit der du deinen Sensor ausliest (FreeStyle LibreLink oder FreeStyle Libre 3). Wenn du diese App nutzt, hast du schon ein LibreView-Konto." },
        { q: "Ich habe mein LibreView-Passwort vergessen. Was tun?", a: "Es ist dasselbe Passwort wie in deiner Libre-App. Nutz bei der Anmeldung die Option für ein vergessenes Passwort und folge dem Link in Abbotts Mail. Klappt es dann immer noch nicht, wende dich an Abbott in deinem Land." },
        { q: "Gibt es eine LibreView-App?", a: "Wir haben im App Store keine gefunden (Spanien, Italien und Deutschland, Oktober 2026). LibreView nutzt du im Browser auf libreview.com; auf dem Handy stehen deine Werte in der Libre-App." },
        { q: "Kann ich mich mit meinem LibreView-Konto bei LibreLinkUp anmelden?", a: "Nein. LibreLinkUp ist die Follower-App und hat ein eigenes Konto. Es muss über Verbundene Apps in der Libre-App der Person mit dem Sensor eingeladen werden.", link: "librelinkup-not-working" },
        { q: "Braucht Dulce mein LibreView-Konto?", a: "Nein. Dulce meldet sich mit einem LibreLinkUp-Konto an, mit dem du deine Werte teilst. Mit deinen LibreLink- oder LibreView-Daten kann sich Dulce nicht anmelden." },
      ],
      fr: [
        { q: "C'est quoi, LibreView ?", a: "La plateforme cloud d'Abbott pour les données FreeStyle Libre. Toi et ton équipe soignante pouvez y consulter des rapports sur tes mesures, comme le rapport AGP avec le temps dans la cible." },
        { q: "Quel identifiant et quel mot de passe pour LibreView ?", a: "Les mêmes que dans l'app avec laquelle tu lis ton capteur (FreeStyle LibreLink ou FreeStyle Libre 3). Si tu utilises cette app, tu as déjà un compte LibreView." },
        { q: "J'ai oublié mon mot de passe LibreView, je fais quoi ?", a: "C'est le même que celui de ton app Libre. Utilise l'option de mot de passe oublié à la connexion et suis le lien qu'Abbott t'envoie par e-mail. Si ça bloque encore, contacte Abbott dans ton pays." },
        { q: "Existe-t-il une app LibreView ?", a: "On n'en a trouvé aucune sur l'App Store (Espagne, Italie et Allemagne, octobre 2026). LibreView s'utilise dans un navigateur sur libreview.com ; sur ton téléphone, tes mesures sont dans l'app Libre." },
        { q: "Puis-je me connecter à LibreLinkUp avec mon compte LibreView ?", a: "Non. LibreLinkUp est l'app des abonnés et a son propre compte. Il faut l'inviter depuis Applis connectées dans l'app Libre de la personne qui porte le capteur.", link: "librelinkup-not-working" },
        { q: "Dulce a-t-il besoin de mon compte LibreView ?", a: "Non. Dulce se connecte avec un compte LibreLinkUp avec lequel tu partages tes mesures. Il ne peut pas se connecter avec tes identifiants LibreLink ou LibreView." },
      ],
      it: [
        { q: "Cos'è LibreView?", a: "La piattaforma cloud di Abbott per i dati del FreeStyle Libre. Tu e il tuo team diabetologico potete vedere lì i report delle tue letture, come il report AGP con il tempo nel range." },
        { q: "Quale nome utente e password uso per LibreView?", a: "Gli stessi dell'app con cui leggi il sensore (FreeStyle LibreLink o FreeStyle Libre 3). Se usi quell'app, hai già un account LibreView." },
        { q: "Ho dimenticato la password di LibreView, cosa faccio?", a: "È la stessa della tua app Libre. Usa l'opzione per la password dimenticata quando accedi e segui il link che Abbott ti manda via email. Se ancora non entri, contatta Abbott nel tuo paese." },
        { q: "Esiste un'app LibreView?", a: "Non ne abbiamo trovate nell'App Store (Spagna, Italia e Germania, ottobre 2026). LibreView si usa nel browser su libreview.com; sul telefono le tue letture sono nell'app Libre." },
        { q: "Posso accedere a LibreLinkUp con l'account LibreView?", a: "No. LibreLinkUp è l'app dei follower e ha un account suo. Va invitato da App collegate nell'app Libre di chi porta il sensore.", link: "librelinkup-not-working" },
        { q: "Dulce ha bisogno del mio account LibreView?", a: "No. Dulce accede con un account LibreLinkUp con cui condividi le tue letture. Con i dati di LibreLink o LibreView non può accedere." },
      ],
      fi: [
        { q: "Mikä LibreView on?", a: "Se on Abbottin pilvipalvelu FreeStyle Libre -tiedoille. Sinä ja hoitotiimisi näette siellä raportteja lukemistasi, kuten AGP-raportin ja ajan tavoitealueella." },
        { q: "Millä käyttäjätunnuksella ja salasanalla kirjaudun LibreView'hun?", a: "Samoilla kuin sovelluksessa, jolla luet sensoria (FreeStyle LibreLink tai FreeStyle Libre 3). Jos käytät sitä sovellusta, sinulla on jo LibreView-tili." },
        { q: "Unohdin LibreView-salasanani. Mitä teen?", a: "Se on sama salasana kuin Libre-sovelluksessasi. Valitse kirjautuessa Unohditko salasanan ja seuraa Abbottin sähköpostilla lähettämää linkkiä. Jos et vieläkään pääse sisään, ota yhteyttä Abbottiin omassa maassasi." },
        { q: "Onko LibreView-sovellusta?", a: "Emme löytäneet sellaista App Storesta (Espanja, Italia ja Saksa, lokakuu 2026). LibreView'ta käytetään selaimessa osoitteessa libreview.com; puhelimessa lukemasi ovat Libre-sovelluksessa." },
        { q: "Voinko kirjautua LibreLinkUpiin LibreView-tililläni?", a: "Et. LibreLinkUp on seuraajan sovellus, ja sillä on oma tilinsä. Se kutsutaan sensoria käyttävän Libre-sovelluksesta kohdasta Yhdistetyt sovellukset.", link: "librelinkup-not-working" },
        { q: "Tarvitseeko Dulce LibreView-tiliäni?", a: "Ei. Dulce kirjautuu LibreLinkUp-tilillä, jolle jaat lukemasi. LibreLink- tai LibreView-tunnuksillasi se ei pääse sisään." },
      ],
      nl: [
        { q: "Wat is LibreView?", a: "Het cloudplatform van Abbott voor FreeStyle Libre-gegevens. Jij en je zorgteam zien daar rapporten van je metingen, zoals het AGP-rapport met tijd binnen bereik." },
        { q: "Welke gebruikersnaam en welk wachtwoord gebruik ik voor LibreView?", a: "Dezelfde als in de app waarmee je je sensor uitleest (FreeStyle LibreLink of FreeStyle Libre 3). Gebruik je die app, dan heb je al een LibreView-account." },
        { q: "Ik ben mijn LibreView-wachtwoord vergeten. Wat nu?", a: "Het is hetzelfde wachtwoord als van je Libre-app. Kies bij het inloggen Wachtwoord vergeten en volg de link die Abbott je mailt. Kom je er nog steeds niet in, neem dan contact op met Abbott in je land." },
        { q: "Is er een LibreView-app?", a: "We vonden er geen in de App Store (Spanje, Italië en Duitsland, oktober 2026). LibreView gebruik je in een browser op libreview.com; op je telefoon staan je metingen in de Libre-app." },
        { q: "Kan ik met mijn LibreView-account inloggen bij LibreLinkUp?", a: "Nee. LibreLinkUp is de app voor volgers en heeft een eigen account. Het moet worden uitgenodigd via Verbonden apps in de Libre-app van degene met de sensor.", link: "librelinkup-not-working" },
        { q: "Heeft Dulce mijn LibreView-account nodig?", a: "Nee. Dulce logt in met een LibreLinkUp-account waarmee je je metingen deelt. Met je LibreLink- of LibreView-gegevens kan het niet inloggen." },
      ],
      nb: [
        { q: "Hva er LibreView?", a: "Det er Abbotts skyplattform for FreeStyle Libre-data. Du og behandlerne dine kan se rapporter over målingene dine der, som AGP-rapporten med tid i målområdet." },
        { q: "Hvilket brukernavn og passord bruker jeg for LibreView?", a: "De samme som i appen du leser sensoren med (FreeStyle LibreLink eller FreeStyle Libre 3). Bruker du den appen, har du allerede en LibreView-konto." },
        { q: "Jeg har glemt LibreView-passordet. Hva gjør jeg?", a: "Det er samme passord som i Libre-appen. Bruk valget for glemt passord ved pålogging og følg lenken Abbott sender på e-post. Kommer du fortsatt ikke inn, kontakt Abbott i landet ditt." },
        { q: "Finnes det en LibreView-app?", a: "Vi fant ingen i App Store (Spania, Italia og Tyskland, oktober 2026). LibreView brukes i en nettleser på libreview.com; på telefonen ligger målingene i Libre-appen." },
        { q: "Kan jeg logge på LibreLinkUp med LibreView-kontoen?", a: "Nei. LibreLinkUp er følgerappen og har sin egen konto. Den må inviteres fra Tilkoblede apper i Libre-appen til den som har sensoren.", link: "librelinkup-not-working" },
        { q: "Trenger Dulce LibreView-kontoen min?", a: "Nei. Dulce logger på med en LibreLinkUp-konto du deler målingene dine med. Den kan ikke logge på med LibreLink- eller LibreView-detaljene dine." },
      ],
      sv: [
        { q: "Vad är LibreView?", a: "Det är Abbotts molnplattform för FreeStyle Libre-data. Du och ditt vårdteam kan se rapporter över dina mätvärden där, som AGP-rapporten med tid inom målområdet." },
        { q: "Vilket användarnamn och lösenord använder jag för LibreView?", a: "Samma som i appen du läser av sensorn med (FreeStyle LibreLink eller FreeStyle Libre 3). Om du använder den appen har du redan ett LibreView-konto." },
        { q: "Jag har glömt mitt LibreView-lösenord. Vad gör jag?", a: "Det är samma lösenord som i Libre-appen. Använd alternativet för glömt lösenord vid inloggningen och följ länken som Abbott mejlar dig. Kommer du ändå inte in, kontakta Abbott i ditt land." },
        { q: "Finns det en LibreView-app?", a: "Vi hittade ingen i App Store (Spanien, Italien och Tyskland, oktober 2026). LibreView används i en webbläsare på libreview.com; på telefonen finns dina mätvärden i Libre-appen." },
        { q: "Kan jag logga in i LibreLinkUp med mitt LibreView-konto?", a: "Nej. LibreLinkUp är följarappen och har ett eget konto. Den måste bjudas in från Anslutna appar i Libre-appen hos den som bär sensorn.", link: "librelinkup-not-working" },
        { q: "Behöver Dulce mitt LibreView-konto?", a: "Nej. Dulce loggar in med ett LibreLinkUp-konto som du delar dina mätvärden med. Den kan inte logga in med dina LibreLink- eller LibreView-uppgifter." },
      ],
      ru: [
        { q: "Что такое LibreView?", a: "Это облачная платформа Abbott для данных FreeStyle Libre. Там вы и ваша лечащая команда видите отчёты по вашим показаниям, например отчёт AGP со временем в диапазоне." },
        { q: "Какие логин и пароль использовать для LibreView?", a: "Те же, что в приложении, которым вы читаете сенсор (FreeStyle LibreLink или FreeStyle Libre 3). Если вы им пользуетесь, аккаунт LibreView у вас уже есть." },
        { q: "Я забыл(а) пароль LibreView. Что делать?", a: "Это тот же пароль, что и в приложении Libre. Нажмите «Забыли пароль» при входе и перейдите по ссылке из письма Abbott. Если войти так и не удаётся, обратитесь в Abbott в вашей стране." },
        { q: "Есть ли приложение LibreView?", a: "Мы не нашли его в App Store (Испания, Италия и Германия, октябрь 2026). LibreView открывается в браузере на libreview.com; на телефоне ваши показания — в приложении Libre." },
        { q: "Можно ли войти в LibreLinkUp с аккаунтом LibreView?", a: "Нет. LibreLinkUp — приложение для наблюдателей со своим аккаунтом. Его нужно пригласить из «Подключённых приложений» в приложении Libre человека с сенсором.", link: "librelinkup-not-working" },
        { q: "Нужен ли Dulce мой аккаунт LibreView?", a: "Нет. Dulce входит через аккаунт LibreLinkUp, с которым вы делитесь показаниями. Войти с данными LibreLink или LibreView он не может." },
      ],
    },
  },
  {
    id: "glucose-apps-compared",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-24",
    dateModified: "2026-12-25",
    slug: {
      es: "alternativa-sweet-dreams",
      en: "sweet-dreams-alternative",
      de: "sweet-dreams-alternative",
      fr: "alternative-sweet-dreams",
      it: "alternativa-sweet-dreams",
      nl: "sweet-dreams-alternatief",
      sv: "sweet-dreams-alternativ",
      nb: "sweet-dreams-alternativ",
      fi: "sweet-dreams-vaihtoehto",
    },
    title: {
      es: "Alternativas a Sweet Dreams y LibreLinkUp: apps Libre para iPhone",
      en: "Sweet Dreams and LibreLinkUp alternatives: Libre apps compared",
      de: "Alternativen zu Sweet Dreams und LibreLinkUp im Vergleich",
      fr: "Alternatives à Sweet Dreams et LibreLinkUp : apps Libre comparées",
      it: "Alternative a Sweet Dreams e LibreLinkUp: app Libre a confronto",
      nl: "Sweet Dreams en LibreLinkUp alternatief: Libre-apps vergeleken",
      sv: "Alternativ till Sweet Dreams och LibreLinkUp: Libre-appar",
      nb: "Alternativ til Sweet Dreams og LibreLinkUp: Libre-apper",
      fi: "Sweet Dreams- ja LibreLinkUp-vaihtoehdot: Libre-sovellukset",
    },
    description: {
      es: "Dulce, Sweet Dreams, Gluroo y LibreLinkUp comparadas con honestidad: sensores, pantalla de bloqueo, Apple Watch, idiomas, precio y cómo cambiar en un minuto.",
      en: "Dulce, Sweet Dreams, Gluroo and LibreLinkUp compared honestly: sensors, Lock Screen, Apple Watch, languages, price, and how to switch in a minute.",
      de: "Dulce, Sweet Dreams, Gluroo und LibreLinkUp ehrlich verglichen: Sensoren, Sperrbildschirm, Apple Watch, Sprachen, Preis und Wechsel in einer Minute.",
      fr: "Dulce, Sweet Dreams, Gluroo et LibreLinkUp comparées : capteurs, écran verrouillé, Apple Watch, langues, prix et comment changer en une minute.",
      it: "Dulce, Sweet Dreams, Gluroo e LibreLinkUp a confronto: sensori, schermata di blocco, Apple Watch, lingue, prezzo e come cambiare in un minuto.",
      nl: "Dulce, Sweet Dreams, Gluroo en LibreLinkUp eerlijk vergeleken: sensoren, toegangsscherm, Apple Watch, talen, prijs en hoe je in een minuut overstapt.",
      sv: "Dulce, Sweet Dreams, Gluroo och LibreLinkUp jämförda ärligt: sensorer, låsskärm, Apple Watch, språk, pris och hur du byter app på en minut.",
      nb: "Dulce, Sweet Dreams, Gluroo og LibreLinkUp ærlig sammenlignet: sensorer, låseskjerm, Apple Watch, språk, pris og hvordan du bytter på et minutt.",
      fi: "Dulce, Sweet Dreams, Gluroo ja LibreLinkUp rehellisesti vertailussa: sensorit, lukitusnäyttö, Apple Watch, kielet, hinta ja vaihto minuutissa.",
    },
    summary: {
      es: "Sweet Dreams, Gluroo y Dulce leen los mismos datos de LibreLinkUp y los muestran en la pantalla de bloqueo, widgets o Apple Watch, así que puedes cambiar de una a otra sin tocar el sensor. Dulce es la opción si quieres la app en español, un diario de hidratos e insulina gratis y seguidores gratis. Dulce y Sweet Dreams leen también Dexcom, Medtronic, Eversense, Medtrum y Nightscout, y Sweet Dreams además lee bombas Tandem. Pasarte a Dulce lleva un minuto con el mismo usuario de LibreLinkUp.",
      en: "Sweet Dreams, Gluroo and Dulce all read the same LibreLinkUp data and show it on the Lock Screen, widgets or Apple Watch, so you can switch between them without touching your sensor. Dulce is the pick if you want the app in Spanish, German, French or Italian, a free carbs and insulin logbook and free followers. Dulce and Sweet Dreams both read Dexcom, Medtronic, Eversense, Medtrum and Nightscout too, and Sweet Dreams also reads Tandem pumps. Switching to Dulce takes a minute with the same LibreLinkUp login.",
      de: "Sweet Dreams, Gluroo und Dulce lesen dieselben LibreLinkUp-Daten und zeigen sie auf Sperrbildschirm, Widgets oder Apple Watch, du kannst also wechseln, ohne den Sensor anzufassen. Dulce passt, wenn du die App auf Deutsch willst, ein kostenloses Logbuch für Kohlenhydrate und Insulin und kostenlose Follower. Dulce und Sweet Dreams lesen auch Dexcom, Medtronic, Eversense, Medtrum und Nightscout, Sweet Dreams zusätzlich Tandem-Pumpen. Der Wechsel zu Dulce dauert eine Minute, mit demselben LibreLinkUp-Login.",
      fr: "Sweet Dreams, Gluroo et Dulce lisent les mêmes données LibreLinkUp et les affichent sur l'écran verrouillé, les widgets ou l'Apple Watch, donc tu peux passer de l'une à l'autre sans toucher au capteur. Dulce est le bon choix si tu veux l'app en français, un journal des glucides et de l'insuline gratuit et des abonnés gratuits. Dulce et Sweet Dreams lisent aussi Dexcom, Medtronic, Eversense, Medtrum et Nightscout, et Sweet Dreams lit en plus les pompes Tandem. Passer à Dulce prend une minute, avec le même identifiant LibreLinkUp.",
      it: "Sweet Dreams, Gluroo e Dulce leggono gli stessi dati di LibreLinkUp e li mostrano sulla schermata di blocco, nei widget o su Apple Watch, quindi puoi passare dall'una all'altra senza toccare il sensore. Dulce fa per te se vuoi l'app in italiano, un diario gratuito di carboidrati e insulina e follower gratuiti. Dulce e Sweet Dreams leggono anche Dexcom, Medtronic, Eversense, Medtrum e Nightscout, e Sweet Dreams legge in più i microinfusori Tandem. Passare a Dulce richiede un minuto, con lo stesso accesso di LibreLinkUp.",
      nl: "Sweet Dreams, Gluroo en Dulce lezen allemaal dezelfde LibreLinkUp-gegevens en tonen die op het toegangsscherm, in widgets of op de Apple Watch, dus je kunt tussen ze wisselen zonder iets aan je sensor te veranderen. Dulce is de keuze als je de app in het Nederlands of een andere eigen taal wilt, met een gratis logboek voor koolhydraten en insuline en gratis volgers. Dulce en Sweet Dreams lezen ook Dexcom, Medtronic, Eversense, Medtrum en Nightscout, en Sweet Dreams leest daarnaast Tandem-pompen. Overstappen naar Dulce kost een minuut met dezelfde LibreLinkUp-login.",
      sv: "Sweet Dreams, Gluroo och Dulce läser alla samma LibreLinkUp-data och visar dem på låsskärmen, i widgetar eller på Apple Watch, så du kan byta mellan dem utan att röra sensorn. Dulce är valet om du vill ha appen på svenska, en gratis loggbok för kolhydrater och insulin och gratis följare. Dulce och Sweet Dreams läser också Dexcom, Medtronic, Eversense, Medtrum och Nightscout, och Sweet Dreams läser dessutom Tandem-pumpar. Att byta till Dulce tar en minut med samma LibreLinkUp-inloggning.",
      nb: "Sweet Dreams, Gluroo og Dulce leser alle de samme LibreLinkUp-dataene og viser dem på låseskjermen, i widgeter eller på Apple Watch, så du kan bytte mellom dem uten å røre sensoren. Dulce er valget hvis du vil ha appen på norsk eller et annet av språkene sine, en gratis loggbok for karbohydrater og insulin og gratis følgere. Dulce og Sweet Dreams leser også Dexcom, Medtronic, Eversense, Medtrum og Nightscout, og Sweet Dreams leser i tillegg Tandem-pumper. Å bytte til Dulce tar et minutt med den samme LibreLinkUp-påloggingen.",
      fi: "Sweet Dreams, Gluroo ja Dulce lukevat kaikki samoja LibreLinkUp-tietoja ja näyttävät ne lukitusnäytöllä, widgeteissä tai Apple Watchissa, joten voit vaihtaa niiden välillä koskematta sensoriin. Dulce on oikea valinta, jos haluat sovelluksen omalla kielelläsi, kuten suomeksi, ilmaisen hiilihydraatti- ja insuliinilokikirjan ja ilmaiset seuraajat. Dulce ja Sweet Dreams lukevat myös Dexcomia, Medtronicia, Eversensea, Medtrumia ja Nightscoutia, ja Sweet Dreams lukee lisäksi Tandem-pumppuja. Dulceen vaihtaminen vie minuutin samoilla LibreLinkUp-tunnuksilla.",
    },
    keywords: {
      es: ["alternativa sweet dreams", "sweet dreams diabetes", "app glucosa libre iphone", "mejor app freestyle libre apple watch", "app librelinkup iphone"],
      en: ["sweet dreams alternative", "sweet dreams diabetes app", "best libre app for iphone", "freestyle libre apple watch app", "librelinkup app iphone"],
      de: ["sweet dreams alternative", "sweet dreams diabetes", "libre app iphone", "beste app freestyle libre apple watch", "librelinkup app iphone"],
      fr: ["alternative sweet dreams", "sweet dreams diabète", "app glycémie libre iphone", "meilleure app freestyle libre apple watch", "app librelinkup iphone"],
      it: ["alternativa sweet dreams", "sweet dreams diabete", "app glicemia libre iphone", "migliore app freestyle libre apple watch", "app librelinkup iphone"],
      nl: ["sweet dreams alternatief","sweet dreams diabetes app","beste libre app iphone","freestyle libre apple watch app","librelinkup alternatief","librelinkup app iphone"],
      sv: ["sweet dreams alternativ","sweet dreams diabetes app","bästa libre app iphone","librelinkup app iphone","freestyle libre app apple watch"],
      nb: ["sweet dreams alternativ","sweet dreams diabetes app","beste libre app iphone","librelinkup alternativ","librelinkup app iphone","freestyle libre app apple watch"],
      fi: ["sweet dreams vaihtoehto","sweet dreams diabetes sovellus","paras libre sovellus iphonelle","librelinkup sovellus iphone","freestyle libre apple watch sovellus","librelinkup vaihtoehto"],
    },
    image: "/guides/widgets-everywhere.jpg",
    imageAlt: {
      es: "La glucosa del Libre en la pantalla de bloqueo, los widgets y el Apple Watch con Dulce",
      en: "Libre glucose on the Lock Screen, widgets and Apple Watch with Dulce",
      de: "Libre-Werte auf Sperrbildschirm, Widgets und Apple Watch mit Dulce",
      fr: "La glycémie Libre sur l'écran verrouillé, les widgets et l'Apple Watch avec Dulce",
      it: "La glicemia del Libre sulla schermata di blocco, nei widget e su Apple Watch con Dulce",
      nl: "Libre-glucose op het toegangsscherm, in widgets en op de Apple Watch met Dulce",
      sv: "Libre-glukos på låsskärmen, i widgetar och på Apple Watch med Dulce",
      nb: "Libre-glukose på låseskjermen, i widgeter og på Apple Watch med Dulce",
      fi: "Libre-glukoosi lukitusnäytöllä, widgeteissä ja Apple Watchissa Dulcen avulla",
    },
    related: ["lock-screen", "apple-watch", "widgets", "gluroo-alternative", "librelinkup-alternative"],
    faq: {
      es: [
        { q: "¿Qué es Sweet Dreams?", a: "Una app para iPhone que muestra la glucosa de varios MCG (FreeStyle Libre vía LibreLinkUp, Dexcom, Medtronic y otros) en la pantalla de bloqueo, widgets y Apple Watch. Su ficha del App Store está en inglés." },
        { q: "¿Cuál es la mejor alternativa a Sweet Dreams para un FreeStyle Libre?", a: "Si llevas un Libre y quieres la app en español, con diario de carbohidratos e insulina gratis y seguidores gratis, Dulce. También lee Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist y Nightscout. Si llevas una bomba Tandem, que Dulce no lee, Sweet Dreams es mejor opción." },
        { q: "¿Tengo que cambiar algo en el sensor para pasarme a Dulce?", a: "No. Dulce usa la misma cuenta de LibreLinkUp que tu app actual. Solo inicias sesión con ese correo y esa contraseña." },
        { q: "¿Qué sensores lee Dulce?", a: "FreeStyle Libre 2, 2 Plus, 3 y 3 Plus a través de LibreLinkUp, Dexcom G6, G7 y ONE+ a través de Dexcom Share, Medtronic a través de CareLink, Eversense 365 y E3 a través de Eversense NOW, Medtrum a través de EasyView, LinX, twiist y Nightscout." },
        { q: "¿Hay alguna alternativa a la app LibreLinkUp?", a: "Sí. Apps como Dulce inician sesión con la misma cuenta de LibreLinkUp y muestran las mismas lecturas en la pantalla de bloqueo, los widgets y el Apple Watch, con sus propios avisos. No cambia nada en el sensor ni en el móvil que lo lee." },
      ],
      en: [
        { q: "What is Sweet Dreams?", a: "An iPhone app that shows glucose from several CGMs (FreeStyle Libre through LibreLinkUp, Dexcom, Medtronic and others) on the Lock Screen, widgets and Apple Watch. Its App Store listing is in English." },
        { q: "What's the best Sweet Dreams alternative for a FreeStyle Libre?", a: "If you wear a Libre and want the app in your language, with a free carbs and insulin logbook and free followers, Dulce. It also reads Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist and Nightscout. If you use a Tandem pump, which Dulce doesn't read, Sweet Dreams is the better choice." },
        { q: "Do I have to change anything on my sensor to switch to Dulce?", a: "No. Dulce uses the same LibreLinkUp account as your current app. You just sign in with that email and password." },
        { q: "Which sensors does Dulce read?", a: "FreeStyle Libre 2, 2 Plus, 3 and 3 Plus through LibreLinkUp, Dexcom G6, G7 and ONE+ through Dexcom Share, Medtronic through CareLink, Eversense 365 and E3 through Eversense NOW, Medtrum through EasyView, LinX, twiist and Nightscout." },
        { q: "Is there an alternative to the LibreLinkUp app?", a: "Yes. Apps like Dulce sign in with the same LibreLinkUp account and show the same readings on the iPhone Lock Screen, widgets and Apple Watch, with their own alerts. Nothing changes on the sensor or on the phone that reads it." },
      ],
      de: [
        { q: "Was ist Sweet Dreams?", a: "Eine iPhone-App, die Werte mehrerer CGMs (FreeStyle Libre über LibreLinkUp, Dexcom, Medtronic und andere) auf Sperrbildschirm, Widgets und Apple Watch zeigt. Ihr App-Store-Eintrag ist auf Englisch." },
        { q: "Was ist die beste Sweet-Dreams-Alternative für einen FreeStyle Libre?", a: "Wenn du einen Libre trägst und die App auf Deutsch willst, mit kostenlosem Logbuch für Kohlenhydrate und Insulin und kostenlosen Followern: Dulce. Es liest auch Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist und Nightscout. Mit einer Tandem-Pumpe, die Dulce nicht liest, ist Sweet Dreams die bessere Wahl." },
        { q: "Muss ich am Sensor etwas ändern, um zu Dulce zu wechseln?", a: "Nein. Dulce nutzt dasselbe LibreLinkUp-Konto wie deine jetzige App. Du meldest dich nur mit dieser E-Mail und dem Passwort an." },
        { q: "Welche Sensoren liest Dulce?", a: "FreeStyle Libre 2, 2 Plus, 3 und 3 Plus über LibreLinkUp, Dexcom G6, G7 und ONE+ über Dexcom Share, Medtronic über CareLink, Eversense 365 und E3 über Eversense NOW, Medtrum über EasyView, LinX, twiist und Nightscout." },
        { q: "Gibt es eine Alternative zur LibreLinkUp-App?", a: "Ja. Apps wie Dulce melden sich mit demselben LibreLinkUp-Konto an und zeigen dieselben Werte auf Sperrbildschirm, Widgets und Apple Watch, mit eigenen Warnungen. Am Sensor und am Handy, das ihn ausliest, ändert sich nichts." },
      ],
      fr: [
        { q: "C'est quoi, Sweet Dreams ?", a: "Une app iPhone qui affiche la glycémie de plusieurs capteurs (FreeStyle Libre via LibreLinkUp, Dexcom, Medtronic et d'autres) sur l'écran verrouillé, les widgets et l'Apple Watch. Sa fiche App Store est en anglais." },
        { q: "Quelle est la meilleure alternative à Sweet Dreams pour un FreeStyle Libre ?", a: "Si tu portes un Libre et veux l'app en français, avec un journal des glucides et de l'insuline gratuit et des abonnés gratuits : Dulce. Dulce lit aussi Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist et Nightscout. Avec une pompe Tandem, que Dulce ne lit pas, Sweet Dreams est un meilleur choix." },
        { q: "Dois-je changer quelque chose sur mon capteur pour passer à Dulce ?", a: "Non. Dulce utilise le même compte LibreLinkUp que ton app actuelle. Tu te connectes simplement avec cet e-mail et ce mot de passe." },
        { q: "Quels capteurs Dulce lit-il ?", a: "Les FreeStyle Libre 2, 2 Plus, 3 et 3 Plus via LibreLinkUp, les Dexcom G6, G7 et ONE+ via Dexcom Share, Medtronic via CareLink, Eversense 365 et E3 via Eversense NOW, Medtrum via EasyView, LinX, twiist et Nightscout." },
        { q: "Existe-t-il une alternative à l'app LibreLinkUp ?", a: "Oui. Des apps comme Dulce se connectent avec le même compte LibreLinkUp et affichent les mêmes mesures sur l'écran verrouillé, les widgets et l'Apple Watch, avec leurs propres alertes. Rien ne change sur le capteur ni sur le téléphone qui le lit." },
      ],
      it: [
        { q: "Cos'è Sweet Dreams?", a: "Un'app per iPhone che mostra la glicemia di diversi CGM (FreeStyle Libre tramite LibreLinkUp, Dexcom, Medtronic e altri) sulla schermata di blocco, nei widget e su Apple Watch. La sua scheda dell'App Store è in inglese." },
        { q: "Qual è la migliore alternativa a Sweet Dreams per un FreeStyle Libre?", a: "Se porti un Libre e vuoi l'app in italiano, con diario di carboidrati e insulina gratis e follower gratis: Dulce. Legge anche Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist e Nightscout. Con un microinfusore Tandem, che Dulce non legge, Sweet Dreams è la scelta migliore." },
        { q: "Devo cambiare qualcosa sul sensore per passare a Dulce?", a: "No. Dulce usa lo stesso account LibreLinkUp della tua app attuale. Basta accedere con quell'email e quella password." },
        { q: "Quali sensori legge Dulce?", a: "FreeStyle Libre 2, 2 Plus, 3 e 3 Plus tramite LibreLinkUp, Dexcom G6, G7 e ONE+ tramite Dexcom Share, Medtronic tramite CareLink, Eversense 365 ed E3 tramite Eversense NOW, Medtrum tramite EasyView, LinX, twiist e Nightscout." },
        { q: "Esiste un'alternativa all'app LibreLinkUp?", a: "Sì. App come Dulce accedono con lo stesso account LibreLinkUp e mostrano le stesse letture su schermata di blocco, widget e Apple Watch, con avvisi propri. Non cambia nulla sul sensore né sul telefono che lo legge." },
      ],
      nl: [
        { q: "Wat is Sweet Dreams?", a: "Een iPhone-app die glucose van verschillende CGM's (FreeStyle Libre via LibreLinkUp, Dexcom, Medtronic, Eversense en andere) toont op het toegangsscherm, in widgets en op de Apple Watch. De App Store-pagina is in het Engels." },
        { q: "Wat is het beste alternatief voor Sweet Dreams bij een FreeStyle Libre?", a: "Draag je een Libre en wil je de app in je eigen taal, met een gratis logboek voor koolhydraten en insuline en gratis volgers, dan Dulce. Dulce leest ook Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist en Nightscout. Heb je een Tandem-pomp, die Dulce niet leest, dan is Sweet Dreams de betere keuze." },
        { q: "Moet ik iets aan mijn sensor veranderen om over te stappen op Dulce?", a: "Nee. Dulce gebruikt hetzelfde LibreLinkUp-account als je huidige app. Je logt gewoon in met dat e-mailadres en wachtwoord." },
        { q: "Welke sensoren leest Dulce?", a: "FreeStyle Libre 2, 2 Plus, 3 en 3 Plus via LibreLinkUp, Dexcom G6, G7 en ONE+ via Dexcom Share, Medtronic via CareLink, Eversense 365 en E3 via Eversense NOW, Medtrum via EasyView, LinX, twiist en Nightscout." },
        { q: "Is er een alternatief voor de LibreLinkUp-app?", a: "Ja. Apps zoals Dulce loggen in met hetzelfde LibreLinkUp-account en tonen dezelfde metingen op het toegangsscherm van de iPhone, in widgets en op de Apple Watch, met hun eigen alarmen. Aan de sensor en de telefoon die hem uitleest, verandert niets." },
      ],
      sv: [
        { q: "Vad är Sweet Dreams?", a: "En iPhone-app som visar glukos från flera CGM (FreeStyle Libre via LibreLinkUp, Dexcom, Medtronic, Eversense med flera) på låsskärmen, i widgetar och på Apple Watch. Dess App Store-sida är på engelska." },
        { q: "Vilket är det bästa alternativet till Sweet Dreams för FreeStyle Libre?", a: "Dulce, om du har Libre och vill ha appen på ditt språk, med en gratis loggbok för kolhydrater och insulin och gratis följare. Dulce läser också Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist och Nightscout. Har du en Tandem-pump, som Dulce inte läser, är Sweet Dreams det bättre valet." },
        { q: "Måste jag ändra något på sensorn för att byta till Dulce?", a: "Nej. Dulce använder samma LibreLinkUp-konto som din nuvarande app. Du loggar bara in med den e-posten och det lösenordet." },
        { q: "Vilka sensorer läser Dulce?", a: "FreeStyle Libre 2, 2 Plus, 3 och 3 Plus via LibreLinkUp, Dexcom G6, G7 och ONE+ via Dexcom Share, Medtronic via CareLink, Eversense 365 och E3 via Eversense NOW, Medtrum via EasyView, LinX, twiist och Nightscout." },
        { q: "Finns det ett alternativ till LibreLinkUp-appen?", a: "Ja. Appar som Dulce loggar in med samma LibreLinkUp-konto och visar samma mätvärden på iPhonens låsskärm, i widgetar och på Apple Watch, med egna larm. Ingenting ändras på sensorn eller på telefonen som läser den." },
      ],
      nb: [
        { q: "Hva er Sweet Dreams?", a: "En iPhone-app som viser glukose fra flere CGM-er (FreeStyle Libre via LibreLinkUp, Dexcom, Medtronic og andre) på låseskjermen, i widgeter og på Apple Watch. App Store-siden er på engelsk." },
        { q: "Hva er det beste alternativet til Sweet Dreams for FreeStyle Libre?", a: "Bruker du Libre og vil ha appen på ditt språk, med en gratis loggbok for karbohydrater og insulin og gratis følgere, er det Dulce. Dulce leser også Dexcom, Medtronic, Eversense, Medtrum, LinX, twiist og Nightscout. Bruker du en Tandem-pumpe, som Dulce ikke leser, er Sweet Dreams et bedre valg." },
        { q: "Må jeg endre noe på sensoren for å bytte til Dulce?", a: "Nei. Dulce bruker den samme LibreLinkUp-kontoen som den nåværende appen din. Du logger bare på med den e-posten og det passordet." },
        { q: "Hvilke sensorer leser Dulce?", a: "FreeStyle Libre 2, 2 Plus, 3 og 3 Plus via LibreLinkUp, Dexcom G6, G7 og ONE+ via Dexcom Share, Medtronic via CareLink, Eversense 365 og E3 via Eversense NOW, Medtrum via EasyView, LinX, twiist og Nightscout." },
        { q: "Finnes det et alternativ til LibreLinkUp-appen?", a: "Ja. Apper som Dulce logger på med den samme LibreLinkUp-kontoen og viser de samme målingene på låseskjermen på iPhone, i widgeter og på Apple Watch, med egne alarmer. Ingenting endres på sensoren eller på telefonen som leser den." },
      ],
      fi: [
        { q: "Mikä on Sweet Dreams?", a: "iPhone-sovellus, joka näyttää useiden sensorien glukoosin (FreeStyle Libre LibreLinkUpin kautta, Dexcom, Medtronic ja muita) lukitusnäytöllä, widgeteissä ja Apple Watchissa. Sen App Store -sivu on englanniksi." },
        { q: "Mikä on paras Sweet Dreams -vaihtoehto FreeStyle Librelle?", a: "Jos käytät Librea ja haluat sovelluksen omalla kielelläsi, ilmaisen hiilihydraatti- ja insuliinilokikirjan ja ilmaiset seuraajat, Dulce. Se lukee myös Dexcomia, Medtronicia, Eversensea, Medtrumia, LinXiä, twiistiä ja Nightscoutia. Jos käytät Tandem-pumppua, jota Dulce ei lue, Sweet Dreams on parempi valinta." },
        { q: "Pitääkö sensorissani muuttaa jotain, jos vaihdan Dulceen?", a: "Ei. Dulce käyttää samaa LibreLinkUp-tiliä kuin nykyinen sovelluksesi. Kirjaudut vain sillä sähköpostilla ja salasanalla." },
        { q: "Mitä sensoreita Dulce lukee?", a: "FreeStyle Libre 2:ta, 2 Plusia, 3:a ja 3 Plusia LibreLinkUpin kautta, Dexcom G6:ta, G7:ää ja ONE+:aa Dexcom Sharen kautta, Medtronicia CareLinkin kautta, Eversense 365:tä ja E3:a Eversense NOW'n kautta, Medtrumia EasyViewin kautta sekä LinXiä, twiistiä ja Nightscoutia." },
        { q: "Onko LibreLinkUp-sovellukselle vaihtoehtoa?", a: "Kyllä. Dulcen kaltaiset sovellukset kirjautuvat samalla LibreLinkUp-tilillä ja näyttävät samat lukemat iPhonen lukitusnäytöllä, widgeteissä ja Apple Watchissa omine hälytyksineen. Sensorissa tai sitä lukevassa puhelimessa ei muutu mitään." },
      ],
    },
  },
  {
    id: "dexcom",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-25",
    dateModified: "2026-12-25",
    slug: {
      es: "dexcom-en-apple-watch-y-pantalla-de-bloqueo",
      en: "dexcom-on-apple-watch-and-lock-screen",
      de: "dexcom-auf-apple-watch-und-sperrbildschirm",
      fr: "dexcom-apple-watch-ecran-verrouille",
      it: "dexcom-apple-watch-schermata-di-blocco",
      fi: "dexcom-apple-watch-lukitusnaytto",
      nl: "dexcom-op-apple-watch-en-toegangsscherm",
      nb: "dexcom-pa-apple-watch-og-laseskjermen",
      sv: "dexcom-pa-apple-watch-och-lasskarmen",
      ru: "dexcom-na-apple-watch-i-ekrane-blokirovki",
    },
    title: {
      es: "Dexcom en Apple Watch, pantalla de bloqueo y CarPlay con Dulce",
      en: "Dexcom widget, Apple Watch and CarPlay on iPhone with Dulce",
      de: "Dexcom auf Apple Watch, Sperrbildschirm und CarPlay mit Dulce",
      fr: "Dexcom sur Apple Watch, écran verrouillé et CarPlay avec Dulce",
      it: "Dexcom su Apple Watch, schermata di blocco e CarPlay con Dulce",
      fi: "Dexcom Apple Watchissa, lukitusnäytöllä ja CarPlayssa",
      nl: "Dexcom op Apple Watch, toegangsscherm en CarPlay met Dulce",
      nb: "Dexcom på Apple Watch, låseskjermen og CarPlay med Dulce",
      sv: "Dexcom på Apple Watch, låsskärmen och CarPlay med Dulce",
      ru: "Dexcom на Apple Watch, экране блокировки и в CarPlay",
    },
    description: {
      es: "Cómo ver tu Dexcom G6, G7 o ONE+ en la pantalla de bloqueo, la Dynamic Island, el Apple Watch y CarPlay: Dexcom Share, qué necesitas y cómo conectarlo.",
      en: "Your Dexcom G6, G7 or ONE+ in an iPhone widget, on the Lock Screen, Apple Watch and CarPlay: how Dexcom Share works, what you need, how to connect.",
      de: "So siehst du deinen Dexcom G6, G7 oder ONE+ auf Sperrbildschirm, Dynamic Island, Apple Watch und CarPlay: Dexcom Share, was du brauchst, wie du verbindest.",
      fr: "Voir ton Dexcom G6, G7 ou ONE+ sur l'écran verrouillé, la Dynamic Island, l'Apple Watch et CarPlay : Dexcom Share, ce qu'il te faut, comment te connecter.",
      it: "Vedi il tuo Dexcom G6, G7 o ONE+ sulla schermata di blocco, nella Dynamic Island, su Apple Watch e CarPlay: Dexcom Share, cosa serve e come collegarlo.",
      fi: "Dexcom G6, G7 tai ONE+ iPhonen widgetissä, lukitusnäytöllä, Apple Watchissa ja CarPlayssa: miten Dexcom Share toimii, mitä tarvitset ja miten yhdistät.",
      nl: "Je Dexcom G6, G7 of ONE+ in een iPhone-widget, op het toegangsscherm, de Apple Watch en CarPlay: hoe Dexcom Share werkt, wat je nodig hebt en hoe je verbindt.",
      nb: "Dexcom G6, G7 eller ONE+ i en iPhone-widget, på låseskjermen, Apple Watch og CarPlay: hvordan Dexcom Share virker, hva du trenger og hvordan du kobler til.",
      sv: "Din Dexcom G6, G7 eller ONE+ i en iPhone-widget, på låsskärmen, Apple Watch och CarPlay: hur Dexcom Share fungerar, vad du behöver och hur du ansluter.",
      ru: "Dexcom G6, G7 или ONE+ в виджете iPhone, на экране блокировки, Apple Watch и в CarPlay: как работает Dexcom Share, что нужно и как подключиться.",
    },
    summary: {
      es: "Dulce muestra la glucosa de tu Dexcom G6, G7 o ONE+ en la pantalla de bloqueo del iPhone, la Dynamic Island, los widgets, el Apple Watch y, con iOS 26, CarPlay. Lee Dexcom Share con tu propia cuenta de Dexcom, así que Compartir tiene que estar activado en la app de Dexcom con al menos un seguidor invitado, y eliges la región donde creaste la cuenta. No cambia nada en tu sensor ni en la app de Dexcom.",
      en: "Dulce shows your Dexcom G6, G7 or ONE+ glucose on the iPhone Lock Screen, the Dynamic Island, widgets, Apple Watch and, with iOS 26, CarPlay. It reads Dexcom Share with your own Dexcom account, so Share must be on in the Dexcom app with at least one follower invited, and you pick the region where you created the account. Nothing changes on your sensor or in the Dexcom app.",
      de: "Dulce zeigt deinen Dexcom G6, G7 oder ONE+ Wert auf dem Sperrbildschirm des iPhone, in der Dynamic Island, in Widgets, auf der Apple Watch und mit iOS 26 in CarPlay. Es liest Dexcom Share mit deinem eigenen Dexcom-Konto; Teilen muss in der Dexcom-App aktiv sein, mit mindestens einem eingeladenen Follower, und du wählst die Region, in der du das Konto erstellt hast. An deinem Sensor und in der Dexcom-App ändert sich nichts.",
      fr: "Dulce affiche la glycémie de ton Dexcom G6, G7 ou ONE+ sur l'écran verrouillé de l'iPhone, la Dynamic Island, les widgets, l'Apple Watch et, avec iOS 26, CarPlay. Il lit Dexcom Share avec ton propre compte Dexcom : le partage doit être activé dans l'app Dexcom avec au moins un abonné invité, et tu choisis la région où tu as créé le compte. Rien ne change sur ton capteur ni dans l'app Dexcom.",
      it: "Dulce mostra la glicemia del tuo Dexcom G6, G7 o ONE+ sulla schermata di blocco dell'iPhone, nella Dynamic Island, nei widget, su Apple Watch e, con iOS 26, su CarPlay. Legge Dexcom Share con il tuo account Dexcom, quindi la condivisione deve essere attiva nell'app Dexcom con almeno un follower invitato, e scegli la regione in cui hai creato l'account. Sul sensore e nell'app Dexcom non cambia nulla.",
      fi: "Dulce näyttää Dexcom G6:n, G7:n tai ONE+:n glukoosin iPhonen lukitusnäytöllä, Dynamic Islandissa, widgeteissä, Apple Watchissa ja iOS 26:lla CarPlayssa. Se lukee Dexcom Sharea omalla Dexcom-tililläsi, joten Sharen on oltava päällä Dexcom-sovelluksessa ja vähintään yksi seuraaja kutsuttuna, ja valitset alueen, jossa loit tilin. Sensorissasi ja Dexcom-sovelluksessa ei muutu mitään.",
      nl: "Dulce laat de glucose van je Dexcom G6, G7 of ONE+ zien op het toegangsscherm van de iPhone, in het Dynamic Island, in widgets, op de Apple Watch en, met iOS 26, in CarPlay. Het leest Dexcom Share met je eigen Dexcom-account, dus Share moet aan staan in de Dexcom-app met minstens één uitgenodigde volger, en je kiest de regio waar je het account hebt aangemaakt. Aan je sensor en in de Dexcom-app verandert niets.",
      nb: "Dulce viser glukosen fra Dexcom G6, G7 eller ONE+ på låseskjermen på iPhone, i Dynamic Island, i widgeter, på Apple Watch og, med iOS 26, i CarPlay. Appen leser Dexcom Share med din egen Dexcom-konto, så Share må være på i Dexcom-appen med minst én invitert følger, og du velger regionen der du opprettet kontoen. Ingenting endres på sensoren eller i Dexcom-appen.",
      sv: "Dulce visar glukosen från din Dexcom G6, G7 eller ONE+ på iPhonens låsskärm, i Dynamic Island, i widgetar, på Apple Watch och, med iOS 26, i CarPlay. Appen läser Dexcom Share med ditt eget Dexcom-konto, så Share måste vara på i Dexcom-appen med minst en inbjuden följare, och du väljer regionen där du skapade kontot. Ingenting ändras på sensorn eller i Dexcom-appen.",
      ru: "Dulce показывает глюкозу с Dexcom G6, G7 или ONE+ на экране блокировки iPhone, в Dynamic Island, в виджетах, на Apple Watch и, с iOS 26, в CarPlay. Приложение читает Dexcom Share с вашим собственным аккаунтом Dexcom, поэтому в приложении Dexcom должен быть включён Share и приглашён хотя бы один подписчик, а при входе вы выбираете регион, где создали аккаунт. На сенсоре и в приложении Dexcom ничего не меняется.",
    },
    keywords: {
      es: ["dexcom apple watch", "dexcom pantalla de bloqueo", "dexcom g7 iphone widget", "dexcom carplay", "dexcom share app iphone", "widget dexcom iphone", "dexcom g7 apple watch"],
      en: ["dexcom apple watch", "dexcom lock screen", "dexcom g7 live activity", "dexcom carplay", "dexcom follow alternative", "dexcom widget iphone", "dexcom g7 apple watch", "dexcom apple watch complication", "dexcom g7 widget lock screen", "dexcom widget not updating"],
      de: ["dexcom apple watch", "dexcom sperrbildschirm", "dexcom g7 widget iphone", "dexcom carplay", "dexcom follow alternative", "dexcom widget", "dexcom g7 apple watch"],
      fr: ["dexcom apple watch", "dexcom écran verrouillé", "dexcom g7 widget iphone", "dexcom carplay", "alternative dexcom follow", "widget dexcom iphone", "dexcom g7 apple watch"],
      it: ["dexcom apple watch", "dexcom schermata di blocco", "dexcom g7 widget iphone", "dexcom carplay", "alternativa dexcom follow", "widget dexcom iphone", "dexcom g7 apple watch"],
      fi: ["dexcom apple watch", "dexcom lukitusnäyttö", "dexcom g7 widget iphone", "dexcom carplay", "dexcom g7 apple watch", "dexcom share iphone"],
      nl: ["dexcom apple watch", "dexcom toegangsscherm", "dexcom g7 widget iphone", "dexcom carplay", "dexcom g7 apple watch", "dexcom follow alternatief"],
      nb: ["dexcom apple watch", "dexcom låseskjerm", "dexcom g7 widget iphone", "dexcom carplay", "dexcom g7 apple watch", "dexcom follow alternativ"],
      sv: ["dexcom apple watch", "dexcom låsskärm", "dexcom g7 widget iphone", "dexcom carplay", "dexcom g7 apple watch", "dexcom follow alternativ"],
      ru: ["dexcom apple watch", "dexcom экран блокировки", "dexcom g7 виджет iphone", "dexcom carplay", "dexcom g7 apple watch", "dexcom share iphone"],
    },
    image: "/guides/lock-screen-alerts-watch.jpg",
    imageAlt: {
      es: "La glucosa en la pantalla de bloqueo y el Apple Watch con Dulce",
      en: "Glucose on the Lock Screen and Apple Watch with Dulce",
      de: "Glukosewert auf Sperrbildschirm und Apple Watch mit Dulce",
      fr: "La glycémie sur l'écran verrouillé et l'Apple Watch avec Dulce",
      it: "La glicemia sulla schermata di blocco e su Apple Watch con Dulce",
      fi: "Glukoosi lukitusnäytöllä ja Apple Watchissa Dulcella",
      nl: "Glucose op het toegangsscherm en de Apple Watch met Dulce",
      nb: "Glukose på låseskjermen og Apple Watch med Dulce",
      sv: "Glukos på låsskärmen och Apple Watch med Dulce",
      ru: "Глюкоза на экране блокировки и Apple Watch с Dulce",
    },
    related: ["lock-screen", "apple-watch", "dexcom-follow-alternative"],
    faq: {
      es: [
        { q: "¿Qué Dexcom funciona con Dulce?", a: "Dexcom G6, G7 y ONE+, a través de Dexcom Share. Compartir tiene que estar activado en la app de Dexcom, con al menos un seguidor invitado." },
        { q: "¿Con qué cuenta inicio sesión en Dulce?", a: "Con tu propia cuenta de Dexcom, la que usas en la app de Dexcom, no con la de un seguidor. Elige también la región donde la creaste: Estados Unidos, Japón o Fuera de EE. UU." },
        { q: "¿Cada cuánto se actualiza?", a: "Dexcom comparte una lectura nueva cada 5 minutos, y Dulce se actualiza con cada una, también en la pantalla de bloqueo y el reloj." },
        { q: "¿Hay un widget de Dexcom o una complicación para el Apple Watch?", a: "Sí, con Dulce. Cuando inicias sesión con tu cuenta de Dexcom (con Share activado), tu glucosa de Dexcom aparece en los widgets de inicio y de bloqueo de Dulce y, con Dulce Pro, en la Live Activity y en la app de Apple Watch con sus complicaciones." },
        { q: "¿Funciona Dulce con el Apple Watch SE o el Ultra?", a: "Sí. La app de Dulce para el reloj funciona en cualquier Apple Watch con watchOS 10 o posterior enlazado a tu iPhone, también todos los Apple Watch SE y Ultra. El reloj es una función de Dulce Pro.", link: "apple-watch" },
        { q: "¿Puedo ver mi Dexcom en el Apple Watch sin el móvil cerca?", a: "Sí, mientras el reloj tenga wifi o datos móviles: el servidor de Dulce envía cada lectura nueva directamente al reloj. Las lecturas siguen saliendo del móvil con la app de Dexcom, así que ese móvil tiene que estar encendido y con conexión." },
      ],
      en: [
        { q: "Which Dexcom sensors work with Dulce?", a: "Dexcom G6, G7 and ONE+, through Dexcom Share. Share must be on in the Dexcom app, with at least one follower invited." },
        { q: "Which account do I sign in with?", a: "Your own Dexcom account, the one you use in the Dexcom app, not a follower's. Also pick the region where you created it: United States, Japan or Outside the US." },
        { q: "How often does it update?", a: "Dexcom shares a new reading every 5 minutes, and Dulce updates with each one, on the Lock Screen and the watch too." },
        { q: "Is there a Dexcom widget or Apple Watch complication for iPhone?", a: "Yes, with Dulce. Once you sign in with your Dexcom account (Share on), your Dexcom glucose shows in Dulce's Home Screen and Lock Screen widgets and, with Dulce Pro, in the Live Activity and on the Apple Watch app and its complications." },
        { q: "Does Dulce work with Apple Watch SE or Ultra?", a: "Yes. The Dulce watch app runs on any Apple Watch with watchOS 10 or later paired with your iPhone, including every Apple Watch SE and Ultra. The watch is a Dulce Pro feature.", link: "apple-watch" },
        { q: "Can I see my Dexcom on Apple Watch without my phone nearby?", a: "Yes, as long as the watch has Wi-Fi or cellular: Dulce's server sends each new reading straight to the watch. The readings still come from the phone running the Dexcom app, so that phone must be on and online." },
      ],
      de: [
        { q: "Welche Dexcom-Sensoren funktionieren mit Dulce?", a: "Dexcom G6, G7 und ONE+, über Dexcom Share. Teilen muss in der Dexcom-App aktiviert sein, mit mindestens einem eingeladenen Follower." },
        { q: "Mit welchem Konto melde ich mich an?", a: "Mit deinem eigenen Dexcom-Konto aus der Dexcom-App, nicht mit dem eines Followers. Wähle auch die Region, in der du es erstellt hast: USA, Japan oder Außerhalb der USA." },
        { q: "Wie oft wird aktualisiert?", a: "Dexcom teilt alle 5 Minuten einen neuen Wert, und Dulce aktualisiert mit jedem, auch auf dem Sperrbildschirm und der Uhr." },
        { q: "Gibt es ein Dexcom-Widget oder eine Komplikation für die Apple Watch?", a: "Ja, mit Dulce. Sobald du dich mit deinem Dexcom-Konto anmeldest (Share an), erscheint dein Dexcom-Wert in den Widgets von Dulce auf Home- und Sperrbildschirm und mit Dulce Pro in der Live-Aktivität sowie in der Apple-Watch-App und ihren Komplikationen." },
        { q: "Funktioniert Dulce mit der Apple Watch SE oder Ultra?", a: "Ja. Die Dulce-App für die Uhr läuft auf jeder Apple Watch mit watchOS 10 oder neuer, die mit deinem iPhone gekoppelt ist, auch auf jeder Apple Watch SE und Ultra. Die Uhr ist eine Dulce Pro Funktion.", link: "apple-watch" },
        { q: "Sehe ich meinen Dexcom auf der Apple Watch auch ohne Handy in der Nähe?", a: "Ja, solange die Uhr WLAN oder Mobilfunk hat: Der Server von Dulce schickt jeden neuen Wert direkt an die Uhr. Die Werte kommen trotzdem vom Handy mit der Dexcom-App, das also an und online sein muss." },
      ],
      fr: [
        { q: "Quels Dexcom fonctionnent avec Dulce ?", a: "Les Dexcom G6, G7 et ONE+, via Dexcom Share. Le partage doit être activé dans l'app Dexcom, avec au moins un abonné invité." },
        { q: "Avec quel compte je me connecte ?", a: "Avec ton propre compte Dexcom, celui de l'app Dexcom, pas celui d'un abonné. Choisis aussi la région où tu l'as créé : États-Unis, Japon ou Hors des États-Unis." },
        { q: "À quelle fréquence ça se met à jour ?", a: "Dexcom partage une nouvelle mesure toutes les 5 minutes, et Dulce se met à jour à chacune, y compris sur l'écran verrouillé et la montre." },
        { q: "Existe-t-il un widget Dexcom ou une complication pour l'Apple Watch ?", a: "Oui, avec Dulce. Une fois connecté avec ton compte Dexcom (Share activé), ta glycémie Dexcom s'affiche dans les widgets de Dulce sur l'écran d'accueil et l'écran verrouillé et, avec Dulce Pro, dans l'Activité en direct et l'app Apple Watch avec ses complications." },
        { q: "Dulce fonctionne-t-il avec l'Apple Watch SE ou Ultra ?", a: "Oui. L'app Dulce pour la montre fonctionne sur toute Apple Watch sous watchOS 10 ou plus récent jumelée à ton iPhone, y compris toutes les Apple Watch SE et Ultra. La montre est une fonction Dulce Pro.", link: "apple-watch" },
        { q: "Puis-je voir mon Dexcom sur l'Apple Watch sans mon téléphone à côté ?", a: "Oui, tant que la montre a du Wi-Fi ou du cellulaire : le serveur de Dulce envoie chaque nouvelle mesure directement à la montre. Les mesures viennent toujours du téléphone qui fait tourner l'app Dexcom, qui doit donc être allumé et connecté." },
      ],
      it: [
        { q: "Quali Dexcom funzionano con Dulce?", a: "Dexcom G6, G7 e ONE+, tramite Dexcom Share. La condivisione deve essere attiva nell'app Dexcom, con almeno un follower invitato." },
        { q: "Con quale account accedo?", a: "Con il tuo account Dexcom, quello dell'app Dexcom, non con quello di un follower. Scegli anche la regione in cui l'hai creato: Stati Uniti, Giappone o Fuori dagli Stati Uniti." },
        { q: "Ogni quanto si aggiorna?", a: "Dexcom condivide una nuova lettura ogni 5 minuti e Dulce si aggiorna con ognuna, anche sulla schermata di blocco e sull'orologio." },
        { q: "Esiste un widget Dexcom o una complicazione per Apple Watch?", a: "Sì, con Dulce. Dopo l'accesso con il tuo account Dexcom (con Share attivo), la glicemia Dexcom compare nei widget di Dulce su schermata Home e di blocco e, con Dulce Pro, nell'Attività in tempo reale e nell'app per Apple Watch con le sue complicazioni." },
        { q: "Dulce funziona con Apple Watch SE o Ultra?", a: "Sì. L'app di Dulce per l'orologio funziona su qualsiasi Apple Watch con watchOS 10 o successivo abbinato al tuo iPhone, compresi tutti gli Apple Watch SE e Ultra. L'orologio è una funzione di Dulce Pro.", link: "apple-watch" },
        { q: "Posso vedere il mio Dexcom su Apple Watch senza il telefono vicino?", a: "Sì, purché l'orologio abbia Wi-Fi o rete cellulare: il server di Dulce invia ogni nuova lettura direttamente all'orologio. Le letture arrivano comunque dal telefono con l'app Dexcom, che deve essere acceso e connesso." },
      ],
      fi: [
        { q: "Mitkä Dexcomit toimivat Dulcen kanssa?", a: "Dexcom G6, G7 ja ONE+, Dexcom Sharen kautta. Sharen on oltava päällä Dexcom-sovelluksessa, ja vähintään yksi seuraaja on kutsuttava." },
        { q: "Millä tilillä kirjaudun?", a: "Omalla Dexcom-tililläsi, jota käytät Dexcom-sovelluksessa, et seuraajan tilillä. Valitse myös alue, jossa loit tilin: Yhdysvallat, Japani tai USA:n ulkopuolella." },
        { q: "Kuinka usein se päivittyy?", a: "Dexcom jakaa uuden lukeman 5 minuutin välein, ja Dulce päivittyy jokaisen myötä, myös lukitusnäytöllä ja kellossa." },
        { q: "Onko iPhonelle Dexcom-widgetiä tai Apple Watch -komplikaatiota?", a: "Kyllä, Dulcella. Kun kirjaudut Dexcom-tililläsi (Share päällä), Dexcom-glukoosisi näkyy Dulcen aloitus- ja lukitusnäytön widgeteissä sekä Dulce Prolla Live Activityssä ja Apple Watch -sovelluksessa komplikaatioineen." },
        { q: "Toimiiko Dulce Apple Watch SE:n tai Ultran kanssa?", a: "Kyllä. Dulcen kellosovellus toimii missä tahansa Apple Watchissa, jossa on watchOS 10 tai uudempi ja joka on pariliitetty iPhoneesi, myös kaikissa Apple Watch SE- ja Ultra-malleissa. Kello on Dulce Pron ominaisuus.", link: "apple-watch" },
        { q: "Näenkö Dexcomin Apple Watchissa ilman puhelinta lähellä?", a: "Kyllä, kunhan kellolla on Wi-Fi- tai mobiiliyhteys: Dulcen palvelin lähettää jokaisen uuden lukeman suoraan kelloon. Lukemat tulevat silti puhelimesta, jossa Dexcom-sovellus on, joten sen puhelimen on oltava päällä ja verkossa." },
      ],
      nl: [
        { q: "Welke Dexcom werkt met Dulce?", a: "Dexcom G6, G7 en ONE+, via Dexcom Share. Share moet aan staan in de Dexcom-app, met minstens één uitgenodigde volger." },
        { q: "Met welk account log ik in?", a: "Met je eigen Dexcom-account, het account van de Dexcom-app, niet dat van een volger. Kies ook de regio waar je het hebt aangemaakt: Verenigde Staten, Japan of Buiten de VS." },
        { q: "Hoe vaak werkt het bij?", a: "Dexcom deelt elke 5 minuten een nieuwe meting, en Dulce werkt bij met elke meting, ook op het toegangsscherm en het horloge." },
        { q: "Is er een Dexcom-widget of Apple Watch-complicatie voor de iPhone?", a: "Ja, met Dulce. Zodra je inlogt met je Dexcom-account (Share aan), staat je Dexcom-glucose in de widgets van Dulce op het beginscherm en toegangsscherm en, met Dulce Pro, in de Live Activity en de Apple Watch-app met complicaties." },
        { q: "Werkt Dulce met de Apple Watch SE of Ultra?", a: "Ja. De horloge-app van Dulce werkt op elke Apple Watch met watchOS 10 of nieuwer die met je iPhone is gekoppeld, ook elke Apple Watch SE en Ultra. Het horloge is een functie van Dulce Pro.", link: "apple-watch" },
        { q: "Zie ik mijn Dexcom op de Apple Watch zonder telefoon in de buurt?", a: "Ja, zolang het horloge wifi of mobiel netwerk heeft: de server van Dulce stuurt elke nieuwe meting rechtstreeks naar het horloge. De metingen komen nog wel van de telefoon met de Dexcom-app, dus die moet aan staan en online zijn." },
      ],
      nb: [
        { q: "Hvilke Dexcom virker med Dulce?", a: "Dexcom G6, G7 og ONE+, via Dexcom Share. Share må være på i Dexcom-appen, med minst én invitert følger." },
        { q: "Hvilken konto logger jeg på med?", a: "Din egen Dexcom-konto, den du bruker i Dexcom-appen, ikke en følgers. Velg også regionen der du opprettet den: USA, Japan eller Utenfor USA." },
        { q: "Hvor ofte oppdateres det?", a: "Dexcom deler en ny måling hvert 5. minutt, og Dulce oppdateres med hver av dem, også på låseskjermen og klokken." },
        { q: "Finnes det en Dexcom-widget eller Apple Watch-komplikasjon til iPhone?", a: "Ja, med Dulce. Når du logger på med Dexcom-kontoen din (Share på), vises Dexcom-glukosen i Dulces widgeter på Hjem-skjermen og låseskjermen og, med Dulce Pro, i Live-aktiviteten og i Apple Watch-appen med komplikasjoner." },
        { q: "Virker Dulce med Apple Watch SE eller Ultra?", a: "Ja. Dulce-appen til klokken virker på alle Apple Watch med watchOS 10 eller nyere som er sammenkoblet med iPhonen din, også alle Apple Watch SE og Ultra. Klokken er en Dulce Pro-funksjon.", link: "apple-watch" },
        { q: "Kan jeg se Dexcom på Apple Watch uten telefonen i nærheten?", a: "Ja, så lenge klokken har Wi-Fi eller mobilnett: Dulces server sender hver nye måling rett til klokken. Målingene kommer fortsatt fra telefonen med Dexcom-appen, så den telefonen må være på og tilkoblet." },
      ],
      sv: [
        { q: "Vilka Dexcom fungerar med Dulce?", a: "Dexcom G6, G7 och ONE+, via Dexcom Share. Share måste vara på i Dexcom-appen, med minst en inbjuden följare." },
        { q: "Vilket konto loggar jag in med?", a: "Ditt eget Dexcom-konto, det du använder i Dexcom-appen, inte en följares. Välj också regionen där du skapade det: USA, Japan eller Utanför USA." },
        { q: "Hur ofta uppdateras det?", a: "Dexcom delar ett nytt mätvärde var 5:e minut, och Dulce uppdateras med vart och ett, även på låsskärmen och klockan." },
        { q: "Finns det en Dexcom-widget eller Apple Watch-komplikation för iPhone?", a: "Ja, med Dulce. När du loggar in med ditt Dexcom-konto (Share på) visas din Dexcom-glukos i Dulces widgetar på hemskärmen och låsskärmen och, med Dulce Pro, i Live-aktiviteten och i Apple Watch-appen med komplikationer." },
        { q: "Fungerar Dulce med Apple Watch SE eller Ultra?", a: "Ja. Dulce-appen för klockan fungerar på alla Apple Watch med watchOS 10 eller senare som är parkopplade med din iPhone, även alla Apple Watch SE och Ultra. Klockan är en Dulce Pro-funktion.", link: "apple-watch" },
        { q: "Kan jag se min Dexcom på Apple Watch utan telefonen i närheten?", a: "Ja, så länge klockan har wifi eller mobilnät: Dulces server skickar varje nytt värde direkt till klockan. Värdena kommer ändå från telefonen med Dexcom-appen, så den telefonen måste vara på och uppkopplad." },
      ],
      ru: [
        { q: "Какие Dexcom работают с Dulce?", a: "Dexcom G6, G7 и ONE+, через Dexcom Share. В приложении Dexcom должен быть включён Share и приглашён хотя бы один подписчик." },
        { q: "С каким аккаунтом входить?", a: "Со своим аккаунтом Dexcom, тем, что в приложении Dexcom, а не с аккаунтом подписчика. Выберите также регион, где вы его создали: США, Япония или За пределами США." },
        { q: "Как часто обновляются данные?", a: "Dexcom делится новым показанием каждые 5 минут, и Dulce обновляется с каждым из них, в том числе на экране блокировки и на часах." },
        { q: "Есть ли виджет Dexcom или расширение для Apple Watch на iPhone?", a: "Да, с Dulce. После входа с аккаунтом Dexcom (Share включён) глюкоза Dexcom появляется в виджетах Dulce на экране «Домой» и экране блокировки, а с Dulce Pro — в Live Activity и в приложении для Apple Watch с расширениями." },
        { q: "Работает ли Dulce с Apple Watch SE или Ultra?", a: "Да. Приложение Dulce для часов работает на любых Apple Watch с watchOS 10 или новее, объединённых в пару с вашим iPhone, включая все Apple Watch SE и Ultra. Часы входят в Dulce Pro.", link: "apple-watch" },
        { q: "Можно ли видеть Dexcom на Apple Watch без телефона рядом?", a: "Да, если у часов есть Wi-Fi или сотовая связь: сервер Dulce отправляет каждое новое показание прямо на часы. Показания всё равно приходят с телефона, на котором работает приложение Dexcom, поэтому он должен быть включён и в сети." },
      ],
    },
  },
  {
    id: "dexcom-follow-alternative",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-26",
    dateModified: "2026-12-25",
    slug: {
      es: "alternativa-dexcom-follow-sugarmate",
      en: "dexcom-follow-sugarmate-alternative",
      de: "dexcom-follow-sugarmate-alternative",
      fr: "alternative-dexcom-follow-sugarmate",
      it: "alternativa-dexcom-follow-sugarmate",
    },
    title: {
      es: "Alternativa a Dexcom Follow y Sugarmate en el iPhone",
      en: "A Dexcom Follow and Sugarmate alternative for iPhone",
      de: "Alternative zu Dexcom Follow und Sugarmate fürs iPhone",
      fr: "Une alternative à Dexcom Follow et Sugarmate sur iPhone",
      it: "Un'alternativa a Dexcom Follow e Sugarmate su iPhone",
    },
    description: {
      es: "Dexcom Follow, Sugarmate y Dulce comparadas con honestidad: pantalla de bloqueo, Apple Watch, CarPlay, avisos, familia y precio, y cuándo conviene cada una.",
      en: "Dexcom Follow, Sugarmate and Dulce compared honestly: Lock Screen, Apple Watch, CarPlay, alerts, family and price, and when each one is the better pick.",
      de: "Dexcom Follow, Sugarmate und Dulce ehrlich verglichen: Sperrbildschirm, Apple Watch, CarPlay, Alarme, Familie und Preis, und wann welche App besser passt.",
      fr: "Dexcom Follow, Sugarmate et Dulce comparées honnêtement : écran verrouillé, Apple Watch, CarPlay, alertes, famille et prix, et quand choisir chacune.",
      it: "Dexcom Follow, Sugarmate e Dulce a confronto onesto: schermata di blocco, Apple Watch, CarPlay, avvisi, famiglia e prezzo, e quando conviene ciascuna.",
    },
    summary: {
      es: "Dexcom Follow, Sugarmate y Dulce leen los mismos datos de Dexcom Share, una lectura nueva cada 5 minutos, y puedes usarlas a la vez. Dulce añade el valor en la pantalla de bloqueo, el Apple Watch y CarPlay sin abrir ninguna app. Dexcom Follow sigue siendo mejor para seguir a muchas personas (hasta 25), y Sugarmate para avisos con llamada de teléfono.",
      en: "Dexcom Follow, Sugarmate and Dulce all read the same Dexcom Share data, a new reading every 5 minutes, and you can use them side by side. Dulce adds the number on the Lock Screen, Apple Watch and CarPlay without opening an app. Dexcom Follow is still the better choice for following many people (up to 25), and Sugarmate for alerts that phone you.",
      de: "Dexcom Follow, Sugarmate und Dulce lesen dieselben Daten aus Dexcom Share, alle 5 Minuten ein neuer Wert, und du kannst sie parallel nutzen. Dulce bringt den Wert auf Sperrbildschirm, Apple Watch und CarPlay, ohne dass du eine App öffnest. Dexcom Follow bleibt die bessere Wahl, um vielen Menschen zu folgen (bis zu 25), Sugarmate für Warnungen mit Anruf.",
      fr: "Dexcom Follow, Sugarmate et Dulce lisent les mêmes données Dexcom Share, une nouvelle mesure toutes les 5 minutes, et tu peux les utiliser en même temps. Dulce ajoute la valeur sur l'écran verrouillé, l'Apple Watch et CarPlay sans ouvrir d'app. Dexcom Follow reste le meilleur choix pour suivre beaucoup de personnes (jusqu'à 25), et Sugarmate pour des alertes avec appel téléphonique.",
      it: "Dexcom Follow, Sugarmate e Dulce leggono gli stessi dati di Dexcom Share, una nuova lettura ogni 5 minuti, e puoi usarle insieme. Dulce aggiunge il valore sulla schermata di blocco, su Apple Watch e su CarPlay senza aprire nessuna app. Dexcom Follow resta la scelta migliore per seguire molte persone (fino a 25), e Sugarmate per avvisi con chiamata telefonica.",
    },
    keywords: {
      es: ["alternativa dexcom follow", "alternativa sugarmate", "dexcom follow iphone", "sugarmate dexcom", "dexcom follow widget"],
      en: ["dexcom follow alternative", "sugarmate alternative", "dexcom follow widget", "sugarmate vs dexcom follow", "dexcom follow apple watch"],
      de: ["dexcom follow alternative", "sugarmate alternative", "dexcom follow widget", "dexcom follow apple watch", "sugarmate deutsch"],
      fr: ["alternative dexcom follow", "alternative sugarmate", "dexcom follow widget", "dexcom follow apple watch", "sugarmate français"],
      it: ["alternativa dexcom follow", "alternativa sugarmate", "dexcom follow widget", "dexcom follow apple watch", "sugarmate italiano"],
    },
    image: "/guides/family-followers.jpg",
    imageAlt: {
      es: "Pantalla de seguidores de Dulce con un mensaje de la familia",
      en: "Dulce followers screen with a family message",
      de: "Follower-Bildschirm von Dulce mit einer Nachricht aus der Familie",
      fr: "Écran des abonnés de Dulce avec un message de la famille",
      it: "Schermata dei follower di Dulce con un messaggio della famiglia",
    },
    related: ["dexcom", "family-sharing", "glucose-apps-compared", "gluroo-alternative", "sugarmate-alternative"],
    faq: {
      es: [
        { q: "¿Puedo usar Dulce y Dexcom Follow a la vez?", a: "Sí. Las dos leen de Dexcom Share y no cambian nada en el sensor ni en la app de Dexcom. Un seguidor de Dexcom Follow ya cuenta como el seguidor que Dexcom exige para compartir." },
        { q: "¿Puedo entrar en Dulce con mi cuenta de seguidor de Dexcom Follow?", a: "No. Dulce necesita la cuenta de Dexcom de quien lleva el sensor. Para seguir a alguien, que te invite desde Dulce o entra con su cuenta si la gestionas tú.", link: "child-glucose" },
        { q: "¿Los avisos de Dulce suenan con el iPhone en silencio?", a: "Por defecto solo el de hipo grave. Con las alertas críticas permitidas, Dulce puede hacer sonar la bajada grave (55 mg/dL o menos) en silencio y en concentración. En Ajustes › Alertas también puedes marcar como críticas las alertas de bajada, subida, subida muy alta, cambio rápido y falta de datos. Las horas tranquilas y el aplazamiento de Dulce siguen reteniendo estas últimas. Mantén también las alarmas de Dexcom.", link: "alerts" },
      ],
      en: [
        { q: "Can I use Dulce and Dexcom Follow at the same time?", a: "Yes. Both read from Dexcom Share and change nothing on the sensor or in the Dexcom app. A Dexcom Follow follower already counts as the follower Dexcom needs before it shares." },
        { q: "Can I sign in to Dulce with my Dexcom Follow follower account?", a: "No. Dulce needs the Dexcom account of the person wearing the sensor. To follow someone, have them invite you from Dulce, or sign in with their account if you look after it.", link: "child-glucose" },
        { q: "Do Dulce's alerts ring when the iPhone is on silent?", a: "By default only the severe low alert. With Critical Alerts allowed, Dulce can ring for a severe low (55 mg/dL or less) on silent and in Focus. In Settings › Alerts you can also mark low, high, very high, rapid change and no data alerts as critical. Dulce's quiet hours and snooze still hold those. Keep the Dexcom alarms on too.", link: "alerts" },
      ],
      de: [
        { q: "Kann ich Dulce und Dexcom Follow gleichzeitig nutzen?", a: "Ja. Beide lesen über Dexcom Share und ändern nichts am Sensor oder in der Dexcom-App. Ein Follower in Dexcom Follow zählt bereits als der Follower, den Dexcom zum Teilen verlangt." },
        { q: "Kann ich mich mit meinem Follower-Konto von Dexcom Follow bei Dulce anmelden?", a: "Nein. Dulce braucht das Dexcom-Konto der Person, die den Sensor trägt. Um jemandem zu folgen, lass dich aus Dulce einladen oder melde dich mit ihrem Konto an, wenn du es verwaltest.", link: "child-glucose" },
        { q: "Klingeln die Alarme von Dulce, wenn das iPhone stumm ist?", a: "Standardmäßig nur die kritische Warnung. Wenn du kritische Hinweise erlaubst, kann Dulce bei schwerer Unterzuckerung (55 mg/dL oder weniger) auch stumm und im Fokus klingeln. Unter Einstellungen › Alarme kannst du auch Alarme für niedrig, hoch, sehr hoch, schnelle Änderungen und fehlende Daten als kritisch markieren. Ruhezeiten und Stummschaltung in Dulce halten diese trotzdem zurück. Lass auch die Dexcom-Alarme an.", link: "alerts" },
      ],
      fr: [
        { q: "Puis-je utiliser Dulce et Dexcom Follow en même temps ?", a: "Oui. Les deux lisent via Dexcom Share et ne changent rien au capteur ni à l'app Dexcom. Un abonné Dexcom Follow compte déjà comme l'abonné que Dexcom exige pour partager." },
        { q: "Puis-je me connecter à Dulce avec mon compte d'abonné Dexcom Follow ?", a: "Non. Dulce a besoin du compte Dexcom de la personne qui porte le capteur. Pour suivre quelqu'un, fais-toi inviter depuis Dulce ou connecte-toi avec son compte si c'est toi qui le gères.", link: "child-glucose" },
        { q: "Les alertes de Dulce sonnent-elles iPhone en silencieux ?", a: "Par défaut, seulement l'alerte d'hypo sévère. Si tu autorises les alertes critiques, Dulce peut sonner en cas d'hypo sévère (55 mg/dL ou moins) en silencieux et en mode Concentration. Dans Réglages › Alertes, tu peux aussi marquer comme critiques les alertes basse, haute, très haute, de variation rapide et d'absence de données. Les heures calmes et la suspension dans Dulce les retiennent quand même. Garde aussi les alarmes Dexcom.", link: "alerts" },
      ],
      it: [
        { q: "Posso usare Dulce e Dexcom Follow insieme?", a: "Sì. Entrambe leggono da Dexcom Share e non cambiano nulla sul sensore né nell'app Dexcom. Un follower di Dexcom Follow conta già come il follower che Dexcom richiede per condividere." },
        { q: "Posso accedere a Dulce con il mio account da follower di Dexcom Follow?", a: "No. Dulce ha bisogno dell'account Dexcom di chi porta il sensore. Per seguire qualcuno, fatti invitare da Dulce oppure accedi con il suo account se lo gestisci tu.", link: "child-glucose" },
        { q: "Gli avvisi di Dulce suonano con l'iPhone in silenzioso?", a: "Per impostazione predefinita solo l'avviso di ipo grave. Se consenti gli avvisi critici, Dulce può suonare per un'ipo grave (55 mg/dL o meno) in silenzioso e in Full immersion. In Impostazioni › Avvisi puoi segnare come critici anche gli avvisi di glicemia bassa, alta, molto alta, variazione rapida e dati mancanti. Le ore di silenzio e il posticipo in Dulce li trattengono comunque. Tieni attivi anche gli allarmi Dexcom.", link: "alerts" },
      ],
    },
  },
  {
    id: "blood-sugar-levels",
    category: "health",
    author: "giorgi",
    datePublished: "2026-10-28",
    dateModified: "2026-10-31",
    slug: {
      es: "valores-normales-glucosa-tabla",
      en: "blood-sugar-levels-chart",
      de: "blutzuckerwerte-tabelle",
      fr: "glycemie-normale-tableau",
      it: "valori-glicemia-tabella",
    },
    title: {
      es: "Valores normales de glucosa: tabla en mg/dL y mmol/L",
      en: "Blood sugar levels chart: normal, prediabetes, diabetes",
      de: "Blutzuckerwerte-Tabelle: normal, Prädiabetes, Diabetes",
      fr: "Glycémie normale : tableau des valeurs en mg/dL et mmol/L",
      it: "Valori della glicemia: tabella normale, prediabete, diabete",
    },
    description: {
      es: "Glucosa en ayunas, tras la sobrecarga y HbA1c: valores normales, de prediabetes y de diabetes, objetivos con diabetes y límites de hipoglucemia, con fuentes.",
      en: "Fasting glucose, glucose tolerance test and HbA1c: normal, prediabetes and diabetes values, targets with diabetes and low levels, in mg/dL and mmol/L.",
      de: "Nüchternblutzucker, oGTT und HbA1c: normale Werte, Prädiabetes und Diabetes, Zielwerte mit Diabetes und Grenzen der Unterzuckerung, in mg/dL und mmol/L.",
      fr: "Glycémie à jeun, HGPO et HbA1c : valeurs normales, prédiabète et diabète, objectifs avec un diabète et seuils d'hypoglycémie, en mg/dL et mmol/L.",
      it: "Glicemia a digiuno, curva da carico e HbA1c: valori normali, prediabete e diabete, obiettivi con il diabete e soglie di ipoglicemia, in mg/dL e mmol/L.",
    },
    summary: {
      es: "En adultos no embarazadas, la ADA sitúa la glucosa normal en ayunas por debajo de 100 mg/dL (5,6 mmol/L), la prediabetes entre 100 y 125 mg/dL y la diabetes en 126 mg/dL o más, repetido. La HbA1c es normal por debajo del 5,7% (39 mmol/mol), prediabetes del 5,7% al 6,4% y diabetes a partir del 6,5%. Son cortes de laboratorio para diagnosticar, no objetivos para quien ya vive con diabetes, que fija sus rangos con su equipo médico.",
      en: "For non-pregnant adults, the ADA puts a normal fasting blood sugar under 100 mg/dL (5.6 mmol/L), prediabetes at 100 to 125 mg/dL and diabetes at 126 mg/dL or more, confirmed. HbA1c is normal under 5.7% (39 mmol/mol), prediabetes from 5.7% to 6.4% and diabetes from 6.5%. These lab cut-offs are for diagnosis, not targets for people already living with diabetes, whose ranges are set with their care team.",
      de: "Für nicht schwangere Erwachsene setzt die ADA einen normalen Nüchternblutzucker unter 100 mg/dL (5,6 mmol/L) an, Prädiabetes bei 100 bis 125 mg/dL und Diabetes ab 126 mg/dL, bestätigt. Der HbA1c ist unter 5,7% (39 mmol/mol) normal, von 5,7% bis 6,4% Prädiabetes und ab 6,5% Diabetes. Diese Laborgrenzen dienen der Diagnose und sind keine Ziele für Menschen, die schon mit Diabetes leben; deren Zielbereiche werden mit dem Diabetes-Team festgelegt.",
      fr: "Chez l'adulte hors grossesse, l'ADA place une glycémie à jeun normale sous 100 mg/dL (1,00 g/L ou 5,6 mmol/L), le prédiabète entre 100 et 125 mg/dL et le diabète à partir de 126 mg/dL, confirmé. L'HbA1c est normale sous 5,7 % (39 mmol/mol), en prédiabète de 5,7 % à 6,4 % et en diabète à partir de 6,5 %. Ces seuils de laboratoire servent au diagnostic, pas d'objectifs pour qui vit déjà avec un diabète, dont les plages se fixent avec l'équipe soignante.",
      it: "Per gli adulti non in gravidanza, l'ADA pone la glicemia a digiuno normale sotto 100 mg/dL (5,6 mmol/L), il prediabete tra 100 e 125 mg/dL e il diabete da 126 mg/dL in su, confermato. L'HbA1c è normale sotto il 5,7% (39 mmol/mol), prediabete dal 5,7% al 6,4% e diabete dal 6,5%. Sono soglie di laboratorio per la diagnosi, non obiettivi per chi vive già con il diabete, i cui intervalli si decidono con il team diabetologico.",
    },
    keywords: {
      es: ["valores normales de glucosa", "glucosa en sangre valores normales", "glucosa en ayunas normal", "hemoglobina glicosilada valores normales", "tabla de glucosa", "tabla glucosa mmol/l"],
      en: ["blood sugar levels chart", "normal blood sugar levels", "fasting blood sugar normal range", "prediabetes range", "a1c chart", "blood sugar chart mmol/l", "blood sugar chart canada", "blood sugar chart canada vs us"],
      de: ["blutzuckerwerte tabelle", "normale blutzuckerwerte", "nüchternblutzucker normalwerte", "hba1c tabelle", "diabetes werte tabelle", "blutzuckerwerte tabelle mmol"],
      fr: ["glycémie normale", "tableau glycémie", "glycémie à jeun normale", "prédiabète glycémie", "hémoglobine glyquée normale", "tableau glycémie mmol/l"],
      it: ["valori glicemia", "glicemia normale", "glicemia a digiuno valori normali", "emoglobina glicata valori normali", "tabella glicemia", "tabella glicemia mmol/l"],
    },
    image: "/guides/covers/blood-sugar-levels.webp",
    imageAlt: {
      es: "Tabla de glucosa en ayunas: normal menos de 100, prediabetes 100–125, diabetes 126 mg/dL o más",
      en: "Fasting glucose chart: normal under 100, prediabetes 100–125, diabetes 126 mg/dL or more",
      de: "Nüchternglukose: normal unter 100, Prädiabetes 100–125, Diabetes ab 126 mg/dL",
      fr: "Glycémie à jeun : normale sous 100, prédiabète 100–125, diabète à partir de 126 mg/dL",
      it: "Glicemia a digiuno: normale sotto 100, prediabete 100–125, diabete da 126 mg/dL",
    },
    related: ["time-in-range", "night-lows", "trends"],
    faq: {
      es: [
        { q: "¿Cuál es la glucosa normal en ayunas?", a: "Menos de 100 mg/dL (5,6 mmol/L) según la ADA. De 100 a 125 mg/dL se considera prediabetes y 126 mg/dL o más, repetido, diabetes. La OMS empieza la glucosa alterada en ayunas en 110 mg/dL." },
        { q: "¿Qué hemoglobina glicosilada es normal?", a: "Menos del 5,7 % (39 mmol/mol). Del 5,7 % al 6,4 % es prediabetes y del 6,5 % en adelante, confirmado, diabetes. Con diabetes, el objetivo habitual de la ADA es menos del 7 %." },
        { q: "¿Puedo diagnosticarme diabetes con un sensor o un glucómetro?", a: "No. El diagnóstico se hace con análisis de laboratorio pedidos por un médico, normalmente repetidos. Un sensor o un glucómetro sirven para el día a día, no para diagnosticar." },
        { q: "¿Por qué unas tablas dan la glucosa en mg/dL y otras en mmol/L?", a: "Es la misma glucosa en dos unidades. España, Italia, Francia y Estados Unidos usan sobre todo mg/dL; Reino Unido, Irlanda, Canadá y Australia, mmol/L. Para pasar de mg/dL a mmol/L se divide entre 18: 100 mg/dL son 5,6 mmol/L." },
      ],
      en: [
        { q: "What is a normal fasting blood sugar?", a: "Under 100 mg/dL (5.6 mmol/L), according to the ADA. 100 to 125 mg/dL counts as prediabetes and 126 mg/dL or more, confirmed, as diabetes. The WHO starts impaired fasting glucose at 110 mg/dL." },
        { q: "What HbA1c is normal?", a: "Under 5.7% (39 mmol/mol). 5.7% to 6.4% is prediabetes and 6.5% or more, confirmed, is diabetes. For people with diabetes, the ADA's usual goal is under 7%." },
        { q: "Can a sensor or a meter diagnose diabetes?", a: "No. Diabetes is diagnosed from laboratory tests ordered by a doctor, usually repeated. A sensor or a meter is for everyday management, not for diagnosis." },
        { q: "Is a blood sugar chart in Canada different from the US?", a: "Mainly in the unit: the US mostly uses mg/dL and Canada uses mmol/L (divide mg/dL by 18; 100 mg/dL is 5.6 mmol/L). The diabetes cut-offs match, but Diabetes Canada starts prediabetes higher than the ADA: a fasting 6.1-6.9 mmol/L or an A1C of 6.0-6.4%. The charts here show both units." },
      ],
      de: [
        { q: "Welcher Nüchternblutzucker ist normal?", a: "Unter 100 mg/dL (5,6 mmol/L) laut ADA. 100 bis 125 mg/dL gilt als Prädiabetes, 126 mg/dL oder mehr, bestätigt, als Diabetes. Bei der WHO beginnt die abnorme Nüchternglukose erst bei 110 mg/dL." },
        { q: "Welcher HbA1c ist normal?", a: "Unter 5,7 % (39 mmol/mol). 5,7 % bis 6,4 % ist Prädiabetes, ab 6,5 %, bestätigt, Diabetes. Mit Diabetes ist das übliche Ziel der ADA unter 7 %." },
        { q: "Kann ich Diabetes mit einem Sensor oder Messgerät feststellen?", a: "Nein. Die Diagnose stellt eine Ärztin oder ein Arzt mit Laborwerten, meist wiederholt. Sensor und Messgerät sind für den Alltag gedacht, nicht für die Diagnose." },
        { q: "Warum stehen Blutzuckerwerte mal in mg/dl und mal in mmol/l?", a: "Es ist derselbe Zucker in zwei Einheiten. In Deutschland siehst du beide; die USA nutzen meist mg/dl, Großbritannien, Kanada und Australien mmol/l. Von mg/dl zu mmol/l teilst du durch 18: 100 mg/dl sind 5,6 mmol/l." },
      ],
      fr: [
        { q: "Quelle est la glycémie normale à jeun ?", a: "Moins de 100 mg/dL (1,00 g/L ou 5,6 mmol/L) selon l'ADA. De 100 à 125 mg/dL, on parle de prédiabète, et à partir de 126 mg/dL, confirmé, de diabète. L'OMS fait commencer l'hyperglycémie modérée à jeun à 110 mg/dL." },
        { q: "Quelle HbA1c est normale ?", a: "Moins de 5,7 % (39 mmol/mol). De 5,7 % à 6,4 %, c'est un prédiabète, et à partir de 6,5 %, confirmé, un diabète. Avec un diabète, l'objectif habituel de l'ADA est moins de 7 %." },
        { q: "Un capteur ou un lecteur peut-il diagnostiquer un diabète ?", a: "Non. Le diagnostic se fait avec des analyses de laboratoire prescrites par un médecin, en général répétées. Un capteur ou un lecteur sert au suivi quotidien, pas au diagnostic." },
        { q: "Pourquoi certains tableaux donnent la glycémie en mg/dL et d'autres en mmol/L ?", a: "C'est la même glycémie dans deux unités. La France, l'Espagne, l'Italie et les États-Unis utilisent surtout les mg/dL ; le Royaume-Uni, l'Irlande, le Canada et l'Australie les mmol/L. Pour passer des mg/dL aux mmol/L, on divise par 18 : 100 mg/dL font 5,6 mmol/L." },
      ],
      it: [
        { q: "Qual è la glicemia normale a digiuno?", a: "Meno di 100 mg/dL (5,6 mmol/L) secondo l'ADA. Da 100 a 125 mg/dL si parla di prediabete e da 126 mg/dL in su, confermato, di diabete. Per l'OMS l'alterata glicemia a digiuno parte da 110 mg/dL." },
        { q: "Quale emoglobina glicata è normale?", a: "Meno del 5,7% (39 mmol/mol). Dal 5,7% al 6,4% è prediabete e dal 6,5% in su, confermato, diabete. Con il diabete, l'obiettivo abituale dell'ADA è meno del 7%." },
        { q: "Posso diagnosticare il diabete con un sensore o un glucometro?", a: "No. La diagnosi si fa con esami di laboratorio prescritti da un medico, di solito ripetuti. Sensore e glucometro servono per la gestione quotidiana, non per la diagnosi." },
        { q: "Perché alcune tabelle danno la glicemia in mg/dL e altre in mmol/L?", a: "È la stessa glicemia in due unità. Italia, Spagna, Francia e Stati Uniti usano soprattutto i mg/dL; Regno Unito, Irlanda, Canada e Australia i mmol/L. Per passare da mg/dL a mmol/L si divide per 18: 100 mg/dL sono 5,6 mmol/L." },
      ],
    },
  },
  {
    id: "apple-watch-glucose",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-10-31",
    dateModified: "2026-12-23",
    slug: {
      es: "apple-watch-medir-glucosa",
      en: "can-apple-watch-measure-blood-sugar",
      de: "blutzucker-messen-apple-watch",
      fr: "apple-watch-mesurer-glycemie",
      it: "apple-watch-misurare-glicemia",
      fi: "voiko-apple-watch-mitata-verensokeria",
      nl: "kan-apple-watch-bloedsuiker-meten",
      nb: "kan-apple-watch-male-blodsukker",
      sv: "kan-apple-watch-mata-blodsocker",
      ru: "mogut-li-apple-watch-izmeryat-sahar",
    },
    title: {
      es: "¿Puede el Apple Watch medir la glucosa? Lo que hay en 2026",
      en: "Can Apple Watch measure blood sugar? Where Apple is in 2026",
      de: "Apple Watch Blutzucker messen: geht das? Stand 2026",
      fr: "L'Apple Watch peut-elle mesurer la glycémie ? Où en est Apple",
      it: "Apple Watch può misurare la glicemia? A che punto è Apple",
      fi: "Voiko Apple Watch mitata verensokeria? Tilanne 2026",
      nl: "Kan een Apple Watch bloedsuiker meten? Stand van zaken 2026",
      nb: "Kan Apple Watch måle blodsukker? Hvor Apple står i 2026",
      sv: "Kan Apple Watch mäta blodsocker? Var Apple står 2026",
      ru: "Измеряют ли Apple Watch сахар в крови? Что известно в 2026",
    },
    description: {
      es: "Ningún Apple Watch mide la glucosa, tampoco el Series 12. Qué prepara Apple, por qué es tan difícil, los relojes «de glucosa» a evitar y cómo verla hoy.",
      en: "No Apple Watch measures blood sugar, Series 12 included. What Apple is building, why it's hard, the glucose watches to avoid and how to see yours today.",
      de: "Kann die Apple Watch Blutzucker messen? Nein, auch die Series 12 und die Ultra nicht. Woran Apple arbeitet und wie du deinen Sensorwert auf die Uhr holst.",
      fr: "Aucune Apple Watch ne mesure la glycémie, Series 12 comprise. Ce qu'Apple prépare, pourquoi c'est dur, les montres à éviter et comment la voir aujourd'hui.",
      it: "Nessun Apple Watch misura la glicemia, nemmeno il Series 12. Cosa prepara Apple, perché è difficile, gli orologi da evitare e come vederla già oggi.",
      fi: "Mikään Apple Watch ei mittaa verensokeria, ei Series 12:kaan. Mitä Apple rakentaa, miksi se on vaikeaa, mitä kelloja välttää ja miten näet glukoosisi jo nyt.",
      nl: "Geen Apple Watch meet bloedsuiker, ook de Series 12 niet. Wat Apple bouwt, waarom het moeilijk is, welke glucosehorloges je mijdt en hoe je je waarde nu ziet.",
      nb: "Ingen Apple Watch måler blodsukker, heller ikke Series 12. Hva Apple bygger, hvorfor det er vanskelig, hvilke glukoseklokker du unngår og hvordan du ser tallet.",
      sv: "Ingen Apple Watch mäter blodsocker, inte heller Series 12. Vad Apple bygger, varför det är svårt, vilka glukosklockor du ska undvika och hur du ser ditt i dag.",
      ru: "Ни одни Apple Watch не измеряют сахар, включая Series 12. Что разрабатывает Apple, почему это сложно, каких часов с глюкозой избегать и как видеть сахар.",
    },
    summary: {
      es: "No: ningún Apple Watch puede medir la glucosa, tampoco el Series 12 de septiembre de 2026. Según Bloomberg, Apple trabaja desde hace más de 15 años en un sensor óptico sin agujas, pero aún faltarían años y Apple no ha anunciado nada. Hoy, para ver tu glucosa en la muñeca necesitas un sensor como FreeStyle Libre o Dexcom y una app como Dulce que la lleve al reloj.",
      en: "No: no Apple Watch can measure blood sugar, including the Series 12 released in September 2026. According to Bloomberg, Apple has worked for more than 15 years on a needle-free optical sensor, but it's reportedly still years away and Apple hasn't announced anything. Today, to see your glucose on your wrist you need a sensor such as a FreeStyle Libre or Dexcom and an app like Dulce that puts it on the watch.",
      de: "Nein: Keine Apple Watch kann Blutzucker messen, auch nicht die Series 12 vom September 2026. Laut Bloomberg arbeitet Apple seit über 15 Jahren an einem optischen Sensor ohne Nadel, aber das soll noch Jahre dauern, und Apple hat nichts angekündigt. Heute brauchst du für deinen Zucker am Handgelenk einen Sensor wie FreeStyle Libre oder Dexcom und eine App wie Dulce, die ihn auf die Uhr bringt.",
      fr: "Non : aucune Apple Watch ne peut mesurer la glycémie, pas même la Series 12 sortie en septembre 2026. Selon Bloomberg, Apple travaille depuis plus de 15 ans sur un capteur optique sans aiguille, mais il faudrait encore des années et Apple n'a rien annoncé. Aujourd'hui, pour voir ta glycémie au poignet, il te faut un capteur comme un FreeStyle Libre ou un Dexcom et une app comme Dulce qui l'affiche sur la montre.",
      it: "No: nessun Apple Watch può misurare la glicemia, nemmeno il Series 12 uscito a settembre 2026. Secondo Bloomberg, Apple lavora da più di 15 anni a un sensore ottico senza aghi, ma mancherebbero ancora anni e Apple non ha annunciato nulla. Oggi, per vedere la glicemia al polso ti servono un sensore come FreeStyle Libre o Dexcom e un'app come Dulce che la porti sull'orologio.",
      fi: "Ei: mikään Apple Watch ei pysty mittaamaan verensokeria, ei myöskään syyskuussa 2026 julkaistu Series 12. Bloombergin mukaan Apple on työstänyt neulatonta optista sensoria yli 15 vuotta, mutta siihen on kertoman mukaan yhä vuosia, eikä Apple ole ilmoittanut mitään. Tänään glukoosin näkeminen ranteessa vaatii sensorin, kuten FreeStyle Libren tai Dexcomin, ja Dulcen kaltaisen sovelluksen, joka tuo sen kelloon.",
      nl: "Nee: geen enkele Apple Watch kan bloedsuiker meten, ook de Series 12 van september 2026 niet. Volgens Bloomberg werkt Apple al meer dan 15 jaar aan een optische sensor zonder naald, maar die is naar verluidt nog jaren weg en Apple heeft niets aangekondigd. Vandaag heb je om je glucose om je pols te zien een sensor nodig, zoals een FreeStyle Libre of Dexcom, en een app zoals Dulce die de waarde op het horloge zet.",
      nb: "Nei: ingen Apple Watch kan måle blodsukker, heller ikke Series 12 som kom i september 2026. Ifølge Bloomberg har Apple jobbet i over 15 år med en optisk sensor uten nål, men den skal fortsatt være flere år unna, og Apple har ikke kunngjort noe. For å se glukosen på håndleddet i dag trenger du en sensor som FreeStyle Libre eller Dexcom og en app som Dulce som viser den på klokken.",
      sv: "Nej: ingen Apple Watch kan mäta blodsocker, inte heller Series 12 som kom i september 2026. Enligt Bloomberg har Apple arbetat i över 15 år med en optisk sensor utan nål, men den uppges fortfarande vara flera år bort och Apple har inte tillkännagett något. För att se din glukos på handleden i dag behöver du en sensor som FreeStyle Libre eller Dexcom och en app som Dulce som visar den på klockan.",
      ru: "Нет: ни одни Apple Watch не умеют измерять сахар в крови, включая Series 12, вышедшие в сентябре 2026 года. По данным Bloomberg, Apple больше 15 лет работает над оптическим сенсором без иглы, но до него, по сообщениям, ещё годы, и Apple ничего не объявляла. Чтобы видеть глюкозу на запястье сегодня, нужен сенсор вроде FreeStyle Libre или Dexcom и приложение вроде Dulce, которое выводит её на часы.",
    },
    keywords: {
      es: ["apple watch mide glucosa", "apple watch medir azúcar", "glucosa apple watch", "medir glucosa apple watch sin pinchar", "reloj que mide la glucosa"],
      en: ["can apple watch measure blood sugar", "blood sugar apple watch", "apple watch glucose monitoring", "apple watch series 12 blood sugar", "non invasive glucose apple watch"],
      de: ["blutzucker messen apple watch", "blutzucker apple watch", "kann die apple watch blutzucker messen", "apple watch blutzucker ohne stechen", "smartwatch blutzucker messen"],
      fr: ["apple watch mesure glycémie", "glycémie apple watch", "mesure glycémie apple watch", "montre qui mesure la glycémie", "apple watch glycémie sans piqûre"],
      it: ["apple watch misura glicemia", "glicemia apple watch", "misurazione glicemia apple watch", "orologio che misura la glicemia", "apple watch glicemia senza aghi"],
      fi: ["verensokeri apple watch", "voiko apple watch mitata verensokeria", "apple watch verensokerin mittaus", "apple watch glukoosi", "verensokerikello"],
      nl: ["bloedsuiker meten apple watch", "kan apple watch bloedsuiker meten", "apple watch glucose meten", "apple watch bloedsuiker", "glucose horloge"],
      nb: ["kan apple watch måle blodsukker", "blodsukker apple watch", "apple watch glukose", "apple watch series 12 blodsukker", "glukoseklokke"],
      sv: ["kan apple watch mäta blodsocker", "blodsocker apple watch", "apple watch glukos", "apple watch series 12 blodsocker", "glukosklocka"],
      ru: ["могут ли apple watch измерять сахар", "сахар в крови apple watch", "apple watch глюкоза", "apple watch series 12 сахар", "часы измеряющие сахар"],
    },
    image: "/guides/apple-watch-3.jpg",
    imageAlt: {
      es: "App de Dulce en el Apple Watch con glucosa 86 y la gráfica del día",
      en: "Dulce app on Apple Watch showing glucose 86 and the day's chart",
      de: "Dulce-App auf der Apple Watch mit Glukose 86 und Tagesverlauf",
      fr: "App Dulce sur l'Apple Watch affichant une glycémie de 86 et la courbe du jour",
      it: "App di Dulce su Apple Watch con glicemia 86 e grafico della giornata",
      fi: "Dulce-sovellus Apple Watchissa näyttää glukoosin 86 ja päivän käyrän",
      nl: "Dulce-app op de Apple Watch met glucose 86 en de grafiek van de dag",
      nb: "Dulce-appen på Apple Watch viser glukose 86 og dagens graf",
      sv: "Dulce-appen på Apple Watch visar glukos 86 och dagens diagram",
      ru: "Приложение Dulce на Apple Watch показывает глюкозу 86 и график за день",
    },
    related: ["apple-watch", "dexcom", "blood-sugar-levels", "glucose-apps-compared"],
    faq: {
      es: [
        { q: "¿El Apple Watch mide la glucosa?", a: "No. Ningún Apple Watch mide la glucosa, tampoco el Series 12 de septiembre de 2026. Sí puede mostrar, a través de una app, la glucosa de un sensor como FreeStyle Libre o Dexcom." },
        { q: "¿Cuándo medirá la glucosa el Apple Watch?", a: "Nadie fuera de Apple lo sabe. Según Bloomberg, Apple trabaja desde hace más de 15 años en un sensor óptico sin agujas y aún faltarían varios años, si es que llega. Apple no ha anunciado nada." },
        { q: "¿Existen relojes que midan el azúcar sin pinchar?", a: "No de forma fiable. La FDA pidió en febrero de 2024 no comprar ni usar relojes o anillos que dicen medir la glucosa sin atravesar la piel: ninguno está autorizado y sus lecturas pueden llevar a errores de dosis peligrosos." },
        { q: "¿Cómo veo mi glucosa en el Apple Watch?", a: "Con un monitor continuo de glucosa y una app que la lleve al reloj. Dulce lee FreeStyle Libre a través de LibreLinkUp y Dexcom a través de Dexcom Share y muestra tu glucosa en complicaciones y en una app para el reloj (Dulce Pro, 14 días de prueba gratis).", link: "apple-watch" },
      ],
      en: [
        { q: "Can Apple Watch measure blood sugar?", a: "No. No Apple Watch measures blood glucose, including the Series 12 released in September 2026. It can show glucose from a sensor such as a FreeStyle Libre or Dexcom through an app." },
        { q: "When will Apple Watch measure glucose?", a: "Nobody outside Apple knows. Bloomberg reports Apple has worked on a needle-free optical sensor for more than 15 years and that it's still several years away, if it ever ships. Apple hasn't announced anything." },
        { q: "Are smartwatches that measure blood sugar real?", a: "No. The FDA warned in February 2024 not to buy or use smartwatches or rings that claim to measure glucose without piercing the skin: none is authorized and their readings can lead to dangerous dosing errors." },
        { q: "How can I see my blood sugar on my Apple Watch?", a: "With a continuous glucose monitor and an app that shows it on the watch. Dulce reads FreeStyle Libre through LibreLinkUp and Dexcom through Dexcom Share and shows your glucose in complications and a watch app (Dulce Pro, 14-day free trial).", link: "apple-watch" },
      ],
      de: [
        { q: "Kann die Apple Watch Blutzucker messen?", a: "Nein. Keine Apple Watch misst Blutzucker, auch nicht die Series 12 vom September 2026. Über eine App kann sie aber den Wert eines Sensors wie FreeStyle Libre oder Dexcom anzeigen." },
        { q: "Wann misst die Apple Watch Blutzucker?", a: "Das weiß außerhalb von Apple niemand. Laut Bloomberg arbeitet Apple seit über 15 Jahren an einem optischen Sensor ohne Nadel, und es soll noch mehrere Jahre dauern, wenn es überhaupt kommt. Apple hat nichts angekündigt." },
        { q: "Gibt es Smartwatches, die Blutzucker ohne Stechen messen?", a: "Nicht verlässlich. Die FDA hat im Februar 2024 davor gewarnt, Uhren oder Ringe zu kaufen oder zu benutzen, die Blutzucker ohne Stich messen wollen: Keines dieser Geräte ist zugelassen, und ihre Werte können zu gefährlichen Dosierfehlern führen." },
        { q: "Wie sehe ich meinen Blutzucker auf der Apple Watch?", a: "Mit einem CGM und einer App, die den Wert auf die Uhr bringt. Dulce liest FreeStyle Libre über LibreLinkUp und Dexcom über Dexcom Share und zeigt deinen Zucker in Komplikationen und einer Uhr-App (Dulce Pro, 14 Tage Gratis-Test).", link: "apple-watch" },
      ],
      fr: [
        { q: "L'Apple Watch mesure-t-elle la glycémie ?", a: "Non. Aucune Apple Watch ne mesure la glycémie, pas même la Series 12 de septembre 2026. Elle peut en revanche afficher, via une app, la glycémie d'un capteur comme un FreeStyle Libre ou un Dexcom." },
        { q: "Quand l'Apple Watch mesurera-t-elle la glycémie ?", a: "Personne hors d'Apple ne le sait. Selon Bloomberg, Apple travaille depuis plus de 15 ans sur un capteur optique sans aiguille et il faudrait encore plusieurs années, si ça arrive un jour. Apple n'a rien annoncé." },
        { q: "Les montres qui mesurent la glycémie sans piqûre existent-elles ?", a: "Pas de façon fiable. En février 2024, la FDA a demandé de ne pas acheter ni utiliser les montres ou bagues qui prétendent mesurer la glycémie sans percer la peau : aucune n'est autorisée et leurs mesures peuvent entraîner de dangereuses erreurs de dose." },
        { q: "Comment voir ma glycémie sur l'Apple Watch ?", a: "Avec un capteur de glucose en continu et une app qui l'affiche sur la montre. Dulce lit le FreeStyle Libre via LibreLinkUp et le Dexcom via Dexcom Share et affiche ta glycémie dans des complications et une app pour la montre (Dulce Pro, 14 jours d'essai gratuit).", link: "apple-watch" },
      ],
      it: [
        { q: "Apple Watch misura la glicemia?", a: "No. Nessun Apple Watch misura la glicemia, nemmeno il Series 12 di settembre 2026. Tramite un'app può però mostrare la glicemia di un sensore come FreeStyle Libre o Dexcom." },
        { q: "Quando Apple Watch misurerà la glicemia?", a: "Fuori da Apple nessuno lo sa. Secondo Bloomberg, Apple lavora da più di 15 anni a un sensore ottico senza aghi e mancherebbero ancora diversi anni, sempre che arrivi. Apple non ha annunciato nulla." },
        { q: "Esistono orologi che misurano la glicemia senza aghi?", a: "Non in modo affidabile. A febbraio 2024 la FDA ha chiesto di non comprare né usare orologi o anelli che dicono di misurare la glicemia senza forare la pelle: nessuno è autorizzato e le loro letture possono portare a errori di dose pericolosi." },
        { q: "Come vedo la glicemia su Apple Watch?", a: "Con un sensore per il monitoraggio continuo e un'app che porti il valore sull'orologio. Dulce legge FreeStyle Libre tramite LibreLinkUp e Dexcom tramite Dexcom Share e mostra la glicemia nelle complicazioni e in un'app per l'orologio (Dulce Pro, 14 giorni di prova gratuita).", link: "apple-watch" },
      ],
      fi: [
        { q: "Voiko Apple Watch mitata verensokeria?", a: "Ei. Mikään Apple Watch ei mittaa verensokeria, ei myöskään syyskuussa 2026 julkaistu Series 12. Se voi kuitenkin näyttää sovelluksen kautta sensorin, kuten FreeStyle Libren tai Dexcomin, glukoosin." },
        { q: "Milloin Apple Watch mittaa glukoosia?", a: "Kukaan Applen ulkopuolella ei tiedä. Bloombergin mukaan Apple on työstänyt neulatonta optista sensoria yli 15 vuotta, ja siihen on yhä useita vuosia, jos se koskaan tulee. Apple ei ole ilmoittanut mitään." },
        { q: "Ovatko verensokeria mittaavat älykellot totta?", a: "Eivät. FDA varoitti helmikuussa 2024 ostamasta tai käyttämästä älykelloja tai -sormuksia, jotka väittävät mittaavansa glukoosia ihoa lävistämättä: yhtäkään ei ole hyväksytty, ja niiden lukemat voivat johtaa vaarallisiin annosteluvirheisiin." },
        { q: "Miten näen verensokerini Apple Watchissa?", a: "Jatkuvalla glukoosinseurannalla ja sovelluksella, joka näyttää sen kellossa. Dulce lukee FreeStyle Librea LibreLinkUpin ja Dexcomia Dexcom Sharen kautta ja näyttää glukoosisi komplikaatioissa ja kellosovelluksessa (Dulce Pro, 14 päivän ilmainen kokeilu).", link: "apple-watch" },
      ],
      nl: [
        { q: "Kan een Apple Watch bloedsuiker meten?", a: "Nee. Geen enkele Apple Watch meet bloedglucose, ook de Series 12 van september 2026 niet. Via een app kan hij wel de glucose van een sensor zoals een FreeStyle Libre of Dexcom tonen." },
        { q: "Wanneer gaat de Apple Watch glucose meten?", a: "Niemand buiten Apple weet het. Volgens Bloomberg werkt Apple al meer dan 15 jaar aan een optische sensor zonder naald en duurt het nog een aantal jaar, als hij er ooit komt. Apple heeft niets aangekondigd." },
        { q: "Bestaan er smartwatches die bloedsuiker meten zonder prikken?", a: "Niet betrouwbaar. De FDA waarschuwde in februari 2024 om geen smartwatches of ringen te kopen of te gebruiken die zeggen glucose te meten zonder door de huid te gaan: geen enkele is toegelaten en hun waarden kunnen tot gevaarlijke doseerfouten leiden." },
        { q: "Hoe zie ik mijn bloedsuiker op mijn Apple Watch?", a: "Met een continue glucosemonitor en een app die de waarde op het horloge zet. Dulce leest de FreeStyle Libre via LibreLinkUp en de Dexcom via Dexcom Share en toont je glucose in complicaties en een horloge-app (Dulce Pro, 14 dagen gratis proberen).", link: "apple-watch" },
      ],
      nb: [
        { q: "Kan Apple Watch måle blodsukker?", a: "Nei. Ingen Apple Watch måler blodsukker, heller ikke Series 12 som kom i september 2026. Den kan vise glukose fra en sensor som FreeStyle Libre eller Dexcom via en app." },
        { q: "Når vil Apple Watch måle glukose?", a: "Ingen utenfor Apple vet. Bloomberg rapporterer at Apple har jobbet med en optisk sensor uten nål i mer enn 15 år, og at den fortsatt er flere år unna, om den i det hele tatt kommer. Apple har ikke kunngjort noe." },
        { q: "Finnes det ekte smartklokker som måler blodsukker?", a: "Nei. FDA advarte i februar 2024 mot å kjøpe eller bruke smartklokker eller ringer som påstår å måle glukose uten å stikke i huden: ingen er godkjent, og målingene kan føre til farlige feil i doseringen." },
        { q: "Hvordan ser jeg blodsukkeret på Apple Watch?", a: "Med en kontinuerlig glukosemåler og en app som viser den på klokken. Dulce leser FreeStyle Libre via LibreLinkUp og Dexcom via Dexcom Share og viser glukosen i komplikasjoner og en klokkeapp (Dulce Pro, 14 dagers gratis prøveperiode).", link: "apple-watch" },
      ],
      sv: [
        { q: "Kan Apple Watch mäta blodsocker?", a: "Nej. Ingen Apple Watch mäter blodsocker, inte heller Series 12 som kom i september 2026. Den kan visa glukos från en sensor som FreeStyle Libre eller Dexcom via en app." },
        { q: "När kommer Apple Watch att mäta glukos?", a: "Ingen utanför Apple vet. Bloomberg rapporterar att Apple har arbetat med en optisk sensor utan nål i mer än 15 år och att den fortfarande är flera år bort, om den alls kommer. Apple har inte tillkännagett något." },
        { q: "Finns det riktiga smartklockor som mäter blodsocker?", a: "Nej. FDA varnade i februari 2024 för att köpa eller använda smartklockor eller ringar som påstår sig mäta glukos utan att sticka i huden: ingen är godkänd och deras värden kan leda till farliga doseringsfel." },
        { q: "Hur ser jag mitt blodsocker på Apple Watch?", a: "Med en kontinuerlig glukosmätare och en app som visar den på klockan. Dulce läser FreeStyle Libre via LibreLinkUp och Dexcom via Dexcom Share och visar din glukos i komplikationer och en klockapp (Dulce Pro, 14 dagars gratis provperiod).", link: "apple-watch" },
      ],
      ru: [
        { q: "Могут ли Apple Watch измерять сахар в крови?", a: "Нет. Ни одни Apple Watch не измеряют глюкозу в крови, включая Series 12, вышедшие в сентябре 2026 года. Они могут показывать глюкозу с сенсора вроде FreeStyle Libre или Dexcom через приложение." },
        { q: "Когда Apple Watch будут измерять глюкозу?", a: "Вне Apple этого никто не знает. Bloomberg сообщает, что Apple больше 15 лет работает над оптическим сенсором без иглы и что до него ещё несколько лет, если он вообще появится. Apple ничего не объявляла." },
        { q: "Бывают ли настоящие смарт-часы, измеряющие сахар?", a: "Нет. В феврале 2024 года FDA предупредило не покупать и не использовать смарт-часы и кольца, которые якобы измеряют глюкозу без прокола кожи: ни одно из них не одобрено, а их показания могут привести к опасным ошибкам в дозировке." },
        { q: "Как видеть сахар на Apple Watch?", a: "С помощью системы непрерывного мониторинга глюкозы и приложения, которое выводит её на часы. Dulce читает FreeStyle Libre через LibreLinkUp и Dexcom через Dexcom Share и показывает глюкозу в расширениях и приложении для часов (Dulce Pro, 14 дней бесплатно).", link: "apple-watch" },
      ],
    },
  },
  {
    id: "hba1c",
    category: "health",
    author: "giorgi",
    datePublished: "2026-11-03",
    dateModified: "2026-12-25",
    slug: {
      es: "hemoglobina-glicosilada-hba1c",
      en: "hba1c-a1c-test-vs-gmi",
      de: "hba1c-wert-normalwerte-gmi",
      fr: "hemoglobine-glyquee-hba1c",
      it: "emoglobina-glicata-hba1c",
    },
    title: {
      es: "Hemoglobina glicosilada (HbA1c): valores y diferencia con GMI",
      en: "HbA1c (A1C): normal levels, targets and why GMI differs",
      de: "HbA1c-Wert: Normalwerte, Zielwert und warum der GMI abweicht",
      fr: "Hémoglobine glyquée (HbA1c) : valeurs, objectif et GMI",
      it: "Emoglobina glicata (HbA1c): valori, obiettivo e GMI",
    },
    description: {
      es: "Qué mide la HbA1c, valores normales y objetivos, si hay que ir en ayunas, qué la falsea y por qué la HbA1c estimada (GMI) de tu sensor no coincide.",
      en: "What HbA1c measures, normal levels and targets, fasting, what skews it, and why your Libre or Dexcom estimated A1C (GMI) doesn't match the lab.",
      de: "Was der HbA1c misst, Normal- und Zielwerte, ob du nüchtern sein musst, was ihn verfälscht und warum der geschätzte HbA1c (GMI) deines Sensors abweicht.",
      fr: "Ce que mesure l'HbA1c, valeurs normales et objectifs, jeûne ou pas, ce qui la fausse et pourquoi l'HbA1c estimée (GMI) de ton capteur diffère.",
      it: "Cosa misura l'HbA1c, valori normali e obiettivi, se serve il digiuno, cosa la falsa e perché l'HbA1c stimata (GMI) del sensore è diversa.",
    },
    summary: {
      es: "La hemoglobina glicosilada (HbA1c) es un análisis de sangre que refleja tu glucosa media de unos tres meses: es normal por debajo del 5,7 % (39 mmol/mol), prediabetes del 5,7 % al 6,4 % y diabetes desde el 6,5 %, y en muchos adultos con diabetes el objetivo habitual es menos del 7 %. No hace falta ayunar. El GMI o «HbA1c estimada» de un sensor es un cálculo a partir de tu glucosa media, y en el estudio que lo definió difería del análisis en 0,5 puntos o más en el 28 % de las personas.",
      en: "HbA1c is a blood test that reflects your average glucose over about three months: it's normal under 5.7% (39 mmol/mol), prediabetes from 5.7% to 6.4% and diabetes from 6.5%, and the usual target for many adults with diabetes is under 7%. You don't need to fast. A sensor's GMI or \"estimated A1C\" is a calculation from your average glucose, and in the study that defined it, it differed from the lab result by 0.5 points or more in 28% of people.",
      de: "Der HbA1c ist ein Bluttest, der deinen durchschnittlichen Blutzucker der letzten etwa drei Monate zeigt: normal unter 5,7 % (39 mmol/mol), Prädiabetes von 5,7 % bis 6,4 %, Diabetes ab 6,5 %, und das übliche Ziel für viele Erwachsene mit Diabetes ist unter 7 %. Nüchtern musst du dafür nicht sein. Der GMI oder „geschätzte HbA1c“ eines Sensors wird aus deiner Durchschnittsglukose berechnet und wich in der Studie, die ihn festlegte, bei 28 % der Menschen um 0,5 Punkte oder mehr vom Laborwert ab.",
      fr: "L'hémoglobine glyquée (HbA1c) est une analyse de sang qui reflète ta glycémie moyenne sur environ trois mois : elle est normale sous 5,7 % (39 mmol/mol), en prédiabète de 5,7 % à 6,4 % et en diabète à partir de 6,5 %, et l'objectif habituel pour beaucoup d'adultes avec un diabète est moins de 7 %. Pas besoin d'être à jeun. Le GMI ou « HbA1c estimée » d'un capteur est un calcul à partir de ta glycémie moyenne, et dans l'étude qui l'a défini, il s'écartait de l'analyse de 0,5 point ou plus chez 28 % des personnes.",
      it: "L'emoglobina glicata (HbA1c) è un esame del sangue che riflette la glicemia media di circa tre mesi: è normale sotto il 5,7% (39 mmol/mol), prediabete dal 5,7% al 6,4% e diabete dal 6,5%, e per molti adulti con diabete l'obiettivo abituale è sotto il 7%. Non serve il digiuno. Il GMI o «HbA1c stimata» di un sensore è un calcolo dalla glicemia media e, nello studio che lo ha definito, differiva dall'esame di 0,5 punti o più nel 28% delle persone.",
    },
    keywords: {
      es: ["hemoglobina glicosilada", "hemoglobina glicosilada valores normales", "hba1c", "glucosa glicosilada alta", "hba1c estimada libre", "hemoglobina glicosilada en ayunas"],
      en: ["hba1c", "a1c test", "normal a1c levels", "glucose high but a1c normal", "low blood sugar but high a1c", "libre estimated a1c"],
      de: ["hba1c", "hba1c wert", "hba1c normalwerte", "hba1c zielwert typ 1 diabetes", "langzeitzucker", "hba1c nüchtern"],
      fr: ["hémoglobine glyquée", "hba1c", "hémoglobine glyquée normale", "glycémie hba1c c'est quoi", "hba1c à jeun", "hba1c estimée libre"],
      it: ["emoglobina glicata", "emoglobina glicata valori normali", "hba1c", "glicemia hba1c", "emoglobina glicata digiuno", "hba1c stimata libre"],
    },
    image: "/guides/home-screen.jpg",
    imageAlt: {
      es: "Pantalla de inicio de Dulce con 131 mg/dL y la barra de tiempo en rango",
      en: "Dulce home screen showing 131 mg/dL and the time in range bar",
      de: "Startbildschirm von Dulce mit 131 mg/dL und dem Balken für die Zeit im Zielbereich",
      fr: "Écran d'accueil de Dulce avec 131 mg/dL et la barre de temps dans la cible",
      it: "Schermata Home di Dulce con 131 mg/dL e la barra del tempo nel range",
    },
    related: ["blood-sugar-levels", "time-in-range", "trends", "night-lows", "gmi-vs-a1c"],
    faq: {
      es: [
        { q: "¿Qué valor de hemoglobina glicosilada es normal?", a: "Menos del 5,7 % (39 mmol/mol). Del 5,7 % al 6,4 % es prediabetes y del 6,5 % en adelante, confirmado con otro análisis, diabetes. Con diabetes, el objetivo habitual en muchos adultos es menos del 7 % (53 mmol/mol), pero tu equipo médico lo ajusta a ti." },
        { q: "¿Hay que ir en ayunas para la hemoglobina glicosilada?", a: "No. La HbA1c no necesita ayuno y se puede hacer a cualquier hora. Si en el mismo análisis te miden la glucosa en ayunas, para esa sí tendrás que ayunar." },
        { q: "¿Por qué la HbA1c estimada de mi Libre no coincide con el análisis?", a: "Porque es el GMI, un cálculo a partir de la glucosa media del sensor, mientras que la HbA1c es un análisis de sangre que depende también de tus glóbulos rojos. En el estudio que definió el GMI, la diferencia fue de 0,5 puntos o más en el 28 % de las personas." },
        { q: "¿Cómo puedo tener hipoglucemias y la HbA1c alta?", a: "Porque la HbA1c es una media: las bajadas y las subidas se compensan. Por eso con sensor se mira también el tiempo en rango, que enseña cuánto tiempo pasas por debajo de 70 mg/dL.", link: "time-in-range" },
      ],
      en: [
        { q: "What is a normal HbA1c?", a: "Under 5.7% (39 mmol/mol). 5.7% to 6.4% is prediabetes and 6.5% or more, confirmed by a second test, is diabetes. With diabetes, the usual target for many adults is under 7% (53 mmol/mol), but your care team adjusts it to you." },
        { q: "Do I need to fast for an A1C test?", a: "No. The A1C test doesn't need fasting and can be done at any time of day. If the same blood draw includes a fasting glucose, you'll need to fast for that one." },
        { q: "Why doesn't my Libre's estimated A1C match my lab A1C?", a: "Because it's the GMI, calculated from your sensor's average glucose, while A1C is a blood test that also depends on your red blood cells. In the study that defined GMI, the two differed by 0.5 points or more in 28% of people." },
        { q: "How can I have lows but a high A1C?", a: "Because A1C is an average: lows and highs cancel out. That's why sensor users also look at time in range, which shows how much time you spend below 70 mg/dL.", link: "time-in-range" },
      ],
      de: [
        { q: "Welcher HbA1c-Wert ist normal?", a: "Unter 5,7 % (39 mmol/mol). 5,7 % bis 6,4 % ist Prädiabetes, ab 6,5 %, mit einem zweiten Test bestätigt, Diabetes. Mit Diabetes ist das übliche Ziel für viele Erwachsene unter 7 % (53 mmol/mol), dein Diabetes-Team passt es aber an dich an." },
        { q: "Muss man für den HbA1c nüchtern sein?", a: "Nein. Für den HbA1c musst du nicht nüchtern sein, der Test geht zu jeder Tageszeit. Wird bei derselben Blutabnahme auch der Nüchternblutzucker bestimmt, gilt dafür das Nüchterngebot." },
        { q: "Warum passt der geschätzte HbA1c meines Libre nicht zum Laborwert?", a: "Weil es der GMI ist, berechnet aus der Durchschnittsglukose des Sensors, während der HbA1c ein Bluttest ist, der auch von deinen roten Blutkörperchen abhängt. In der Studie, die den GMI festlegte, lagen beide bei 28 % der Menschen 0,5 Punkte oder mehr auseinander." },
        { q: "Wie kann ich Unterzuckerungen und trotzdem einen hohen HbA1c haben?", a: "Weil der HbA1c ein Durchschnitt ist: Tiefs und Hochs gleichen sich aus. Deshalb schauen Sensor-Nutzer auch auf die Zeit im Zielbereich, die zeigt, wie viel Zeit du unter 70 mg/dL verbringst.", link: "time-in-range" },
      ],
      fr: [
        { q: "Quelle hémoglobine glyquée est normale ?", a: "Moins de 5,7 % (39 mmol/mol). De 5,7 % à 6,4 %, c'est un prédiabète, et à partir de 6,5 %, confirmé par une deuxième analyse, un diabète. Avec un diabète, l'objectif habituel pour beaucoup d'adultes est moins de 7 % (53 mmol/mol), mais ton équipe soignante l'adapte à toi." },
        { q: "Faut-il être à jeun pour l'hémoglobine glyquée ?", a: "Non. L'HbA1c ne demande pas d'être à jeun et peut se faire à toute heure. Si la même prise de sang comprend une glycémie à jeun, il faudra être à jeun pour celle-là." },
        { q: "Pourquoi l'HbA1c estimée de mon Libre ne correspond-elle pas au laboratoire ?", a: "Parce que c'est le GMI, calculé à partir de la glycémie moyenne du capteur, alors que l'HbA1c est une analyse de sang qui dépend aussi de tes globules rouges. Dans l'étude qui a défini le GMI, l'écart était de 0,5 point ou plus chez 28 % des personnes." },
        { q: "Comment peut-on faire des hypos et avoir une HbA1c élevée ?", a: "Parce que l'HbA1c est une moyenne : les hypos et les hypers se compensent. C'est pourquoi avec un capteur on regarde aussi le temps dans la cible, qui montre le temps passé sous 70 mg/dL.", link: "time-in-range" },
      ],
      it: [
        { q: "Quale valore di emoglobina glicata è normale?", a: "Sotto il 5,7% (39 mmol/mol). Dal 5,7% al 6,4% è prediabete e dal 6,5% in su, confermato da un secondo esame, diabete. Con il diabete, l'obiettivo abituale per molti adulti è sotto il 7% (53 mmol/mol), ma il tuo team diabetologico lo adatta a te." },
        { q: "Serve il digiuno per l'emoglobina glicata?", a: "No. L'HbA1c non richiede il digiuno e si può fare a qualsiasi ora. Se nello stesso prelievo c'è anche la glicemia a digiuno, per quella il digiuno serve." },
        { q: "Perché l'HbA1c stimata del mio Libre non coincide con l'esame?", a: "Perché è il GMI, calcolato dalla glicemia media del sensore, mentre l'HbA1c è un esame del sangue che dipende anche dai globuli rossi. Nello studio che ha definito il GMI, la differenza era di 0,5 punti o più nel 28% delle persone." },
        { q: "Come posso avere ipoglicemie e l'HbA1c alta?", a: "Perché l'HbA1c è una media: ipo e iper si compensano. Per questo con il sensore si guarda anche il tempo nel range, che mostra quanto tempo passi sotto i 70 mg/dL.", link: "time-in-range" },
      ],
    },
  },
  {
    id: "camaps-fx",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-23",
    dateModified: "2026-11-27",
    slug: {
      es: "camaps-fx-glucosa-en-dulce",
      en: "camaps-fx-glucose-in-dulce",
      de: "camaps-fx-glukose-in-dulce",
      fr: "camaps-fx-glycemie-dans-dulce",
      it: "camaps-fx-glicemia-in-dulce",
    },
    title: {
      es: "Glucosa de CamAPS FX en Dulce: guía paso a paso",
      en: "CamAPS FX glucose in Dulce: a step-by-step guide",
      de: "CamAPS-FX-Glukose in Dulce: Anleitung Schritt für Schritt",
      fr: "Glycémie CamAPS FX dans Dulce : guide pas à pas",
      it: "Glicemia di CamAPS FX in Dulce: guida passo passo",
    },
    description: {
      es: "CamAPS FX no comparte tu glucosa con Dulce directamente. En Android, xDrip+ y Nightscout la llevan a Dulce; en iPhone hace falta un móvil Android extra.",
      en: "CamAPS FX doesn't share your glucose with Dulce directly. On Android, xDrip+ and Nightscout carry it to Dulce; on iPhone it takes a spare Android phone.",
      de: "CamAPS FX gibt deine Glukose nicht direkt an Dulce weiter. Auf Android bringen xDrip+ und Nightscout sie zu Dulce; auf dem iPhone braucht es ein Zweithandy.",
      fr: "CamAPS FX ne partage pas ta glycémie avec Dulce. Sur Android, xDrip+ et Nightscout l'amènent dans Dulce ; sur iPhone, il faut un second téléphone Android.",
      it: "CamAPS FX non condivide la tua glicemia direttamente con Dulce. Su Android, xDrip+ e Nightscout la portano in Dulce; su iPhone serve un altro telefono Android.",
    },
    summary: {
      es: "Dulce no puede leer CamAPS FX directamente. En Android hay una vía que funciona hoy: un lector de notificaciones (xDrip+ en modo Companion, GlucoDataHandler o Strimma) sube las lecturas a un sitio de Nightscout, y Dulce lee ese sitio. En iPhone hace falta un móvil Android extra con la app de seguimiento de CamAPS FX, y Libre 3 por LibreLinkUp no funciona. Es una vía no oficial: las lecturas llegan con algo de retraso y las alarmas siguen siendo las de CamAPS FX.",
      en: "Dulce can't read CamAPS FX directly. On Android there is a route that works today: a notification reader (xDrip+ in Companion mode, GlucoDataHandler or Strimma) uploads your readings to a Nightscout site, and Dulce reads that site. On iPhone it takes a spare Android phone running the CamAPS FX companion app, and a Libre 3 through LibreLinkUp does not work. It is unofficial: readings arrive with a small delay and the alarms stay with CamAPS FX.",
      de: "Dulce kann CamAPS FX nicht direkt auslesen. Auf Android gibt es einen Weg, der heute funktioniert: Ein Benachrichtigungs-Leser (xDrip+ im Companion-Modus, GlucoDataHandler oder Strimma) lädt die Werte auf eine Nightscout-Seite hoch, und Dulce liest diese Seite. Auf dem iPhone braucht es ein zusätzliches Android-Handy mit der CamAPS-FX-Begleiter-App, und ein Libre 3 über LibreLinkUp funktioniert nicht. Der Weg ist inoffiziell: Die Werte kommen mit etwas Verzögerung an, und die Alarme bleiben bei CamAPS FX.",
      fr: "Dulce ne peut pas lire CamAPS FX directement. Sur Android, une voie fonctionne aujourd'hui : un lecteur de notifications (xDrip+ en mode Companion, GlucoDataHandler ou Strimma) envoie les mesures vers un site Nightscout, et Dulce lit ce site. Sur iPhone, il faut un second téléphone Android avec l'appli compagnon CamAPS FX, et un Libre 3 via LibreLinkUp ne marche pas. Elle n'est pas officielle : les mesures arrivent avec un peu de retard et les alarmes restent celles de CamAPS FX.",
      it: "Dulce non può leggere CamAPS FX direttamente. Su Android c'è una strada che funziona oggi: un lettore di notifiche (xDrip+ in modalità Companion, GlucoDataHandler o Strimma) carica le letture su un sito Nightscout, e Dulce legge quel sito. Su iPhone serve un secondo telefono Android con l'app companion di CamAPS FX, e un Libre 3 tramite LibreLinkUp non funziona. Non è ufficiale: le letture arrivano con un po' di ritardo e gli allarmi restano quelli di CamAPS FX.",
    },
    keywords: {
      es: ["camaps fx dulce", "camaps fx nightscout", "camaps fx xdrip", "camaps fx libre 3", "camaps fx dexcom", "camaps fx android", "camaps fx iphone", "ver glucosa camaps fx en iphone"],
      en: ["camaps fx dulce", "camaps fx nightscout", "camaps fx xdrip", "camaps fx libre 3", "camaps fx dexcom", "camaps fx android", "camaps fx iphone"],
      de: ["camaps fx dulce", "camaps fx nightscout", "camaps fx xdrip", "camaps fx libre 3", "camaps fx dexcom", "camaps fx android", "camaps fx iphone", "camaps fx glukose iphone anzeigen"],
      fr: ["camaps fx dulce", "camaps fx nightscout", "camaps fx xdrip", "camaps fx libre 3", "camaps fx dexcom", "camaps fx android", "camaps fx iphone", "voir glycémie camaps fx sur iphone"],
      it: ["camaps fx dulce", "camaps fx nightscout", "camaps fx xdrip", "camaps fx libre 3", "camaps fx dexcom", "camaps fx android", "camaps fx iphone", "vedere glicemia camaps fx su iphone"],
    },
    image: "/guides/widgets-everywhere.jpg",
    imageAlt: {
      es: "Glucosa en la pantalla de bloqueo, widgets y Apple Watch con Dulce",
      en: "Glucose on the Lock Screen, widgets and Apple Watch with Dulce",
      de: "Glukose auf dem Sperrbildschirm, in Widgets und auf der Apple Watch mit Dulce",
      fr: "Glycémie sur l'écran verrouillé, les widgets et l'Apple Watch avec Dulce",
      it: "Glicemia sulla schermata di blocco, nei widget e su Apple Watch con Dulce",
    },
    related: ["xdrip-iphone", "lock-screen", "family-sharing"],
    faq: {
      es: [
        { q: "¿Puede Dulce leer CamAPS FX directamente?", a: "No. CamAPS FX no comparte tu glucosa de una forma que Dulce pueda leer. En Android, un lector de notificaciones (xDrip+ en modo Companion, GlucoDataHandler o Strimma) sube las lecturas a Nightscout y Dulce lee ese sitio. En iPhone no hay vía en directo." },
        { q: "¿Funciona en iPhone?", a: "Solo con un móvil Android extra en casa que ejecute la app de seguimiento de CamAPS FX: xDrip+ en ese móvil lee la notificación de esa app y sube las lecturas a Nightscout, y Dulce en tu iPhone lee ese sitio. Todavía no hemos probado esta vía nosotros. Glooko también puede alimentar Nightscout, pero con horas de retraso." },
        { q: "¿Funciona un Libre 3 por LibreLinkUp o un Dexcom G7 por Dexcom Share?", a: "Libre 3 por LibreLinkUp: no, CamAPS FX no envía tus lecturas allí. Dexcom G7 por Dexcom Share: no está confirmado y probablemente no, pero puedes probarlo en un minuto iniciando sesión en Dulce con la cuenta de Dexcom que usas en CamAPS FX." },
        { q: "¿Hay retraso?", a: "Sí, un poco: las lecturas llegan a Dulce después de verse en CamAPS FX. No hemos medido cuánto, y no se rellenan huecos si el móvil estuvo lejos del sensor." },
        { q: "¿CamAPS FX admite esta vía?", a: "No, es una vía no oficial. Dulce solo muestra los números, así que sigue usando la propia CamAPS FX para tus alarmas y decisiones." },
      ],
      en: [
        { q: "Can Dulce read CamAPS FX directly?", a: "No. CamAPS FX does not share your glucose in a way Dulce can read. On Android, a notification reader (xDrip+ in Companion mode, GlucoDataHandler or Strimma) uploads your readings to Nightscout and Dulce reads that site. On iPhone there is no live route." },
        { q: "Does it work on iPhone?", a: "Only with a spare Android phone at home that runs the CamAPS FX companion app: xDrip+ on that phone reads the companion app's notification and uploads to Nightscout, and Dulce on your iPhone reads that site. We have not tested this route ourselves yet. Glooko can also feed Nightscout, but hours late." },
        { q: "Does a Libre 3 through LibreLinkUp or a Dexcom G7 through Dexcom Share work?", a: "Libre 3 through LibreLinkUp: no, CamAPS FX does not send your readings there. Dexcom G7 through Dexcom Share: not confirmed and probably not, but it takes a minute to try by signing in to Dulce with the Dexcom account you use in CamAPS FX." },
        { q: "Is there a delay?", a: "Yes, a little: readings reach Dulce after they show in CamAPS FX. We have not measured how much, and gaps are not filled if the phone was away from the sensor." },
        { q: "Is this supported by CamAPS FX?", a: "No, it is an unofficial route. Dulce only displays the numbers, so keep using CamAPS FX itself for your alarms and decisions." },
      ],
      de: [
        { q: "Kann Dulce CamAPS FX direkt auslesen?", a: "Nein. CamAPS FX gibt deine Glukose nicht so frei, dass Dulce sie auslesen kann. Auf Android lädt ein Benachrichtigungs-Leser (xDrip+ im Companion-Modus, GlucoDataHandler oder Strimma) die Werte auf Nightscout hoch, und Dulce liest diese Seite. Auf dem iPhone gibt es keinen Live-Weg." },
        { q: "Funktioniert es auf dem iPhone?", a: "Nur mit einem zusätzlichen Android-Handy zu Hause, auf dem die CamAPS-FX-Begleiter-App läuft: xDrip+ auf diesem Handy liest die Benachrichtigung der Begleiter-App und lädt die Werte zu Nightscout hoch, und Dulce auf deinem iPhone liest diese Seite. Wir haben diesen Weg selbst noch nicht getestet. Auch Glooko kann Nightscout füttern, aber mit Stunden Verspätung." },
        { q: "Funktioniert ein Libre 3 über LibreLinkUp oder ein Dexcom G7 über Dexcom Share?", a: "Libre 3 über LibreLinkUp: nein, CamAPS FX sendet deine Werte nicht dorthin. Dexcom G7 über Dexcom Share: nicht bestätigt und wahrscheinlich nicht, aber du kannst es in einer Minute ausprobieren, indem du dich in Dulce mit dem Dexcom-Konto anmeldest, das du in CamAPS FX nutzt." },
        { q: "Gibt es eine Verzögerung?", a: "Ja, eine kleine: Die Werte kommen in Dulce an, nachdem sie in CamAPS FX erscheinen. Wie viel, haben wir nicht gemessen, und Lücken werden nicht gefüllt, wenn das Handy vom Sensor entfernt war." },
        { q: "Wird dieser Weg von CamAPS FX unterstützt?", a: "Nein, er ist inoffiziell. Dulce zeigt die Werte nur an, nutze für deine Alarme und Entscheidungen deshalb weiterhin CamAPS FX selbst." },
      ],
      fr: [
        { q: "Dulce peut-il lire CamAPS FX directement ?", a: "Non. CamAPS FX ne partage pas ta glycémie d'une façon que Dulce puisse lire. Sur Android, un lecteur de notifications (xDrip+ en mode Companion, GlucoDataHandler ou Strimma) envoie les mesures vers Nightscout et Dulce lit ce site. Sur iPhone, il n'y a pas de voie en direct." },
        { q: "Est-ce que ça marche sur iPhone ?", a: "Seulement avec un second téléphone Android à la maison, qui fait tourner l'appli compagnon CamAPS FX : xDrip+ sur ce téléphone lit la notification de l'appli compagnon et envoie les mesures vers Nightscout, et Dulce sur ton iPhone lit ce site. Nous n'avons pas encore testé cette voie nous-mêmes. Glooko peut aussi alimenter Nightscout, mais avec des heures de retard." },
        { q: "Un Libre 3 via LibreLinkUp ou un Dexcom G7 via Dexcom Share, ça marche ?", a: "Libre 3 via LibreLinkUp : non, CamAPS FX n'y envoie pas tes mesures. Dexcom G7 via Dexcom Share : non confirmé et probablement non, mais tu peux essayer en une minute en te connectant à Dulce avec le compte Dexcom que tu utilises dans CamAPS FX." },
        { q: "Y a-t-il un délai ?", a: "Oui, un peu : les mesures arrivent dans Dulce après leur affichage dans CamAPS FX. Nous n'avons pas mesuré de combien, et les trous ne sont pas comblés si le téléphone était loin du capteur." },
        { q: "CamAPS FX prend-il en charge cette voie ?", a: "Non, c'est une voie non officielle. Dulce affiche seulement les valeurs, donc continue d'utiliser CamAPS FX lui-même pour tes alarmes et tes décisions." },
      ],
      it: [
        { q: "Dulce può leggere CamAPS FX direttamente?", a: "No. CamAPS FX non condivide la tua glicemia in un modo che Dulce possa leggere. Su Android un lettore di notifiche (xDrip+ in modalità Companion, GlucoDataHandler o Strimma) carica le letture su Nightscout e Dulce legge quel sito. Su iPhone non c'è una strada in diretta." },
        { q: "Funziona su iPhone?", a: "Solo con un secondo telefono Android a casa che esegue l'app companion di CamAPS FX: xDrip+ su quel telefono legge la notifica dell'app companion e carica le letture su Nightscout, e Dulce sul tuo iPhone legge quel sito. Non abbiamo ancora provato questa strada noi stessi. Anche Glooko può alimentare Nightscout, ma con ore di ritardo." },
        { q: "Funziona un Libre 3 tramite LibreLinkUp o un Dexcom G7 tramite Dexcom Share?", a: "Libre 3 tramite LibreLinkUp: no, CamAPS FX non invia lì le tue letture. Dexcom G7 tramite Dexcom Share: non confermato e probabilmente no, ma puoi provare in un minuto accedendo a Dulce con l'account Dexcom che usi in CamAPS FX." },
        { q: "C'è un ritardo?", a: "Sì, un po': le letture arrivano a Dulce dopo che compaiono in CamAPS FX. Non abbiamo misurato quanto, e i buchi non vengono riempiti se il telefono era lontano dal sensore." },
        { q: "CamAPS FX supporta questa strada?", a: "No, è una strada non ufficiale. Dulce mostra solo i valori, quindi continua a usare CamAPS FX stesso per i tuoi allarmi e le tue decisioni." },
      ],
    },
  },
  {
    id: "xdrip-iphone",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-04",
    dateModified: "2026-12-23",
    slug: {
      es: "xdrip-y-juggluco-en-iphone",
      en: "xdrip-and-juggluco-on-iphone",
      de: "xdrip-und-juggluco-auf-dem-iphone",
      fr: "xdrip-et-juggluco-sur-iphone",
      it: "xdrip-e-juggluco-su-iphone",
    },
    title: {
      es: "xDrip y Juggluco en iPhone: qué funciona y alternativas",
      en: "Juggluco and xDrip for iOS: what works on iPhone",
      de: "xDrip und Juggluco auf dem iPhone: was geht, Alternativen",
      fr: "xDrip et Juggluco sur iPhone : ce qui marche, alternatives",
      it: "xDrip e Juggluco su iPhone: cosa funziona e alternative",
    },
    description: {
      es: "xDrip+ y Juggluco son de Android. Qué hay en iPhone: xDrip4iOS (TestFlight o compilarla), Zukka en el App Store, o leer LibreLinkUp y Dexcom Share con Dulce.",
      en: "Is there Juggluco or xDrip for iOS? Both are Android apps. On iPhone there is xDrip4iOS, Zukka, or reading LibreLinkUp and Dexcom Share with Dulce.",
      de: "xDrip+ und Juggluco gibt es nur für Android. Was es fürs iPhone gibt: xDrip4iOS (TestFlight oder selbst bauen), Zukka im App Store oder LibreLinkUp mit Dulce.",
      fr: "xDrip+ et Juggluco sont des apps Android. Ce qui existe sur iPhone : xDrip4iOS (TestFlight ou compilation), Zukka sur l'App Store, ou LibreLinkUp avec Dulce.",
      it: "xDrip+ e Juggluco sono app Android. Su iPhone c'è xDrip4iOS (TestFlight o da compilare), Zukka nell'App Store, o LibreLinkUp e Dexcom Share con Dulce.",
    },
    summary: {
      es: "xDrip+ y Juggluco son apps de Android y no están en el App Store. En iPhone puedes instalar xDrip4iOS con una invitación de TestFlight o compilándola tú, usar Zukka (del App Store, basada en el código de xDrip4iOS) o usar una app como Dulce, que lee LibreLinkUp o Dexcom Share mientras la app de Abbott o Dexcom sigue a cargo del sensor y de sus alarmas.",
      en: "xDrip+ and Juggluco are Android apps and aren't in the App Store. On an iPhone you can install xDrip4iOS from a TestFlight invitation or build it yourself, use Zukka (in the App Store, based on the xDrip4iOS code), or use an app like Dulce that reads LibreLinkUp or Dexcom Share while Abbott's or Dexcom's app stays in charge of the sensor and its alarms.",
      de: "xDrip+ und Juggluco sind Android-Apps und nicht im App Store. Auf dem iPhone kannst du xDrip4iOS über eine TestFlight-Einladung installieren oder selbst bauen, Zukka nutzen (im App Store, auf dem xDrip4iOS-Code aufgebaut) oder eine App wie Dulce, die LibreLinkUp oder Dexcom Share liest, während die App von Abbott oder Dexcom für Sensor und Alarme zuständig bleibt.",
      fr: "xDrip+ et Juggluco sont des apps Android et ne sont pas sur l'App Store. Sur iPhone, tu peux installer xDrip4iOS avec une invitation TestFlight ou la compiler toi-même, utiliser Zukka (sur l'App Store, basée sur le code de xDrip4iOS) ou une app comme Dulce, qui lit LibreLinkUp ou Dexcom Share pendant que l'app d'Abbott ou de Dexcom garde la main sur le capteur et ses alarmes.",
      it: "xDrip+ e Juggluco sono app Android e non sono nell'App Store. Su iPhone puoi installare xDrip4iOS con un invito TestFlight o compilandola tu, usare Zukka (nell'App Store, basata sul codice di xDrip4iOS) oppure un'app come Dulce, che legge LibreLinkUp o Dexcom Share mentre l'app di Abbott o di Dexcom resta responsabile del sensore e dei suoi allarmi.",
    },
    keywords: {
      es: ["xdrip iphone", "xdrip para iphone", "xdrip ios", "juggluco iphone", "juggluco ios", "xdrip4ios"],
      en: ["xdrip iphone", "xdrip ios", "xdrip4ios", "xdrip for iphone", "juggluco iphone", "juggluco ios", "xdrip iphone app"],
      de: ["xdrip iphone", "xdrip ios", "juggluco iphone", "juggluco für iphone", "juggluco für ios", "xdrip4ios"],
      fr: ["xdrip iphone", "xdrip ios", "juggluco iphone", "juggluco ios", "xdrip4ios"],
      it: ["xdrip iphone", "xdrip ios", "juggluco iphone", "juggluco ios", "xdrip4ios"],
    },
    image: "/guides/widgets-everywhere.jpg",
    imageAlt: {
      es: "La glucosa en la pantalla de bloqueo, los widgets y el Apple Watch con Dulce",
      en: "Glucose on the Lock Screen, widgets and Apple Watch with Dulce",
      de: "Glukosewerte auf Sperrbildschirm, Widgets und Apple Watch mit Dulce",
      fr: "La glycémie sur l'écran verrouillé, les widgets et l'Apple Watch avec Dulce",
      it: "La glicemia sulla schermata di blocco, nei widget e su Apple Watch con Dulce",
    },
    related: ["glucose-apps-compared", "apple-watch", "lock-screen"],
    faq: {
      es: [
        { q: "¿Hay xDrip para iPhone?", a: "No xDrip+, que es solo para Android. Para iPhone existe xDrip4iOS, un proyecto aparte de código abierto que no está en el App Store: se instala con una invitación de TestFlight o compilándolo. Zukka, en el App Store, está basada en su código." },
        { q: "¿Hay Juggluco para iPhone?", a: "No. Juggluco es una app de Android y Wear OS; el 4 de noviembre de 2026 no había ninguna app Juggluco en el App Store." },
        { q: "¿Cuál es la alternativa más sencilla en iPhone?", a: "Una app del App Store que lea LibreLinkUp o Dexcom Share, como Dulce: sigues usando la app de Abbott o Dexcom para el sensor y ves la glucosa en la pantalla de bloqueo, los widgets y el Apple Watch.", link: "glucose-apps-compared" },
        { q: "¿Dulce lee el sensor por Bluetooth como xDrip?", a: "No. Dulce lee las lecturas de LibreLinkUp o Dexcom Share, así que la app de Abbott o Dexcom sigue leyendo el sensor y necesitas conexión a internet." },
      ],
      en: [
        { q: "Is there xDrip for iPhone?", a: "Not xDrip+, which is Android only. For iPhone there is xDrip4iOS, a separate open-source project that isn't in the App Store: you install it from a TestFlight invitation or build it yourself. Zukka, in the App Store, is based on its code." },
        { q: "Is there Juggluco for iPhone?", a: "No. Juggluco is an Android and Wear OS app; on 4 November 2026 there was no Juggluco app in the App Store." },
        { q: "What's the easiest alternative on iPhone?", a: "An App Store app that reads LibreLinkUp or Dexcom Share, like Dulce: you keep Abbott's or Dexcom's app for the sensor and see your glucose on the Lock Screen, widgets and Apple Watch.", link: "glucose-apps-compared" },
        { q: "Does Dulce read the sensor over Bluetooth like xDrip?", a: "No. Dulce reads your readings from LibreLinkUp or Dexcom Share, so Abbott's or Dexcom's app keeps reading the sensor and you need an internet connection." },
      ],
      de: [
        { q: "Gibt es xDrip fürs iPhone?", a: "Nicht xDrip+, das gibt es nur für Android. Fürs iPhone gibt es xDrip4iOS, ein eigenes Open-Source-Projekt, das nicht im App Store ist: Du installierst es über eine TestFlight-Einladung oder baust es selbst. Zukka im App Store basiert auf seinem Code." },
        { q: "Gibt es Juggluco fürs iPhone?", a: "Nein. Juggluco ist eine App für Android und Wear OS; am 4. November 2026 gab es keine Juggluco-App im App Store." },
        { q: "Was ist die einfachste Alternative auf dem iPhone?", a: "Eine App aus dem App Store, die LibreLinkUp oder Dexcom Share liest, wie Dulce: Du behältst die App von Abbott oder Dexcom für den Sensor und siehst deinen Wert auf Sperrbildschirm, Widgets und Apple Watch.", link: "glucose-apps-compared" },
        { q: "Liest Dulce den Sensor per Bluetooth wie xDrip?", a: "Nein. Dulce liest deine Werte aus LibreLinkUp oder Dexcom Share, die App von Abbott oder Dexcom liest also weiter den Sensor aus, und du brauchst Internet." },
      ],
      fr: [
        { q: "Existe-t-il xDrip pour iPhone ?", a: "Pas xDrip+, qui est réservé à Android. Pour iPhone, il existe xDrip4iOS, un projet open source distinct qui n'est pas sur l'App Store : tu l'installes avec une invitation TestFlight ou en le compilant. Zukka, sur l'App Store, est basée sur son code." },
        { q: "Existe-t-il Juggluco pour iPhone ?", a: "Non. Juggluco est une app Android et Wear OS ; le 4 novembre 2026, il n'y avait aucune app Juggluco sur l'App Store." },
        { q: "Quelle est l'alternative la plus simple sur iPhone ?", a: "Une app de l'App Store qui lit LibreLinkUp ou Dexcom Share, comme Dulce : tu gardes l'app d'Abbott ou de Dexcom pour le capteur et tu vois ta glycémie sur l'écran verrouillé, les widgets et l'Apple Watch.", link: "glucose-apps-compared" },
        { q: "Dulce lit-il le capteur en Bluetooth comme xDrip ?", a: "Non. Dulce lit tes mesures depuis LibreLinkUp ou Dexcom Share : l'app d'Abbott ou de Dexcom continue donc de lire le capteur, et il te faut une connexion internet." },
      ],
      it: [
        { q: "Esiste xDrip per iPhone?", a: "Non xDrip+, che è solo per Android. Per iPhone esiste xDrip4iOS, un progetto open source separato che non è nell'App Store: si installa con un invito TestFlight o compilandolo. Zukka, nell'App Store, è basata sul suo codice." },
        { q: "Esiste Juggluco per iPhone?", a: "No. Juggluco è un'app per Android e Wear OS; il 4 novembre 2026 non c'era nessuna app Juggluco nell'App Store." },
        { q: "Qual è l'alternativa più semplice su iPhone?", a: "Un'app dell'App Store che legge LibreLinkUp o Dexcom Share, come Dulce: tieni l'app di Abbott o di Dexcom per il sensore e vedi la glicemia sulla schermata di blocco, nei widget e su Apple Watch.", link: "glucose-apps-compared" },
        { q: "Dulce legge il sensore via Bluetooth come xDrip?", a: "No. Dulce legge le letture da LibreLinkUp o Dexcom Share, quindi l'app di Abbott o di Dexcom continua a leggere il sensore e serve una connessione a internet." },
      ],
    },
  },
  {
    id: "libre-signal-loss",
    category: "help",
    author: "giorgi",
    datePublished: "2026-11-04",
    dateModified: "2026-11-04",
    slug: {
      es: "libre-3-perdida-de-senal-iphone",
      en: "libre-3-signal-loss-iphone",
      de: "libre-3-signalverlust-iphone",
      fr: "libre-3-perte-de-signal-iphone",
      it: "libre-3-perdita-segnale-iphone",
    },
    title: {
      es: "Pérdida de señal del Libre 3 en el iPhone: causas y solución",
      en: "Libre 3 and 3 Plus signal loss on iPhone: how to fix it",
      de: "Libre 3 Signalverlust am iPhone: Ursachen und Lösung",
      fr: "Perte de signal du Libre 3 sur iPhone : causes et solutions",
      it: "Perdita del segnale del Libre 3 su iPhone: cause e soluzioni",
    },
    description: {
      es: "La alarma de Pérdida de señal del FreeStyle Libre 3 y 3 Plus: qué significa, sus causas (distancia, Bluetooth, app cerrada) y cómo reconectar en minutos.",
      en: "What to do when your Libre 3 or 3 Plus loses signal: what the alarm means, why it happens (distance, Bluetooth, closed app) and how to reconnect.",
      de: "Der Signalverlust-Alarm beim FreeStyle Libre 3 und 3 Plus: was er bedeutet, die Ursachen (Abstand, Bluetooth, beendete App) und wie du neu verbindest.",
      fr: "L'alarme Perte de signal du FreeStyle Libre 3 et 3 Plus : ce qu'elle veut dire, ses causes (distance, Bluetooth, app fermée) et comment reconnecter.",
      it: "L'allarme Perdita del segnale del FreeStyle Libre 3 e 3 Plus: cosa significa, le cause (distanza, Bluetooth, app chiusa) e come riconnettere in pochi minuti.",
    },
    summary: {
      es: "La alarma de Pérdida de señal salta cuando el sensor lleva 20 minutos sin comunicarse con la app de Libre, y mientras dura tus alarmas de glucosa no funcionan. Acerca el móvil a menos de 10 metros del Libre 3 o 3 Plus, espera de 2 a 4 minutos, no cierres a la fuerza la app de Libre y, si no vuelve, apaga y enciende el Bluetooth y reinicia el móvil. El Libre 3 rellena solo las lecturas que faltan al reconectar.",
      en: "The Signal Loss alarm goes off when the sensor hasn't communicated with the Libre app for 20 minutes, and while it lasts your glucose alarms don't work. Bring the phone within 10 metres (33 ft) of the Libre 3 or 3 Plus, wait 2 to 4 minutes, don't force-close the Libre app, and if it doesn't return, turn Bluetooth off and on and restart the phone. The Libre 3 fills in the missing readings by itself once reconnected.",
      de: "Der Signalverlust-Alarm kommt, wenn der Sensor 20 Minuten lang nicht mit der Libre-App gesprochen hat, und solange er anhält, funktionieren deine Glukosealarme nicht. Bring das Handy auf weniger als 10 Meter an den Libre 3 oder 3 Plus, warte 2 bis 4 Minuten, beende die Libre-App nicht zwangsweise, und wenn es nicht zurückkommt, schalte Bluetooth aus und ein und starte das Handy neu. Der Libre 3 füllt die fehlenden Werte nach dem Verbinden selbst auf.",
      fr: "L'alarme Perte de signal se déclenche quand le capteur n'a pas communiqué avec l'app Libre depuis 20 minutes, et pendant ce temps tes alarmes de glycémie ne fonctionnent pas. Rapproche le téléphone à moins de 10 mètres du Libre 3 ou 3 Plus, attends 2 à 4 minutes, ne force pas la fermeture de l'app Libre et, si ça ne revient pas, coupe puis réactive le Bluetooth et redémarre le téléphone. Le Libre 3 comble seul les mesures manquantes une fois reconnecté.",
      it: "L'allarme Perdita del segnale scatta quando il sensore non comunica con l'app Libre da 20 minuti, e finché dura gli allarmi della glicemia non funzionano. Avvicina il telefono a meno di 10 metri dal Libre 3 o 3 Plus, aspetta da 2 a 4 minuti, non chiudere a forza l'app Libre e, se non torna, spegni e riaccendi il Bluetooth e riavvia il telefono. Il Libre 3 recupera da solo le letture mancanti una volta riconnesso.",
    },
    keywords: {
      es: ["libre 3 perdida de señal", "perdida de señal libre 3 iphone", "libre 3 no conecta", "libre 3 alarmas no disponibles", "freestyle libre 3 perdida de señal"],
      en: ["libre 3 signal loss", "libre 3 signal loss iphone", "libre 3 signal loss fix", "libre 3 alarms unavailable", "libre 3 not connecting to iphone", "libre 3 plus signal loss"],
      de: ["libre 3 signalverlust", "libre 3 signalverlust iphone", "libre 3 verbindet nicht", "libre 3 alarme nicht verfügbar", "freestyle libre 3 signalverlust"],
      fr: ["libre 3 perte de signal", "perte de signal libre 3 iphone", "libre 3 ne se connecte pas", "libre 3 alarmes indisponibles", "freestyle libre 3 perte de signal"],
      it: ["libre 3 perdita del segnale", "perdita segnale libre 3 iphone", "libre 3 non si connette", "libre 3 allarmi non disponibili", "freestyle libre 3 perdita segnale"],
    },
    image: "/guides/lock-screen-alerts-watch.jpg",
    imageAlt: {
      es: "Avisos de glucosa en la pantalla de bloqueo y el Apple Watch con Dulce",
      en: "Glucose alerts on the Lock Screen and Apple Watch with Dulce",
      de: "Glukosewarnungen auf Sperrbildschirm und Apple Watch mit Dulce",
      fr: "Alertes de glycémie sur l'écran verrouillé et l'Apple Watch avec Dulce",
      it: "Avvisi della glicemia sulla schermata di blocco e su Apple Watch con Dulce",
    },
    related: ["librelinkup-not-working", "alerts", "lock-screen"],
    faq: {
      es: [
        { q: "¿Qué significa Pérdida de señal en el Libre 3?", a: "Que el sensor lleva 20 minutos sin comunicarse con la app de Libre del móvil. Mientras dura, tus alarmas de glucosa no están disponibles." },
        { q: "¿Cómo arreglo la pérdida de señal del Libre 3?", a: "Acerca el móvil a menos de 10 metros del sensor y espera de 2 a 4 minutos. Si no vuelve, apaga y enciende el Bluetooth y reinicia el móvil. Si sigue, contacta con Abbott." },
        { q: "¿Se pierden las lecturas durante la pérdida de señal?", a: "Con el Libre 3 y el 3 Plus no: la app rellena el hueco sola al reconectar, sin escanear. Con el Libre 2 escaneas el sensor para recuperar las últimas 8 horas." },
        { q: "¿Por qué pierdo la señal por la noche?", a: "Casi siempre por la distancia o por tu cuerpo entre el sensor y el móvil, por ejemplo con el móvil cargando al otro lado de la habitación. Déjalo cerca y del mismo lado que el sensor." },
      ],
      en: [
        { q: "What does Signal Loss mean on the Libre 3?", a: "That the sensor hasn't communicated with the Libre app on your phone for 20 minutes. While it lasts, your glucose alarms aren't available." },
        { q: "How do I fix Libre 3 signal loss?", a: "Bring the phone within 10 metres (33 ft) of the sensor and wait 2 to 4 minutes. If it doesn't return, turn Bluetooth off and on and restart the phone. If it keeps happening, contact Abbott." },
        { q: "Are readings lost during signal loss?", a: "Not with the Libre 3 and 3 Plus: the app fills in the gap automatically once reconnected, without scanning. With the Libre 2 you scan the sensor to recover the last 8 hours." },
        { q: "Why do I get signal loss at night?", a: "Almost always distance or your body between sensor and phone, for example with the phone charging across the room. Keep it close and on the same side as the sensor." },
      ],
      de: [
        { q: "Was bedeutet Signalverlust beim Libre 3?", a: "Dass der Sensor seit 20 Minuten nicht mit der Libre-App auf deinem Handy kommuniziert hat. Solange das so ist, sind deine Glukosealarme nicht verfügbar." },
        { q: "Wie behebe ich den Signalverlust beim Libre 3?", a: "Bring das Handy auf weniger als 10 Meter an den Sensor und warte 2 bis 4 Minuten. Kommt es nicht zurück, schalte Bluetooth aus und ein und starte das Handy neu. Passiert es weiter, kontaktiere Abbott." },
        { q: "Gehen beim Signalverlust Werte verloren?", a: "Beim Libre 3 und 3 Plus nicht: Die App füllt die Lücke nach dem Verbinden automatisch auf, ohne Scannen. Beim Libre 2 scannst du den Sensor, um die letzten 8 Stunden zu holen." },
        { q: "Warum habe ich nachts Signalverlust?", a: "Fast immer wegen des Abstands oder deines Körpers zwischen Sensor und Handy, etwa wenn das Handy quer durchs Zimmer lädt. Leg es nah und auf dieselbe Seite wie den Sensor." },
      ],
      fr: [
        { q: "Que veut dire Perte de signal sur le Libre 3 ?", a: "Que le capteur n'a pas communiqué avec l'app Libre de ton téléphone depuis 20 minutes. Pendant ce temps, tes alarmes de glycémie ne sont pas disponibles." },
        { q: "Comment régler la perte de signal du Libre 3 ?", a: "Rapproche le téléphone à moins de 10 mètres du capteur et attends 2 à 4 minutes. Si ça ne revient pas, coupe puis réactive le Bluetooth et redémarre le téléphone. Si ça continue, contacte Abbott." },
        { q: "Les mesures sont-elles perdues pendant la perte de signal ?", a: "Pas avec le Libre 3 et le 3 Plus : l'app comble le trou automatiquement une fois reconnectée, sans scanner. Avec le Libre 2, tu scannes le capteur pour récupérer les 8 dernières heures." },
        { q: "Pourquoi je perds le signal la nuit ?", a: "Presque toujours à cause de la distance ou de ton corps entre le capteur et le téléphone, par exemple quand il charge à l'autre bout de la pièce. Garde-le près de toi, du même côté que le capteur." },
      ],
      it: [
        { q: "Cosa significa Perdita del segnale sul Libre 3?", a: "Che il sensore non comunica con l'app Libre del telefono da 20 minuti. Finché dura, gli allarmi della glicemia non sono disponibili." },
        { q: "Come risolvo la perdita del segnale del Libre 3?", a: "Avvicina il telefono a meno di 10 metri dal sensore e aspetta da 2 a 4 minuti. Se non torna, spegni e riaccendi il Bluetooth e riavvia il telefono. Se continua, contatta Abbott." },
        { q: "Si perdono letture durante la perdita del segnale?", a: "Con il Libre 3 e il 3 Plus no: l'app riempie il buco da sola una volta riconnessa, senza scansionare. Con il Libre 2 scansioni il sensore per recuperare le ultime 8 ore." },
        { q: "Perché perdo il segnale di notte?", a: "Quasi sempre per la distanza o per il tuo corpo tra sensore e telefono, per esempio con il telefono in carica dall'altra parte della stanza. Tienilo vicino e dallo stesso lato del sensore." },
      ],
    },
  },
  {
    id: "smart-insulin-pen",
    category: "guide",
    author: "levan",
    datePublished: "2026-11-05",
    dateModified: "2026-11-05",
    slug: {
      es: "novopen-6-app-iphone-pluma-insulina",
      en: "novopen-6-iphone-app-smart-insulin-pen",
      de: "novopen-6-app-iphone-insulinpen",
      fr: "novopen-6-application-iphone-stylo-insuline",
      it: "novopen-6-app-iphone-penna-insulina",
    },
    title: {
      es: "NovoPen 6 y Echo Plus en iPhone: importa tus dosis de insulina",
      en: "NovoPen 6 and Echo Plus on iPhone: import insulin doses",
      de: "NovoPen 6 und Echo Plus am iPhone: Insulindosen übernehmen",
      fr: "NovoPen 6 et Echo Plus sur iPhone : importer tes doses d'insuline",
      it: "NovoPen 6 ed Echo Plus su iPhone: importa le dosi di insulina",
    },
    description: {
      es: "Cómo leer la memoria de tu NovoPen 6 o NovoPen Echo Plus con el NFC del iPhone y tener cada dosis en el Diario de Dulce junto a tu glucosa. Gratis.",
      en: "How to read your NovoPen 6 or NovoPen Echo Plus memory with your iPhone's NFC and get every dose in the Dulce Logbook next to your glucose. Free.",
      de: "So liest du den Speicher deines NovoPen 6 oder Echo Plus per NFC mit dem iPhone aus und hast jede Dosis im Dulce-Logbuch neben deiner Glukose. Kostenlos.",
      fr: "Comment lire la mémoire de ton NovoPen 6 ou Echo Plus avec le NFC de l'iPhone et retrouver chaque dose dans le Journal de Dulce à côté de ta glycémie. Gratuit.",
      it: "Come leggere la memoria della tua NovoPen 6 o NovoPen Echo Plus con l'NFC dell'iPhone e avere ogni dose nel Diario di Dulce accanto alla glicemia. Gratis.",
    },
    summary: {
      es: "Sí: Dulce lee la memoria de la NovoPen 6 y la NovoPen Echo Plus con el NFC del iPhone y añade cada dosis a tu Diario con su hora exacta, junto a tus lecturas de glucosa. Estas plumas guardan las últimas 800 dosis; Dulce oculta las purgas (2 unidades o menos justo antes de una dosis), nunca duplica dosis al volver a escanear y no calcula ni sugiere dosis. Es gratis y, con una automatización de Atajos, basta con acercar la pluma al iPhone.",
      en: "Yes: Dulce reads the memory of NovoPen 6 and NovoPen Echo Plus with your iPhone's NFC and adds every dose to your Logbook with its exact time, next to your glucose readings. These pens keep the last 800 doses; Dulce hides priming shots (2 units or less just before a dose), never duplicates doses when you scan again, and doesn't calculate or suggest doses. It's free, and with a Shortcuts automation you just hold the pen to your iPhone.",
      de: "Ja: Dulce liest den Speicher von NovoPen 6 und NovoPen Echo Plus per NFC mit dem iPhone aus und trägt jede Dosis mit genauer Uhrzeit ins Logbuch ein, neben deinen Glukosewerten. Die Pens speichern die letzten 800 Dosen; Dulce blendet Entlüftungen aus (2 Einheiten oder weniger direkt vor einer Dosis), übernimmt beim erneuten Scannen keine Dosis doppelt und berechnet oder empfiehlt keine Dosen. Es ist kostenlos, und mit einer Kurzbefehle-Automation hältst du den Pen einfach ans iPhone.",
      fr: "Oui : Dulce lit la mémoire du NovoPen 6 et du NovoPen Echo Plus avec le NFC de l'iPhone et ajoute chaque dose à ton Journal avec son heure exacte, à côté de tes mesures de glycémie. Ces stylos gardent les 800 dernières doses ; Dulce masque les purges (2 unités ou moins juste avant une dose), ne duplique jamais une dose quand tu scannes à nouveau, et ne calcule ni ne suggère aucune dose. C'est gratuit et, avec une automatisation Raccourcis, il suffit d'approcher le stylo de l'iPhone.",
      it: "Sì: Dulce legge la memoria di NovoPen 6 e NovoPen Echo Plus con l'NFC dell'iPhone e aggiunge ogni dose al tuo Diario con l'ora esatta, accanto alle letture della glicemia. Queste penne conservano le ultime 800 dosi; Dulce nasconde gli spurghi (2 unità o meno subito prima di una dose), non duplica mai le dosi quando scansioni di nuovo e non calcola né suggerisce dosi. È gratis e, con un'automazione di Comandi, basta avvicinare la penna all'iPhone.",
    },
    keywords: {
      es: ["novopen 6 app", "novopen echo plus app", "pluma de insulina inteligente", "novopen 6 iphone", "registro de insulina app"],
      en: ["novopen 6 app", "novopen echo plus app", "smart insulin pen app", "novopen 6 iphone", "insulin dose log app"],
      de: ["novopen 6 app", "novopen echo plus app", "smarter insulinpen", "novopen 6 iphone", "insulin tagebuch app"],
      fr: ["novopen 6 application", "novopen echo plus application", "stylo à insuline connecté", "novopen 6 iphone", "carnet insuline application"],
      it: ["novopen 6 app", "novopen echo plus app", "penna per insulina smart", "novopen 6 iphone", "diario insulina app"],
    },
    image: "/guides/logbook.jpg",
    imageAlt: {
      es: "Diario de Dulce con registros de insulina y la hoja para añadir un registro",
      en: "Dulce Logbook with insulin entries and the add-entry sheet",
      de: "Dulce-Logbuch mit Insulineinträgen und dem Fenster zum Hinzufügen",
      fr: "Journal de Dulce avec des entrées d'insuline et la fenêtre d'ajout",
      it: "Diario di Dulce con voci di insulina e il pannello per aggiungere una voce",
    },
    related: ["logbook", "trends", "apple-health"],
    faq: {
      es: [
        { q: "¿Qué plumas puede leer Dulce?", a: "La NovoPen 6 y la NovoPen Echo Plus de Novo Nordisk, por NFC. Otras plumas conectadas y capuchones inteligentes todavía no son compatibles." },
        { q: "¿Necesito Dulce Pro para leer la pluma?", a: "No. Leer una pluma de insulina es gratis, igual que el Diario.", link: "logbook" },
        { q: "¿Se duplican las dosis si escaneo dos veces?", a: "No. Cada dosis tiene su hora en la pluma, así que al volver a escanear solo se añaden las nuevas." },
        { q: "¿Dulce me dice cuánta insulina ponerme?", a: "No. Dulce solo registra lo que guardó la pluma. No calcula ni sugiere dosis; eso lo decides con tu equipo sanitario." },
      ],
      en: [
        { q: "Which pens can Dulce read?", a: "Novo Nordisk's NovoPen 6 and NovoPen Echo Plus, over NFC. Other connected pens and pen caps aren't supported yet." },
        { q: "Do I need Dulce Pro to read my pen?", a: "No. Reading an insulin pen is free, like the Logbook.", link: "logbook" },
        { q: "Are doses duplicated if I scan twice?", a: "No. Every dose has its time in the pen, so scanning again only adds the new ones." },
        { q: "Does Dulce tell me how much insulin to take?", a: "No. Dulce only records what your pen recorded. It doesn't calculate or suggest doses; that's for you and your care team." },
      ],
      de: [
        { q: "Welche Pens kann Dulce auslesen?", a: "NovoPen 6 und NovoPen Echo Plus von Novo Nordisk, per NFC. Andere vernetzte Pens und smarte Pen-Kappen werden noch nicht unterstützt." },
        { q: "Brauche ich Dulce Pro, um meinen Pen auszulesen?", a: "Nein. Das Auslesen eines Insulinpens ist kostenlos, wie das Logbuch.", link: "logbook" },
        { q: "Werden Dosen doppelt eingetragen, wenn ich zweimal scanne?", a: "Nein. Jede Dosis hat ihre Uhrzeit im Pen, beim erneuten Scannen kommen also nur die neuen dazu." },
        { q: "Sagt mir Dulce, wie viel Insulin ich spritzen soll?", a: "Nein. Dulce trägt nur ein, was dein Pen gespeichert hat. Es berechnet oder empfiehlt keine Dosen; das entscheidest du mit deinem Behandlungsteam." },
      ],
      fr: [
        { q: "Quels stylos Dulce peut-il lire ?", a: "Le NovoPen 6 et le NovoPen Echo Plus de Novo Nordisk, par NFC. Les autres stylos et capuchons connectés ne sont pas encore pris en charge." },
        { q: "Faut-il Dulce Pro pour lire mon stylo ?", a: "Non. Lire un stylo à insuline est gratuit, comme le Journal.", link: "logbook" },
        { q: "Les doses sont-elles dupliquées si je scanne deux fois ?", a: "Non. Chaque dose a son heure dans le stylo, donc un nouveau scan n'ajoute que les nouvelles." },
        { q: "Dulce me dit-il combien d'insuline faire ?", a: "Non. Dulce enregistre seulement ce que ton stylo a mémorisé. Il ne calcule ni ne suggère de doses ; c'est à décider avec ton équipe soignante." },
      ],
      it: [
        { q: "Quali penne può leggere Dulce?", a: "NovoPen 6 e NovoPen Echo Plus di Novo Nordisk, via NFC. Le altre penne e i cappucci connessi non sono ancora supportati." },
        { q: "Serve Dulce Pro per leggere la penna?", a: "No. Leggere una penna per insulina è gratis, come il Diario.", link: "logbook" },
        { q: "Le dosi si duplicano se scansiono due volte?", a: "No. Ogni dose ha la sua ora nella penna, quindi una nuova scansione aggiunge solo quelle nuove." },
        { q: "Dulce mi dice quanta insulina fare?", a: "No. Dulce registra solo ciò che la penna ha memorizzato. Non calcola né suggerisce dosi; lo decidi con il tuo team di cura." },
      ],
    },
  },
  {
    "id": "lada-diabetes",
    "category": "health",
    "author": "giorgi",
    "datePublished": "2026-11-05",
    "dateModified": "2026-11-06",
    "slug": {
      "es": "diabetes-lada",
      "en": "lada-diabetes",
      "de": "lada-diabetes",
      "fr": "diabete-lada",
      "it": "diabete-lada",
      "fi": "lada-diabetes",
      "nl": "lada-diabetes",
      "nb": "lada-diabetes",
      "sv": "lada-diabetes",
      "ru": "lada-diabet"
    },
    "title": {
      "es": "Diabetes LADA: qué es, síntomas, diagnóstico y MODY",
      "en": "LADA diabetes: symptoms, diagnosis, treatment and LADA vs MODY",
      "de": "LADA Diabetes: Symptome, Diagnose, Therapie und MODY",
      "fr": "Diabète LADA : symptômes, diagnostic, traitement, LADA ou MODY",
      "it": "Diabete LADA: cos'è, sintomi, diagnosi e differenze con MODY",
      "fi": "LADA-diabetes: oireet, diagnoosi, hoito ja ero MODYyn",
      "nl": "LADA-diabetes: symptomen, diagnose, behandeling en MODY",
      "nb": "LADA-diabetes: symptomer, diagnose, behandling og MODY",
      "sv": "LADA-diabetes: symtom, diagnos, behandling och skillnad mot MODY",
      "ru": "Диабет LADA: симптомы, диагностика, лечение и отличие от MODY"
    },
    "description": {
      "es": "Qué es la diabetes LADA o tipo 1,5: síntomas, anticuerpos y diagnóstico, tratamiento, diferencias con tipo 1, tipo 2 y MODY, y qué aporta un sensor de glucosa.",
      "en": "What LADA (type 1.5) diabetes is: symptoms, antibody tests, diagnosis, treatment, how it compares with type 1, type 2 and MODY, and how a sensor helps.",
      "de": "Was LADA Diabetes (Typ 1,5) ist: Symptome, Antikörper und Diagnostik, Therapie, der Vergleich mit Typ 1, Typ 2 und MODY und was ein Glukosesensor dabei bringt.",
      "fr": "Le diabète LADA ou type 1,5 : symptômes, anticorps, diagnostic, traitement, différences avec le type 1, le type 2 et le MODY, et l'apport d'un capteur.",
      "it": "Cos'è il diabete LADA o tipo 1,5: sintomi, anticorpi e diagnosi, terapia, differenze con tipo 1, tipo 2 e MODY e cosa aggiunge un sensore del glucosio.",
      "fi": "Mitä LADA-diabetes eli tyyppi 1,5 on: oireet, vasta-aineet ja diagnoosi, hoito, erot tyyppeihin 1 ja 2 sekä MODYyn, ja mitä glukoosisensori tuo mukanaan.",
      "nl": "Wat LADA-diabetes (type 1,5) is: symptomen, antistoffen en diagnose, behandeling, de verschillen met type 1, type 2 en MODY en wat een glucosesensor toevoegt.",
      "nb": "Hva LADA-diabetes (type 1,5) er: symptomer, antistoffer og diagnose, behandling, forskjellene fra type 1, type 2 og MODY, og hva en glukosesensor kan bidra med.",
      "sv": "Vad LADA-diabetes (typ 1,5) är: symtom, antikroppar och diagnos, behandling, skillnaderna mot typ 1, typ 2 och MODY, och vad en glukossensor kan tillföra.",
      "ru": "Что такое диабет LADA (тип 1,5): симптомы, антитела и диагностика, лечение, отличия от 1 и 2 типа и MODY и чем может помочь сенсор глюкозы."
    },
    "summary": {
      "es": "La diabetes LADA es una diabetes autoinmune que empieza despacio en adultos, por lo que al principio suele confundirse con la tipo 2. Se confirma con un análisis de autoanticuerpos, sobre todo anti-GAD, y el tratamiento lo decide tu equipo médico según cuánta insulina sigas produciendo. Muchas personas acaban necesitando insulina con el tiempo.",
      "en": "LADA is autoimmune diabetes that starts slowly in adults, so it's often first mistaken for type 2. It's confirmed with a blood test for autoantibodies, most often GAD, and your care team sets the treatment according to how much insulin you still make. Many people with LADA need insulin sooner or later.",
      "de": "LADA ist ein autoimmuner Diabetes, der bei Erwachsenen langsam beginnt und deshalb anfangs oft für Typ 2 gehalten wird. Bestätigt wird er durch einen Bluttest auf Autoantikörper, meist GAD, und die Therapie legt dein Behandlungsteam danach fest, wie viel Insulin du noch bildest. Viele Menschen mit LADA brauchen früher oder später Insulin.",
      "fr": "Le LADA est un diabète auto-immun qui s'installe lentement chez l'adulte et que l'on prend donc souvent d'abord pour un type 2. Il se confirme par une recherche d'auto-anticorps, le plus souvent anti-GAD, et ton équipe soignante fixe le traitement selon la quantité d'insuline que tu produis encore. Beaucoup de personnes finissent par avoir besoin d'insuline.",
      "it": "Il LADA è un diabete autoimmune che inizia lentamente negli adulti e all'inizio viene spesso scambiato per tipo 2. Si conferma con un esame degli autoanticorpi, di solito anti-GAD, e il tuo team decide la terapia in base a quanta insulina produci ancora. Molte persone con LADA hanno bisogno di insulina prima o poi.",
      "fi": "LADA on autoimmuunidiabetes, joka alkaa hitaasti aikuisena, joten sitä luullaan usein aluksi tyypin 2 diabetekseksi. Se varmistetaan autovasta-aineiden verikokeella, useimmiten GAD-vasta-aineilla, ja hoitotiimisi päättää hoidosta sen mukaan, kuinka paljon insuliinia vielä tuotat. Moni LADA-diabeetikko tarvitsee insuliinia ennemmin tai myöhemmin.",
      "nl": "LADA is auto-immune diabetes die langzaam begint bij volwassenen, en daarom in het begin vaak voor type 2 wordt aangezien. De diagnose wordt bevestigd met een bloedtest op auto-antistoffen, meestal GAD, en je zorgteam bepaalt de behandeling op basis van hoeveel insuline je nog maakt. Veel mensen met LADA hebben vroeg of laat insuline nodig.",
      "nb": "LADA er autoimmun diabetes som begynner langsomt hos voksne, og som derfor ofte først forveksles med type 2. Den bekreftes med en blodprøve for autoantistoffer, oftest GAD, og behandlingsteamet ditt legger opp behandlingen etter hvor mye insulin du fortsatt lager. Mange med LADA trenger insulin før eller siden.",
      "sv": "LADA är autoimmun diabetes som börjar långsamt hos vuxna och därför ofta först misstas för typ 2. Den bekräftas med ett blodprov för autoantikroppar, oftast GAD, och ditt vårdteam bestämmer behandlingen utifrån hur mycket insulin du fortfarande bildar. Många med LADA behöver insulin förr eller senare.",
      "ru": "LADA — это аутоиммунный диабет, который начинается медленно у взрослых, поэтому его часто сначала принимают за диабет 2 типа. Его подтверждают анализом крови на аутоантитела, чаще всего к GAD, а лечение определяет лечащая команда в зависимости от того, сколько инсулина вы ещё вырабатываете. Многим людям с LADA рано или поздно нужен инсулин."
    },
    "keywords": {
      "es": [
        "diabetes lada",
        "diabetes lada síntomas",
        "diabetes lada tratamiento",
        "diabetes lada y mody diferencias",
        "diabetes lada anticuerpos"
      ],
      "en": [
        "lada diabetes",
        "lada diabetes symptoms",
        "lada diabetes treatment",
        "lada diabetes diagnosis",
        "lada vs mody"
      ],
      "de": [
        "lada diabetes",
        "lada diabetes symptome",
        "lada diabetes therapie",
        "lada diabetes diagnostik",
        "lada diabetes typ 1"
      ],
      "fr": [
        "diabète lada",
        "diabète lada symptômes",
        "diabète lada traitement",
        "diabète lada diagnostic",
        "diabète lada et mody"
      ],
      "it": [
        "diabete lada",
        "diabete lada sintomi",
        "diabete lada cos'è",
        "diabete lada cura",
        "diabete mody e lada"
      ],
      "fi": [
        "lada diabetes",
        "lada diabetes oireet",
        "lada diabetes hoito",
        "lada diabetes diagnoosi",
        "lada ja mody"
      ],
      "nl": [
        "lada diabetes",
        "lada diabetes symptomen",
        "lada diabetes behandeling",
        "lada diabetes diagnose",
        "diabetes type 1,5"
      ],
      "nb": [
        "lada diabetes",
        "lada diabetes symptomer",
        "lada diabetes behandling",
        "lada diabetes diagnose",
        "diabetes type 1,5"
      ],
      "sv": [
        "lada diabetes",
        "lada diabetes symtom",
        "lada diabetes behandling",
        "lada diabetes diagnos",
        "diabetes typ 1,5"
      ],
      "ru": [
        "диабет lada",
        "lada диабет симптомы",
        "lada диабет лечение",
        "lada диабет диагностика",
        "диабет 1,5 типа"
      ]
    },
    "image": "/guides/home-screen.jpg",
    "imageAlt": {
      "es": "Pantalla de inicio de Dulce con glucosa y barra de tiempo en rango",
      "en": "Dulce home screen with glucose and the time in range bar",
      "de": "Startbildschirm von Dulce mit Glukose und Balken für die Zeit im Zielbereich",
      "fr": "Écran d'accueil de Dulce avec la glycémie et la barre de temps dans la cible",
      "it": "Schermata Home di Dulce con la glicemia e la barra del tempo nel range",
      "fi": "Dulcen aloitusnäkymä, jossa näkyvät glukoosi ja tavoitealueella olevan ajan palkki",
      "nl": "Startscherm van Dulce met glucose en de balk voor tijd binnen bereik",
      "nb": "Dulce-hjemskjermen med glukose og stolpen for tid i målområdet",
      "sv": "Dulces hemskärm med glukos och stapeln för tid inom målområdet",
      "ru": "Главный экран Dulce с глюкозой и полосой времени в диапазоне"
    },
    "related": [
      "type-2-cgm",
      "time-in-range",
      "blood-sugar-levels"
    ],
    "faq": {
      "es": [
        {
          "q": "¿La diabetes LADA es tipo 1 o tipo 2?",
          "a": "Es autoinmune, como la tipo 1, pero avanza más despacio y al principio se parece a la tipo 2. La Asociación Americana de Diabetes la incluye en la tipo 1, y a veces se la llama tipo 1,5."
        },
        {
          "q": "¿La LADA siempre necesita insulina?",
          "a": "Muchas personas la necesitan antes o después, pero el momento varía. Tu equipo médico lo decide según cuánta insulina produce aún tu cuerpo."
        },
        {
          "q": "¿En qué se diferencia la LADA de la MODY?",
          "a": "La LADA es autoinmune y aparece en adultos con anticuerpos. La MODY la causa un solo gen heredado, no tiene anticuerpos y se confirma con una prueba genética."
        },
        {
          "q": "¿Dulce funciona con diabetes LADA?",
          "a": "Sí, siempre que uses un sensor compatible. Dulce muestra lo que mide tu sensor y no pregunta qué tipo de diabetes tienes.",
          "link": "type-2-cgm"
        }
      ],
      "en": [
        {
          "q": "Is LADA type 1 or type 2?",
          "a": "It's autoimmune like type 1, but it progresses more slowly and looks like type 2 at first. The American Diabetes Association groups it under type 1, and it's sometimes called type 1.5."
        },
        {
          "q": "Does LADA always need insulin?",
          "a": "Many people need it sooner or later, but the timing varies. Your care team decides based on how much insulin your body still makes."
        },
        {
          "q": "What's the difference between LADA and MODY?",
          "a": "LADA is autoimmune and appears in adults with antibodies. MODY is caused by a single inherited gene, has no antibodies and is confirmed with a genetic test."
        },
        {
          "q": "Does Dulce work with LADA?",
          "a": "Yes, as long as you use a supported sensor. Dulce shows what your sensor measures and doesn't ask what type of diabetes you have.",
          "link": "type-2-cgm"
        }
      ],
      "de": [
        {
          "q": "Ist LADA Typ 1 oder Typ 2?",
          "a": "LADA ist autoimmun wie Typ 1, schreitet aber langsamer voran und ähnelt anfangs Typ 2. Die American Diabetes Association ordnet ihn Typ 1 zu, manchmal heißt er auch Typ 1,5."
        },
        {
          "q": "Braucht man bei LADA immer Insulin?",
          "a": "Viele brauchen es früher oder später, der Zeitpunkt ist aber unterschiedlich. Dein Behandlungsteam entscheidet danach, wie viel Insulin dein Körper noch bildet."
        },
        {
          "q": "Was ist der Unterschied zwischen LADA und MODY?",
          "a": "LADA ist autoimmun und tritt bei Erwachsenen mit Antikörpern auf. MODY entsteht durch ein einzelnes vererbtes Gen, hat keine Antikörper und wird per Gentest bestätigt."
        },
        {
          "q": "Funktioniert Dulce bei LADA?",
          "a": "Ja, solange du einen unterstützten Sensor nutzt. Dulce zeigt, was dein Sensor misst, und fragt nicht nach deinem Diabetestyp.",
          "link": "type-2-cgm"
        }
      ],
      "fr": [
        {
          "q": "Le LADA est-il un type 1 ou un type 2 ?",
          "a": "Il est auto-immun comme le type 1, mais il progresse plus lentement et ressemble d'abord à un type 2. L'American Diabetes Association le classe dans le type 1, et on l'appelle parfois type 1,5."
        },
        {
          "q": "Le LADA nécessite-t-il toujours de l'insuline ?",
          "a": "Beaucoup de personnes en ont besoin tôt ou tard, mais le moment varie. Ton équipe soignante décide selon la quantité d'insuline que ton corps produit encore."
        },
        {
          "q": "Quelle différence entre LADA et MODY ?",
          "a": "Le LADA est auto-immun et apparaît chez l'adulte avec des anticorps. Le MODY est dû à un seul gène hérité, sans anticorps, et se confirme par un test génétique."
        },
        {
          "q": "Dulce fonctionne-t-elle avec le LADA ?",
          "a": "Oui, dès lors que tu utilises un capteur pris en charge. Dulce affiche ce que mesure ton capteur et ne demande pas ton type de diabète.",
          "link": "type-2-cgm"
        }
      ],
      "it": [
        {
          "q": "Il LADA è tipo 1 o tipo 2?",
          "a": "È autoimmune come il tipo 1, ma progredisce più lentamente e all'inizio somiglia al tipo 2. L'American Diabetes Association lo comprende nel tipo 1, e a volte si chiama tipo 1,5."
        },
        {
          "q": "Il LADA richiede sempre l'insulina?",
          "a": "Molte persone ne hanno bisogno prima o poi, ma i tempi variano. Decide il tuo team in base a quanta insulina produce ancora il tuo corpo."
        },
        {
          "q": "Che differenza c'è tra LADA e MODY?",
          "a": "Il LADA è autoimmune e compare negli adulti con anticorpi. Il MODY è causato da un solo gene ereditato, non ha anticorpi e si conferma con un test genetico."
        },
        {
          "q": "Dulce funziona con il LADA?",
          "a": "Sì, purché tu usi un sensore supportato. Dulce mostra ciò che misura il tuo sensore e non chiede che tipo di diabete hai.",
          "link": "type-2-cgm"
        }
      ],
      "fi": [
        {
          "q": "Onko LADA tyyppi 1 vai tyyppi 2?",
          "a": "Se on autoimmuuni kuten tyyppi 1, mutta etenee hitaammin ja näyttää alussa tyypiltä 2. American Diabetes Association luokittelee sen tyyppiin 1, ja sitä kutsutaan joskus tyypiksi 1,5."
        },
        {
          "q": "Tarvitaanko LADAssa aina insuliinia?",
          "a": "Moni tarvitsee sitä ennemmin tai myöhemmin, mutta ajankohta vaihtelee. Hoitotiimisi päättää asiasta sen mukaan, kuinka paljon insuliinia kehosi vielä tuottaa."
        },
        {
          "q": "Mitä eroa on LADAlla ja MODYlla?",
          "a": "LADA on autoimmuuni ja ilmenee aikuisilla vasta-aineiden kanssa. MODYn aiheuttaa yksi periytyvä geeni, siinä ei ole vasta-aineita ja se varmistetaan geenitestillä."
        },
        {
          "q": "Toimiiko Dulce LADAssa?",
          "a": "Kyllä, kunhan käytät tuettua sensoria. Dulce näyttää sen, mitä sensorisi mittaa, eikä kysy diabetestyyppiäsi.",
          "link": "type-2-cgm"
        }
      ],
      "nl": [
        {
          "q": "Is LADA type 1 of type 2?",
          "a": "LADA is auto-immuun, net als type 1, maar verloopt langzamer en lijkt in het begin op type 2. De American Diabetes Association rekent het tot type 1, en soms heet het type 1,5."
        },
        {
          "q": "Is bij LADA altijd insuline nodig?",
          "a": "Veel mensen hebben het vroeg of laat nodig, maar het moment verschilt. Je zorgteam beslist op basis van hoeveel insuline je lichaam nog maakt."
        },
        {
          "q": "Wat is het verschil tussen LADA en MODY?",
          "a": "LADA is auto-immuun en komt voor bij volwassenen met antistoffen. MODY wordt veroorzaakt door één erfelijk gen, heeft geen antistoffen en wordt bevestigd met een genetische test."
        },
        {
          "q": "Werkt Dulce bij LADA?",
          "a": "Ja, zolang je een ondersteunde sensor gebruikt. Dulce toont wat je sensor meet en vraagt niet welk type diabetes je hebt.",
          "link": "type-2-cgm"
        }
      ],
      "nb": [
        {
          "q": "Er LADA type 1 eller type 2?",
          "a": "Den er autoimmun som type 1, men utvikler seg langsommere og ligner på type 2 i starten. American Diabetes Association regner den som type 1, og den kalles noen ganger type 1,5."
        },
        {
          "q": "Trenger man alltid insulin ved LADA?",
          "a": "Mange trenger det før eller siden, men tidspunktet varierer. Behandlingsteamet ditt avgjør det ut fra hvor mye insulin kroppen fortsatt lager."
        },
        {
          "q": "Hva er forskjellen på LADA og MODY?",
          "a": "LADA er autoimmun og oppstår hos voksne med antistoffer. MODY skyldes ett arvelig gen, har ikke antistoffer og bekreftes med en gentest."
        },
        {
          "q": "Virker Dulce ved LADA?",
          "a": "Ja, så lenge du bruker en støttet sensor. Dulce viser det sensoren måler, og spør ikke hvilken type diabetes du har.",
          "link": "type-2-cgm"
        }
      ],
      "sv": [
        {
          "q": "Är LADA typ 1 eller typ 2?",
          "a": "Den är autoimmun som typ 1, men utvecklas långsammare och liknar typ 2 i början. American Diabetes Association räknar den till typ 1, och den kallas ibland typ 1,5."
        },
        {
          "q": "Behövs alltid insulin vid LADA?",
          "a": "Många behöver det förr eller senare, men tidpunkten varierar. Ditt vårdteam avgör det utifrån hur mycket insulin kroppen fortfarande bildar."
        },
        {
          "q": "Vad är skillnaden mellan LADA och MODY?",
          "a": "LADA är autoimmun och uppstår hos vuxna med antikroppar. MODY orsakas av en enda ärftlig gen, har inga antikroppar och bekräftas med ett gentest."
        },
        {
          "q": "Fungerar Dulce vid LADA?",
          "a": "Ja, så länge du använder en sensor som stöds. Dulce visar vad din sensor mäter och frågar inte vilken typ av diabetes du har.",
          "link": "type-2-cgm"
        }
      ],
      "ru": [
        {
          "q": "LADA — это 1 или 2 тип диабета?",
          "a": "Он аутоиммунный, как 1 тип, но развивается медленнее и поначалу похож на 2 тип. Американская диабетическая ассоциация относит его к 1 типу, а иногда его называют типом 1,5."
        },
        {
          "q": "При LADA всегда нужен инсулин?",
          "a": "Многим он рано или поздно нужен, но сроки различаются. Решение принимает лечащая команда, исходя из того, сколько инсулина ещё вырабатывает ваш организм."
        },
        {
          "q": "Чем LADA отличается от MODY?",
          "a": "LADA аутоиммунный и возникает у взрослых, у которых есть антитела. MODY вызван одним наследуемым геном, антител при нём нет, а подтверждают его генетическим тестом."
        },
        {
          "q": "Работает ли Dulce при LADA?",
          "a": "Да, если вы пользуетесь поддерживаемым сенсором. Dulce показывает то, что измеряет сенсор, и не спрашивает, какой у вас тип диабета.",
          "link": "type-2-cgm"
        }
      ]
    }
  },
  {
    "id": "newly-diagnosed",
    "category": "guide",
    "author": "giorgi",
    "datePublished": "2026-11-05",
    "dateModified": "2026-11-05",
    "slug": {
      "es": "debut-diabetes-tipo-1",
      "en": "newly-diagnosed-type-1-diabetes",
      "de": "typ-1-diabetes-neu-diagnostiziert",
      "fr": "decouverte-diabete-type-1",
      "it": "esordio-diabete-tipo-1"
    },
    "title": {
      "es": "Debut de diabetes tipo 1 en adultos y niños: las primeras semanas",
      "en": "Newly diagnosed with type 1 diabetes: a guide to the first weeks",
      "de": "Typ-1-Diabetes neu diagnostiziert: die ersten Wochen",
      "fr": "Découverte d'un diabète de type 1 : guide des premières semaines",
      "it": "Esordio del diabete di tipo 1: guida alle prime settimane"
    },
    "description": {
      "es": "Acabas de recibir el diagnóstico, tú o tu hijo: qué aclarar con tu equipo médico, las palabras clave, tu primer sensor y cómo ver la glucosa sin agobiarte.",
      "en": "Just diagnosed with type 1, as an adult or as a parent? What to ask your care team, the key words, your first sensor and how to see your glucose without stress.",
      "de": "Gerade die Diagnose Typ 1 bekommen, als Erwachsener oder als Eltern? Was du klären solltest, die wichtigsten Begriffe und dein erster Sensor.",
      "fr": "Tu viens d'apprendre un diabète de type 1, pour toi ou ton enfant ? Quoi demander à ton équipe, les mots clés et ton premier capteur.",
      "it": "Hai appena ricevuto la diagnosi di tipo 1, per te o tuo figlio? Cosa chiedere al team, le parole chiave, il primo sensore e come vedere la glicemia senza ansia."
    },
    "summary": {
      "es": "En las primeras semanas tras el debut de la diabetes tipo 1, lo prioritario es saber tratar una hipoglucemia, qué hacer si estás enfermo y a quién llamar, todo con tu equipo médico. El debut puede ocurrir a cualquier edad, y la Asociación Americana de Diabetes respalda usar un sensor desde el inicio. Dulce empieza gratis y te enseña la glucosa sin abrir ninguna app, mientras los tuyos te acompañan.",
      "en": "In the first weeks after a type 1 diagnosis, the priorities are knowing how to treat a low, what to do when you're ill and who to call, all with your care team. Type 1 can start at any age, and the American Diabetes Association supports using a sensor from the start. Dulce starts free and shows your glucose without opening an app while the people around you follow along.",
      "de": "In den ersten Wochen nach der Diagnose Typ 1 zählt vor allem, mit deinem Behandlungsteam zu klären, wie du eine Unterzuckerung behandelst, was du bei Krankheit tust und wen du anrufst. Typ 1 kann in jedem Alter beginnen, und die American Diabetes Association befürwortet einen Sensor von Anfang an. Dulce startet kostenlos und zeigt deinen Wert, ohne dass du eine App öffnen musst.",
      "fr": "Dans les premières semaines après la découverte d'un type 1, la priorité est de savoir traiter une hypo, quoi faire quand tu es malade et qui appeler, avec ton équipe soignante. Le type 1 peut débuter à tout âge, et l'American Diabetes Association soutient l'usage d'un capteur dès le début. Dulce démarre gratuitement et affiche ta glycémie sans ouvrir d'app.",
      "it": "Nelle prime settimane dopo l'esordio del tipo 1 la priorità è sapere come trattare un'ipo, cosa fare quando stai male e chi chiamare, insieme al tuo team. Il tipo 1 può iniziare a ogni età, e l'American Diabetes Association sostiene l'uso del sensore fin dall'inizio. Dulce parte gratis e mostra la glicemia senza aprire nessuna app."
    },
    "keywords": {
      "es": [
        "debut diabetes tipo 1",
        "debut diabetes tipo 1 en adultos",
        "debut diabetes adultos",
        "sintomas debut diabetes tipo 1",
        "debut diabetes tipo 1 tratamiento"
      ],
      "en": [
        "newly diagnosed type 1 diabetes",
        "newly diagnosed type 1 diabetes adults",
        "newly diagnosed type 1 diabetes child",
        "can you get type 1 diabetes later in life",
        "type 1 diabetes first weeks"
      ],
      "de": [
        "typ 1 diabetes neu diagnostiziert",
        "diabetes typ 1 erwachsene",
        "diabetes typ 1 erwachsenenalter",
        "diabetes neu diagnostiziert",
        "diagnose typ 1 diabetes"
      ],
      "fr": [
        "découverte diabète type 1",
        "diabète type 1 découverte à 40 ans",
        "diagnostic diabète type 1 adulte",
        "diabète type 1 adulte",
        "bilan découverte diabète type 1"
      ],
      "it": [
        "esordio diabete tipo 1",
        "diabete tipo 1 esordio tardivo",
        "esordio diabete tipo 1 bambini",
        "sintomi esordio diabete tipo 1",
        "età esordio diabete tipo 1"
      ]
    },
    "image": "/guides/lock-screen-alerts-watch.jpg",
    "imageAlt": {
      "es": "Pantalla de bloqueo del iPhone con la Actividad en vivo de Dulce mostrando 120 mg/dL y avisos de glucosa",
      "en": "iPhone Lock Screen with the Dulce Live Activity showing 120 mg/dL and glucose alerts",
      "de": "iPhone-Sperrbildschirm mit der Live-Aktivität von Dulce, 120 mg/dL und Glukosewarnungen",
      "fr": "Écran verrouillé d'iPhone avec l'Activité en direct de Dulce à 120 mg/dL et des alertes de glycémie",
      "it": "Schermata di blocco dell'iPhone con l'Attività in tempo reale di Dulce a 120 mg/dL e avvisi di glicemia"
    },
    "related": [
      "child-glucose",
      "family-sharing",
      "time-in-range"
    ],
    "faq": {
      "es": [
        {
          "q": "¿Se puede tener un debut de diabetes tipo 1 de adulto?",
          "a": "Sí. La diabetes tipo 1 puede aparecer a cualquier edad. Si te diagnostican de adulto, tu equipo médico confirmará el tipo con las pruebas adecuadas."
        },
        {
          "q": "¿Cuándo empezar con un sensor?",
          "a": "Pregunta a tu equipo desde el principio. La Asociación Americana de Diabetes respalda el sensor desde el debut en niños, adolescentes y adultos con insulina que puedan usarlo con seguridad."
        },
        {
          "q": "¿Dulce me dice cuánta insulina ponerme?",
          "a": "No. Dulce muestra lecturas y guarda tu Diario, pero no calcula ni sugiere dosis. Eso se decide con tu equipo médico."
        },
        {
          "q": "¿Mi familia puede ver mi glucosa?",
          "a": "Sí. Con Dulce Pro puedes invitar a todas las personas que quieras, que ven tu glucosa desde su iPhone sin pagar nada.",
          "link": "family-sharing"
        }
      ],
      "en": [
        {
          "q": "Can you get type 1 diabetes as an adult?",
          "a": "Yes. Type 1 diabetes can start at any age. If you're diagnosed as an adult, your care team will confirm the type with the right tests."
        },
        {
          "q": "When should I start using a sensor?",
          "a": "Ask your care team from the start. The American Diabetes Association supports a sensor from the onset of diabetes for children, teens and adults on insulin who can use it safely."
        },
        {
          "q": "Does Dulce tell me how much insulin to take?",
          "a": "No. Dulce shows readings and keeps your Logbook, but it doesn't calculate or suggest doses. That's for you and your care team."
        },
        {
          "q": "Can my family see my glucose?",
          "a": "Yes. With Dulce Pro you can invite as many people as you like, who see your glucose on their own iPhone and pay nothing.",
          "link": "family-sharing"
        }
      ],
      "de": [
        {
          "q": "Kann man als Erwachsener Typ-1-Diabetes bekommen?",
          "a": "Ja. Typ-1-Diabetes kann in jedem Alter beginnen. Bei einer Diagnose im Erwachsenenalter bestätigt dein Behandlungsteam den Typ mit den passenden Tests."
        },
        {
          "q": "Wann sollte ich mit einem Sensor anfangen?",
          "a": "Frag dein Team von Anfang an. Die American Diabetes Association befürwortet einen Sensor ab Beginn bei Kindern, Jugendlichen und Erwachsenen mit Insulin, die ihn sicher nutzen können."
        },
        {
          "q": "Sagt mir Dulce, wie viel Insulin ich spritzen soll?",
          "a": "Nein. Dulce zeigt Werte und führt dein Logbuch, berechnet oder empfiehlt aber keine Dosen. Das entscheidest du mit deinem Behandlungsteam."
        },
        {
          "q": "Kann meine Familie meinen Wert sehen?",
          "a": "Ja. Mit Dulce Pro lädst du so viele Personen ein, wie du willst, die deinen Wert auf dem eigenen iPhone sehen und nichts zahlen.",
          "link": "family-sharing"
        }
      ],
      "fr": [
        {
          "q": "Peut-on découvrir un diabète de type 1 à l'âge adulte ?",
          "a": "Oui. Le diabète de type 1 peut débuter à tout âge. Si le diagnostic tombe à l'âge adulte, ton équipe soignante confirme le type avec les examens adaptés."
        },
        {
          "q": "Quand commencer un capteur ?",
          "a": "Pose la question à ton équipe dès le début. L'American Diabetes Association soutient le capteur dès le début du diabète chez les enfants, ados et adultes sous insuline qui peuvent l'utiliser en sécurité."
        },
        {
          "q": "Dulce me dit-elle combien d'insuline faire ?",
          "a": "Non. Dulce affiche les mesures et tient ton Journal, mais elle ne calcule ni ne suggère de doses. Cela se décide avec ton équipe soignante."
        },
        {
          "q": "Ma famille peut-elle voir ma glycémie ?",
          "a": "Oui. Avec Dulce Pro, tu invites autant de personnes que tu veux, qui voient ta glycémie sur leur iPhone sans rien payer.",
          "link": "family-sharing"
        }
      ],
      "it": [
        {
          "q": "Il diabete di tipo 1 può comparire da adulti?",
          "a": "Sì. Il diabete di tipo 1 può iniziare a ogni età. Se la diagnosi arriva da adulto, il tuo team conferma il tipo con gli esami adatti."
        },
        {
          "q": "Quando iniziare con un sensore?",
          "a": "Chiedilo al tuo team fin dall'inizio. L'American Diabetes Association sostiene il sensore dall'esordio in bambini, ragazzi e adulti in terapia insulinica che possono usarlo in sicurezza."
        },
        {
          "q": "Dulce mi dice quanta insulina fare?",
          "a": "No. Dulce mostra le letture e tiene il Diario, ma non calcola né suggerisce dosi. Questo si decide con il tuo team."
        },
        {
          "q": "La mia famiglia può vedere la mia glicemia?",
          "a": "Sì. Con Dulce Pro inviti tutte le persone che vuoi, che vedono la tua glicemia sul proprio iPhone senza pagare nulla.",
          "link": "family-sharing"
        }
      ]
    }
  },
  {
    "id": "older-adults-cgm",
    "category": "guide",
    "author": "giorgi",
    "datePublished": "2026-11-05",
    "dateModified": "2026-12-23",
    "slug": {
      "es": "sensor-glucosa-personas-mayores",
      "en": "cgm-for-older-adults",
      "de": "glukosesensor-senioren",
      "fr": "capteur-glycemie-personnes-agees",
      "it": "sensore-glicemia-anziani"
    },
    "title": {
      "es": "Sensor de glucosa para personas mayores: cómo elegir y seguirlo",
      "en": "Best CGM for elderly people: how to choose and follow from afar",
      "de": "Glukosesensor für Senioren: Auswahl und Mitverfolgen",
      "fr": "Capteur de glycémie pour personne âgée : choisir et suivre",
      "it": "Sensore glicemia per anziani: come scegliere e seguirlo"
    },
    "description": {
      "es": "Qué mirar en un sensor para personas mayores, por qué conviene tocar menos la pantalla y cómo un hijo puede seguir la glucosa desde otra casa.",
      "en": "What to look for in a CGM for older adults, why less tapping matters, and how a son or daughter can follow a parent's glucose from another home.",
      "de": "Worauf es bei einem Sensor für Senioren ankommt, warum weniger Tippen zählt und wie Söhne oder Töchter den Wert von zu Hause aus verfolgen.",
      "fr": "Quoi regarder dans un capteur pour personne âgée, pourquoi moins toucher l'écran compte et comment suivre sa glycémie depuis chez toi.",
      "it": "Cosa guardare in un sensore per anziani, perché toccare meno lo schermo conta e come un figlio può seguire la glicemia da un'altra casa con i propri avvisi."
    },
    "summary": {
      "es": "No hay un mejor sensor para personas mayores: depende de la vista, la destreza, el móvil y quién ayude, y conviene elegirlo con su equipo médico. La Asociación Americana de Diabetes recomienda el sensor en mayores con tipo 1 y con tipo 2 con insulina. Con Dulce, el número queda en la pantalla de bloqueo y un hijo puede seguir la glucosa desde su iPhone con sus propios avisos.",
      "en": "There's no single best CGM for older adults: it depends on eyesight, dexterity, their phone and who helps, so choose with their care team. The American Diabetes Association recommends CGM for older adults with type 1 and for those with type 2 on insulin. With Dulce the number stays on the Lock Screen, and a son or daughter can follow from their own iPhone with their own alerts.",
      "de": "Den einen besten Sensor für Senioren gibt es nicht: Es kommt auf Sehkraft, Fingerfertigkeit, Handy und Hilfe an, also wählt ihn am besten mit dem Behandlungsteam. Die American Diabetes Association empfiehlt CGM für Ältere mit Typ 1 und mit Typ 2 unter Insulin. Mit Dulce bleibt der Wert auf dem Sperrbildschirm, und Sohn oder Tochter folgen mit eigenen Warnungen vom eigenen iPhone aus.",
      "fr": "Il n'y a pas de meilleur capteur pour personne âgée : tout dépend de la vue, de la dextérité, du téléphone et de l'aide, à voir avec son équipe soignante. L'American Diabetes Association recommande le capteur aux personnes âgées avec un type 1 ou un type 2 sous insuline. Avec Dulce, le chiffre reste sur l'écran verrouillé et un fils ou une fille peut suivre depuis son iPhone.",
      "it": "Non esiste un sensore migliore per gli anziani: dipende da vista, manualità, telefono e aiuto disponibile, quindi va scelto con il team diabetologico. L'American Diabetes Association lo raccomanda agli anziani con tipo 1 e con tipo 2 in terapia insulinica. Con Dulce il numero resta sulla schermata di blocco e un figlio può seguire dal proprio iPhone con i suoi avvisi."
    },
    "keywords": {
      "es": [
        "sensor glucosa personas mayores",
        "diabetes personas mayores",
        "controlar glucosa padre mayor",
        "cuidar diabetes anciano",
        "sensor glucosa ancianos"
      ],
      "en": [
        "cgm for elderly",
        "best cgm for elderly",
        "cgm for seniors",
        "best glucose monitor for elderly",
        "easiest glucose monitor for elderly"
      ],
      "de": [
        "glukosesensor senioren",
        "diabetes im alter",
        "blutzucker eltern überwachen",
        "diabetes senioren",
        "sensor senioren diabetes"
      ],
      "fr": [
        "capteur glycémie personne âgée",
        "diabète personne âgée",
        "diabète personne âgée taux",
        "surveiller glycémie parent âgé",
        "diabète senior"
      ],
      "it": [
        "sensore glicemia anziani",
        "diabete anziani",
        "diabete anziani valori",
        "controllare glicemia genitore anziano",
        "glicemia anziani"
      ]
    },
    "image": "/guides/widgets-everywhere.jpg",
    "imageAlt": {
      "es": "Widgets de Dulce: Dynamic Island, pantalla de bloqueo, pantalla de inicio y Apple Watch",
      "en": "Dulce widgets: Dynamic Island, Lock Screen, Home Screen and Apple Watch",
      "de": "Dulce-Widgets: Dynamic Island, Sperrbildschirm, Home-Bildschirm und Apple Watch",
      "fr": "Widgets de Dulce : Dynamic Island, écran verrouillé, écran d'accueil et Apple Watch",
      "it": "Widget di Dulce: Dynamic Island, schermata di blocco, Home e Apple Watch"
    },
    "related": [
      "child-glucose",
      "widgets",
      "night-lows"
    ],
    "faq": {
      "es": [
        {
          "q": "¿Cuál es el mejor sensor de glucosa para personas mayores?",
          "a": "No hay uno mejor para todos. Elige con su equipo médico según la vista, la destreza, el móvil que use y quién le ayude."
        },
        {
          "q": "¿Mi padre o mi madre tiene que usar la app?",
          "a": "No necesariamente. Si su app del sensor comparte con tu cuenta de LibreLinkUp, tú abres Dulce en tu iPhone y en su móvil no cambia nada.",
          "link": "child-glucose"
        },
        {
          "q": "¿Funciona con el lector del sensor?",
          "a": "No. Los lectores no envían lecturas a internet. Hace falta un móvil que lea el sensor y tenga conexión."
        },
        {
          "q": "¿Los objetivos son distintos en mayores?",
          "a": "Pueden serlo. El consenso propone objetivos más suaves para mayores o con más riesgo de hipoglucemia, pero el rango lo fija su equipo médico."
        }
      ],
      "en": [
        {
          "q": "What's the best CGM for elderly people?",
          "a": "There's no single best one. Choose with their care team based on eyesight, dexterity, the phone they use and who helps them."
        },
        {
          "q": "Does my parent have to use the app?",
          "a": "Not necessarily. If their sensor app shares with your LibreLinkUp account, you open Dulce on your iPhone and nothing changes on theirs.",
          "link": "child-glucose"
        },
        {
          "q": "Does it work with the sensor's reader?",
          "a": "No. Readers don't send readings to the internet. You need a phone that reads the sensor and stays online."
        },
        {
          "q": "Are targets different for older adults?",
          "a": "They can be. Consensus targets are gentler for older people or those at higher risk of lows, but their care team sets the range."
        }
      ],
      "de": [
        {
          "q": "Welcher Glukosesensor ist der beste für Senioren?",
          "a": "Den einen besten gibt es nicht. Wählt ihn mit dem Behandlungsteam nach Sehkraft, Fingerfertigkeit, Handy und vorhandener Hilfe aus."
        },
        {
          "q": "Muss meine Mutter oder mein Vater die App nutzen?",
          "a": "Nicht unbedingt. Teilt die Sensor-App mit deinem LibreLinkUp-Konto, öffnest du Dulce auf deinem iPhone, und auf ihrem Handy ändert sich nichts.",
          "link": "child-glucose"
        },
        {
          "q": "Funktioniert es mit dem Lesegerät?",
          "a": "Nein. Lesegeräte senden keine Werte ins Internet. Nötig ist ein Handy, das den Sensor liest und online bleibt."
        },
        {
          "q": "Gelten für Senioren andere Ziele?",
          "a": "Das kann sein. Die Konsensziele sind für Ältere oder bei höherem Unterzuckerungsrisiko milder, den Bereich legt aber das Behandlungsteam fest."
        }
      ],
      "fr": [
        {
          "q": "Quel est le meilleur capteur de glycémie pour une personne âgée ?",
          "a": "Il n'y en a pas un seul. Choisissez avec l'équipe soignante selon la vue, la dextérité, le téléphone utilisé et l'aide disponible."
        },
        {
          "q": "Mon parent doit-il utiliser l'app ?",
          "a": "Pas forcément. Si l'app de son capteur partage avec ton compte LibreLinkUp, tu ouvres Dulce sur ton iPhone et rien ne change sur le sien.",
          "link": "child-glucose"
        },
        {
          "q": "Est-ce que ça marche avec le lecteur du capteur ?",
          "a": "Non. Les lecteurs n'envoient rien sur internet. Il faut un téléphone qui lit le capteur et reste connecté."
        },
        {
          "q": "Les objectifs sont-ils différents pour les personnes âgées ?",
          "a": "Ils peuvent l'être. Les objectifs de consensus sont plus souples pour les personnes âgées ou à risque d'hypo, mais c'est l'équipe soignante qui fixe la cible."
        }
      ],
      "it": [
        {
          "q": "Qual è il miglior sensore glicemia per anziani?",
          "a": "Non ne esiste uno migliore per tutti. Scegliete con il team in base a vista, manualità, telefono usato e aiuto disponibile."
        },
        {
          "q": "Mio padre o mia madre deve usare l'app?",
          "a": "Non per forza. Se l'app del sensore condivide con il tuo account LibreLinkUp, apri Dulce sul tuo iPhone e sul suo telefono non cambia niente.",
          "link": "child-glucose"
        },
        {
          "q": "Funziona con il lettore del sensore?",
          "a": "No. I lettori non inviano nulla a internet. Serve un telefono che legga il sensore e resti connesso."
        },
        {
          "q": "Gli obiettivi sono diversi per gli anziani?",
          "a": "Possono esserlo. Gli obiettivi di consenso sono più morbidi per gli anziani o per chi ha più rischio di ipo, ma l'intervallo lo fissa il team."
        }
      ]
    }
  },
  {
    "id": "diabetes-at-work",
    "category": "guide",
    "author": "giorgi",
    "datePublished": "2026-11-05",
    "dateModified": "2026-11-05",
    "slug": {
      "es": "diabetes-en-el-trabajo",
      "en": "type-1-diabetes-at-work",
      "de": "diabetes-bei-der-arbeit",
      "fr": "diabete-au-travail",
      "it": "diabete-e-lavoro"
    },
    "title": {
      "es": "Diabetes en el trabajo: ver tu glucosa sin abrir apps y qué decir",
      "en": "Type 1 diabetes at work: check glucose without opening an app",
      "de": "Diabetes bei der Arbeit: Werte im Blick, ohne eine App zu öffnen",
      "fr": "Diabète au travail : voir sa glycémie sans ouvrir d'app",
      "it": "Diabete e lavoro: vedere la glicemia senza aprire un'app"
    },
    "description": {
      "es": "Cómo ver tu glucosa en reuniones, turnos o con guantes sin abrir una app, qué hacer si no se permiten móviles, y qué decirle a la empresa sobre tu diabetes.",
      "en": "See your glucose in meetings, on shifts or with gloves on without opening an app, what to do if phones are banned, and what to tell your employer.",
      "de": "So siehst du deinen Wert in Meetings, in der Schicht oder mit Handschuhen ohne App, was bei Handyverbot hilft und was du dem Arbeitgeber sagst.",
      "fr": "Comment voir ta glycémie en réunion, de garde ou avec des gants sans ouvrir d'app, que faire si le téléphone est interdit et que dire à ton employeur.",
      "it": "Come vedere la glicemia in riunione, nei turni o con i guanti senza aprire un'app, cosa fare se i telefoni sono vietati e cosa dire al datore di lavoro."
    },
    "summary": {
      "es": "Para ver tu glucosa en el trabajo sin abrir una app, deja el número en la pantalla de bloqueo o en el Apple Watch con Dulce, y mira solo cuando lo necesites. Si no se permiten móviles, el teléfono que lee el sensor debe seguir al alcance. Lo que debes contar a la empresa depende del país y del puesto, así que pregunta a tu asociación de diabetes.",
      "en": "To see your glucose at work without opening an app, keep the number on your Lock Screen or Apple Watch with Dulce and glance only when you need to. If phones aren't allowed, the phone reading your sensor must still stay within range. What you tell your employer depends on your country and job, so ask your diabetes association or an adviser.",
      "de": "Um deinen Wert bei der Arbeit ohne App zu sehen, halte ihn mit Dulce auf dem Sperrbildschirm oder der Apple Watch und schau nur bei Bedarf hin. Gilt ein Handyverbot, muss das Telefon, das den Sensor liest, trotzdem in Reichweite bleiben. Was du dem Arbeitgeber sagst, hängt von Land und Beruf ab, frag also eine Beratungsstelle oder diabetesDE.",
      "fr": "Pour voir ta glycémie au travail sans ouvrir d'app, garde le chiffre sur l'écran verrouillé ou l'Apple Watch avec Dulce et regarde seulement quand il le faut. Si les téléphones sont interdits, celui qui lit ton capteur doit quand même rester à portée. Ce que tu dis à ton employeur dépend du pays et du métier : renseigne-toi auprès d'une association.",
      "it": "Per vedere la glicemia al lavoro senza aprire un'app, tieni il numero sulla schermata di blocco o su Apple Watch con Dulce e guarda solo quando serve. Se i telefoni sono vietati, quello che legge il sensore deve comunque restare a portata. Cosa dire al datore di lavoro dipende da paese e mansione, quindi chiedi a un'associazione."
    },
    "keywords": {
      "es": [
        "diabetes en el trabajo",
        "diabetes tipo 1 y trabajo",
        "diabetes en el lugar de trabajo",
        "ley de diabetes en el trabajo",
        "diabetes mellitus en el trabajo"
      ],
      "en": [
        "type 1 diabetes at work",
        "diabetes at work",
        "managing type 1 diabetes at work",
        "type 1 diabetes rights at work",
        "type 1 diabetes work accommodations"
      ],
      "de": [
        "diabetes arbeit",
        "diabetes arbeitgeber",
        "diabetes typ 1 beruf",
        "diabetes arbeitgeber melden",
        "diabetes arbeitsrecht"
      ],
      "fr": [
        "diabète au travail",
        "diabète type 1 travail",
        "diabète type 1 et travail de nuit",
        "diabète travail de nuit",
        "diabète travailleur handicapé"
      ],
      "it": [
        "diabete e lavoro",
        "diabete tipo 1 e lavoro notturno",
        "diabete e lavoro a turni",
        "diabete lavoro notturno",
        "diabete lavoro agevolazioni"
      ]
    },
    "image": "/guides/lock-screen-alerts-watch.jpg",
    "imageAlt": {
      "es": "Pantalla de bloqueo del iPhone con la Actividad en vivo de Dulce mostrando 120 mg/dL y avisos de glucosa",
      "en": "iPhone Lock Screen with the Dulce Live Activity showing 120 mg/dL and glucose alerts",
      "de": "iPhone-Sperrbildschirm mit der Live-Aktivität von Dulce, 120 mg/dL und Glukosewarnungen",
      "fr": "Écran verrouillé d'iPhone avec l'Activité en direct de Dulce à 120 mg/dL et des alertes de glycémie",
      "it": "Schermata di blocco dell'iPhone con l'Attività in tempo reale di Dulce a 120 mg/dL e avvisi di glicemia"
    },
    "related": [
      "apple-watch",
      "lock-screen",
      "widgets"
    ],
    "faq": {
      "es": [
        {
          "q": "¿Puedo ver mi glucosa en el trabajo sin sacar el móvil?",
          "a": "Sí. Con Dulce Pro la lectura aparece en el Apple Watch y sus complicaciones, y basta con mirar la muñeca.",
          "link": "apple-watch"
        },
        {
          "q": "¿Tengo que decirle a la empresa que tengo diabetes?",
          "a": "Depende del país y del puesto. Consulta a tu asociación de diabetes o a un asesor laboral, sobre todo si tu trabajo tiene normas de seguridad."
        },
        {
          "q": "¿Qué pasa si en mi trabajo no se permiten móviles?",
          "a": "El teléfono que lee el sensor debe seguir al alcance y con internet. Acuerda con la empresa un sitio cercano para dejarlo."
        },
        {
          "q": "¿Dulce sirve para el trabajo a turnos?",
          "a": "Sí. Puedes poner las horas tranquilas según lo que duermes, y los avisos de glucosa muy baja siguen llegando."
        }
      ],
      "en": [
        {
          "q": "Can I see my glucose at work without taking out my phone?",
          "a": "Yes. With Dulce Pro the reading appears on your Apple Watch and its complications, so a look at your wrist is enough.",
          "link": "apple-watch"
        },
        {
          "q": "Do I have to tell my employer I have diabetes?",
          "a": "It depends on your country and job. Ask your diabetes association or an employment adviser, especially if your work has safety rules."
        },
        {
          "q": "What if phones aren't allowed at my work?",
          "a": "The phone reading your sensor has to stay within range and online. Agree on a nearby spot for it with your employer."
        },
        {
          "q": "Does Dulce work for shift work?",
          "a": "Yes. You can set quiet hours around when you actually sleep, and very low alerts still come through."
        }
      ],
      "de": [
        {
          "q": "Kann ich meinen Wert bei der Arbeit sehen, ohne das Handy herauszuholen?",
          "a": "Ja. Mit Dulce Pro erscheint der Wert auf der Apple Watch und in den Komplikationen, ein Blick aufs Handgelenk genügt.",
          "link": "apple-watch"
        },
        {
          "q": "Muss ich dem Arbeitgeber sagen, dass ich Diabetes habe?",
          "a": "Das hängt von Land und Beruf ab. Frag diabetesDE, den Betriebsrat oder eine Beratungsstelle, vor allem wenn dein Beruf Sicherheitsvorgaben hat."
        },
        {
          "q": "Was, wenn Handys bei der Arbeit nicht erlaubt sind?",
          "a": "Das Telefon, das den Sensor liest, muss in Reichweite und online bleiben. Sprich mit dem Arbeitgeber einen Platz in der Nähe ab."
        },
        {
          "q": "Passt Dulce zur Schichtarbeit?",
          "a": "Ja. Du legst die Ruhezeiten auf die Stunden, in denen du wirklich schläfst, und sehr niedrige Werte kommen weiter durch."
        }
      ],
      "fr": [
        {
          "q": "Puis-je voir ma glycémie au travail sans sortir mon téléphone ?",
          "a": "Oui. Avec Dulce Pro, la mesure s'affiche sur l'Apple Watch et ses complications : un regard au poignet suffit.",
          "link": "apple-watch"
        },
        {
          "q": "Dois-je dire à mon employeur que je suis diabétique ?",
          "a": "Cela dépend du pays et du métier. Renseigne-toi auprès de la Fédération Française des Diabétiques ou de la médecine du travail, surtout si ton poste a des règles de sécurité."
        },
        {
          "q": "Et si les téléphones sont interdits à mon travail ?",
          "a": "Celui qui lit ton capteur doit rester à portée et connecté. Convenez avec ton employeur d'un endroit proche."
        },
        {
          "q": "Dulce convient-elle au travail posté ?",
          "a": "Oui. Tu règles les heures calmes selon ton vrai sommeil, et les alertes de glycémie très basse passent toujours."
        }
      ],
      "it": [
        {
          "q": "Posso vedere la glicemia al lavoro senza tirare fuori il telefono?",
          "a": "Sì. Con Dulce Pro la lettura compare su Apple Watch e nelle complicazioni: basta un'occhiata al polso.",
          "link": "apple-watch"
        },
        {
          "q": "Devo dire al datore di lavoro che ho il diabete?",
          "a": "Dipende dal paese e dalla mansione. Chiedi a Diabete Italia, al medico competente o al sindacato, soprattutto se il tuo lavoro ha regole di sicurezza."
        },
        {
          "q": "E se al lavoro i telefoni sono vietati?",
          "a": "Quello che legge il sensore deve restare a portata e connesso. Concorda con il datore di lavoro un punto vicino."
        },
        {
          "q": "Dulce va bene per il lavoro a turni?",
          "a": "Sì. Imposti le ore di silenzio sulle ore in cui dormi davvero, e gli avvisi di glicemia molto bassa arrivano comunque."
        }
      ]
    }
  },
  {
    "id": "diabetes-at-school",
    "category": "guide",
    "author": "giorgi",
    "datePublished": "2026-11-05",
    "dateModified": "2026-12-23",
    "slug": {
      "es": "diabetes-tipo-1-en-el-colegio",
      "en": "type-1-diabetes-at-school",
      "de": "diabetes-typ-1-kind-schule",
      "fr": "diabete-enfant-ecole",
      "it": "diabete-bambini-scuola"
    },
    "title": {
      "es": "Diabetes tipo 1 en el colegio: plan, móvil y seguimiento",
      "en": "Type 1 diabetes at school: a parent's guide to plans and phones",
      "de": "Diabetes Typ 1 in der Schule: Plan, Handy und Sensor für Eltern",
      "fr": "Diabète de l'enfant à l'école : PAI, téléphone et capteur",
      "it": "Diabete di tipo 1 a scuola: piano, telefono e sensore"
    },
    "description": {
      "es": "Guía para padres: qué acordar con el colegio, qué hacer con el móvil que lee el sensor y cómo seguir la glucosa de tu hijo desde el trabajo.",
      "en": "A guide for parents: what to agree with the school, what to do about the phone reading the sensor, and how to follow your child's glucose from work.",
      "de": "Für Eltern: was du mit der Schule vereinbarst, was mit dem Handy am Sensor passiert und wie du den Wert deines Kindes bei der Arbeit siehst.",
      "fr": "Pour les parents : quoi convenir avec l'école, que faire du téléphone qui lit le capteur et comment suivre la glycémie de ton enfant depuis ton travail.",
      "it": "Per i genitori: cosa concordare con la scuola, cosa fare del telefono che legge il sensore e come seguire la glicemia di tuo figlio dal lavoro senza chiamare."
    },
    "summary": {
      "es": "Antes del primer día, acuerda con el colegio un plan escrito: cómo tratar una bajada, quién está formado y a quién llamar. El móvil que lee el sensor debe seguir cerca de tu hijo y con internet, así que pide que conste en el plan como necesidad médica. Con Dulce ves su glucosa en tu pantalla de bloqueo, con tus propios avisos, sin llamar al colegio.",
      "en": "Before the first day, agree a written plan with the school: how to treat a low, who is trained and who to call. The phone reading the sensor has to stay near your child and online, so ask for it to be written into the plan as a medical need. With Dulce you see their glucose on your own Lock Screen, with your own alerts, without calling the school.",
      "de": "Vereinbare vor dem ersten Tag einen schriftlichen Plan mit der Schule: wie eine Unterzuckerung behandelt wird, wer eingewiesen ist und wer angerufen wird. Das Handy, das den Sensor liest, muss nah beim Kind und online bleiben, also lass es als medizinische Notwendigkeit in den Plan aufnehmen. Mit Dulce siehst du den Wert auf deinem Sperrbildschirm, mit eigenen Warnungen.",
      "fr": "Avant le premier jour, convenez d'un plan écrit avec l'école (PAI en France) : comment traiter une hypo, qui est formé et qui appeler. Le téléphone qui lit le capteur doit rester près de ton enfant et connecté, demande donc qu'il figure au plan comme un besoin médical. Avec Dulce, tu vois sa glycémie sur ton écran verrouillé, avec tes propres alertes.",
      "it": "Prima del primo giorno concorda con la scuola un piano scritto: come trattare un'ipo, chi è formato e chi chiamare. Il telefono che legge il sensore deve restare vicino a tuo figlio e connesso, quindi chiedi che sia scritto nel piano come necessità medica. Con Dulce vedi la sua glicemia sulla tua schermata di blocco, con i tuoi avvisi."
    },
    "keywords": {
      "es": [
        "niños con diabetes tipo 1 en el colegio",
        "diabetes en el colegio",
        "diabetes tipo 1 en el colegio",
        "niños con diabetes en el colegio",
        "sensor glucosa niños"
      ],
      "en": [
        "type 1 diabetes at school",
        "type 1 diabetes child in school",
        "diabetic child at school",
        "cgm at school",
        "best cgm for kids"
      ],
      "de": [
        "diabetes typ 1 kind schule",
        "diabetes kind schule",
        "typ 1 diabetes kinder",
        "diabetes typ 1 kinder schulbegleiter",
        "sensor diabetes kinder"
      ],
      "fr": [
        "diabète enfant école",
        "pai diabète école",
        "capteur glycémie enfant",
        "diabète type 1 enfant école",
        "application diabète enfant"
      ],
      "it": [
        "diabete bambini scuola",
        "sensore glicemia bambini",
        "diabete tipo 1 scuola",
        "diabete adolescenti",
        "diabete tipo 1 bambini"
      ]
    },
    "image": "/guides/family-followers.jpg",
    "imageAlt": {
      "es": "Lista de seguidores de Dulce con un mensaje para revisar la glucosa y el botón Estoy bien",
      "en": "Dulce followers list with a “Check your glucose” message and the I'm OK button",
      "de": "Follower-Liste in Dulce mit einer Nachricht zum Zucker-Check und der Antwort „Mir geht es gut“",
      "fr": "Liste des abonnés de Dulce avec un message « Vérifie ta glycémie » et le bouton Ça va",
      "it": "Elenco dei follower di Dulce con un messaggio «Controlla la glicemia» e il pulsante Sto bene"
    },
    "related": [
      "child-glucose",
      "family-sharing",
      "alerts"
    ],
    "faq": {
      "es": [
        {
          "q": "¿Mi hijo puede llevar el móvil al colegio por la diabetes?",
          "a": "Pídelo por escrito. El móvil que lee el sensor debe seguir cerca de él y con internet, así que conviene que el plan lo recoja como necesidad médica."
        },
        {
          "q": "¿Puedo ver su glucosa desde el trabajo?",
          "a": "Sí. Con Dulce la ves en tu iPhone, con tus propios avisos, si su app de Libre comparte con tu cuenta de LibreLinkUp o si te invita desde Dulce.",
          "link": "child-glucose"
        },
        {
          "q": "¿Un niño puede usar Dulce?",
          "a": "Dulce lo usa el adulto. Con menos de 14 años, un padre o tutor sigue la glucosa del niño bajo su responsabilidad."
        },
        {
          "q": "¿El profesor necesita instalar algo?",
          "a": "No. Basta con el plan del colegio y una hoja con qué hacer. Nadie espera que siga los datos en su móvil salvo que el plan lo diga."
        }
      ],
      "en": [
        {
          "q": "Can my child keep a phone at school for diabetes?",
          "a": "Ask for it in writing. The phone reading the sensor has to stay near them and online, so it's best written into the plan as a medical need."
        },
        {
          "q": "Can I see their glucose from work?",
          "a": "Yes. With Dulce you see it on your iPhone with your own alerts, if their Libre app shares with your LibreLinkUp account or they invite you from Dulce.",
          "link": "child-glucose"
        },
        {
          "q": "Can a child use Dulce?",
          "a": "Dulce is used by the adult. Under 14, a parent or guardian follows the child's glucose under their own responsibility."
        },
        {
          "q": "Does the teacher need to install anything?",
          "a": "No. The school plan and one page of what to do are enough. Nobody expects them to follow data on their own phone unless the plan says so."
        }
      ],
      "de": [
        {
          "q": "Darf mein Kind wegen Diabetes ein Handy in der Schule haben?",
          "a": "Lass es schriftlich festhalten. Das Handy, das den Sensor liest, muss nah beim Kind und online bleiben, am besten steht es als medizinische Notwendigkeit im Plan."
        },
        {
          "q": "Kann ich den Wert von der Arbeit aus sehen?",
          "a": "Ja. Mit Dulce siehst du ihn mit eigenen Warnungen auf deinem iPhone, wenn die Libre-App mit deinem LibreLinkUp-Konto teilt oder dein Kind dich aus Dulce einlädt.",
          "link": "child-glucose"
        },
        {
          "q": "Kann ein Kind Dulce nutzen?",
          "a": "Dulce nutzt der Erwachsene. Unter 14 Jahren folgen Eltern oder Erziehungsberechtigte den Werten des Kindes in eigener Verantwortung."
        },
        {
          "q": "Muss die Lehrkraft etwas installieren?",
          "a": "Nein. Der Schulplan und eine Seite mit dem, was zu tun ist, reichen. Niemand erwartet, dass sie Daten auf dem eigenen Handy verfolgt, sofern der Plan das nicht vorsieht."
        }
      ],
      "fr": [
        {
          "q": "Mon enfant peut-il garder un téléphone à l'école pour son diabète ?",
          "a": "Demande-le par écrit. Le téléphone qui lit le capteur doit rester près de lui et connecté : le mieux est de l'inscrire au PAI comme un besoin médical."
        },
        {
          "q": "Puis-je voir sa glycémie depuis mon travail ?",
          "a": "Oui. Avec Dulce, tu la vois sur ton iPhone avec tes propres alertes, si son app Libre partage avec ton compte LibreLinkUp ou s'il t'invite depuis Dulce.",
          "link": "child-glucose"
        },
        {
          "q": "Un enfant peut-il utiliser Dulce ?",
          "a": "Dulce est utilisée par l'adulte. Avant 14 ans, un parent ou tuteur suit la glycémie de l'enfant sous sa responsabilité."
        },
        {
          "q": "L'enseignant doit-il installer quelque chose ?",
          "a": "Non. Le plan de l'école et une page sur quoi faire suffisent. On n'attend pas de lui qu'il suive les données sur son téléphone, sauf si le plan le prévoit."
        }
      ],
      "it": [
        {
          "q": "Mio figlio può tenere il telefono a scuola per il diabete?",
          "a": "Chiedilo per iscritto. Il telefono che legge il sensore deve restare vicino a lui e connesso, quindi conviene scriverlo nel piano come necessità medica."
        },
        {
          "q": "Posso vedere la sua glicemia dal lavoro?",
          "a": "Sì. Con Dulce la vedi sul tuo iPhone con i tuoi avvisi, se la sua app Libre condivide con il tuo account LibreLinkUp o se ti invita da Dulce.",
          "link": "child-glucose"
        },
        {
          "q": "Un bambino può usare Dulce?",
          "a": "Dulce la usa l'adulto. Sotto i 14 anni un genitore o tutore segue la glicemia del bambino sotto la propria responsabilità."
        },
        {
          "q": "L'insegnante deve installare qualcosa?",
          "a": "No. Bastano il piano della scuola e una pagina su cosa fare. Nessuno si aspetta che segua i dati sul proprio telefono, salvo che il piano lo preveda."
        }
      ]
    }
  },
  {
    "id": "type-2-cgm",
    "category": "health",
    "author": "giorgi",
    "datePublished": "2026-11-05",
    "dateModified": "2026-11-05",
    "slug": {
      "es": "sensor-glucosa-diabetes-tipo-2",
      "en": "cgm-for-type-2-diabetes",
      "de": "sensor-diabetes-typ-2",
      "fr": "capteur-glycemie-diabete-type-2",
      "it": "sensore-glicemia-diabete-tipo-2"
    },
    "title": {
      "es": "Sensor de glucosa en diabetes tipo 2: con insulina o sin ella",
      "en": "CGM for type 2 diabetes: with or without insulin",
      "de": "Sensor bei Diabetes Typ 2: mit oder ohne Insulin",
      "fr": "Capteur de glycémie et diabète de type 2 : avec ou sans insuline",
      "it": "Sensore glicemia e diabete di tipo 2: con o senza insulina"
    },
    "description": {
      "es": "Qué muestra un sensor de glucosa en la diabetes tipo 2, con insulina o sin ella, qué no hace, la financiación y cómo ver los números sin abrir una app.",
      "en": "What a CGM shows in type 2 diabetes, on insulin or not, what it doesn't do, how coverage varies, and how to see the numbers without opening an app.",
      "de": "Was ein Sensor bei Diabetes Typ 2 mit oder ohne Insulin zeigt, was er nicht leistet, was die Krankenkasse zahlt und wie du die Werte ohne App-Öffnen siehst.",
      "fr": "Ce que montre un capteur dans le diabète de type 2, avec ou sans insuline, ce qu'il ne fait pas, le remboursement et comment voir les chiffres.",
      "it": "Cosa mostra un sensore nel diabete di tipo 2, con o senza insulina, cosa non fa, la rimborsabilità e come vedere i numeri senza aprire un'app."
    },
    "summary": {
      "es": "Un sensor de glucosa también sirve en la diabetes tipo 2: enseña cómo responden tus comidas, qué hace un paseo y si tienes bajadas, y la Asociación Americana de Diabetes lo contempla con insulina y con otros tratamientos. La financiación cambia según el país. Si usas un sensor compatible, Dulce muestra tus lecturas gratis en widgets, con avisos, Diario y Tendencias.",
      "en": "A glucose sensor is useful in type 2 too: it shows how meals affect you, what a walk does and whether you have lows, and the American Diabetes Association includes it for people on insulin and on other treatments. Coverage varies by country. With a supported sensor, Dulce shows your readings for free in widgets, with alerts, a Logbook and Trends.",
      "de": "Ein Glukosesensor nützt auch bei Typ 2: Er zeigt, wie Mahlzeiten wirken, was ein Spaziergang bewirkt und ob Unterzuckerungen auftreten, und die American Diabetes Association sieht ihn bei Insulin und anderen Therapien vor. Die Kostenübernahme ist je nach Land und Kasse verschieden. Mit einem unterstützten Sensor zeigt Dulce deine Werte kostenlos in Widgets, mit Warnungen, Logbuch und Trends.",
      "fr": "Un capteur de glucose est utile aussi dans le type 2 : il montre l'effet des repas, d'une marche et d'éventuelles hypos, et l'American Diabetes Association le prévoit sous insuline et avec d'autres traitements. Le remboursement varie selon les pays. Avec un capteur pris en charge, Dulce affiche tes mesures gratuitement en widget, avec alertes, Journal et Tendances.",
      "it": "Un sensore del glucosio è utile anche nel tipo 2: mostra l'effetto dei pasti, di una passeggiata e di eventuali ipo, e l'American Diabetes Association lo contempla con l'insulina e con altre terapie. La rimborsabilità varia secondo il paese. Con un sensore supportato, Dulce mostra le letture gratis nei widget, con avvisi, Diario e Andamento."
    },
    "keywords": {
      "es": [
        "sensor glucosa diabetes tipo 2",
        "diabetes tipo 2 sensor glucosa",
        "app diabetes tipo 2",
        "sensor glucosa sin insulina",
        "tabla glucosa diabetes tipo 2"
      ],
      "en": [
        "cgm for type 2 diabetes",
        "cgm for type 2 diabetes no insulin",
        "cgm for type 2 diabetes on insulin",
        "type 2 diabetes app iphone",
        "best free type 2 diabetes app for iphone"
      ],
      "de": [
        "sensor typ 2 diabetes",
        "diabetes typ 2 sensor krankenkasse",
        "cgm bei diabetes typ 2",
        "blutzucker sensor diabetes typ 2",
        "diabetes typ 2 app"
      ],
      "fr": [
        "capteur glycémie diabète type 2",
        "application diabète type 2",
        "capteur glycémie diabète type 2 prix",
        "mesure glycémie diabète type 2",
        "application diabète type 2 gratuit"
      ],
      "it": [
        "sensore glicemia diabete tipo 2",
        "app diabete tipo 2",
        "sensore diabete tipo 2",
        "app per diabete tipo 2",
        "sensore glicemia senza insulina"
      ]
    },
    "image": "/guides/logbook.jpg",
    "imageAlt": {
      "es": "Diario de Dulce con registros de insulina e hidratos y el panel para añadir 5,5 u",
      "en": "Dulce Logbook with insulin and carb entries and the add-entry sheet at 5.5 u",
      "de": "Dulce-Tagebuch mit Insulin- und Kohlenhydrat-Einträgen und dem Eingabefeld mit 5,5 IE",
      "fr": "Journal de Dulce avec des entrées d'insuline et de glucides et la fiche d'ajout à 5,5 U",
      "it": "Diario di Dulce con voci di insulina e carboidrati e la scheda di inserimento a 5,5 U"
    },
    "related": [
      "lada-diabetes",
      "logbook",
      "time-in-range"
    ],
    "faq": {
      "es": [
        {
          "q": "¿Puedo usar un sensor de glucosa con diabetes tipo 2 sin insulina?",
          "a": "Sí, y mucha gente lo hace durante un tiempo para aprender cómo responde a las comidas. La financiación depende del país, así que pregunta a tu equipo médico."
        },
        {
          "q": "¿Dulce sirve para la diabetes tipo 2?",
          "a": "Sí. Muestra lo que mide cualquier sensor compatible, y los widgets, avisos, Diario y Tendencias son gratis."
        },
        {
          "q": "¿Dulce me dice qué comer?",
          "a": "No. Dulce muestra datos y los guarda en tu Diario. No da consejos de dieta ni de medicación.",
          "link": "logbook"
        }
      ],
      "en": [
        {
          "q": "Can I use a CGM with type 2 diabetes without insulin?",
          "a": "Yes, and many people do for a while to learn how they respond to meals. Coverage depends on your country, so ask your care team."
        },
        {
          "q": "Does Dulce work for type 2 diabetes?",
          "a": "Yes. It shows what any supported sensor measures, and widgets, alerts, the Logbook and Trends are free."
        },
        {
          "q": "Does Dulce tell me what to eat?",
          "a": "No. Dulce shows your data and keeps it in your Logbook. It doesn't give diet or medication advice.",
          "link": "logbook"
        }
      ],
      "de": [
        {
          "q": "Kann ich bei Typ 2 ohne Insulin einen Sensor nutzen?",
          "a": "Ja, viele tun das eine Zeit lang, um zu lernen, wie sie auf Mahlzeiten reagieren. Ob die Kasse zahlt, hängt von Land und Therapie ab, frag dein Behandlungsteam."
        },
        {
          "q": "Funktioniert Dulce bei Typ-2-Diabetes?",
          "a": "Ja. Es zeigt, was jeder unterstützte Sensor misst, und Widgets, Warnungen, Logbuch und Trends sind kostenlos."
        },
        {
          "q": "Sagt mir Dulce, was ich essen soll?",
          "a": "Nein. Dulce zeigt deine Daten und speichert sie im Logbuch. Es gibt keine Ernährungs- oder Medikamentenratschläge.",
          "link": "logbook"
        }
      ],
      "fr": [
        {
          "q": "Puis-je utiliser un capteur avec un type 2 sans insuline ?",
          "a": "Oui, et beaucoup de personnes le font un temps pour apprendre comment elles réagissent aux repas. Le remboursement dépend du pays, demande à ton équipe soignante."
        },
        {
          "q": "Dulce convient-elle au diabète de type 2 ?",
          "a": "Oui. Elle affiche ce que mesure tout capteur pris en charge, et les widgets, les alertes, le Journal et les Tendances sont gratuits."
        },
        {
          "q": "Dulce me dit-elle quoi manger ?",
          "a": "Non. Dulce affiche tes données et les garde dans ton Journal. Elle ne donne aucun conseil de régime ni de traitement.",
          "link": "logbook"
        }
      ],
      "it": [
        {
          "q": "Posso usare un sensore con il tipo 2 senza insulina?",
          "a": "Sì, e molti lo fanno per un periodo per capire come reagiscono ai pasti. La rimborsabilità dipende dal paese, quindi chiedi al tuo team."
        },
        {
          "q": "Dulce va bene per il diabete di tipo 2?",
          "a": "Sì. Mostra ciò che misura qualsiasi sensore supportato, e widget, avvisi, Diario e Andamento sono gratis."
        },
        {
          "q": "Dulce mi dice cosa mangiare?",
          "a": "No. Dulce mostra i tuoi dati e li conserva nel Diario. Non dà consigli su dieta o farmaci.",
          "link": "logbook"
        }
      ]
    }
  },
  {
    "id": "pet-glucose",
    "category": "guide",
    "author": "giorgi",
    "datePublished": "2026-11-06",
    "dateModified": "2026-11-06",
    "slug": {
      "es": "sensor-glucosa-perros-gatos",
      "en": "cgm-for-dogs-and-cats",
      "de": "glukosesensor-hund-katze",
      "fr": "capteur-glycemie-chien-chat",
      "it": "sensore-glicemia-cane-gatto"
    },
    "title": {
      "es": "Sensor de glucosa en perros y gatos: verla en tu iPhone",
      "en": "CGM for dogs and cats: see your pet's glucose on your iPhone",
      "de": "Glukosesensor bei Hund und Katze: Werte auf dem iPhone",
      "fr": "Capteur de glycémie chien et chat : la voir sur iPhone",
      "it": "Sensore glicemia per cane e gatto: vederla sull'iPhone"
    },
    "description": {
      "es": "Qué saber antes de poner un FreeStyle Libre a tu perro o gato, por qué las bajadas se leen altas y cómo ver su glucosa con el modo mascota de Dulce.",
      "en": "What to know before your dog or cat gets a FreeStyle Libre, why lows read too high, and how to see their glucose with Dulce's pet mode and your vet's ranges.",
      "de": "Was du vor dem FreeStyle Libre für Hund oder Katze wissen solltest, warum tiefe Werte zu hoch erscheinen und wie du sie mit dem Haustiermodus von Dulce siehst.",
      "fr": "Ce qu'il faut savoir avant un FreeStyle Libre pour ton chien ou ton chat, pourquoi les hypos s'affichent trop haut et le mode animal de Dulce.",
      "it": "Cosa sapere prima di mettere un FreeStyle Libre al cane o al gatto, perché le ipo sembrano più alte e come vedere la glicemia con la modalità animale di Dulce."
    },
    "summary": {
      "es": "Sí, muchos veterinarios usan un FreeStyle Libre en perros y gatos, aunque es un uso fuera de indicación: es útil en general, pero en bajadas marcadas (por debajo de unos 55-60 mg/dL) marca de más, así que una lectura baja se comprueba con glucómetro. Con el modo mascota de Dulce pones el rango, los colores y el nivel crítico de tu veterinario y ves la glucosa en la pantalla de bloqueo, y pueden seguirla todas las personas que quieras.",
      "en": "Yes, many vets use a FreeStyle Libre on dogs and cats, although it is off-label: it is clinically useful, but in marked lows (below about 55-60 mg/dL) it reads too high, so check a low reading with a meter. With Dulce's pet mode you set your vet's range, line colours and critical level, see the glucose on your Lock Screen, and as many people as you like can follow.",
      "de": "Ja, viele Tierarztpraxen nutzen einen FreeStyle Libre bei Hund und Katze, auch wenn das Off-Label ist: Er ist klinisch brauchbar, zeigt aber bei deutlicher Unterzuckerung (unter etwa 55-60 mg/dL) zu hoch an, also prüfe tiefe Werte mit einem Messgerät. Im Haustiermodus von Dulce stellst du Zielbereich, Linienfarben und kritische Grenze deiner Praxis ein, siehst den Wert auf dem Sperrbildschirm, und beliebig viele Personen folgen.",
      "fr": "Oui, beaucoup de vétérinaires posent un FreeStyle Libre aux chiens et aux chats, même si c'est hors indication : il est utile, mais en hypo marquée (sous 55-60 mg/dL environ) il affiche trop haut, donc vérifie une valeur basse au lecteur. Avec le mode animal de Dulce, tu règles la plage, les couleurs et le seuil critique de ton vétérinaire, tu vois la glycémie sur l'écran verrouillé et autant de personnes que tu veux suivent.",
      "it": "Sì, molti veterinari usano un FreeStyle Libre su cani e gatti, anche se è off-label: è utile, ma in ipoglicemia marcata (sotto circa 55-60 mg/dL) segna troppo alto, quindi una lettura bassa va controllata con il glucometro. Con la modalità animale di Dulce imposti intervallo, colori e soglia critica del veterinario, vedi la glicemia sulla schermata di blocco e possono seguirla tutte le persone che vuoi."
    },
    "keywords": {
      "es": [
        "sensor glucosa perro",
        "sensor de glucosa para perros",
        "freestyle libre perro",
        "freestyle libre gato",
        "perro diabetico sensor"
      ],
      "en": [
        "cgm for dogs",
        "libre sensor dog",
        "freestyle libre cat",
        "dog glucose monitor",
        "cgm for dogs and cats"
      ],
      "de": [
        "libre sensor hund",
        "freestyle libre sensor hund",
        "glukosesensor hund",
        "libre sensor katze",
        "diabetes hund sensor"
      ],
      "fr": [
        "capteur glycémie chien",
        "freestyle libre chien",
        "freestyle libre chat",
        "chien diabétique capteur",
        "chat diabétique capteur"
      ],
      "it": [
        "sensore glicemia cane",
        "freestyle libre cane",
        "freestyle libre gatto",
        "cane diabetico sensore",
        "gatto diabetico sensore"
      ]
    },
    "image": "/guides/covers/pet-glucose.webp",
    "imageAlt": {
      "es": "Ajuste de Dulce “¿Para quién es Dulce?” con la opción de mascota elegida",
      "en": "Dulce's “Who is Dulce for?” setting with “A pet” selected",
      "de": "Dulce-Einstellung „Für wen ist Dulce?“ mit ausgewähltem Haustier",
      "fr": "Réglage Dulce « Pour qui est Dulce ? » avec l'option animal choisie",
      "it": "Impostazione di Dulce “Per chi è Dulce?” con l'opzione animale scelta"
    },
    "related": [
      "family-sharing",
      "alerts",
      "librelinkup-not-working"
    ],
    "faq": {
      "es": [
        {
          "q": "¿Se puede usar un FreeStyle Libre en un perro o un gato?",
          "a": "Sí, muchos veterinarios lo hacen, pero es un uso fuera de indicación porque el sensor está aprobado para personas. Lo coloca y lo interpreta tu veterinario."
        },
        {
          "q": "¿Es fiable el sensor cuando mi mascota está baja?",
          "a": "Menos que en valores normales. En gatos marcó más alto que la sangre por debajo de unos 55-60 mg/dL, así que comprueba siempre una lectura baja con un glucómetro."
        },
        {
          "q": "¿Dulce tiene un modo para mascotas?",
          "a": "Sí, desde la versión 1.0.7. En Ajustes, Objetivos y unidades, ¿Para quién es Dulce?, eliges Mascota y pones el rango, los colores y el nivel crítico de tu veterinario."
        },
        {
          "q": "¿Puede seguirlo también quien cuida a mi mascota?",
          "a": "Sí. Con Dulce Pro invitas a todas las personas que quieras, que ven la glucosa en su iPhone con sus propias alertas sin pagar nada.",
          "link": "family-sharing"
        }
      ],
      "en": [
        {
          "q": "Can a FreeStyle Libre be used on a dog or cat?",
          "a": "Yes, many vets do it, but it is off-label because the sensor is approved for people. Your vet places it and interprets it."
        },
        {
          "q": "Is the sensor reliable when my pet is low?",
          "a": "Less than in the normal range. In cats it read higher than blood below about 55-60 mg/dL, so always check a low reading with a meter."
        },
        {
          "q": "Does Dulce have a pet mode?",
          "a": "Yes, from version 1.0.7. In Settings, Targets & units, Who is Dulce for?, choose A pet and enter your vet's range, line colours and critical level."
        },
        {
          "q": "Can my pet sitter follow too?",
          "a": "Yes. With Dulce Pro you invite as many people as you like, who see the glucose on their own iPhone with their own alerts and pay nothing.",
          "link": "family-sharing"
        }
      ],
      "de": [
        {
          "q": "Kann man einen FreeStyle Libre bei Hund oder Katze verwenden?",
          "a": "Ja, viele Tierarztpraxen tun das, aber es ist Off-Label, weil der Sensor für Menschen zugelassen ist. Setzen und auswerten sollte ihn deine Praxis."
        },
        {
          "q": "Ist der Sensor zuverlässig, wenn mein Tier tief ist?",
          "a": "Weniger als im Normalbereich. Bei Katzen zeigte er unter etwa 55-60 mg/dL höher an als das Blut, also prüfe tiefe Werte immer mit einem Messgerät."
        },
        {
          "q": "Hat Dulce einen Haustiermodus?",
          "a": "Ja, ab Version 1.0.7. Unter Einstellungen, Zielwerte & Einheiten, Für wen ist Dulce? wählst du Ein Haustier und trägst Zielbereich, Linienfarben und kritische Grenze deiner Praxis ein."
        },
        {
          "q": "Kann auch der Tiersitter mitverfolgen?",
          "a": "Ja. Mit Dulce Pro lädst du so viele Personen ein, wie du willst, die den Wert auf dem eigenen iPhone mit eigenen Alarmen sehen und nichts zahlen.",
          "link": "family-sharing"
        }
      ],
      "fr": [
        {
          "q": "Peut-on utiliser un FreeStyle Libre sur un chien ou un chat ?",
          "a": "Oui, beaucoup de vétérinaires le font, mais c'est hors indication car le capteur est autorisé pour les personnes. C'est ton vétérinaire qui le pose et interprète les valeurs."
        },
        {
          "q": "Le capteur est-il fiable quand mon animal est bas ?",
          "a": "Moins que dans les valeurs normales. Chez le chat, il a affiché plus haut que le sang sous 55-60 mg/dL environ, donc vérifie toujours une valeur basse au lecteur."
        },
        {
          "q": "Dulce a-t-il un mode animal ?",
          "a": "Oui, depuis la version 1.0.7. Dans Réglages, Cibles et unités, Pour qui est Dulce ?, choisis Un animal et saisis la plage, les couleurs et le seuil critique de ton vétérinaire."
        },
        {
          "q": "Mon pet-sitter peut-il suivre aussi ?",
          "a": "Oui. Avec Dulce Pro, tu invites autant de personnes que tu veux, qui voient la glycémie sur leur iPhone avec leurs propres alertes et ne paient rien.",
          "link": "family-sharing"
        }
      ],
      "it": [
        {
          "q": "Si può usare un FreeStyle Libre su un cane o un gatto?",
          "a": "Sì, molti veterinari lo fanno, ma è off-label perché il sensore è approvato per le persone. Lo applica e lo interpreta il tuo veterinario."
        },
        {
          "q": "Il sensore è affidabile quando il mio animale è basso?",
          "a": "Meno che nei valori normali. Nei gatti ha segnato più alto del sangue sotto circa 55-60 mg/dL, quindi controlla sempre una lettura bassa con un glucometro."
        },
        {
          "q": "Dulce ha una modalità per animali?",
          "a": "Sì, dalla versione 1.0.7. In Impostazioni, Obiettivi e unità, Per chi è Dulce?, scegli Un animale e inserisci intervallo, colori e soglia critica del veterinario."
        },
        {
          "q": "Anche il pet sitter può seguirlo?",
          "a": "Sì. Con Dulce Pro inviti tutte le persone che vuoi, che vedono la glicemia sul proprio iPhone con i propri avvisi senza pagare nulla.",
          "link": "family-sharing"
        }
      ]
    }
  },
  {
    id: "carplay",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-10",
    dateModified: "2026-12-23",
    slug: {
      es: "glucosa-en-carplay-iphone",
      en: "glucose-on-carplay-iphone",
      de: "glukose-in-carplay-iphone",
      fr: "glycemie-sur-carplay-iphone",
      it: "glicemia-su-carplay-iphone",
    },
    title: {
      es: "Glucosa en CarPlay: tu Libre o Dexcom en la pantalla del coche",
      en: "Glucose on CarPlay: your Libre or Dexcom on the car screen",
      de: "Glukose in CarPlay: dein Libre oder Dexcom auf dem Autodisplay",
      fr: "Glycémie sur CarPlay : Libre ou Dexcom dans la voiture",
      it: "Glicemia su CarPlay: Libre o Dexcom sullo schermo dell'auto",
    },
    description: {
      es: "Con iOS 26, la Live Activity de Dulce aparece en el panel de CarPlay: glucosa, flecha y hora de la lectura. Qué necesitas, cómo activarla y qué tarjeta elegir.",
      en: "With iOS 26, Dulce's Live Activity shows on the CarPlay Dashboard: glucose, trend arrow and reading time. What you need, how to turn it on, which card to pick.",
      de: "Mit iOS 26 erscheint Dulces Live-Aktivität im CarPlay-Dashboard: Glukosewert, Trendpfeil und Zeit. Was du brauchst, wie du sie aktivierst, welche Karte passt.",
      fr: "Avec iOS 26, l'Activité en direct de Dulce s'affiche sur le Dashboard CarPlay : ta glycémie, la flèche et l'heure. Ce qu'il faut et quelle carte choisir.",
      it: "Con iOS 26 l'Attività in tempo reale di Dulce compare nella Dashboard di CarPlay: glicemia, freccia e ora. Cosa serve e quale scheda scegliere.",
    },
    summary: {
      es: "Dulce no tiene app de CarPlay, pero con iOS 26 su Live Activity aparece en el panel de CarPlay: tu glucosa, la flecha de tendencia y la hora de la lectura en una tarjeta pensada para verse de un vistazo. Solo se ve mientras la Live Activity está activa, que es una función de Dulce Pro (14 días de prueba gratis), y la misma tarjeta sale en la pila inteligente del Apple Watch. En Ajustes, Pantalla de bloqueo y reloj, pestaña Reloj y CarPlay, eliges entre número grande, número y gráfica, número y tiempo en rango o noche.",
      en: "Dulce has no CarPlay app, but with iOS 26 its Live Activity shows on the CarPlay Dashboard: your glucose, trend arrow and the time of the reading on a card made to be read at a glance. It only shows while the Live Activity runs, which is a Dulce Pro feature (14-day free trial), and the same card appears in the Apple Watch Smart Stack. In Settings, Lock Screen and watch, on the Watch & CarPlay tab, you pick big number, number and chart, number and time in range, or night.",
      de: "Dulce hat keine CarPlay-App, aber mit iOS 26 erscheint seine Live-Aktivität im CarPlay-Dashboard: dein Glukosewert, der Trendpfeil und die Uhrzeit des Werts auf einer Karte, die man mit einem Blick liest. Sie ist nur sichtbar, solange die Live-Aktivität läuft, eine Funktion von Dulce Pro (14 Tage kostenlos testen), und dieselbe Karte zeigt der Smart Stack der Apple Watch. Unter Einstellungen, Sperrbildschirm und Watch, Tab Watch & CarPlay wählst du große Zahl, Zahl und Verlauf, Zahl und Zeit im Zielbereich oder Nacht.",
      fr: "Dulce n'a pas d'app CarPlay, mais avec iOS 26 son Activité en direct s'affiche sur le Dashboard CarPlay : ta glycémie, la flèche de tendance et l'heure de la mesure sur une carte faite pour être lue d'un coup d'œil. Elle n'apparaît que pendant que l'Activité en direct tourne, une fonction de Dulce Pro (14 jours d'essai gratuit), et la même carte s'affiche dans la Pile intelligente de l'Apple Watch. Dans Réglages, Écran verrouillé et montre, onglet Montre et CarPlay, tu choisis grand chiffre, chiffre et courbe, chiffre et temps dans la cible, ou nuit.",
      it: "Dulce non ha un'app per CarPlay, ma con iOS 26 la sua Attività in tempo reale compare nella Dashboard di CarPlay: glicemia, freccia di tendenza e ora della lettura in una scheda pensata per un'occhiata. Si vede solo mentre l'Attività in tempo reale è attiva, una funzione di Dulce Pro (14 giorni di prova gratuita), e la stessa scheda appare nella Pila smart di Apple Watch. In Impostazioni, Schermata di blocco e orologio, scheda Orologio e CarPlay, scegli numero grande, numero e grafico, numero e tempo nel range oppure notte.",
    },
    keywords: {
      es: ["glucosa en carplay", "libre carplay", "dexcom carplay", "freestyle libre carplay", "carplay live activity glucosa", "carplay ios 26 glucosa"],
      en: ["glucose carplay", "libre carplay", "dexcom carplay", "freestyle libre carplay", "carplay live activities glucose", "blood sugar carplay", "carplay ios 26 glucose"],
      de: ["glukose carplay", "libre carplay", "dexcom carplay", "freestyle libre carplay", "blutzucker carplay", "carplay live aktivität glukose"],
      fr: ["glycémie carplay", "libre carplay", "dexcom carplay", "freestyle libre carplay", "carplay activité en direct glycémie"],
      it: ["glicemia carplay", "libre carplay", "dexcom carplay", "freestyle libre carplay", "carplay attività in tempo reale glicemia"],
    },
    image: "/guides/live-activity-styles.jpg",
    imageAlt: {
      es: "Pantalla de estilo de Live Activity de Dulce y la tarjeta pequeña de glucosa en un Apple Watch",
      en: "Dulce's Live Activity style screen and the small glucose card on an Apple Watch",
      de: "Dulces Bildschirm für den Stil der Live-Aktivität und die kleine Glukosekarte auf einer Apple Watch",
      fr: "L'écran Style de l'Activité en direct de Dulce et la petite carte de glycémie sur une Apple Watch",
      it: "La schermata Stile dell'Attività in tempo reale di Dulce e la piccola scheda della glicemia su un Apple Watch",
    },
    related: ["lock-screen", "apple-watch", "widgets"],
    faq: {
      es: [
        { q: "¿Hay una app de Dulce para CarPlay?", a: "No. Con iOS 26, CarPlay muestra la Live Activity de Dulce en el panel sin necesidad de una app de CarPlay." },
        { q: "¿Qué necesito para ver mi glucosa en CarPlay?", a: "Un iPhone con iOS 26 conectado a un coche con CarPlay, Dulce conectado a tu sensor y la Live Activity activada, que es de Dulce Pro con 14 días de prueba gratis.", link: "lock-screen" },
        { q: "¿Funciona con Dexcom?", a: "Sí. La tarjeta de CarPlay muestra la lectura que llega a Dulce, sea de un FreeStyle Libre por LibreLinkUp, de un Dexcom por Dexcom Share, de Medtronic CareLink o de Nightscout.", link: "dexcom" },
        { q: "¿Por qué la tarjeta de CarPlay es igual a la del Apple Watch?", a: "Porque iOS usa una sola tarjeta pequeña para el panel de CarPlay y la pila inteligente del Apple Watch, así que el estilo que eliges vale para los dos.", link: "apple-watch" },
      ],
      en: [
        { q: "Is there a Dulce app for CarPlay?", a: "No. With iOS 26, CarPlay shows Dulce's Live Activity on the Dashboard without a CarPlay app." },
        { q: "What do I need to see my glucose on CarPlay?", a: "An iPhone on iOS 26 connected to a car with CarPlay, Dulce connected to your sensor, and the Live Activity turned on, which is part of Dulce Pro with a 14-day free trial.", link: "lock-screen" },
        { q: "Does it work with Dexcom?", a: "Yes. The CarPlay card shows whatever reading reaches Dulce, whether from a FreeStyle Libre via LibreLinkUp, a Dexcom via Dexcom Share, Medtronic CareLink or Nightscout.", link: "dexcom" },
        { q: "Why does the CarPlay card look like the Apple Watch one?", a: "Because iOS uses one small card for both the CarPlay Dashboard and the Apple Watch Smart Stack, so the style you choose applies to both.", link: "apple-watch" },
      ],
      de: [
        { q: "Gibt es eine Dulce-App für CarPlay?", a: "Nein. Mit iOS 26 zeigt CarPlay Dulces Live-Aktivität im Dashboard, ganz ohne CarPlay-App." },
        { q: "Was brauche ich, um meine Glukose in CarPlay zu sehen?", a: "Ein iPhone mit iOS 26, verbunden mit einem Auto mit CarPlay, Dulce mit deinem Sensor verbunden und die Live-Aktivität eingeschaltet. Sie gehört zu Dulce Pro, mit 14 Tagen kostenlosem Test.", link: "lock-screen" },
        { q: "Funktioniert das mit Dexcom?", a: "Ja. Die CarPlay-Karte zeigt den Wert, der bei Dulce ankommt, ob von einem FreeStyle Libre über LibreLinkUp, einem Dexcom über Dexcom Share, Medtronic CareLink oder Nightscout.", link: "dexcom" },
        { q: "Warum sieht die CarPlay-Karte aus wie die auf der Apple Watch?", a: "Weil iOS eine einzige kleine Karte für das CarPlay-Dashboard und den Smart Stack der Apple Watch nutzt. Der Stil, den du wählst, gilt also für beide.", link: "apple-watch" },
      ],
      fr: [
        { q: "Existe-t-il une app Dulce pour CarPlay ?", a: "Non. Avec iOS 26, CarPlay affiche l'Activité en direct de Dulce sur le Dashboard, sans app CarPlay." },
        { q: "Que faut-il pour voir ma glycémie sur CarPlay ?", a: "Un iPhone sous iOS 26 connecté à une voiture compatible CarPlay, Dulce connecté à ton capteur et l'Activité en direct activée, qui fait partie de Dulce Pro avec 14 jours d'essai gratuit.", link: "lock-screen" },
        { q: "Est-ce que ça marche avec Dexcom ?", a: "Oui. La carte CarPlay affiche la mesure qui arrive dans Dulce, qu'elle vienne d'un FreeStyle Libre via LibreLinkUp, d'un Dexcom via Dexcom Share, de Medtronic CareLink ou de Nightscout.", link: "dexcom" },
        { q: "Pourquoi la carte CarPlay ressemble à celle de l'Apple Watch ?", a: "Parce qu'iOS utilise une seule petite carte pour le Dashboard CarPlay et la Pile intelligente de l'Apple Watch : le style que tu choisis vaut pour les deux.", link: "apple-watch" },
      ],
      it: [
        { q: "Esiste un'app Dulce per CarPlay?", a: "No. Con iOS 26 CarPlay mostra l'Attività in tempo reale di Dulce nella Dashboard, senza bisogno di un'app per CarPlay." },
        { q: "Cosa serve per vedere la glicemia su CarPlay?", a: "Un iPhone con iOS 26 collegato a un'auto con CarPlay, Dulce collegato al tuo sensore e l'Attività in tempo reale attiva, che fa parte di Dulce Pro con 14 giorni di prova gratuita.", link: "lock-screen" },
        { q: "Funziona con Dexcom?", a: "Sì. La scheda di CarPlay mostra la lettura che arriva a Dulce, che venga da un FreeStyle Libre tramite LibreLinkUp, da un Dexcom tramite Dexcom Share, da Medtronic CareLink o da Nightscout.", link: "dexcom" },
        { q: "Perché la scheda di CarPlay è uguale a quella di Apple Watch?", a: "Perché iOS usa una sola scheda piccola per la Dashboard di CarPlay e la Pila smart di Apple Watch, quindi lo stile che scegli vale per entrambe.", link: "apple-watch" },
      ],
    },
  },
  {
    id: "medtronic-carelink",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-24",
    dateModified: "2026-12-23",
    slug: {
      es: "glucosa-medtronic-carelink-iphone-apple-watch",
      en: "medtronic-carelink-glucose-on-iphone-and-apple-watch",
      de: "medtronic-carelink-blutzucker-iphone-apple-watch",
      fr: "medtronic-carelink-glycemie-iphone-apple-watch",
      it: "medtronic-carelink-glicemia-iphone-apple-watch",
    },
    title: {
      es: "Glucosa de Medtronic CareLink en iPhone, widgets y Apple Watch",
      en: "Medtronic CareLink glucose on iPhone, widgets and Apple Watch",
      de: "Medtronic CareLink: Blutzucker auf iPhone, Widgets, Apple Watch",
      fr: "Glycémie Medtronic CareLink sur iPhone, widgets et Apple Watch",
      it: "Glicemia Medtronic CareLink su iPhone, widget e Apple Watch",
    },
    description: {
      es: "Cómo ver la glucosa de tu Simplera, Guardian o MiniMed 780G en la pantalla de bloqueo, en widgets y en el Apple Watch con Dulce, y qué límites tiene.",
      en: "How to see your Simplera, Guardian or MiniMed 780G glucose on the iPhone Lock Screen, in widgets and on Apple Watch with Dulce, and what the limits are.",
      de: "So siehst du den Wert deines Simplera, Guardian oder MiniMed 780G auf Sperrbildschirm, in Widgets und auf der Apple Watch mit Dulce, samt Grenzen.",
      fr: "Comment voir la glycémie de ton Simplera, Guardian ou MiniMed 780G sur l'écran verrouillé, en widgets et sur l'Apple Watch avec Dulce, et ses limites.",
      it: "Come vedere la glicemia di Simplera, Guardian o MiniMed 780G su schermata di blocco, widget e Apple Watch con Dulce, e quali sono i limiti.",
    },
    summary: {
      es: "Sí, con Dulce puedes ver la glucosa de tu Medtronic (Simplera, Guardian, Instinct o MiniMed 780G) en la pantalla de bloqueo, en widgets y en el Apple Watch. Dulce lee tu glucosa desde CareLink: inicias sesión en la página de Medtronic con tu cuenta o con una de cuidador y Dulce nunca ve tu contraseña. La conexión no es oficial y Medtronic puede cambiarla, tu app de Medtronic tiene que subir los datos y los widgets todavía no piden lecturas por su cuenta.",
      en: "Yes, with Dulce you can see your Medtronic glucose (Simplera, Guardian, Instinct or MiniMed 780G) on the iPhone Lock Screen, in widgets and on your Apple Watch. Dulce reads your glucose from CareLink: you sign in on Medtronic's own page with your account or a care partner account, and Dulce never sees your password. The connection is unofficial and Medtronic can change it, your Medtronic app has to upload the data, and the widgets cannot fetch readings on their own yet.",
      de: "Ja, mit Dulce siehst du deinen Medtronic-Wert (Simplera, Guardian, Instinct oder MiniMed 780G) auf dem Sperrbildschirm, in Widgets und auf der Apple Watch. Dulce liest den Wert aus CareLink: Du meldest dich auf der Medtronic-Seite mit deinem Konto oder einem Betreuerkonto an, und Dulce sieht dein Passwort nie. Die Verbindung ist inoffiziell und Medtronic kann sie ändern, deine Medtronic-App muss die Daten hochladen, und die Widgets rufen Werte noch nicht selbst ab.",
      fr: "Oui, avec Dulce tu peux voir ta glycémie Medtronic (Simplera, Guardian, Instinct ou MiniMed 780G) sur l'écran verrouillé, en widgets et sur l'Apple Watch. Dulce la lit dans CareLink : tu te connectes sur la page de Medtronic avec ton compte ou un compte d'aidant, et Dulce ne voit jamais ton mot de passe. La connexion n'est pas officielle et Medtronic peut la changer, ton app Medtronic doit envoyer les données, et les widgets ne vont pas encore chercher les mesures seuls.",
      it: "Sì, con Dulce puoi vedere la glicemia del tuo Medtronic (Simplera, Guardian, Instinct o MiniMed 780G) su schermata di blocco, widget e Apple Watch. Dulce la legge da CareLink: accedi sulla pagina di Medtronic con il tuo account o con uno di assistente e Dulce non vede mai la tua password. La connessione non è ufficiale e Medtronic può cambiarla, la tua app Medtronic deve caricare i dati e i widget non recuperano ancora le letture da soli.",
    },
    keywords: {
      es: ["glucosa medtronic iphone","carelink iphone","medtronic 780g apple watch","simplera iphone widget","medtronic pantalla de bloqueo"],
      en: ["medtronic glucose iphone","carelink iphone app","medtronic 780g apple watch","simplera iphone widget","medtronic lock screen glucose"],
      de: ["medtronic blutzucker iphone","carelink iphone app","medtronic 780g apple watch","simplera iphone widget","medtronic sperrbildschirm"],
      fr: ["glycémie medtronic iphone","carelink iphone","medtronic 780g apple watch","simplera iphone widget","medtronic écran verrouillé"],
      it: ["glicemia medtronic iphone","carelink iphone","medtronic 780g apple watch","simplera iphone widget","medtronic schermata di blocco"],
    },
    image: "/guides/widgets-everywhere.jpg",
    imageAlt: {
      es: "La glucosa en la pantalla de bloqueo, los widgets y el Apple Watch con Dulce",
      en: "Glucose on the Lock Screen, widgets and Apple Watch with Dulce",
      de: "Blutzucker auf Sperrbildschirm, Widgets und Apple Watch mit Dulce",
      fr: "La glycémie sur l'écran verrouillé, les widgets et l'Apple Watch avec Dulce",
      it: "La glicemia su schermata di blocco, widget e Apple Watch con Dulce",
    },
    related: ["lock-screen","apple-watch","widgets","dexcom"],
    faq: {
      es: [
        { q: "¿Puedo ver la glucosa de mi Medtronic en el iPhone con Dulce?", a: "Sí. Dulce lee tu glucosa desde CareLink y funciona con Simplera, Guardian, Instinct y MiniMed 780G. Inicias sesión en la página de CareLink de Medtronic, así que Dulce nunca ve tu contraseña." },
        { q: "¿Cada cuánto se actualiza?", a: "Cada 5 minutos, que es el ritmo al que llegan las lecturas a CareLink. Tu app de Medtronic tiene que estar subiendo datos, porque si no sube, Dulce no tiene nada nuevo." },
        { q: "¿Funciona con una cuenta de cuidador de CareLink?", a: "Sí. Puedes iniciar sesión con tu cuenta o con una de cuidador. CareLink solo permite una sesión activa por cuenta, así que lo mejor es crear una cuenta de cuidador aparte para Dulce." },
        { q: "¿Hay widgets y Apple Watch para Medtronic?", a: "Hay widgets gratis, pero todavía no piden lecturas por su cuenta y pueden ir con retraso. La Live Activity y el Apple Watch son funciones de Dulce Pro, que tiene 14 días de prueba gratis." },
        { q: "¿Es una conexión oficial de Medtronic?", a: "No. CareLink no es una conexión oficial para otras apps y Medtronic puede cambiarla en cualquier momento. Dulce es independiente y no es un producto sanitario, así que mantén las alarmas de Medtronic activadas." },
      ],
      en: [
        { q: "Can I see my Medtronic glucose on iPhone with Dulce?", a: "Yes. Dulce reads your glucose from CareLink and works with Simplera, Guardian, Instinct and MiniMed 780G. You sign in on Medtronic's own CareLink page, so Dulce never sees your password." },
        { q: "How often does it update?", a: "Every 5 minutes, which is how often readings reach CareLink. Your Medtronic app has to be uploading data: if it does not, Dulce has nothing new to show." },
        { q: "Does it work with a CareLink care partner account?", a: "Yes. You can sign in with your own account or a care partner account. CareLink allows one active sign-in per login, so the best way is to create a separate care partner login for Dulce." },
        { q: "Are there widgets and Apple Watch support for Medtronic?", a: "There are free widgets, but they cannot fetch readings on their own yet and can lag. The Live Activity and the Apple Watch app are Dulce Pro features, which has a 14-day free trial." },
        { q: "Is this an official Medtronic connection?", a: "No. CareLink is not an official connection for other apps and Medtronic can change it at any time. Dulce is independent and not a medical device, so keep your Medtronic alarms on." },
      ],
      de: [
        { q: "Kann ich meinen Medtronic-Wert mit Dulce auf dem iPhone sehen?", a: "Ja. Dulce liest deinen Wert aus CareLink und funktioniert mit Simplera, Guardian, Instinct und MiniMed 780G. Du meldest dich auf der CareLink-Seite von Medtronic an, deshalb sieht Dulce dein Passwort nie." },
        { q: "Wie oft aktualisiert es sich?", a: "Alle 5 Minuten, so oft kommen Werte bei CareLink an. Deine Medtronic-App muss Daten hochladen, sonst hat Dulce nichts Neues zu zeigen." },
        { q: "Funktioniert es mit einem CareLink-Betreuerkonto?", a: "Ja. Du kannst dich mit deinem eigenen Konto oder einem Betreuerkonto anmelden. CareLink erlaubt nur eine aktive Anmeldung pro Konto, am besten legst du also ein eigenes Betreuerkonto für Dulce an." },
        { q: "Gibt es Widgets und Apple Watch für Medtronic?", a: "Es gibt kostenlose Widgets, doch sie rufen Werte noch nicht selbst ab und können hinterherhinken. Die Live-Aktivität und die Apple Watch sind Funktionen von Dulce Pro, mit 14 Tagen kostenloser Testzeit." },
        { q: "Ist das eine offizielle Verbindung von Medtronic?", a: "Nein. CareLink ist keine offizielle Schnittstelle für andere Apps, und Medtronic kann sie jederzeit ändern. Dulce ist unabhängig und kein Medizinprodukt, lass also die Medtronic-Alarme eingeschaltet." },
      ],
      fr: [
        { q: "Puis-je voir ma glycémie Medtronic sur l'iPhone avec Dulce ?", a: "Oui. Dulce lit ta glycémie dans CareLink et fonctionne avec Simplera, Guardian, Instinct et MiniMed 780G. Tu te connectes sur la page CareLink de Medtronic, donc Dulce ne voit jamais ton mot de passe." },
        { q: "À quelle fréquence ça se met à jour ?", a: "Toutes les 5 minutes, soit le rythme auquel les mesures arrivent dans CareLink. Ton app Medtronic doit envoyer les données, sinon Dulce n'a rien de nouveau à afficher." },
        { q: "Est-ce que ça marche avec un compte d'aidant CareLink ?", a: "Oui. Tu peux te connecter avec ton compte ou avec un compte d'aidant. CareLink n'autorise qu'une seule connexion active par compte : le mieux est de créer un compte d'aidant séparé pour Dulce." },
        { q: "Y a-t-il des widgets et l'Apple Watch pour Medtronic ?", a: "Il y a des widgets gratuits, mais ils ne vont pas encore chercher les mesures seuls et peuvent avoir du retard. L'Activité en direct et l'Apple Watch sont des fonctions de Dulce Pro, avec 14 jours d'essai gratuit." },
        { q: "Est-ce une connexion officielle de Medtronic ?", a: "Non. CareLink n'est pas une connexion officielle pour les autres apps et Medtronic peut la modifier à tout moment. Dulce est indépendant et n'est pas un dispositif médical : garde les alarmes de Medtronic activées." },
      ],
      it: [
        { q: "Posso vedere la glicemia del mio Medtronic su iPhone con Dulce?", a: "Sì. Dulce legge la tua glicemia da CareLink e funziona con Simplera, Guardian, Instinct e MiniMed 780G. Accedi sulla pagina CareLink di Medtronic, quindi Dulce non vede mai la tua password." },
        { q: "Ogni quanto si aggiorna?", a: "Ogni 5 minuti, il ritmo con cui le letture arrivano a CareLink. La tua app Medtronic deve caricare i dati: se non lo fa, Dulce non ha nulla di nuovo da mostrare." },
        { q: "Funziona con un account di assistente CareLink?", a: "Sì. Puoi accedere con il tuo account o con uno di assistente. CareLink consente un solo accesso attivo per account, quindi la soluzione migliore è creare un account assistente separato per Dulce." },
        { q: "Ci sono widget e Apple Watch per Medtronic?", a: "Ci sono widget gratuiti, ma non recuperano ancora le letture da soli e possono essere in ritardo. L'Attività in tempo reale e Apple Watch sono funzioni di Dulce Pro, con 14 giorni di prova gratuita." },
        { q: "È una connessione ufficiale di Medtronic?", a: "No. CareLink non è una connessione ufficiale per altre app e Medtronic può cambiarla in qualsiasi momento. Dulce è indipendente e non è un dispositivo medico, quindi tieni attivi gli allarmi di Medtronic." },
      ],
    },
  },
  {
    id: "nightscout",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-24",
    dateModified: "2026-12-23",
    slug: {
      es: "nightscout-iphone-pantalla-de-bloqueo-widget-apple-watch",
      en: "nightscout-on-iphone-lock-screen-widget-apple-watch",
      de: "nightscout-iphone-sperrbildschirm-widget-apple-watch",
      fr: "nightscout-iphone-ecran-verrouille-widget-apple-watch",
      it: "nightscout-iphone-schermata-di-blocco-widget-apple-watch",
    },
    title: {
      es: "Nightscout en el iPhone: bloqueo, widget y Apple Watch",
      en: "Nightscout on iPhone: Lock Screen, widget and Apple Watch",
      de: "Nightscout auf dem iPhone: Sperrbildschirm, Widget, Apple Watch",
      fr: "Nightscout sur iPhone : écran verrouillé, widget et Apple Watch",
      it: "Nightscout su iPhone: schermata di blocco, widget e Apple Watch",
    },
    description: {
      es: "Cómo poner tu Nightscout en la pantalla de bloqueo, en un widget y en el Apple Watch con Dulce: dirección https, token de solo lectura y límites.",
      en: "How to put your Nightscout glucose on the iPhone Lock Screen, in a widget and on Apple Watch with Dulce: https address, read-only token and limits.",
      de: "So bringst du dein Nightscout auf den iPhone-Sperrbildschirm, in ein Widget und auf die Apple Watch mit Dulce: https-Adresse, Lese-Token, Grenzen.",
      fr: "Comment mettre ton Nightscout sur l'écran verrouillé, dans un widget et sur l'Apple Watch avec Dulce : adresse https, jeton en lecture seule, limites.",
      it: "Come portare il tuo Nightscout su schermata di blocco, widget e Apple Watch con Dulce: indirizzo https, token di sola lettura e limiti.",
    },
    summary: {
      es: "Sí, si tus lecturas llegan a tu propio sitio de Nightscout, Dulce puede mostrarlas en la pantalla de bloqueo del iPhone, en widgets y en el Apple Watch. Das a Dulce la dirección https de tu sitio y, si no es abierto, un token de acceso de solo lectura. Dulce solo lee de tu sitio y nunca escribe en él. Está tan al día como tu sitio y los widgets todavía no piden lecturas por su cuenta.",
      en: "Yes, if your readings reach your own Nightscout site, Dulce can show them on the iPhone Lock Screen, in widgets and on your Apple Watch. You give Dulce the https address of your site and, if it is not open, a read-only access token. Dulce only reads from your site and never writes to it. It is only as fresh as your site, and the widgets cannot fetch readings on their own yet.",
      de: "Ja, wenn deine Werte auf deiner eigenen Nightscout-Seite landen, kann Dulce sie auf dem iPhone-Sperrbildschirm, in Widgets und auf der Apple Watch zeigen. Du gibst Dulce die https-Adresse deiner Seite und, falls sie nicht offen ist, ein Zugriffstoken mit reinem Leserecht. Dulce liest nur von deiner Seite und schreibt nie darauf. Es ist nur so aktuell wie deine Seite, und die Widgets rufen Werte noch nicht selbst ab.",
      fr: "Oui, si tes mesures arrivent sur ton propre site Nightscout, Dulce peut les afficher sur l'écran verrouillé, en widgets et sur l'Apple Watch. Tu donnes à Dulce l'adresse https de ton site et, s'il n'est pas ouvert, un jeton d'accès en lecture seule. Dulce ne fait que lire ton site et n'y écrit jamais. Il n'est à jour que si ton site l'est, et les widgets ne vont pas encore chercher les mesures seuls.",
      it: "Sì, se le tue letture arrivano sul tuo sito Nightscout, Dulce può mostrarle su schermata di blocco, widget e Apple Watch. Dai a Dulce l'indirizzo https del tuo sito e, se non è aperto, un token di accesso di sola lettura. Dulce si limita a leggere il tuo sito e non ci scrive mai. È aggiornato quanto lo è il tuo sito e i widget non recuperano ancora le letture da soli.",
    },
    keywords: {
      es: ["nightscout iphone","nightscout pantalla de bloqueo","nightscout widget iphone","nightscout apple watch","app nightscout iphone"],
      en: ["nightscout iphone","nightscout lock screen","nightscout widget iphone","nightscout apple watch","nightscout app iphone"],
      de: ["nightscout iphone","nightscout sperrbildschirm","nightscout widget iphone","nightscout apple watch","nightscout app iphone"],
      fr: ["nightscout iphone","nightscout écran verrouillé","nightscout widget iphone","nightscout apple watch","app nightscout iphone"],
      it: ["nightscout iphone","nightscout schermata di blocco","nightscout widget iphone","nightscout apple watch","app nightscout iphone"],
    },
    image: "/guides/widgets-everywhere.jpg",
    imageAlt: {
      es: "La glucosa en la pantalla de bloqueo, los widgets y el Apple Watch con Dulce",
      en: "Glucose on the Lock Screen, widgets and Apple Watch with Dulce",
      de: "Blutzucker auf Sperrbildschirm, Widgets und Apple Watch mit Dulce",
      fr: "La glycémie sur l'écran verrouillé, les widgets et l'Apple Watch avec Dulce",
      it: "La glicemia su schermata di blocco, widget e Apple Watch con Dulce",
    },
    related: ["lock-screen","apple-watch","widgets","dexcom"],
    faq: {
      es: [
        { q: "¿Puedo ver mi Nightscout en la pantalla de bloqueo del iPhone?", a: "Sí. Dulce lee la glucosa de tu sitio de Nightscout y la muestra en una Live Activity en la pantalla de bloqueo, que es una función de Dulce Pro con 14 días de prueba gratis." },
        { q: "¿Qué necesito para conectar Nightscout?", a: "Una dirección https de tu sitio, accesible desde internet, y un token de acceso con el rol readable si tu sitio no es abierto. Lo creas en Nightscout, en Admin Tools. Dulce también acepta el API secret, pero un token de solo lectura es más seguro." },
        { q: "¿Escribe Dulce en mi sitio de Nightscout?", a: "No. Dulce solo lee de tu sitio y no escribe nada en él. Si una app de loop sube bolos y carbohidratos, Dulce los muestra en Inicio y en el diario, sin calcular nada." },
        { q: "¿Hay un widget de Nightscout para el iPhone?", a: "Hay widgets gratis para la pantalla de inicio, la de bloqueo y StandBy, pero con Nightscout todavía no piden lecturas por su cuenta y pueden ir con retraso. Para un número que siga cada lectura, usa la Live Activity." },
        { q: "¿Cada cuánto se actualiza?", a: "Depende de cada cuánto recibe lecturas tu sitio. Dulce no puede estar más al día que tu Nightscout, así que si tu uploader se para, no llega nada nuevo." },
      ],
      en: [
        { q: "Can I see my Nightscout on the iPhone Lock Screen?", a: "Yes. Dulce reads glucose from your Nightscout site and shows it in a Live Activity on the Lock Screen, which is a Dulce Pro feature with a 14-day free trial." },
        { q: "What do I need to connect Nightscout?", a: "An https address of your site that is reachable from the internet, and an access token with the readable role if your site is not open. You create it in Nightscout under Admin Tools. Dulce also accepts the API secret, but a read-only token is safer." },
        { q: "Does Dulce write to my Nightscout site?", a: "No. Dulce only reads from your site and writes nothing to it. If a loop app uploads boluses and carbs, Dulce shows them on Home and in the logbook, without calculating anything." },
        { q: "Is there a Nightscout widget for iPhone?", a: "There are free widgets for the Home Screen, Lock Screen and StandBy, but with Nightscout they cannot fetch readings on their own yet and can lag. For a number that follows every reading, use the Live Activity." },
        { q: "How often does it update?", a: "It depends on how often your site receives readings. Dulce cannot be fresher than your Nightscout, so if your uploader stops, nothing new arrives." },
      ],
      de: [
        { q: "Kann ich mein Nightscout auf dem iPhone-Sperrbildschirm sehen?", a: "Ja. Dulce liest die Glukose von deiner Nightscout-Seite und zeigt sie in einer Live-Aktivität auf dem Sperrbildschirm. Das ist eine Funktion von Dulce Pro mit 14 Tagen kostenloser Testzeit." },
        { q: "Was brauche ich, um Nightscout zu verbinden?", a: "Eine https-Adresse deiner Seite, die aus dem Internet erreichbar ist, und ein Zugriffstoken mit der Rolle readable, wenn deine Seite nicht offen ist. Du erstellst es in Nightscout unter Admin Tools. Dulce akzeptiert auch das API Secret, aber ein Token mit reinem Leserecht ist sicherer." },
        { q: "Schreibt Dulce auf meine Nightscout-Seite?", a: "Nein. Dulce liest nur von deiner Seite und schreibt nichts darauf. Lädt eine Loop-App Boli und Kohlenhydrate hoch, zeigt Dulce sie auf Start und im Logbuch, ohne etwas zu berechnen." },
        { q: "Gibt es ein Nightscout-Widget fürs iPhone?", a: "Es gibt kostenlose Widgets für Home-Bildschirm, Sperrbildschirm und StandBy, doch bei Nightscout rufen sie Werte noch nicht selbst ab und können hinterherhinken. Für eine Zahl, die jedem Wert folgt, nimm die Live-Aktivität." },
        { q: "Wie oft aktualisiert es sich?", a: "Das hängt davon ab, wie oft deine Seite Werte bekommt. Dulce kann nicht aktueller sein als dein Nightscout. Hört dein Uploader auf, kommt nichts Neues an." },
      ],
      fr: [
        { q: "Puis-je voir mon Nightscout sur l'écran verrouillé de l'iPhone ?", a: "Oui. Dulce lit la glycémie de ton site Nightscout et l'affiche dans une Activité en direct sur l'écran verrouillé. C'est une fonction de Dulce Pro, avec 14 jours d'essai gratuit." },
        { q: "Que me faut-il pour connecter Nightscout ?", a: "Une adresse https de ton site, accessible depuis internet, et un jeton d'accès avec le rôle readable si ton site n'est pas ouvert. Tu le crées dans Nightscout, sous Admin Tools. Dulce accepte aussi l'API secret, mais un jeton en lecture seule est plus sûr." },
        { q: "Dulce écrit-il sur mon site Nightscout ?", a: "Non. Dulce ne fait que lire ton site et n'y écrit rien. Si une app de boucle y envoie des bolus et des glucides, Dulce les affiche sur l'Accueil et dans le journal, sans rien calculer." },
        { q: "Existe-t-il un widget Nightscout pour iPhone ?", a: "Il y a des widgets gratuits pour l'écran d'accueil, l'écran verrouillé et StandBy, mais avec Nightscout ils ne vont pas encore chercher les mesures seuls et peuvent avoir du retard. Pour un chiffre qui suit chaque mesure, utilise l'Activité en direct." },
        { q: "À quelle fréquence ça se met à jour ?", a: "Ça dépend de la fréquence à laquelle ton site reçoit des mesures. Dulce ne peut pas être plus à jour que ton Nightscout : si ton uploader s'arrête, rien de nouveau n'arrive." },
      ],
      it: [
        { q: "Posso vedere il mio Nightscout sulla schermata di blocco dell'iPhone?", a: "Sì. Dulce legge la glicemia dal tuo sito Nightscout e la mostra in un'Attività in tempo reale sulla schermata di blocco, una funzione di Dulce Pro con 14 giorni di prova gratuita." },
        { q: "Cosa mi serve per collegare Nightscout?", a: "Un indirizzo https del tuo sito raggiungibile da internet e un token di accesso con il ruolo readable se il sito non è aperto. Lo crei in Nightscout, in Admin Tools. Dulce accetta anche l'API secret, ma un token di sola lettura è più sicuro." },
        { q: "Dulce scrive sul mio sito Nightscout?", a: "No. Dulce si limita a leggere il tuo sito e non ci scrive nulla. Se un'app di loop carica boli e carboidrati, Dulce li mostra nella Home e nel diario, senza calcolare nulla." },
        { q: "Esiste un widget Nightscout per iPhone?", a: "Ci sono widget gratuiti per la Home, la schermata di blocco e StandBy, ma con Nightscout non recuperano ancora le letture da soli e possono essere in ritardo. Per un numero che segue ogni lettura usa l'Attività in tempo reale." },
        { q: "Ogni quanto si aggiorna?", a: "Dipende da quanto spesso il tuo sito riceve letture. Dulce non può essere più aggiornato del tuo Nightscout: se il tuo uploader si ferma, non arriva nulla di nuovo." },
      ],
    },
  },
  {
    id: "garmin-watch",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-26",
    dateModified: "2026-12-25",
    slug: {
      es: "glucosa-en-reloj-garmin",
      en: "glucose-on-garmin-watch",
      de: "blutzucker-auf-garmin-uhr",
      fr: "glycemie-sur-montre-garmin",
      it: "glicemia-su-orologio-garmin",
    },
    title: {
      es: "Cómo ver tu glucosa en un reloj Garmin",
      en: "How to see your glucose on a Garmin watch",
      de: "So siehst du deinen Blutzucker auf einer Garmin-Uhr",
      fr: "Comment voir ta glycémie sur une montre Garmin",
      it: "Come vedere la glicemia su un orologio Garmin",
    },
    description: {
      es: "Lleva tu glucosa de Libre, Dexcom, Medtronic o Nightscout a un reloj Garmin con Dulce: instala desde Connect IQ, vincula con un código y qué necesitas.",
      en: "Put your Libre, Dexcom, Medtronic or Nightscout glucose on a Garmin watch with Dulce: install from Connect IQ, link with a code, and what you need.",
      de: "Bring deinen Libre-, Dexcom-, Medtronic- oder Nightscout-Glukosewert mit Dulce auf eine Garmin-Uhr: aus Connect IQ installieren, per Code verbinden.",
      fr: "Affiche ta glycémie Libre, Dexcom, Medtronic ou Nightscout sur une montre Garmin avec Dulce : installation depuis Connect IQ, association par code.",
      it: "Porta la glicemia di Libre, Dexcom, Medtronic o Nightscout su un orologio Garmin con Dulce: installa da Connect IQ, collega con un codice e cosa ti serve.",
    },
    summary: {
      es: "Para ver tu glucosa en un reloj Garmin, instala Dulce desde la Connect IQ Store de Garmin, ábrelo en el reloj y escribe el código de 6 caracteres que muestra en Dulce en tu iPhone, en Ajustes › Reloj Garmin. Funciona con relojes Garmin con Connect IQ 3.1 o posterior y con cualquier sensor que Dulce lea mediante LibreLinkUp, Dexcom Share, CareLink o Nightscout. Necesita Dulce Pro (14 días de prueba gratis) o seguir a alguien que lo tenga, y la app Garmin Connect funcionando en el móvil cercano.",
      en: "To see your glucose on a Garmin watch, install Dulce from the Garmin Connect IQ Store, open it on the watch and type the 6-character code it shows in Dulce on your iPhone, under Settings › Garmin watch. It works with Garmin watches that have Connect IQ 3.1 or later and with any sensor Dulce reads through LibreLinkUp, Dexcom Share, CareLink or Nightscout. It needs Dulce Pro (14-day free trial) or following someone who has it, and the Garmin Connect app running on your phone nearby.",
      de: "Um deinen Glukosewert auf einer Garmin-Uhr zu sehen, installiere Dulce aus dem Garmin Connect IQ Store, öffne es auf der Uhr und gib den 6-stelligen Code, den sie zeigt, in Dulce auf deinem iPhone ein, unter Einstellungen › Garmin-Uhr. Es funktioniert mit Garmin-Uhren mit Connect IQ 3.1 oder neuer und mit jedem Sensor, den Dulce über LibreLinkUp, Dexcom Share, CareLink oder Nightscout liest. Du brauchst Dulce Pro (14 Tage kostenlos testen) oder folgst jemandem, der es hat, und die Garmin Connect App muss in der Nähe auf deinem Handy laufen.",
      fr: "Pour voir ta glycémie sur une montre Garmin, installe Dulce depuis le Garmin Connect IQ Store, ouvre-le sur la montre et saisis le code de 6 caractères qu'elle affiche dans Dulce sur ton iPhone, dans Réglages › Montre Garmin. Ça fonctionne avec les montres Garmin dotées de Connect IQ 3.1 ou plus récent et avec tout capteur que Dulce lit via LibreLinkUp, Dexcom Share, CareLink ou Nightscout. Il faut Dulce Pro (14 jours d'essai gratuit) ou suivre quelqu'un qui l'a, et l'app Garmin Connect doit tourner sur ton téléphone, à proximité.",
      it: "Per vedere la glicemia su un orologio Garmin, installa Dulce dal Connect IQ Store di Garmin, aprilo sull'orologio e digita il codice di 6 caratteri che mostra in Dulce sul tuo iPhone, in Impostazioni › Orologio Garmin. Funziona con gli orologi Garmin con Connect IQ 3.1 o successivo e con qualsiasi sensore che Dulce legge tramite LibreLinkUp, Dexcom Share, CareLink o Nightscout. Richiede Dulce Pro (14 giorni di prova gratuita) o seguire qualcuno che ce l'ha, e l'app Garmin Connect attiva sul telefono vicino.",
    },
    keywords: {
      es: ["glucosa en reloj garmin", "garmin cgm", "freestyle libre garmin", "dexcom garmin", "libre 3 garmin", "ver glucosa en el reloj garmin"],
      en: ["glucose on garmin watch", "garmin cgm", "freestyle libre garmin", "dexcom garmin", "libre 3 garmin", "garmin connect iq glucose"],
      de: ["blutzucker auf garmin uhr", "garmin glukose anzeigen", "freestyle libre garmin", "dexcom garmin uhr", "libre 3 garmin", "garmin connect iq glukose"],
      fr: ["glycémie sur montre garmin", "garmin glycémie", "freestyle libre garmin", "dexcom garmin", "libre 3 garmin", "garmin connect iq glycémie"],
      it: ["glicemia su orologio garmin", "garmin cgm", "freestyle libre garmin", "dexcom garmin", "libre 3 garmin", "vedere glicemia su garmin"],
    },
    image: "/guides/covers/garmin-watch.webp",
    imageAlt: {
      es: "Dos relojes Garmin con la app Dulce mostrando glucosa 120 y la pantalla de vinculación con un código QR",
      en: "Two Garmin watches showing the Dulce watch app with glucose 120 and the link screen with a QR code",
      de: "Zwei Garmin-Uhren mit der Dulce-Uhr-App: Glukose 120 und der Verbindungsbildschirm mit QR-Code",
      fr: "Deux montres Garmin affichant l'app montre Dulce avec une glycémie de 120 et l'écran d'association avec un code QR",
      it: "Due orologi Garmin con l'app Dulce che mostra glicemia 120 e la schermata di collegamento con un codice QR",
    },
    related: ["garmin-workouts", "garmin-watch-face", "apple-watch", "dexcom-garmin", "libre-garmin"],
    faq: {
      es: [
        { q: "¿Puedo ver la glucosa de mi FreeStyle Libre en un reloj Garmin?", a: "Sí. Dulce lee tu glucosa de Libre mediante LibreLinkUp y la muestra en relojes Garmin con Connect IQ 3.1 o posterior, en una app del reloj, un glance, una complicación, una esfera o un campo de datos." },
        { q: "¿Funciona Dulce en Garmin con Dexcom?", a: "Sí. Cualquier sensor que Dulce lea mediante Dexcom Share, LibreLinkUp, Medtronic CareLink o Nightscout llega al reloj. Las lecturas que solo vienen de Apple Health no llegan." },
        { q: "¿Por qué mi Garmin muestra una lectura más antigua que el móvil?", a: "Garmin deja que el glance, la complicación, la esfera y el campo de datos se actualicen en segundo plano solo cada 5 minutos. Con la app Dulce abierta en el reloj, se actualiza más o menos cada minuto.", link: "garmin-watch-face" },
        { q: "¿Necesito Dulce Pro?", a: "Sí, la compatibilidad con Garmin forma parte de Dulce Pro, con 14 días de prueba gratis. Si sigues a alguien que tiene Dulce Pro, puedes vincular tu propio Garmin sin suscripción.", link: "family-sharing" },
      ],
      en: [
        { q: "Can I see my FreeStyle Libre glucose on a Garmin watch?", a: "Yes. Dulce reads your Libre glucose through LibreLinkUp and shows it on Garmin watches with Connect IQ 3.1 or later, in a watch app, glance, complication, watch face or data field." },
        { q: "Does Dulce on Garmin work with Dexcom?", a: "Yes. Any sensor Dulce reads through Dexcom Share, LibreLinkUp, Medtronic CareLink or Nightscout reaches the watch. Readings that only come from Apple Health don't." },
        { q: "Why does my Garmin show an older reading than my phone?", a: "Garmin lets the glance, complication, watch face and data field update in the background only every 5 minutes. With the Dulce watch app open, it refreshes about every minute.", link: "garmin-watch-face" },
        { q: "Do I need Dulce Pro?", a: "Yes, Garmin support is part of Dulce Pro, with a 14-day free trial. If you follow someone who has Dulce Pro, you can link your own Garmin without a subscription.", link: "family-sharing" },
      ],
      de: [
        { q: "Kann ich meinen FreeStyle-Libre-Glukosewert auf einer Garmin-Uhr sehen?", a: "Ja. Dulce liest deinen Libre-Glukosewert über LibreLinkUp und zeigt ihn auf Garmin-Uhren mit Connect IQ 3.1 oder neuer, in einer Uhr-App, einem Glance, einer Komplikation, einem Zifferblatt oder einem Datenfeld." },
        { q: "Funktioniert Dulce auf Garmin mit Dexcom?", a: "Ja. Jeder Sensor, den Dulce über Dexcom Share, LibreLinkUp, Medtronic CareLink oder Nightscout liest, erreicht die Uhr. Werte, die nur aus Apple Health kommen, nicht." },
        { q: "Warum zeigt meine Garmin einen älteren Wert als mein Handy?", a: "Garmin lässt Glance, Komplikation, Zifferblatt und Datenfeld nur alle 5 Minuten im Hintergrund aktualisieren. Bei geöffneter Dulce-Uhr-App aktualisiert sie sich etwa jede Minute.", link: "garmin-watch-face" },
        { q: "Brauche ich Dulce Pro?", a: "Ja, die Garmin-Unterstützung gehört zu Dulce Pro, mit 14 Tagen kostenlosem Test. Wenn du jemandem folgst, der Dulce Pro hat, kannst du deine eigene Garmin ohne Abo verbinden.", link: "family-sharing" },
      ],
      fr: [
        { q: "Puis-je voir ma glycémie FreeStyle Libre sur une montre Garmin ?", a: "Oui. Dulce lit ta glycémie Libre via LibreLinkUp et l'affiche sur les montres Garmin avec Connect IQ 3.1 ou plus récent, dans une app montre, un aperçu, une complication, un cadran ou un champ de données." },
        { q: "Dulce sur Garmin fonctionne-t-il avec Dexcom ?", a: "Oui. Tout capteur que Dulce lit via Dexcom Share, LibreLinkUp, Medtronic CareLink ou Nightscout arrive sur la montre. Les mesures qui ne viennent que d'Apple Santé, non." },
        { q: "Pourquoi ma Garmin affiche-t-elle une mesure plus ancienne que mon téléphone ?", a: "Garmin ne laisse l'aperçu, la complication, le cadran et le champ de données se mettre à jour en arrière-plan que toutes les 5 minutes. Avec l'app montre Dulce ouverte, elle se rafraîchit environ toutes les minutes.", link: "garmin-watch-face" },
        { q: "Ai-je besoin de Dulce Pro ?", a: "Oui, la prise en charge de Garmin fait partie de Dulce Pro, avec 14 jours d'essai gratuit. Si tu suis quelqu'un qui a Dulce Pro, tu peux associer ta propre Garmin sans abonnement.", link: "family-sharing" },
      ],
      it: [
        { q: "Posso vedere la glicemia del mio FreeStyle Libre su un orologio Garmin?", a: "Sì. Dulce legge la tua glicemia da Libre tramite LibreLinkUp e la mostra sugli orologi Garmin con Connect IQ 3.1 o successivo, in un'app, un glance, una complicazione, un quadrante o un campo dati." },
        { q: "Dulce su Garmin funziona con Dexcom?", a: "Sì. Qualsiasi sensore che Dulce legge tramite Dexcom Share, LibreLinkUp, Medtronic CareLink o Nightscout arriva sull'orologio. Le letture che arrivano solo da Apple Salute no." },
        { q: "Perché il mio Garmin mostra una lettura più vecchia di quella del telefono?", a: "Garmin lascia aggiornare glance, complicazione, quadrante e campo dati in background solo ogni 5 minuti. Con l'app Dulce aperta sull'orologio, si aggiorna circa ogni minuto.", link: "garmin-watch-face" },
        { q: "Mi serve Dulce Pro?", a: "Sì, il supporto a Garmin fa parte di Dulce Pro, con 14 giorni di prova gratuita. Se segui qualcuno che ha Dulce Pro, puoi collegare il tuo Garmin senza abbonamento.", link: "family-sharing" },
      ],
    },
  },
  {
    id: "garmin-workouts",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    slug: {
      es: "glucosa-garmin-entrenamientos-campo-de-datos",
      en: "glucose-garmin-workouts-data-field",
      de: "glukose-garmin-training-datenfeld",
      fr: "glycemie-garmin-entrainement-champ-de-donnees",
      it: "glicemia-garmin-allenamento-campo-dati",
    },
    title: {
      es: "Glucosa al entrenar con Garmin: campo de datos y Connect",
      en: "Glucose during workouts on Garmin: data field and Connect",
      de: "Glukose beim Training auf Garmin: Datenfeld und Connect",
      fr: "Glycémie pendant le sport sur Garmin : champ de données",
      it: "Glicemia durante l'allenamento con Garmin: campo dati e Connect",
    },
    description: {
      es: "Mira la glucosa de tu CGM en la pantalla de actividad de tu Garmin con el campo de datos de Dulce y guárdala en el entrenamiento para verla en Garmin Connect.",
      en: "Show your CGM glucose on your Garmin activity screen with Dulce's data field, and save it into the workout so the glucose line appears in Garmin Connect.",
      de: "Zeig deinen CGM-Glukosewert mit Dulces Datenfeld auf der Garmin-Aktivitätsseite und speichere ihn im Training, damit die Linie in Garmin Connect erscheint.",
      fr: "Affiche ta glycémie sur l'écran d'activité Garmin avec le champ de données Dulce et enregistre-la dans la séance pour voir la courbe dans Garmin Connect.",
      it: "Mostra la glicemia del tuo CGM nella schermata attività del Garmin con il campo dati di Dulce e salvala nell'allenamento per vederla in Garmin Connect.",
    },
    summary: {
      es: "El campo de datos de Dulce muestra tu glucosa, la flecha de tendencia y el cambio en cualquier pantalla de actividad de Garmin, en relojes y ciclocomputadores Edge con Connect IQ 3.1 o posterior. Con Guardar la glucosa en la actividad activado, escribe tu glucosa en el archivo de la actividad, así que Garmin Connect enseña una gráfica de glucosa y tu glucosa media del entrenamiento. El campo se actualiza cada 5 minutos (límite de Garmin) y necesita Dulce Pro y el móvil con Garmin Connect cerca.",
      en: "Dulce's data field puts your glucose, trend arrow and change on any Garmin activity screen, on watches and Edge bike computers with Connect IQ 3.1 or later. With Save glucose in the activity turned on, it writes your glucose into the activity file, so Garmin Connect shows a glucose chart and your average glucose for the workout. The field updates every 5 minutes (Garmin's limit), needs your phone with Garmin Connect nearby and Dulce Pro.",
      de: "Dulces Datenfeld zeigt deinen Glukosewert, Trendpfeil und die Änderung auf jeder Garmin-Aktivitätsseite, auf Uhren und Edge-Radcomputern mit Connect IQ 3.1 oder neuer. Mit eingeschalteter Option Glukose in der Aktivität speichern schreibt es deine Glukose in die Aktivitätsdatei, sodass Garmin Connect ein Glukosediagramm und deinen mittleren Glukosewert fürs Training zeigt. Das Feld aktualisiert sich alle 5 Minuten (Garmins Grenze), braucht dein Handy mit Garmin Connect in der Nähe und Dulce Pro.",
      fr: "Le champ de données Dulce affiche ta glycémie, la flèche de tendance et la variation sur n'importe quel écran d'activité Garmin, sur les montres et les compteurs vélo Edge avec Connect IQ 3.1 ou plus récent. Avec l'option Enregistrer la glycémie dans l'activité activée, il écrit ta glycémie dans le fichier de l'activité : Garmin Connect affiche alors un graphique de glycémie et ta glycémie moyenne pour la séance. Le champ se met à jour toutes les 5 minutes (limite de Garmin) et demande ton téléphone avec Garmin Connect à proximité ainsi que Dulce Pro.",
      it: "Il campo dati di Dulce mostra la tua glicemia, la freccia di tendenza e la variazione in qualsiasi schermata di attività Garmin, su orologi e ciclocomputer Edge con Connect IQ 3.1 o successivo. Con Salva la glicemia nell'attività attivo, scrive la glicemia nel file dell'attività, così Garmin Connect mostra un grafico della glicemia e la tua glicemia media dell'allenamento. Il campo si aggiorna ogni 5 minuti (limite di Garmin) e richiede Dulce Pro e il telefono con Garmin Connect vicino.",
    },
    keywords: {
      es: ["campo de datos glucosa garmin", "cgm garmin entrenamiento", "glucosa en garmin connect", "libre garmin correr", "dexcom garmin edge", "glucosa garmin ciclismo"],
      en: ["garmin glucose data field", "cgm garmin workout", "glucose in garmin connect", "libre garmin running", "dexcom garmin edge", "blood sugar garmin cycling"],
      de: ["garmin glukose datenfeld", "cgm garmin training", "glukose in garmin connect", "libre garmin laufen", "dexcom garmin edge", "blutzucker garmin radfahren"],
      fr: ["garmin glycémie champ de données", "cgm garmin sport", "glycémie dans garmin connect", "libre garmin course à pied", "dexcom garmin edge", "glycémie garmin vélo"],
      it: ["campo dati glicemia garmin", "cgm garmin allenamento", "glicemia in garmin connect", "libre garmin corsa", "dexcom garmin edge", "glicemia garmin ciclismo"],
    },
    image: "/guides/covers/garmin-workouts.webp",
    imageAlt: {
      es: "Un Garmin fēnix 7 y un ciclocomputador Edge con el campo de datos de glucosa de Dulce",
      en: "A Garmin fēnix 7 and an Edge bike computer showing the Dulce glucose data field",
      de: "Eine Garmin fēnix 7 und ein Edge-Radcomputer mit dem Dulce-Glukose-Datenfeld",
      fr: "Une Garmin fēnix 7 et un compteur vélo Edge affichant le champ de données de glycémie Dulce",
      it: "Un Garmin fēnix 7 e un ciclocomputer Edge con il campo dati della glicemia di Dulce",
    },
    related: ["garmin-watch", "garmin-watch-face", "alerts"],
    faq: {
      es: [
        { q: "¿Puedo ver mi glucosa en Garmin Connect después de entrenar?", a: "Sí. Con el campo de datos de Dulce en la pantalla de actividad y Guardar la glucosa en la actividad activado, Garmin Connect muestra una gráfica de glucosa y tu glucosa media de esa actividad." },
        { q: "¿Funciona el campo de datos de Dulce en Garmin Edge?", a: "Sí. El campo de datos funciona en ciclocomputadores Edge con Connect IQ 3.1 o posterior, como el Edge 530, 540, 840, 1040 y Explore 2." },
        { q: "¿Cada cuánto se actualiza el campo de datos?", a: "Como mucho cada 5 minutos, porque Garmin solo deja que los campos de datos pidan datos en segundo plano con esa frecuencia. El campo muestra la antigüedad de la lectura." },
        { q: "¿Me avisará el campo de datos si tengo una bajada mientras corro?", a: "No. El campo solo muestra tu glucosa. Las alertas de Dulce llegan al móvil como notificaciones, que Garmin puede mostrar en el reloj, y las alarmas de tu propio sensor siguen funcionando.", link: "alerts" },
      ],
      en: [
        { q: "Can I see my glucose in Garmin Connect after a workout?", a: "Yes. With the Dulce data field on the activity screen and Save glucose in the activity turned on, Garmin Connect shows a glucose chart and your average glucose for that activity." },
        { q: "Does the Dulce data field work on Garmin Edge?", a: "Yes. The data field runs on Edge bike computers with Connect IQ 3.1 or later, such as the Edge 530, 540, 840, 1040 and Explore 2." },
        { q: "How often does the data field update?", a: "Every 5 minutes at most, because Garmin only lets data fields fetch data in the background that often. The field shows how old the reading is." },
        { q: "Will the data field warn me if I go low during a run?", a: "No. The field only shows your glucose. Dulce's alerts arrive on your phone as notifications, which Garmin can show on the watch, and your sensor's own alarms keep working.", link: "alerts" },
      ],
      de: [
        { q: "Kann ich meine Glukose nach dem Training in Garmin Connect sehen?", a: "Ja. Mit dem Dulce-Datenfeld auf der Aktivitätsseite und eingeschalteter Option Glukose in der Aktivität speichern zeigt Garmin Connect ein Glukosediagramm und deinen mittleren Glukosewert für diese Aktivität." },
        { q: "Funktioniert das Dulce-Datenfeld auf Garmin Edge?", a: "Ja. Das Datenfeld läuft auf Edge-Radcomputern mit Connect IQ 3.1 oder neuer, zum Beispiel Edge 530, 540, 840, 1040 und Explore 2." },
        { q: "Wie oft aktualisiert sich das Datenfeld?", a: "Höchstens alle 5 Minuten, weil Garmin Datenfeldern nur so oft erlaubt, im Hintergrund Daten zu holen. Das Feld zeigt, wie alt der Wert ist." },
        { q: "Warnt mich das Datenfeld, wenn ich beim Laufen niedrig werde?", a: "Nein. Das Feld zeigt nur deine Glukose. Die Warnungen von Dulce kommen als Mitteilungen auf dein Handy, die Garmin auf der Uhr anzeigen kann, und die Alarme deines Sensors funktionieren weiter.", link: "alerts" },
      ],
      fr: [
        { q: "Puis-je voir ma glycémie dans Garmin Connect après une séance ?", a: "Oui. Avec le champ de données Dulce sur l'écran d'activité et l'option Enregistrer la glycémie dans l'activité activée, Garmin Connect affiche un graphique de glycémie et ta glycémie moyenne pour cette activité." },
        { q: "Le champ de données Dulce fonctionne-t-il sur Garmin Edge ?", a: "Oui. Le champ de données tourne sur les compteurs vélo Edge avec Connect IQ 3.1 ou plus récent, comme les Edge 530, 540, 840, 1040 et Explore 2." },
        { q: "À quelle fréquence le champ de données se met-il à jour ?", a: "Toutes les 5 minutes au plus, car Garmin ne laisse les champs de données récupérer des données en arrière-plan qu'à ce rythme. Le champ indique l'ancienneté de la mesure." },
        { q: "Le champ de données m'avertira-t-il si ma glycémie baisse pendant une course ?", a: "Non. Le champ n'affiche que ta glycémie. Les alertes de Dulce arrivent sur ton téléphone sous forme de notifications, que Garmin peut afficher sur la montre, et les alarmes de ton capteur continuent de fonctionner.", link: "alerts" },
      ],
      it: [
        { q: "Posso vedere la mia glicemia in Garmin Connect dopo un allenamento?", a: "Sì. Con il campo dati di Dulce nella schermata dell'attività e Salva la glicemia nell'attività attivo, Garmin Connect mostra un grafico della glicemia e la tua glicemia media per quell'attività." },
        { q: "Il campo dati di Dulce funziona su Garmin Edge?", a: "Sì. Il campo dati funziona sui ciclocomputer Edge con Connect IQ 3.1 o successivo, come Edge 530, 540, 840, 1040 ed Explore 2." },
        { q: "Ogni quanto si aggiorna il campo dati?", a: "Al massimo ogni 5 minuti, perché Garmin consente ai campi dati di recuperare dati in background solo con quella frequenza. Il campo mostra l'età della lettura." },
        { q: "Il campo dati mi avvisa se vado in ipoglicemia durante una corsa?", a: "No. Il campo mostra solo la tua glicemia. Gli avvisi di Dulce arrivano sul telefono come notifiche, che Garmin può mostrare sull'orologio, e gli allarmi del tuo sensore continuano a funzionare.", link: "alerts" },
      ],
    },
  },
  {
    id: "garmin-watch-face",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    slug: {
      es: "esfera-garmin-glucosa",
      en: "garmin-watch-face-glucose",
      de: "garmin-zifferblatt-glukose",
      fr: "cadran-garmin-glycemie",
      it: "quadrante-garmin-glicemia",
    },
    title: {
      es: "Esfera Garmin con glucosa: la esfera de Dulce",
      en: "Garmin watch face with glucose: the Dulce face",
      de: "Garmin-Zifferblatt mit Glukose: das Dulce-Zifferblatt",
      fr: "Cadran Garmin avec glycémie : le cadran Dulce",
      it: "Quadrante Garmin con la glicemia: il quadrante Dulce",
    },
    description: {
      es: "Una esfera Garmin que muestra la glucosa de tu CGM junto a la hora: dos estilos, indicador, gráfica de 3 horas, batería, pasos o pulso, y modo siempre activo.",
      en: "A Garmin watch face that shows your CGM glucose next to the time: two styles, gauge, 3-hour graph, battery, steps or heart rate, and always-on on AMOLED.",
      de: "Ein Garmin-Zifferblatt mit deinem CGM-Glukosewert neben der Uhrzeit: zwei Stile, Skala, 3-Stunden-Verlauf, Akku, Schritte, Herzfrequenz und Always-on.",
      fr: "Un cadran Garmin qui affiche ta glycémie à côté de l'heure : deux styles, jauge, graphique sur 3 h, batterie, pas, fréquence cardiaque, mode toujours actif.",
      it: "Un quadrante Garmin che mostra la glicemia del tuo CGM accanto all'ora: due stili, indicatore, grafico di 3 ore, batteria, passi o battito, sempre attivo.",
    },
    summary: {
      es: "La esfera de Dulce para Garmin muestra tu glucosa con su flecha de tendencia, el cambio y la antigüedad junto a la hora, con un indicador alrededor del borde, una gráfica de 3 horas y huecos para batería, pasos o frecuencia cardiaca. Eliges entre el estilo Hora y el estilo Glucosa, y en los relojes AMOLED un modo siempre activo mantiene la hora y tu número en una pantalla oscura. Se actualiza cada 5 minutos, el límite de Garmin para las esferas, y necesita Dulce Pro y el móvil cerca.",
      en: "Dulce's watch face for Garmin shows your glucose with its trend arrow, change and age next to the time, with a gauge around the edge, a 3-hour graph and slots for battery, steps or heart rate. You choose between a Time style and a Glucose style, and on AMOLED watches an always-on mode keeps the time and your number on a dark screen. It updates every 5 minutes, Garmin's limit for watch faces, and needs Dulce Pro and your phone nearby.",
      de: "Dulces Zifferblatt für Garmin zeigt deine Glukose mit Trendpfeil, Änderung und Alter neben der Uhrzeit, mit einer Skala am Rand, einem 3-Stunden-Verlauf und Plätzen für Akku, Schritte oder Herzfrequenz. Du wählst zwischen dem Stil Uhrzeit und dem Stil Glukose, und auf AMOLED-Uhren zeigt ein Always-on-Modus Uhrzeit und Zahl auf dunklem Bildschirm. Es aktualisiert sich alle 5 Minuten, Garmins Grenze für Zifferblätter, und braucht Dulce Pro und dein Handy in der Nähe.",
      fr: "Le cadran Dulce pour Garmin affiche ta glycémie avec sa flèche de tendance, la variation et l'ancienneté à côté de l'heure, avec une jauge sur le pourtour, un graphique sur 3 heures et des emplacements pour la batterie, les pas ou la fréquence cardiaque. Tu choisis entre le style Heure et le style Glycémie, et sur les montres AMOLED un mode toujours actif garde l'heure et ton chiffre sur un écran sombre. Il se met à jour toutes les 5 minutes, limite de Garmin pour les cadrans, et demande Dulce Pro et ton téléphone à proximité.",
      it: "Il quadrante Dulce per Garmin mostra la tua glicemia con la freccia di tendenza, la variazione e l'età accanto all'ora, con un indicatore lungo il bordo, un grafico di 3 ore e spazi per batteria, passi o frequenza cardiaca. Scegli tra lo stile Ora e lo stile Glicemia, e sugli orologi AMOLED una modalità sempre attiva mantiene l'ora e il tuo numero su uno schermo scuro. Si aggiorna ogni 5 minuti, il limite di Garmin per i quadranti, e richiede Dulce Pro e il telefono vicino.",
    },
    keywords: {
      es: ["esfera garmin glucosa", "esfera garmin con glucosa", "esfera cgm garmin", "esfera libre garmin", "esfera dexcom garmin"],
      en: ["garmin watch face glucose", "garmin glucose watch face", "cgm watch face garmin", "libre watch face garmin", "dexcom garmin watch face"],
      de: ["garmin zifferblatt glukose", "garmin watchface glukose", "cgm zifferblatt garmin", "libre zifferblatt garmin", "dexcom garmin zifferblatt"],
      fr: ["cadran garmin glycémie", "watchface garmin glycémie", "cadran cgm garmin", "cadran libre garmin", "cadran dexcom garmin"],
      it: ["quadrante garmin glicemia", "quadrante garmin con glicemia", "quadrante cgm garmin", "quadrante libre garmin", "quadrante dexcom garmin"],
    },
    image: "/guides/covers/garmin-watch-face.webp",
    imageAlt: {
      es: "Dos Garmin vívoactive 5 con la esfera Dulce en sus estilos Hora y Glucosa",
      en: "Two Garmin vívoactive 5 watches showing the Dulce watch face in its Time and Glucose styles",
      de: "Zwei Garmin vívoactive 5 mit dem Dulce-Zifferblatt in den Stilen Uhrzeit und Glukose",
      fr: "Deux Garmin vívoactive 5 affichant le cadran Dulce dans les styles Heure et Glycémie",
      it: "Due Garmin vívoactive 5 con il quadrante Dulce negli stili Ora e Glicemia",
    },
    related: ["garmin-watch", "garmin-workouts", "apple-watch"],
    faq: {
      es: [
        { q: "¿Hay una esfera Garmin que muestre la glucosa?", a: "Sí. La esfera Dulce de la Connect IQ Store muestra la glucosa de tu CGM, la flecha de tendencia, el cambio y la antigüedad de la lectura junto a la hora, en relojes Garmin con Connect IQ 3.1 o posterior." },
        { q: "¿Puedo quedarme con mi esfera de Garmin y ver la glucosa?", a: "Sí, en los relojes cuyas esferas admiten complicaciones de Connect IQ. Instala la app Dulce del reloj y pon su complicación en un hueco de tu esfera de Garmin.", link: "garmin-watch" },
        { q: "¿Funciona la esfera Dulce en modo siempre activo?", a: "Sí. En los relojes AMOLED tiene un modo siempre activo de bajo consumo que muestra la hora y tu número en una pantalla oscura." },
        { q: "¿Puedo mostrar el pulso o los pasos en la esfera Dulce?", a: "Sí. La esfera tiene dos huecos de datos que puedes poner en batería, pasos, frecuencia cardiaca o desactivados en los ajustes de la esfera en Garmin Connect." },
      ],
      en: [
        { q: "Is there a Garmin watch face that shows glucose?", a: "Yes. The Dulce watch face in the Connect IQ Store shows your CGM glucose, trend arrow, change and the reading's age next to the time, on Garmin watches with Connect IQ 3.1 or later." },
        { q: "Can I keep my Garmin watch face and still see glucose?", a: "Yes, on watches whose faces accept Connect IQ complications. Install the Dulce watch app and put its complication in a slot of your Garmin face.", link: "garmin-watch" },
        { q: "Does the Dulce face work always-on?", a: "Yes. On AMOLED watches it has a low-power always-on mode that shows the time and your number on a dark screen." },
        { q: "Can I show heart rate or steps on the Dulce face?", a: "Yes. The face has two data slots you can set to battery, steps, heart rate or off in the face's settings in Garmin Connect." },
      ],
      de: [
        { q: "Gibt es ein Garmin-Zifferblatt, das die Glukose zeigt?", a: "Ja. Das Dulce-Zifferblatt im Connect IQ Store zeigt deinen CGM-Glukosewert, Trendpfeil, Änderung und das Alter des Werts neben der Uhrzeit, auf Garmin-Uhren mit Connect IQ 3.1 oder neuer." },
        { q: "Kann ich mein Garmin-Zifferblatt behalten und trotzdem die Glukose sehen?", a: "Ja, auf Uhren, deren Zifferblätter Connect-IQ-Komplikationen unterstützen. Installiere die Dulce-Uhr-App und setze ihre Komplikation in einen Platz deines Garmin-Zifferblatts.", link: "garmin-watch" },
        { q: "Funktioniert das Dulce-Zifferblatt im Always-on-Modus?", a: "Ja. Auf AMOLED-Uhren hat es einen stromsparenden Always-on-Modus, der Uhrzeit und Zahl auf dunklem Bildschirm zeigt." },
        { q: "Kann ich Herzfrequenz oder Schritte auf dem Dulce-Zifferblatt zeigen?", a: "Ja. Das Zifferblatt hat zwei Datenplätze, die du in den Einstellungen des Zifferblatts in Garmin Connect auf Akku, Schritte, Herzfrequenz oder Aus stellen kannst." },
      ],
      fr: [
        { q: "Existe-t-il un cadran Garmin qui affiche la glycémie ?", a: "Oui. Le cadran Dulce du Connect IQ Store affiche ta glycémie, la flèche de tendance, la variation et l'ancienneté de la mesure à côté de l'heure, sur les montres Garmin avec Connect IQ 3.1 ou plus récent." },
        { q: "Puis-je garder mon cadran Garmin et voir quand même la glycémie ?", a: "Oui, sur les montres dont les cadrans acceptent les complications Connect IQ. Installe l'app montre Dulce et place sa complication dans un emplacement de ton cadran Garmin.", link: "garmin-watch" },
        { q: "Le cadran Dulce fonctionne-t-il en mode toujours actif ?", a: "Oui. Sur les montres AMOLED, il a un mode toujours actif basse consommation qui affiche l'heure et ton chiffre sur un écran sombre." },
        { q: "Puis-je afficher la fréquence cardiaque ou les pas sur le cadran Dulce ?", a: "Oui. Le cadran a deux emplacements de données que tu peux régler sur batterie, pas, fréquence cardiaque ou aucune dans les réglages du cadran, dans Garmin Connect." },
      ],
      it: [
        { q: "Esiste un quadrante Garmin che mostra la glicemia?", a: "Sì. Il quadrante Dulce nel Connect IQ Store mostra la glicemia del tuo CGM, la freccia di tendenza, la variazione e l'età della lettura accanto all'ora, sugli orologi Garmin con Connect IQ 3.1 o successivo." },
        { q: "Posso tenere il mio quadrante Garmin e vedere comunque la glicemia?", a: "Sì, sugli orologi i cui quadranti accettano le complicazioni Connect IQ. Installa l'app Dulce per l'orologio e metti la sua complicazione in uno spazio del tuo quadrante Garmin.", link: "garmin-watch" },
        { q: "Il quadrante Dulce funziona in modalità sempre attiva?", a: "Sì. Sugli orologi AMOLED ha una modalità sempre attiva a basso consumo che mostra l'ora e il tuo numero su uno schermo scuro." },
        { q: "Posso mostrare battito o passi sul quadrante Dulce?", a: "Sì. Il quadrante ha due spazi dati che puoi impostare su batteria, passi, frequenza cardiaca o nessuno nelle impostazioni del quadrante in Garmin Connect." },
      ],
    },
  },
  {
    id: "glucose-on-computer",
    category: "guide",
    author: "levan",
    datePublished: "2026-11-29",
    dateModified: "2026-12-23",
    slug: {
      es: "ver-glucosa-libre-dexcom-en-ordenador-mac-pc",
      en: "see-libre-dexcom-glucose-on-mac-or-pc",
      de: "libre-dexcom-glukose-am-pc-oder-mac-anzeigen",
      fr: "voir-glycemie-libre-dexcom-sur-ordinateur-mac-pc",
      it: "vedere-glicemia-libre-dexcom-su-pc-mac",
    },
    title: {
      es: "Cómo ver tu glucosa de Libre o Dexcom en el ordenador",
      en: "How to see your Libre or Dexcom glucose on a Mac or PC",
      de: "Libre- oder Dexcom-Glukose am Mac oder PC sehen",
      fr: "Voir sa glycémie Libre ou Dexcom sur Mac ou PC",
      it: "Come vedere la glicemia Libre o Dexcom su Mac o PC",
    },
    description: {
      es: "No hay app de LibreLinkUp ni de Dexcom Follow para Windows o Mac. Cómo ver tu glucosa en directo en Chrome, Edge o Brave, y qué muestran LibreView y Clarity.",
      en: "There's no LibreLinkUp or Dexcom Follow app for Windows or Mac. How to see your live glucose in Chrome, Edge or Brave, and what LibreView and Clarity show.",
      de: "Keine LibreLinkUp- oder Dexcom-Follow-App für Windows oder Mac? So siehst du deinen Live-Wert in Chrome, Edge oder Brave, und was LibreView und Clarity zeigen.",
      fr: "Pas d'app LibreLinkUp ni Dexcom Follow pour Windows ou Mac. Voir ta glycémie en direct dans Chrome, Edge ou Brave, et ce que montrent LibreView et Clarity.",
      it: "Nessuna app LibreLinkUp o Dexcom Follow per Windows o Mac: come vedere la glicemia in tempo reale in Chrome, Edge o Brave e cosa mostrano LibreView e Clarity.",
    },
    summary: {
      es: "No hay una app oficial de LibreLinkUp ni de Dexcom Follow para Windows o Mac, y LibreView y Dexcom Clarity son webs de informes, no un número en directo. Para ver tu lectura actual en el ordenador, añade la extensión de Dulce a Chrome, Edge o Brave y vincúlala con un código desde Dulce en tu iPhone, en Ajustes › Chrome en un ordenador. Muestra tu glucosa en la barra de herramientas, actualizada cada minuto, y necesita Dulce Pro (14 días de prueba gratis) o seguir a alguien que lo tenga.",
      en: "There is no official LibreLinkUp or Dexcom Follow app for Windows or Mac, and LibreView and Dexcom Clarity are report websites, not a live number. To see your current reading on a computer, add the Dulce extension to Chrome, Edge or Brave and link it with a code from Dulce on your iPhone, under Settings › Chrome on a computer. It shows your glucose on the toolbar, updated every minute, and needs Dulce Pro (14-day free trial) or following someone who has it.",
      de: "Eine offizielle LibreLinkUp- oder Dexcom-Follow-App für Windows oder Mac gibt es nicht, und LibreView und Dexcom Clarity sind Webseiten für Berichte, keine Live-Zahl. Um deinen aktuellen Wert am Computer zu sehen, fügst du die Dulce-Erweiterung zu Chrome, Edge oder Brave hinzu und verbindest sie mit einem Code aus Dulce auf deinem iPhone, unter Einstellungen › Chrome auf einem Computer. Sie zeigt deine Glukose in der Symbolleiste, jede Minute aktualisiert, und braucht Dulce Pro (14 Tage kostenlos testen) oder dass du jemandem folgst, der es hat.",
      fr: "Il n'existe pas d'app officielle LibreLinkUp ou Dexcom Follow pour Windows ou Mac, et LibreView et Dexcom Clarity sont des sites de rapports, pas un chiffre en direct. Pour voir ta mesure actuelle sur un ordinateur, ajoute l'extension Dulce à Chrome, Edge ou Brave et associe-la avec un code donné par Dulce sur ton iPhone, dans Réglages › Chrome sur un ordinateur. Elle affiche ta glycémie dans la barre d'outils, mise à jour toutes les minutes, et nécessite Dulce Pro (14 jours d'essai gratuit) ou de suivre quelqu'un qui l'a.",
      it: "Non esiste un'app ufficiale di LibreLinkUp o Dexcom Follow per Windows o Mac, e LibreView e Dexcom Clarity sono siti di report, non un numero in tempo reale. Per vedere la lettura attuale su un computer, aggiungi l'estensione Dulce a Chrome, Edge o Brave e collegala con un codice da Dulce sul tuo iPhone, in Impostazioni › Chrome su un computer. Mostra la tua glicemia nella barra degli strumenti, aggiornata ogni minuto, e richiede Dulce Pro (14 giorni di prova gratuita) oppure seguire qualcuno che lo ha.",
    },
    keywords: {
      es: ["dexcom follow pc", "dexcom follow en el ordenador", "librelinkup pc", "librelinkup windows", "libreview app escritorio", "ver glucosa en el ordenador", "freestyle libre en el ordenador"],
      en: ["dexcom follow pc", "dexcom follow on mac", "librelinkup pc", "librelinkup windows", "libreview desktop app", "glucose on computer", "cgm on laptop"],
      de: ["dexcom follow pc", "librelinkup pc", "librelinkup windows", "dexcom am mac", "libreview app pc", "glukose am computer anzeigen", "cgm am laptop"],
      fr: ["dexcom follow pc", "dexcom follow sur mac", "librelinkup pc", "librelinkup windows", "libreview application ordinateur", "glycémie sur ordinateur", "capteur glycémie sur pc"],
      it: ["dexcom follow per pc", "dexcom su mac", "librelinkup per pc", "librelinkup windows", "libreview app per pc", "glicemia sul computer", "vedere glicemia sul pc"],
    },
    image: "/guides/chrome/popup-reading.webp",
    imageAlt: {
      es: "La extensión de Dulce abierta en Chrome con 118 mg/dL, subiendo despacio, y una gráfica de 12 horas",
      en: "The Dulce extension open in Chrome showing 118 mg/dL, rising slowly, with a 12-hour chart",
      de: "Die Dulce-Erweiterung geöffnet in Chrome mit 118 mg/dL, langsam steigend, und einem 12-Stunden-Diagramm",
      fr: "L'extension Dulce ouverte dans Chrome affichant 118 mg/dL, en légère hausse, avec un graphique sur 12 heures",
      it: "L'estensione Dulce aperta in Chrome che mostra 118 mg/dL, in lieve aumento, con un grafico di 12 ore",
    },
    related: ["libreview", "garmin-watch", "dexcom-follow-alternative"],
    faq: {
      es: [
        { q: "¿Hay una app de LibreLinkUp para Windows o Mac?", a: "No. LibreLinkUp solo existe como app para el móvil. LibreView, la web de Abbott, muestra informes de días anteriores, no una lectura en directo. Para ver tu glucosa actual del Libre en el ordenador, puedes usar la extensión de Dulce para Chrome, Edge o Brave.", link: "libreview" },
        { q: "¿Puedo ver Dexcom Follow en el ordenador?", a: "Con una app de Dexcom no: Dexcom Follow funciona en el móvil y Dexcom Clarity muestra informes pasados. Dulce lee Dexcom Share y su extensión de Chrome muestra la lectura en directo en la barra de herramientas del ordenador, actualizada más o menos cada 5 minutos con Dexcom.", link: "dexcom-follow-alternative" },
        { q: "¿La extensión de Dulce funciona en Mac y en Windows?", a: "Sí. Funciona en cualquier ordenador con Chrome, Edge o Brave, incluidos los Mac y los PC con Windows." },
        { q: "¿La extensión me avisa de una bajada?", a: "No. Solo muestra el valor, porque un navegador puede suspenderse o cerrarse. Deja las alertas activadas en la app Dulce del móvil y mantén también las alarmas de tu sensor." },
        { q: "¿Necesito Dulce Pro?", a: "Sí, Chrome en un ordenador forma parte de Dulce Pro, que tiene 14 días de prueba gratis. Si sigues a alguien que tiene Dulce Pro, puedes vincular tu propio ordenador sin suscripción." },
      ],
      en: [
        { q: "Is there a LibreLinkUp app for Windows or Mac?", a: "No. LibreLinkUp is a phone app only. LibreView, Abbott's website, shows reports of past days, not a live reading. To see your current Libre glucose on a computer, you can use the Dulce extension for Chrome, Edge or Brave.", link: "libreview" },
        { q: "Can I see Dexcom Follow on my computer?", a: "Not with a Dexcom app: Dexcom Follow runs on phones and Dexcom Clarity shows past reports. Dulce reads Dexcom Share and its Chrome extension shows the live reading on your computer's toolbar, updated about every 5 minutes for Dexcom.", link: "dexcom-follow-alternative" },
        { q: "Does the Dulce extension work on a Mac and on Windows?", a: "Yes. It works on any computer that runs Chrome, Edge or Brave, including Macs and Windows PCs." },
        { q: "Will the extension alert me to a low?", a: "No. It only shows the value, because a browser can sleep or close. Keep alerts on in the Dulce app on your phone and keep your sensor's own alarms on." },
        { q: "Do I need Dulce Pro?", a: "Yes, Chrome on a computer is part of Dulce Pro, which has a 14-day free trial. If you follow someone who has Dulce Pro, you can link your own computer without a subscription." },
      ],
      de: [
        { q: "Gibt es eine LibreLinkUp-App für Windows oder Mac?", a: "Nein. LibreLinkUp gibt es nur als Handy-App. LibreView, Abbotts Webseite, zeigt Berichte vergangener Tage, keinen Live-Wert. Um deinen aktuellen Libre-Wert am Computer zu sehen, kannst du die Dulce-Erweiterung für Chrome, Edge oder Brave nutzen.", link: "libreview" },
        { q: "Kann ich Dexcom Follow auf meinem Computer sehen?", a: "Nicht mit einer Dexcom-App: Dexcom Follow läuft auf Handys, und Dexcom Clarity zeigt Berichte der Vergangenheit. Dulce liest Dexcom Share, und seine Chrome-Erweiterung zeigt den Live-Wert in der Symbolleiste deines Computers, bei Dexcom etwa alle 5 Minuten aktualisiert.", link: "dexcom-follow-alternative" },
        { q: "Funktioniert die Dulce-Erweiterung auf dem Mac und unter Windows?", a: "Ja. Sie läuft auf jedem Computer mit Chrome, Edge oder Brave, also auch auf Macs und Windows-PCs." },
        { q: "Warnt mich die Erweiterung bei einer Unterzuckerung?", a: "Nein. Sie zeigt nur den Wert an, weil ein Browser in den Ruhezustand gehen oder geschlossen werden kann. Lass die Warnungen in der Dulce-App auf deinem Handy an, und ebenso die Alarme deines Sensors." },
        { q: "Brauche ich Dulce Pro?", a: "Ja, Chrome auf einem Computer gehört zu Dulce Pro, das du 14 Tage kostenlos testen kannst. Wenn du jemandem folgst, der Dulce Pro hat, kannst du deinen eigenen Computer ohne Abo verbinden." },
      ],
      fr: [
        { q: "Existe-t-il une app LibreLinkUp pour Windows ou Mac ?", a: "Non. LibreLinkUp n'existe que sur téléphone. LibreView, le site d'Abbott, affiche des rapports des jours passés, pas une mesure en direct. Pour voir ta glycémie Libre actuelle sur un ordinateur, tu peux utiliser l'extension Dulce pour Chrome, Edge ou Brave.", link: "libreview" },
        { q: "Puis-je voir Dexcom Follow sur mon ordinateur ?", a: "Pas avec une app Dexcom : Dexcom Follow fonctionne sur téléphone et Dexcom Clarity affiche des rapports passés. Dulce lit Dexcom Share et son extension Chrome affiche la mesure en direct dans la barre d'outils de ton ordinateur, mise à jour environ toutes les 5 minutes pour Dexcom.", link: "dexcom-follow-alternative" },
        { q: "L'extension Dulce fonctionne-t-elle sur Mac et sur Windows ?", a: "Oui. Elle fonctionne sur tout ordinateur qui fait tourner Chrome, Edge ou Brave, y compris les Mac et les PC Windows." },
        { q: "L'extension m'alertera-t-elle en cas d'hypo ?", a: "Non. Elle affiche seulement la valeur, car un navigateur peut se mettre en veille ou se fermer. Garde les alertes activées dans l'app Dulce sur ton téléphone et garde aussi les alarmes de ton capteur." },
        { q: "Ai-je besoin de Dulce Pro ?", a: "Oui, Chrome sur un ordinateur fait partie de Dulce Pro, qui a 14 jours d'essai gratuit. Si tu suis quelqu'un qui a Dulce Pro, tu peux associer ton propre ordinateur sans abonnement." },
      ],
      it: [
        { q: "Esiste un'app LibreLinkUp per Windows o Mac?", a: "No. LibreLinkUp è solo un'app per telefono. LibreView, il sito di Abbott, mostra report dei giorni passati, non una lettura in tempo reale. Per vedere la glicemia attuale del tuo Libre su un computer puoi usare l'estensione Dulce per Chrome, Edge o Brave.", link: "libreview" },
        { q: "Posso vedere Dexcom Follow sul computer?", a: "Non con un'app Dexcom: Dexcom Follow funziona sui telefoni e Dexcom Clarity mostra report passati. Dulce legge Dexcom Share e la sua estensione per Chrome mostra la lettura in tempo reale nella barra degli strumenti del computer, aggiornata circa ogni 5 minuti per Dexcom.", link: "dexcom-follow-alternative" },
        { q: "L'estensione Dulce funziona su Mac e su Windows?", a: "Sì. Funziona su qualsiasi computer con Chrome, Edge o Brave, Mac e PC Windows compresi." },
        { q: "L'estensione mi avvisa in caso di ipoglicemia?", a: "No. Mostra solo il valore, perché un browser può andare in sospensione o chiudersi. Tieni attivi gli avvisi nell'app Dulce sul telefono e tieni attivi anche gli allarmi del tuo sensore." },
        { q: "Mi serve Dulce Pro?", a: "Sì, Chrome su un computer fa parte di Dulce Pro, che ha 14 giorni di prova gratuita. Se segui qualcuno che ha Dulce Pro, puoi collegare il tuo computer senza abbonamento." },
      ],
    },
  },
  {
    id: "wear-os-glucose",
    category: "guide",
    author: "levan",
    datePublished: "2026-12-08",
    dateModified: "2026-12-23",
    slug: {
      es: "libre-dexcom-glucosa-en-galaxy-watch-wear-os",
      en: "libre-dexcom-glucose-on-galaxy-watch-wear-os",
      de: "libre-dexcom-blutzucker-auf-galaxy-watch-wear-os",
      fr: "glycemie-libre-dexcom-galaxy-watch-wear-os",
      it: "glicemia-libre-dexcom-su-galaxy-watch-wear-os",
      fi: "libre-galaxy-watch-wear-os",
      nb: "libre-dexcom-galaxy-watch-wear-os",
      nl: "libre-3-galaxy-watch-wear-os",
      sv: "libre-dexcom-galaxy-watch-wear-os",
    },
    title: {
      es: "Glucosa del Libre o Dexcom en Galaxy Watch y Pixel Watch",
      en: "How to see Libre or Dexcom glucose on a Galaxy Watch or Pixel Watch",
      de: "Libre oder Dexcom auf der Galaxy Watch oder Pixel Watch sehen",
      fr: "Glycémie Libre ou Dexcom sur Galaxy Watch et Pixel Watch",
      it: "Glicemia Libre o Dexcom su Galaxy Watch e Pixel Watch: come fare",
      fi: "Libre ja Dexcom Galaxy Watchissa tai Pixel Watchissa",
      nb: "Libre 3 og Dexcom på Galaxy Watch og Pixel Watch",
      nl: "Libre 3 of Dexcom op Galaxy Watch en Pixel Watch zien",
      sv: "Libre 3 på Galaxy Watch och Pixel Watch, även Dexcom",
    },
    description: {
      es: "La app del Libre para reloj solo funciona con Apple Watch. Cómo ver tu Libre 3, Dexcom, CareLink o Nightscout en un Galaxy Watch, Pixel Watch u otro Wear OS.",
      en: "Abbott's Libre watch app is Apple Watch only. How to see Libre 3, Dexcom, CareLink or Nightscout glucose on a Galaxy Watch, Pixel Watch or other Wear OS watch.",
      de: "Abbotts Libre-App für die Uhr gibt es nur für die Apple Watch. So siehst du Libre 3, Dexcom, CareLink oder Nightscout auf Galaxy Watch, Pixel Watch und Wear OS.",
      fr: "L'app montre Libre d'Abbott est réservée à l'Apple Watch. Affiche ta glycémie Libre 3, Dexcom, CareLink ou Nightscout sur une Galaxy Watch ou une Pixel Watch.",
      it: "L'app Libre di Abbott per l'orologio è solo per Apple Watch. Come vedere la glicemia di Libre 3, Dexcom, CareLink o Nightscout su Galaxy Watch e Wear OS.",
      fi: "Abbottin Libre-kellosovellus on vain Apple Watchille. Näin näet Libre 3-, Dexcom- tai CareLink-glukoosisi Galaxy Watchissa tai muussa Wear OS -kellossa.",
      nb: "Abbotts Libre-app for klokke virker bare med Apple Watch. Slik ser du glukosen fra Libre 3, Dexcom, CareLink eller Nightscout på Galaxy Watch og Pixel Watch.",
      nl: "De Libre-app van Abbott werkt alleen met de Apple Watch. Zo zie je je Libre 3, Dexcom, CareLink of Nightscout op een Galaxy Watch of Pixel Watch.",
      sv: "Abbotts klockapp för Libre finns bara för Apple Watch. Så ser du Libre 3, Dexcom, CareLink eller Nightscout på Galaxy Watch, Pixel Watch och Wear OS.",
    },
    summary: {
      es: "La app de Abbott para el reloj solo funciona por ahora con el Apple Watch, así que un FreeStyle Libre no aparece por sí solo en un Galaxy Watch o un Pixel Watch. La app de Dulce para Wear OS muestra tu glucosa de Libre, Dexcom, CareLink o Nightscout en una app, una tarjeta y una complicación de la esfera en cualquier reloj con Wear OS 3 o posterior, incluidos el Galaxy Watch 4 y posteriores y todos los Pixel Watch. Necesitas Dulce en un móvil Android y Dulce Pro (14 días de prueba gratis).",
      en: "Abbott's Libre watch app currently works only with Apple Watch, so a FreeStyle Libre doesn't show on a Galaxy Watch or Pixel Watch by itself. Dulce's Wear OS app shows your Libre, Dexcom, CareLink or Nightscout glucose in an app, a tile and a watch-face complication on any Wear OS 3+ watch, including Galaxy Watch 4 and later and every Pixel Watch. It needs Dulce on an Android phone and Dulce Pro (14-day free trial).",
      de: "Abbotts Libre-App für die Uhr funktioniert derzeit nur mit der Apple Watch, deshalb erscheint ein FreeStyle Libre nicht von allein auf einer Galaxy Watch oder Pixel Watch. Die Wear-OS-App von Dulce zeigt deinen Glukosewert von Libre, Dexcom, CareLink oder Nightscout in einer App, einer Kachel und einer Komplikation auf dem Zifferblatt, auf jeder Uhr mit Wear OS 3 oder neuer, darunter die Galaxy Watch 4 und neuer und jede Pixel Watch. Du brauchst Dulce auf einem Android-Handy und Dulce Pro (14 Tage kostenlos testen).",
      fr: "L'app montre Libre d'Abbott ne fonctionne pour l'instant qu'avec l'Apple Watch : un FreeStyle Libre ne s'affiche donc pas tout seul sur une Galaxy Watch ou une Pixel Watch. L'app Wear OS de Dulce affiche ta glycémie Libre, Dexcom, CareLink ou Nightscout dans une app, une tuile et une complication de cadran sur toute montre Wear OS 3 ou plus récent, dont la Galaxy Watch 4 et les suivantes et toutes les Pixel Watch. Il te faut Dulce sur un téléphone Android et Dulce Pro (14 jours d'essai gratuit).",
      it: "L'app Libre di Abbott per l'orologio oggi funziona solo con Apple Watch, quindi un FreeStyle Libre non compare da solo su un Galaxy Watch o un Pixel Watch. L'app Wear OS di Dulce mostra la glicemia di Libre, Dexcom, CareLink o Nightscout in un'app, in un riquadro e in una complicazione del quadrante su qualsiasi orologio con Wear OS 3 o successivo, compresi i Galaxy Watch 4 e successivi e tutti i Pixel Watch. Richiede Dulce su un telefono Android e Dulce Pro (14 giorni di prova gratuita).",
      fi: "Abbottin Libre-kellosovellus toimii tällä hetkellä vain Apple Watchissa, joten FreeStyle Libre ei näy Galaxy Watchissa tai Pixel Watchissa itsestään. Dulcen Wear OS -sovellus näyttää Libre-, Dexcom-, CareLink- tai Nightscout-glukoosisi sovelluksessa, kaakelissa ja kellotaulun komplikaatiossa kelloissa, joissa on Wear OS 3 tai uudempi, kuten Galaxy Watch 4 ja uudemmat sekä kaikki Pixel Watchit. Tarvitset Dulcen Android-puhelimeen ja Dulce Pron (14 päivän ilmainen kokeilu).",
      nb: "Abbotts Libre-app for klokke virker foreløpig bare med Apple Watch, så en FreeStyle Libre vises ikke av seg selv på Galaxy Watch eller Pixel Watch. Dulces Wear OS-app viser glukosen fra Libre, Dexcom, CareLink eller Nightscout i en app, en flis og en komplikasjon på urskiven på alle klokker med Wear OS 3 eller nyere, også Galaxy Watch 4 og senere og alle Pixel Watch. Du trenger Dulce på en Android-telefon og Dulce Pro (14 dagers gratis prøveperiode).",
      nl: "De Libre-app voor het horloge van Abbott werkt nu alleen met de Apple Watch, dus een FreeStyle Libre verschijnt niet vanzelf op een Galaxy Watch of Pixel Watch. De Wear OS-app van Dulce toont je glucose van Libre, Dexcom, CareLink of Nightscout in een app, een tegel en een complicatie op elk horloge met Wear OS 3 of nieuwer, ook de Galaxy Watch 4 en later en elke Pixel Watch. Je hebt er Dulce op een Android-telefoon en Dulce Pro voor nodig (14 dagen gratis te proberen).",
      sv: "Abbotts klockapp för Libre fungerar just nu bara med Apple Watch, så en FreeStyle Libre visas inte av sig själv på en Galaxy Watch eller Pixel Watch. Dulces app för Wear OS visar din glukos från Libre, Dexcom, CareLink eller Nightscout i en app, en ruta och en komplikation på alla klockor med Wear OS 3 eller senare, även Galaxy Watch 4 och senare och alla Pixel Watch. Du behöver Dulce på en Android-telefon och Dulce Pro (14 dagars gratis provperiod).",
    },
    keywords: {
      es: ["libre 3 reloj samsung", "libre 3 galaxy watch", "freestyle libre en reloj android", "dexcom galaxy watch", "libre 3 pixel watch", "libre 3 wear os", "glucosa en reloj wear os"],
      en: ["libre 3 galaxy watch", "freestyle libre samsung watch", "dexcom galaxy watch", "libre 3 pixel watch", "libre 3 wear os", "dexcom wear os", "wear os cgm"],
      de: ["libre 3 galaxy watch", "freestyle libre samsung uhr", "dexcom galaxy watch", "libre 3 pixel watch", "libre 3 wear os", "blutzucker galaxy watch", "dexcom wear os"],
      fr: ["libre 3 galaxy watch", "freestyle libre montre samsung", "dexcom galaxy watch", "libre 3 pixel watch", "freestyle libre wear os", "glycémie montre wear os", "dexcom montre android"],
      it: ["libre 3 galaxy watch", "freestyle libre smartwatch", "freestyle libre samsung watch", "dexcom galaxy watch", "libre 3 pixel watch", "glicemia su smartwatch android", "libre 3 wear os"],
      fi: ["libre galaxy watch", "libre 3 galaxy watch", "freestyle libre samsung kello", "dexcom galaxy watch", "libre 3 pixel watch", "libre wear os", "verensokeri älykello android"],
      nb: ["libre 3 galaxy watch", "freestyle libre samsung klokke", "dexcom galaxy watch", "libre 3 pixel watch", "blodsukker på smartklokke", "libre 3 wear os", "dexcom wear os"],
      nl: ["libre 3 galaxy watch", "freestyle libre samsung horloge", "dexcom galaxy watch", "libre 3 pixel watch", "libre 3 wear os", "glucose op smartwatch android", "dexcom wear os"],
      sv: ["libre 3 galaxy watch", "freestyle libre samsung klocka", "dexcom galaxy watch", "libre 3 pixel watch", "libre wear os", "dexcom wear os", "blodsocker på klockan android"],
    },
    image: "/guides/wear-os/store-wrist.webp",
    imageAlt: {
      es: "Tres relojes Wear OS con la app y la tarjeta de Dulce: glucosa de 4,6 bajando despacio y una gráfica de 3 horas",
      en: "Three Wear OS watches showing the Dulce app and tile with glucose 4.6 falling slowly and a 3-hour chart",
      de: "Drei Wear-OS-Uhren mit der Dulce-App und der Kachel: Glukose 4,6, langsam fallend, und ein 3-Stunden-Verlauf",
      fr: "Trois montres Wear OS avec l'app et la tuile Dulce : glycémie 4,6 en baisse lente et un graphique sur 3 heures",
      it: "Tre orologi Wear OS con l'app e il riquadro di Dulce: glicemia 4,6 in lenta discesa e un grafico di 3 ore",
      fi: "Kolme Wear OS -kelloa, joissa näkyy Dulcen sovellus ja kaakeli, hitaasti laskeva glukoosi 4,6 ja 3 tunnin käyrä",
      nb: "Tre Wear OS-klokker med Dulce-appen og flisen som viser glukose 4,6 som faller sakte og en graf over 3 timer",
      nl: "Drie Wear OS-horloges met de app en de tegel van Dulce, glucose 4,6 langzaam dalend en een grafiek van 3 uur",
      sv: "Tre Wear OS-klockor med Dulces app och ruta som visar glukos 4,6 som sjunker långsamt och ett diagram över 3 timmar",
    },
    related: ["android-glucose-widget", "garmin-watch", "librelinkup-not-working"],
    faq: {
      es: [
        { q: "¿Puedo ver mi FreeStyle Libre 3 en un Samsung Galaxy Watch?", a: "Sí, con una app que lea LibreLinkUp. La app de Abbott para el reloj solo funciona de momento con el Apple Watch. Dulce muestra tus lecturas del Libre en el Galaxy Watch 4 y posteriores con su app para Wear OS, su tarjeta y su complicación." },
        { q: "¿Qué relojes son compatibles con la app de Dulce para Wear OS?", a: "Los relojes con Wear OS 3 o posterior: Samsung Galaxy Watch 4 y posteriores, todos los Google Pixel Watch y otros relojes con Wear OS 3 o posterior. Los Galaxy antiguos con Tizen, como el Galaxy Watch 3 y el Active 2, no son compatibles." },
        { q: "¿Funciona con un iPhone?", a: "No. Los relojes Wear OS se emparejan con móviles Android, y la app de Dulce para el reloj recibe las lecturas de Dulce en ese móvil. Con un iPhone, Dulce funciona en el Apple Watch y en relojes Garmin.", link: "apple-watch" },
        { q: "¿El sensor Libre se conecta directamente al reloj?", a: "No. El sensor se comunica con la app de Libre de tu móvil, que comparte las lecturas con LibreLinkUp. Dulce las lee de ahí y las manda al reloj.", link: "librelinkup-not-working" },
        { q: "¿Necesito Dulce Pro?", a: "Sí. La app para Wear OS forma parte de Dulce Pro, que tiene 14 días de prueba gratis. Los widgets de la pantalla de inicio del móvil son gratis.", link: "android-glucose-widget" },
      ],
      en: [
        { q: "Can I see my FreeStyle Libre 3 on a Samsung Galaxy Watch?", a: "Yes, with an app that reads LibreLinkUp. Abbott's Libre watch app works only with Apple Watch for now. Dulce shows your Libre readings on Galaxy Watch 4 and later through its Wear OS app, tile and complication." },
        { q: "Which watches does Dulce's Wear OS app support?", a: "Watches with Wear OS 3 or later: Samsung Galaxy Watch 4 and newer, every Google Pixel Watch, and other Wear OS 3+ watches. Older Galaxy watches with Tizen, such as the Galaxy Watch 3 and Active 2, aren't supported." },
        { q: "Does it work with an iPhone?", a: "No. Wear OS watches pair with Android phones, and Dulce's watch app gets its readings from Dulce on that phone. With an iPhone, Dulce works on Apple Watch and Garmin watches.", link: "apple-watch" },
        { q: "Does the Libre sensor connect straight to the watch?", a: "No. The sensor talks to your phone's Libre app, which shares readings to LibreLinkUp. Dulce reads them from there and sends them to the watch.", link: "librelinkup-not-working" },
        { q: "Do I need Dulce Pro?", a: "Yes. The Wear OS app is part of Dulce Pro, which has a 14-day free trial. Home screen widgets on the phone are free.", link: "android-glucose-widget" },
      ],
      de: [
        { q: "Kann ich meinen FreeStyle Libre 3 auf einer Samsung Galaxy Watch sehen?", a: "Ja, mit einer App, die LibreLinkUp liest. Abbotts Libre-App für die Uhr funktioniert bisher nur mit der Apple Watch. Dulce zeigt deine Libre-Werte auf der Galaxy Watch 4 und neuer, über seine Wear-OS-App, die Kachel und die Komplikation." },
        { q: "Welche Uhren unterstützt die Wear-OS-App von Dulce?", a: "Uhren mit Wear OS 3 oder neuer: Samsung Galaxy Watch 4 und neuer, jede Google Pixel Watch und andere Uhren mit Wear OS 3 oder neuer. Ältere Galaxy-Uhren mit Tizen, etwa die Galaxy Watch 3 und die Active 2, werden nicht unterstützt." },
        { q: "Funktioniert das mit einem iPhone?", a: "Nein. Wear-OS-Uhren werden mit Android-Handys gekoppelt, und die Uhr-App von Dulce bekommt ihre Werte von Dulce auf diesem Handy. Mit einem iPhone läuft Dulce auf der Apple Watch und auf Garmin-Uhren.", link: "apple-watch" },
        { q: "Verbindet sich der Libre-Sensor direkt mit der Uhr?", a: "Nein. Der Sensor spricht mit der Libre-App auf deinem Handy, und die teilt die Werte mit LibreLinkUp. Dulce liest sie dort und schickt sie an die Uhr.", link: "librelinkup-not-working" },
        { q: "Brauche ich Dulce Pro?", a: "Ja. Die Wear-OS-App gehört zu Dulce Pro, das du 14 Tage kostenlos testen kannst. Die Widgets für den Startbildschirm auf dem Handy sind kostenlos.", link: "android-glucose-widget" },
      ],
      fr: [
        { q: "Puis-je voir mon FreeStyle Libre 3 sur une Samsung Galaxy Watch ?", a: "Oui, avec une app qui lit LibreLinkUp. L'app montre Libre d'Abbott ne fonctionne pour l'instant qu'avec l'Apple Watch. Dulce affiche tes mesures Libre sur la Galaxy Watch 4 et les suivantes, avec son app Wear OS, sa tuile et sa complication." },
        { q: "Quelles montres l'app Wear OS de Dulce prend-elle en charge ?", a: "Les montres sous Wear OS 3 ou plus récent : la Samsung Galaxy Watch 4 et les suivantes, toutes les Google Pixel Watch et les autres montres Wear OS 3 ou plus récent. Les anciennes Galaxy sous Tizen, comme la Galaxy Watch 3 et l'Active 2, ne sont pas prises en charge." },
        { q: "Est-ce que ça marche avec un iPhone ?", a: "Non. Les montres Wear OS se jumellent avec des téléphones Android, et l'app montre de Dulce reçoit ses mesures de Dulce sur ce téléphone. Avec un iPhone, Dulce fonctionne sur l'Apple Watch et les montres Garmin.", link: "apple-watch" },
        { q: "Le capteur Libre se connecte-t-il directement à la montre ?", a: "Non. Le capteur communique avec l'app Libre de ton téléphone, qui partage les mesures avec LibreLinkUp. Dulce les lit là-bas et les envoie à la montre.", link: "librelinkup-not-working" },
        { q: "Ai-je besoin de Dulce Pro ?", a: "Oui. L'app Wear OS fait partie de Dulce Pro, qui a 14 jours d'essai gratuit. Les widgets de l'écran d'accueil du téléphone sont gratuits.", link: "android-glucose-widget" },
      ],
      it: [
        { q: "Posso vedere il mio FreeStyle Libre 3 su un Samsung Galaxy Watch?", a: "Sì, con un'app che legge LibreLinkUp. L'app Libre di Abbott per l'orologio per ora funziona solo con Apple Watch. Dulce mostra le letture del tuo Libre sui Galaxy Watch 4 e successivi con la sua app Wear OS, il riquadro e la complicazione." },
        { q: "Quali orologi supporta l'app Wear OS di Dulce?", a: "Gli orologi con Wear OS 3 o successivo: Samsung Galaxy Watch 4 e più recenti, tutti i Google Pixel Watch e altri orologi con Wear OS 3 o successivo. I Galaxy più vecchi con Tizen, come il Galaxy Watch 3 e l'Active 2, non sono supportati." },
        { q: "Funziona con l'iPhone?", a: "No. Gli orologi Wear OS si abbinano ai telefoni Android, e l'app di Dulce per l'orologio riceve le letture da Dulce su quel telefono. Con un iPhone, Dulce funziona su Apple Watch e sugli orologi Garmin.", link: "apple-watch" },
        { q: "Il sensore Libre si collega direttamente all'orologio?", a: "No. Il sensore comunica con l'app Libre sul telefono, che condivide le letture con LibreLinkUp. Dulce le legge da lì e le invia all'orologio.", link: "librelinkup-not-working" },
        { q: "Mi serve Dulce Pro?", a: "Sì. L'app per Wear OS fa parte di Dulce Pro, che ha 14 giorni di prova gratuita. I widget nella schermata Home del telefono sono gratuiti.", link: "android-glucose-widget" },
      ],
      fi: [
        { q: "Näkyykö FreeStyle Libre 3 Samsung Galaxy Watchissa?", a: "Kyllä, sovelluksella, joka lukee LibreLinkUpia. Abbottin Libre-kellosovellus toimii toistaiseksi vain Apple Watchissa. Dulce näyttää Libre-lukemasi Galaxy Watch 4:ssä ja uudemmissa Wear OS -sovelluksessa, kaakelissa ja komplikaatiossa." },
        { q: "Mitä kelloja Dulcen Wear OS -sovellus tukee?", a: "Kelloja, joissa on Wear OS 3 tai uudempi: Samsung Galaxy Watch 4 ja uudemmat, kaikki Google Pixel Watchit ja muut Wear OS 3 -kellot tai uudemmat. Vanhempia Tizen-kelloja, kuten Galaxy Watch 3 ja Active 2, ei tueta." },
        { q: "Toimiiko se iPhonen kanssa?", a: "Ei. Wear OS -kellot yhdistetään Android-puhelimeen, ja Dulcen kellosovellus saa lukemansa sen puhelimen Dulcesta. iPhonen kanssa Dulce toimii Apple Watchissa ja Garmin-kelloissa.", link: "apple-watch" },
        { q: "Yhdistyykö Libre-sensori suoraan kelloon?", a: "Ei. Sensori on yhteydessä puhelimesi Libre-sovellukseen, joka jakaa lukemat LibreLinkUpiin. Dulce lukee ne sieltä ja lähettää ne kelloon.", link: "librelinkup-not-working" },
        { q: "Tarvitsenko Dulce Pron?", a: "Kyllä. Wear OS -sovellus kuuluu Dulce Prohon, jossa on 14 päivän ilmainen kokeilu. Puhelimen aloitusnäytön widgetit ovat ilmaisia.", link: "android-glucose-widget" },
      ],
      nb: [
        { q: "Kan jeg se FreeStyle Libre 3 på en Samsung Galaxy Watch?", a: "Ja, med en app som leser LibreLinkUp. Abbotts Libre-app for klokke virker foreløpig bare med Apple Watch. Dulce viser Libre-målingene dine på Galaxy Watch 4 og senere med Wear OS-appen, flisen og komplikasjonen." },
        { q: "Hvilke klokker støtter Dulces Wear OS-app?", a: "Klokker med Wear OS 3 eller nyere: Samsung Galaxy Watch 4 og senere, alle Google Pixel Watch og andre klokker med Wear OS 3 eller nyere. Eldre Galaxy-klokker med Tizen, som Galaxy Watch 3 og Active 2, støttes ikke." },
        { q: "Virker det med iPhone?", a: "Nei. Wear OS-klokker kobles til Android-telefoner, og Dulces klokkeapp får målingene fra Dulce på den telefonen. Med iPhone virker Dulce på Apple Watch og Garmin-klokker.", link: "apple-watch" },
        { q: "Kobler Libre-sensoren seg rett til klokken?", a: "Nei. Sensoren snakker med Libre-appen på telefonen, som deler målingene med LibreLinkUp. Dulce leser dem derfra og sender dem til klokken.", link: "librelinkup-not-working" },
        { q: "Trenger jeg Dulce Pro?", a: "Ja. Wear OS-appen er en del av Dulce Pro, som har en gratis prøveperiode på 14 dager. Widgetene på startskjermen på telefonen er gratis.", link: "android-glucose-widget" },
      ],
      nl: [
        { q: "Kan ik mijn FreeStyle Libre 3 op een Samsung Galaxy Watch zien?", a: "Ja, met een app die LibreLinkUp leest. De Libre-app voor het horloge van Abbott werkt voorlopig alleen met de Apple Watch. Dulce toont je Libre-metingen op de Galaxy Watch 4 en later met een Wear OS-app, een tegel en een complicatie." },
        { q: "Welke horloges ondersteunt de Wear OS-app van Dulce?", a: "Horloges met Wear OS 3 of nieuwer: de Samsung Galaxy Watch 4 en later, elke Google Pixel Watch en andere horloges met Wear OS 3 of nieuwer. Oudere Galaxy-horloges met Tizen, zoals de Galaxy Watch 3 en Active 2, worden niet ondersteund." },
        { q: "Werkt het met een iPhone?", a: "Nee. Horloges met Wear OS koppel je met een Android-telefoon, en de horloge-app van Dulce krijgt de metingen van Dulce op die telefoon. Met een iPhone werkt Dulce op de Apple Watch en op Garmin-horloges.", link: "apple-watch" },
        { q: "Maakt de Libre-sensor rechtstreeks verbinding met het horloge?", a: "Nee. De sensor praat met de Libre-app op je telefoon, en die deelt de metingen met LibreLinkUp. Dulce leest ze daar en stuurt ze naar het horloge.", link: "librelinkup-not-working" },
        { q: "Heb ik Dulce Pro nodig?", a: "Ja. De Wear OS-app is onderdeel van Dulce Pro, dat je 14 dagen gratis kunt proberen. De widgets op het startscherm van je telefoon zijn gratis.", link: "android-glucose-widget" },
      ],
      sv: [
        { q: "Kan jag se min FreeStyle Libre 3 på en Samsung Galaxy Watch?", a: "Ja, med en app som läser LibreLinkUp. Abbotts klockapp för Libre fungerar än så länge bara med Apple Watch. Dulce visar dina Libre-värden på Galaxy Watch 4 och senare med sin app, ruta och komplikation för Wear OS." },
        { q: "Vilka klockor stöder Dulces app för Wear OS?", a: "Klockor med Wear OS 3 eller senare: Samsung Galaxy Watch 4 och nyare, alla Google Pixel Watch och andra klockor med Wear OS 3 eller senare. Äldre Galaxy-klockor med Tizen, som Galaxy Watch 3 och Active 2, stöds inte." },
        { q: "Fungerar det med en iPhone?", a: "Nej. Klockor med Wear OS parkopplas med Android-telefoner, och Dulces klockapp får sina mätvärden från Dulce på den telefonen. Med en iPhone fungerar Dulce på Apple Watch och Garmin-klockor.", link: "apple-watch" },
        { q: "Ansluter Libre-sensorn direkt till klockan?", a: "Nej. Sensorn pratar med Libre-appen på telefonen, som delar mätvärdena till LibreLinkUp. Dulce läser dem därifrån och skickar dem till klockan.", link: "librelinkup-not-working" },
        { q: "Behöver jag Dulce Pro?", a: "Ja. Appen för Wear OS ingår i Dulce Pro, som har 14 dagars gratis provperiod. Widgetarna på telefonens hemskärm är gratis.", link: "android-glucose-widget" },
      ],
    },
  },
  {
    id: "android-glucose-widget",
    category: "guide",
    author: "levan",
    datePublished: "2026-12-08",
    dateModified: "2026-12-23",
    slug: {
      es: "widget-libre-dexcom-glucosa-android",
      en: "libre-dexcom-glucose-widget-for-android",
      de: "libre-dexcom-widget-fuer-android",
      fr: "widget-glycemie-libre-dexcom-android",
      it: "widget-glicemia-android-libre-dexcom",
      fi: "libre-dexcom-widget-android",
      nb: "libre-dexcom-widget-android",
      nl: "libre-dexcom-widget-android",
      sv: "libre-dexcom-widget-android",
    },
    title: {
      es: "Widget Libre y Dexcom para Android y la pantalla de bloqueo",
      en: "Dexcom and Libre 3 widget for Android and lock screen",
      de: "Libre- und Dexcom-Widget für Android und den Sperrbildschirm",
      fr: "Widget glycémie Libre et Dexcom pour Android et écran verrouillé",
      it: "Libre e Dexcom: widget glicemia Android e schermata di blocco",
      fi: "Libre-widget Androidille: glukoosi myös lukitusnäytölle",
      nb: "Libre- og Dexcom-widget for Android og låseskjermen",
      nl: "Libre 3 en Dexcom widget voor Android en vergrendelscherm",
      sv: "Libre widget för Android: blodsocker på låsskärmen",
    },
    description: {
      es: "Pon tu glucosa de Libre 3, Dexcom, CareLink o Nightscout en un widget de Android, en la pantalla de bloqueo y junto a la hora. Qué es gratis y cómo activarlo.",
      en: "Put your Libre 3, Dexcom, CareLink or Nightscout glucose in an Android home screen widget, on the lock screen and next to the clock. What's free and how to set it up.",
      de: "Dein Wert von Libre 3, Dexcom, CareLink oder Nightscout als Android-Widget, auf dem Sperrbildschirm und neben der Uhrzeit. Was gratis ist und wie es geht.",
      fr: "Ta glycémie Libre 3, Dexcom, CareLink ou Nightscout dans un widget Android, sur l'écran verrouillé et à côté de l'heure. Ce qui est gratuit et comment faire.",
      it: "Metti la glicemia di Libre 3, Dexcom, CareLink o Nightscout in un widget Android, sulla schermata di blocco e accanto all'ora. Cosa è gratis e come si attiva.",
      fi: "Tuo Libre 3-, Dexcom-, CareLink- tai Nightscout-glukoosisi Androidin widgettiin, lukitusnäytölle ja kellonajan viereen. Mikä on ilmaista ja miten se tehdään.",
      nb: "Få glukosen fra Libre 3, Dexcom, CareLink eller Nightscout i en widget på Android, på låseskjermen og ved klokken. Slik gjør du det, og dette er gratis.",
      nl: "Zet je glucose van Libre 3, Dexcom, CareLink of Nightscout in een Android-widget, op het vergrendelscherm en naast de klok. Wat gratis is en hoe het werkt.",
      sv: "Se blodsockret från Libre 3, Dexcom, CareLink eller Nightscout i en Android-widget, på låsskärmen och bredvid klockan. Vad som är gratis och hur du gör.",
    },
    summary: {
      es: "Para ver tu glucosa del Libre o Dexcom en Android sin abrir ninguna app, añade a tu pantalla de inicio el widget gratuito Glucosa o Gráfico de glucosa de Dulce. Con Dulce Pro, la notificación en vivo también deja tu lectura en la pantalla de bloqueo y, en los móviles con Android 16 que lo admiten (no en Samsung), en un chip en la barra de estado junto a la hora. Funciona con el FreeStyle Libre a través de LibreLinkUp, con Dexcom Share, con Medtronic CareLink y con Nightscout.",
      en: "To see your Libre or Dexcom glucose without opening an app on Android, add Dulce's free Glucose or Glucose chart widget to your home screen. With Dulce Pro, the live notification also keeps your reading on the lock screen and, on Android 16 phones that support it (not Samsung), in a status bar chip next to the clock. It works with FreeStyle Libre through LibreLinkUp, Dexcom Share, Medtronic CareLink and Nightscout.",
      de: "Um deinen Libre- oder Dexcom-Wert auf Android zu sehen, ohne eine App zu öffnen, füge das kostenlose Dulce-Widget Glukose oder Glukose-Diagramm zu deinem Startbildschirm hinzu. Mit Dulce Pro hält die Live-Benachrichtigung deinen Wert außerdem auf dem Sperrbildschirm und, auf Handys mit Android 16, die das unterstützen (nicht Samsung), in einem Chip in der Statusleiste neben der Uhrzeit. Das funktioniert mit FreeStyle Libre über LibreLinkUp, Dexcom Share, Medtronic CareLink und Nightscout.",
      fr: "Pour voir ta glycémie Libre ou Dexcom sans ouvrir d'app sur Android, ajoute le widget gratuit Glycémie ou Graphique de glycémie de Dulce à ton écran d'accueil. Avec Dulce Pro, la notification en direct garde aussi ta mesure sur l'écran verrouillé et, sur les téléphones Android 16 compatibles (pas Samsung), dans une puce de la barre d'état, à côté de l'heure. Ça fonctionne avec le FreeStyle Libre via LibreLinkUp, Dexcom Share, Medtronic CareLink et Nightscout.",
      it: "Per vedere la glicemia di Libre o Dexcom su Android senza aprire un'app, aggiungi alla schermata Home il widget gratuito Glicemia o Grafico glicemia di Dulce. Con Dulce Pro, la notifica in tempo reale tiene la lettura anche sulla schermata di blocco e, sui telefoni con Android 16 che lo supportano (non Samsung), in un chip nella barra di stato accanto all'ora. Funziona con FreeStyle Libre tramite LibreLinkUp, Dexcom Share, Medtronic CareLink e Nightscout.",
      fi: "Jos haluat nähdä Libre- tai Dexcom-glukoosisi Androidissa avaamatta sovellusta, lisää aloitusnäytölle Dulcen ilmainen Glukoosi- tai Glukoosikaavio-widget. Dulce Prolla live-ilmoitus pitää lukemasi myös lukitusnäytöllä ja sitä tukevissa Android 16 -puhelimissa (ei Samsung) tilapalkin sirussa kellonajan vieressä. Se toimii FreeStyle Libren kanssa LibreLinkUpin kautta sekä Dexcom Sharen, Medtronic CareLinkin ja Nightscoutin kanssa.",
      nb: "Vil du se glukosen fra Libre eller Dexcom på Android uten å åpne en app, legger du Dulces gratis widget Glukose eller Glukosegraf på startskjermen. Med Dulce Pro holder live-varselet også målingen på låseskjermen og, på telefoner med Android 16 som støtter det (ikke Samsung), i en brikke i statuslinjen ved siden av klokken. Det virker med FreeStyle Libre via LibreLinkUp, Dexcom Share, Medtronic CareLink og Nightscout.",
      nl: "Wil je op Android je Libre- of Dexcom-glucose zien zonder een app te openen, voeg dan de gratis widget Glucose of Glucosegrafiek van Dulce toe aan je startscherm. Met Dulce Pro houdt de live-melding je meting ook op het vergrendelscherm en, op telefoons met Android 16 die het ondersteunen (niet Samsung), in een statusbalkchip naast de klok. Het werkt met FreeStyle Libre via LibreLinkUp, Dexcom Share, Medtronic CareLink en Nightscout.",
      sv: "För att se din glukos från Libre eller Dexcom på Android utan att öppna en app lägger du till Dulces gratis widget Glukos eller Glukosdiagram på hemskärmen. Med Dulce Pro visar live-notisen också värdet på låsskärmen och, på telefoner med Android 16 som stöder det (inte Samsung), i ett statusfältschip bredvid klockan. Det fungerar med FreeStyle Libre via LibreLinkUp, Dexcom Share, Medtronic CareLink och Nightscout.",
    },
    keywords: {
      es: ["widget libre android", "widget libre 3 android", "widget dexcom android", "librelinkup widget android", "glucosa en pantalla de bloqueo android", "widget libre 3 plus android"],
      en: ["libre 3 widget android", "dexcom widget android", "librelinkup widget android", "freestyle libre widget android", "dexcom on lock screen android", "libre 3 plus widget android"],
      de: ["freestyle libre widget android", "libre 3 widget android", "dexcom widget android", "librelinkup widget android", "blutzucker sperrbildschirm android", "libre 3 plus widget android"],
      fr: ["widget glycémie android", "widget libre 3 android", "widget dexcom android", "widget freestyle libre android", "librelinkup widget android", "glycémie écran verrouillé android", "widget libre 3 plus android"],
      it: ["widget glicemia android", "libre 3 widget android", "dexcom widget android", "librelinkup widget android", "freestyle libre widget android", "glicemia schermata di blocco android", "libre 3 plus widget android"],
      fi: ["libre widget android", "libre 3 widget android", "dexcom widget android", "librelinkup widget android", "verensokeri widget android", "dexcom lukitusnäyttö android", "libre 3 plus widget android"],
      nb: ["libre 3 widget android", "dexcom widget android", "blodsukker widget android", "librelinkup widget android", "freestyle libre widget android", "dexcom låseskjerm android"],
      nl: ["libre 3 widget android", "dexcom widget android", "librelinkup widget android", "freestyle libre widget android", "glucose widget android", "glucose vergrendelscherm android"],
      sv: ["libre widget android", "libre 3 widget android", "dexcom widget android", "blodsocker widget android", "librelinkup widget android", "dexcom låsskärm android", "libre 3 plus widget android"],
    },
    image: "/guides/android/status-bar-chip.webp",
    imageAlt: {
      es: "Pantalla de inicio de Android con el chip de Dulce en la barra de estado junto a la hora, con 8,8 y una flecha estable",
      en: "An Android home screen with Dulce's status bar chip next to the clock showing 8.8 and a steady arrow",
      de: "Ein Android-Startbildschirm mit dem Chip von Dulce in der Statusleiste neben der Uhrzeit: 8,8 und ein gleichbleibender Pfeil",
      fr: "Un écran d'accueil Android avec la puce de Dulce dans la barre d'état, à côté de l'heure : 8,8 et une flèche stable",
      it: "Una schermata Home Android con il chip di Dulce nella barra di stato accanto all'ora: 8,8 e una freccia stabile",
      fi: "Android-puhelimen aloitusnäyttö, jolla Dulcen tilapalkin siru näyttää kellonajan vieressä luvun 8,8 ja tasaisen nuolen",
      nb: "En Android-startskjerm med Dulces brikke i statuslinjen ved siden av klokken som viser 8,8 og en stabil pil",
      nl: "Een Android-startscherm met de statusbalkchip van Dulce naast de klok, met 8,8 en een stabiele pijl",
      sv: "En Android-hemskärm med Dulces statusfältschip bredvid klockan som visar 8,8 och en stabil pil",
    },
    related: ["wear-os-glucose", "alerts", "librelinkup-not-working"],
    faq: {
      es: [
        { q: "¿Hay un widget del FreeStyle Libre para Android?", a: "Sí, con Dulce. Sus widgets gratuitos Glucosa y Gráfico de glucosa muestran tus lecturas del Libre 2, 3 o 3 Plus desde LibreLinkUp en la pantalla de inicio de Android, con la flecha de tendencia y la hora de la lectura." },
        { q: "¿Puedo ver el Dexcom en la pantalla de bloqueo de Android?", a: "Sí. Dulce lee Dexcom Share, y su notificación en vivo muestra tu lectura, la flecha y la última actualización en la pantalla de bloqueo, actualizada cada 5 minutos aproximadamente con Dexcom. La notificación en vivo forma parte de Dulce Pro." },
        { q: "¿Los widgets de Dulce son gratis?", a: "Sí. Los widgets y el icono de Ajustes rápidos son gratis. Con la versión gratuita se actualizan mientras Dulce está abierta o cuando tocas actualizar; con la notificación en vivo de Dulce Pro activada, también se actualizan en segundo plano." },
        { q: "¿Por qué no veo el chip en la barra de estado en mi móvil Samsung?", a: "One UI de Samsung solo muestra las Live Updates de las apps que autoriza, así que Dulce no usa el chip en los móviles Samsung. La notificación en vivo sigue mostrando tu glucosa en la pantalla de bloqueo y en el panel de notificaciones." },
        { q: "¿Puedo ver también mi glucosa en el reloj?", a: "Sí. Con Dulce Pro, la misma lectura aparece en un Galaxy Watch, un Pixel Watch u otro reloj con Wear OS 3 o posterior, en una app, una tarjeta y una complicación.", link: "wear-os-glucose" },
      ],
      en: [
        { q: "Is there a FreeStyle Libre widget for Android?", a: "Yes, with Dulce. Its free Glucose and Glucose chart widgets show your Libre 2, 3 or 3 Plus readings from LibreLinkUp on your Android home screen, with the trend arrow and the time of the reading." },
        { q: "Can I see Dexcom on my Android lock screen?", a: "Yes. Dulce reads Dexcom Share, and its live notification shows your reading, arrow and last update on the lock screen, updated about every 5 minutes for Dexcom. The live notification is part of Dulce Pro." },
        { q: "Are Dulce's widgets free?", a: "Yes. The widgets and the Quick Settings tile are free. With the free version they update while Dulce is open or when you tap refresh; with Dulce Pro's live notification on, they also update in the background." },
        { q: "Why don't I see the status bar chip on my Samsung phone?", a: "Samsung's One UI only shows Live Updates from apps it allows, so Dulce doesn't use the chip on Samsung phones. The live notification still shows your glucose on the lock screen and in the notification shade." },
        { q: "Can I put my glucose on my watch too?", a: "Yes. With Dulce Pro, the same reading shows on a Galaxy Watch, Pixel Watch or other Wear OS 3+ watch, in an app, a tile and a complication.", link: "wear-os-glucose" },
      ],
      de: [
        { q: "Gibt es ein FreeStyle-Libre-Widget für Android?", a: "Ja, mit Dulce. Seine kostenlosen Widgets Glukose und Glukose-Diagramm zeigen deine Werte vom Libre 2, 3 oder 3 Plus aus LibreLinkUp auf deinem Android-Startbildschirm, mit Trendpfeil und der Uhrzeit des Messwerts." },
        { q: "Kann ich Dexcom auf meinem Android-Sperrbildschirm sehen?", a: "Ja. Dulce liest Dexcom Share, und seine Live-Benachrichtigung zeigt deinen Wert, den Pfeil und die letzte Aktualisierung auf dem Sperrbildschirm, bei Dexcom etwa alle 5 Minuten aktualisiert. Die Live-Benachrichtigung gehört zu Dulce Pro." },
        { q: "Sind die Widgets von Dulce kostenlos?", a: "Ja. Die Widgets und die Kachel in den Schnelleinstellungen sind kostenlos. In der kostenlosen Version aktualisieren sie sich, solange Dulce geöffnet ist oder wenn du auf Aktualisieren tippst; mit eingeschalteter Live-Benachrichtigung von Dulce Pro auch im Hintergrund." },
        { q: "Warum sehe ich den Chip in der Statusleiste auf meinem Samsung-Handy nicht?", a: "One UI von Samsung zeigt Live-Updates nur von Apps, die Samsung zulässt, deshalb nutzt Dulce den Chip auf Samsung-Handys nicht. Die Live-Benachrichtigung zeigt deinen Glukosewert trotzdem auf dem Sperrbildschirm und in der Benachrichtigungsleiste." },
        { q: "Kann ich meinen Glukosewert auch auf der Uhr sehen?", a: "Ja. Mit Dulce Pro erscheint derselbe Wert auf einer Galaxy Watch, Pixel Watch oder anderen Uhr mit Wear OS 3 oder neuer, in einer App, einer Kachel und einer Komplikation.", link: "wear-os-glucose" },
      ],
      fr: [
        { q: "Existe-t-il un widget FreeStyle Libre pour Android ?", a: "Oui, avec Dulce. Ses widgets gratuits Glycémie et Graphique de glycémie affichent tes mesures Libre 2, 3 ou 3 Plus de LibreLinkUp sur l'écran d'accueil Android, avec la flèche de tendance et l'heure de la mesure." },
        { q: "Puis-je voir mon Dexcom sur l'écran verrouillé Android ?", a: "Oui. Dulce lit Dexcom Share, et sa notification en direct affiche ta mesure, la flèche et la dernière mise à jour sur l'écran verrouillé, environ toutes les 5 minutes avec un Dexcom. La notification en direct fait partie de Dulce Pro." },
        { q: "Les widgets de Dulce sont-ils gratuits ?", a: "Oui. Les widgets et la tuile des Réglages rapides sont gratuits. Avec la version gratuite, ils se mettent à jour quand Dulce est ouverte ou quand tu touches actualiser ; avec la notification en direct de Dulce Pro activée, ils se mettent aussi à jour en arrière-plan." },
        { q: "Pourquoi je ne vois pas la puce dans la barre d'état sur mon téléphone Samsung ?", a: "One UI de Samsung n'affiche les Live Updates que des apps qu'il autorise : Dulce n'utilise donc pas la puce sur les téléphones Samsung. La notification en direct affiche toujours ta glycémie sur l'écran verrouillé et dans le volet des notifications." },
        { q: "Puis-je aussi voir ma glycémie sur ma montre ?", a: "Oui. Avec Dulce Pro, la même mesure s'affiche sur une Galaxy Watch, une Pixel Watch ou une autre montre Wear OS 3 ou plus récent, dans une app, une tuile et une complication.", link: "wear-os-glucose" },
      ],
      it: [
        { q: "Esiste un widget per il FreeStyle Libre su Android?", a: "Sì, con Dulce. I suoi widget gratuiti Glicemia e Grafico glicemia mostrano le letture del tuo Libre 2, 3 o 3 Plus da LibreLinkUp nella schermata Home di Android, con la freccia di tendenza e l'ora della lettura." },
        { q: "Posso vedere il Dexcom sulla schermata di blocco di Android?", a: "Sì. Dulce legge Dexcom Share, e la sua notifica in tempo reale mostra la lettura, la freccia e l'ultimo aggiornamento sulla schermata di blocco, aggiornata circa ogni 5 minuti per il Dexcom. La notifica in tempo reale fa parte di Dulce Pro." },
        { q: "I widget di Dulce sono gratuiti?", a: "Sì. I widget e il riquadro delle Impostazioni rapide sono gratuiti. Nella versione gratuita si aggiornano mentre Dulce è aperta o quando tocchi aggiorna; con la notifica in tempo reale di Dulce Pro attiva, si aggiornano anche in background." },
        { q: "Perché non vedo il chip nella barra di stato sul mio Samsung?", a: "One UI di Samsung mostra i Live Updates solo delle app che autorizza, quindi Dulce non usa il chip sui telefoni Samsung. La notifica in tempo reale mostra comunque la glicemia sulla schermata di blocco e nell'area notifiche." },
        { q: "Posso vedere la glicemia anche sull'orologio?", a: "Sì. Con Dulce Pro, la stessa lettura compare su un Galaxy Watch, un Pixel Watch o un altro orologio con Wear OS 3 o successivo, in un'app, in un riquadro e in una complicazione.", link: "wear-os-glucose" },
      ],
      fi: [
        { q: "Onko FreeStyle Librelle widget Androidissa?", a: "Kyllä, Dulcen avulla. Ilmaiset Glukoosi- ja Glukoosikaavio-widgetit näyttävät Libre 2-, 3- tai 3 Plus -lukemasi LibreLinkUpista Android-puhelimesi aloitusnäytöllä. Mukana ovat trendinuoli ja lukeman aika." },
        { q: "Näkyykö Dexcom Androidin lukitusnäytöllä?", a: "Kyllä. Dulce lukee Dexcom Sharea, ja sen live-ilmoitus näyttää lukitusnäytöllä lukemasi, nuolen ja viimeisimmän päivityksen. Dexcomilla se päivittyy noin 5 minuutin välein. Live-ilmoitus kuuluu Dulce Prohon." },
        { q: "Ovatko Dulcen widgetit ilmaisia?", a: "Kyllä. Widgetit ja pika-asetusten kaakeli ovat ilmaisia. Ilmaisversiossa ne päivittyvät Dulcen ollessa auki tai kun napautat päivitystä. Kun Dulce Pron live-ilmoitus on päällä, ne päivittyvät myös taustalla." },
        { q: "Miksi tilapalkin siru ei näy Samsung-puhelimessani?", a: "Samsungin One UI näyttää Live Updates -ilmoituksia vain sallimistaan sovelluksista, joten Dulce ei käytä sirua Samsungin puhelimissa. Live-ilmoitus näyttää glukoosisi silti lukitusnäytöllä ja ilmoitusalueella." },
        { q: "Saanko glukoosin myös kellooni?", a: "Kyllä. Dulce Prolla sama lukema näkyy Galaxy Watchissa, Pixel Watchissa tai muussa kellossa, jossa on Wear OS 3 tai uudempi: sovelluksessa, kaakelissa ja komplikaatiossa.", link: "wear-os-glucose" },
      ],
      nb: [
        { q: "Finnes det en FreeStyle Libre-widget for Android?", a: "Ja, med Dulce. De gratis widgetene Glukose og Glukosegraf viser målingene dine fra Libre 2, 3 eller 3 Plus via LibreLinkUp på startskjermen på Android, med trendpil og tidspunkt for målingen." },
        { q: "Kan jeg se Dexcom på låseskjermen på Android?", a: "Ja. Dulce leser Dexcom Share, og live-varselet viser målingen, pilen og siste oppdatering på låseskjermen, oppdatert omtrent hvert 5. minutt for Dexcom. Live-varselet er en del av Dulce Pro." },
        { q: "Er widgetene i Dulce gratis?", a: "Ja. Widgetene og flisen i Hurtiginnstillinger er gratis. Med gratisversjonen oppdateres de mens Dulce er åpen eller når du trykker på oppdater. Med live-varselet i Dulce Pro oppdateres de også i bakgrunnen." },
        { q: "Hvorfor ser jeg ikke brikken i statuslinjen på Samsung-telefonen min?", a: "Samsungs One UI viser bare Live Updates fra apper Samsung tillater, så Dulce bruker ikke brikken på Samsung-telefoner. Live-varselet viser fortsatt glukosen på låseskjermen og i varselpanelet." },
        { q: "Kan jeg ha glukosen på klokken også?", a: "Ja. Med Dulce Pro vises den samme målingen på Galaxy Watch, Pixel Watch eller en annen klokke med Wear OS 3 eller nyere, i en app, en flis og en komplikasjon.", link: "wear-os-glucose" },
      ],
      nl: [
        { q: "Is er een FreeStyle Libre widget voor Android?", a: "Ja, met Dulce. De gratis widgets Glucose en Glucosegrafiek tonen je Libre 2-, 3- of 3 Plus-metingen uit LibreLinkUp op je Android-startscherm, met de trendpijl en hoe oud de meting is." },
        { q: "Kan ik mijn Dexcom op het vergrendelscherm van Android zien?", a: "Ja. Dulce leest Dexcom Share, en de live-melding toont je meting, de pijl en de laatste update op het vergrendelscherm, bij Dexcom ongeveer elke 5 minuten bijgewerkt. De live-melding is onderdeel van Dulce Pro." },
        { q: "Zijn de widgets van Dulce gratis?", a: "Ja. De widgets en de tegel in Snelle instellingen zijn gratis. Met de gratis versie werken ze bij zolang Dulce open is of als je op verversen tikt. Met de live-melding van Dulce Pro aan werken ze ook op de achtergrond bij." },
        { q: "Waarom zie ik de statusbalkchip niet op mijn Samsung-telefoon?", a: "One UI van Samsung toont alleen Live Updates van apps die Samsung toelaat, dus Dulce gebruikt de chip niet op Samsung-telefoons. De live-melding toont je glucose nog steeds op het vergrendelscherm en in het meldingenpaneel." },
        { q: "Kan ik mijn glucose ook op mijn horloge zetten?", a: "Ja. Met Dulce Pro staat dezelfde meting op een Galaxy Watch, Pixel Watch of ander horloge met Wear OS 3 of nieuwer, in een app, een tegel en een complicatie.", link: "wear-os-glucose" },
      ],
      sv: [
        { q: "Finns det en FreeStyle Libre-widget för Android?", a: "Ja, med Dulce. De kostnadsfria widgetarna Glukos och Glukosdiagram visar dina värden från Libre 2, 3 eller 3 Plus via LibreLinkUp på Android-hemskärmen, med trendpil och tiden för mätvärdet." },
        { q: "Kan jag se Dexcom på låsskärmen i Android?", a: "Ja. Dulce läser Dexcom Share, och live-notisen visar mätvärdet, pilen och senaste uppdateringen på låsskärmen. För Dexcom uppdateras den ungefär var 5:e minut. Live-notisen ingår i Dulce Pro." },
        { q: "Är Dulces widgetar gratis?", a: "Ja. Widgetarna och rutan i Snabbinställningar är gratis. Med gratisversionen uppdateras de medan Dulce är öppen eller när du trycker på uppdatera. Med live-notisen i Dulce Pro på uppdateras de också i bakgrunden." },
        { q: "Varför ser jag inte statusfältschippet på min Samsung-telefon?", a: "Samsungs One UI visar bara Live Updates från appar som Samsung tillåter, så Dulce använder inte chippet på Samsung-telefoner. Live-notisen visar ändå din glukos på låsskärmen och i aviseringspanelen." },
        { q: "Kan jag se min glukos på klockan också?", a: "Ja. Med Dulce Pro visas samma mätvärde på en Galaxy Watch, Pixel Watch eller annan klocka med Wear OS 3 eller senare, i en app, en ruta och en komplikation.", link: "wear-os-glucose" },
      ],
    },
  },
  {
    id: "libre-3-plus",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-13",
    dateModified: "2026-12-25",
    slug: {
      es: "freestyle-libre-3-plus-guia",
      en: "freestyle-libre-3-plus",
      de: "freestyle-libre-3-plus",
      fr: "freestyle-libre-3-plus-guide",
      it: "freestyle-libre-3-plus-guida",
    },
    title: {
      es: "FreeStyle Libre 3 Plus: duración, apps y Apple Watch",
      en: "FreeStyle Libre 3 Plus: wear time, apps and Apple Watch",
      de: "FreeStyle Libre 3 Plus: Tragedauer, Apps, Apple Watch",
      fr: "FreeStyle Libre 3 Plus : durée, apps et Apple Watch",
      it: "FreeStyle Libre 3 Plus: durata, app e Apple Watch",
    },
    description: {
      es: "El FreeStyle Libre 3 Plus dura 15 días. Qué cambia respecto al Libre 3, qué apps usa y cómo verlo en la pantalla de bloqueo y en el Apple Watch.",
      en: "The FreeStyle Libre 3 Plus lasts 15 days. See what changes from the Libre 3, which apps it uses and how to see it on the Lock Screen and Apple Watch.",
      de: "Der FreeStyle Libre 3 Plus hält 15 Tage. Was sich zum Libre 3 ändert, welche Apps er nutzt und wie du ihn auf Sperrbildschirm und Apple Watch siehst.",
      fr: "Le FreeStyle Libre 3 Plus dure 15 jours. Ce qui change par rapport au Libre 3, les apps utilisées et comment le voir sur l'écran verrouillé et l'Apple Watch.",
      it: "Il FreeStyle Libre 3 Plus dura 15 giorni. Cosa cambia rispetto al Libre 3, quali app usa e come vederlo sulla schermata di blocco e sull'Apple Watch.",
    },
    summary: {
      es: "El FreeStyle Libre 3 Plus se puede llevar hasta 15 días, un día más que el Libre 3, y necesita 60 minutos de calentamiento tras colocarlo. Envía una lectura al móvil cada minuto sin escanear. A través de LibreLinkUp, Dulce puede mostrar esas lecturas en la pantalla de bloqueo del iPhone, en el Apple Watch y en los móviles de tu familia sin cambiar nada en el sensor, en la app Libre ni en tu bomba.",
      en: "The FreeStyle Libre 3 Plus can be worn for up to 15 days, one day longer than the Libre 3, and needs a 60-minute warm-up after you apply it. It sends a reading to your phone every minute without scanning. Through LibreLinkUp, Dulce can show those readings on the iPhone Lock Screen, Apple Watch and family phones without changing anything on the sensor, the Libre app or your pump.",
      de: "Der FreeStyle Libre 3 Plus kann bis zu 15 Tage getragen werden, einen Tag länger als der Libre 3, und braucht nach dem Setzen 60 Minuten Aufwärmzeit. Er schickt jede Minute einen Wert aufs Handy, ohne Scannen. Über LibreLinkUp kann Dulce diese Werte auf dem iPhone-Sperrbildschirm, der Apple Watch und den Handys deiner Familie zeigen, ohne etwas an Sensor, Libre-App oder Pumpe zu ändern.",
      fr: "Le FreeStyle Libre 3 Plus se porte jusqu'à 15 jours, un jour de plus que le Libre 3, et demande 60 minutes de préchauffage après la pose. Il envoie une mesure au téléphone chaque minute, sans scanner. Via LibreLinkUp, Dulce peut afficher ces mesures sur l'écran verrouillé de l'iPhone, l'Apple Watch et les téléphones de ta famille, sans rien changer sur le capteur, l'app Libre ou ta pompe.",
      it: "Il FreeStyle Libre 3 Plus si porta fino a 15 giorni, un giorno in più del Libre 3, e richiede 60 minuti di riscaldamento dopo l'applicazione. Invia una lettura al telefono ogni minuto, senza scansione. Tramite LibreLinkUp, Dulce può mostrare quelle letture sulla schermata di blocco dell'iPhone, sull'Apple Watch e sui telefoni della famiglia, senza cambiare nulla su sensore, app Libre o microinfusore.",
    },
    keywords: {
      es: ["freestyle libre 3 plus", "libre 3 plus apple watch", "libre 3 plus vs libre 3", "libre 3 plus app", "libre 3 plus 15 días"],
      en: ["freestyle libre 3 plus", "libre 3 plus apple watch", "libre 3 plus vs libre 3", "libre 3 plus app", "libre 3 plus 15 days"],
      de: ["freestyle libre 3 plus", "libre 3 plus apple watch", "libre 3 plus vs libre 3", "libre 3 plus app", "libre 3 plus 15 tage"],
      fr: ["freestyle libre 3 plus", "libre 3 plus apple watch", "libre 3 plus vs libre 3", "libre 3 plus app", "libre 3 plus 15 jours"],
      it: ["freestyle libre 3 plus", "libre 3 plus apple watch", "libre 3 plus vs libre 3", "libre 3 plus app", "libre 3 plus 15 giorni"],
    },
    image: "/guides/lock-screen-alerts-watch.jpg",
    imageAlt: {
      es: "Pantalla de bloqueo del iPhone con la actividad en vivo de Dulce mostrando la glucosa",
      en: "iPhone Lock Screen with the Dulce Live Activity showing glucose",
      de: "iPhone-Sperrbildschirm mit der Live-Aktivität von Dulce, die den Glukosewert zeigt",
      fr: "Écran verrouillé d'iPhone avec l'Activité en direct de Dulce affichant la glycémie",
      it: "Schermata di blocco dell'iPhone con l'Attività in tempo reale di Dulce che mostra la glicemia",
    },
    related: ["lock-screen", "apple-watch", "libre-signal-loss", "libre-2-plus", "libre-garmin"],
    faq: {
      es: [
        { q: "¿Cuánto dura el FreeStyle Libre 3 Plus?", a: "Dura hasta 15 días, un día más que el Libre 3. Tras colocarlo, necesita 60 minutos de calentamiento hasta que aparece la primera lectura. Dulce muestra los días que quedan en Inicio." },
        { q: "¿Puedo ver el Libre 3 Plus en la pantalla de bloqueo del iPhone o en el Apple Watch?", a: "Sí, con Dulce. Lee las mismas lecturas a través de LibreLinkUp y las muestra en una actividad en vivo en la pantalla de bloqueo y la Dynamic Island (Pro) y en una app para el Apple Watch (Pro).", link: "lock-screen" },
        { q: "¿Funciona Dulce con mi bomba de insulina o cambia algo en el sensor?", a: "Dulce lee tus lecturas a través de LibreLinkUp, así que no cambia nada en tu sensor, en tu app Libre ni en tu bomba. El emparejamiento con la bomba sigue en manos de la configuración del fabricante de la bomba." },
      ],
      en: [
        { q: "How long does the FreeStyle Libre 3 Plus last?", a: "It lasts up to 15 days, one day longer than the Libre 3. After you apply it, it needs a 60-minute warm-up before the first reading appears. Dulce shows the days left on Home." },
        { q: "Can I see the Libre 3 Plus on the iPhone Lock Screen or Apple Watch?", a: "Yes, with Dulce. It reads the same readings through LibreLinkUp and shows them in a Live Activity on the Lock Screen and Dynamic Island (Pro) and on a watch app for the Apple Watch (Pro).", link: "lock-screen" },
        { q: "Does Dulce work with my insulin pump or change anything on the sensor?", a: "Dulce reads your readings through LibreLinkUp, so it changes nothing on your sensor, your Libre app or your pump. Pump pairing stays with the pump maker's own setup." },
      ],
      de: [
        { q: "Wie lange hält der FreeStyle Libre 3 Plus?", a: "Er hält bis zu 15 Tage, einen Tag länger als der Libre 3. Nach dem Setzen braucht er 60 Minuten Aufwärmzeit, bis der erste Wert erscheint. Dulce zeigt die verbleibenden Tage auf dem Home-Bildschirm." },
        { q: "Kann ich den Libre 3 Plus auf dem iPhone-Sperrbildschirm oder der Apple Watch sehen?", a: "Ja, mit Dulce. Es liest dieselben Werte über LibreLinkUp und zeigt sie in einer Live-Aktivität auf Sperrbildschirm und Dynamic Island (Pro) sowie in einer Watch-App für die Apple Watch (Pro).", link: "lock-screen" },
        { q: "Funktioniert Dulce mit meiner Insulinpumpe oder ändert es etwas am Sensor?", a: "Dulce liest deine Werte über LibreLinkUp, an Sensor, Libre-App und Pumpe ändert sich also nichts. Die Kopplung mit der Pumpe bleibt bei der Einrichtung des Pumpenherstellers." },
      ],
      fr: [
        { q: "Combien de temps dure le FreeStyle Libre 3 Plus ?", a: "Il dure jusqu'à 15 jours, un jour de plus que le Libre 3. Après la pose, il demande 60 minutes de préchauffage avant la première mesure. Dulce affiche les jours restants sur l'accueil." },
        { q: "Puis-je voir le Libre 3 Plus sur l'écran verrouillé de l'iPhone ou sur l'Apple Watch ?", a: "Oui, avec Dulce. L'app lit les mêmes mesures via LibreLinkUp et les affiche dans une Activité en direct sur l'écran verrouillé et la Dynamic Island (Pro) et dans une app pour l'Apple Watch (Pro).", link: "lock-screen" },
        { q: "Dulce fonctionne-t-il avec ma pompe à insuline et change-t-il quelque chose sur le capteur ?", a: "Dulce lit tes mesures via LibreLinkUp : rien ne change sur ton capteur, ton app Libre ni ta pompe. Le couplage avec la pompe reste celui de la configuration du fabricant de la pompe." },
      ],
      it: [
        { q: "Quanto dura il FreeStyle Libre 3 Plus?", a: "Dura fino a 15 giorni, un giorno in più del Libre 3. Dopo l'applicazione servono 60 minuti di riscaldamento prima della prima lettura. Dulce mostra i giorni rimasti nella Home." },
        { q: "Posso vedere il Libre 3 Plus sulla schermata di blocco dell'iPhone o sull'Apple Watch?", a: "Sì, con Dulce. Legge le stesse letture tramite LibreLinkUp e le mostra in un'Attività in tempo reale sulla schermata di blocco e nella Dynamic Island (Pro) e in un'app per l'Apple Watch (Pro).", link: "lock-screen" },
        { q: "Dulce funziona con il mio microinfusore o cambia qualcosa sul sensore?", a: "Dulce legge le tue letture tramite LibreLinkUp, quindi non cambia nulla su sensore, app Libre o microinfusore. L'abbinamento con il microinfusore resta quello della configurazione del produttore." },
      ],
    },
  },
  {
    id: "dexcom-g7",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-13",
    dateModified: "2026-12-25",
    slug: {
      es: "dexcom-g7-guia",
      en: "dexcom-g7-guide",
      de: "dexcom-g7-ratgeber",
      fr: "dexcom-g7-guide-complet",
      it: "dexcom-g7-guida",
    },
    title: {
      es: "Dexcom G7 y G7 15 Day: duración, compartir y Apple Watch",
      en: "Dexcom G7 and G7 15 Day: wear time, sharing, Apple Watch",
      de: "Dexcom G7 und G7 15 Day: Tragedauer, Teilen, Apple Watch",
      fr: "Dexcom G7 et G7 15 Day : durée, partage et Apple Watch",
      it: "Dexcom G7 e G7 15 Day: durata, condivisione, Apple Watch",
    },
    description: {
      es: "Cuánto duran el Dexcom G7 y el G7 15 Day, cómo funciona compartir con Dexcom Follow, el G7 en el Apple Watch y tu cifra en la pantalla de bloqueo.",
      en: "How long the Dexcom G7 and G7 15 Day last, how Dexcom Follow sharing works, G7 on Apple Watch, and your G7 number on the iPhone Lock Screen and CarPlay.",
      de: "Wie lange Dexcom G7 und G7 15 Day halten, wie Dexcom Follow funktioniert, G7 auf der Apple Watch und dein Wert auf dem iPhone-Sperrbildschirm.",
      fr: "Durée du Dexcom G7 et du G7 15 Day, partage avec Dexcom Follow, G7 sur l'Apple Watch et ta valeur sur l'écran verrouillé de l'iPhone et CarPlay.",
      it: "Quanto durano Dexcom G7 e G7 15 Day, come funziona Dexcom Follow, il G7 su Apple Watch e il tuo valore sulla schermata di blocco dell'iPhone.",
    },
    summary: {
      es: "Un sensor Dexcom G7 dura 10 días más 12 horas de gracia, y el G7 15 Day dura 15 días más 12 horas. Puedes compartir las lecturas con hasta 10 personas mediante Dexcom Share y Dexcom Follow, y Dulce usa esos mismos datos de Share para mostrar tu cifra en la pantalla de bloqueo del iPhone, el Apple Watch y CarPlay.",
      en: "A Dexcom G7 sensor lasts 10 days plus a 12-hour grace period, and the G7 15 Day lasts 15 days plus 12 hours. You can share readings with up to 10 people through Dexcom Share and Dexcom Follow, and Dulce uses the same Share data to show your number on the iPhone Lock Screen, Apple Watch and CarPlay.",
      de: "Ein Dexcom-G7-Sensor hält 10 Tage plus 12 Stunden Kulanzzeit, der G7 15 Day hält 15 Tage plus 12 Stunden. Über Dexcom Share und Dexcom Follow kannst du Werte mit bis zu 10 Personen teilen, und Dulce nutzt dieselben Share-Daten, um deinen Wert auf dem iPhone-Sperrbildschirm, der Apple Watch und in CarPlay zu zeigen.",
      fr: "Un capteur Dexcom G7 dure 10 jours plus 12 heures de grâce, et le G7 15 Day dure 15 jours plus 12 heures. Tu peux partager tes mesures avec jusqu'à 10 personnes via Dexcom Share et Dexcom Follow, et Dulce utilise ces mêmes données Share pour afficher ta valeur sur l'écran verrouillé de l'iPhone, l'Apple Watch et CarPlay.",
      it: "Un sensore Dexcom G7 dura 10 giorni più 12 ore di tolleranza, e il G7 15 Day dura 15 giorni più 12 ore. Puoi condividere le letture con fino a 10 persone tramite Dexcom Share e Dexcom Follow, e Dulce usa gli stessi dati Share per mostrare il tuo valore sulla schermata di blocco dell'iPhone, su Apple Watch e su CarPlay.",
    },
    keywords: {
      es: ["dexcom g7", "dexcom g7 15 day", "dexcom g7 apple watch", "dexcom g7 pantalla de bloqueo", "dexcom g7 compartir"],
      en: ["dexcom g7", "dexcom g7 15 day", "dexcom g7 apple watch", "dexcom g7 lock screen", "dexcom g7 share"],
      de: ["dexcom g7", "dexcom g7 15 day", "dexcom g7 apple watch", "dexcom g7 sperrbildschirm", "dexcom g7 teilen"],
      fr: ["dexcom g7", "dexcom g7 15 day", "dexcom g7 apple watch", "dexcom g7 écran verrouillé", "dexcom g7 partage"],
      it: ["dexcom g7", "dexcom g7 15 day", "dexcom g7 apple watch", "dexcom g7 schermata di blocco", "dexcom g7 condivisione"],
    },
    image: "/guides/apple-watch-1.jpg",
    imageAlt: {
      es: "Apple Watch y iPhone mostrando lecturas de glucosa de Dulce",
      en: "Apple Watch and iPhone showing glucose readings from Dulce",
      de: "Apple Watch und iPhone mit Glukosewerten aus Dulce",
      fr: "Apple Watch et iPhone affichant des mesures de glycémie de Dulce",
      it: "Apple Watch e iPhone che mostrano le letture della glicemia di Dulce",
    },
    related: ["dexcom", "dexcom-follow-alternative", "apple-watch", "dexcom-garmin"],
    faq: {
      es: [
        { q: "¿Cuánto dura un Dexcom G7?", a: "Un sensor Dexcom G7 dura 10 días más 12 horas de gracia, 10,5 días en total. El Dexcom G7 15 Day dura 15 días más las mismas 12 horas. Esas 12 horas te dan tiempo para cambiar el sensor cuando te venga bien." },
        { q: "¿Puedo ver mi Dexcom G7 en la pantalla de bloqueo del iPhone?", a: "Solo con la app del G7 no, pero sí con Dulce. Dulce lee los datos de tu G7 a través de Dexcom Share y muestra tu número, la flecha de tendencia y la gráfica en la pantalla de bloqueo con una actividad en vivo (Pro). Compartir debe estar activado con al menos un seguidor invitado.", link: "dexcom" },
        { q: "¿Puedo ver el G7 en el Apple Watch sin el iPhone?", a: "Sí, de dos formas. La conexión directa al reloj de Dexcom envía las lecturas del G7 directamente a un Apple Watch en los países compatibles. La app de Dulce para el reloj (Pro) también sigue actualizándose por wifi o datos móviles cuando tu iPhone está en otro sitio, siempre que el móvil con la app del G7 tenga conexión.", link: "apple-watch" },
      ],
      en: [
        { q: "How long does a Dexcom G7 last?", a: "A Dexcom G7 sensor lasts 10 days plus a 12-hour grace period, 10.5 days in total. The Dexcom G7 15 Day lasts 15 days plus the same 12 hours. The 12 hours give you time to change the sensor when it suits you." },
        { q: "Can I see my Dexcom G7 on the iPhone Lock Screen?", a: "Not with the G7 app alone, but yes with Dulce. Dulce reads your G7 data through Dexcom Share and shows your number, trend arrow and chart on the Lock Screen with a Live Activity (Pro). Share must be on with at least one follower invited.", link: "dexcom" },
        { q: "Can I see the G7 on Apple Watch without my iPhone?", a: "Yes, in two ways. Dexcom's direct-to-watch option sends G7 readings straight to an Apple Watch in supported countries. Dulce's watch app (Pro) also keeps updating over Wi-Fi or cellular when your iPhone is elsewhere, as long as the phone running the G7 app is online.", link: "apple-watch" },
      ],
      de: [
        { q: "Wie lange hält ein Dexcom G7?", a: "Ein Dexcom-G7-Sensor hält 10 Tage plus 12 Stunden Kulanzzeit, insgesamt 10,5 Tage. Der Dexcom G7 15 Day hält 15 Tage plus dieselben 12 Stunden. Die 12 Stunden geben dir Zeit, den Sensor zu wechseln, wenn es dir passt." },
        { q: "Kann ich meinen Dexcom G7 auf dem iPhone-Sperrbildschirm sehen?", a: "Mit der G7-App allein nicht, mit Dulce aber schon. Dulce liest deine G7-Daten über Dexcom Share und zeigt Wert, Trendpfeil und Verlauf mit einer Live-Aktivität auf dem Sperrbildschirm (Pro). Teilen muss eingeschaltet und mindestens ein Follower eingeladen sein.", link: "dexcom" },
        { q: "Kann ich den G7 auf der Apple Watch ohne mein iPhone sehen?", a: "Ja, auf zwei Wegen. Dexcoms Direktverbindung zur Uhr sendet G7-Werte in unterstützten Ländern direkt an eine Apple Watch. Auch die Watch-App von Dulce (Pro) aktualisiert sich über WLAN oder Mobilfunk weiter, wenn dein iPhone woanders ist, solange das Handy mit der G7-App online ist.", link: "apple-watch" },
      ],
      fr: [
        { q: "Combien de temps dure un Dexcom G7 ?", a: "Un capteur Dexcom G7 dure 10 jours plus 12 heures de grâce, soit 10,5 jours au total. Le Dexcom G7 15 Day dure 15 jours plus les mêmes 12 heures. Ces 12 heures te laissent le temps de changer le capteur quand ça t'arrange." },
        { q: "Puis-je voir mon Dexcom G7 sur l'écran verrouillé de l'iPhone ?", a: "Pas avec l'app du G7 seule, mais oui avec Dulce. Dulce lit les données de ton G7 via Dexcom Share et affiche ton chiffre, la flèche de tendance et la courbe sur l'écran verrouillé avec une Activité en direct (Pro). Le partage doit être activé avec au moins un abonné invité.", link: "dexcom" },
        { q: "Puis-je voir le G7 sur l'Apple Watch sans mon iPhone ?", a: "Oui, de deux façons. La connexion directe à la montre de Dexcom envoie les mesures du G7 directement à une Apple Watch dans les pays pris en charge. L'app Dulce pour la montre (Pro) continue aussi de se mettre à jour en Wi-Fi ou en cellulaire quand ton iPhone est ailleurs, tant que le téléphone qui fait tourner l'app du G7 est en ligne.", link: "apple-watch" },
      ],
      it: [
        { q: "Quanto dura un Dexcom G7?", a: "Un sensore Dexcom G7 dura 10 giorni più 12 ore di tolleranza, 10,5 giorni in totale. Il Dexcom G7 15 Day dura 15 giorni più le stesse 12 ore. Quelle 12 ore ti danno il tempo di cambiare il sensore quando ti fa comodo." },
        { q: "Posso vedere il mio Dexcom G7 sulla schermata di blocco dell'iPhone?", a: "Con la sola app del G7 no, con Dulce sì. Dulce legge i dati del tuo G7 tramite Dexcom Share e mostra valore, freccia di tendenza e grafico sulla schermata di blocco con un'Attività in tempo reale (Pro). La condivisione deve essere attiva con almeno un follower invitato.", link: "dexcom" },
        { q: "Posso vedere il G7 su Apple Watch senza il mio iPhone?", a: "Sì, in due modi. La connessione diretta all'orologio di Dexcom invia le letture del G7 direttamente a un Apple Watch nei paesi supportati. Anche l'app di Dulce per l'orologio (Pro) continua ad aggiornarsi via Wi-Fi o rete cellulare quando il tuo iPhone è altrove, purché il telefono con l'app del G7 sia online.", link: "apple-watch" },
      ],
    },
  },
  {
    id: "follow-several-people",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-13",
    dateModified: "2026-12-25",
    slug: {
      es: "seguir-glucosa-de-varias-personas",
      en: "follow-multiple-people-glucose",
      de: "blutzucker-mehrerer-personen-folgen",
      fr: "suivre-glycemie-plusieurs-personnes",
      it: "seguire-glicemia-piu-persone",
    },
    title: {
      es: "Sigue la glucosa de varias personas en un iPhone",
      en: "Follow several people's glucose on one iPhone",
      de: "Zucker mehrerer Personen auf einem iPhone verfolgen",
      fr: "Suivre la glycémie de plusieurs personnes sur un iPhone",
      it: "Seguire la glicemia di più persone con un iPhone",
    },
    description: {
      es: "Sigue hasta tres personas desde un iPhone, con Libre y Dexcom a la vez: dos hijos, un padre o pareja. Una pantalla, avisos de cada uno, una Actividad.",
      en: "Follow up to three people from one iPhone, Libre and Dexcom side by side: two children, a parent, a partner. One screen, alerts for each, one Live Activity.",
      de: "Folge bis zu drei Personen mit einem iPhone, Libre und Dexcom zusammen: zwei Kinder, Eltern, Partner. Ein Bildschirm, Alarme je Person, eine Live-Aktivität.",
      fr: "Suis jusqu'à trois personnes depuis un iPhone, Libre et Dexcom ensemble : deux enfants, un parent, un conjoint. Un écran, des alertes par personne.",
      it: "Segui fino a tre persone da un iPhone, con Libre e Dexcom insieme: due figli, un genitore, un partner. Una schermata, avvisi per ciascuno, una sola Attività.",
    },
    summary: {
      es: "En Dulce puedes seguir hasta tres personas desde un iPhone, por ejemplo dos hijos o un hijo y una abuela, aunque una lleve un Libre y otra un Dexcom. Las ves todas en una pantalla, cada una tiene sus propios avisos y todas aparecen en una sola actividad en vivo en la pantalla de bloqueo. Seguir es gratis para ti, compartir es Dulce Pro para quien lleva el sensor, y seguir a varias personas está en beta.",
      en: "In Dulce you can follow up to three people from one iPhone, for example two children or a child and a grandparent, even if one wears a Libre and another a Dexcom. You see everyone on one screen, each person has their own alerts, and everyone shows in a single Live Activity on the Lock Screen. Following is free for you, sharing is Dulce Pro for the person wearing the sensor, and following several people is in beta.",
      de: "In Dulce kannst du bis zu drei Personen von einem iPhone aus folgen, zum Beispiel zwei Kindern oder einem Kind und einer Oma, auch wenn eine Person einen Libre und eine andere einen Dexcom trägt. Du siehst alle auf einem Bildschirm, jede Person hat eigene Alarme, und alle erscheinen in einer einzigen Live-Aktivität auf dem Sperrbildschirm. Folgen ist für dich kostenlos, Teilen ist Dulce Pro für die Person mit dem Sensor, und das Folgen mehrerer Personen ist in der Beta.",
      fr: "Dans Dulce, tu peux suivre jusqu'à trois personnes depuis un iPhone, par exemple deux enfants ou un enfant et un grand-parent, même si l'une porte un Libre et l'autre un Dexcom. Tu les vois toutes sur un écran, chacune a ses propres alertes, et toutes apparaissent dans une seule Activité en direct sur l'écran verrouillé. Suivre est gratuit pour toi, le partage est Dulce Pro pour la personne qui porte le capteur, et le suivi de plusieurs personnes est en bêta.",
      it: "In Dulce puoi seguire fino a tre persone da un iPhone, per esempio due figli o un figlio e un nonno, anche se una porta un Libre e un'altra un Dexcom. Le vedi tutte su una schermata, ognuna ha i suoi avvisi e tutte compaiono in una sola Attività in tempo reale sulla schermata di blocco. Seguire è gratis per te, la condivisione è Dulce Pro per chi porta il sensore, e seguire più persone è in beta.",
    },
    keywords: {
      es: ["seguir a varias personas dexcom", "controlar glucosa de dos hijos", "librelinkup varios pacientes", "seguir varios sensores en una app", "dexcom follow varias personas"],
      en: ["follow multiple people dexcom", "monitor two children glucose", "librelinkup multiple patients", "follow several cgm one app", "dexcom follow multiple people"],
      de: ["mehreren personen folgen dexcom", "blutzucker von zwei kindern überwachen", "librelinkup mehrere patienten", "mehrere cgm in einer app folgen", "dexcom follow mehrere personen"],
      fr: ["suivre plusieurs personnes dexcom", "surveiller la glycémie de deux enfants", "librelinkup plusieurs patients", "suivre plusieurs capteurs dans une appli", "dexcom follow plusieurs personnes"],
      it: ["seguire più persone dexcom", "controllare glicemia di due figli", "librelinkup più pazienti", "seguire più sensori in una app", "dexcom follow più persone"],
    },
    image: "/guides/family-followers.jpg",
    imageAlt: {
      es: "Pantalla de seguidores de Dulce con un mensaje de un familiar",
      en: "Dulce followers screen with a family message",
      de: "Follower-Bildschirm von Dulce mit einer Nachricht aus der Familie",
      fr: "Écran des abonnés de Dulce avec un message d'un proche",
      it: "Schermata dei follower di Dulce con un messaggio di un familiare",
    },
    related: ["family-sharing", "child-glucose", "dexcom-g7"],
    faq: {
      es: [
        { q: "¿A cuántas personas puedo seguir en Dulce?", a: "Puedes seguir hasta tres personas desde un iPhone. Cada una te invita desde su propia app de Dulce y las ves todas en una pantalla. Seguir a varias personas está marcado como Beta en la app." },
        { q: "¿Puedo seguir a alguien con Libre y a alguien con Dexcom en la misma app?", a: "Sí. Las personas a las que sigues pueden usar FreeStyle Libre, Dexcom, Medtronic CareLink, Medtrum, Eversense, LinX, twiist o Nightscout, en cualquier combinación. Dulce juzga a cada persona según el ritmo de su propio sensor. Mira cómo se compara con las apps de seguidores de los fabricantes.", link: "glucose-apps-compared" },
        { q: "¿Pago por seguir a varias personas?", a: "No, seguir es gratis, sigas a una, a dos o a tres personas. Compartir es Dulce Pro para quien lleva el sensor. Mira cómo funciona compartir con la familia.", link: "family-sharing" },
      ],
      en: [
        { q: "How many people can I follow in Dulce?", a: "You can follow up to three people from one iPhone. Each person invites you from their own Dulce app, and you see them all on one screen. Following several people is marked Beta in the app." },
        { q: "Can I follow someone with a Libre and someone with a Dexcom in the same app?", a: "Yes. The people you follow can use FreeStyle Libre, Dexcom, Medtronic CareLink, Medtrum, Eversense, LinX, twiist or Nightscout, in any mix. Dulce judges each person by their own sensor's rhythm. See how it compares with the sensor makers' own follower apps.", link: "glucose-apps-compared" },
        { q: "Do I pay to follow several people?", a: "No, following is free, whether you follow one, two or three people. Sharing is Dulce Pro for the person wearing the sensor. See how family sharing works.", link: "family-sharing" },
      ],
      de: [
        { q: "Wie vielen Personen kann ich in Dulce folgen?", a: "Du kannst bis zu drei Personen von einem iPhone aus folgen. Jede Person lädt dich in ihrer eigenen Dulce-App ein, und du siehst alle auf einem Bildschirm. Das Folgen mehrerer Personen ist in der App als Beta gekennzeichnet." },
        { q: "Kann ich in derselben App jemandem mit Libre und jemandem mit Dexcom folgen?", a: "Ja. Die Personen, denen du folgst, können FreeStyle Libre, Dexcom, Medtronic CareLink, Medtrum, Eversense, LinX, twiist oder Nightscout nutzen, in beliebiger Mischung. Dulce beurteilt jede Person nach dem Rhythmus ihres eigenen Sensors. Sieh dir den Vergleich mit den Follower-Apps der Sensorhersteller an.", link: "glucose-apps-compared" },
        { q: "Muss ich zahlen, um mehreren Personen zu folgen?", a: "Nein, Folgen ist kostenlos, egal ob du einer, zwei oder drei Personen folgst. Teilen ist Dulce Pro für die Person mit dem Sensor. So funktioniert das Teilen mit der Familie.", link: "family-sharing" },
      ],
      fr: [
        { q: "Combien de personnes puis-je suivre dans Dulce ?", a: "Tu peux suivre jusqu'à trois personnes depuis un iPhone. Chacune t'invite depuis sa propre appli Dulce et tu les vois toutes sur un écran. Le suivi de plusieurs personnes est marqué Bêta dans l'appli." },
        { q: "Puis-je suivre quelqu'un avec un Libre et quelqu'un avec un Dexcom dans la même appli ?", a: "Oui. Les personnes que tu suis peuvent utiliser FreeStyle Libre, Dexcom, Medtronic CareLink, Medtrum, Eversense, LinX, twiist ou Nightscout, dans n'importe quel mélange. Dulce juge chaque personne selon le rythme de son propre capteur. Vois la comparaison avec les applis de suivi des fabricants.", link: "glucose-apps-compared" },
        { q: "Dois-je payer pour suivre plusieurs personnes ?", a: "Non, suivre est gratuit, que tu suives une, deux ou trois personnes. Le partage est Dulce Pro pour la personne qui porte le capteur. Vois comment fonctionne le partage en famille.", link: "family-sharing" },
      ],
      it: [
        { q: "Quante persone posso seguire in Dulce?", a: "Puoi seguire fino a tre persone da un iPhone. Ognuna ti invita dalla sua app Dulce e le vedi tutte su una schermata. Seguire più persone è contrassegnato come Beta nell'app." },
        { q: "Posso seguire qualcuno con un Libre e qualcuno con un Dexcom nella stessa app?", a: "Sì. Le persone che segui possono usare FreeStyle Libre, Dexcom, Medtronic CareLink, Medtrum, Eversense, LinX, twiist o Nightscout, in qualsiasi combinazione. Dulce valuta ogni persona secondo il ritmo del suo sensore. Guarda il confronto con le app per follower dei produttori.", link: "glucose-apps-compared" },
        { q: "Devo pagare per seguire più persone?", a: "No, seguire è gratis, che tu segua una, due o tre persone. La condivisione è Dulce Pro per chi porta il sensore. Scopri come funziona la condivisione in famiglia.", link: "family-sharing" },
      ],
    },
  },
  {
    id: "amazfit-glucose",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    slug: {
      es: "glucosa-en-reloj-amazfit",
      en: "amazfit-blood-sugar-glucose",
      de: "blutzucker-auf-amazfit-uhr",
      fr: "glycemie-sur-montre-amazfit",
      it: "glicemia-su-amazfit",
    },
    title: {
      es: "Glucosa en Amazfit: tu Libre o Dexcom en el reloj",
      en: "Amazfit blood sugar: see your CGM glucose on the watch",
      de: "Blutzucker auf Amazfit: Libre oder Dexcom auf der Uhr",
      fr: "Glycémie sur Amazfit : Libre ou Dexcom sur ta montre",
      it: "Glicemia su Amazfit: Libre o Dexcom sull'orologio",
    },
    description: {
      es: "Un Amazfit no mide la glucosa, pero puede mostrar la de tu Libre o Dexcom. Qué relojes Zepp OS sirven, cómo vincular Dulce con un código y sus límites.",
      en: "An Amazfit can't measure blood sugar, but it can show your Libre or Dexcom reading. Which Zepp OS watches work, how to link Dulce with a code, and limits.",
      de: "Eine Amazfit misst keinen Blutzucker, zeigt aber den Wert deines Libre oder Dexcom. Welche Zepp-OS-Uhren passen und wie du Dulce per Code verbindest.",
      fr: "Une Amazfit ne mesure pas la glycémie, mais affiche celle de ton Libre ou Dexcom. Montres Zepp OS compatibles, association de Dulce par code et limites.",
      it: "Un Amazfit non misura la glicemia, ma può mostrare quella di Libre o Dexcom. Quali orologi Zepp OS vanno bene, come collegare Dulce e quali limiti ha.",
    },
    summary: {
      es: "Un reloj Amazfit no mide la glucosa, pero puede mostrar la lectura de tu sensor FreeStyle Libre, Dexcom o Medtronic con la app Dulce para Zepp OS. Instálala desde la tienda de la app Zepp en un Amazfit redondo con Zepp OS 3 o posterior y escribe el código del reloj en Dulce, en Ajustes › Reloj Garmin o Amazfit. Necesitas Dulce Pro (14 días de prueba gratis) y el móvil conectado al reloj.",
      en: "An Amazfit watch can't measure blood sugar, but it can show the reading from your FreeStyle Libre, Dexcom or Medtronic sensor with the Dulce app for Zepp OS. Install it from the Zepp app's store on a round Amazfit with Zepp OS 3 or later, then type the watch's code in Dulce under Settings › Garmin or Amazfit watch. It needs Dulce Pro (14-day free trial) and your phone connected to the watch.",
      de: "Eine Amazfit-Uhr kann keinen Blutzucker messen, aber mit der Dulce-App für Zepp OS zeigt sie den Wert deines FreeStyle-Libre-, Dexcom- oder Medtronic-Sensors. Installiere sie über den Store der Zepp-App auf einer runden Amazfit mit Zepp OS 3 oder neuer und gib den Code der Uhr in Dulce ein, unter Einstellungen › Garmin- oder Amazfit-Uhr. Du brauchst Dulce Pro (14 Tage kostenlos testen) und dein Handy, das mit der Uhr verbunden ist.",
      fr: "Une montre Amazfit ne mesure pas la glycémie, mais elle peut afficher la mesure de ton capteur FreeStyle Libre, Dexcom ou Medtronic avec l'app Dulce pour Zepp OS. Installe-la depuis la boutique de l'app Zepp sur une Amazfit ronde avec Zepp OS 3 ou plus récent, puis saisis le code de la montre dans Dulce, dans Réglages › Montre Garmin ou Amazfit. Il faut Dulce Pro (14 jours d'essai gratuit) et ton téléphone connecté à la montre.",
      it: "Un orologio Amazfit non misura la glicemia, ma può mostrare la lettura del tuo sensore FreeStyle Libre, Dexcom o Medtronic con l'app Dulce per Zepp OS. Installala dallo store dell'app Zepp su un Amazfit rotondo con Zepp OS 3 o successivo, poi digita il codice dell'orologio in Dulce, in Impostazioni › Orologio Garmin o Amazfit. Servono Dulce Pro (14 giorni di prova gratuita) e il telefono connesso all'orologio.",
    },
    keywords: {
      es: ["glucosa en amazfit", "amazfit glucosa", "freestyle libre amazfit", "dexcom amazfit", "amazfit azúcar en sangre", "zepp os glucosa"],
      en: ["amazfit blood sugar", "glucose on amazfit", "libre amazfit", "dexcom amazfit", "amazfit gtr 4 glucose", "zepp os cgm app"],
      de: ["blutzucker amazfit", "amazfit blutzucker messen", "freestyle libre amazfit", "dexcom amazfit", "amazfit glukose anzeigen", "zepp os cgm app"],
      fr: ["glycémie amazfit", "amazfit glycémie", "freestyle libre amazfit", "dexcom amazfit", "montre amazfit diabète", "zepp os glycémie"],
      it: ["glicemia su amazfit", "amazfit glicemia", "freestyle libre amazfit", "dexcom amazfit", "amazfit misura glicemia", "zepp os glicemia"],
    },
    // PLACEHOLDER cover (shows Garmin watches): replace before publishing, see notes.
    image: "/guides/covers/amazfit-glucose.webp",
    imageAlt: {
      es: "La app de Dulce en un Amazfit redondo con glucosa, flecha de tendencia y gráfica",
      en: "The Dulce app on a round Amazfit watch with glucose, trend arrow and chart",
      de: "Die Dulce-App auf einer runden Amazfit mit Glukosewert, Trendpfeil und Kurve",
      fr: "L'app Dulce sur une Amazfit ronde avec glycémie, flèche de tendance et courbe",
      it: "L'app Dulce su un Amazfit rotondo con glicemia, freccia di tendenza e grafico",
    },
    related: ["garmin-watch", "apple-watch-glucose", "wear-os-glucose", "dexcom", "alerts"],
    faq: {
      es: [
        { q: "¿Puede un Amazfit medir la glucosa?", a: "No. Ningún Amazfit mide la glucosa por sí solo. Puede mostrar la lectura de un sensor que llevas en el cuerpo, como FreeStyle Libre o Dexcom, con una app como Dulce.", link: "apple-watch-glucose" },
        { q: "¿Funciona FreeStyle Libre con Amazfit?", a: "Sí, a través de Dulce. Dulce lee tu Libre mediante LibreLinkUp y la app para Zepp OS muestra la lectura, la flecha y una gráfica de 3 horas en un Amazfit redondo. El reloj no se conecta directamente al sensor." },
        { q: "¿Puedo ver mi Dexcom en un Amazfit?", a: "Sí. Conecta Dulce a Dexcom Share en el móvil y vincula el reloj con el código que muestra. Dexcom envía una lectura cada 5 minutos.", link: "dexcom" },
        { q: "¿Qué relojes Amazfit son compatibles con Dulce?", a: "Los redondos con Zepp OS 3 o posterior, como Balance, GTR 4, Falcon, T-Rex Ultra y el Cheetah redondo. Los cuadrados, como los Bip y los GTS, no son compatibles." },
        { q: "¿Me avisa el Amazfit si tengo una bajada?", a: "La app del reloj solo muestra lecturas y no tiene alarmas. Las alertas de Dulce llegan al móvil. Mantén activadas las alarmas de la app de tu sensor.", link: "alerts" },
      ],
      en: [
        { q: "Can an Amazfit watch measure blood sugar?", a: "No. No Amazfit measures glucose by itself. It can show the reading from a sensor you wear on your body, such as a FreeStyle Libre or a Dexcom, through an app like Dulce.", link: "apple-watch-glucose" },
        { q: "Does FreeStyle Libre work with Amazfit?", a: "Yes, through Dulce. Dulce reads your Libre through LibreLinkUp, and its Zepp OS app shows the reading, the arrow and a 3-hour chart on a round Amazfit. The watch doesn't connect to the sensor directly." },
        { q: "Can I see my Dexcom on an Amazfit?", a: "Yes. Connect Dulce to Dexcom Share on your phone, then link the watch with the code it shows. Dexcom sends one reading every 5 minutes.", link: "dexcom" },
        { q: "Which Amazfit watches work with Dulce?", a: "Round ones with Zepp OS 3 or later, such as the Balance, GTR 4, Falcon, T-Rex Ultra and the round Cheetah. Square models, such as the Bip and GTS lines, are not supported." },
        { q: "Will my Amazfit warn me about a low?", a: "The watch app only shows readings and has no alarms. Dulce's alerts arrive on your phone. Keep the alarms in your sensor's own app turned on.", link: "alerts" },
      ],
      de: [
        { q: "Kann eine Amazfit den Blutzucker messen?", a: "Nein. Keine Amazfit misst Glukose selbst. Sie kann aber mit einer App wie Dulce den Wert eines Sensors anzeigen, den du am Körper trägst, zum Beispiel FreeStyle Libre oder Dexcom.", link: "apple-watch-glucose" },
        { q: "Funktioniert FreeStyle Libre mit Amazfit?", a: "Ja, über Dulce. Dulce liest deinen Libre über LibreLinkUp, und die App für Zepp OS zeigt Wert, Pfeil und ein 3-Stunden-Diagramm auf einer runden Amazfit. Die Uhr verbindet sich nicht direkt mit dem Sensor." },
        { q: "Kann ich meinen Dexcom auf einer Amazfit sehen?", a: "Ja. Verbinde Dulce auf dem Handy mit Dexcom Share und verbinde dann die Uhr mit dem Code, den sie zeigt. Dexcom liefert alle 5 Minuten einen Wert.", link: "dexcom" },
        { q: "Welche Amazfit-Uhren funktionieren mit Dulce?", a: "Runde Uhren mit Zepp OS 3 oder neuer, zum Beispiel Balance, GTR 4, Falcon, T-Rex Ultra und die runde Cheetah. Eckige Modelle wie die Bip- und GTS-Reihe werden nicht unterstützt." },
        { q: "Warnt mich die Amazfit bei Unterzucker?", a: "Die Uhren-App zeigt nur Werte und hat keinen Alarm. Dulces Warnungen kommen auf dein Handy. Lass die Alarme in der App deines Sensors eingeschaltet.", link: "alerts" },
      ],
      fr: [
        { q: "Une montre Amazfit peut-elle mesurer la glycémie ?", a: "Non. Aucune Amazfit ne mesure le glucose toute seule. Elle peut afficher la mesure d'un capteur que tu portes sur toi, comme le FreeStyle Libre ou le Dexcom, avec une app comme Dulce.", link: "apple-watch-glucose" },
        { q: "Le FreeStyle Libre fonctionne-t-il avec Amazfit ?", a: "Oui, avec Dulce. Dulce lit ton Libre via LibreLinkUp, et son app pour Zepp OS affiche la mesure, la flèche et un graphique de 3 heures sur une Amazfit ronde. La montre ne se connecte pas directement au capteur." },
        { q: "Puis-je voir mon Dexcom sur une Amazfit ?", a: "Oui. Connecte Dulce à Dexcom Share sur ton téléphone, puis associe la montre avec le code qu'elle affiche. Dexcom envoie une mesure toutes les 5 minutes.", link: "dexcom" },
        { q: "Quelles montres Amazfit sont compatibles avec Dulce ?", a: "Les montres rondes avec Zepp OS 3 ou plus récent, comme la Balance, la GTR 4, la Falcon, la T-Rex Ultra et la Cheetah ronde. Les modèles carrés, comme les gammes Bip et GTS, ne sont pas compatibles." },
        { q: "Mon Amazfit me prévient-elle en cas d'hypo ?", a: "L'app montre affiche seulement les mesures et n'a pas d'alarme. Les alertes de Dulce arrivent sur ton téléphone. Garde les alarmes de l'app de ton capteur activées.", link: "alerts" },
      ],
      it: [
        { q: "Un Amazfit può misurare la glicemia?", a: "No. Nessun Amazfit misura il glucosio da solo. Può mostrare la lettura di un sensore che porti sul corpo, come FreeStyle Libre o Dexcom, con un'app come Dulce.", link: "apple-watch-glucose" },
        { q: "FreeStyle Libre funziona con Amazfit?", a: "Sì, tramite Dulce. Dulce legge il tuo Libre tramite LibreLinkUp e la sua app per Zepp OS mostra la lettura, la freccia e un grafico di 3 ore su un Amazfit rotondo. L'orologio non si collega direttamente al sensore." },
        { q: "Posso vedere il mio Dexcom su un Amazfit?", a: "Sì. Collega Dulce a Dexcom Share sul telefono, poi collega l'orologio con il codice che mostra. Dexcom invia una lettura ogni 5 minuti.", link: "dexcom" },
        { q: "Quali orologi Amazfit funzionano con Dulce?", a: "Quelli rotondi con Zepp OS 3 o successivo, come Balance, GTR 4, Falcon, T-Rex Ultra e il Cheetah rotondo. I modelli quadrati, come le linee Bip e GTS, non sono supportati." },
        { q: "L'Amazfit mi avvisa in caso di ipoglicemia?", a: "L'app dell'orologio mostra solo le letture e non ha allarmi. Gli avvisi di Dulce arrivano sul telefono. Tieni attivi gli allarmi nell'app del tuo sensore.", link: "alerts" },
      ],
    },
  },
  {
    id: "dexcom-not-working",
    category: "help",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    slug: {
      es: "dexcom-follow-no-funciona",
      en: "dexcom-follow-not-working",
      de: "dexcom-follow-funktioniert-nicht",
      fr: "dexcom-follow-ne-fonctionne-pas",
      it: "dexcom-follow-non-funziona",
    },
    title: {
      es: "Dexcom Follow no funciona: sin datos o sin invitación",
      en: "Dexcom Follow not working: no data, Share or invitation",
      de: "Dexcom Follow funktioniert nicht: keine Daten, was tun?",
      fr: "Dexcom Follow ne fonctionne pas : données ou invitation",
      it: "Dexcom Follow non funziona: nessun dato o invito",
    },
    description: {
      es: "¿Dexcom Follow sin datos o sin actualizar? Mira si Dexcom está caído y revisa internet, Share, la app y la invitación que no llega, paso a paso.",
      en: "Dexcom Follow shows no data or stopped updating? Check if Dexcom is down, then fix internet, Share, a closed app or a missing invitation, step by step.",
      de: "Dexcom Follow zeigt keine Daten? Prüf, ob Dexcom gestört ist, und behebe Internet, Share, beendete App oder fehlende Einladung Schritt für Schritt.",
      fr: "Dexcom Follow sans données ou figé ? Vérifie si Dexcom est en panne, puis internet, Share, l'app fermée ou l'invitation qui n'arrive pas, pas à pas.",
      it: "Dexcom Follow senza dati o fermo? Controlla se Dexcom ha un guasto, poi internet, Share, l'app chiusa o l'invito che non arriva, passo dopo passo.",
    },
    summary: {
      es: "Dexcom Follow deja de mostrar datos cuando el móvil de quien lleva el sensor no sube lecturas, cuando Share está desactivado o cuando los servidores de Dexcom fallan. Mira primero status.dexcom.com y comprueba después que ese móvil tiene internet, que la app de Dexcom sigue abierta y que el seguidor está en la lista de Share. Si la invitación no llega, revisa el correo exacto y la carpeta de spam, y envíala otra vez.",
      en: "Dexcom Follow stops showing data when the wearer's phone isn't uploading readings, when Share is off, or when Dexcom's servers are down. Check status.dexcom.com first, then make sure that phone has internet, the Dexcom app is still running and the follower is on the Share list. If an invitation didn't arrive, check the exact email address and the spam folder, then send it again.",
      de: "Dexcom Follow zeigt keine Daten mehr, wenn das Handy mit dem Sensor keine Werte hochlädt, Share ausgeschaltet ist oder die Server von Dexcom gestört sind. Sieh zuerst auf status.dexcom.com nach und prüf dann, ob dieses Handy Internet hat, die Dexcom-App noch läuft und der Follower auf der Share-Liste steht. Kommt die Einladung nicht an, prüf die genaue E-Mail-Adresse und den Spam-Ordner und schick sie noch einmal.",
      fr: "Dexcom Follow n'affiche plus de données quand le téléphone relié au capteur n'envoie rien, quand Share est désactivé ou quand les serveurs de Dexcom sont en panne. Regarde d'abord status.dexcom.com, puis vérifie que ce téléphone a internet, que l'app Dexcom est ouverte et que l'abonné est dans la liste Share. Si l'invitation n'arrive pas, vérifie l'adresse exacte et les spams, puis renvoie-la.",
      it: "Dexcom Follow smette di mostrare dati quando il telefono di chi porta il sensore non carica le letture, quando Share è spento o quando i server di Dexcom hanno un guasto. Guarda prima status.dexcom.com, poi controlla che quel telefono abbia internet, che l'app Dexcom sia aperta e che il follower sia nella lista di Share. Se l'invito non arriva, controlla l'indirizzo esatto e lo spam, poi invialo di nuovo.",
    },
    keywords: {
      es: ["dexcom follow no funciona", "dexcom follow sin datos", "dexcom share no funciona", "dexcom follow no se actualiza", "no llega la invitación de dexcom", "dexcom caído"],
      en: ["dexcom follow not working", "dexcom share not working", "dexcom follow no data", "dexcom follow not updating", "dexcom share invitation not received", "dexcom servers down"],
      de: ["dexcom follow funktioniert nicht", "dexcom follow keine daten", "dexcom share funktioniert nicht", "dexcom follow aktualisiert nicht", "dexcom einladung kommt nicht an", "dexcom störung"],
      fr: ["dexcom follow ne fonctionne pas", "dexcom follow pas de données", "dexcom share ne fonctionne pas", "dexcom follow ne se met pas à jour", "invitation dexcom non reçue", "panne dexcom"],
      it: ["dexcom follow non funziona", "dexcom follow nessun dato", "dexcom share non funziona", "dexcom follow non si aggiorna", "invito dexcom non arriva", "dexcom server down"],
    },
    image: "/guides/covers/dexcom-not-working.webp",
    imageAlt: {
      es: "Lista de comprobaciones cuando Dexcom Follow no muestra datos",
      en: "Checklist for when Dexcom Follow shows no data",
      de: "Checkliste, wenn Dexcom Follow keine Daten zeigt",
      fr: "Liste de vérifications quand Dexcom Follow n'affiche aucune donnée",
      it: "Lista di controlli quando Dexcom Follow non mostra dati",
    },
    related: ["dexcom", "dexcom-follow-alternative", "dexcom-g7", "family-sharing", "librelinkup-not-working"],
    faq: {
      es: [
        { q: "¿Por qué Dexcom Follow no muestra datos?", a: "Casi siempre porque el móvil de quien lleva el sensor no está subiendo lecturas. Necesita datos móviles o wifi, la app de Dexcom tiene que seguir abierta y Share debe estar activado. Mira también status.dexcom.com por si hay una caída." },
        { q: "¿Cómo sé si Dexcom está caído?", a: "En status.dexcom.com, la página de estado de la propia Dexcom. Muestra por separado la app Follow, las apps de los sensores y el registro de usuarios. Durante una interrupción conocida, Dexcom la actualiza cada 2 horas." },
        { q: "¿Por qué no llega la invitación de Dexcom Share?", a: "Llega por correo electrónico, así que revisa la dirección exacta y la carpeta de spam. Si Follow muestra que te han eliminado, acepta primero ese aviso, porque hasta entonces no se puede enviar otra invitación." },
        { q: "¿Funciona Dexcom Follow entre países distintos?", a: "Sí, con la app Follow actual. Dexcom indica que la nueva versión añade la sincronización entre regiones y que las anteriores ya no se actualizan. Si vivís en países distintos, instala primero la versión actual." },
        { q: "¿Funciona Dulce si Dexcom Share está caído?", a: "No recibe lecturas nuevas. Dulce lee los mismos datos de Dexcom Share. Siempre muestra de cuándo es la última lectura y, si es demasiado antigua, oculta la cifra y muestra desde qué hora no hay datos.", link: "dexcom" },
      ],
      en: [
        { q: "Why does Dexcom Follow show no data?", a: "Almost always because the wearer's phone isn't uploading readings. It needs mobile data or Wi-Fi, the Dexcom app has to keep running and Share must be on. Check status.dexcom.com too, in case there is an outage." },
        { q: "How do I know if Dexcom is down?", a: "Look at status.dexcom.com, Dexcom's own status page. It lists the Follow app, the sensor apps and user registration separately. During a known interruption, Dexcom updates it every 2 hours." },
        { q: "Why didn't my Dexcom Share invitation arrive?", a: "It comes by email, so check the exact address and the spam folder. If Follow says you were removed, acknowledge that status first, because a new invitation can't be sent until you do." },
        { q: "Does Dexcom Follow work between different countries?", a: "Yes, with the current Follow app. Dexcom says the new version adds syncing across regions and that older versions no longer get updates. If you live in different countries, install the current version first." },
        { q: "Does Dulce work when Dexcom Share is down?", a: "It gets no new readings. Dulce reads the same Dexcom Share data. It always shows how old the last reading is, and once it is too old it hides the number and shows since when there is no data.", link: "dexcom" },
      ],
      de: [
        { q: "Warum zeigt Dexcom Follow keine Daten?", a: "Fast immer, weil das Handy mit dem Sensor keine Werte hochlädt. Es braucht mobile Daten oder WLAN, die Dexcom-App muss weiterlaufen und Share muss aktiviert sein. Sieh auch auf status.dexcom.com nach, falls es eine Störung gibt." },
        { q: "Wie erkenne ich, ob Dexcom gestört ist?", a: "Auf status.dexcom.com, der eigenen Statusseite von Dexcom. Sie zeigt die Follow-App, die Sensor-Apps und die Registrierung getrennt. Bei einer bekannten Störung aktualisiert Dexcom sie alle 2 Stunden." },
        { q: "Warum kommt die Einladung von Dexcom Share nicht an?", a: "Sie kommt per E-Mail, prüf also die genaue Adresse und den Spam-Ordner. Zeigt Follow, dass du entfernt wurdest, bestätige das zuerst, denn vorher lässt sich keine neue Einladung senden." },
        { q: "Funktioniert Dexcom Follow zwischen verschiedenen Ländern?", a: "Ja, mit der aktuellen Follow-App. Laut Dexcom synchronisiert die neue Version über Regionen hinweg, und ältere bekommen keine Updates mehr. Lebt ihr in verschiedenen Ländern, installier zuerst die aktuelle Version." },
        { q: "Funktioniert Dulce, wenn Dexcom Share ausfällt?", a: "Neue Werte kommen dann nicht an. Dulce liest dieselben Daten aus Dexcom Share. Es zeigt immer, wie alt der letzte Wert ist. Ist er zu alt, blendet Dulce die Zahl aus und zeigt, seit wann Daten fehlen.", link: "dexcom" },
      ],
      fr: [
        { q: "Pourquoi Dexcom Follow n'affiche aucune donnée ?", a: "Presque toujours parce que le téléphone relié au capteur n'envoie pas de mesures. Il lui faut des données mobiles ou du Wi-Fi, l'app Dexcom doit rester ouverte et Share doit être activé. Regarde aussi status.dexcom.com en cas de panne." },
        { q: "Comment savoir si Dexcom est en panne ?", a: "Sur status.dexcom.com, la page d'état de Dexcom. Elle affiche séparément l'app Follow, les apps des capteurs et la création de comptes. Pendant une interruption connue, Dexcom la met à jour toutes les 2 heures." },
        { q: "Pourquoi l'invitation Dexcom Share n'arrive pas ?", a: "Elle arrive par e-mail : vérifie l'adresse exacte et les spams. Si Follow indique que tu as été supprimé, valide d'abord cet état, car aucune nouvelle invitation ne peut partir avant." },
        { q: "Dexcom Follow fonctionne-t-il entre deux pays ?", a: "Oui, avec l'app Follow actuelle. Dexcom indique que la nouvelle version synchronise entre régions et que les anciennes ne sont plus mises à jour. Si vous vivez dans des pays différents, installe d'abord la version actuelle." },
        { q: "Dulce fonctionne-t-il si Dexcom Share est en panne ?", a: "Il ne reçoit pas de nouvelles mesures. Dulce lit les mêmes données Dexcom Share. Il affiche toujours l'âge de la dernière mesure et, si elle est trop ancienne, il masque la valeur et indique depuis quand il n'y a plus de données.", link: "dexcom" },
      ],
      it: [
        { q: "Perché Dexcom Follow non mostra dati?", a: "Quasi sempre perché il telefono di chi porta il sensore non carica le letture. Servono dati cellulare o Wi-Fi, l'app Dexcom deve restare aperta e Share deve essere attivo. Guarda anche status.dexcom.com, nel caso ci sia un guasto." },
        { q: "Come faccio a sapere se Dexcom ha un guasto?", a: "Su status.dexcom.com, la pagina di stato di Dexcom. Elenca separatamente l'app Follow, le app dei sensori e la registrazione degli utenti. Durante un'interruzione nota, Dexcom la aggiorna ogni 2 ore." },
        { q: "Perché non arriva l'invito di Dexcom Share?", a: "Arriva per email, quindi controlla l'indirizzo esatto e lo spam. Se Follow mostra che sei stato rimosso, conferma prima quello stato, perché fino ad allora non si può inviare un nuovo invito." },
        { q: "Dexcom Follow funziona tra Paesi diversi?", a: "Sì, con l'app Follow attuale. Dexcom indica che la nuova versione aggiunge la sincronizzazione tra Paesi e che le precedenti non vengono più aggiornate. Se vivete in Paesi diversi, installa prima la versione attuale." },
        { q: "Dulce funziona se Dexcom Share ha un guasto?", a: "Non riceve nuove letture. Dulce legge gli stessi dati di Dexcom Share. Mostra sempre a quando risale l'ultima lettura e, se è troppo vecchia, nasconde il valore e indica da che ora mancano i dati.", link: "dexcom" },
      ],
    },
  },
  {
    id: "eversense",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    slug: {
      es: "eversense-365-apple-watch-pantalla-de-bloqueo",
      en: "eversense-365-apple-watch-lock-screen-widget",
      de: "eversense-365-apple-watch-sperrbildschirm",
      fr: "eversense-365-apple-watch-ecran-verrouille",
      it: "eversense-365-apple-watch-schermata-di-blocco",
    },
    title: {
      es: "Eversense 365 en Apple Watch, widget y pantalla de bloqueo",
      en: "Eversense 365 on Apple Watch, Lock Screen and widgets",
      de: "Eversense 365 auf Apple Watch, Sperrbildschirm und Widget",
      fr: "Eversense 365 sur Apple Watch, écran verrouillé et widget",
      it: "Eversense 365 su Apple Watch, schermata di blocco e widget",
    },
    description: {
      es: "Cómo ver la glucosa de tu Eversense 365 o E3 en la pantalla de bloqueo, en widgets y en el Apple Watch con Dulce, con una cuenta de Eversense NOW.",
      en: "See your Eversense 365 or E3 glucose on the iPhone Lock Screen, in widgets and on Apple Watch with Dulce, using an Eversense NOW follower account.",
      de: "So siehst du den Wert deines Eversense 365 oder E3 auf Sperrbildschirm, in Widgets und auf der Apple Watch mit Dulce, über ein Eversense NOW-Konto.",
      fr: "Voir la glycémie de ton Eversense 365 ou E3 sur l'écran verrouillé, en widget et sur l'Apple Watch avec Dulce, grâce à un compte Eversense NOW.",
      it: "Vedi la glicemia del tuo Eversense 365 o E3 su schermata di blocco, widget e Apple Watch con Dulce, usando un account follower di Eversense NOW.",
    },
    summary: {
      es: "Sí, con Dulce puedes ver la glucosa de tu Eversense 365 o E3 en la pantalla de bloqueo del iPhone, en widgets, en el Apple Watch y, con iOS 26, en CarPlay. Dulce la lee de Eversense NOW con una segunda cuenta que sigue a quien lleva el sensor, porque la cuenta propia de esa persona no funciona. Las alertas por vibración del transmisor siguen siendo de Eversense, y Dulce no las sustituye.",
      en: "Yes, with Dulce you can see your Eversense 365 or E3 glucose on the iPhone Lock Screen, in widgets, on Apple Watch and, with iOS 26, on CarPlay. Dulce reads it from Eversense NOW with a second account that follows the wearer, because the wearer's own Eversense account doesn't work. The transmitter's vibration alerts stay with Eversense, and Dulce doesn't replace them.",
      de: "Ja, mit Dulce siehst du den Wert deines Eversense 365 oder E3 auf dem iPhone-Sperrbildschirm, in Widgets, auf der Apple Watch und mit iOS 26 in CarPlay. Dulce liest ihn aus Eversense NOW mit einem zweiten Konto, das der Person mit dem Sensor folgt, denn ihr eigenes Eversense-Konto funktioniert nicht. Die Vibrationsalarme des Transmitters kommen weiter von Eversense, Dulce ersetzt sie nicht.",
      fr: "Oui, avec Dulce tu peux voir la glycémie de ton Eversense 365 ou E3 sur l'écran verrouillé de l'iPhone, en widget, sur l'Apple Watch et, avec iOS 26, dans CarPlay. Dulce la lit dans Eversense NOW avec un deuxième compte qui suit la personne portant le capteur, car le compte de cette personne ne fonctionne pas. Les alertes par vibration du transmetteur restent celles d'Eversense, et Dulce ne les remplace pas.",
      it: "Sì, con Dulce puoi vedere la glicemia del tuo Eversense 365 o E3 sulla schermata di blocco dell'iPhone, nei widget, su Apple Watch e, con iOS 26, su CarPlay. Dulce la legge da Eversense NOW con un secondo account che segue chi porta il sensore, perché l'account di quella persona non funziona. Gli avvisi con vibrazione del trasmettitore restano di Eversense, e Dulce non li sostituisce.",
    },
    keywords: {
      es: ["eversense 365 apple watch", "eversense widget iphone", "eversense pantalla de bloqueo", "eversense now", "alternativa eversense now", "eversense carplay", "seguir eversense familia"],
      en: ["eversense 365 apple watch", "eversense widget iphone", "eversense lock screen", "eversense follow app", "eversense now alternative", "eversense carplay", "eversense live activity"],
      de: ["eversense 365 apple watch", "eversense widget iphone", "eversense sperrbildschirm", "eversense now", "eversense now alternative", "eversense carplay", "eversense follower app"],
      fr: ["eversense 365 apple watch", "eversense widget iphone", "eversense écran verrouillé", "eversense now", "alternative eversense now", "eversense carplay", "suivre eversense famille"],
      it: ["eversense 365 apple watch", "eversense widget iphone", "eversense schermata di blocco", "eversense now", "alternativa eversense now", "eversense carplay", "seguire eversense famiglia"],
    },
    image: "/guides/covers/eversense.webp",
    imageAlt: {
      es: "Glucosa de Eversense en Dulce en el Apple Watch y la pantalla de bloqueo del iPhone",
      en: "Eversense glucose in Dulce on Apple Watch and the iPhone Lock Screen",
      de: "Eversense-Glukose in Dulce auf Apple Watch und iPhone-Sperrbildschirm",
      fr: "Glycémie Eversense dans Dulce sur l'Apple Watch et l'écran verrouillé de l'iPhone",
      it: "Glicemia Eversense in Dulce su Apple Watch e sulla schermata di blocco dell'iPhone",
    },
    related: ["lock-screen", "apple-watch", "widgets", "family-sharing", "medtronic-carelink"],
    faq: {
      es: [
        { q: "¿Puedo ver mi Eversense en el Apple Watch con Dulce?", a: "Sí. Dulce tiene una app para el reloj y complicaciones que muestran la glucosa de Eversense 365 y E3. Es una función de Dulce Pro, con 14 días de prueba gratis." },
        { q: "¿Por qué no funciona mi propia cuenta de Eversense?", a: "Porque Dulce lee Eversense NOW, y tu cuenta no sigue a nadie. Invita un segundo correo en Menu, Share My Data, My Circle, crea con él una cuenta de Eversense NOW y entra en Dulce con esa cuenta." },
        { q: "¿Cada cuánto se actualiza?", a: "Senseonics indica una lectura cada 5 minutos en Eversense 365, y que Eversense NOW se actualiza más o menos cada 5 minutos con internet. No verás un número nuevo cada minuto." },
        { q: "¿Hay un widget de Eversense para el iPhone?", a: "Sí, los widgets de Dulce son gratis y necesitan iOS 18 o posterior. Con Eversense todavía no piden la lectura por su cuenta, así que pueden ir con retraso. La Live Activity sigue mejor el ritmo." },
        { q: "¿Sustituye Dulce las alertas de Eversense?", a: "No. Dulce tiene sus propias alertas, pero no es un producto sanitario. Las vibraciones del transmisor y las alertas de la app de Eversense siguen siendo de Eversense, así que déjalas activadas." },
      ],
      en: [
        { q: "Can I see my Eversense on Apple Watch with Dulce?", a: "Yes. Dulce has a watch app and complications that show Eversense 365 and E3 glucose. It is a Dulce Pro feature, with a 14-day free trial." },
        { q: "Why doesn't my own Eversense account work?", a: "Because Dulce reads Eversense NOW, and your own account follows nobody. Invite a second email in Menu, Share My Data, My Circle, create an Eversense NOW account with it and sign in to Dulce with that account." },
        { q: "How often does it update?", a: "Senseonics states a reading every 5 minutes for Eversense 365, and that Eversense NOW refreshes about every 5 minutes with internet. You won't see a new number every minute." },
        { q: "Is there an Eversense widget for iPhone?", a: "Yes, Dulce's widgets are free and need iOS 18 or later. With Eversense they can't fetch a reading on their own yet, so they can lag. The Live Activity keeps up better." },
        { q: "Does Dulce replace Eversense alerts?", a: "No. Dulce has its own alerts, but it is not a medical device. The transmitter's vibrations and the Eversense app's alerts belong to Eversense, so keep them on." },
      ],
      de: [
        { q: "Kann ich meinen Eversense mit Dulce auf der Apple Watch sehen?", a: "Ja. Dulce hat eine App für die Uhr und Komplikationen, die den Wert von Eversense 365 und E3 zeigen. Das ist eine Funktion von Dulce Pro, mit 14 Tagen kostenloser Testzeit." },
        { q: "Warum funktioniert mein eigenes Eversense-Konto nicht?", a: "Weil Dulce Eversense NOW liest und dein eigenes Konto niemandem folgt. Lade unter Menu, Share My Data, My Circle eine zweite E-Mail ein, lege damit ein Eversense NOW-Konto an und melde dich in Dulce mit diesem Konto an." },
        { q: "Wie oft aktualisiert es sich?", a: "Senseonics nennt für Eversense 365 einen Wert alle 5 Minuten, und Eversense NOW aktualisiert sich mit Internet etwa alle 5 Minuten. Du siehst also nicht jede Minute eine neue Zahl." },
        { q: "Gibt es ein Eversense-Widget für das iPhone?", a: "Ja, die Widgets von Dulce sind kostenlos und brauchen iOS 18 oder neuer. Bei Eversense rufen sie Werte noch nicht selbst ab und können hinterherhinken. Die Live-Aktivität hält besser Schritt." },
        { q: "Ersetzt Dulce die Alarme von Eversense?", a: "Nein. Dulce hat eigene Warnungen, ist aber kein Medizinprodukt. Die Vibration des Transmitters und die Alarme der Eversense-App gehören zu Eversense, lass sie also eingeschaltet." },
      ],
      fr: [
        { q: "Puis-je voir mon Eversense sur l'Apple Watch avec Dulce ?", a: "Oui. Dulce a une app pour la montre et des complications qui affichent la glycémie d'Eversense 365 et E3. C'est une fonction de Dulce Pro, avec 14 jours d'essai gratuit." },
        { q: "Pourquoi mon propre compte Eversense ne marche pas ?", a: "Parce que Dulce lit Eversense NOW, et que ton compte ne suit personne. Invite une deuxième adresse dans Menu, Share My Data, My Circle, crée avec elle un compte Eversense NOW et connecte-toi à Dulce avec ce compte." },
        { q: "À quelle fréquence ça se met à jour ?", a: "Senseonics annonce une mesure toutes les 5 minutes pour Eversense 365, et une actualisation d'Eversense NOW environ toutes les 5 minutes avec internet. Tu ne verras pas un nouveau chiffre chaque minute." },
        { q: "Existe-t-il un widget Eversense pour iPhone ?", a: "Oui, les widgets de Dulce sont gratuits et demandent iOS 18 ou plus récent. Avec Eversense, ils ne vont pas encore chercher la mesure seuls et peuvent avoir du retard. L'Activité en direct suit mieux le rythme." },
        { q: "Dulce remplace-t-il les alertes d'Eversense ?", a: "Non. Dulce a ses propres alertes, mais ce n'est pas un dispositif médical. Les vibrations du transmetteur et les alertes de l'app Eversense restent celles d'Eversense, donc garde-les activées." },
      ],
      it: [
        { q: "Posso vedere il mio Eversense su Apple Watch con Dulce?", a: "Sì. Dulce ha un'app per l'orologio e complicazioni che mostrano la glicemia di Eversense 365 ed E3. È una funzione di Dulce Pro, con 14 giorni di prova gratuita." },
        { q: "Perché il mio account Eversense non funziona?", a: "Perché Dulce legge Eversense NOW e il tuo account non segue nessuno. Invita una seconda email in Menu, Share My Data, My Circle, crea con quella un account Eversense NOW e accedi a Dulce con quell'account." },
        { q: "Ogni quanto si aggiorna?", a: "Senseonics indica una lettura ogni 5 minuti per Eversense 365 e un aggiornamento di Eversense NOW circa ogni 5 minuti con internet. Non vedrai un numero nuovo ogni minuto." },
        { q: "Esiste un widget Eversense per iPhone?", a: "Sì, i widget di Dulce sono gratis e richiedono iOS 18 o successivo. Con Eversense non recuperano ancora la lettura da soli, quindi possono essere in ritardo. L'Attività in tempo reale tiene meglio il passo." },
        { q: "Dulce sostituisce gli avvisi di Eversense?", a: "No. Dulce ha i propri avvisi, ma non è un dispositivo medico. Le vibrazioni del trasmettitore e gli avvisi dell'app Eversense restano di Eversense, quindi tienili attivi." },
      ],
    },
  },
  {
    id: "glucose-on-tv",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    slug: {
      es: "ver-glucosa-en-la-tele-dexcom-libre",
      en: "show-glucose-on-tv-dexcom-libre",
      de: "glukose-auf-dem-fernseher-anzeigen-dexcom-libre",
      fr: "afficher-glycemie-sur-la-tele-dexcom-libre",
      it: "vedere-glicemia-sulla-tv-dexcom-libre",
    },
    title: {
      es: "Ver la glucosa en la tele: Dexcom y Libre en grande",
      en: "Show your glucose on a TV: Dexcom and Libre",
      de: "Glukose auf dem Fernseher anzeigen: Dexcom und Libre",
      fr: "Afficher sa glycémie sur la télé : Dexcom et Libre",
      it: "Vedere la glicemia sulla TV: Dexcom e Libre",
    },
    description: {
      es: "Cómo ver tu glucosa de Dexcom o Libre en la tele con su propio navegador: vincularla con un código, activar el sonido y qué hacer con un Apple TV.",
      en: "How to see Dexcom or Libre glucose on a TV using its own web browser: link it with a code, turn on the sound for lows, and what to do with Apple TV.",
      de: "So siehst du deine Dexcom- oder Libre-Werte auf dem Fernseher, direkt im Browser: per Code verbinden, Ton einschalten und was mit Apple TV geht.",
      fr: "Comment voir ta glycémie Dexcom ou Libre sur la télé, dans son navigateur : l'associer avec un code, activer le son et que faire avec une Apple TV.",
      it: "Come vedere la glicemia Dexcom o Libre sulla TV dal suo browser: collegarla con un codice, attivare il suono e cosa fare con una Apple TV.",
    },
    summary: {
      es: "Para ver tu glucosa en la tele, abre dulceglucosa.com/tv en su navegador y vincúlala con el código de la pantalla desde Dulce, en Ajustes › Chrome en un ordenador. La tele muestra la última lectura en grande, la flecha de tendencia y una gráfica de 3, 6 o 12 horas, y puede pitar con los bajos y los altos mientras la página está abierta. Requiere Dulce Pro en el móvil o seguir a alguien que lo tenga, y en un Apple TV se duplica la pantalla del iPhone.",
      en: "To show your glucose on a TV, open dulceglucosa.com/tv in the TV's web browser and link it with the code on screen from Dulce, under Settings › Chrome on a computer. The TV shows your latest reading in large numbers, the trend arrow and a 3, 6 or 12 hour chart, and it can beep for lows and highs while the page is open. It needs Dulce Pro on the phone, or following someone who has it, and on Apple TV you mirror your iPhone instead.",
      de: "Um deine Glukose auf dem Fernseher zu sehen, öffnest du dulceglucosa.com/tv in seinem Browser und verbindest ihn mit dem angezeigten Code in Dulce, unter Einstellungen › Chrome auf einem Computer. Der Fernseher zeigt den letzten Wert groß, den Trendpfeil und einen Verlauf über 3, 6 oder 12 Stunden und kann bei tiefen und hohen Werten piepen, solange die Seite offen ist. Du brauchst Dulce Pro auf dem Handy oder folgst jemandem, der es hat, und bei Apple TV spiegelst du dein iPhone.",
      fr: "Pour afficher ta glycémie sur la télé, ouvre dulceglucosa.com/tv dans son navigateur et associe-la avec le code affiché depuis Dulce, dans Réglages › Chrome sur un ordinateur. La télé montre ta dernière mesure en grand, la flèche de tendance et une courbe de 3, 6 ou 12 heures, et peut biper pour les valeurs basses et hautes tant que la page est ouverte. Il faut Dulce Pro sur le téléphone, ou suivre quelqu'un qui l'a, et avec une Apple TV tu recopies l'écran de l'iPhone.",
      it: "Per vedere la glicemia sulla TV, apri dulceglucosa.com/tv nel suo browser e collegala con il codice sullo schermo da Dulce, in Impostazioni › Chrome su un computer. La TV mostra l'ultima lettura in grande, la freccia di tendenza e un grafico di 3, 6 o 12 ore, e può emettere un bip per i valori bassi e alti finché la pagina è aperta. Serve Dulce Pro sul telefono, oppure seguire qualcuno che lo ha, e con una Apple TV si duplica lo schermo dell'iPhone.",
    },
    keywords: {
      es: ["ver glucosa en la tele", "dexcom en la tv", "freestyle libre en la televisión", "glucosa en pantalla grande", "dexcom apple tv", "pantalla de glucosa para el dormitorio", "nightscout en la tele"],
      en: ["show glucose on tv", "dexcom on tv", "libre glucose on tv", "glucose monitor big screen", "dexcom apple tv", "cgm display for bedroom", "nightscout tv display"],
      de: ["glukose auf dem fernseher", "dexcom auf dem fernseher", "freestyle libre auf dem tv", "blutzucker auf großem bildschirm", "dexcom apple tv", "cgm anzeige schlafzimmer", "nightscout auf dem fernseher"],
      fr: ["glycémie sur la télé", "dexcom sur la télé", "freestyle libre sur tv", "glycémie sur grand écran", "dexcom apple tv", "écran glycémie chambre", "nightscout sur la télé"],
      it: ["glicemia sulla tv", "dexcom sulla tv", "freestyle libre sulla tv", "glicemia su grande schermo", "dexcom apple tv", "schermo glicemia camera", "nightscout sulla tv"],
    },
    image: "/guides/covers/glucose-on-tv.webp",
    imageAlt: {
      es: "Tres pasos para ver tu glucosa en la tele con Dulce",
      en: "Three steps to show your glucose on a TV with Dulce",
      de: "Drei Schritte, um deine Glukose mit Dulce auf dem Fernseher zu sehen",
      fr: "Trois étapes pour afficher ta glycémie sur la télé avec Dulce",
      it: "Tre passaggi per vedere la glicemia sulla TV con Dulce",
    },
    related: ["glucose-on-computer", "night-lows", "follow-several-people", "nightscout", "widgets"],
    faq: {
      es: [
        { q: "¿Puedo ver Dexcom en la tele?", a: "Sí. Dulce lee Dexcom Share y muestra la lectura en el navegador de la tele, en dulceglucosa.com/tv. Con Dexcom llega un valor nuevo cada 5 minutos aproximadamente. Vinculas la tele una vez con un código desde el móvil." },
        { q: "¿Funciona con FreeStyle Libre?", a: "Sí, a través de LibreLinkUp, con una lectura por minuto más o menos. En la tele no se escribe ninguna contraseña de LibreLinkUp." },
        { q: "¿Hay una app de Dulce para Apple TV?", a: "No, y el Apple TV no tiene navegador. Abre Dulce en el iPhone y elige Duplicar pantalla en el Centro de control para verlo en el Apple TV." },
        { q: "¿La tele me avisa si tengo un bajo?", a: "Puede pitar si activas el sonido y dejas la página abierta con la tele encendida, según los límites de alerta de tu móvil. No es una alarma médica. Mantén activadas las alertas del móvil y las alarmas de tu sensor.", link: "alerts" },
        { q: "¿Necesito Dulce Pro para verlo en la tele?", a: "Sí, en el móvil que vincula la tele. Dulce Pro tiene una prueba gratis. Si tu móvil sigue a alguien que ya tiene Dulce Pro, puedes vincular tu tele sin suscripción propia." },
      ],
      en: [
        { q: "Can I see my Dexcom on a TV?", a: "Yes. Dulce reads Dexcom Share and shows the reading in the TV's web browser at dulceglucosa.com/tv. With Dexcom a new value arrives about every 5 minutes. You link the TV once with a code from your phone." },
        { q: "Does it work with FreeStyle Libre?", a: "Yes, through LibreLinkUp, with about one reading a minute. You don't type a LibreLinkUp password on the TV." },
        { q: "Is there a Dulce app for Apple TV?", a: "No, and Apple TV has no web browser. Open Dulce on your iPhone and choose Screen Mirroring in Control Center to see it on the Apple TV." },
        { q: "Will the TV warn me about a low?", a: "It can beep if you turn on the sound and keep the page open with the TV on, using the alert limits from your phone. It is not a medical alarm. Keep the alerts on your phone and your sensor's own alarms on.", link: "alerts" },
        { q: "Do I need Dulce Pro to use a TV?", a: "Yes, on the phone that links the TV. Dulce Pro has a free trial. If your phone follows someone who already has Dulce Pro, you can link your TV without a subscription of your own." },
      ],
      de: [
        { q: "Kann ich Dexcom auf dem Fernseher sehen?", a: "Ja. Dulce liest Dexcom Share und zeigt den Wert im Browser des Fernsehers unter dulceglucosa.com/tv. Bei Dexcom kommt etwa alle 5 Minuten ein neuer Wert. Den Fernseher verbindest du einmal mit einem Code über dein Handy." },
        { q: "Klappt das auch mit FreeStyle Libre?", a: "Ja, über LibreLinkUp, mit etwa einem Wert pro Minute. Auf dem Fernseher gibst du kein LibreLinkUp-Passwort ein." },
        { q: "Gibt es eine Dulce-App für Apple TV?", a: "Nein, und Apple TV hat keinen Browser. Öffne Dulce auf dem iPhone und wähl im Kontrollzentrum Bildschirmsynchronisierung, dann siehst du es auf dem Apple TV." },
        { q: "Warnt mich der Fernseher bei einem tiefen Wert?", a: "Er kann piepen, wenn du den Ton einschaltest und die Seite bei laufendem Fernseher offen bleibt. Dabei gelten die Alarmgrenzen von deinem Handy. Ein medizinischer Alarm ist das nicht. Lass die Alarme auf dem Handy und die Alarme deines Sensors an.", link: "alerts" },
        { q: "Brauche ich Dulce Pro für den Fernseher?", a: "Ja, auf dem Handy, das den Fernseher verbindet. Dulce Pro kannst du kostenlos testen. Folgt dein Handy jemandem, der Dulce Pro schon hat, kannst du deinen Fernseher ohne eigenes Abo verbinden." },
      ],
      fr: [
        { q: "Puis-je voir mon Dexcom sur la télé ?", a: "Oui. Dulce lit Dexcom Share et affiche la mesure dans le navigateur de la télé, sur dulceglucosa.com/tv. Avec Dexcom, une nouvelle valeur arrive environ toutes les 5 minutes. Tu associes la télé une seule fois, avec un code, depuis ton téléphone." },
        { q: "Est-ce que ça marche avec FreeStyle Libre ?", a: "Oui, via LibreLinkUp, avec environ une mesure par minute. Tu ne tapes aucun mot de passe LibreLinkUp sur la télé." },
        { q: "Existe-t-il une app Dulce pour Apple TV ?", a: "Non, et l'Apple TV n'a pas de navigateur. Ouvre Dulce sur ton iPhone et choisis Recopie de l'écran dans le centre de contrôle pour l'afficher sur l'Apple TV." },
        { q: "La télé me prévient-elle en cas d'hypo ?", a: "Elle peut biper si tu actives le son et laisses la page ouverte avec la télé allumée, selon les seuils d'alerte de ton téléphone. Ce n'est pas une alarme médicale. Garde les alertes du téléphone et les alarmes de ton capteur activées.", link: "alerts" },
        { q: "Faut-il Dulce Pro pour utiliser la télé ?", a: "Oui, sur le téléphone qui associe la télé. Dulce Pro a un essai gratuit. Si ton téléphone suit quelqu'un qui a déjà Dulce Pro, tu peux associer ta télé sans abonnement à toi." },
      ],
      it: [
        { q: "Posso vedere il Dexcom sulla TV?", a: "Sì. Dulce legge Dexcom Share e mostra la lettura nel browser della TV, su dulceglucosa.com/tv. Con Dexcom arriva un nuovo valore circa ogni 5 minuti. Colleghi la TV una sola volta, con un codice, dal telefono." },
        { q: "Funziona con FreeStyle Libre?", a: "Sì, tramite LibreLinkUp, con circa una lettura al minuto. Sulla TV non scrivi nessuna password di LibreLinkUp." },
        { q: "Esiste un'app Dulce per Apple TV?", a: "No, e l'Apple TV non ha un browser. Apri Dulce sull'iPhone e scegli Duplica schermo nel Centro di Controllo per vederlo sull'Apple TV." },
        { q: "La TV mi avvisa se ho un valore basso?", a: "Può emettere un bip se attivi il suono e lasci la pagina aperta con la TV accesa, in base alle soglie di avviso del telefono. Non è un allarme medico. Tieni attivi gli avvisi del telefono e gli allarmi del sensore.", link: "alerts" },
        { q: "Mi serve Dulce Pro per usare la TV?", a: "Sì, sul telefono che collega la TV. Dulce Pro ha una prova gratuita. Se il tuo telefono segue qualcuno che ha già Dulce Pro, puoi collegare la TV senza un abbonamento tuo." },
      ],
    },
  },
  {
    id: "glucose-report-for-doctor",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    slug: {
      es: "compartir-datos-glucosa-medico",
      en: "share-glucose-data-with-doctor",
      de: "glukosedaten-mit-arzt-teilen",
      fr: "partager-glycemie-medecin",
      it: "condividere-dati-glicemia-medico",
    },
    title: {
      es: "Compartir datos de Libre o Dexcom con tu médico",
      en: "Share Libre or Dexcom data with your doctor (or PDF)",
      de: "Libre- oder Dexcom-Daten mit dem Arzt teilen",
      fr: "Partager ses données Libre ou Dexcom avec son médecin",
      it: "Condividere i dati Libre o Dexcom con il medico",
    },
    description: {
      es: "Cómo compartir tus datos de FreeStyle Libre o Dexcom con tu médico por LibreView, Clarity o un informe en PDF, y qué significan el AGP y el tiempo en rango.",
      en: "How to share FreeStyle Libre or Dexcom data with your doctor through LibreView, Clarity or a glucose report PDF, and what the AGP report shows.",
      de: "So teilst du Daten von FreeStyle Libre oder Dexcom mit dem Arzt: über LibreView, Clarity oder als PDF-Bericht. Dazu AGP und Zeit im Zielbereich erklärt.",
      fr: "Comment partager tes données FreeStyle Libre ou Dexcom avec ton médecin via LibreView, Clarity ou un rapport PDF, et ce que montre le rapport AGP.",
      it: "Come condividere i dati di FreeStyle Libre o Dexcom con il medico tramite LibreView, Clarity o un report PDF, e che cosa mostra il report AGP.",
    },
    summary: {
      es: "Con FreeStyle Libre compartes tus datos con el médico en LibreView, con el ID de consulta de tu centro o una invitación por email. Con Dexcom lo haces en Dexcom Clarity, con un código de la clínica o guardando los informes en PDF. Dulce también crea un informe de glucosa en PDF de hasta 90 días (Pro) para llevar a la cita.",
      en: "With FreeStyle Libre, you share data with your doctor in LibreView, using the clinic's practice ID or an email invitation. With Dexcom, you use Dexcom Clarity, with a clinic code or by saving the reports as a PDF. Dulce can also create a glucose report PDF of up to 90 days (Pro) to bring to the appointment.",
      de: "Bei FreeStyle Libre teilst du deine Daten über LibreView mit dem Arzt, mit der Praxis-ID oder einer Einladung per Mail. Bei Dexcom nutzt du Dexcom Clarity, mit einem Praxiscode oder mit Berichten als PDF. Dulce erstellt außerdem einen Glukosebericht als PDF über bis zu 90 Tage (Pro), den du zum Termin mitnimmst.",
      fr: "Avec FreeStyle Libre, tu partages tes données avec ton médecin dans LibreView, avec l'ID de cabinet de ton centre ou une invitation par e-mail. Avec Dexcom, tu passes par Dexcom Clarity, avec un code de la clinique ou des rapports enregistrés en PDF. Dulce crée aussi un rapport de glycémie en PDF de 90 jours maximum (Pro) à apporter au rendez-vous.",
      it: "Con FreeStyle Libre condividi i dati con il medico in LibreView, con l'ID del centro o un invito via email. Con Dexcom usi Dexcom Clarity, con un codice della clinica o salvando i report in PDF. Dulce crea anche un report glicemico in PDF fino a 90 giorni (Pro) da portare alla visita.",
    },
    keywords: {
      es: ["compartir datos libre con médico", "compartir datos dexcom con médico", "informe de glucosa pdf", "informe agp", "informe sensor glucosa para la consulta", "exportar datos glucosa iphone"],
      en: ["share libre data with doctor", "share dexcom data with doctor", "glucose report pdf", "agp report explained", "cgm report for appointment", "export glucose data pdf iphone"],
      de: ["libre daten mit arzt teilen", "dexcom daten mit arzt teilen", "glukosebericht pdf", "agp bericht erklärt", "cgm bericht für arzttermin", "glukosedaten exportieren iphone"],
      fr: ["partager données libre avec médecin", "partager données dexcom avec médecin", "rapport glycémie pdf", "rapport agp explication", "rapport capteur glycémie consultation", "exporter glycémie iphone"],
      it: ["condividere dati libre con medico", "condividere dati dexcom con medico", "report glicemia pdf", "report agp spiegazione", "report sensore per visita diabetologica", "esportare dati glicemia iphone"],
    },
    image: "/guides/covers/glucose-report-for-doctor.webp",
    imageAlt: {
      es: "Qué incluye el informe de glucosa en PDF de Dulce para tu médico",
      en: "What is in the Dulce PDF glucose report for your doctor",
      de: "Was im PDF-Glukosebericht von Dulce für deinen Arzt steht",
      fr: "Ce que contient le rapport de glycémie PDF de Dulce pour ton médecin",
      it: "Cosa contiene il report PDF della glicemia di Dulce per il medico",
    },
    related: ["libreview", "time-in-range", "hba1c", "trends", "logbook"],
    faq: {
      es: [
        { q: "¿Puedo compartir los datos de mi FreeStyle Libre con mi médico?", a: "Sí. Pide a tu centro su ID de consulta de LibreView y escríbelo en tu app de Libre o en libreview.com, o acepta su invitación por email. Después tus datos se comparten automáticamente.", link: "libreview" },
        { q: "¿Cómo comparto los datos de Dexcom con mi clínica?", a: "Con Dexcom Clarity. Introduce el código que te da la clínica, o genera en la app Clarity un código válido durante 3, 6 o 12 meses. También puedes guardar los informes en PDF." },
        { q: "¿Qué es el informe AGP?", a: "Es un formato estándar que superpone todos tus días en uno de 24 horas y añade cifras como el tiempo en rango. El consenso internacional recomienda 14 días de datos con el sensor activo al menos el 70 % del tiempo.", link: "time-in-range" },
        { q: "¿El informe en PDF de Dulce es gratis?", a: "No, forma parte de Dulce Pro, que tiene 14 días de prueba gratis. Exportar las lecturas, el diario o un resumen diario como CSV sí es gratis." },
        { q: "¿Dulce envía mis datos al médico?", a: "No. Dulce crea el archivo en tu teléfono y tú decides con quién compartirlo. Es un resumen para la cita, no un documento médico, y tu centro puede preferir LibreView o Clarity." },
      ],
      en: [
        { q: "Can I share my FreeStyle Libre data with my doctor?", a: "Yes. Ask your clinic for its LibreView practice ID and enter it in your Libre app or on libreview.com, or accept the clinic's email invitation. After that your data is shared automatically.", link: "libreview" },
        { q: "How do I share Dexcom data with my clinic?", a: "Through Dexcom Clarity. Enter the code your clinic gives you, or generate a code in the Clarity app that works for 3, 6 or 12 months. You can also save the reports as a PDF." },
        { q: "What is an AGP report?", a: "It's a standard format that lays all your days over one 24-hour day and adds numbers such as time in range. The international consensus recommends 14 days of data with the sensor active at least 70% of the time.", link: "time-in-range" },
        { q: "Is Dulce's PDF report free?", a: "No, it's part of Dulce Pro, which has a 14-day free trial. Exporting your readings, logbook or a daily summary as a CSV file is free." },
        { q: "Does Dulce send my data to my doctor?", a: "No. Dulce creates the file on your phone and you decide who gets it. It's a summary for the appointment, not a medical document, and your clinic may prefer LibreView or Clarity." },
      ],
      de: [
        { q: "Kann ich meine FreeStyle-Libre-Daten mit meinem Arzt teilen?", a: "Ja. Frag in der Praxis nach der LibreView-Praxis-ID und trag sie in deiner Libre-App oder auf libreview.com ein, oder nimm die Einladung per Mail an. Danach werden deine Daten automatisch geteilt.", link: "libreview" },
        { q: "Wie teile ich Dexcom-Daten mit meiner Praxis?", a: "Über Dexcom Clarity. Gib den Code deiner Praxis ein oder erzeuge in der Clarity-App einen Code, der 3, 6 oder 12 Monate gilt. Du kannst die Berichte auch als PDF speichern." },
        { q: "Was ist ein AGP-Bericht?", a: "Ein einheitliches Format, das alle Tage auf einen 24-Stunden-Tag legt und Zahlen wie die Zeit im Zielbereich zeigt. Der internationale Konsens empfiehlt 14 Tage Daten bei mindestens 70 % aktiver Sensorzeit.", link: "time-in-range" },
        { q: "Ist der PDF-Bericht von Dulce kostenlos?", a: "Nein, er gehört zu Dulce Pro, das du 14 Tage kostenlos testen kannst. Der Export von Messwerten, Logbuch oder Tageszusammenfassung als CSV ist kostenlos." },
        { q: "Schickt Dulce meine Daten an den Arzt?", a: "Nein. Dulce erstellt die Datei auf deinem Handy, und du entscheidest, wer sie bekommt. Sie ist eine Zusammenfassung für den Termin, kein medizinisches Dokument, und deine Praxis bevorzugt vielleicht LibreView oder Clarity." },
      ],
      fr: [
        { q: "Puis-je partager mes données FreeStyle Libre avec mon médecin ?", a: "Oui. Demande à ton centre son ID de cabinet LibreView et saisis-le dans ton app Libre ou sur libreview.com, ou accepte son invitation par e-mail. Ensuite, tes données sont partagées automatiquement.", link: "libreview" },
        { q: "Comment partager mes données Dexcom avec ma clinique ?", a: "Avec Dexcom Clarity. Saisis le code donné par ta clinique, ou génère dans l'app Clarity un code valable 3, 6 ou 12 mois. Tu peux aussi enregistrer les rapports en PDF." },
        { q: "C'est quoi, un rapport AGP ?", a: "Un format standard qui superpose tous tes jours sur une journée de 24 heures et ajoute des chiffres comme le temps dans la cible. Le consensus international recommande 14 jours de données avec un capteur actif au moins 70 % du temps.", link: "time-in-range" },
        { q: "Le rapport PDF de Dulce est-il gratuit ?", a: "Non, il fait partie de Dulce Pro, avec 14 jours d'essai gratuit. L'export des mesures, du journal ou d'un résumé quotidien en CSV est gratuit." },
        { q: "Dulce envoie-t-il mes données à mon médecin ?", a: "Non. Dulce crée le fichier sur ton téléphone et tu décides qui le reçoit. C'est un résumé pour le rendez-vous, pas un document médical, et ton centre préfère peut-être LibreView ou Clarity." },
      ],
      it: [
        { q: "Posso condividere i dati del FreeStyle Libre con il mio medico?", a: "Sì. Chiedi al centro il suo ID LibreView e inseriscilo nell'app Libre o su libreview.com, oppure accetta l'invito via email. Da quel momento i dati vengono condivisi in automatico.", link: "libreview" },
        { q: "Come condivido i dati Dexcom con il mio centro?", a: "Con Dexcom Clarity. Inserisci il codice che ti dà il centro, oppure genera nell'app Clarity un codice valido per 3, 6 o 12 mesi. Puoi anche salvare i report in PDF." },
        { q: "Che cos'è il report AGP?", a: "È un formato standard che sovrappone tutti i giorni in una giornata di 24 ore e aggiunge numeri come il tempo nel range. Il consenso internazionale raccomanda 14 giorni di dati con il sensore attivo almeno il 70% del tempo.", link: "time-in-range" },
        { q: "Il report PDF di Dulce è gratis?", a: "No, fa parte di Dulce Pro, che ha 14 giorni di prova gratuita. Esportare le letture, il diario o un riepilogo giornaliero in CSV è gratis." },
        { q: "Dulce invia i miei dati al medico?", a: "No. Dulce crea il file sul tuo telefono e decidi tu chi lo riceve. È un riepilogo per la visita, non un documento medico, e il tuo centro potrebbe preferire LibreView o Clarity." },
      ],
    },
  },
  {
    id: "medtrum",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    slug: {
      es: "medtrum-apple-watch-widget-iphone",
      en: "medtrum-apple-watch-widget-iphone-lock-screen",
      de: "medtrum-apple-watch-widget-iphone-sperrbildschirm",
      fr: "medtrum-apple-watch-widget-iphone-ecran-verrouille",
      it: "medtrum-apple-watch-widget-iphone-schermata-di-blocco",
    },
    title: {
      es: "Medtrum en Apple Watch, widgets y pantalla de bloqueo",
      en: "Medtrum on Apple Watch, widgets and iPhone Lock Screen",
      de: "Medtrum auf Apple Watch, Widgets und Sperrbildschirm",
      fr: "Medtrum sur Apple Watch, widgets et écran verrouillé",
      it: "Medtrum su Apple Watch, widget e schermata di blocco",
    },
    description: {
      es: "Cómo ver tu Medtrum TouchCare Nano en la pantalla de bloqueo del iPhone, en widgets y en el Apple Watch con una cuenta EasyFollow: pasos y límites.",
      en: "See your Medtrum TouchCare Nano glucose on the iPhone Lock Screen, in widgets and on Apple Watch with an EasyFollow account. Steps, pump data and limits.",
      de: "So siehst du deinen Medtrum TouchCare Nano auf iPhone-Sperrbildschirm, in Widgets und auf der Apple Watch, mit EasyFollow-Konto, Schritten und Grenzen.",
      fr: "Vois ton Medtrum TouchCare Nano sur l'écran verrouillé de l'iPhone, en widgets et sur l'Apple Watch avec un compte EasyFollow. Étapes, pompe et limites.",
      it: "Vedi il tuo Medtrum TouchCare Nano su schermata di blocco dell'iPhone, widget e Apple Watch con un account EasyFollow. Passaggi, microinfusore e limiti.",
    },
    summary: {
      es: "Sí, con Dulce puedes ver la glucosa de tu Medtrum TouchCare Nano en la pantalla de bloqueo del iPhone, en widgets y en el Apple Watch. Dulce la lee de EasyView con una cuenta de seguidor (EasyFollow), porque la cuenta propia de quien lleva el sensor no funciona. Dulce no controla la bomba ni sustituye las alarmas de Medtrum.",
      en: "Yes, with Dulce you can see your Medtrum TouchCare Nano glucose on the iPhone Lock Screen, in widgets and on Apple Watch. Dulce reads it from EasyView with a follower account (EasyFollow), because the wearer's own account doesn't work. Dulce doesn't control the pump and doesn't replace Medtrum's alarms.",
      de: "Ja, mit Dulce siehst du den Wert deines Medtrum TouchCare Nano auf dem iPhone-Sperrbildschirm, in Widgets und auf der Apple Watch. Dulce liest ihn mit einem Follower-Konto (EasyFollow) aus EasyView, denn das eigene Konto der Person mit dem Sensor funktioniert nicht. Dulce steuert die Pumpe nicht und ersetzt die Alarme von Medtrum nicht.",
      fr: "Oui, avec Dulce tu peux voir la glycémie de ton Medtrum TouchCare Nano sur l'écran verrouillé de l'iPhone, en widgets et sur l'Apple Watch. Dulce la lit dans EasyView avec un compte abonné (EasyFollow), car le compte de la personne qui porte le capteur ne fonctionne pas. Dulce ne contrôle pas la pompe et ne remplace pas les alarmes de Medtrum.",
      it: "Sì, con Dulce puoi vedere la glicemia del tuo Medtrum TouchCare Nano sulla schermata di blocco dell'iPhone, nei widget e su Apple Watch. Dulce la legge da EasyView con un account follower (EasyFollow), perché l'account di chi porta il sensore non funziona. Dulce non controlla il microinfusore e non sostituisce gli allarmi di Medtrum.",
    },
    keywords: {
      es: ["medtrum apple watch", "medtrum widget iphone", "medtrum nano pantalla de bloqueo", "alternativa medtrum easyfollow", "medtrum touchcare nano iphone", "medtrum easysense apple watch"],
      en: ["medtrum apple watch", "medtrum easyfollow alternative", "medtrum nano widget iphone", "medtrum touchcare lock screen", "medtrum easysense apple watch", "medtrum easyview app"],
      de: ["medtrum apple watch", "medtrum widget iphone", "medtrum nano sperrbildschirm", "medtrum easyfollow alternative", "medtrum touchcare nano iphone", "medtrum easysense apple watch"],
      fr: ["medtrum apple watch", "medtrum widget iphone", "medtrum nano écran verrouillé", "alternative medtrum easyfollow", "medtrum touchcare nano iphone", "medtrum easysense apple watch"],
      it: ["medtrum apple watch", "medtrum widget iphone", "medtrum nano schermata di blocco", "alternativa medtrum easyfollow", "medtrum touchcare nano iphone", "medtrum easysense apple watch"],
    },
    image: "/guides/covers/medtrum.webp",
    imageAlt: {
      es: "Glucosa de Medtrum en un widget de Dulce y en la pantalla de bloqueo del iPhone",
      en: "Medtrum glucose in a Dulce widget and on the iPhone Lock Screen",
      de: "Medtrum-Glukose im Dulce-Widget und auf dem iPhone-Sperrbildschirm",
      fr: "Glycémie Medtrum dans un widget Dulce et sur l'écran verrouillé de l'iPhone",
      it: "Glicemia Medtrum in un widget di Dulce e sulla schermata di blocco dell'iPhone",
    },
    related: ["lock-screen", "apple-watch", "widgets", "family-sharing", "medtronic-carelink"],
    faq: {
      es: [
        { q: "¿Puedo ver mi Medtrum en el Apple Watch?", a: "Sí. La app de Dulce para el reloj y sus complicaciones muestran tu glucosa de Medtrum con Dulce Pro, que tiene 14 días de prueba gratis. Medtrum indica que sus apps EasySense, EasyTouch y EasyFollow también tienen un widget para el Apple Watch." },
        { q: "¿Qué cuenta de Medtrum necesito?", a: "Una cuenta de seguidor (EasyFollow). Invita a un seguidor por correo desde la app de Medtrum de quien lleva el sensor, acepta la invitación e inicia sesión en Dulce con esa cuenta. La cuenta propia de quien lleva el sensor no funciona." },
        { q: "¿Qué servidor de EasyView elijo?", a: "Dulce ofrece dos: Europa y Francia. Si el inicio de sesión falla y el correo y la contraseña son correctos, prueba el otro servidor." },
        { q: "¿Cada cuánto se actualiza?", a: "Medtrum indica que su transmisor envía una lectura cada 2 minutos. La app de Medtrum tiene que subirla primero a EasyView, así que Dulce puede ir un poco por detrás." },
        { q: "¿Dulce muestra los datos de la bomba Medtrum?", a: "Muestra los bolos y la insulina activa que indica la bomba, cuando EasyView los tiene. Son solo para consultar: Dulce no controla la bomba, no calcula insulina y nunca propone una dosis." },
        { q: "¿Es una conexión oficial de Medtrum?", a: "No. Dulce es independiente y no está afiliada a Medtrum. La conexión usa EasyView, que Medtrum puede cambiar en cualquier momento. Mantén activadas las alarmas de Medtrum." },
      ],
      en: [
        { q: "Can I see my Medtrum on Apple Watch?", a: "Yes. The Dulce watch app and its complications show your Medtrum glucose with Dulce Pro, which has a 14-day free trial. Medtrum says its own EasySense, EasyTouch and EasyFollow apps have an Apple Watch widget too." },
        { q: "Which Medtrum account do I need?", a: "A follower account (EasyFollow). Invite a follower by email from the wearer's Medtrum app, accept the invitation and sign in to Dulce with that account. The wearer's own account doesn't work." },
        { q: "Which EasyView server should I choose?", a: "Dulce offers two: Europe and France. If sign-in fails and the email and password are right, try the other server." },
        { q: "How often does it update?", a: "Medtrum says its transmitter sends a reading every 2 minutes. The Medtrum app has to upload it to EasyView first, so Dulce can be a little behind." },
        { q: "Does Dulce show Medtrum pump data?", a: "It shows boluses and the active insulin the pump reports, when EasyView has them. They are for looking only: Dulce doesn't control the pump, doesn't calculate insulin and never suggests a dose." },
        { q: "Is this an official Medtrum connection?", a: "No. Dulce is independent and not affiliated with Medtrum. The connection uses EasyView, which Medtrum can change at any time. Keep your Medtrum alarms on." },
      ],
      de: [
        { q: "Kann ich meinen Medtrum-Wert auf der Apple Watch sehen?", a: "Ja. Die Dulce-App für die Uhr und ihre Komplikationen zeigen deinen Medtrum-Wert mit Dulce Pro, das du 14 Tage gratis testen kannst. Laut Medtrum haben auch die eigenen Apps EasySense, EasyTouch und EasyFollow ein Widget für die Apple Watch." },
        { q: "Welches Medtrum-Konto brauche ich?", a: "Ein Follower-Konto (EasyFollow). Lade in der Medtrum-App der Person mit dem Sensor einen Follower per E-Mail ein, nimm die Einladung an und melde dich mit diesem Konto in Dulce an. Das eigene Konto der Person mit dem Sensor funktioniert nicht." },
        { q: "Welchen EasyView-Server soll ich wählen?", a: "Dulce bietet zwei an: Europa und Frankreich. Schlägt die Anmeldung fehl, obwohl E-Mail und Passwort stimmen, probiere den anderen Server." },
        { q: "Wie oft wird aktualisiert?", a: "Laut Medtrum sendet der Transmitter alle 2 Minuten einen Wert. Die Medtrum-App muss ihn erst zu EasyView hochladen, deshalb kann Dulce etwas zurückliegen." },
        { q: "Zeigt Dulce Daten der Medtrum-Pumpe?", a: "Dulce zeigt Boli und das aktive Insulin, das die Pumpe meldet, wenn EasyView diese Daten hat. Sie sind nur zum Nachsehen: Dulce steuert die Pumpe nicht, berechnet kein Insulin und schlägt nie eine Dosis vor." },
        { q: "Ist das eine offizielle Verbindung von Medtrum?", a: "Nein. Dulce ist unabhängig und nicht mit Medtrum verbunden. Die Verbindung nutzt EasyView, das Medtrum jederzeit ändern kann. Lass die Alarme von Medtrum eingeschaltet." },
      ],
      fr: [
        { q: "Puis-je voir mon Medtrum sur l'Apple Watch ?", a: "Oui. L'app Dulce pour la montre et ses complications affichent ta glycémie Medtrum avec Dulce Pro, qui a 14 jours d'essai gratuit. Medtrum indique que ses apps EasySense, EasyTouch et EasyFollow ont aussi un widget Apple Watch." },
        { q: "Quel compte Medtrum me faut-il ?", a: "Un compte abonné (EasyFollow). Invite un abonné par e-mail depuis l'app Medtrum de la personne qui porte le capteur, accepte l'invitation et connecte-toi à Dulce avec ce compte. Le compte de la personne qui porte le capteur ne fonctionne pas." },
        { q: "Quel serveur EasyView choisir ?", a: "Dulce en propose deux : Europe et France. Si la connexion échoue alors que l'e-mail et le mot de passe sont bons, essaie l'autre serveur." },
        { q: "À quelle fréquence ça se met à jour ?", a: "Medtrum indique que son transmetteur envoie une mesure toutes les 2 minutes. L'app Medtrum doit d'abord l'envoyer à EasyView, donc Dulce peut avoir un peu de retard." },
        { q: "Dulce affiche-t-elle les données de la pompe Medtrum ?", a: "Elle affiche les bolus et l'insuline active indiquée par la pompe, quand EasyView les a. C'est uniquement pour consulter : Dulce ne contrôle pas la pompe, ne calcule pas d'insuline et ne propose jamais de dose." },
        { q: "Est-ce une connexion officielle de Medtrum ?", a: "Non. Dulce est indépendante et n'est pas affiliée à Medtrum. La connexion passe par EasyView, que Medtrum peut modifier à tout moment. Garde les alarmes de Medtrum activées." },
      ],
      it: [
        { q: "Posso vedere il mio Medtrum su Apple Watch?", a: "Sì. L'app Dulce per l'orologio e le sue complicazioni mostrano la glicemia Medtrum con Dulce Pro, che ha 14 giorni di prova gratuita. Medtrum indica che anche le sue app EasySense, EasyTouch ed EasyFollow hanno un widget per Apple Watch." },
        { q: "Quale account Medtrum mi serve?", a: "Un account follower (EasyFollow). Invita un follower via email dall'app Medtrum di chi porta il sensore, accetta l'invito e accedi a Dulce con quell'account. L'account di chi porta il sensore non funziona." },
        { q: "Quale server EasyView devo scegliere?", a: "Dulce ne offre due: Europa e Francia. Se l'accesso non riesce ma email e password sono giuste, prova l'altro server." },
        { q: "Ogni quanto si aggiorna?", a: "Medtrum indica che il suo trasmettitore invia una lettura ogni 2 minuti. L'app Medtrum deve prima caricarla su EasyView, quindi Dulce può essere un po' in ritardo." },
        { q: "Dulce mostra i dati del microinfusore Medtrum?", a: "Mostra i boli e l'insulina attiva indicata dal microinfusore, quando EasyView li ha. Servono solo per consultazione: Dulce non controlla il microinfusore, non calcola insulina e non suggerisce mai una dose." },
        { q: "È una connessione ufficiale di Medtrum?", a: "No. Dulce è indipendente e non è affiliata a Medtrum. La connessione usa EasyView, che Medtrum può cambiare in qualsiasi momento. Tieni attivi gli allarmi di Medtrum." },
      ],
    },
  },
  {
    id: "standby-night-glucose",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-23",
    slug: {
      es: "glucosa-de-noche-iphone-standby",
      en: "glucose-iphone-standby-night",
      de: "blutzucker-nachts-iphone-standby",
      fr: "glycemie-la-nuit-iphone-standby",
      it: "glicemia-di-notte-iphone-standby",
    },
    title: {
      es: "Glucosa en StandBy: tu iPhone como reloj de mesilla",
      en: "Glucose on iPhone StandBy: your number at night",
      de: "Blutzucker in StandBy: dein iPhone als Nachttischuhr",
      fr: "Glycémie en StandBy : ton iPhone sur la table de nuit",
      it: "Glicemia in StandBy: il tuo iPhone sul comodino",
    },
    description: {
      es: "Mira la glucosa de tu Libre o Dexcom de noche sin desbloquear el iPhone: StandBy (En reposo), pantalla siempre activa y reloj de mesilla tenue.",
      en: "See your Libre or Dexcom glucose at night without unlocking your iPhone: StandBy widget, Live Activity, Always-On display and a dim bedside clock.",
      de: "Sieh deine Libre oder Dexcom Werte nachts, ohne das iPhone zu entsperren: StandBy-Widget, Live-Aktivität, Always-On-Display und gedimmte Uhr.",
      fr: "Vois ta glycémie Libre ou Dexcom la nuit sans déverrouiller l'iPhone : widget StandBy (En veille), écran toujours activé et horloge tamisée.",
      it: "Guarda la glicemia di Libre o Dexcom di notte senza sbloccare l'iPhone: widget in StandBy, schermo sempre attivo e orologio da comodino attenuato.",
    },
    summary: {
      es: "Para ver la glucosa en StandBy (En reposo), pon el iPhone a cargar bloqueado y de lado y añade el widget gratis de Dulce, o toca su Live Activity para verla a pantalla completa. La Live Activity cambia con cada lectura nueva con Dulce Pro, mientras que el widget se actualiza cuando iOS lo decide. También puedes usar Pantalla grande con la escena Noche, un reloj de mesilla tenue dentro de Dulce.",
      en: "To see glucose in StandBy, charge your locked iPhone on its side and add Dulce's free widget, or tap its Live Activity to fill the screen. The Live Activity follows every new reading with Dulce Pro, while a widget refreshes when iOS decides. You can also use Dulce's Big display with the Night scene, a dim bedside clock.",
      de: "Um deinen Zucker in StandBy zu sehen, lade das iPhone gesperrt und quer und füge das kostenlose Dulce-Widget hinzu, oder tippe auf die Live-Aktivität, damit sie den Bildschirm füllt. Die Live-Aktivität folgt mit Dulce Pro jedem neuen Messwert, ein Widget wird aktualisiert, wann iOS es entscheidet. Alternativ zeigt die Große Anzeige in Dulce mit der Szene Nacht eine gedimmte Nachttischuhr.",
      fr: "Pour voir ta glycémie dans StandBy (En veille), mets l'iPhone verrouillé en charge sur le côté et ajoute le widget gratuit de Dulce, ou touche son Activité en direct pour l'afficher en plein écran. L'Activité en direct suit chaque nouvelle mesure avec Dulce Pro, alors qu'un widget s'actualise quand iOS le décide. Tu peux aussi utiliser le Grand affichage avec la scène Nuit, une horloge de chevet tamisée.",
      it: "Per vedere la glicemia in StandBy, metti in carica l'iPhone bloccato e di lato e aggiungi il widget gratuito di Dulce, oppure tocca la sua Attività in tempo reale per averla a tutto schermo. L'Attività in tempo reale segue ogni nuova lettura con Dulce Pro, mentre un widget si aggiorna quando lo decide iOS. Puoi usare anche lo Schermo grande con la scena Notte, un orologio da comodino attenuato.",
    },
    keywords: {
      es: ["glucosa standby iphone", "ver glucosa por la noche iphone", "widget libre standby", "dexcom en reposo iphone", "reloj de mesilla glucosa", "glucosa sin desbloquear el móvil"],
      en: ["glucose on iphone standby", "dexcom standby mode", "libre standby widget", "see blood sugar at night without unlocking phone", "bedside glucose display iphone", "glucose night clock"],
      de: ["blutzucker standby iphone", "dexcom standby iphone", "libre widget standby", "blutzucker nachts anzeigen iphone", "glukose nachttischuhr", "blutzucker ohne entsperren sehen"],
      fr: ["glycémie standby iphone", "voir sa glycémie la nuit iphone", "widget libre standby", "dexcom en veille iphone", "réveil glycémie table de nuit", "glycémie sans déverrouiller le téléphone"],
      it: ["glicemia standby iphone", "vedere la glicemia di notte iphone", "widget libre standby", "dexcom standby iphone", "sveglia glicemia comodino", "glicemia senza sbloccare il telefono"],
    },
    image: "/guides/covers/standby-night-glucose.webp",
    imageAlt: {
      es: "Formas de ver la glucosa de noche en el iPhone: En reposo, pantalla siempre activa y pantalla grande",
      en: "Ways to see glucose at night on iPhone: StandBy, Always-On display and Big display",
      de: "Glukose nachts auf dem iPhone: StandBy, Always-On-Display und große Anzeige",
      fr: "Voir sa glycémie la nuit sur iPhone : En veille, écran toujours activé et grand affichage",
      it: "Vedere la glicemia di notte su iPhone: StandBy, schermo sempre attivo e display grande",
    },
    related: ["widgets", "lock-screen", "night-lows", "alerts", "child-glucose"],
    faq: {
      es: [
        { q: "¿Puedo ver la glucosa del Dexcom o del Libre en StandBy?", a: "Sí, con Dulce. Conecta Dexcom Share o LibreLinkUp, pon el iPhone a cargar bloqueado y de lado y añade el widget de Dulce a StandBy, que en los ajustes en español se llama En reposo. Con Dulce Pro también aparece la Live Activity." },
        { q: "¿Qué iPhone necesito para usar StandBy con Dulce?", a: "Uno con iOS 18 o posterior, porque los widgets y la Live Activity de Dulce lo necesitan. StandBy en sí llegó con iOS 17. En los modelos con pantalla siempre activa puede quedarse encendido, y en los demás tocas la pantalla para verlo." },
        { q: "¿Por qué StandBy se ve rojo por la noche?", a: "Es el modo Noche de StandBy. Con poca luz el iPhone atenúa la pantalla y tiñe todo de rojo. No significa que tengas la glucosa baja, así que fíjate en el número y la flecha." },
        { q: "¿Por qué desaparece la pantalla siempre activa al dormir?", a: "Porque Apple la apaga con la concentración de descanso activada y a tu hora habitual de ir a la cama. Toca la pantalla para ver la glucosa, o usa StandBy o la Pantalla grande de Dulce." },
        { q: "¿Es gratis ver la glucosa en StandBy?", a: "El widget de Dulce es gratis. La Live Activity es una función de Dulce Pro, con 14 días de prueba gratis.", link: "widgets" },
        { q: "¿Puede sustituir a la alarma de mi sensor?", a: "No. Una pantalla en la mesilla solo sirve si la miras. Deja activadas las alarmas de la app de tu sensor y usa las de Dulce como apoyo.", link: "night-lows" },
      ],
      en: [
        { q: "Can I see Dexcom or Libre glucose in StandBy?", a: "Yes, with Dulce. Connect Dexcom Share or LibreLinkUp, charge your locked iPhone on its side and add the Dulce widget to StandBy. With Dulce Pro the Live Activity appears there too." },
        { q: "Which iPhone do I need for StandBy with Dulce?", a: "One with iOS 18 or later, because Dulce's widgets and Live Activity need it. StandBy itself arrived with iOS 17. On models with an Always-On display it can stay lit, and on others you tap the screen to see it." },
        { q: "Why is StandBy red at night?", a: "That's StandBy's Night Mode. In low light the iPhone dims the screen and gives everything a red tint. It doesn't mean your glucose is low, so go by the number and the arrow." },
        { q: "Why does the Always-On display go off when I sleep?", a: "Because Apple turns it off while Sleep Focus is on and at your usual bedtime. Tap the screen to see your glucose, or use StandBy or Dulce's Big display." },
        { q: "Is glucose in StandBy free?", a: "Dulce's widget is free. The Live Activity is a Dulce Pro feature with a 14-day free trial.", link: "widgets" },
        { q: "Can this replace my sensor's alarm?", a: "No. A screen on the nightstand only helps if you look at it. Keep your sensor app's alarms on and use Dulce's alerts as an extra.", link: "night-lows" },
      ],
      de: [
        { q: "Kann ich Dexcom oder Libre Werte in StandBy sehen?", a: "Ja, mit Dulce. Verbinde Dexcom Share oder LibreLinkUp, lade das iPhone gesperrt und quer und füge das Dulce-Widget in StandBy hinzu. Mit Dulce Pro erscheint dort auch die Live-Aktivität." },
        { q: "Welches iPhone brauche ich für StandBy mit Dulce?", a: "Eines mit iOS 18 oder neuer, denn das brauchen die Widgets und die Live-Aktivität von Dulce. StandBy selbst gibt es seit iOS 17. Auf Modellen mit Always-On-Display kann es an bleiben, auf anderen tippst du auf den Bildschirm." },
        { q: "Warum ist StandBy nachts rot?", a: "Das ist der Nachtmodus von StandBy. Bei wenig Licht dimmt das iPhone den Bildschirm und färbt alles rot. Es heißt nicht, dass dein Zucker niedrig ist, also achte auf Zahl und Pfeil." },
        { q: "Warum geht das Always-On-Display nachts aus?", a: "Weil Apple es ausschaltet, wenn der Fokus Schlafen aktiv ist oder deine übliche Schlafenszeit beginnt. Tippe auf den Bildschirm, um deinen Wert zu sehen, oder nutze StandBy oder die Große Anzeige von Dulce." },
        { q: "Ist der Zuckerwert in StandBy kostenlos?", a: "Das Widget von Dulce ist kostenlos. Die Live-Aktivität ist eine Funktion von Dulce Pro mit 14 Tagen Gratis-Test.", link: "widgets" },
        { q: "Kann das den Alarm meines Sensors ersetzen?", a: "Nein. Ein Bildschirm auf dem Nachttisch hilft nur, wenn du hinschaust. Lass die Alarme deiner Sensor-App an und nutze die von Dulce zusätzlich.", link: "night-lows" },
      ],
      fr: [
        { q: "Puis-je voir ma glycémie Dexcom ou Libre dans StandBy ?", a: "Oui, avec Dulce. Connecte Dexcom Share ou LibreLinkUp, mets l'iPhone verrouillé en charge sur le côté et ajoute le widget Dulce à StandBy, qui s'appelle En veille dans les réglages en français. Avec Dulce Pro, l'Activité en direct y apparaît aussi." },
        { q: "Quel iPhone faut-il pour StandBy avec Dulce ?", a: "Un iPhone sous iOS 18 ou plus récent, car les widgets et l'Activité en direct de Dulce le demandent. StandBy lui-même est arrivé avec iOS 17. Sur les modèles à écran toujours activé il peut rester allumé, sur les autres tu touches l'écran pour le voir." },
        { q: "Pourquoi StandBy est-il rouge la nuit ?", a: "C'est le mode Nuit de StandBy. Quand il y a peu de lumière, l'iPhone assombrit l'écran et teinte tout en rouge. Ça ne veut pas dire que tu es en hypo, alors fie-toi au chiffre et à la flèche." },
        { q: "Pourquoi l'écran toujours activé s'éteint-il quand je dors ?", a: "Parce qu'Apple l'éteint quand le mode de concentration Repos est activé et à ton heure de coucher habituelle. Touche l'écran pour voir ta glycémie, ou utilise StandBy ou le Grand affichage de Dulce." },
        { q: "Voir sa glycémie dans StandBy, est-ce gratuit ?", a: "Le widget de Dulce est gratuit. L'Activité en direct est une fonction de Dulce Pro avec 14 jours d'essai gratuit.", link: "widgets" },
        { q: "Est-ce que ça remplace l'alarme de mon capteur ?", a: "Non. Un écran sur la table de nuit n'aide que si tu le regardes. Garde les alarmes de l'app de ton capteur activées et utilise celles de Dulce en complément.", link: "night-lows" },
      ],
      it: [
        { q: "Posso vedere la glicemia di Dexcom o Libre in StandBy?", a: "Sì, con Dulce. Collega Dexcom Share o LibreLinkUp, metti in carica l'iPhone bloccato e di lato e aggiungi il widget di Dulce a StandBy. Con Dulce Pro compare lì anche l'Attività in tempo reale." },
        { q: "Quale iPhone serve per StandBy con Dulce?", a: "Uno con iOS 18 o successivo, perché lo richiedono i widget e l'Attività in tempo reale di Dulce. StandBy in sé è arrivato con iOS 17. Sui modelli con schermo sempre attivo può restare acceso, sugli altri tocchi lo schermo per vederlo." },
        { q: "Perché StandBy di notte è rosso?", a: "È la modalità notte di StandBy. Con poca luce l'iPhone attenua lo schermo e colora tutto di rosso. Non vuol dire che la glicemia è bassa, quindi guarda il numero e la freccia." },
        { q: "Perché lo schermo sempre attivo si spegne quando dormo?", a: "Perché Apple lo spegne con la full immersion Sonno attiva e all'orario in cui vai a dormire. Tocca lo schermo per vedere la glicemia, oppure usa StandBy o lo Schermo grande di Dulce." },
        { q: "Vedere la glicemia in StandBy è gratis?", a: "Il widget di Dulce è gratis. L'Attività in tempo reale è una funzione di Dulce Pro con 14 giorni di prova gratuita.", link: "widgets" },
        { q: "Può sostituire l'allarme del mio sensore?", a: "No. Uno schermo sul comodino aiuta solo se lo guardi. Lascia attivi gli allarmi dell'app del sensore e usa quelli di Dulce come aiuto in più.", link: "night-lows" },
      ],
    },
  },
  {
    id: "libre-2-plus",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-23",
    dateModified: "2026-12-25",
    slug: {
      es: "freestyle-libre-2-plus-guia",
      en: "freestyle-libre-2-plus",
      de: "freestyle-libre-2-plus",
      fr: "freestyle-libre-2-plus-guide",
      it: "freestyle-libre-2-plus-guida",
    },
    title: {
      es: "FreeStyle Libre 2 Plus: duración, alarmas y Apple Watch",
      en: "FreeStyle Libre 2 Plus: wear time, alarms and Apple Watch",
      de: "FreeStyle Libre 2 Plus: Tragedauer, Alarme, Apple Watch",
      fr: "FreeStyle Libre 2 Plus : durée, alarmes et Apple Watch",
      it: "FreeStyle Libre 2 Plus: durata, allarmi e Apple Watch",
    },
    description: {
      es: "El FreeStyle Libre 2 Plus dura 15 días. Diferencias con el Libre 2 y el Libre 3 Plus, alarmas, apps y cómo verlo en widgets y en el Apple Watch.",
      en: "The FreeStyle Libre 2 Plus lasts 15 days. See how it differs from the Libre 2 and Libre 3 Plus, its alarms, and how to get it on widgets and Apple Watch.",
      de: "Der FreeStyle Libre 2 Plus hält 15 Tage. Unterschiede zu Libre 2 und Libre 3 Plus, Alarme, Apps und wie du ihn als Widget und auf der Apple Watch siehst.",
      fr: "Le FreeStyle Libre 2 Plus dure 15 jours. Différences avec le Libre 2 et le Libre 3 Plus, alarmes, apps, et comment le voir en widget et sur l'Apple Watch.",
      it: "Il FreeStyle Libre 2 Plus dura 15 giorni. Differenze con Libre 2 e Libre 3 Plus, allarmi, app e come vederlo nei widget e sull'Apple Watch.",
    },
    summary: {
      es: "El FreeStyle Libre 2 Plus se lleva hasta 15 días, uno más que el Libre 2, y está indicado desde los 2 años. Iniciado con el móvil, envía una lectura cada minuto sin escanear y tiene alarmas opcionales de glucosa baja, alta y pérdida de señal. Con Dulce y LibreLinkUp puedes ver esas lecturas en la pantalla de bloqueo del iPhone, en widgets y en el Apple Watch.",
      en: "The FreeStyle Libre 2 Plus is worn for up to 15 days, one day longer than the Libre 2, and is indicated from 2 years of age. Started with a phone, it sends a reading every minute without scanning and has optional low, high and signal loss alarms. With Dulce and LibreLinkUp you can see those readings on the iPhone Lock Screen, in widgets and on Apple Watch.",
      de: "Den FreeStyle Libre 2 Plus trägst du bis zu 15 Tage, einen Tag länger als den Libre 2, und er ist ab 2 Jahren zugelassen. Mit dem Handy gestartet schickt er jede Minute einen Wert ohne Scannen und hat optionale Alarme für niedrige Werte, hohe Werte und Signalverlust. Mit Dulce und LibreLinkUp siehst du diese Werte auf dem iPhone-Sperrbildschirm, in Widgets und auf der Apple Watch.",
      fr: "Le FreeStyle Libre 2 Plus se porte jusqu'à 15 jours, un de plus que le Libre 2, et il est indiqué à partir de 2 ans. Démarré avec un téléphone, il envoie une mesure chaque minute sans scanner et propose des alarmes facultatives de glycémie basse, haute et de perte de signal. Avec Dulce et LibreLinkUp, tu vois ces mesures sur l'écran verrouillé de l'iPhone, en widget et sur l'Apple Watch.",
      it: "Il FreeStyle Libre 2 Plus si porta fino a 15 giorni, uno in più del Libre 2, ed è indicato dai 2 anni di età. Avviato con il telefono, invia una lettura ogni minuto senza scansione e ha allarmi opzionali per glicemia bassa, alta e perdita di segnale. Con Dulce e LibreLinkUp vedi queste letture sulla schermata di blocco dell'iPhone, nei widget e sull'Apple Watch.",
    },
    keywords: {
      es: ["freestyle libre 2 plus", "libre 2 plus apple watch", "libre 2 plus vs libre 3 plus", "libre 2 plus duración", "libre 2 plus alarmas", "libre 2 plus widget iphone"],
      en: ["freestyle libre 2 plus", "libre 2 plus apple watch", "libre 2 plus vs libre 3 plus", "how long does libre 2 plus last", "libre 2 plus alarms", "libre 2 plus widget iphone"],
      de: ["freestyle libre 2 plus", "libre 2 plus apple watch", "libre 2 plus vs libre 3 plus", "libre 2 plus tragedauer", "libre 2 plus alarm", "libre 2 plus widget iphone"],
      fr: ["freestyle libre 2 plus", "libre 2 plus apple watch", "libre 2 plus vs libre 3 plus", "libre 2 plus durée", "libre 2 plus alarme", "libre 2 plus widget iphone"],
      it: ["freestyle libre 2 plus", "libre 2 plus apple watch", "libre 2 plus vs libre 3 plus", "libre 2 plus durata", "libre 2 plus allarmi", "libre 2 plus widget iphone"],
    },
    image: "/guides/covers/libre-2-plus.webp",
    imageAlt: {
      es: "Glucosa del FreeStyle Libre 2 Plus en Dulce, en el iPhone y su pantalla de bloqueo",
      en: "FreeStyle Libre 2 Plus glucose in Dulce on the iPhone Home screen and Lock Screen",
      de: "FreeStyle Libre 2 Plus Glukose in Dulce auf dem iPhone und dem Sperrbildschirm",
      fr: "Glycémie FreeStyle Libre 2 Plus dans Dulce sur l'iPhone et son écran verrouillé",
      it: "Glicemia FreeStyle Libre 2 Plus in Dulce sull'iPhone e sulla schermata di blocco",
    },
    related: ["libre-3-plus", "widgets", "apple-watch", "libre-signal-loss"],
    faq: {
      es: [
        { q: "¿Cuánto dura el FreeStyle Libre 2 Plus?", a: "Dura hasta 15 días, uno más que el Libre 2. Tras colocarlo necesita 60 minutos de calentamiento antes de la primera lectura." },
        { q: "¿Qué diferencia hay entre el Libre 2 Plus y el Libre 3 Plus?", a: "Los dos duran hasta 15 días y están indicados desde los 2 años. Tras perder la señal, el Libre 2 Plus se escanea para recuperar las últimas 8 horas, mientras que el Libre 3 Plus guarda hasta 15 días de lecturas. Cada uno usa su propio lector.", link: "libre-3-plus" },
        { q: "¿Hay que escanear el Libre 2 Plus?", a: "No si lo inicias con el móvil, porque las lecturas llegan solas cada minuto. Con el lector Libre 2 sí tienes que escanearlo." },
        { q: "¿Puedo ver el Libre 2 Plus en el Apple Watch?", a: "Sí. Con Dulce Pro lo ves en una app y en la esfera del reloj a través de LibreLinkUp. Abbott también tiene una app para el reloj que replica la app Libre.", link: "apple-watch" },
        { q: "¿Hay un widget del Libre 2 Plus para iPhone?", a: "Sí, los widgets de Dulce muestran el Libre 2 Plus en la pantalla de inicio, la de bloqueo y StandBy. Son gratis y necesitan iOS 18 o posterior.", link: "widgets" },
      ],
      en: [
        { q: "How long does the FreeStyle Libre 2 Plus last?", a: "It lasts up to 15 days, one day longer than the Libre 2. After you apply it, it needs a 60-minute warm-up before the first reading." },
        { q: "What is the difference between the Libre 2 Plus and the Libre 3 Plus?", a: "Both last up to 15 days and are indicated from 2 years of age. After a lost signal you scan the Libre 2 Plus to recover the last 8 hours, while the Libre 3 Plus stores up to 15 days of readings. Each one has its own reader.", link: "libre-3-plus" },
        { q: "Do you have to scan the Libre 2 Plus?", a: "Not if you start it with your phone, because readings then arrive every minute on their own. With the Libre 2 reader you do have to scan it." },
        { q: "Can I see the Libre 2 Plus on my Apple Watch?", a: "Yes. Dulce Pro shows it in a watch app and on your watch face through LibreLinkUp. Abbott also has a watch app that mirrors the Libre app.", link: "apple-watch" },
        { q: "Is there an iPhone widget for the Libre 2 Plus?", a: "Yes, Dulce's widgets show the Libre 2 Plus on the Home Screen, Lock Screen and StandBy. They are free and need iOS 18 or later.", link: "widgets" },
      ],
      de: [
        { q: "Wie lange hält der FreeStyle Libre 2 Plus?", a: "Er hält bis zu 15 Tage, einen Tag länger als der Libre 2. Nach dem Setzen braucht er 60 Minuten Aufwärmzeit bis zum ersten Wert." },
        { q: "Was ist der Unterschied zwischen Libre 2 Plus und Libre 3 Plus?", a: "Beide halten bis zu 15 Tage und sind ab 2 Jahren zugelassen. Nach einem Signalverlust scannst du den Libre 2 Plus, um die letzten 8 Stunden zu holen, der Libre 3 Plus speichert bis zu 15 Tage. Jeder hat sein eigenes Lesegerät.", link: "libre-3-plus" },
        { q: "Muss man den Libre 2 Plus scannen?", a: "Nein, wenn du ihn mit dem Handy startest, denn dann kommen die Werte jede Minute von selbst. Mit dem Libre 2 Lesegerät musst du scannen." },
        { q: "Kann ich den Libre 2 Plus auf der Apple Watch sehen?", a: "Ja. Dulce Pro zeigt ihn über LibreLinkUp in einer Watch-App und auf dem Zifferblatt. Auch Abbott hat eine Watch-App, die die Libre-App spiegelt.", link: "apple-watch" },
        { q: "Gibt es ein iPhone-Widget für den Libre 2 Plus?", a: "Ja, die Widgets von Dulce zeigen den Libre 2 Plus auf Home-Bildschirm, Sperrbildschirm und in StandBy. Sie sind kostenlos und brauchen iOS 18 oder neuer.", link: "widgets" },
      ],
      fr: [
        { q: "Combien de temps dure le FreeStyle Libre 2 Plus ?", a: "Il dure jusqu'à 15 jours, un de plus que le Libre 2. Après la pose, il demande 60 minutes de préchauffage avant la première mesure." },
        { q: "Quelle est la différence entre le Libre 2 Plus et le Libre 3 Plus ?", a: "Les deux durent jusqu'à 15 jours et sont indiqués à partir de 2 ans. Après une perte de signal, on scanne le Libre 2 Plus pour récupérer les 8 dernières heures, alors que le Libre 3 Plus garde jusqu'à 15 jours de mesures. Chacun a son propre lecteur.", link: "libre-3-plus" },
        { q: "Faut-il scanner le Libre 2 Plus ?", a: "Non si tu le démarres avec ton téléphone, car les mesures arrivent alors toutes seules chaque minute. Avec le lecteur Libre 2, il faut le scanner." },
        { q: "Puis-je voir le Libre 2 Plus sur l'Apple Watch ?", a: "Oui. Dulce Pro l'affiche dans une app et sur le cadran de ta montre via LibreLinkUp. Abbott propose aussi une app pour montre qui reprend l'app Libre.", link: "apple-watch" },
        { q: "Existe-t-il un widget iPhone pour le Libre 2 Plus ?", a: "Oui, les widgets de Dulce affichent le Libre 2 Plus sur l'écran d'accueil, l'écran verrouillé et StandBy. Ils sont gratuits et demandent iOS 18 ou plus récent.", link: "widgets" },
      ],
      it: [
        { q: "Quanto dura il FreeStyle Libre 2 Plus?", a: "Dura fino a 15 giorni, uno in più del Libre 2. Dopo l'applicazione servono 60 minuti di riscaldamento prima della prima lettura." },
        { q: "Che differenza c'è tra Libre 2 Plus e Libre 3 Plus?", a: "Entrambi durano fino a 15 giorni e sono indicati dai 2 anni. Dopo una perdita di segnale il Libre 2 Plus si scansiona per recuperare le ultime 8 ore, mentre il Libre 3 Plus conserva fino a 15 giorni di letture. Ognuno ha il suo lettore.", link: "libre-3-plus" },
        { q: "Bisogna scansionare il Libre 2 Plus?", a: "No, se lo avvii con il telefono, perché le letture arrivano da sole ogni minuto. Con il lettore Libre 2 invece devi scansionarlo." },
        { q: "Posso vedere il Libre 2 Plus sull'Apple Watch?", a: "Sì. Dulce Pro lo mostra in un'app e sul quadrante dell'orologio tramite LibreLinkUp. Anche Abbott ha un'app per l'orologio che replica l'app Libre.", link: "apple-watch" },
        { q: "Esiste un widget per iPhone per il Libre 2 Plus?", a: "Sì, i widget di Dulce mostrano il Libre 2 Plus sulla schermata Home, sulla schermata di blocco e in StandBy. Sono gratis e richiedono iOS 18 o successivo.", link: "widgets" },
      ],
    },
  },
  {
    id: "dexcom-garmin",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    slug: {
      es: "dexcom-g7-reloj-garmin",
      en: "dexcom-g7-garmin-watch",
      de: "dexcom-g7-garmin-uhr",
      fr: "dexcom-g7-montre-garmin",
      it: "dexcom-g7-orologio-garmin",
    },
    title: {
      es: "Dexcom G7 en un reloj Garmin: app, esfera y campo de datos",
      en: "Dexcom G7 on a Garmin watch: app, face and data field",
      de: "Dexcom G7 auf der Garmin-Uhr: App, Zifferblatt, Datenfeld",
      fr: "Dexcom G7 sur une montre Garmin : app, cadran et Edge",
      it: "Dexcom G7 su orologio Garmin: app, quadrante ed Edge",
    },
    description: {
      es: "Cómo ver tu Dexcom G6, G7 u ONE+ en un reloj Garmin o un Edge: las apps oficiales de Dexcom, qué añade Dulce, los pasos y los límites.",
      en: "How to see your Dexcom G6, G7 or ONE+ on a Garmin watch or Edge: Dexcom's own Connect IQ apps, what Dulce adds, the setup steps and the limits.",
      de: "So siehst du Dexcom G6, G7 oder ONE+ auf Garmin-Uhr und Edge: Dexcoms eigene Connect-IQ-Apps, was Dulce ergänzt, die Schritte und die Grenzen.",
      fr: "Comment voir ton Dexcom G6, G7 ou ONE+ sur une montre Garmin ou un Edge : les apps officielles de Dexcom, ce que Dulce ajoute, les étapes et les limites.",
      it: "Come vedere Dexcom G6, G7 o ONE+ su un orologio Garmin o un Edge: le app ufficiali di Dexcom, cosa aggiunge Dulce, i passaggi e i limiti.",
    },
    summary: {
      es: "Sí, el Dexcom G7 se puede ver en un reloj Garmin: con el widget y el campo de datos de Dexcom (G6 y G7) o con Dulce, que lee G6, G7 y ONE+ mediante Dexcom Share. Dulce añade una app, una esfera completa y un campo de datos para relojes y Edge que puede guardar la glucosa en la actividad. Hay una lectura nueva cada 5 minutos, necesitas el móvil cerca con internet y Dulce Pro, y no sirve para tomar decisiones de tratamiento.",
      en: "Yes, a Dexcom G7 can show on a Garmin watch, either with Dexcom's own widget and data field (G6 and G7) or with Dulce, which reads G6, G7 and ONE+ through Dexcom Share. Dulce adds a watch app, a full watch face and a data field for watches and Edge computers that can save glucose in the activity. New readings come every 5 minutes, you need your phone nearby with internet and Dulce Pro, and it isn't for treatment decisions.",
      de: "Ja, der Dexcom G7 lässt sich auf einer Garmin-Uhr anzeigen, entweder mit Dexcoms eigenem Widget und Datenfeld (G6 und G7) oder mit Dulce, das G6, G7 und ONE+ über Dexcom Share liest. Dulce bringt eine Uhr-App, ein komplettes Zifferblatt und ein Datenfeld für Uhren und Edge mit, das die Glukose in der Aktivität speichern kann. Neue Werte kommen alle 5 Minuten, du brauchst dein Handy mit Internet in der Nähe und Dulce Pro, und für Behandlungsentscheidungen ist es nicht gedacht.",
      fr: "Oui, le Dexcom G7 peut s'afficher sur une montre Garmin, soit avec le widget et le champ de données de Dexcom (G6 et G7), soit avec Dulce, qui lit les G6, G7 et ONE+ via Dexcom Share. Dulce ajoute une app montre, un cadran complet et un champ de données pour montres et Edge qui peut enregistrer la glycémie dans l'activité. Une nouvelle mesure arrive toutes les 5 minutes, il faut ton téléphone à proximité avec internet et Dulce Pro, et cela ne sert pas aux décisions de traitement.",
      it: "Sì, il Dexcom G7 si può vedere su un orologio Garmin, con il widget e il campo dati di Dexcom (G6 e G7) oppure con Dulce, che legge G6, G7 e ONE+ tramite Dexcom Share. Dulce aggiunge un'app, un quadrante completo e un campo dati per orologi ed Edge che può salvare la glicemia nell'attività. Le nuove letture arrivano ogni 5 minuti, servono il telefono vicino con internet e Dulce Pro, e non va usato per decisioni terapeutiche.",
    },
    keywords: {
      es: ["dexcom g7 garmin", "dexcom reloj garmin", "dexcom garmin", "esfera garmin dexcom", "campo de datos dexcom garmin", "dexcom garmin edge", "dexcom one+ garmin"],
      en: ["dexcom g7 garmin", "dexcom on garmin watch", "dexcom garmin watch face", "dexcom g7 garmin data field", "dexcom garmin edge", "dexcom connect iq", "dexcom one+ garmin"],
      de: ["dexcom g7 garmin", "dexcom garmin uhr", "dexcom garmin zifferblatt", "dexcom garmin datenfeld", "dexcom garmin edge", "dexcom connect iq", "dexcom one+ garmin"],
      fr: ["dexcom g7 garmin", "dexcom montre garmin", "cadran garmin dexcom", "champ de données dexcom garmin", "dexcom garmin edge", "dexcom connect iq", "dexcom one+ garmin"],
      it: ["dexcom g7 garmin", "dexcom orologio garmin", "quadrante garmin dexcom", "campo dati dexcom garmin", "dexcom garmin edge", "dexcom connect iq", "dexcom one+ garmin"],
    },
    image: "/guides/covers/dexcom-garmin.webp",
    imageAlt: {
      es: "Dos relojes Garmin con la app Dulce mostrando glucosa 120 y la pantalla de vinculación con un código QR",
      en: "Two Garmin watches showing the Dulce watch app with glucose 120 and the link screen with a QR code",
      de: "Zwei Garmin-Uhren mit der Dulce-Uhr-App: Glukose 120 und der Verbindungsbildschirm mit QR-Code",
      fr: "Deux montres Garmin affichant l'app montre Dulce avec une glycémie de 120 et l'écran d'association avec un code QR",
      it: "Due orologi Garmin con l'app Dulce che mostra glicemia 120 e la schermata di collegamento con un codice QR",
    },
    related: ["garmin-watch", "garmin-watch-face", "garmin-workouts", "dexcom", "dexcom-g7"],
    faq: {
      es: [
        { q: "¿El Dexcom G7 funciona con relojes Garmin?", a: "Sí. Dexcom tiene un widget y un campo de datos en la Connect IQ Store para el G6 y el G7. Dulce también muestra el G7 en Garmin, con una app del reloj, una esfera y un campo de datos, mediante Dexcom Share." },
        { q: "¿El Dexcom ONE+ funciona con Garmin?", a: "En diciembre de 2026, Dexcom indica que solo el G6 y el G7 se integran con Garmin. Con Dulce puedes ver un ONE+ en un Garmin, porque Dulce lee las lecturas mediante Dexcom Share." },
        { q: "¿Hay una esfera de Garmin con la glucosa del Dexcom?", a: "Sí. Dulce tiene una esfera completa con la glucosa, la flecha y una gráfica. El widget de Dexcom puede poner el número en una esfera personalizada de Face It en algunos relojes." },
        { q: "¿Puedo ver el Dexcom en un Garmin Edge?", a: "Sí, con un campo de datos, sea el de Dexcom para G6 y G7 o el de Dulce para G6, G7 y ONE+. El de Dulce también puede guardar la glucosa en la actividad para verla después en Garmin Connect." },
        { q: "¿Necesito llevar el móvil?", a: "Sí. El Garmin recibe los datos a través del móvil, que necesita internet y Garmin Connect en segundo plano. No es una conexión directa del sensor al reloj." },
      ],
      en: [
        { q: "Does the Dexcom G7 work with Garmin watches?", a: "Yes. Dexcom has a widget and a data field in the Connect IQ Store for the G6 and G7. Dulce also shows the G7 on Garmin, with a watch app, a watch face and a data field, through Dexcom Share." },
        { q: "Does the Dexcom ONE+ work with Garmin?", a: "As of December 2026, Dexcom says only the G6 and G7 integrate with Garmin. With Dulce you can see a ONE+ on a Garmin, because Dulce gets the readings through Dexcom Share." },
        { q: "Is there a Garmin watch face with Dexcom glucose?", a: "Yes. Dulce has a full watch face with your glucose, the arrow and a graph. Dexcom's widget can put the number on a custom Face It face on some watches." },
        { q: "Can I see my Dexcom on a Garmin Edge?", a: "Yes, with a data field: Dexcom's for the G6 and G7, or Dulce's for the G6, G7 and ONE+. Dulce's can also save glucose in the activity, so you see it afterwards in Garmin Connect." },
        { q: "Do I need to carry my phone?", a: "Yes. The Garmin gets its data through the phone, which needs internet and Garmin Connect in the background. It is not a direct link from the sensor to the watch." },
      ],
      de: [
        { q: "Funktioniert der Dexcom G7 mit Garmin-Uhren?", a: "Ja. Dexcom hat ein Widget und ein Datenfeld für G6 und G7 im Connect IQ Store. Auch Dulce zeigt den G7 auf der Garmin, mit Uhr-App, Zifferblatt und Datenfeld, über Dexcom Share." },
        { q: "Funktioniert der Dexcom ONE+ mit Garmin?", a: "Stand Dezember 2026 nennt Dexcom nur G6 und G7 als kompatibel mit Garmin. Mit Dulce siehst du auch einen ONE+ auf der Garmin, weil Dulce die Werte über Dexcom Share liest." },
        { q: "Gibt es ein Garmin-Zifferblatt mit Dexcom-Werten?", a: "Ja. Dulce hat ein komplettes Zifferblatt mit Glukosewert, Pfeil und Verlauf. Das Dexcom-Widget kann die Zahl auf manchen Uhren auf ein eigenes Face-It-Zifferblatt setzen." },
        { q: "Kann ich meinen Dexcom auf einem Garmin Edge sehen?", a: "Ja, mit einem Datenfeld: dem von Dexcom für G6 und G7 oder dem von Dulce für G6, G7 und ONE+. Das von Dulce kann die Glukose auch in der Aktivität speichern, damit du sie später in Garmin Connect siehst." },
        { q: "Muss ich mein Handy dabeihaben?", a: "Ja. Die Garmin bekommt ihre Daten über das Handy, das Internet und Garmin Connect im Hintergrund braucht. Es ist keine direkte Verbindung vom Sensor zur Uhr." },
      ],
      fr: [
        { q: "Le Dexcom G7 fonctionne-t-il avec les montres Garmin ?", a: "Oui. Dexcom propose un widget et un champ de données dans le Connect IQ Store pour le G6 et le G7. Dulce affiche aussi le G7 sur Garmin, avec une app montre, un cadran et un champ de données, via Dexcom Share." },
        { q: "Le Dexcom ONE+ fonctionne-t-il avec Garmin ?", a: "En décembre 2026, Dexcom indique que seuls le G6 et le G7 fonctionnent avec Garmin. Avec Dulce, tu peux voir un ONE+ sur une Garmin, car Dulce lit les mesures via Dexcom Share." },
        { q: "Existe-t-il un cadran Garmin avec la glycémie du Dexcom ?", a: "Oui. Dulce propose un cadran complet avec la glycémie, la flèche et un graphique. Le widget de Dexcom peut placer le chiffre sur un cadran Face It personnalisé sur certaines montres." },
        { q: "Puis-je voir mon Dexcom sur un Garmin Edge ?", a: "Oui, avec un champ de données : celui de Dexcom pour les G6 et G7, ou celui de Dulce pour les G6, G7 et ONE+. Celui de Dulce peut aussi enregistrer la glycémie dans l'activité, pour la retrouver dans Garmin Connect." },
        { q: "Dois-je garder mon téléphone sur moi ?", a: "Oui. La Garmin reçoit ses données par le téléphone, qui a besoin d'internet et de Garmin Connect en arrière-plan. Ce n'est pas une liaison directe du capteur à la montre." },
      ],
      it: [
        { q: "Il Dexcom G7 funziona con gli orologi Garmin?", a: "Sì. Dexcom ha un widget e un campo dati nel Connect IQ Store per G6 e G7. Anche Dulce mostra il G7 su Garmin, con un'app, un quadrante e un campo dati, tramite Dexcom Share." },
        { q: "Il Dexcom ONE+ funziona con Garmin?", a: "A dicembre 2026 Dexcom indica che solo G6 e G7 funzionano con Garmin. Con Dulce puoi vedere un ONE+ su un Garmin, perché Dulce legge i dati tramite Dexcom Share." },
        { q: "Esiste un quadrante Garmin con la glicemia del Dexcom?", a: "Sì. Dulce ha un quadrante completo con la glicemia, la freccia e un grafico. Il widget di Dexcom può mettere il numero in un quadrante Face It personalizzato su alcuni orologi." },
        { q: "Posso vedere il Dexcom su un Garmin Edge?", a: "Sì, con un campo dati: quello di Dexcom per G6 e G7, o quello di Dulce per G6, G7 e ONE+. Quello di Dulce può anche salvare la glicemia nell'attività, per rivederla in Garmin Connect." },
        { q: "Devo portare con me il telefono?", a: "Sì. Il Garmin riceve i dati attraverso il telefono, che ha bisogno di internet e di Garmin Connect in background. Non è un collegamento diretto dal sensore all'orologio." },
      ],
    },
  },
  {
    id: "gluroo-alternative",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    slug: {
      es: "alternativa-gluroo",
      en: "gluroo-alternative",
      de: "gluroo-alternative",
      fr: "alternative-gluroo",
      it: "alternativa-gluroo",
    },
    title: {
      es: "Alternativa a Gluroo: comparativa honesta con Dulce",
      en: "Gluroo alternative: Gluroo vs Dulce, compared honestly",
      de: "Gluroo-Alternative: Gluroo und Dulce ehrlich verglichen",
      fr: "Alternative à Gluroo : Gluroo et Dulce comparées",
      it: "Alternativa a Gluroo: Gluroo e Dulce a confronto",
    },
    description: {
      es: "Gluroo o Dulce: sensores, pantalla de bloqueo, Apple Watch, Garmin, CarPlay, familia y registro, y cuándo Gluroo es la mejor opción para ti.",
      en: "Gluroo or Dulce? Sensors, Lock Screen, Apple Watch, Garmin, CarPlay, family sharing and logging compared, and when Gluroo is the better choice.",
      de: "Gluroo oder Dulce? Sensoren, Sperrbildschirm, Apple Watch, Garmin, CarPlay, Familie und Tagebuch im Vergleich, und wann Gluroo besser passt.",
      fr: "Gluroo ou Dulce ? Capteurs, écran verrouillé, Apple Watch, Garmin, CarPlay, famille et journal comparés, et quand Gluroo est le meilleur choix.",
      it: "Gluroo o Dulce? Sensori, schermata di blocco, Apple Watch, Garmin, CarPlay, famiglia e diario a confronto, e quando Gluroo è la scelta migliore.",
    },
    summary: {
      es: "Dulce es una alternativa a Gluroo si quieres sobre todo ver tu glucosa en la pantalla de bloqueo, los widgets, el reloj y CarPlay, con seguidores que no pagan. Gluroo es mejor para un registro compartido con chat de grupo y para ver datos de bombas Omnipod o Tandem. Las dos leen FreeStyle Libre y Dexcom y puedes usarlas a la vez.",
      en: "Dulce is a Gluroo alternative if you mainly want your glucose on the Lock Screen, widgets, watch and CarPlay, with followers who pay nothing. Gluroo is better for a shared log with group chat and for data from Omnipod or Tandem pumps. Both read FreeStyle Libre and Dexcom, and you can use them side by side.",
      de: "Dulce ist eine Alternative zu Gluroo, wenn du vor allem deinen Glukosewert auf Sperrbildschirm, Widgets, Uhr und in CarPlay sehen willst und Follower nichts zahlen sollen. Gluroo ist besser für ein gemeinsames Tagebuch mit Gruppenchat und für Daten von Omnipod- oder Tandem-Pumpen. Beide lesen FreeStyle Libre und Dexcom, und du kannst sie parallel nutzen.",
      fr: "Dulce est une alternative à Gluroo si tu veux surtout voir ta glycémie sur l'écran verrouillé, les widgets, la montre et CarPlay, avec des abonnés qui ne paient rien. Gluroo est meilleure pour un journal partagé avec chat de groupe et pour les données des pompes Omnipod ou Tandem. Les deux lisent FreeStyle Libre et Dexcom, et tu peux les utiliser en même temps.",
      it: "Dulce è un'alternativa a Gluroo se vuoi soprattutto vedere la glicemia su schermata di blocco, widget, orologio e CarPlay, con follower che non pagano nulla. Gluroo è migliore per un diario condiviso con chat di gruppo e per i dati dei microinfusori Omnipod o Tandem. Entrambe leggono FreeStyle Libre e Dexcom, e puoi usarle insieme.",
    },
    keywords: {
      es: ["alternativa gluroo", "gluroo", "apps como gluroo", "gluroo libre", "gluroo apple watch", "gluroo español"],
      en: ["gluroo alternative", "apps like gluroo", "gluroo vs dulce", "gluroo libre", "gluroo apple watch", "gluroo app"],
      de: ["gluroo alternative", "gluroo app", "apps wie gluroo", "gluroo libre", "gluroo apple watch", "gluroo deutsch"],
      fr: ["alternative gluroo", "gluroo", "applications comme gluroo", "gluroo libre", "gluroo apple watch", "gluroo français"],
      it: ["alternativa gluroo", "gluroo", "app come gluroo", "gluroo libre", "gluroo apple watch", "gluroo italiano"],
    },
    image: "/guides/covers/gluroo-alternative.webp",
    imageAlt: {
      es: "Dulce muestra la glucosa en widgets del iPhone",
      en: "Dulce showing glucose in iPhone widgets",
      de: "Dulce zeigt den Glukosewert in iPhone-Widgets",
      fr: "Dulce affiche la glycémie dans les widgets de l'iPhone",
      it: "Dulce mostra la glicemia nei widget dell'iPhone",
    },
    related: ["glucose-apps-compared", "dexcom-follow-alternative", "family-sharing", "lock-screen", "garmin-watch"],
    faq: {
      es: [
        { q: "¿Cuál es la mejor alternativa a Gluroo?", a: "Depende de para qué la uses. Si quieres ver el número en la pantalla de bloqueo, el reloj y el coche, prueba Dulce. Si lo que más usas es el registro compartido y el chat, Gluroo sigue siendo la mejor opción.", link: "glucose-apps-compared" },
        { q: "¿Gluroo funciona con FreeStyle Libre?", a: "Sí. Según su ayuda, Gluroo lee Libre 2, Libre 3 y Libre 3+ con una cuenta de LibreLinkUp. Dulce usa el mismo camino, así que te sirve el mismo usuario." },
        { q: "¿Gluroo tiene app para Apple Watch?", a: "Sí. En diciembre de 2026 Gluroo tiene app para Apple Watch con gráficas, registro y complicaciones. Dulce también tiene app y complicaciones, dentro de Pro.", link: "apple-watch" },
        { q: "¿Puedo usar Gluroo y Dulce a la vez?", a: "Sí. Las dos leen los datos que comparte tu sensor y no cambian nada en él. Silencia los avisos de una para no oírlos dos veces y mantén las alarmas de la app del sensor." },
        { q: "¿Dulce tiene chat de grupo como Gluroo?", a: "No. En Dulce la familia manda mensajes cortos, como una pregunta de si estás bien, y respondes con un toque. Los seguidores también pueden añadir notas y carbohidratos si lo permites.", link: "family-sharing" },
      ],
      en: [
        { q: "What is the best alternative to Gluroo?", a: "It depends on what you use it for. If you want the number on the Lock Screen, the watch and in the car, try Dulce. If the shared log and chat are what you use most, Gluroo is still the better choice.", link: "glucose-apps-compared" },
        { q: "Does Gluroo work with FreeStyle Libre?", a: "Yes. Its help page says Gluroo reads Libre 2, Libre 3 and Libre 3+ through a LibreLinkUp account. Dulce uses the same route, so the same login works." },
        { q: "Does Gluroo have an Apple Watch app?", a: "Yes. As of December 2026 Gluroo has an Apple Watch app with charts, logging and complications. Dulce has an app and complications too, as part of Pro.", link: "apple-watch" },
        { q: "Can I use Gluroo and Dulce at the same time?", a: "Yes. Both read the data your sensor shares and change nothing on the sensor. Mute the alerts in one so you don't hear them twice, and keep the sensor app's alarms on." },
        { q: "Does Dulce have a group chat like Gluroo?", a: "No. In Dulce, family members send short messages, such as asking if you are OK, and you answer with one tap. Followers can also add notes and carbs if you allow it.", link: "family-sharing" },
      ],
      de: [
        { q: "Was ist die beste Alternative zu Gluroo?", a: "Das hängt davon ab, wofür du die App nutzt. Willst du den Wert auf Sperrbildschirm, Uhr und im Auto sehen, probiere Dulce. Nutzt du vor allem das gemeinsame Tagebuch und den Chat, bleibt Gluroo die bessere Wahl.", link: "glucose-apps-compared" },
        { q: "Funktioniert Gluroo mit FreeStyle Libre?", a: "Ja. Laut Hilfeseite liest Gluroo Libre 2, Libre 3 und Libre 3+ über ein LibreLinkUp-Konto. Dulce nutzt denselben Weg, deshalb passen dieselben Zugangsdaten." },
        { q: "Hat Gluroo eine App für die Apple Watch?", a: "Ja. Stand Dezember 2026 hat Gluroo eine Apple-Watch-App mit Kurven, Einträgen und Komplikationen. Dulce hat ebenfalls eine App und Komplikationen, sie gehören zu Pro.", link: "apple-watch" },
        { q: "Kann ich Gluroo und Dulce gleichzeitig nutzen?", a: "Ja. Beide lesen die Daten, die dein Sensor teilt, und ändern nichts am Sensor. Schalte die Warnungen in einer App stumm, damit du sie nicht doppelt hörst, und lass die Alarme der Sensor-App an." },
        { q: "Hat Dulce einen Gruppenchat wie Gluroo?", a: "Nein. In Dulce schickt die Familie kurze Nachrichten, zum Beispiel ob alles in Ordnung ist, und du antwortest mit einem Tippen. Follower dürfen auch Notizen und Kohlenhydrate hinzufügen, wenn du es erlaubst.", link: "family-sharing" },
      ],
      fr: [
        { q: "Quelle est la meilleure alternative à Gluroo ?", a: "Tout dépend de ton usage. Si tu veux voir le chiffre sur l'écran verrouillé, la montre et en voiture, essaie Dulce. Si tu te sers surtout du journal partagé et du chat, Gluroo reste le meilleur choix.", link: "glucose-apps-compared" },
        { q: "Gluroo fonctionne-t-elle avec FreeStyle Libre ?", a: "Oui. Selon son aide, Gluroo lit Libre 2, Libre 3 et Libre 3+ avec un compte LibreLinkUp. Dulce passe par le même chemin, donc le même identifiant convient." },
        { q: "Gluroo a-t-elle une app Apple Watch ?", a: "Oui. En décembre 2026, Gluroo a une app Apple Watch avec courbes, saisie et complications. Dulce a aussi une app et des complications, incluses dans Pro.", link: "apple-watch" },
        { q: "Puis-je utiliser Gluroo et Dulce en même temps ?", a: "Oui. Les deux lisent les données que ton capteur partage et ne changent rien au capteur. Coupe les alertes de l'une pour ne pas les entendre deux fois, et garde les alarmes de l'app du capteur." },
        { q: "Dulce a-t-elle un chat de groupe comme Gluroo ?", a: "Non. Dans Dulce, tes proches envoient de courts messages, par exemple pour savoir si ça va, et tu réponds d'un geste. Les abonnés peuvent aussi ajouter des notes et des glucides si tu l'autorises.", link: "family-sharing" },
      ],
      it: [
        { q: "Qual è la migliore alternativa a Gluroo?", a: "Dipende da come la usi. Se vuoi il numero sulla schermata di blocco, sull'orologio e in auto, prova Dulce. Se usi soprattutto il diario condiviso e la chat, Gluroo resta la scelta migliore.", link: "glucose-apps-compared" },
        { q: "Gluroo funziona con FreeStyle Libre?", a: "Sì. Secondo la sua guida, Gluroo legge Libre 2, Libre 3 e Libre 3+ con un account LibreLinkUp. Dulce usa la stessa strada, quindi va bene lo stesso accesso." },
        { q: "Gluroo ha un'app per Apple Watch?", a: "Sì. A dicembre 2026 Gluroo ha un'app per Apple Watch con grafici, annotazioni e complicazioni. Anche Dulce ha app e complicazioni, incluse in Pro.", link: "apple-watch" },
        { q: "Posso usare Gluroo e Dulce insieme?", a: "Sì. Entrambe leggono i dati che il sensore condivide e non cambiano nulla sul sensore. Silenzia gli avvisi di una per non sentirli due volte e tieni attivi gli allarmi dell'app del sensore." },
        { q: "Dulce ha una chat di gruppo come Gluroo?", a: "No. In Dulce la famiglia manda messaggi brevi, per esempio per chiedere se stai bene, e tu rispondi con un tocco. I follower possono anche aggiungere note e carboidrati se lo permetti.", link: "family-sharing" },
      ],
    },
  },
  {
    id: "gmi-vs-a1c",
    category: "health",
    author: "giorgi",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    slug: {
      es: "gmi-vs-hba1c-diferencia-tabla",
      en: "gmi-vs-a1c",
      de: "gmi-vs-hba1c-unterschied-tabelle",
      fr: "gmi-vs-hba1c-difference-tableau",
      it: "gmi-vs-hba1c-differenza-tabella",
    },
    title: {
      es: "GMI y HbA1c: diferencia, fórmula y tabla de conversión",
      en: "GMI vs A1C: conversion chart, formula and why they differ",
      de: "GMI vs. HbA1c: Unterschied, Formel und Tabelle",
      fr: "GMI et HbA1c : différence, formule et tableau",
      it: "GMI e HbA1c: differenza, formula e tabella",
    },
    description: {
      es: "Qué es el GMI, su fórmula, una tabla de glucosa media a GMI y por qué no coincide con tu HbA1c de laboratorio. Con los días de sensor que hacen falta.",
      en: "What the glucose management indicator is, the GMI formula, a chart from average glucose to GMI, and why your GMI and lab A1C often don't match.",
      de: "Was der GMI ist, wie die Formel lautet, eine Tabelle vom Durchschnittszucker zum GMI und warum GMI und HbA1c aus dem Labor oft nicht zusammenpassen.",
      fr: "Ce qu'est le GMI, sa formule, un tableau de la glycémie moyenne au GMI, et pourquoi il ne coïncide pas avec ton HbA1c de laboratoire.",
      it: "Che cos'è il GMI, la formula, una tabella dalla glicemia media al GMI e perché spesso non coincide con l'HbA1c del laboratorio. Con i giorni necessari.",
    },
    summary: {
      es: "El GMI se calcula con la glucosa media de tu sensor (GMI en % = 3,31 + 0,02392 × media en mg/dL), y la HbA1c es un análisis de sangre que depende también de tus glóbulos rojos. Por eso a menudo no coinciden: en el estudio que definió el GMI se separaban 0,5 puntos o más en el 28 % de las personas. Para que el GMI sea útil hacen falta al menos 10 días de sensor, mejor 14 o más.",
      en: "GMI is calculated from your sensor's average glucose (GMI in % = 3.31 + 0.02392 × average in mg/dL), while A1C is a blood test that also depends on your red blood cells. That's why they often disagree: in the study that defined GMI, they were 0.5 points or more apart in 28% of people. GMI needs at least 10 days of sensor data, preferably 14 or more.",
      de: "Der GMI wird aus dem Durchschnittswert deines Sensors berechnet (GMI in % = 3,31 + 0,02392 × Durchschnitt in mg/dL), der HbA1c ist ein Bluttest, der auch von deinen roten Blutkörperchen abhängt. Deshalb stimmen sie oft nicht überein: In der Studie, die den GMI festlegte, lagen sie bei 28 % der Menschen 0,5 Punkte oder mehr auseinander. Der GMI braucht mindestens 10 Tage Sensordaten, besser 14 oder mehr.",
      fr: "Le GMI est calculé à partir de la glycémie moyenne de ton capteur (GMI en % = 3,31 + 0,02392 × moyenne en mg/dL), alors que l'HbA1c est une analyse de sang qui dépend aussi de tes globules rouges. C'est pourquoi ils ne coïncident souvent pas : dans l'étude qui a défini le GMI, l'écart était de 0,5 point ou plus chez 28 % des personnes. Le GMI demande au moins 10 jours de capteur, de préférence 14 ou plus.",
      it: "Il GMI è calcolato dalla glicemia media del tuo sensore (GMI in % = 3,31 + 0,02392 × media in mg/dL), mentre l'HbA1c è un esame del sangue che dipende anche dai globuli rossi. Per questo spesso non coincidono: nello studio che ha definito il GMI, la differenza era di 0,5 punti o più nel 28% delle persone. Al GMI servono almeno 10 giorni di sensore, meglio 14 o più.",
    },
    keywords: {
      es: ["gmi vs hba1c", "gmi hemoglobina glicosilada", "gmi glucosa", "indicador de gestión de glucosa", "tabla gmi", "tiempo en rango y hba1c"],
      en: ["gmi vs a1c", "gmi vs a1c chart", "gmi vs hba1c", "gmi vs a1c conversion", "glucose management indicator", "gmi lower than a1c", "gmi formula"],
      de: ["gmi vs hba1c", "gmi hba1c unterschied", "gmi wert", "glukose management indikator", "gmi tabelle", "gmi hba1c umrechnen"],
      fr: ["gmi hba1c", "gmi vs hba1c", "temps dans la cible vs hba1c", "indicateur de gestion du glucose", "gmi diabète", "tableau gmi hba1c"],
      it: ["gmi e hba1c", "gmi vs hba1c", "gmi diabete", "indicatore di gestione del glucosio", "tabella gmi", "gmi emoglobina glicata"],
    },
    image: "/guides/covers/gmi-vs-a1c.webp",
    imageAlt: {
      es: "Valores de glucosa explicados con la app Dulce",
      en: "Glucose values explained with the Dulce app",
      de: "Glukosewerte erklärt mit der App Dulce",
      fr: "Les valeurs de glycémie expliquées avec l'app Dulce",
      it: "I valori della glicemia spiegati con l'app Dulce",
    },
    related: ["hba1c", "time-in-range", "trends", "glucose-report-for-doctor", "blood-sugar-levels"],
    faq: {
      es: [
        { q: "¿El GMI es lo mismo que la HbA1c?", a: "No. El GMI es un cálculo a partir de la glucosa media del sensor. La HbA1c es un análisis de sangre que mide la glucosa unida a la hemoglobina de los glóbulos rojos. Usan la misma escala, pero pueden dar valores distintos." },
        { q: "¿Qué GMI corresponde a una glucosa media de 150 mg/dL?", a: "Un 6,9 %. La fórmula es 3,31 + 0,02392 × 150. Una media de 180 mg/dL da un 7,6 % y una de 200 mg/dL, un 8,1 %." },
        { q: "¿Cuánta diferencia entre GMI y HbA1c es habitual?", a: "En el estudio de 2018 con 528 personas, el 51 % tenía una diferencia de 0,3 puntos o más y el 28 %, de 0,5 puntos o más. Si la tuya es grande o cambia de repente, coméntalo con tu equipo médico." },
        { q: "¿Por qué mi GMI es más bajo que mi HbA1c?", a: "Porque la media de tu sensor es más baja de lo que haría pensar el análisis. Puede deberse a cómo son tus glóbulos rojos, a situaciones como la falta de hierro o a que tu glucosa ha bajado en las últimas semanas. Tu equipo médico puede averiguar la causa." },
        { q: "¿Cuántos días de sensor necesita el GMI?", a: "Al menos 10 días, mejor 14 o más, según los autores de la fórmula. El consenso internacional recomienda 14 días con el sensor activo al menos el 70 % del tiempo." },
      ],
      en: [
        { q: "Is GMI the same as A1C?", a: "No. GMI is calculated from your sensor's average glucose. A1C is a blood test that measures glucose attached to the hemoglobin in your red blood cells. They share the same scale but can give different values." },
        { q: "What GMI matches an average glucose of 150 mg/dL?", a: "6.9%. The formula is 3.31 + 0.02392 × 150. An average of 180 mg/dL gives 7.6%, and 200 mg/dL gives 8.1%." },
        { q: "How much difference between GMI and A1C is common?", a: "In the 2018 study of 528 people, 51% had a gap of 0.3 points or more and 28% had a gap of 0.5 points or more. If yours is large or changes suddenly, tell your care team." },
        { q: "Why is my GMI lower than my A1C?", a: "Because your sensor average is lower than the lab result would predict. It can come from how your red blood cells behave, from conditions such as iron deficiency, or from glucose that has dropped in recent weeks. Your care team can look for the cause." },
        { q: "How many days of sensor data does GMI need?", a: "At least 10 days, and preferably 14 or more, according to the authors of the formula. The international consensus recommends 14 days with the sensor active at least 70% of the time." },
      ],
      de: [
        { q: "Ist der GMI dasselbe wie der HbA1c?", a: "Nein. Der GMI wird aus dem Durchschnittswert des Sensors berechnet. Der HbA1c ist ein Bluttest, der misst, wie viel Glukose am Hämoglobin der roten Blutkörperchen haftet. Beide nutzen dieselbe Skala, können aber verschieden ausfallen." },
        { q: "Welcher GMI gehört zu einem Durchschnitt von 150 mg/dL?", a: "6,9 %. Die Formel lautet 3,31 + 0,02392 × 150. Ein Durchschnitt von 180 mg/dL ergibt 7,6 %, 200 mg/dL ergeben 8,1 %." },
        { q: "Welcher Unterschied zwischen GMI und HbA1c ist üblich?", a: "In der Studie von 2018 mit 528 Menschen betrug er bei 51 % 0,3 Punkte oder mehr und bei 28 % 0,5 Punkte oder mehr. Ist dein Unterschied groß oder ändert er sich plötzlich, sag es deinem Diabetes-Team." },
        { q: "Warum ist mein GMI niedriger als mein HbA1c?", a: "Weil dein Sensor-Durchschnitt niedriger ist, als der Laborwert vermuten lässt. Das kann an deinen roten Blutkörperchen liegen, an Umständen wie Eisenmangel oder daran, dass deine Glukose in den letzten Wochen gesunken ist. Dein Diabetes-Team kann die Ursache klären." },
        { q: "Wie viele Tage Sensordaten braucht der GMI?", a: "Mindestens 10 Tage, besser 14 oder mehr, sagen die Autoren der Formel. Der internationale Konsens empfiehlt 14 Tage, an denen der Sensor mindestens 70 % der Zeit aktiv war." },
      ],
      fr: [
        { q: "Le GMI et l'HbA1c, est-ce la même chose ?", a: "Non. Le GMI est calculé à partir de la glycémie moyenne du capteur. L'HbA1c est une analyse de sang qui mesure le glucose fixé à l'hémoglobine des globules rouges. Ils partagent la même échelle mais peuvent donner des valeurs différentes." },
        { q: "Quel GMI correspond à une glycémie moyenne de 150 mg/dL ?", a: "6,9 %. La formule est 3,31 + 0,02392 × 150. Une moyenne de 180 mg/dL donne 7,6 % et 200 mg/dL donnent 8,1 %." },
        { q: "Quel écart entre GMI et HbA1c est courant ?", a: "Dans l'étude de 2018 sur 528 personnes, 51 % avaient un écart de 0,3 point ou plus et 28 % un écart de 0,5 point ou plus. Si le tien est grand ou change d'un coup, parles-en à ton équipe soignante." },
        { q: "Pourquoi mon GMI est-il plus bas que mon HbA1c ?", a: "Parce que la moyenne de ton capteur est plus basse que ce que l'analyse laisserait penser. Cela peut venir de tes globules rouges, d'une situation comme un manque de fer, ou d'une glycémie qui a baissé ces dernières semaines. Ton équipe soignante peut en chercher la cause." },
        { q: "Combien de jours de capteur faut-il pour le GMI ?", a: "Au moins 10 jours, de préférence 14 ou plus, selon les auteurs de la formule. Le consensus international recommande 14 jours avec un capteur actif au moins 70 % du temps." },
      ],
      it: [
        { q: "Il GMI è la stessa cosa dell'HbA1c?", a: "No. Il GMI è calcolato dalla glicemia media del sensore. L'HbA1c è un esame del sangue che misura il glucosio legato all'emoglobina dei globuli rossi. Usano la stessa scala ma possono dare valori diversi." },
        { q: "Quale GMI corrisponde a una glicemia media di 150 mg/dL?", a: "Il 6,9%. La formula è 3,31 + 0,02392 × 150. Una media di 180 mg/dL dà il 7,6% e una di 200 mg/dL dà l'8,1%." },
        { q: "Quanta differenza tra GMI e HbA1c è comune?", a: "Nello studio del 2018 su 528 persone, il 51% aveva uno scarto di 0,3 punti o più e il 28% di 0,5 punti o più. Se il tuo è grande o cambia all'improvviso, parlane con il team diabetologico." },
        { q: "Perché il mio GMI è più basso dell'HbA1c?", a: "Perché la media del tuo sensore è più bassa di quanto l'esame farebbe pensare. Può dipendere dai tuoi globuli rossi, da condizioni come la carenza di ferro o da una glicemia scesa nelle ultime settimane. Il team diabetologico può cercarne la causa." },
        { q: "Quanti giorni di sensore servono per il GMI?", a: "Almeno 10 giorni, meglio 14 o più, secondo gli autori della formula. Il consenso internazionale raccomanda 14 giorni con il sensore attivo almeno il 70% del tempo." },
      ],
    },
  },
  {
    id: "libre-garmin",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    slug: {
      es: "freestyle-libre-reloj-garmin",
      en: "freestyle-libre-garmin-watch",
      de: "freestyle-libre-garmin-uhr",
      fr: "freestyle-libre-montre-garmin",
      it: "freestyle-libre-orologio-garmin",
    },
    title: {
      es: "FreeStyle Libre en un reloj Garmin: Libre 2 y Libre 3",
      en: "FreeStyle Libre on a Garmin watch: Libre 2 and Libre 3",
      de: "FreeStyle Libre auf der Garmin-Uhr: Libre 2 und Libre 3",
      fr: "FreeStyle Libre sur montre Garmin : Libre 2 et Libre 3",
      it: "FreeStyle Libre su orologio Garmin: Libre 2 e Libre 3",
    },
    description: {
      es: "Cómo ver tu FreeStyle Libre 2, 2 Plus, 3 o 3 Plus en un Garmin fēnix, Forerunner, Venu o Edge: qué necesitas, pasos con LibreLinkUp y límites.",
      en: "How to see your FreeStyle Libre 2, 2 Plus, 3 or 3 Plus on a Garmin Fenix, Forerunner, Venu or Edge: what you need, the LibreLinkUp steps and the limits.",
      de: "So siehst du FreeStyle Libre 2, 2 Plus, 3 oder 3 Plus auf Garmin fēnix, Forerunner, Venu oder Edge: was du brauchst, Schritte mit LibreLinkUp, Grenzen.",
      fr: "Comment voir ton FreeStyle Libre 2, 2 Plus, 3 ou 3 Plus sur une Garmin fēnix, Forerunner, Venu ou Edge : matériel, étapes avec LibreLinkUp et limites.",
      it: "Come vedere FreeStyle Libre 2, 2 Plus, 3 o 3 Plus su Garmin fēnix, Forerunner, Venu o Edge: cosa ti serve, i passaggi con LibreLinkUp e i limiti.",
    },
    summary: {
      es: "Sí, puedes ver un FreeStyle Libre 2, 2 Plus, 3 o 3 Plus en un reloj Garmin con Dulce, que lee tus lecturas a través de LibreLinkUp y las muestra en una app, una esfera o un campo de datos. En diciembre de 2026, Abbott indica en su web de Estados Unidos que su propia app para reloj solo está disponible para el Apple Watch. Necesitas Dulce Pro, un Garmin con Connect IQ 3.1 o posterior y el móvil cerca, con internet.",
      en: "Yes, you can see a FreeStyle Libre 2, 2 Plus, 3 or 3 Plus on a Garmin watch with Dulce, which reads your readings through LibreLinkUp and shows them in a watch app, a watch face or a data field. As of December 2026, Abbott's US site says its own watch app is available only for Apple Watch. You need Dulce Pro, a Garmin with Connect IQ 3.1 or later, and your phone nearby with internet.",
      de: "Ja, du kannst einen FreeStyle Libre 2, 2 Plus, 3 oder 3 Plus mit Dulce auf einer Garmin-Uhr sehen. Dulce liest deine Werte über LibreLinkUp und zeigt sie in einer Uhr-App, einem Zifferblatt oder einem Datenfeld, während Abbotts eigene Watch-App laut US-Seite (Stand Dezember 2026) nur für die Apple Watch verfügbar ist. Du brauchst Dulce Pro, eine Garmin mit Connect IQ 3.1 oder neuer und dein Handy mit Internet in der Nähe.",
      fr: "Oui, tu peux voir un FreeStyle Libre 2, 2 Plus, 3 ou 3 Plus sur une montre Garmin avec Dulce, qui lit tes mesures via LibreLinkUp et les affiche dans une app montre, un cadran ou un champ de données. En décembre 2026, le site américain d'Abbott indique que sa propre app pour montre n'est disponible que sur Apple Watch. Il te faut Dulce Pro, une Garmin avec Connect IQ 3.1 ou plus récent et ton téléphone à proximité, avec internet.",
      it: "Sì, puoi vedere un FreeStyle Libre 2, 2 Plus, 3 o 3 Plus su un orologio Garmin con Dulce, che legge le tue letture tramite LibreLinkUp e le mostra in un'app, in un quadrante o in un campo dati. A dicembre 2026 il sito statunitense di Abbott indica che la sua app per orologio è disponibile solo per Apple Watch. Ti servono Dulce Pro, un Garmin con Connect IQ 3.1 o successivo e il telefono vicino, con internet.",
    },
    keywords: {
      es: ["freestyle libre garmin", "libre 3 garmin", "libre 2 reloj garmin", "libre 3 plus garmin", "esfera garmin freestyle libre", "freestyle libre garmin edge"],
      en: ["freestyle libre garmin", "freestyle libre 3 garmin", "libre 2 garmin watch", "libre 3 plus garmin", "libre garmin watch face", "freestyle libre garmin edge"],
      de: ["freestyle libre garmin", "libre 3 garmin uhr", "libre 2 garmin uhr", "libre 3 plus garmin", "freestyle libre garmin zifferblatt", "freestyle libre garmin edge"],
      fr: ["freestyle libre garmin", "freestyle libre 3 montre garmin", "libre 2 garmin", "libre 3 plus garmin", "cadran garmin freestyle libre", "freestyle libre garmin edge"],
      it: ["freestyle libre garmin", "libre 3 garmin", "libre 2 orologio garmin", "libre 3 plus garmin", "quadrante garmin freestyle libre", "freestyle libre garmin edge"],
    },
    image: "/guides/covers/libre-garmin.webp",
    imageAlt: {
      es: "Dos relojes Garmin con Dulce: glucosa 120 y la pantalla de vinculación con un código QR",
      en: "Two Garmin watches with Dulce: glucose 120 and the link screen with a QR code",
      de: "Zwei Garmin-Uhren mit Dulce: Glukose 120 und der Verbindungsbildschirm mit QR-Code",
      fr: "Deux montres Garmin avec Dulce : glycémie de 120 et écran d'association avec un code QR",
      it: "Due orologi Garmin con Dulce: glicemia 120 e la schermata di collegamento con un codice QR",
    },
    related: ["garmin-watch", "garmin-watch-face", "garmin-workouts", "libre-3-plus", "libre-2-plus"],
    faq: {
      es: [
        { q: "¿El FreeStyle Libre 3 funciona con Garmin?", a: "Sí, con una app como Dulce. Lee el Libre 3 o 3 Plus a través de LibreLinkUp y lo muestra en relojes Garmin con Connect IQ 3.1 o posterior. El reloj no se conecta directamente al sensor." },
        { q: "¿Tiene Abbott una app de Libre para Garmin?", a: "No hemos encontrado ninguna. En diciembre de 2026, la web de Abbott en Estados Unidos dice que su app para reloj solo está disponible para el Apple Watch." },
        { q: "¿Hay una esfera de Garmin para el FreeStyle Libre?", a: "Sí. La esfera de Dulce muestra la hora, tu número, la flecha y una gráfica, y se actualiza cada 5 minutos. Necesita Dulce Pro.", link: "garmin-watch-face" },
        { q: "¿Puedo ver el Libre en un Garmin Edge?", a: "Sí. En los ciclocomputadores Edge compatibles instalas el campo de datos de Dulce y lo añades a una pantalla de tu actividad.", link: "garmin-workouts" },
        { q: "¿Puedo ver el Libre en el Garmin sin llevar el móvil?", a: "No. El sensor envía sus lecturas al móvil y el reloj las recibe a través de Garmin Connect, así que el móvil tiene que estar cerca y con internet." },
      ],
      en: [
        { q: "Does the FreeStyle Libre 3 work with Garmin?", a: "Yes, with an app such as Dulce. It reads the Libre 3 or 3 Plus through LibreLinkUp and shows it on Garmin watches with Connect IQ 3.1 or later. The watch doesn't connect to the sensor directly." },
        { q: "Does Abbott have a Libre app for Garmin?", a: "We found none. As of December 2026, Abbott's US site says its watch app is available only for Apple Watch." },
        { q: "Is there a Garmin watch face for the FreeStyle Libre?", a: "Yes. The Dulce watch face shows the time, your number, the arrow and a graph, and updates every 5 minutes. It needs Dulce Pro.", link: "garmin-watch-face" },
        { q: "Can I see my Libre on a Garmin Edge?", a: "Yes. On supported Edge bike computers you install the Dulce data field and add it to a screen of your activity.", link: "garmin-workouts" },
        { q: "Can I see my Libre on a Garmin without my phone?", a: "No. The sensor sends its readings to your phone and the watch gets them through Garmin Connect, so the phone has to be nearby and online." },
      ],
      de: [
        { q: "Funktioniert der FreeStyle Libre 3 mit Garmin?", a: "Ja, mit einer App wie Dulce. Sie liest den Libre 3 oder 3 Plus über LibreLinkUp und zeigt ihn auf Garmin-Uhren mit Connect IQ 3.1 oder neuer. Die Uhr verbindet sich nicht direkt mit dem Sensor." },
        { q: "Hat Abbott eine Libre-App für Garmin?", a: "Wir haben keine gefunden. Stand Dezember 2026 schreibt Abbott auf seiner US-Seite, dass die eigene Watch-App nur für die Apple Watch verfügbar ist." },
        { q: "Gibt es ein Garmin-Zifferblatt für den FreeStyle Libre?", a: "Ja. Das Zifferblatt von Dulce zeigt Uhrzeit, Wert, Pfeil und eine Kurve und aktualisiert sich alle 5 Minuten. Du brauchst dafür Dulce Pro.", link: "garmin-watch-face" },
        { q: "Kann ich den Libre auf einem Garmin Edge sehen?", a: "Ja. Auf unterstützten Edge-Radcomputern installierst du das Datenfeld von Dulce und fügst es einer Seite deiner Aktivität hinzu.", link: "garmin-workouts" },
        { q: "Kann ich den Libre ohne Handy auf der Garmin sehen?", a: "Nein. Der Sensor schickt seine Werte an dein Handy und die Uhr bekommt sie über Garmin Connect. Das Handy muss also in der Nähe und online sein." },
      ],
      fr: [
        { q: "Le FreeStyle Libre 3 fonctionne-t-il avec Garmin ?", a: "Oui, avec une app comme Dulce. Elle lit le Libre 3 ou 3 Plus via LibreLinkUp et l'affiche sur les montres Garmin avec Connect IQ 3.1 ou plus récent. La montre ne se connecte pas directement au capteur." },
        { q: "Abbott a-t-il une app Libre pour Garmin ?", a: "Nous n'en avons pas trouvé. En décembre 2026, le site américain d'Abbott indique que son app pour montre n'est disponible que sur Apple Watch." },
        { q: "Existe-t-il un cadran Garmin pour le FreeStyle Libre ?", a: "Oui. Le cadran Dulce affiche l'heure, ton chiffre, la flèche et une courbe, et se met à jour toutes les 5 minutes. Il nécessite Dulce Pro.", link: "garmin-watch-face" },
        { q: "Puis-je voir mon Libre sur un Garmin Edge ?", a: "Oui. Sur les compteurs Edge compatibles, tu installes le champ de données Dulce et tu l'ajoutes à un écran de ton activité.", link: "garmin-workouts" },
        { q: "Puis-je voir mon Libre sur la Garmin sans mon téléphone ?", a: "Non. Le capteur envoie ses mesures à ton téléphone et la montre les reçoit par Garmin Connect : le téléphone doit donc être à proximité et connecté à internet." },
      ],
      it: [
        { q: "Il FreeStyle Libre 3 funziona con Garmin?", a: "Sì, con un'app come Dulce. Legge il Libre 3 o 3 Plus tramite LibreLinkUp e lo mostra sugli orologi Garmin con Connect IQ 3.1 o successivo. L'orologio non si collega direttamente al sensore." },
        { q: "Abbott ha un'app Libre per Garmin?", a: "Non ne abbiamo trovate. A dicembre 2026 il sito statunitense di Abbott dice che la sua app per orologio è disponibile solo per Apple Watch." },
        { q: "C'è un quadrante Garmin per il FreeStyle Libre?", a: "Sì. Il quadrante di Dulce mostra l'ora, il tuo numero, la freccia e un grafico, e si aggiorna ogni 5 minuti. Richiede Dulce Pro.", link: "garmin-watch-face" },
        { q: "Posso vedere il Libre su un Garmin Edge?", a: "Sì. Sui ciclocomputer Edge supportati installi il campo dati di Dulce e lo aggiungi a una schermata della tua attività.", link: "garmin-workouts" },
        { q: "Posso vedere il Libre sul Garmin senza telefono?", a: "No. Il sensore invia le letture al telefono e l'orologio le riceve tramite Garmin Connect, quindi il telefono deve essere vicino e connesso a internet." },
      ],
    },
  },
  {
    id: "librelinkup-alternative",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    slug: {
      es: "alternativa-librelinkup",
      en: "librelinkup-alternative",
      de: "librelinkup-alternative",
      fr: "alternative-librelinkup",
      it: "alternativa-librelinkup",
    },
    title: {
      es: "Alternativa a LibreLinkUp: pantalla de bloqueo y reloj",
      en: "LibreLinkUp alternative: Lock Screen, watch and widgets",
      de: "LibreLinkUp-Alternative: Sperrbildschirm, Uhr, Widgets",
      fr: "Alternative à LibreLinkUp : écran verrouillé et montre",
      it: "Alternativa a LibreLinkUp: schermata di blocco e orologio",
    },
    description: {
      es: "LibreLinkUp y Dulce comparadas: alarmas, familia, Apple Watch, widgets y pantalla de bloqueo. Qué añade Dulce y cuándo te basta con LibreLinkUp.",
      en: "LibreLinkUp and Dulce compared: alarms, family, Apple Watch, widgets and Lock Screen. What Dulce adds, and when LibreLinkUp alone is enough.",
      de: "LibreLinkUp und Dulce im Vergleich: Alarme, Familie, Apple Watch, Widgets und Sperrbildschirm. Was Dulce ergänzt und wann LibreLinkUp allein reicht.",
      fr: "LibreLinkUp et Dulce comparées : alarmes, famille, Apple Watch, widgets et écran verrouillé. Ce que Dulce ajoute et quand LibreLinkUp suffit.",
      it: "LibreLinkUp e Dulce a confronto: allarmi, famiglia, Apple Watch, widget e schermata di blocco. Cosa aggiunge Dulce e quando basta LibreLinkUp.",
    },
    summary: {
      es: "Ninguna app sustituye la función de compartir de LibreLinkUp, el servicio de Abbott por el que pasan las lecturas de FreeStyle Libre. Dulce entra con tu cuenta de LibreLinkUp y muestra los mismos datos en la pantalla de bloqueo, widgets, Apple Watch, Garmin y más, con sus propios avisos. Si sigues a más de tres personas o te bastan las alarmas de baja y alta, LibreLinkUp sola es mejor opción.",
      en: "No app replaces LibreLinkUp's sharing, because it is Abbott's own service for passing on FreeStyle Libre readings. Dulce signs in with your LibreLinkUp account and shows the same data on the Lock Screen, widgets, Apple Watch, Garmin and more, with its own alerts. If you follow more than three people or only need low and high alarms, LibreLinkUp alone is the better choice.",
      de: "Das Teilen über LibreLinkUp ersetzt keine andere App, denn es ist Abbotts eigener Dienst für FreeStyle-Libre-Werte. Dulce meldet sich mit deinem LibreLinkUp-Konto an und zeigt dieselben Daten auf Sperrbildschirm, Widgets, Apple Watch, Garmin und mehr, mit eigenen Alarmen. Folgst du mehr als drei Personen oder reichen dir Alarme bei niedrigen und hohen Werten, ist LibreLinkUp allein die bessere Wahl.",
      fr: "Aucune app ne remplace le partage de LibreLinkUp, le service d'Abbott par lequel passent les mesures FreeStyle Libre. Dulce se connecte avec ton compte LibreLinkUp et affiche les mêmes données sur l'écran verrouillé, les widgets, l'Apple Watch, une montre Garmin et plus, avec ses propres alertes. Si tu suis plus de trois personnes ou si les alarmes basse et haute te suffisent, LibreLinkUp seule est le meilleur choix.",
      it: "Nessuna app sostituisce la condivisione di LibreLinkUp, il servizio di Abbott da cui passano le letture FreeStyle Libre. Dulce accede con il tuo account LibreLinkUp e mostra gli stessi dati su schermata di blocco, widget, Apple Watch, Garmin e altro, con avvisi propri. Se segui più di tre persone o ti bastano gli allarmi di glicemia bassa e alta, LibreLinkUp da sola è la scelta migliore.",
    },
    keywords: {
      es: ["alternativa a librelinkup", "app como librelinkup", "librelinkup apple watch", "librelinkup widget", "librelinkup pantalla de bloqueo"],
      en: ["librelinkup alternative", "app like librelinkup", "better app than librelinkup", "librelinkup apple watch", "librelinkup widget", "librelinkup lock screen"],
      de: ["librelinkup alternative", "app wie librelinkup", "librelinkup apple watch", "librelinkup widget", "librelinkup sperrbildschirm"],
      fr: ["alternative librelinkup", "application comme librelinkup", "librelinkup apple watch", "librelinkup widget", "librelinkup écran verrouillé"],
      it: ["alternativa librelinkup", "app come librelinkup", "librelinkup apple watch", "librelinkup widget", "librelinkup schermata di blocco"],
    },
    image: "/guides/covers/librelinkup-alternative.webp",
    imageAlt: {
      es: "Pantalla de bloqueo del iPhone con la Actividad en vivo de Dulce: glucosa 87 y tiempo en rango",
      en: "iPhone Lock Screen with the Dulce Live Activity showing glucose 87 and time in range",
      de: "iPhone-Sperrbildschirm mit der Dulce Live-Aktivität: Glukose 87 und Zeit im Zielbereich",
      fr: "Écran verrouillé de l'iPhone avec l'Activité en direct de Dulce : glycémie 87 et temps dans la cible",
      it: "Schermata di blocco dell'iPhone con l'Attività in tempo reale di Dulce: glicemia 87 e tempo nell'intervallo",
    },
    related: ["librelinkup-not-working", "lock-screen", "apple-watch", "family-sharing", "glucose-apps-compared"],
    faq: {
      es: [
        { q: "¿Qué app es una buena alternativa a LibreLinkUp?", a: "Depende de lo que te falte. Para ver las lecturas en la pantalla de bloqueo, en widgets o en el reloj, Dulce lee tu cuenta de LibreLinkUp y las muestra ahí. Para compartir los datos sigues necesitando LibreLinkUp." },
        { q: "¿Puedo usar Dulce sin LibreLinkUp?", a: "Con un FreeStyle Libre, no: hace falta una cuenta de LibreLinkUp que reciba las lecturas. La excepción son los familiares invitados desde Dulce, que no necesitan cuenta de Abbott.", link: "family-sharing" },
        { q: "¿Se puede ver LibreLinkUp en el Apple Watch?", a: "El manual de Abbott describe que el reloj refleja las notificaciones del móvil. No hemos encontrado una app propia de LibreLinkUp para el Apple Watch en diciembre de 2026. Dulce muestra las lecturas de LibreLinkUp en su app para el reloj y en las complicaciones, con Dulce Pro.", link: "apple-watch" },
        { q: "¿LibreLinkUp tiene widget para la pantalla de bloqueo?", a: "En diciembre de 2026 sus fichas del App Store y Google Play no mencionan ninguno. Dulce tiene widgets gratis para iPhone y Android que muestran las lecturas de tu cuenta de LibreLinkUp. En el iPhone también los hay para la pantalla de bloqueo.", link: "widgets" },
        { q: "¿Puedo tener LibreLinkUp y Dulce a la vez?", a: "Sí. Las dos usan la misma cuenta de LibreLinkUp, y Dulce no cambia nada en el sensor ni en la app de Libre. Si las dos te avisan de lo mismo, ajusta los avisos en una de ellas, pero mantén activadas las alarmas del sensor." },
      ],
      en: [
        { q: "What is a good alternative to LibreLinkUp?", a: "It depends on what you miss. To see readings on the Lock Screen, in widgets or on a watch, Dulce reads your LibreLinkUp account and shows them there. For the sharing itself you still need LibreLinkUp." },
        { q: "Can I use Dulce without LibreLinkUp?", a: "Not with a FreeStyle Libre: a LibreLinkUp account has to receive the readings. The exception is family members invited from Dulce, who don't need an Abbott account.", link: "family-sharing" },
        { q: "Can I see LibreLinkUp on an Apple Watch?", a: "Abbott's user guide describes a watch mirroring the phone's notifications. We found no LibreLinkUp app for Apple Watch as of December 2026. Dulce shows LibreLinkUp readings in its watch app and complications, with Dulce Pro.", link: "apple-watch" },
        { q: "Does LibreLinkUp have a Lock Screen widget?", a: "As of December 2026 its App Store and Google Play listings don't mention one. Dulce has free widgets for iPhone and Android that show the readings from your LibreLinkUp account. On iPhone they include Lock Screen widgets.", link: "widgets" },
        { q: "Can I keep LibreLinkUp and Dulce at the same time?", a: "Yes. Both use the same LibreLinkUp account, and Dulce changes nothing on the sensor or in the Libre app. If both alert you to the same thing, adjust the alerts in one of them, but keep the sensor's own alarms on." },
      ],
      de: [
        { q: "Was ist eine gute Alternative zu LibreLinkUp?", a: "Das hängt davon ab, was dir fehlt. Willst du die Werte auf dem Sperrbildschirm, in Widgets oder auf der Uhr sehen, liest Dulce dein LibreLinkUp-Konto und zeigt sie dort. Zum Teilen selbst brauchst du weiterhin LibreLinkUp." },
        { q: "Kann ich Dulce ohne LibreLinkUp nutzen?", a: "Mit einem FreeStyle Libre nicht: Ein LibreLinkUp-Konto muss die Werte empfangen. Ausgenommen sind Angehörige, die du aus Dulce einlädst. Sie brauchen kein Abbott-Konto.", link: "family-sharing" },
        { q: "Kann ich LibreLinkUp auf der Apple Watch sehen?", a: "Abbotts Anleitung beschreibt, dass die Uhr Mitteilungen des Handys spiegelt. Eine eigene LibreLinkUp-App für die Apple Watch haben wir Stand Dezember 2026 nicht gefunden. Dulce zeigt die Werte aus LibreLinkUp in seiner Watch-App und in Komplikationen, mit Dulce Pro.", link: "apple-watch" },
        { q: "Hat LibreLinkUp ein Widget für den Sperrbildschirm?", a: "Stand Dezember 2026 erwähnen die Einträge im App Store und bei Google Play keines. Dulce hat kostenlose Widgets für iPhone und Android mit den Werten aus deinem LibreLinkUp-Konto. Auf dem iPhone gibt es sie auch für den Sperrbildschirm.", link: "widgets" },
        { q: "Kann ich LibreLinkUp und Dulce gleichzeitig nutzen?", a: "Ja. Beide nutzen dasselbe LibreLinkUp-Konto, und Dulce ändert nichts am Sensor oder in der Libre-App. Melden sich beide zum selben Wert, passe die Alarme in einer der Apps an, aber lass die Alarme des Sensors eingeschaltet." },
      ],
      fr: [
        { q: "Quelle est une bonne alternative à LibreLinkUp ?", a: "Cela dépend de ce qui te manque. Pour voir les mesures sur l'écran verrouillé, dans des widgets ou sur une montre, Dulce lit ton compte LibreLinkUp et les affiche là. Pour le partage lui-même, il te faut toujours LibreLinkUp." },
        { q: "Puis-je utiliser Dulce sans LibreLinkUp ?", a: "Pas avec un FreeStyle Libre : un compte LibreLinkUp doit recevoir les mesures. L'exception, ce sont les proches invités depuis Dulce, qui n'ont pas besoin de compte Abbott.", link: "family-sharing" },
        { q: "Peut-on voir LibreLinkUp sur une Apple Watch ?", a: "Le guide d'Abbott décrit une montre qui recopie les notifications du téléphone. Nous n'avons pas trouvé d'app LibreLinkUp pour Apple Watch en décembre 2026. Dulce affiche les mesures de LibreLinkUp dans son app pour la montre et dans les complications, avec Dulce Pro.", link: "apple-watch" },
        { q: "LibreLinkUp a-t-elle un widget pour l'écran verrouillé ?", a: "En décembre 2026, ses fiches App Store et Google Play n'en mentionnent pas. Dulce a des widgets gratuits pour iPhone et Android qui affichent les mesures de ton compte LibreLinkUp. Sur iPhone, il y en a aussi pour l'écran verrouillé.", link: "widgets" },
        { q: "Puis-je garder LibreLinkUp et Dulce en même temps ?", a: "Oui. Les deux utilisent le même compte LibreLinkUp, et Dulce ne change rien au capteur ni à l'app Libre. Si les deux t'alertent pour la même chose, ajuste les alertes dans l'une des deux, mais garde les alarmes du capteur activées." },
      ],
      it: [
        { q: "Qual è una buona alternativa a LibreLinkUp?", a: "Dipende da che cosa ti manca. Per vedere le letture sulla schermata di blocco, nei widget o sull'orologio, Dulce legge il tuo account LibreLinkUp e le mostra lì. Per la condivisione ti serve comunque LibreLinkUp." },
        { q: "Posso usare Dulce senza LibreLinkUp?", a: "Con un FreeStyle Libre no: un account LibreLinkUp deve ricevere le letture. Fanno eccezione i familiari invitati da Dulce, che non hanno bisogno di un account Abbott.", link: "family-sharing" },
        { q: "Si può vedere LibreLinkUp su Apple Watch?", a: "La guida di Abbott descrive un orologio che replica le notifiche del telefono. A dicembre 2026 non abbiamo trovato un'app LibreLinkUp per Apple Watch. Dulce mostra le letture di LibreLinkUp nella sua app per l'orologio e nelle complicazioni, con Dulce Pro.", link: "apple-watch" },
        { q: "LibreLinkUp ha un widget per la schermata di blocco?", a: "A dicembre 2026 le sue schede su App Store e Google Play non ne citano. Dulce ha widget gratis per iPhone e Android che mostrano le letture del tuo account LibreLinkUp. Su iPhone ci sono anche per la schermata di blocco.", link: "widgets" },
        { q: "Posso tenere LibreLinkUp e Dulce insieme?", a: "Sì. Entrambe usano lo stesso account LibreLinkUp, e Dulce non cambia nulla sul sensore né nell'app Libre. Se ti avvisano tutte e due per la stessa cosa, regola gli avvisi in una delle due, ma tieni attivi gli allarmi del sensore." },
      ],
    },
  },
  {
    id: "sugarmate-alternative",
    category: "guide",
    author: "giorgi",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    slug: {
      es: "alternativa-sugarmate",
      en: "sugarmate-alternative",
      de: "sugarmate-alternative",
      fr: "alternative-sugarmate",
      it: "alternativa-sugarmate",
    },
    title: {
      es: "Alternativa a Sugarmate para Libre, Dexcom y Android",
      en: "Sugarmate alternative for Libre, Dexcom and Android",
      de: "Sugarmate-Alternative für Libre, Dexcom und Android",
      fr: "Alternative à Sugarmate pour Libre, Dexcom et Android",
      it: "Alternativa a Sugarmate per Libre, Dexcom e Android",
    },
    description: {
      es: "Sugarmate no incluye el FreeStyle Libre entre sus fuentes. Comparada con Dulce: sensores, Android, llamadas, Apple Watch y a cuántas personas puedes seguir.",
      en: "Sugarmate doesn't list FreeStyle Libre as a source. See how it compares with Dulce on sensors, Android, phone calls, Apple Watch and following several people.",
      de: "Sugarmate führt FreeStyle Libre nicht als Quelle. Der ehrliche Vergleich mit Dulce: Sensoren, Android, Anrufe, Apple Watch und wie vielen du folgen kannst.",
      fr: "Sugarmate ne cite pas le FreeStyle Libre parmi ses sources. Comparée à Dulce : capteurs, Android, appels, Apple Watch et nombre de personnes à suivre.",
      it: "Sugarmate non indica il FreeStyle Libre tra le sue fonti. A confronto con Dulce: sensori, Android, telefonate, Apple Watch e quante persone puoi seguire.",
    },
    summary: {
      es: "Si llevas un FreeStyle Libre, Dulce es una alternativa a Sugarmate que lo lee a través de LibreLinkUp, porque Sugarmate solo indica Dexcom, Tandem Source y Nightscout como fuentes. Con un Dexcom te sirven las dos. Sugarmate es mejor si quieres una llamada ante una bajada de noche o seguir hasta a 20 personas, y Dulce si quieres el número en la pantalla de bloqueo y una app propia en el reloj.",
      en: "If you wear a FreeStyle Libre, Dulce is a Sugarmate alternative that reads it through LibreLinkUp, because Sugarmate lists only Dexcom, Tandem Source and Nightscout as sources. With a Dexcom, both apps work. Sugarmate is better for a phone call on a night-time low or for following up to 20 people, and Dulce for the number on your Lock Screen and its own watch app.",
      de: "Trägst du einen FreeStyle Libre, ist Dulce eine Alternative zu Sugarmate, die ihn über LibreLinkUp liest, denn Sugarmate nennt als Quellen nur Dexcom, Tandem Source und Nightscout. Mit einem Dexcom funktionieren beide Apps. Sugarmate passt besser, wenn du bei einem nächtlichen Tief angerufen werden oder bis zu 20 Personen folgen willst, Dulce für den Wert auf dem Sperrbildschirm und eine eigene App auf der Uhr.",
      fr: "Si tu portes un FreeStyle Libre, Dulce est une alternative à Sugarmate qui le lit via LibreLinkUp, car Sugarmate ne cite que Dexcom, Tandem Source et Nightscout comme sources. Avec un Dexcom, les deux apps fonctionnent. Sugarmate convient mieux pour un appel en cas d'hypo la nuit ou pour suivre jusqu'à 20 personnes, et Dulce pour la glycémie sur l'écran verrouillé et une vraie app de montre.",
      it: "Se porti un FreeStyle Libre, Dulce è un'alternativa a Sugarmate che lo legge tramite LibreLinkUp, perché Sugarmate indica come fonti solo Dexcom, Tandem Source e Nightscout. Con un Dexcom vanno bene entrambe. Sugarmate è meglio per una telefonata in caso di ipo notturna o per seguire fino a 20 persone, Dulce per il valore sulla schermata di blocco e un'app propria sull'orologio.",
    },
    keywords: {
      es: ["alternativa a sugarmate", "sugarmate libre", "sugarmate android", "apps como sugarmate", "sugarmate español"],
      en: ["sugarmate alternative", "apps like sugarmate", "sugarmate for libre", "sugarmate android", "can you follow more than one person on sugarmate"],
      de: ["sugarmate alternative", "sugarmate libre", "sugarmate android", "apps wie sugarmate", "sugarmate mehrere personen"],
      fr: ["alternative à sugarmate", "sugarmate libre", "sugarmate android", "apps comme sugarmate", "sugarmate plusieurs personnes"],
      it: ["alternativa a sugarmate", "sugarmate libre", "sugarmate android", "app come sugarmate", "sugarmate più persone"],
    },
    image: "/guides/covers/sugarmate-alternative.webp",
    imageAlt: {
      es: "La glucosa en la pantalla de bloqueo, los widgets y el Apple Watch con Dulce",
      en: "Glucose on the Lock Screen, widgets and Apple Watch with Dulce",
      de: "Glukosewerte auf Sperrbildschirm, Widgets und Apple Watch mit Dulce",
      fr: "La glycémie sur l'écran verrouillé, les widgets et l'Apple Watch avec Dulce",
      it: "La glicemia sulla schermata di blocco, nei widget e su Apple Watch con Dulce",
    },
    related: ["dexcom-follow-alternative", "glucose-apps-compared", "follow-several-people", "alerts"],
    faq: {
      es: [
        { q: "¿Sugarmate funciona con FreeStyle Libre 3?", a: "No directamente. A diciembre de 2026, Sugarmate indica como fuentes Dexcom G6, G7 y ONE+, Tandem Source y Nightscout. Dulce lee el Libre 2, 2 Plus, 3 y 3 Plus con una cuenta de LibreLinkUp." },
        { q: "¿Se puede seguir a más de una persona en Sugarmate?", a: "Sí. Un seguidor puede ver hasta a 20 personas en Sugarmate y cambia de una a otra en el menú. En Dulce se puede seguir hasta a tres personas desde un iPhone, en beta, todas en una misma pantalla.", link: "follow-several-people" },
        { q: "¿Sugarmate está en Android?", a: "Sí. Sugarmate está en Google Play y necesita Android 12 o posterior. Dulce también está en Google Play, para Android 9 o posterior, con widgets y app para Wear OS.", link: "android-glucose-widget" },
        { q: "¿Dulce me llama por teléfono si tengo una bajada, como Sugarmate?", a: "No. Dulce envía notificaciones, y en el iPhone la alerta de bajada grave puede sonar en silencio si permites las alertas críticas. Si quieres una llamada, Sugarmate la ofrece en los países que indica, como función experimental. Mantén siempre las alarmas de tu sensor.", link: "alerts" },
        { q: "¿Puedo usar Sugarmate y Dulce a la vez?", a: "Sí. Con un Dexcom las dos pueden leer la misma cuenta y no cambian nada en el sensor. Dulce no importa lo que hayas anotado en Sugarmate.", link: "dexcom" },
      ],
      en: [
        { q: "Does Sugarmate work with FreeStyle Libre 3?", a: "Not directly. As of December 2026, Sugarmate lists Dexcom G6, G7 and ONE+, Tandem Source and Nightscout as its sources. Dulce reads the Libre 2, 2 Plus, 3 and 3 Plus with a LibreLinkUp account." },
        { q: "Can you follow more than one person on Sugarmate?", a: "Yes. A follower can view up to 20 people on Sugarmate and switches between them in the menu. In Dulce you can follow up to three people from one iPhone, in beta, all on one screen.", link: "follow-several-people" },
        { q: "Is Sugarmate available on Android?", a: "Yes. Sugarmate is on Google Play and needs Android 12 or later. Dulce is on Google Play too, for Android 9 or later, with widgets and a Wear OS app.", link: "android-glucose-widget" },
        { q: "Does Dulce call my phone for a low, like Sugarmate?", a: "No. Dulce sends notifications, and on iPhone the severe low alert can ring on silent if you allow critical alerts. If you want a phone call, Sugarmate offers one in the countries it lists, as an experimental feature. Always keep your sensor's own alarms on.", link: "alerts" },
        { q: "Can I use Sugarmate and Dulce at the same time?", a: "Yes. With a Dexcom, both can read the same account and neither changes anything on the sensor. Dulce doesn't import what you logged in Sugarmate.", link: "dexcom" },
      ],
      de: [
        { q: "Funktioniert Sugarmate mit FreeStyle Libre 3?", a: "Nicht direkt. Stand Dezember 2026 nennt Sugarmate als Quellen Dexcom G6, G7 und ONE+, Tandem Source und Nightscout. Dulce liest Libre 2, 2 Plus, 3 und 3 Plus mit einem LibreLinkUp-Konto." },
        { q: "Kann man in Sugarmate mehr als einer Person folgen?", a: "Ja. Als Follower siehst du in Sugarmate bis zu 20 Personen und wechselst im Menü zwischen ihnen. In Dulce folgst du mit einem iPhone bis zu drei Personen, als Beta, alle auf einem Bildschirm.", link: "follow-several-people" },
        { q: "Gibt es Sugarmate für Android?", a: "Ja. Sugarmate gibt es bei Google Play ab Android 12. Dulce gibt es dort auch, ab Android 9, mit Widgets und einer App für Wear OS.", link: "android-glucose-widget" },
        { q: "Ruft Dulce mich bei einem Tief an wie Sugarmate?", a: "Nein. Dulce schickt Mitteilungen, und auf dem iPhone kann der Alarm bei schwerer Unterzuckerung auch stumm klingeln, wenn du kritische Hinweise erlaubst. Einen Anruf bietet Sugarmate in den genannten Ländern als experimentelle Funktion. Lass die Alarme deines Sensors immer eingeschaltet.", link: "alerts" },
        { q: "Kann ich Sugarmate und Dulce gleichzeitig nutzen?", a: "Ja. Mit einem Dexcom können beide dasselbe Konto lesen, und am Sensor ändert sich nichts. Deine Einträge aus Sugarmate importiert Dulce nicht.", link: "dexcom" },
      ],
      fr: [
        { q: "Sugarmate fonctionne-t-elle avec FreeStyle Libre 3 ?", a: "Pas directement. En décembre 2026, Sugarmate cite comme sources Dexcom G6, G7 et ONE+, Tandem Source et Nightscout. Dulce lit les Libre 2, 2 Plus, 3 et 3 Plus avec un compte LibreLinkUp." },
        { q: "Peut-on suivre plus d'une personne sur Sugarmate ?", a: "Oui. Un abonné peut voir jusqu'à 20 personnes sur Sugarmate et passe de l'une à l'autre dans le menu. Dans Dulce, tu peux suivre jusqu'à trois personnes depuis un iPhone, en bêta, toutes sur un seul écran.", link: "follow-several-people" },
        { q: "Sugarmate est-elle disponible sur Android ?", a: "Oui. Sugarmate est sur Google Play et demande Android 12 ou plus récent. Dulce y est aussi, à partir d'Android 9, avec des widgets et une app Wear OS.", link: "android-glucose-widget" },
        { q: "Dulce m'appelle-t-elle en cas d'hypo, comme Sugarmate ?", a: "Non. Dulce envoie des notifications, et sur iPhone l'alerte d'hypo sévère peut sonner en silencieux si tu autorises les alertes critiques. Pour un appel, Sugarmate le propose dans les pays indiqués, comme fonction expérimentale. Garde toujours les alarmes de ton capteur.", link: "alerts" },
        { q: "Puis-je utiliser Sugarmate et Dulce en même temps ?", a: "Oui. Avec un Dexcom, les deux peuvent lire le même compte et rien ne change sur le capteur. Dulce n'importe pas ce que tu as noté dans Sugarmate.", link: "dexcom" },
      ],
      it: [
        { q: "Sugarmate funziona con FreeStyle Libre 3?", a: "Non direttamente. A dicembre 2026 Sugarmate indica come fonti Dexcom G6, G7 e ONE+, Tandem Source e Nightscout. Dulce legge Libre 2, 2 Plus, 3 e 3 Plus con un account LibreLinkUp." },
        { q: "Si può seguire più di una persona su Sugarmate?", a: "Sì. Un follower può vedere fino a 20 persone su Sugarmate e passa dall'una all'altra nel menu. In Dulce puoi seguire fino a tre persone da un iPhone, in beta, tutte su una sola schermata.", link: "follow-several-people" },
        { q: "Sugarmate è disponibile su Android?", a: "Sì. Sugarmate è su Google Play e richiede Android 12 o successivo. Anche Dulce è su Google Play, da Android 9 in poi, con widget e un'app per Wear OS.", link: "android-glucose-widget" },
        { q: "Dulce mi telefona in caso di ipo, come Sugarmate?", a: "No. Dulce invia notifiche, e su iPhone l'avviso di ipo grave può suonare in silenzioso se consenti gli avvisi critici. Se vuoi una telefonata, Sugarmate la offre nei Paesi indicati, come funzione sperimentale. Tieni sempre attivi gli allarmi del sensore.", link: "alerts" },
        { q: "Posso usare Sugarmate e Dulce insieme?", a: "Sì. Con un Dexcom entrambe possono leggere lo stesso account e sul sensore non cambia nulla. Dulce non importa quello che hai annotato in Sugarmate.", link: "dexcom" },
      ],
    },
  },
];

/** The value for a locale; fi/nl fall back to English (callers only show articles translated into it). */
export function pick<T>(map: Localized<T>, locale: AppLocale): T {
  return (map as Partial<Record<AppLocale, T>>)[locale] ?? map.en;
}

/** Whether the article is written in that language (always true for the core languages). */
export function isTranslated(article: Article, locale: AppLocale): boolean {
  return Boolean((article.slug as Partial<Record<AppLocale, string>>)[locale]);
}

/** The languages an article is written in. */
export function articleLocales(article: Article): AppLocale[] {
  return (Object.keys(article.slug) as AppLocale[]).filter((l) => isTranslated(article, l));
}

export function getArticle(id: string): Article | undefined {
  return ARTICLES.find((a) => a.id === id);
}

export function articleBySlug(locale: AppLocale, slug: string): Article | undefined {
  return ARTICLES.find((a) => isTranslated(a, locale) && pick(a.slug, locale) === slug);
}

/** Newest first, by publish date then registry order. */
export function articlesNewestFirst(): Article[] {
  return [...ARTICLES]
    .map((a, i) => ({ a, i }))
    .sort((x, y) => y.a.datePublished.localeCompare(x.a.datePublished) || y.i - x.i)
    .map(({ a }) => a);
}
