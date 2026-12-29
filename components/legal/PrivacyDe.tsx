import { Link } from "@/i18n/navigation";

{/* Übersetzung des spanischen Textes, der Vorrang hat. Entscheidungen zur Formulierung und offene Punkte: DULCE/plans/legal-answers-2026-11-16.md (auf Englisch). */}
export function PrivacyDe() {
  return (
    <>
      <p>
        Diese Datenschutzerklärung erklärt, welche personenbezogenen Daten Dulce erhebt, wie wir
        sie verwenden und welche Rechte du daran hast. Sie gilt für diese Website (
        <strong>dulceglucosa.com</strong>) und für die mobile App Dulce.
      </p>

      <h2 id="controller">1. Verantwortlicher</h2>
      <p>
        Verantwortlicher ist <strong>Giorgi Khimshiashvili</strong>, tätig als
        Einzelunternehmer. Bei allen Fragen zu deinen Daten erreichst du uns unter{" "}
        <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>.
      </p>

      <h2 id="data">2. Welche Daten wir erheben</h2>
      <h3>2.1 Website</h3>
      <ul>
        <li>
          <strong>Android-Warteliste:</strong> deine E-Mail-Adresse, die ausgewählte Sprache und
          die Seite oder Platzierung deiner Anmeldung. Resend stellt deine Anmeldung per E-Mail
          an unser Support-Postfach zu und sendet dir eine Bestätigung.
        </li>
        <li>
          <strong>Beta-Interessenformular, falls du eines gesendet hast:</strong> Name, E-Mail,
          CGM-Gerät, Region und optionale Angaben, die du teilen wolltest.
        </li>
        <li>
          <strong>Kontaktformular:</strong> dein Name, deine E-Mail-Adresse, Betreff und Nachricht.
          Resend leitet die Nachricht an unser Support-Postfach weiter und sendet dir eine Bestätigung.
        </li>
        <li>
          <strong>Minimale technische Daten:</strong> ein pseudonymer Hash (SHA-256) deiner
          IP-Adresse, kombiniert mit einem täglich wechselnden Salt, um Missbrauch der Formulare
          zu begrenzen. Beta-Datensätze enthalten diesen Hash, bis der jeweilige
          Datensatz gelöscht wird. Rate-Limit-Zähler sind temporär. Die rohe IP-Adresse speichern
          wir nicht direkt.
        </li>
        <li>
          <strong>Website-Analysen:</strong> Vercel Analytics misst Seitenaufrufe und Leistung
          ohne Cookies. Laut Vercel verwendet die Besucherstatistik einen aus der Anfrage
          abgeleiteten Hash, der nach 24 Stunden abläuft; Berichte können URL, Verweis,
          ungefähren Standort, Browser und Betriebssystem enthalten, die wir zusammengefasst
          auswerten. Google Analytics 4 misst Besuche, Seitenpfad und Sprache, Klicks auf
          App-Store-Links mit Kampagnenzuordnung sowie erfolgreiche Wartelisten-Anmeldungen.
          Im EWR, im Vereinigten Königreich und in der Schweiz sowie bei unbekanntem Standort
          wird es erst nach deiner Zustimmung zu Analyse-Cookies geladen; anderswo gilt die
          regionale Einstellung aus unserer Cookie-Richtlinie. Wir senden keine Glukosewerte,
          anderen Gesundheitsdaten
          oder deine E-Mail-Adresse an diese Analysedienste.
        </li>
      </ul>

      <h3>2.2 In der App, auf deinem Gerät</h3>
      <ul>
        <li>
          <strong>Deine CGM-Anmeldedaten.</strong> Du meldest dich mit deinem LibreLinkUp-
          (Abbott) oder Dexcom-Share-Konto an. Dein Passwort wird im sicheren Schlüsselbund
          deines Geräts gespeichert und nicht an Dulce gesendet. Die App nutzt es, um den
          Anbieter aufzurufen. Wenn dein CGM verbunden ist, wird wie unten beschrieben
          ein Sitzungstoken des Anbieters (nicht dein Passwort) an das Relay gesendet. Bei Medtronic CareLink gibst du dein Passwort auf der Seite von Medtronic ein, Dulce sieht es also nie, und Dulce erhält Anmelde-Tokens von Medtronic. Bei Nightscout gibst du deine Website-Adresse und ein Zugriffstoken oder API-Secret ein (Dulce speichert nur den SHA-1-Fingerabdruck des Secrets). Ausnahme bei Dexcom: Solange „Angemeldet bleiben“ an ist (Einstellungen › Sensor, standardmäßig an), sendet die App dein Dexcom-Passwort zusätzlich einmal an das Relay, weil Dexcom Sitzungen alle 24 Stunden beendet; siehe unten. Wenn du den gespeicherten Kurvenverlauf nutzt und das Sammeln während deiner Abwesenheit akzeptiert hast, erlaubt es dem Relay außerdem, deinen Verlauf auch nach dem Abmelden weiter zu sammeln (siehe 2.6).
        </li>
        <li>
          <strong>Glukosewerte</strong> aus LibreLinkUp, Dexcom Share, Medtronic CareLink oder Nightscout, gespeichert in einer
          lokalen Datenbank auf deinem Gerät (und, bei Abonnenten von Dulce Pro, die den
          gespeicherten Kurvenverlauf akzeptieren, auch auf dem Relay; siehe 2.6).
        </li>
        <li>
          <strong>Dein Logbuch</strong>: Kohlenhydrate, Insulin (auch von einem smarten
          Insulinpen ausgelesene oder von einer Pumpe gemeldete Dosen), Bewegung, manuelle
          Glukoseeinträge, Gewicht, Medikamente, Eiweiß, Fett und Kalorien (auch Werte aus einem
          Mahlzeitenfoto-Scan), Labels und Notizen. Auf deinem Gerät gespeichert. Wenn du den
          gespeicherten Kurvenverlauf nutzt (Dulce Pro), ist dein Logbuch ein Teil davon und wird
          ebenfalls vollständig auf dem Relay gespeichert, einschließlich Freitext-Notizen, es sei
          denn, du schaltest „Mein Logbuch speichern“ aus. Ob deine Follower es sehen können,
          entscheidet separat „Mein Logbuch mit der Familie teilen“ (standardmäßig an, du kannst es
          ausschalten); siehe 2.6.
        </li>
        <li>
          <strong>Daten aus Apple Health</strong> (iPhone) oder <strong>Health Connect</strong> (Android), wenn du die Berechtigung erteilst. Auf Android liest Dulce nur. Auf dem iPhone kann Dulce ab Version 1.0.7 außerdem deine Sensorwerte in Apple Health speichern, höchstens einen alle 5 Minuten, wenn du Glukose in Dulce aktivierst und es erlaubst. Du kannst das in den Einstellungen von Dulce oder in der Health-App beenden. Dort gespeicherte Werte bleiben in Apple Health, und andere Apps, denen du es erlaubst, können sie lesen.
        </li>
        <li>
          <strong>Einstellungen</strong>: Einheiten, Zielbereich, Sprache, Design,
          Warnungseinstellungen.
        </li>
      </ul>

      <p>
        Dulce kann auch deine Workouts lesen (Art, Start- und Endzeit): auf dem iPhone, wenn du in den Apple-Health-Einstellungen von Dulce Workouts einschaltest, und auf Android, wenn du in Health Connect den Zugriff auf Training erlaubst. Dulce liest sie nur (es schreibt nie Workouts) und zeigt sie in deiner Kurve, in deinem Logbuch und in einem Hinweis, wenn ein Workout endet. Wie die übrigen Health-Daten bleiben sie auf deinem Telefon (die letzten 90 Tage) und werden weder an das Dulce-Relay noch an uns gesendet; die einzige Ausnahme sind die optionalen KI-Texte, deren Angaben die Art und Dauer eines Workouts enthalten können (Abschnitt 2.11).
      </p>
      <p>
        Auf dem iPhone liest Dulce, wenn du unter Einstellungen › Apple Health den Schalter Schlaf einschaltest (standardmäßig aus), deine Schlafzeiten aus Apple Health (Beginn, Ende und ob du geschlafen hast oder im Bett warst), um sie in deiner Glukosekurve und im Nachtrückblick zu zeigen. Dulce liest sie nur und schreibt nie Schlafdaten. Es hält sie nur im Arbeitsspeicher des Telefons, solange die App läuft, und speichert sie nicht. Sie bleiben auf deinem Telefon: Sie werden weder an unsere Server noch an den KI-Anbieter noch an Analysedienste gesendet.
      </p>

      <h3>2.2.2 Werbemessung</h3>
      <p>
        Um zu messen, ob Dulces eigene Anzeigen zu Installationen und Abonnements führen, nutzt
        die iOS-App Apples SKAdNetwork, Apples datenschutzfreundliche Werbezuordnung. Die App
        aktualisiert auf deinem Gerät nur einen groben Conversion-Wert (installiert, Testphase
        gestartet, Monats-, Jahres- oder Lifetime-Abonnement). Apple sendet dem Werbenetzwerk
        aggregierte, verzögerte Berichte, die dich nicht identifizieren. Dabei werden weder eine
        Werbe-ID noch eine Tracking-Abfrage verwendet, und sie enthalten keine Glukose- oder
        Gesundheitsdaten. SKAdNetwork wird nur auf dem iPhone verwendet.
      </p>
      <p>
        Davon getrennt kann Dulce auf dem iPhone und auf Android Installations- und Kaufereignisse mit Meta teilen (Meta
        Platforms Ireland Ltd. für Nutzer in Europa). Das ist standardmäßig <strong>aus</strong>:
        Es beginnt nur, wenn du in den Einstellungen „Installations- und Kaufereignisse mit Meta
        teilen“ einschaltest, und du kannst es dort jederzeit wieder ausschalten. Solange du es
        nicht einschaltest, wird das Meta-SDK nicht gestartet und nichts an Meta gesendet. Wenn du
        es einschaltest, teilen wir mit, dass die App installiert oder geöffnet wurde und dass
        ein Abonnement oder eine Testphase gestartet wurde (Kaufereignisse sendet unser
        Zahlungsdienstleister RevenueCat), zusammen mit einer anonymen Kennung, die das Meta-SDK
        für diese App erzeugt, und den technischen Daten, die mit jeder Anfrage gesendet werden
        (IP-Adresse, Gerätemodell, Betriebssystemversion). Wir teilen nie Glukosewerte,
        Gesundheitsdaten oder Gesundheitsereignisse, Zugangsdaten deines Sensorkontos, deinen
        Namen oder deine E-Mail-Adresse.
      </p>
      <p>
        Dulce zeigt Apples Tracking-Abfrage nicht an und erhebt keine Werbe-ID (weder die IDFA auf dem iPhone noch die Werbe-ID auf Android). Du
        wirst nicht über Apps und Websites anderer Unternehmen hinweg verfolgt. Rechtsgrundlage
        für die Weitergabe an Meta ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du
        jederzeit widerrufen kannst, indem du den Schalter ausschaltest.
      </p>
      <h3>2.3 Das Dulce-Relay (Echtzeitfunktionen)</h3>
      <p>
        Wenn dein CGM verbunden ist, registriert die App diese Installation bei unserem Relay,
        damit es Hintergrund-Updates, Warnungen, Apple-Watch-Funktionen und Familienfreigabe
        bereitstellen kann. Das Relay ist ein kleiner, von uns betriebener Server bei Cloudflare.
        Es ruft Werte bei LibreLinkUp, Dexcom Share, Medtronic CareLink oder Nightscout ab und sendet Updates an deine Geräte.
        Je nach genutzten Funktionen und Einstellungen verarbeitet das Relay:
      </p>
      <ul>
        <li>
          <strong>Ein Sitzungstoken des Anbieters</strong> (nicht dein Passwort): ein
          LibreLinkUp-Token oder eine Dexcom-Share-Sitzungs-ID, damit das Relay Werte in deinem
          Namen abrufen kann. Bei Medtronic CareLink speichert das Relay deine CareLink-Anmelde-Tokens. Bei Nightscout speichert es deine Website-Adresse und dein Zugriffstoken oder den SHA-1-Fingerabdruck deines API-Secrets. Bei Dexcom speichert das Relay, solange „Angemeldet bleiben“ an ist, außerdem dein Dexcom-Passwort verschlüsselt (AES-256-GCM, der Schlüssel liegt getrennt im Secret-Speicher von Cloudflare) und nutzt es nur, um dich bei Dexcom Share neu anzumelden, wenn deine Sitzung abläuft. Es wird nie protokolliert oder weitergegeben und gelöscht, wenn du die Option ausschaltest oder dein Konto löschst. Auch wenn du dich abmeldest, wird es gelöscht, es sei denn, Dulce sammelt deinen gespeicherten Kurvenverlauf während deiner Abwesenheit weiter (siehe 2.6): Dann bleibt es verschlüsselt gespeichert, nur so lange, wie das Sammeln andauert, und wird gelöscht, sobald dieses aus irgendeinem Grund endet. Wenn du beim Abmelden „Beenden und löschen“ wählst, wird es sofort gelöscht.
        </li>
        <li>
          <strong>Eine zufällige Installations-ID und eine CGM-Konto-Kennung</strong>, um
          Registrierung, Werte und Einstellungen dem richtigen Gerät und CGM-Konto zuzuordnen.
        </li>
        <li>
          <strong>Push-Tokens</strong> deiner Geräte, ausgestellt von Apple oder Google, um
          Mitteilungen und Live-Aktivitäts-Updates zuzustellen.
        </li>
        <li>
          <strong>Deine neuesten Glukosewerte</strong>, einschließlich Wert und Zeitpunkt, als
          kurzes, laufend überschriebenes Zeitfenster für Live-Aktivität, Uhr und
          Follower-Ansicht. Wenn du Dulce Pro hast und in der App den gespeicherten
          Kurvenverlauf akzeptierst, bewahrt das Relay außerdem deinen Kurvenverlauf bis zu
          1 Jahr auf (siehe 2.6). Ohne ihn bleibt dein langfristiger Verlauf nur auf deinem Gerät.
        </li>
        <li>
          <strong>Einstellungen und technische Geräte-/App-Daten</strong>, die für den Dienst
          nötig sind (Einheiten, Zielbereich, Warngrenzen, Sprache, Zeitzone, Plattform und
          App-Version).
        </li>
        <li>
          <strong>Fotos von Mahlzeiten</strong>, nur wenn du „Kohlenhydrate per Foto schätzen“
          nutzt: Das Relay leitet sie zur Schätzung der Kohlenhydrate und der Nährwerte an Anthropic weiter, ohne sie
          zu speichern, und zählt die pro Tag genutzten Fotos (siehe 2.8).
        </li>
        <li>
          <strong>Nutzungsereignisse:</strong> Ereignisse zu Einrichtung, Verbindung, Abonnement, Bezahlseite und Funktionsnutzung sowie jede Feedback-Option, die du antippst. Sie sind mit der zufälligen Installations-ID verknüpft und dienen dazu, den Dienst zu messen und zu verbessern. Sie enthalten keine Glukosewerte und keinen Nachrichtentext.
        </li>
        <li>
          <strong>Betriebsprotokolle:</strong> Diagnoseprotokolle in Cloudflare Workers Logs
          enthalten einen pseudonymen Gerätecode (einen nicht umkehrbaren Hash deiner
          Installations-ID, nicht die ID selbst), deinen CGM-Anbieter, ob jedes Update und jeder
          Alarm zugestellt wurde, die Alarmart, wenn ein Alarm gesendet wird, von der App
          gemeldete Statusereignisse der Live-Aktivität sowie Fehlerdetails. Sie enthalten keine
          Glukosewerte. Cloudflare löscht diese Protokolle nach 7 Tagen.
        </li>
      </ul>
      <p>
        <strong>US-Dienst von Dexcom.</strong> Seit dem 24. Dezember 2026 laufen, wenn dein Dexcom-Konto beim US-Dienst von Dexcom liegt, die Anfragen unseres Relays an Dexcom über einen von uns betriebenen Weiterleitungsserver, der bei DigitalOcean, LLC in New York (USA) gehostet wird. Das sind die Anfragen nach deinen Glukosewerten, die deine Dexcom-Sitzungs-ID mitschicken und die Werte zurückbringen, und, solange „Angemeldet bleiben“ an ist, die erneute Anmeldung mit deiner Konto-ID und deinem Passwort. Der Server leitet Anfrage und Antwort nur weiter; er speichert und protokolliert sie nicht. Andere Sensoren und Dexcom-Konten außerhalb der USA sind nicht betroffen.
      </p>
      <p>
        Du kannst diese Verarbeitung beenden, indem du in den Einstellungen „Konto löschen“
        nutzt. Wenn du dich in Dulce von deinem Sensorkonto abmeldest, enden Live-Updates und
        Warnungen; wenn du den gespeicherten Kurvenverlauf nutzt, entscheidest du selbst, ob
        Dulce deinen Verlauf weiter sammelt, während du abgemeldet bist (siehe 2.6). „Konto
        löschen“ fordert das Relay auf, aktive Geräte-, Token-, Freigabe- und
        Verlaufsdaten zu löschen. Eine minimale Installations-ID und der Zeitpunkt
        der ersten Registrierung bleiben erhalten, damit eine wiederkehrende Installation in
        internen Verbindungsmetriken nicht als neu zählt. Dieser Marker läuft nicht automatisch
        ab. Schreib uns, wenn auch er gelöscht werden soll.
      </p>

      <h3>2.4 Folgen durch die Familie</h3>
      <p>
        Wenn du jemanden einlädst, dir zu folgen, liefert das Relay ab dem Moment der Annahme
        deine Werte und Warnungen an dessen Gerät. Ohne gespeicherten Kurvenverlauf werden
        frühere Verläufe nicht geteilt. Wenn du den gespeicherten Kurvenverlauf nutzt (Dulce Pro),
        können deine Follower auch deinen gespeicherten Kurvenverlauf sehen, einschließlich
        Werten aus der Zeit vor der Annahme, und, solange das Teilen des Logbuchs an ist, dein
        geteiltes Logbuch, einschließlich Freitext-Notizen (wenn du das Teilen einschaltest, sehen
        sie das gespeicherte Logbuch der letzten 90 Tage); sie sehen ihn nicht mehr, sobald du
        ihnen den Zugang entziehst oder das Teilen pausierst (siehe 2.6). Nachrichten zwischen dir und deinen Followern, auch selbst geschriebener Text, laufen über das Relay und den Push-Dienst von Apple oder Google, um ihre Geräte zu erreichen. Das Relay speichert weder den Nachrichtentext noch einen Nachrichtenverlauf. Du kannst einem Follower den Zugang jederzeit
        entziehen und Follower-Nachrichten ganz ausschalten.
      </p>

      <p>
        Du kannst für eine Person, die dir folgt, auch Freigabezeiten festlegen (Wochentage, ein Zeitfenster und auf Wunsch einen letzten Tag). Dieser Zeitplan wird mit der Verknüpfung dieser Person auf dem Relay gespeichert; außerhalb dieser Zeiten erhält sie keine Messwerte, keinen Verlauf und keine Alarme von dir. Du kannst ihn jederzeit ändern oder entfernen.
      </p>

      <p>
        Wenn du es für eine Person, die dir folgt, erlaubst (standardmäßig aus), kann sie dir eine kurze Notiz oder Kohlenhydrate hinzufügen. Eine solche Notiz bleibt nur auf dem Relay, bis dein Telefon sie abgeholt hat, und höchstens 7 Tage; sie enthält nie den Namen dieser Person. Die kleinen Freund-Figuren, die du für dich und für jeden Follower wählst, werden mit der Verknüpfung auf dem Relay gespeichert, und wenn du deine Tagesserie mit deinen Followern teilst, speichert das Relay ihre Länge; beides sehen deine Follower.
      </p>

      <h3>2.5 Käufe</h3>
      <p>
        Abonnements werden von <strong>Apple</strong> abgewickelt. Deinen Namen, deine Karte
        oder Rechnungsdaten sehen wir nie. Wir nutzen <strong>RevenueCat</strong>, um
        Abonnements mit einer zufälligen, von der App erzeugten Kennung zu prüfen, nicht mit
        deiner E-Mail oder Identität.
      </p>
      <p>
        Unser Server speichert diese RevenueCat-Kennung zusammen mit der Installationskennung,
        um Pro-Funktionen zu entfernen, sobald ein Kauf erstattet wird. Wenn du bei Apple oder
        Google eine Erstattung beantragst, können wir ihnen über RevenueCat mitteilen, ob der
        Kauf bereitgestellt wurde und welche Entscheidung wir bevorzugen. Glukose- oder
        Gesundheitsdaten geben wir nie weiter; die Entscheidung trifft immer Apple oder Google.
      </p>

      <p>
        <strong>Einladungscodes (iPhone-App).</strong> In Einstellungen › Freunde einladen kannst
        du einen persönlichen Einladungscode erstellen und teilen. Unser Server (das Relay)
        speichert den Code, die App-Installation, zu der er gehört (die zufällige
        Installationskennung, nie ein Name oder eine E-Mail), und Zähler: wie viele Personen den
        Code genutzt haben, wie viele ein Jahresabo gestartet haben und wie viele Gratismonate
        vergeben wurden. Du siehst nur diese Zähler, nie, wer deine Freunde sind. Wenn jemand
        einen Code nutzt, vermerkt das Relay, dass seine Installation ihn genutzt hat (ein Code
        pro Installation, wie bei Partnercodes), und der Code wird im Kaufdatensatz bei
        RevenueCat als Empfehler ergänzt, damit der Gratismonat vergeben und deine Belohnung
        gezählt werden kann. Dein Gratismonat wird als Pro-Zeit über RevenueCat vergeben oder,
        wenn du schon über den App Store zahlst, indem wir Apple bitten, dein nächstes
        Verlängerungsdatum nach hinten zu schieben (App Store Server API von Apple; wir senden
        Apple nur die Transaktionskennung des Abos und die Anzahl der Tage). Du bekommst
        möglicherweise eine Benachrichtigung, wenn ein Gratismonat eintrifft. „Konto löschen“ in
        der App schaltet deinen Code ab und entfernt die Verknüpfung zwischen Code und
        Installation. Um Gratismonate auf 12 pro Person in 365 Tagen zu begrenzen, auch mit
        einem neuen Code oder Telefon, speichert das Relay für jeden Gratismonat einen Eintrag:
        kurze Hashes (aus den Originalen berechnete Codes) deiner Installationskennung und deiner
        RevenueCat-IDs, zusammen mit dem Einladungscode und der Nummer, die der Store dem Abo
        deines Freundes gibt. Diese Einträge werden spätestens etwa 400 Tage nach dem Schreiben
        gelöscht; „Konto löschen“ löscht sie nicht früher. Damit sich niemand selbst einladen
        kann, vergleicht das Relay die RevenueCat-IDs der zahlenden Person mit deinen und
        speichert kurze Hashes der IDs der zahlenden Person beim Eintrag dieser Belohnung, der
        kein automatisches Löschdatum hat. Rechtsgrundlage: Erfüllung der von dir gewünschten Leistung (Vertrag).
      </p>

      <h3>2.6 Gespeicherter Kurvenverlauf (Dulce Pro)</h3>
      <p>
        <strong>Was das ist.</strong> Wenn du Dulce Pro hast und es in der App akzeptierst,
        speichert unser Relay deinen Glukoseverlauf, damit deine Kurve und die Kurve deiner
        Follower dieselbe ist und keine Lücken hat und damit dein Verlauf nach dem Abmelden, einer
        Neuinstallation von Dulce oder einem iPhone-Wechsel noch da ist. Wenn du Dulce Pro nicht
        hast oder es nicht akzeptierst, wird nichts gespeichert, und dein Verlauf bleibt nur auf
        deinem Gerät.
      </p>
      <p>
        <strong>Was gespeichert wird.</strong>
      </p>
      <ul>
        <li>
          Deine Glukosewerte, jeweils mit Zeitpunkt, Wert und Trendpfeil: den Verlauf, den der
          Dienst deines Sensors (LibreLinkUp, Dexcom Share, Medtronic CareLink oder Nightscout)
          liefert, die Werte, die das Relay abruft, und, einmalig bei deiner Zustimmung, den
          Verlauf, der bereits auf deinem Telefon ist (bis zu 90 Tage).
        </li>
        <li>
          Dein Logbuch, das Teil des gespeicherten Kurvenverlaufs ist. Jeder Logbucheintrag wird
          mit allen seinen Feldern gespeichert: Kohlenhydrate, Insulin (auch von einem smarten
          Insulinpen ausgelesene oder von einer Pumpe gemeldete Dosen und Vorab-Dosen zum
          Entlüften), Bewegung, manuelle Glukosemessungen, Gewicht, Medikamente, Eiweiß, Fett und
          Kalorien (auch Werte aus einem Mahlzeitenfoto-Scan), Labels und Freitext-Notizen,
          jeweils mit Zeitpunkt und Menge. Wenn du den gespeicherten Kurvenverlauf einschaltest,
          sagt dir die App, dass dein Logbuch ein Teil davon ist und ebenfalls gespeichert wird.
          Wenn du den gespeicherten Kurvenverlauf vor dieser Version akzeptiert hast, wird dein
          Logbuch erst gespeichert, wenn du in der App zustimmst (ein einmaliger Hinweis mit
          „Einschalten“ oder „Nicht jetzt“). Du kannst das jederzeit mit dem Schalter „Mein
          Logbuch speichern“ in den Einstellungen für den Kurvenverlauf ändern.
        </li>
        <li>
          Dein Logbuch für deine Familie: Der Schalter „Mein Logbuch mit der Familie teilen“
          (standardmäßig an, solange der gespeicherte Kurvenverlauf an ist) entscheidet nur, ob
          deine Follower dein Logbuch sehen können. Sie sehen die geteilten Einträge
          (Kohlenhydrate, Insulin, Bewegung, manuelle Glukosemessungen und Freitext-Notizen,
          jeweils mit Zeitpunkt und Menge), nie die vollständige Kopie, die nur du lesen kannst.
          Wenn du das Teilen einschaltest, sehen die Personen, die dir folgen, das gespeicherte
          Logbuch der letzten 90 Tage.
        </li>
        <li>
          Nicht mitgespeichert werden: die E-Mail-Adresse deines Sensorkontos, dein Name, der Text
          der Nachrichten zwischen dir und deinen Followern sowie Daten aus Apple Health oder
          Health Connect.
        </li>
      </ul>
      <p>
        <strong>Wozu.</strong> Nur um diese Funktion bereitzustellen: dieselbe, vollständige Kurve
        für dich und die Familienmitglieder, die du eingeladen hast, erhalten über Abmelden,
        Neuinstallation und ein neues Telefon hinweg, und dein Logbuch ist nach einer
        Neuinstallation oder auf einem neuen Telefon wieder da, wie deine Werte. Wir verwenden sie nicht für Werbung,
        Profiling oder Verkauf und geben sie weder an Meta noch an einen Analysedienst weiter.
      </p>
      <p>
        <strong>Rechtsgrundlage.</strong> Deine ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a
        DSGVO), weil Glukosedaten Gesundheitsdaten sind. Die App fragt, bevor das Speichern
        beginnt, getrennt für jedes Sensorkonto: Wenn du dich mit einem anderen Sensorkonto
        anmeldest, fragt sie erneut. Vor deiner Antwort wird nichts gespeichert, und App-Versionen,
        die nicht fragen, speichern nichts. Du kannst deine Einwilligung jederzeit in den
        Einstellungen widerrufen: Das Speichern endet, und die gespeicherte Kopie auf dem Relay
        (Werte und Logbuch) wird sofort gelöscht. Der Widerruf berührt nicht die Rechtmäßigkeit des bis dahin
        erfolgten Speicherns. Dulce Pro hängt nicht von dieser Einwilligung ab: Ohne sie
        funktioniert Dulce Pro ohne gespeicherten Verlauf. Die Einwilligung in den gespeicherten
        Kurvenverlauf umfasst auch dein Logbuch: Die App sagt es dir, wenn du ihn einschaltest,
        und wenn du vor dieser Version akzeptiert hast, wird dein Logbuch erst gespeichert, wenn
        du in der App zustimmst.
      </p>
      <p>
        <strong>Wo.</strong> Auf dem Dulce-Relay, in einer Datenbank unseres Hosting-Anbieters
        Cloudflare, der sie für uns verarbeitet und Daten in der EU und in anderen Ländern unter
        seinen Standardgarantien verarbeiten kann (siehe Abschnitt 8). Derselbe Verlauf und dein Logbuch bleiben
        außerdem in der lokalen Datenbank der App auf deinem Telefon.
      </p>
      <p>
        <strong>Wie lange.</strong> Solange dein Dulce-Pro-Abonnement (einschließlich eines
        Gratis-Tests) aktiv ist, bewahren wir höchstens etwa 1 Jahr Verlauf und Logbuch auf; ältere Tage
        werden automatisch entfernt. Wenn dein Abonnement endet oder erstattet wird, endet das
        Speichern, und der gespeicherte Verlauf (Werte und Logbuch) wird 90 Tage später
        gelöscht; wenn du innerhalb dieser 90 Tage erneut abonnierst, ist er noch da.
      </p>
      <p>
        <strong>Sammeln, während du abgemeldet bist oder die App entfernt ist.</strong> Wenn du es
        akzeptiert hast (die App sagt es dir auf dem Zustimmungsbildschirm, in einem einmaligen
        Hinweis oder beim Abmelden), sammelt das Relay deinen Sensorverlauf weiter, nachdem du
        dich in Dulce von deinem Sensorkonto abgemeldet oder die App entfernt hast, einige Male am
        Tag statt jede Minute, mit der Sensor-Zugangskennung, die es bereits besitzt:
      </p>
      <ul>
        <li>
          LibreLinkUp: das Sitzungstoken. Nightscout: deine Website-Adresse und dein Zugriffstoken
          oder der Fingerabdruck deines API-Secrets.
        </li>
        <li>
          Medtronic CareLink: die Anmelde-Tokens, die Medtronic für Dulce ausgestellt hat (nie dein
          Passwort), die das Relay so erneuert, wie Medtronic es verlangt.
        </li>
        <li>
          Dexcom Share: wenn „Angemeldet bleiben“ an ist, dein Dexcom-Passwort, verschlüsselt wie in
          2.3 beschrieben. Wenn es aus ist, endet das Sammeln etwa einen Tag nach deiner letzten
          Anmeldung, weil Dexcom die Sitzung beendet.
        </li>
      </ul>
      <p>
        Das Sammeln während deiner Abwesenheit endet mit dem ersten dieser Ereignisse: Du meldest
        dich mit demselben Sensorkonto wieder in Dulce an; du schaltest es in den Einstellungen aus
        oder wählst beim Abmelden „Beenden und löschen“; du schaltest den gespeicherten
        Kurvenverlauf aus oder nutzt „Konto löschen“; dein Dulce-Pro-Abonnement endet; der Dienst
        deines Sensors verweigert die Anmeldung oder schlägt etwa eine Woche lang immer wieder
        fehl; oder 1 Jahr ist vergangen. Wenn es endet, wird die dafür aufbewahrte Zugangskennung
        gelöscht. Der bereits gespeicherte Verlauf bleibt, bis du ihn löschst oder der oben
        genannte Zeitraum abläuft, es sei denn, du hast dich für das Löschen entschieden. Wenn du
        die App entfernst, ohne dich abzumelden, kann die App dich in diesem Moment nicht fragen:
        Das Sammeln läuft nur weiter, wenn du es bereits akzeptiert hattest; um es zu beenden,
        schreib uns (siehe „So schaltest du es aus und löschst es“ unten). Solange du abgemeldet
        oder weg bist, erhalten deine Follower keine Live-Werte, keine Warnungen und keinen neuen
        Verlauf.
      </p>
      <p>
        <strong>Er kann Lücken haben oder verloren gehen.</strong> Der gespeicherte Verlauf ist
        eine Komfortfunktion: Er ist keine Krankenakte und kein Backup. Er kann Lücken haben oder
        verloren gehen, zum Beispiel wenn deine Sensorsitzung abläuft oder du dein Sensor-Passwort
        änderst, wenn Dexcom die Sitzung beendet und „Angemeldet bleiben“ aus ist, wenn der Dienst
        deines Sensors gestört ist oder noch keine Daten von deinem Telefon erhalten hat, wenn
        dein Abonnement endet, wenn du Dulce unter Android neu installierst oder ohne deinen iCloud-Schlüsselbund auf ein
        iPhone wechselst, wenn du „Konto löschen“ nutzt, wenn ein Sensorhersteller seinen Dienst
        ändert oder einstellt, oder wegen eines Fehlers auf unserer Seite. Bewahre die
        Aufzeichnungen, die deine Ärztin oder dein Arzt braucht, in der offiziellen App deines
        Sensorherstellers auf.
      </p>
      <p>
        <strong>Wer ihn sehen kann.</strong> Du und die Follower, die du eingeladen hast, solange
        du mit ihnen teilst: Sie sehen deinen gespeicherten Kurvenverlauf (auch Werte aus der Zeit
        vor der Annahme) und, solange das Teilen des Logbuchs an ist, dein geteiltes Logbuch
        einschließlich Freitext-Notizen. Sie sehen ihn nicht mehr, wenn du ihnen den Zugang
        entziehst, das Teilen pausiert wird oder du deinen Verlauf löschst. Die vollständige
        Kopie des Logbuchs, die nur du lesen kannst, sehen sie nie. Wenn du das Teilen
        einschaltest, sehen sie das gespeicherte Logbuch der letzten 90 Tage. Dein Logbuch auf
        deinem Telefon bleibt, wenn du das Teilen ausschaltest. Notizen, die du teilst, können deine Follower lesen; schreib
        deshalb keine Angaben über andere Personen in Notizen, die du teilst. Wer auf dem eigenen
        Telefon mit demselben Sensorkonto angemeldet ist, erhält deinen gespeicherten Verlauf nicht
        über Dulce. Das Relay verarbeitet diese Daten automatisch, um sie zuzustellen; wir sehen
        uns den Verlauf oder die Notizen einzelner Nutzer nicht an, außer wenn es nötig ist, um
        ein von dir gemeldetes Problem zu beheben, den Dienst sicher zu halten oder wenn das
        Gesetz es verlangt.
      </p>
      <p>
        <strong>Wie wir deinen Verlauf ohne Konto erkennen.</strong> Dulce hat kein Nutzerkonto.
        Dein Verlauf ist mit einem zufälligen geheimen „Verlaufsschlüssel“ verknüpft, der auf
        deinem Telefon erzeugt wird, kombiniert mit einer Kennung des Patienten deines
        Sensorkontos (eine Nummer oder ein Benutzername, die der Dienst deines Sensors vergibt,
        oder ein Fingerabdruck deiner Nightscout-Adresse), nie mit der E-Mail-Adresse deines
        Sensors. Auf dem iPhone wird der Verlaufsschlüssel, wenn du den iCloud-Schlüsselbund
        nutzt, über deinen eigenen iCloud-Schlüsselbund synchronisiert, sodass deine anderen
        iPhones mit demselben Apple-Account denselben Verlauf teilen; aus demselben Grund schaltet
        das Ausschalten des Speicherns auf einem davon es auf den anderen ebenfalls aus. „Konto
        löschen“ entfernt den Schlüssel aus deinem iCloud-Schlüsselbund, sodass Dulce auf deinen
        anderen iPhones einen neuen Verlauf beginnt. Wenn du dich auf demselben Telefon mit einem
        anderen Sensorkonto anmeldest, werden die Verläufe nicht vermischt.
      </p>
      <p>
        <strong>So schaltest du es aus und löschst es.</strong>
      </p>
      <ul>
        <li>
          Schalte in der App in den Einstellungen „Kurvenverlauf speichern“ aus und bestätige
          „Beenden und löschen“: Die gespeicherte Kopie auf dem Relay (Werte und Logbuch) wird sofort
          gelöscht.
        </li>
        <li>
          Schalte in der App in den Einstellungen für den Kurvenverlauf „Mein Logbuch speichern“
          aus: Solange das Teilen des Logbuchs aus ist, wird das gespeicherte Logbuch auf dem Relay
          gelöscht. Deine Werte bleiben gespeichert.
        </li>
        <li>
          Schalte in der App „Weiter sammeln, wenn ich abgemeldet bin oder die App entfernt ist“
          aus: Dulce sammelt nach dem Abmelden oder Entfernen der App nicht mehr und behält dafür
          keine Sensor-Zugangskennung.
        </li>
        <li>
          Schalte in der App „Mein Logbuch mit der Familie teilen“ aus: Deine Follower können dein
          Logbuch nicht mehr sehen. Die gespeicherte Kopie bleibt für dich auf dem Relay, solange
          „Mein Logbuch speichern“ an ist, und wird gelöscht, wenn es aus ist.
        </li>
        <li>Wähle beim Abmelden „Beenden und löschen“ (oder „Löschen“).</li>
        <li>
          Nutze Einstellungen → Konto löschen: Alles wird gelöscht, wie in Abschnitt 9 beschrieben.
        </li>
        <li>
          Ohne die App schreib an{" "}
          <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>. Da es kein Konto gibt,
          gib deine Support-ID (in der App: Einstellungen › Konto › Support-ID) oder die
          Kontakt-E-Mail an, die du gespeichert hast (Abschnitt 2.7), falls du sie hast; sonst
          fragen wir dich nach Angaben, mit denen wir deine Daten finden können (zum Beispiel
          deinen Sensordienst und wann du Dulce zuletzt genutzt hast). Wir können nur auf Daten
          reagieren, die wir identifizieren können, und sagen dir Bescheid, wenn wir das nicht
          können.
        </li>
      </ul>

      <h3>2.7 Kontakt-E-Mail (optional)</h3>
      <p>
        Dulce funktioniert ohne E-Mail-Adresse. Wenn du willst, kannst du in der App eine
        Kontakt-E-Mail speichern. Wir speichern sie auf dem Dulce-Relay, verknüpft mit deiner
        Installation (der Support-ID, die die App anzeigt), und verwenden sie nur, um:
      </p>
      <ul>
        <li>deine Supportanfragen zu beantworten und deine Installation zu finden, wenn du uns schreibst;</li>
        <li>
          dir zu deiner Dulce-Installation oder deinem Abonnement zu schreiben, zum Beispiel bei
          einem Problem mit der Verbindung deines Sensors, einer Änderung dieser Erklärung oder der
          Nutzungsbedingungen oder einem Gratismonat, den wir dir anbieten.
        </li>
      </ul>
      <p>
        Wir verwenden sie nicht für Marketing oder Newsletter, außer du stimmst dem gesondert zu,
        und wir geben sie nicht an Meta, Analysedienste oder sonst jemanden weiter, außer an
        unseren Hosting-Anbieter Cloudflare, der sie für uns speichert. Sie wird nie in Protokolle
        geschrieben. Weil sie mit deiner Installation verknüpft ist, sehen wir damit, wem die
        Installation gehört, wenn wir dir helfen (zum Beispiel Abo-Status oder ob du das Folgen
        durch die Familie nutzt); der Support sieht deine Glukosewerte nicht.
      </p>
      <p>
        <strong>Rechtsgrundlage:</strong> deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Sie ist
        freiwillig, und du kannst sie in der App jederzeit ändern oder entfernen; beim Entfernen
        wird sie vom Relay gelöscht.{" "}
        <strong>Wie lange:</strong> bis du sie entfernst, „Konto löschen“ nutzt oder uns um
        Löschung bittest. Sie bleibt erhalten, wenn du dich von deinem Sensorkonto abmeldest,
        damit wir dir dann weiter helfen können. E-Mails, die du uns schickst, behandeln wir wie
        die Kontaktanfragen in Abschnitt 6.
      </p>

      <h3>2.8 Kohlenhydrat-Schätzung per Foto (optional)</h3>
      <p>
        Beim Hinzufügen eines Eintrags kannst du „Kohlenhydrate per Foto schätzen“ nutzen. Dulce
        nimmt ein Foto deiner Mahlzeit nur auf, wenn du diese Funktion nutzen möchtest. Die Nutzung
        ist freiwillig, und die App fragt dich vor dem ersten Foto. In einigen Ländern wird die
        Funktion nicht angeboten.
      </p>
      <ul>
        <li>
          <strong>Wohin das Foto geht.</strong> Die App sendet das Foto über das Dulce-Relay an
          Anthropic (Anthropic, PBC, USA), einen Anbieter von KI-Diensten, der es in unserem Auftrag
          verarbeitet, um die Kohlenhydrate im Essen und, soweit die App sie anzeigt, auch Eiweiß, Fett und Kalorien zu schätzen.
        </li>
        <li>
          <strong>Was mitgesendet wird.</strong> Nur die Sprache der App, damit die Namen der
          Lebensmittel in dieser Sprache zurückkommen. Sonst nichts: kein Name, keine E-Mail-Adresse,
          keine Gerätekennung, keine Glukosewerte und keine anderen Gesundheitsdaten. Vor dem
          Senden verkleinert die App das Foto und codiert es neu; dabei werden Standort- und
          Kamera-Metadaten entfernt.
        </li>
        <li>
          <strong>Was Dulce speichert.</strong> Dulce speichert weder das Foto noch das Ergebnis
          auf seinen Servern. Das Relay speichert nur, wie viele Fotos dein Gerät an diesem Tag
          genutzt hat, um das Tageslimit anzuwenden; dieser Zähler wird nach zwei Tagen gelöscht.
        </li>
        <li>
          <strong>Was du speicherst.</strong> Die Schätzung wird in das Kohlenhydratfeld und die Namen der Lebensmittel in die Notiz des Eintrags eingetragen; wenn du die optionalen Nährwertfelder aktiviert hast, kommen auch die Werte für Eiweiß, Fett und Kalorien in diese Felder. Du kannst alles ändern, bevor du speicherst. Was du speicherst, ist ein normaler Logbucheintrag und wird wie jeder andere
          Logbucheintrag behandelt (Abschnitte 2.2 und 2.6).
        </li>
        <li>
          <strong>Was Anthropic speichert.</strong> Anthropic löscht Eingaben und Ausgaben seiner
          API innerhalb von 30 Tagen. Wenn seine automatischen Sicherheitssysteme eine Anfrage als
          möglichen Verstoß gegen seine Nutzungsrichtlinie markieren, kann es diese Eingabe und
          Ausgabe bis zu 2 Jahre und die Bewertungen der Sicherheitsklassifizierung bis zu 7 Jahre
          aufbewahren. Anthropic verwendet diese Daten nicht zum Training seiner Modelle.
        </li>
      </ul>
      <p>
        Fotografiere nur dein Essen, keine Personen und keine Dokumente.
      </p>
      <p>
        <strong>Rechtsgrundlage:</strong> deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) und,
        soweit ein Foto Rückschlüsse auf deine Gesundheit zulassen kann, deine ausdrückliche
        Einwilligung (Art. 9 Abs. 2 lit. a DSGVO), um die dich die App vor dem ersten Foto bittet.
        Du kannst sie jederzeit widerrufen, indem du die Funktion einfach nicht mehr nutzt.
        Anthropic verarbeitet das Foto in den USA (Abschnitt 8).
      </p>

      <p>
        <strong>Barcode verpackter Lebensmittel (iPhone).</strong> Du kannst auch den Barcode
        eines verpackten Lebensmittels scannen; das Scannen ist freiwillig und geschieht nur, wenn
        du es startest. Dein Telefon sendet dann nur die Barcode-Nummer, direkt und ohne Umweg über
        die Server von Dulce, an Open Food Facts (world.openfoodfacts.org), eine öffentliche, offene
        Lebensmitteldatenbank, die ein gemeinnütziger Verein mit Sitz in Frankreich betreibt, um den
        Namen des Produkts und seine Nährwerte pro 100 g abzurufen. Die Anfrage enthält keine
        Glukosedaten, keine Konto- oder Gerätekennung und kein Foto, nur den Namen und die Version
        der App; wie bei jeder Anfrage über das Internet kann Open Food Facts die IP-Adresse deines
        Telefons sehen, und für diese Anfrage gilt seine Datenschutzerklärung. Wenn diese
        Adresse nicht antwortet oder einen Fehler meldet, fragt dein Telefon auf dieselbe Weise eine
        zweite Adresse von Open Food Facts (search.openfoodfacts.org). Dulce speichert nichts über den Scan auf seinen Servern: Das Ergebnis (Produktname und Kohlenhydrate für
        die Menge, die du eingibst) wird nur im Logbuch auf deinem Telefon gespeichert, wie jeder
        andere Logbuch-Eintrag (Abschnitte 2.2 und 2.6). Dein Telefon merkt sich außerdem die gescannten
        Produkte und die Kohlenhydrate, die du von einer Packung eingibst, für den nächsten Scan;
        diese Liste wird weder an uns noch an Open Food Facts gesendet, und „Konto löschen“
        entfernt sie.
      </p>

      <h3>2.9 Garmin-Uhren (optional)</h3>
      <p>
        Wenn du möchtest, kannst du eine Garmin-Uhr mit Dulce verbinden: die Dulce-Uhr-App, das Zifferblatt oder das Datenfeld aus Garmins Connect IQ Store. Nach dem Verbinden fragt die Uhr bei unserem Relay deinen aktuellen Glukosewert, den Trend und die Veränderung, die Kurve der letzten Stunden (bis zu 12 Stunden), deinen Zielbereich und deine Alarmgrenzen, die Einheit und, wenn du Familienmitgliedern folgst, den Vornamen ab, den jede Person, der du folgst, eingetragen hat, und zeigt sie auf der Uhr an.
      </p>
      <ul>
        <li>
          <strong>Wie die Daten übertragen werden.</strong> Die Anfrage läuft über die Garmin Connect App auf deinem Telefon; Garmin überträgt sie zur Uhr. Wie Garmin Daten in seiner eigenen App und in deinem Garmin-Konto behandelt, regelt Garmins Datenschutzerklärung.
        </li>
        <li>
          <strong>Was Uhr und Relay speichern.</strong> Die Uhr speichert ein zufälliges Verbindungs-Token, nie dein Sensorkonto oder dein Passwort. Das Relay speichert nur einen Hash dieses Tokens, zusammen mit der zufälligen Installations-ID deines Telefons, der Art der Uhr-App, der Einheit, dem Datum der Verbindung und der Kennung deines CGM-Kontos (nur, um die Verbindungen zu entfernen, wenn sich auf diesem Telefon ein anderes Sensorkonto anmeldet). Verbindungscodes laufen nach 15 Minuten ab.
        </li>
        <li>
          <strong>Trennen.</strong> Du kannst eine Uhr jederzeit unter Dulce › Einstellungen › Garmin-Uhr trennen. Auch „Konto löschen“ oder die Anmeldung mit einem anderen Sensorkonto entfernt die Verbindungen.
        </li>
        <li>
          <strong>Datenfeld: Glukose in deiner Aktivität.</strong> Wenn du das Datenfeld nutzt, schreibt seine Einstellung „Glukose in der Aktivität speichern“ (standardmäßig an; du kannst sie in den Einstellungen des Datenfelds in Garmin Connect ausschalten) deine Glukosewerte in die Datei dieser Aktivität auf der Uhr. Garmin speichert und synchronisiert diese Datei dann mit dem Rest der Aktivität in deinem Garmin-Konto, auch zu Diensten, die du mit Garmin verbunden hast. Dulce erhält diese Kopie nicht und hat keinen Einfluss darauf; du löschst oder verwaltest sie über Garmin.
        </li>
      </ul>
      <p>
        <strong>Rechtsgrundlage:</strong> deine ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a DSGVO), wie bei den anderen Funktionen, die deinen Glukosewert auf deinen Geräten anzeigen (Abschnitt 4). <strong>Wie lange:</strong> Die Verbindungen bleiben gespeichert, bis du die Uhr trennst oder deine Daten mit „Konto löschen“ gelöscht werden.
      </p>

      <h3>2.10 Chrome-Erweiterung (optional)</h3>
      <p>
        Wenn du möchtest, kannst du die Dulce-Erweiterung für Chrome (sie funktioniert auch in Edge und Brave) mit Dulce verbinden. Nach dem Verbinden fragt die Erweiterung etwa einmal pro Minute bei unserem Relay dieselben Daten ab, die eine verbundene Uhr bekommt: deinen aktuellen Glukosewert, den Trend und die Veränderung, die Kurve der letzten Stunden (bis zu 12 Stunden), deinen Zielbereich und deine Alarmgrenzen, die Einheit und, wenn du Familienmitgliedern folgst, den Vornamen, den jede Person, der du folgst, eingetragen hat, und zeigt sie in deinem Browser an.
      </p>
      <ul>
        <li>
          <strong>Wie die Daten übertragen werden.</strong> Die Erweiterung spricht über eine verschlüsselte Verbindung direkt mit unserem Relay. Google verteilt die Erweiterung nur über den Chrome Web Store; dein Glukosewert läuft nicht über Google.
        </li>
        <li>
          <strong>Was Erweiterung und Relay speichern.</strong> Die Erweiterung speichert ein zufälliges Verbindungs-Token und ihre letzte Antwort (um sie offline anzuzeigen) im lokalen Erweiterungsspeicher des Browsers, nur auf diesem Computer; er wird nicht mit deinen anderen Geräten synchronisiert und enthält nie dein Sensorkonto oder dein Passwort. Das Relay speichert nur einen Hash des Tokens, zusammen mit der zufälligen Installations-ID deines Telefons, der Art der Verbindung, der Einheit, dem Datum der Verbindung und der Kennung deines CGM-Kontos (nur, um die Verbindungen zu entfernen, wenn sich auf diesem Telefon ein anderes Sensorkonto anmeldet). Verbindungscodes laufen nach 15 Minuten ab.
        </li>
        <li>
          <strong>Wer es sehen kann.</strong> Jeder, der dieses Browserprofil nutzt, kann den Glukosewert sehen, den die Erweiterung anzeigt.
        </li>
        <li>
          <strong>Trennen.</strong> Du kannst einen Computer jederzeit unter Dulce › Einstellungen › Chrome auf einem Computer entfernen; die Erweiterung hört innerhalb einer Minute auf. „Verknüpfung dieses Computers lösen“ in der Erweiterung entfernt auch die Verbindung auf unserem Relay und löscht die gespeicherten Daten der Erweiterung auf diesem Computer; das Entfernen der Erweiterung aus dem Browser löscht diese Daten ebenfalls (die Verbindung bleibt dann in Dulce aufgeführt, bis du sie dort entfernst). Auch „Konto löschen“ oder die Anmeldung mit einem anderen Sensorkonto entfernt die Verbindungen.
        </li>
      </ul>
      <p>
        <strong>Rechtsgrundlage:</strong> deine ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a DSGVO), wie bei den anderen Funktionen, die deinen Glukosewert auf deinen Geräten anzeigen (Abschnitt 4). <strong>Wie lange:</strong> Die Verbindungen bleiben gespeichert, bis du den Computer entfernst oder deine Daten mit „Konto löschen“ gelöscht werden.
      </p>

      <h3>2.11 KI-Texte (optional)</h3>
      <p>
        Dulce kann deine Zahlen mithilfe von KI in einfache Worte fassen: eine Auswertung deiner Nacht, was sich in deinen Tagen wiederholt, was an einem Moment deiner Kurve anders war, und Antworten auf deine Fragen in Frag Dulce. Diese Texte sind optional und bleiben aus, bis du ihnen in der App zustimmst; du kannst sie jederzeit in den Einstellungen (Konto) ausschalten. Die Funktion wird in einigen Ländern nicht angeboten.
      </p>
      <ul>
        <li>
          <strong>Wohin die Daten gehen.</strong> Wenn du einen Text anforderst, berechnet die App auf deinem Telefon zusammengefasste Angaben und sendet sie über das Dulce-Relay an Anthropic (Anthropic, PBC, USA), einen KI-Dienstleister, der den Text in unserem Auftrag schreibt. Bei Frag Dulce werden außerdem deine Frage und bis zu die letzten vier Wortwechsel dieses Chats gesendet.
        </li>
        <li>
          <strong>Was die Angaben enthalten.</strong> Glukosewerte, Uhrzeiten, Zeit im Zielbereich, Dauern und Anzahlen, die Kohlenhydrate eingetragener Mahlzeiten, wann Insulin eingetragen wurde sowie Art und Dauer deiner Workouts. Sie enthalten keinen Namen, keine E-Mail-Adresse, kein Sensorkonto, keine Notizen, keine Insulinnamen, keine Lebensmittelnamen (außer wie im nächsten Punkt beschrieben, mit deiner gesonderten Zustimmung) und nichts über Personen, denen du folgst; die Anfrage an Anthropic enthält keine Gerätekennung.
        </li>
        <li>
          <strong>Eingetragene Kohlenhydrate und Insulin (gesonderte Zustimmung).</strong> Nur wenn du der zweiten Fassung der KI-Einwilligung zugestimmt hast, nach der die App einmal fragt („Wie bisher lassen“ lässt sie weg), enthalten die Angaben auch deine eigenen eingetragenen Kohlenhydrat- und Insulineinträge (Datum, Uhrzeit, Gramm oder Einheiten, schnell oder lang wirksam, und ob von Hand, per Pen oder per Pumpe) und Tagessummen, damit der Text sagen kann, was du wann eingetragen hast. Vorfüllungen (Priming) sind nicht enthalten. Die Texte beschreiben nur deine Daten: Dulce sagt dir nie, wie viel Insulin du nehmen sollst, die Texte können falsch sein und sind keine medizinische Beratung. Mit der dritten Fassung der KI-Einwilligung, nach der die App ebenfalls einmal fragt, enthalten die Angaben zusätzlich, zu welcher Mahlzeit ein Kohlenhydrat-Eintrag gehörte (Frühstück, Mittagessen, Abendessen oder Snack) und welche Lebensmittel du dafür aus der in Dulce eingebauten Lebensmittelliste gewählt hast, mit ihren Gramm, damit ein Text sagen kann, was eine Mahlzeit enthielt. Selbst eingetippte Lebensmittel, deine Notizen und Fotos sind nie enthalten.
        </li>
        <li>
          <strong>Was Dulce speichert.</strong> Das Relay speichert oder protokolliert weder die Angaben noch deine Frage oder den Text. Es hält nur eine Zählung, wie viele KI-Texte dein Gerät an dem Tag genutzt hat, um die Tagesgrenze anzuwenden; die Zählung wird nach zwei Tagen gelöscht. Die App behält deine letzten Texte und die letzten Frag-Dulce-Chats nur auf deinem Telefon und löscht sie, wenn du KI-Texte ausschaltest.
        </li>
        <li>
          <strong>Was Anthropic speichert.</strong> Anthropic löscht API-Eingaben und -Ausgaben innerhalb von 30 Tagen. Wenn seine automatischen Sicherheitssysteme eine Anfrage als möglichen Verstoß gegen die Nutzungsrichtlinie markieren, darf es diese Eingabe und Ausgabe bis zu 2 Jahre und die Sicherheitsbewertungen bis zu 7 Jahre behalten. Anthropic verwendet diese Daten nicht zum Training seiner Modelle.
        </li>
        <li>
          <strong>Antwort melden.</strong> Wenn du „Diese Antwort melden“ tippst, werden der gemeldete Text, die Frage (bei Frag Dulce), die App-Sprache und die Art des Textes an Dulce gesendet, 90 Tage gespeichert und per E-Mail an unser Support-Postfach (hola@dulceglucosa.com, zugestellt über Resend) geschickt, damit wir die Antwort prüfen können. Sie enthalten keine der Angaben und keine Gerätekennung, nur denselben kurzen Pseudonym-Code wie die Betriebsprotokolle (Abschnitt 2.3). Ohne dein Tippen wird nichts gesendet.
        </li>
      </ul>
      <p>
        <strong>Rechtsgrundlage:</strong> deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) und, weil die Angaben Gesundheitsdaten sind, deine ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a DSGVO), die die App vor dem ersten KI-Text und, für eingetragene Kohlenhydrate und Insulinmengen, gesondert einholt. Du kannst sie jederzeit widerrufen, indem du KI-Texte in den Einstellungen ausschaltest. Anthropic verarbeitet die Daten in den USA (Abschnitt 8).
      </p>

      <h2 id="purpose">3. Wofür wir deine Daten verwenden</h2>
      <ul>
        <li>Deine Glukose auf deinen Geräten und, wenn du willst, auf denen deiner Follower anzeigen.</li>
        <li>Die Warnungen zustellen, die du einrichtest.</li>
        <li>
          Deinen Kurvenverlauf aufbewahren, damit du und deine Follower dieselbe Kurve sehen, auch
          nach dem Abmelden, einer Neuinstallation oder einem Telefonwechsel, dein Logbuch behalten und es mit
          der Familie teilen, die du eingeladen hast (Dulce Pro, mit deiner Einwilligung;
          Abschnitt 2.6).
        </li>
        <li>
          Wenn du es möchtest, die Kohlenhydrate einer Mahlzeit anhand eines Fotos schätzen, das du
          aufnimmst (Abschnitt 2.8).
        </li>
        <li>Dein Abonnement prüfen und Pro-Funktionen freischalten.</li>
        <li>
          Wenn du eine Kontakt-E-Mail gespeichert hast, deine Supportanfragen beantworten und dir
          zu deiner Installation oder deinem Abonnement schreiben (Abschnitt 2.7).
        </li>
        <li>Dir mitteilen, wann Dulce verfügbar ist (Warteliste).</li>
        <li>Fragen beantworten, die du über das Kontaktformular sendest.</li>
        <li>Die Website vor Missbrauch schützen (IP-Hash, Begrenzung).</li>
        <li>Website-Besuche, App-Store-Verweise und Einrichtung sowie Nutzung des Dienstes verstehen.</li>
        <li>Gesetzliche Pflichten erfüllen und auf Anfragen zu deinen Rechten antworten.</li>
      </ul>

      <h2 id="legal-basis">4. Rechtsgrundlage</h2>
      <ul>
        <li>
          <strong>Ausdrückliche Einwilligung</strong> (Art. 9 Abs. 2 lit. a DSGVO): Verarbeitung
          deiner Gesundheitsdaten, wenn du in der App deinen Sensor verbindest und die zugehörigen
          Funktionen nutzt (Live-Werte, Warnungen, Live-Aktivität, Widgets, Uhr und Folgen durch
          die Familie). Du erteilst sie, indem du deinen Sensor verbindest, nachdem die App erklärt
          hat, was Dulce tut, und auf diese Erklärung verlinkt hat. Du kannst sie jederzeit
          widerrufen, indem du dich in Dulce von deinem Sensorkonto abmeldest, wodurch die
          Verarbeitung über das Relay endet (außer dem Sammeln deines gespeicherten Kurvenverlaufs
          während deiner Abwesenheit, wenn du es akzeptiert hast; Abschnitt 2.6), indem du
          „Konto löschen“ nutzt oder uns schreibst.
        </li>
        <li>
          <strong>Ausdrückliche Einwilligung</strong> (Art. 9 Abs. 2 lit. a DSGVO) für den
          gespeicherten Kurvenverlauf (der dein Logbuch einschließt), das Sammeln, während du abgemeldet bist oder die App
          entfernt ist, und das Teilen des Logbuchs: in der App für jedes Sensorkonto erfragt,
          bevor das Speichern beginnt, und jederzeit in den Einstellungen widerrufbar
          (Abschnitt 2.6).
        </li>
        <li>
          <strong>Vertrag</strong> (Art. 6 Abs. 1 lit. b DSGVO): Bereitstellung der App und der
          Funktionen, die du abonnierst.
        </li>
        <li>
          <strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO): wenn du dich für die
          Warteliste oder die Beta einträgst.
        </li>
        <li>
          <strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO): auch für die optionale
          Werbemessung nach Abschnitt 2.2.2 (der Meta-Schalter); du kannst sie jederzeit in den Einstellungen
          widerrufen.
        </li>
        <li>
          <strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO): für die optionale
          Kontakt-E-Mail nach Abschnitt 2.7; du kannst sie jederzeit in der App entfernen.
        </li>
        <li>
          <strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO) und, soweit ein Foto
          Rückschlüsse auf deine Gesundheit zulassen kann, <strong>ausdrückliche
          Einwilligung</strong> (Art. 9 Abs. 2 lit. a DSGVO): für die optionale
          Kohlenhydrat-Schätzung per Foto nach Abschnitt 2.8; in der App vor dem ersten Foto
          erfragt und jederzeit widerrufbar, indem du die Funktion nicht mehr nutzt.
        </li>
        <li>
          <strong>Einwilligung</strong> (Art. 6 Abs. 1 lit. a DSGVO) und <strong>ausdrückliche Einwilligung</strong> (Art. 9 Abs. 2 lit. a DSGVO): für die optionalen KI-Texte in Abschnitt 2.11, in der App vor dem ersten Text eingeholt und, für das Senden deiner eingetragenen Kohlenhydrate und Insulinmengen, gesondert; du kannst sie jederzeit widerrufen, indem du KI-Texte in den Einstellungen ausschaltest.
        </li>
        <li>
          <strong>Berechtigtes Interesse</strong> (Art. 6 Abs. 1 lit. f DSGVO): grundlegende
          Sicherheit der Website und Beantwortung der Anfragen, die du uns über das
          Kontaktformular oder per E-Mail schickst. Website-Analyse: deine Einwilligung, wo unsere
          Cookie-Richtlinie sie verlangt (im EWR, im Vereinigten Königreich und in der Schweiz oder
          wenn wir nicht erkennen können, wo du bist), sonst unser berechtigtes Interesse daran zu
          verstehen, wie die Website genutzt wird.
        </li>
      </ul>

      <h2 id="health">5. Besondere Kategorien von Daten (Art. 9 DSGVO)</h2>
      <p>
        Glukosewerte und andere Gesundheitsdaten gehören zu den{" "}
        <strong>besonderen Kategorien</strong> personenbezogener Daten. Unser Ansatz:
      </p>
      <ul>
        <li>
          Dein langfristiger Glukoseverlauf, dein Logbuch und deine Apple-Health-Daten werden auf
          deinem Gerät verarbeitet und gespeichert. Aktuelle Werte verarbeitet außerdem das oben
          beschriebene Relay. Wenn du Dulce Pro nutzt und den gespeicherten Kurvenverlauf
          akzeptierst, werden dein Glukoseverlauf und dein Logbuch ebenfalls auf dem Relay
          gespeichert (Abschnitt 2.6).
        </li>
        <li>
          Wenn dein CGM verbunden ist, verarbeitet das Relay aktuelle Werte, die für die
          genutzten Hintergrund- und Freigabefunktionen nötig sind. Es speichert ein kurzes,
          laufend überschriebenes Zeitfenster und, nur für Dulce-Pro-Abonnenten, die es
          akzeptieren, den in 2.6 beschriebenen gespeicherten Kurvenverlauf.
        </li>
        <li>
          Wenn du die Kohlenhydrat-Schätzung per Foto nutzt, geht das Foto der Mahlzeit über das
          Relay an Anthropic, nur um die Schätzung zu erstellen, ohne deine Glukosewerte oder
          andere Gesundheitsdaten (Abschnitt 2.8).
        </li>
        <li>
          Wenn du KI-Texte nutzt, gehen auf deinem Telefon berechnete zusammengefasste Angaben (und nur mit deiner gesonderten Zustimmung deine eingetragenen Kohlenhydrate und Insulinmengen) über das Relay an Anthropic, nur um den Text zu schreiben, ohne deinen Namen oder dein Sensorkonto (Abschnitt 2.11).
        </li>
        <li>Bei der Übertragung sind sie immer verschlüsselt (TLS).</li>
        <li>
          Sie dienen ausschließlich dazu, deine eigenen Daten an deine eigenen Geräte und an die
          von dir gewählten Follower zu liefern, nie für Werbung, Profiling oder Weiterverkauf.
        </li>
      </ul>

      <h2 id="retention">6. Wie lange wir deine Daten aufbewahren</h2>
      <ul>
        <li>
          <strong>Aktive Relay-Daten:</strong> Aktuelle Werte werden in einem kurzen Zeitfenster
          laufend ersetzt. Sitzungs- und Push-Tokens bleiben gespeichert, solange dein
          verbundenes Gerät sie benötigt, und werden gelöscht, wenn du es trennst oder
          deregistrierst, dich abmeldest oder Einstellungen → Konto löschen nutzt. Ausnahme:
          Solange Dulce deinen gespeicherten Kurvenverlauf weiter sammelt, nachdem du dich
          abgemeldet oder die App entfernt hast (Abschnitt 2.6), wird die dafür nötige
          Sensor-Zugangskennung (LibreLinkUp-Sitzungstoken, Nightscout-Website-Token,
          Medtronic-CareLink-Anmelde-Tokens oder das verschlüsselte Dexcom-Passwort) nur dafür
          aufbewahrt und gelöscht, wenn das Sammeln endet, spätestens nach 1 Jahr.
        </li>
        <li>
          <strong>Gespeicherter Kurvenverlauf und Logbuch (Dulce Pro):</strong> solange
          dein Abonnement aktiv ist, höchstens etwa 1 Jahr, ältere Tage werden automatisch
          entfernt. Sofort gelöscht, wenn du das Speichern ausschaltest, beim Abmelden „Beenden
          und löschen“ wählst oder „Konto löschen“ nutzt (das Logbuch allein auch, wenn du „Mein
          Logbuch speichern“ ausschaltest, während das Teilen des Logbuchs aus ist); 90 Tage nach Ende oder Erstattung deines Abonnements
          gelöscht.
        </li>
        <li>
          <strong>App-Daten auf deinem Gerät:</strong> bis du sie löschst oder die App
          deinstallierst.
        </li>
        <li>
          <strong>Android-Warteliste:</strong> bis sechs Monate nach dem Android-Start oder bis
          du die Löschung beantragst. Anmeldungen werden als E-Mails in unserem Support-Postfach
          aufbewahrt und manuell gelöscht; Kopien können nach dessen Aufbewahrungseinstellungen
          in den Systemen von Resend verbleiben.
        </li>
        <li>
          <strong>Beta-Interessenformular:</strong> für die Dauer der Beta plus 12 Monate. Auch
          diese Datensätze werden manuell oder auf Anfrage gelöscht; der zugehörige IP-Hash bleibt
          beim Datensatz.
        </li>
        <li>
          <strong>Kontaktanfragen:</strong> während wir deine Anfrage und nötige Rückfragen
          bearbeiten. E-Mail-Kopien können gemäß den Einstellungen unserer und der Mail-Systeme
          von Resend erhalten bleiben. Du kannst die Löschung beantragen, sofern keine gesetzliche
          Aufbewahrungspflicht besteht.
        </li>
        <li>
          <strong>Relay-Nutzungsereignisse:</strong> Ereignisdatensätze mit einer zufälligen
          Installations-ID bleiben bis zu 45 Tage gespeichert; zusammengefasste tägliche
          Nutzungsstatistiken bis zu 400 Tage.
        </li>
        <li>
          <strong>Betriebsprotokolle:</strong> Cloudflare Workers Logs werden nach 7 Tagen gelöscht.
        </li>
        <li>
          <strong>Kontakt-E-Mail:</strong> bis du sie in der App entfernst, „Konto löschen“ nutzt
          oder uns um Löschung bittest (Abschnitt 2.7).
        </li>
        <li>
          <strong>Kohlenhydrat-Schätzung per Foto:</strong> Dulce speichert weder das Foto noch
          das Ergebnis auf seinen Servern; der tägliche Fotozähler wird nach zwei Tagen gelöscht.
          Anthropic löscht das Foto und das Ergebnis innerhalb von 30 Tagen, außer in den in
          Abschnitt 2.8 beschriebenen Fällen.
        </li>
        <li>
          <strong>KI-Texte:</strong> Dulce speichert die Angaben, deine Frage und den Text nicht auf seinen Servern; die tägliche Nutzungszählung wird nach zwei Tagen gelöscht. Anthropic löscht die Daten innerhalb von 30 Tagen, außer wie in Abschnitt 2.11 beschrieben. Eine Antwort, die du meldest, wird 90 Tage aufbewahrt und per E-Mail an unser Support-Postfach geschickt (Kopien können in unseren und in Resends Mailsystemen verbleiben).
        </li>
        <li>
          <strong>Garmin-Uhren:</strong> Die Verbindungen bleiben gespeichert, bis du die Uhr trennst, „Konto löschen“ nutzt oder dich mit einem anderen Sensorkonto anmeldest (Abschnitt 2.9). Verbindungscodes laufen nach 15 Minuten ab.
        </li>
        <li>
          <strong>Chrome-Erweiterung:</strong> Die Verbindungen bleiben gespeichert, bis du den Computer entfernst, „Konto löschen“ nutzt oder dich mit einem anderen Sensorkonto anmeldest (Abschnitt 2.10). Verbindungscodes laufen nach 15 Minuten ab.
        </li>
        <li>
          <strong>Backups:</strong> Vom Relay gelöschte Daten können bis zu 30 Tage in den
          automatischen Datenbank-Backups unseres Hosting-Anbieters bleiben und werden danach
          überschrieben. Wir nutzen diese Backups nur, um uns von einer Störung zu erholen.
        </li>
        <li>
          <strong>Installationsmarker:</strong> Die zufällige ID und der Zeitpunkt der ersten
          Registrierung bleiben nach dem Löschen der Relay-Daten erhalten. Du kannst auch die
          Löschung dieses Markers anfragen. Er läuft nicht automatisch ab.
        </li>
      </ul>

      <h2 id="recipients">7. An wen wir deine Daten weitergeben</h2>
      <p>
        Wir nutzen die folgenden Dienstleister. Einige verarbeiten Daten für uns im Auftrag;
        Abbott, Dexcom, Medtronic, Garmin, Apple und Google erbringen außerdem eigene Dienste nach ihren eigenen
        Bedingungen und Datenschutzhinweisen:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong>: hostet das oben beschriebene Dulce-Relay und speichert als
          unser Auftragsverarbeiter den gespeicherten Kurvenverlauf und das Logbuch
          (Abschnitt 2.6) sowie die optionale Kontakt-E-Mail (Abschnitt 2.7).
        </li>
        <li>
          <strong>DigitalOcean (DigitalOcean, LLC, USA)</strong>: hostet als unser Auftragsverarbeiter den Weiterleitungsserver, über den unser Relay den US-Dienst von Dexcom erreicht (Abschnitt 2.3).
        </li>
        <li>
          <strong>Anthropic (Anthropic, PBC, USA)</strong>: Anbieter von KI-Diensten, der als unser
          Auftragsverarbeiter die Kohlenhydrate in einem Foto einer Mahlzeit schätzt, wenn du
          „Kohlenhydrate per Foto schätzen“ nutzt (Abschnitt 2.8). Er schreibt auch die KI-Texte, wenn du sie nutzt (Abschnitt 2.11).
        </li>
        <li>
          <strong>Resend</strong> — stellt außerdem eine von dir gemeldete KI-Antwort an unser Support-Postfach zu (Abschnitt 2.11).
        </li>
        <li>
          <strong>Apple</strong>: Push-Mitteilungen (APNs), Live-Aktivitäten, Apple Health (auf
          dem Gerät), Zahlungen und, wenn du den iCloud-Schlüsselbund nutzt, das Aufbewahren
          deines Verlaufsschlüssels in deinem eigenen iCloud-Schlüsselbund (Abschnitt 2.6).
        </li>
        <li>
          <strong>Google Firebase</strong>: Push-Mitteilungen auf Android.
        </li>
        <li>
          <strong>Google Analytics 4 (Google Ireland Ltd.)</strong>: Website-Analysen nach der
          regionalen Einwilligungseinstellung aus unserer Cookie-Richtlinie.
        </li>
        <li>
          <strong>RevenueCat</strong>: Prüfung von Abonnements (nur pseudonyme Kennung).
        </li>
        <li>
          <strong>Meta (Meta Platforms Ireland Ltd.)</strong>: nur wenn du das Teilen mit Meta in
          der App einschaltest (Abschnitt 2.2.2).
        </li>
        <li>
          <strong>Garmin</strong>: nur wenn du eine Garmin-Uhr verbindest. Die Garmin Connect App auf deinem Telefon überträgt die Daten, die die Uhr abfragt, und Garmin speichert die Aktivitäten mit Glukosewerten aus dem Datenfeld in deinem Garmin-Konto (Abschnitt 2.9). Es gilt Garmins Datenschutzerklärung.
        </li>
        <li>
          <strong>Open Food Facts</strong>: öffentliche, offene Lebensmitteldatenbank (gemeinnütziger Verein, Frankreich). Nur wenn du einen Barcode scannst, sendet dein Telefon ihr direkt die Barcode-Nummer (Abschnitt 2.8). Es gilt die Datenschutzerklärung von Open Food Facts.
        </li>
        <li>
          <strong>Supabase</strong> (Speicher für die Beta): gehostet in der EU
          (eu-west-3).
        </li>
        <li>
          <strong>Resend</strong> (Zustellung der Nachrichten aus dem Kontaktformular und der
          Anmeldungen zur Android-Warteliste sowie der Bestätigungs-E-Mails) sowie{" "}
          <strong>Vercel</strong> (Hosting der Website und zusammengefasste Web-Statistik).
        </li>
        <li>
          <strong>Abbott (LibreLinkUp)</strong>: Dein Gerät und unser Relay verbinden sich mit
          deinen Zugangsdaten bzw. deiner Sitzung mit dem Dienst von Abbott, um deine Werte
          abzurufen. Für diese Verbindung gilt die Datenschutzerklärung von Abbott.
        </li>
        <li>
          <strong>Dexcom (Share)</strong>: Dein Gerät und, solange dein CGM verbunden ist, auch
          unser Relay verbinden sich über eine Sitzungs-ID mit Dexcom Share, um Werte abzurufen.
          Für diesen Dienst gelten Dexcoms Datenschutzbedingungen.
        </li>
        <li>
          <strong>Medtronic (CareLink)</strong>: Wenn du CareLink verbindest, verbinden sich dein Gerät und unser Relay über Anmelde-Tokens mit dem Dienst von Medtronic, um deine Werte abzurufen. Für diesen Dienst gelten die Datenschutzbedingungen von Medtronic.
        </li>
        <li>
          <strong>Nightscout</strong>: Wenn du Nightscout verbindest, rufen dein Gerät und unser Relay Werte von der Website ab, die du betreibst oder auswählst. Verantwortlich dafür ist, wer diese Website hostet.
        </li>
      </ul>
      <p>
        Wir verkaufen, vermieten oder überlassen deine Daten nie Dritten für Werbe- oder
        kommerzielle Zwecke. Die einzige werbebezogene Weitergabe ist die optionale
        Werbemessung nach Abschnitt 2.2.2 (Apples aggregierte SKAdNetwork-Werte und das Teilen mit Meta, das ausgeschaltet bleibt, solange du es nicht einschaltest).
      </p>

      <h2 id="transfers">8. Internationale Übermittlungen</h2>
      <p>
        Einige von uns genutzte Anbieter und Dienste (Cloudflare, DigitalOcean, Anthropic, RevenueCat, Resend,
        Vercel, Meta, Apple und Google) können Daten in den USA oder anderen Ländern verarbeiten. Wenn die
        DSGVO Schutzmaßnahmen für eine Übermittlung verlangt, hängt der geltende Mechanismus
        vom Anbieter und Dienst ab und kann einen Angemessenheitsbeschluss oder die
        Standardvertragsklauseln der Europäischen Kommission umfassen. Google LLC ist im
        EU-US Data Privacy Framework im Rahmen seiner Zertifizierung als aktiv gelistet. Für
        Einzelheiten und Kopien der geltenden Garantien schreibe an{" "}
        <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a> anfordern.
      </p>
      <p>
        Gespeicherter Kurvenverlauf und Logbucheinträge werden in einer Datenbank
        unseres Hosting-Anbieters Cloudflare gespeichert, der Daten in der EU und in anderen
        Ländern unter den oben beschriebenen Garantien verarbeiten kann.
      </p>
      <p>
        Fotos von Mahlzeiten, die du für eine Kohlenhydrat-Schätzung sendest (Abschnitt 2.8),
        verarbeitet Anthropic in den USA auf Grundlage seines Data Processing Addendum
        (Auftragsverarbeitungsvereinbarung), das die Standardvertragsklauseln der Europäischen
        Kommission und den britischen Zusatz dazu (UK Addendum) enthält.
      </p>

      <p>
        Die Angaben für KI-Texte (Abschnitt 2.11) werden von Anthropic in den USA auf Grundlage desselben Auftragsverarbeitungsvertrags verarbeitet.
      </p>

      <h2 id="rights">9. Deine Rechte</h2>
      <p>Nach der DSGVO und vorbehaltlich ihrer Bedingungen hast du das Recht auf:</p>
      <ul>
        <li>Auskunft über deine personenbezogenen Daten.</li>
        <li>Berichtigung unrichtiger Daten.</li>
        <li>Löschung.</li>
        <li>Widerspruch gegen die Verarbeitung oder deren Einschränkung.</li>
        <li>Übertragbarkeit der Daten, die du bereitgestellt hast.</li>
        <li>Widerruf deiner Einwilligung zu jeder Zeit.</li>
      </ul>
      <p>
        Unter <strong>Einstellungen → Konto löschen</strong> kannst du lokale App-Daten und
        aktive Relay-Datensätze löschen, einschließlich deines gespeicherten Kurvenverlaufs und
        des Logbuchs; außerdem entfernt es Dulces Verlaufsschlüssel aus deinem
        iCloud-Schlüsselbund, sodass Dulce auf deinen anderen iPhones einen neuen Verlauf
        beginnt. Du kannst den gespeicherten Kurvenverlauf auch in den Einstellungen ausschalten,
        wodurch die gespeicherte Kopie (Werte und Logbuch) sofort gelöscht wird, und „Mein Logbuch
        speichern“ separat ausschalten, wodurch das gespeicherte Logbuch gelöscht wird, solange
        das Teilen des Logbuchs aus ist. Die App hat keine
        Export-Schaltfläche für den gespeicherten Verlauf; schreib uns, dann senden wir dir eine
        Kopie in einem gängigen elektronischen Format (zum Beispiel CSV). Der oben beschriebene
        minimale Installationsmarker bleibt bestehen, bis du seine Löschung beantragst. Du kannst
        jedes dieser Rechte auch per E-Mail an{" "}
        <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a> ausüben. Da Dulce keine
        Konten hat, gib deine Support-ID (in der App: Einstellungen › Konto › Support-ID) oder die
        Kontakt-E-Mail an, die du gespeichert hast, falls du sie hast; sonst fragen wir nach
        anderen Angaben, mit denen wir deine Daten finden können, und wir können nur auf Daten
        reagieren, die wir identifizieren können. Wir antworten innerhalb eines Monats. Bei
        komplexen oder zahlreichen Anfragen erlaubt die DSGVO eine Verlängerung um bis zu zwei
        weitere Monate; über eine Verlängerung informieren wir dich innerhalb des ersten Monats.
      </p>
      <p>
        Wenn ein Dulce-Nutzer verstorben ist, können ein naher Angehöriger oder ein Erbe uns bitten,
        seine Daten zu löschen und jedes Sammeln seines Verlaufs zu beenden; wir verlangen dafür
        einen angemessenen Nachweis.
      </p>
      <p>
        Wenn du meinst, dass unsere Verarbeitung nicht dem Gesetz entspricht, kannst du dich bei
        der{" "}
        <a href="https://www.aepd.es" target="_blank" rel="noopener">
          spanischen Datenschutzbehörde (AEPD)
        </a>{" "}
        oder bei der Aufsichtsbehörde deines Wohnsitzlandes beschweren.
      </p>

      <h2 id="minors">10. Kinder</h2>
      <p>
        Dulce richtet sich nicht an Kinder unter 14 Jahren. Unter Android richtet sich Dulce an Erwachsene ab 18 Jahren. Eltern oder gesetzliche Vertreter
        können Dulce in eigener Verantwortung nutzen, um die Glukose eines Kindes zu verfolgen;
        in diesem Fall erteilen oder verweigern die Eltern oder der gesetzliche Vertreter die
        Einwilligung in den gespeicherten Kurvenverlauf und das Teilen des Logbuchs. Wenn du
        zwischen 14 und 18 bist, brauchst du für die Nutzung von Dulce die Einwilligung deiner
        Eltern oder deines gesetzlichen Vertreters (Nutzungsbedingungen, Abschnitt 4); das
        schließt den gespeicherten Kurvenverlauf, das Teilen des Logbuchs und die Kontakt-E-Mail
        ein. Die Kohlenhydrat-Schätzung per Foto (Abschnitt 2.8) steht allen offen, die Dulce nach
        den Nutzungsbedingungen nutzen dürfen, auch Nutzern zwischen 14 und 18 auf dem iPhone,
        die diese Einwilligung haben. Wenn du glaubst, dass ein Kind in deiner Obhut uns ohne deine Einwilligung Daten gegeben
        hat, melde dich bei uns und wir löschen sie.
      </p>

      <h2 id="cookies">11. Cookies</h2>
      <p>
        Wir verwenden technisch notwendige Cookies und, mit deiner Einwilligung, wo das Gesetz
        sie verlangt, Cookies von Google Analytics. Werbe-Cookies verwenden wir nicht. Welche
        Cookies das sind und wie du deine Auswahl änderst, steht in unserer{" "}
        <Link href="/legal/cookies">Cookie-Richtlinie</Link>.
      </p>

      <h2 id="changes">12. Änderungen dieser Erklärung</h2>
      <p>
        Bei wesentlichen Änderungen informieren wir dich, bevor sie gelten: in der App (in der
        Notiz „Neuerungen“ des App-Updates, das sie bringt, und in einem Hinweis, der auf diese
        Seite verlinkt) und, wenn du eine Kontakt-E-Mail gespeichert hast, per E-Mail. Diese Seite
        zeigt das Datum der aktuellen Fassung, eine kurze Zusammenfassung der Änderungen und einen
        Link zur vorherigen Fassung. Wenn eine Änderung deine Einwilligung braucht, zum Beispiel
        eine neue Nutzung deiner Gesundheitsdaten, fragt die App dich zuerst, und nichts Neues
        geschieht, bis du antwortest; App-Versionen, die nicht fragen, funktionieren wie bisher.
        Änderungen am gespeicherten Kurvenverlauf, die dir etwas wegnehmen, werden in der App
        mindestens 30 Tage vorher angekündigt (Nutzungsbedingungen, Abschnitte 8.1 und 15).
      </p>

      <h2 id="contact">13. Kontakt</h2>
      <p>
        Bei Fragen zu dieser Datenschutzerklärung oder zur Verarbeitung deiner Daten schreib an{" "}
        <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>.
      </p>
    </>
  );
}
