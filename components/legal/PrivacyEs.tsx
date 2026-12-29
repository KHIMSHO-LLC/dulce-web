import { Link } from "@/i18n/navigation";

{/* Texto que prevalece. Decisiones de redacción y puntos abiertos: DULCE/plans/legal-answers-2026-11-16.md. */}
export function PrivacyEs() {
  return (
    <>
      <p>
        Esta Política de Privacidad explica qué datos personales recopila Dulce, cómo los
        usamos y los derechos que tienes sobre ellos. Se aplica tanto a este sitio web
        (<strong>dulceglucosa.com</strong>) como a la aplicación móvil Dulce.
      </p>

      <h2 id="controller">1. Responsable del tratamiento</h2>
      <p>
        El responsable del tratamiento es <strong>Giorgi Khimshiashvili</strong>, como
        empresario individual. Puedes contactarnos para cualquier cuestión relativa a tus datos
        en <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>.
      </p>

      <h2 id="data">2. Qué datos recopilamos</h2>
      <h3>2.1 Sitio web</h3>
      <ul>
        <li>
          <strong>Lista de espera para Android:</strong> tu correo, el idioma elegido y la
          página o ubicación donde te apuntaste. Resend nos entrega tu alta por correo en nuestro
          buzón de soporte y te envía una confirmación.
        </li>
        <li>
          <strong>Formulario de interés en la beta, si lo enviaste:</strong> nombre, correo,
          dispositivo CGM, región y las notas opcionales que compartieras.
        </li>
        <li>
          <strong>Formulario de contacto:</strong> nombre, correo, asunto y mensaje. Resend
          reenvía el mensaje a nuestro buzón de soporte y te envía una confirmación.
        </li>
        <li>
          <strong>Datos técnicos mínimos:</strong> un hash seudonimizado (SHA-256) de tu IP
          combinado con una sal que rota a diario, usado para limitar el abuso de formularios.
          Los registros de la beta incluyen este hash hasta que se elimina el
          registro asociado. Los contadores para limitar peticiones son temporales. No guardamos
          directamente la IP en claro.
        </li>
        <li>
          <strong>Analítica web:</strong> Vercel Analytics mide páginas vistas y rendimiento sin
          cookies. Vercel indica que su métrica de visitantes usa un hash derivado de la solicitud
          que caduca tras 24 horas; los informes pueden incluir URL, referente, ubicación general,
          navegador y sistema operativo, que vemos en forma agregada. Google Analytics 4 mide
          visitas, ruta e idioma de la página, clics en enlaces a App
          Store y campañas, y altas completadas en la lista de espera. En el EEE, Reino Unido y
          Suiza, o si no podemos determinar tu ubicación, solo se carga si aceptas las cookies de
          analítica; en otros lugares sigue la configuración regional descrita en la Política de
          Cookies. No enviamos lecturas de
          glucosa, otros datos de salud ni tu correo a ninguno de estos servicios.
        </li>
      </ul>

      <h3>2.2 En la app, en tu dispositivo</h3>
      <ul>
        <li>
          <strong>Tus credenciales del sistema CGM.</strong> Inicias sesión con tu cuenta de
          LibreLinkUp (Abbott) o Dexcom Share. La contraseña se guarda en el llavero seguro de
          tu dispositivo y no se envía a Dulce. La app la usa para conectarse al proveedor;
          cuando conectas tu CGM, se envía al relay un token de sesión del proveedor
          (no tu contraseña), como se explica a continuación. Con Medtronic CareLink, escribes tu contraseña en la propia página de Medtronic, por lo que Dulce nunca la ve, y Dulce recibe tokens de acceso de Medtronic. Con Nightscout, introduces la dirección de tu sitio y un token de acceso o secreto de API (Dulce solo guarda la huella SHA-1 del secreto). Excepción para Dexcom: mientras «Mantener la sesión iniciada» está activado (Ajustes › Sensor, activado por defecto), la app envía además tu contraseña de Dexcom al relay una vez, porque Dexcom cierra la sesión cada 24 horas; ver más abajo. Si usas el historial guardado de la gráfica y aceptaste que se siga recogiendo mientras no estás, la contraseña también permite al relay seguir recogiendo tu historial después de que cierres sesión (ver 2.6).
        </li>
        <li>
          <strong>Lecturas de glucosa</strong> obtenidas de LibreLinkUp, Dexcom Share, Medtronic CareLink o Nightscout,
          guardadas en una base de datos local en tu dispositivo (y, para los suscriptores de Dulce
          Pro que aceptan el historial guardado de la gráfica, también en el relay; ver 2.6).
        </li>
        <li>
          <strong>Tu diario</strong>: carbohidratos, insulina (incluidas las dosis leídas de una
          pluma de insulina inteligente o comunicadas por una bomba), ejercicio, entradas manuales
          de glucosa, peso, medicación, proteínas, grasas y calorías (incluidos los valores de un
          escaneo de foto de comida), etiquetas y notas. Se guarda en tu dispositivo. Si usas el
          historial guardado de la gráfica (Dulce Pro), tu diario forma parte de él y también se
          guarda en el relay, completo, incluidas las notas de texto libre, salvo que desactives
          «Guardar mi diario». Si tus seguidores pueden verlo se decide por separado con
          «Compartir mi diario con la familia» (activado por defecto; puedes desactivarlo); ver 2.6.
        </li>
        <li>
          <strong>Datos de Apple Salud</strong> (iPhone) o de <strong>Health Connect</strong>{" "}
          (Android), si das permiso. Consulta el apartado 2.2.1.
        </li>
        <li>
          <strong>Preferencias</strong>: unidades, rango objetivo, idioma, tema, ajustes de
          alertas.
        </li>
      </ul>

      <h3>2.2.1 Apple Salud y Health Connect</h3>
      <p>
        Si lo activas en Ajustes, Dulce lee registros de glucosa en sangre y de carbohidratos
        (en iPhone también de insulina) y, si lo permites, entrenamientos (ejercicio en Android) de Apple Salud o, en Android, de Health Connect. Tú
        eliges cada tipo y puedes retirar el acceso cuando quieras en los ajustes de Dulce o en
        los ajustes de salud del sistema. En Android, Dulce solo lee: nunca escribe en Health Connect. En iPhone, desde la versión 1.0.7, si activas la glucosa en Dulce y das permiso, Dulce también guarda las lecturas de tu sensor en Apple Salud, como máximo una cada 5 minutos. Puedes detenerlo en los ajustes de Dulce o en la app Salud. Las lecturas guardadas permanecen en Apple Salud, según las condiciones de Apple, y otras apps a las que des permiso pueden leerlas.
      </p>
      <p>
        Usamos estos datos solo para mostrarlos en tu gráfica y en tu diario. Se guardan en tu
        dispositivo, no se envían al relay de Dulce ni a nosotros, y nunca los vendemos, los
        compartimos ni los usamos para publicidad.
      </p>
      <p>
        El uso que hace Dulce de la información recibida de Health Connect cumplirá la{" "}
        <a
          href="https://support.google.com/googleplay/android-developer/answer/12991134"
          target="_blank"
          rel="noopener noreferrer"
        >
          política de permisos de Health Connect
        </a>
        , incluidos los requisitos de uso limitado.
      </p>

      <p>
        Dulce también puede leer tus entrenamientos (tipo, hora de inicio y de fin): en iPhone si activas Entrenamientos en los ajustes de Apple Salud de Dulce, y en Android si permites Ejercicio en Health Connect. Dulce solo los lee (nunca escribe entrenamientos) y los muestra en tu gráfico, en tu diario y en una nota cuando termina un entrenamiento. Como el resto de datos de Salud, se quedan en tu teléfono (los últimos 90 días) y no se envían al relay de Dulce ni a nosotros; la única excepción son los textos de IA opcionales, cuyos datos pueden incluir el tipo y la duración de un entrenamiento (apartado 2.11).
      </p>
      <p>
        En iPhone, si activas Sueño en Ajustes › Apple Salud (desactivado por defecto), Dulce lee tus horas de sueño de Apple Salud (inicio, fin y si estabas durmiendo o en la cama) para mostrarlas en tu gráfica de glucosa y en el resumen de la noche. Dulce solo las lee y nunca escribe datos de sueño. Las mantiene solo en la memoria del teléfono mientras la app está en marcha y no las guarda. Se quedan en tu teléfono: no se envían a nuestros servidores, ni al proveedor de IA, ni a servicios de analítica.
      </p>

      <h3>2.2.2 Medición de anuncios</h3>
      <p>
        Para medir si los anuncios propios de Dulce llevan a instalaciones y suscripciones, la
        app de iOS usa SKAdNetwork de Apple, su sistema de atribución publicitaria que protege la
        privacidad. La app solo actualiza en tu dispositivo un valor de conversión aproximado
        (instalada, prueba iniciada, suscripción mensual, anual o de por vida). Apple envía a la
        red publicitaria informes agregados y con retraso que no te identifican. No se usa
        ningún identificador publicitario ni aviso de seguimiento, y no incluye datos de glucosa
        ni de salud. SKAdNetwork solo se usa en iPhone.
      </p>
      <p>
        Aparte, en iPhone y Android, Dulce puede compartir con Meta (Meta Platforms Ireland Ltd. para usuarios en
        Europa) eventos de instalación y de compra. Está <strong>desactivado</strong> por
        defecto: solo empieza si activas «Compartir eventos de instalación y compra con Meta» en
        Ajustes, y puedes desactivarlo de nuevo allí cuando quieras. Mientras no lo actives, el
        SDK de Meta no se inicia y no se envía nada a Meta. Si lo activas, compartimos que la app
        se instaló o se abrió, y que se inició una suscripción o una prueba (los eventos de
        compra los envía nuestro proveedor de pagos, RevenueCat), junto con un identificador
        anónimo que crea el SDK de Meta para esta app y los datos técnicos que acompañan a
        cualquier solicitud (dirección IP, modelo de dispositivo, versión del sistema
        operativo). Nunca compartimos lecturas de glucosa, datos ni eventos de salud, datos de la
        cuenta del sensor, tu nombre ni tu correo electrónico.
      </p>
      <p>
        Dulce no muestra el aviso de seguimiento de Apple y no recopila el identificador
        publicitario (ni el IDFA en iPhone ni el ID de publicidad en Android). No se te sigue por apps ni sitios web de otras empresas. La base
        jurídica para compartir con Meta es tu consentimiento (art. 6.1.a RGPD), que puedes
        retirar cuando quieras desactivando el interruptor.
      </p>
      <h3>2.3 El relay de Dulce (funciones en tiempo real)</h3>
      <p>
        Cuando conectas tu CGM, la app registra esta instalación en nuestro relay para poder
        ofrecer actualizaciones en segundo plano, alertas, funciones de Apple Watch y
        seguimiento familiar cuando las uses. El relay es un pequeño servidor que operamos y
        alojamos en Cloudflare. Obtiene lecturas de LibreLinkUp, Dexcom Share, Medtronic CareLink o Nightscout y envía
        actualizaciones a tus dispositivos. El relay procesa:
      </p>
      <ul>
        <li>
          <strong>Un token de sesión del proveedor</strong> (no tu contraseña): un token de
          LibreLinkUp o un ID de sesión de Dexcom Share, para obtener lecturas en tu nombre. Con Medtronic CareLink, el relay guarda tus tokens de acceso de CareLink. Con Nightscout, guarda la dirección de tu sitio y tu token de acceso o la huella SHA-1 de tu secreto de API. Con Dexcom, mientras «Mantener la sesión iniciada» está activado, el relay guarda también tu contraseña de Dexcom cifrada (AES-256-GCM, con la clave guardada aparte en el almacén de secretos de Cloudflare) y solo la usa para volver a iniciar sesión en Dexcom Share cuando caduca tu sesión. Nunca se registra en logs ni se comparte, y se borra al desactivar la opción o eliminar tu cuenta. Al cerrar sesión también se borra, salvo que Dulce siga recogiendo tu historial guardado de la gráfica mientras no estás (ver 2.6): en ese caso se conserva, cifrada, solo mientras dure esa recogida, y se borra en el momento en que termina por cualquier motivo. Si al cerrar sesión eliges «Parar y borrar», se borra de inmediato.
        </li>
        <li>
          <strong>Un ID aleatorio de instalación y un identificador de tu cuenta CGM</strong>
          para asociar el registro, las lecturas y los ajustes al dispositivo y conexión CGM correctos.
        </li>
        <li>
          <strong>Tokens de notificación</strong> emitidos por Apple o Google para enviar
          notificaciones y actualizaciones de Live Activity.
        </li>
        <li>
          <strong>Tus lecturas de glucosa más recientes</strong>, incluidos el valor y la hora,
          guardadas como una ventana corta y rotativa para mostrar la Live Activity, el reloj y
          las vistas de tus seguidores. Si eres suscriptor de Dulce Pro y aceptas el historial
          guardado de la gráfica en la app, el relay también conserva el historial de tu gráfica
          durante un máximo de 1 año (ver 2.6). Si no, tu historial a largo plazo se queda solo en
          tu dispositivo.
        </li>
        <li>
          <strong>Ajustes y datos técnicos del dispositivo y la app</strong> necesarios para el
          servicio (unidades, rango objetivo, umbrales de alerta, idioma, zona horaria,
          plataforma y versión de la app).
        </li>
        <li>
          <strong>Fotos de comidas</strong>, solo si usas «Estimar carbohidratos con una foto»: el
          relay las reenvía a Anthropic para estimar los carbohidratos y los valores nutricionales, sin guardarlas, y lleva un
          recuento diario de las fotos usadas (ver 2.8).
        </li>
        <li>
          <strong>Eventos de uso:</strong> eventos de configuración, conexión, suscripción, pantalla de pago y uso de funciones, además de cualquier opción de opinión que toques, asociados al ID aleatorio de instalación para medir y mejorar el servicio. No incluyen lecturas de glucosa ni el texto de los mensajes.
        </li>
        <li>
          <strong>Registros operativos:</strong> los registros de diagnóstico enviados a
          Cloudflare Workers Logs contienen un código seudónimo del dispositivo (un hash
          irreversible de tu ID de instalación, no el ID en sí), tu proveedor de CGM, si cada
          actualización o alerta se entregó, el tipo de alerta cuando se envía una, eventos de
          estado de la Actividad en Vivo que comunica la app y detalles de errores. No contienen
          valores de glucosa. Cloudflare borra estos registros a los 7 días.
        </li>
      </ul>
      <p>
        <strong>Servicio de Dexcom en EE. UU.</strong> Desde el 24 de diciembre de 2026, si tu cuenta de Dexcom está en el servicio estadounidense de Dexcom, las peticiones que nuestro relay hace a Dexcom pasan por un servidor de reenvío que operamos nosotros, alojado en DigitalOcean, LLC, en Nueva York (EE. UU.). Son las peticiones de tus lecturas de glucosa, que llevan tu ID de sesión de Dexcom y traen de vuelta las lecturas, y, mientras «Mantener la sesión iniciada» está activado, el nuevo inicio de sesión con el identificador de tu cuenta y tu contraseña. El servidor solo reenvía la petición y la respuesta; no las guarda ni las registra en logs. No afecta a otros sensores ni a las cuentas de Dexcom de fuera de EE. UU.
      </p>
      <p>
        Puedes detener este tratamiento usando «Eliminar cuenta» en Ajustes. Cerrar sesión de tu
        cuenta del sensor en Dulce detiene las actualizaciones en tiempo real y las alertas; si
        usas el historial guardado de la gráfica, tú decides si Dulce sigue recogiendo tu
        historial mientras tienes la sesión cerrada (ver 2.6). «Eliminar cuenta» solicita al relay
        que elimine los registros activos del dispositivo, tokens, datos de seguimiento e
        historial guardado. Después se conserva un ID mínimo de instalación y la
        fecha del primer registro para reconocer una instalación que vuelve y no contarla como
        nueva en las métricas internas. Este marcador no tiene caducidad automática. Escríbenos
        si también quieres que lo borremos.
      </p>

      <h3>2.4 Seguimiento familiar</h3>
      <p>
        Si invitas a alguien a seguirte, el relay entrega tus lecturas y tus alertas a su
        dispositivo desde el momento en que acepta. Sin el historial guardado de la gráfica, el
        historial anterior no se comparte. Si usas el historial guardado de la gráfica (Dulce Pro),
        tus seguidores también pueden ver el historial guardado de tu gráfica, incluidas las
        lecturas de antes de que aceptaran y, mientras el uso compartido del diario esté activado,
        tu diario compartido, incluidas las notas de texto libre (al activar el uso compartido
        verán el diario guardado de los últimos 90 días); dejan de verlo cuando revocas su
        acceso o pausas el uso compartido (ver 2.6). Los mensajes entre tú y tus seguidores, incluido el texto que escribas, pasan por el relay y por el servicio de notificaciones de Apple o Google para llegar a sus dispositivos. El relay no guarda el texto de los mensajes ni un historial. Puedes revocar el acceso de un
        seguidor en cualquier momento y desactivar por completo esos mensajes.
      </p>

      <p>
        También puedes fijar un horario de uso compartido para un seguidor (días de la semana, una franja horaria y, si quieres, un último día). Este horario se guarda en el relay junto con el vínculo de ese seguidor; fuera de ese horario, ese seguidor no recibe de ti lecturas, historial ni alertas. Puedes cambiarlo o quitarlo en cualquier momento.
      </p>

      <p>
        Si lo permites para un seguidor (desactivado por defecto), ese seguidor puede añadirte una nota corta o carbohidratos. Esa nota se guarda en el relay solo hasta que tu teléfono la recoge, y como máximo 7 días; nunca lleva el nombre del seguidor. Los pequeños personajes amigos que eliges para ti y para cada seguidor se guardan en el relay con el vínculo, y si compartes tu racha de días con tus seguidores, el relay guarda su número; ambos se muestran a tus seguidores.
      </p>

      <h3>2.5 Compras</h3>
      <p>
        Las suscripciones las procesa <strong>Apple</strong>. Nunca vemos tu nombre, tarjeta
        ni datos de facturación. Usamos <strong>RevenueCat</strong> para validar las
        suscripciones con un identificador aleatorio generado por la app — no con tu correo
        ni tu identidad.
      </p>
      <p>
        Nuestro servidor guarda ese identificador de RevenueCat junto al identificador de
        instalación para retirar las funciones Pro en cuanto se reembolsa una compra. Si pides
        un reembolso a Apple o Google, podemos indicarles, a través de RevenueCat, si la compra
        se entregó y nuestra preferencia sobre el reembolso. No compartimos datos de glucosa ni
        de salud; la decisión la toma siempre Apple o Google.
      </p>

      <p>
        <strong>Códigos de invitación (app para iPhone).</strong> En Ajustes › Invita a tus amigos
        puedes crear un código de invitación personal y compartirlo. Nuestro servidor (el relay)
        guarda el código, la instalación de la app a la que pertenece (el identificador aleatorio
        de instalación, nunca un nombre ni un correo) y unos contadores: cuántas personas usaron
        el código, cuántas empezaron una suscripción anual y cuántos meses gratis se han dado.
        Tú solo ves estos contadores, nunca quiénes son tus amigos. Cuando alguien usa un código,
        el relay registra que su instalación lo usó (un código por instalación, como con los
        códigos de socios) y el código se añade a su registro de compra en RevenueCat como
        referente, para poder dar el mes gratis y contar tu recompensa. Tu mes gratis se da como
        tiempo Pro a través de RevenueCat o, si ya pagas con App Store, pidiendo a Apple que
        retrase tu próxima fecha de renovación (API de servidor de App Store de Apple; solo
        enviamos a Apple el identificador de transacción de la suscripción y el número de días).
        Puede que recibas una notificación cuando llegue un mes gratis. «Eliminar cuenta» en la
        app desactiva tu código y borra el vínculo entre el código y tu instalación. Para limitar los
        meses gratis a 12 por persona en 365 días, también con un código o un teléfono nuevos, el
        relay guarda un registro por cada mes gratis: hashes cortos (códigos calculados a partir
        de los originales) de tu identificador de instalación y de tus ID de RevenueCat, junto con
        el código de invitación y el número que la tienda da a la suscripción de tu amigo. Estos
        registros se borran como máximo unos 400 días después de escribirse; «Eliminar cuenta» no
        los borra antes. Para que nadie pueda invitarse a sí mismo, el relay compara los ID de
        RevenueCat de quien pagó con los tuyos y guarda hashes cortos de los ID de quien pagó en
        el registro de esa recompensa, que no tiene fecha de borrado automático. Base
        jurídica: ejecución del servicio que has pedido (contrato).
      </p>

      <h3>2.6 Historial guardado de la gráfica (Dulce Pro)</h3>
      <p>
        <strong>Qué es.</strong> Si tienes Dulce Pro y lo aceptas en la app, nuestro relay guarda
        tu historial de glucosa para que tu gráfica y la de tus seguidores sean la misma y no
        tengan huecos, y para que tu historial siga ahí después de cerrar sesión, reinstalar Dulce
        o cambiar de iPhone. Si no tienes Dulce Pro, o no lo aceptas, no se guarda nada y tu
        historial se queda solo en tu dispositivo.
      </p>
      <p>
        <strong>Qué se guarda.</strong>
      </p>
      <ul>
        <li>
          Tus lecturas de glucosa, cada una con su hora, valor y flecha de tendencia: el historial
          que devuelve el propio servicio de tu sensor (LibreLinkUp, Dexcom Share, Medtronic
          CareLink o Nightscout), las lecturas que obtiene el relay y, una sola vez al aceptarlo,
          el historial que ya está en tu teléfono (hasta 90 días).
        </li>
        <li>
          Tu diario, que forma parte del historial guardado de la gráfica. Cada entrada del diario
          se guarda con todos sus campos: carbohidratos, insulina (incluidas las dosis leídas de
          una pluma de insulina inteligente o comunicadas por una bomba, y las dosis de purgado),
          ejercicio, mediciones manuales de glucosa, peso, medicación, proteínas, grasas y
          calorías (incluidos los valores de un escaneo de foto de comida), etiquetas y notas de
          texto libre, cada una con su hora y cantidad. Cuando activas el historial guardado de la
          gráfica, la app te avisa de que tu diario forma parte de él y también se guarda. Si
          aceptaste el historial guardado de la gráfica antes de esta versión, tu diario no se
          guarda hasta que lo aceptes en la app (un aviso único con «Activar» o «Ahora no»).
          Puedes cambiarlo en cualquier momento con el interruptor «Guardar mi diario» en los
          ajustes del historial de la gráfica.
        </li>
        <li>
          Tu diario para tu familia: el interruptor «Compartir mi diario con la familia»
          (activado por defecto mientras el historial guardado de la gráfica esté activado) solo
          decide si tus seguidores pueden ver tu diario. Ven las entradas compartidas
          (carbohidratos, insulina, ejercicio, mediciones manuales de glucosa y notas de texto
          libre, cada una con su hora y cantidad), nunca la copia completa que solo puedes leer
          tú. Al activar el uso compartido, las personas que te siguen ven el diario guardado de
          los últimos 90 días.
        </li>
        <li>
          No se guarda con él: el correo de tu cuenta del sensor, tu nombre, el texto de los
          mensajes entre tú y tus seguidores, ni los datos de Apple Salud o Health Connect.
        </li>
      </ul>
      <p>
        <strong>Para qué.</strong> Solo para prestar esta función: la misma gráfica completa para
        ti y para los familiares que invitaste, conservada aunque cierres sesión, reinstales o
        cambies de teléfono, y tu diario vuelve tras reinstalar o en un teléfono nuevo, igual que
        tus lecturas. No lo usamos para publicidad, elaboración de perfiles ni venta, y no
        lo compartimos con Meta ni con ningún servicio de analítica.
      </p>
      <p>
        <strong>Base jurídica.</strong> Tu consentimiento explícito (art. 9.2.a RGPD), porque los
        datos de glucosa son datos de salud. La app te lo pregunta antes de empezar a guardar, por
        separado para cada cuenta del sensor: si inicias sesión con otra cuenta del sensor, vuelve
        a preguntarte. No se guarda nada antes de que respondas, y las versiones de la app que no
        lo preguntan no guardan nada. Puedes retirar tu consentimiento en cualquier momento en
        Ajustes: el guardado se detiene y la copia guardada en el relay (lecturas y diario) se
        borra de inmediato. La retirada no afecta a la licitud del guardado realizado antes. Dulce
        Pro no depende de este consentimiento: sin él, Dulce Pro funciona sin historial guardado.
        El consentimiento para el historial guardado de la gráfica abarca también tu diario: la
        app te lo indica al activarlo, y si aceptaste antes de esta versión, tu diario solo se
        guarda después de que lo aceptes en la app.
      </p>
      <p>
        <strong>Dónde.</strong> En el relay de Dulce, en una base de datos de nuestro proveedor de
        alojamiento Cloudflare, que la trata por nuestra cuenta y puede tratar datos en la UE y en
        otros países con sus garantías estándar (ver el apartado 8). El mismo historial y el mismo
        diario también se quedan en la base de datos local de la app en tu teléfono.
      </p>
      <p>
        <strong>Cuánto tiempo.</strong> Mientras tu suscripción a Dulce Pro (incluida una prueba
        gratuita) esté activa, conservamos como máximo 1 año de historial y de diario aproximadamente;
        los días más antiguos se eliminan automáticamente. Si tu suscripción termina o se
        reembolsa, el guardado se detiene y el historial guardado (lecturas y diario) se borra 90
        días después; si vuelves a suscribirte dentro de esos 90 días, sigue ahí.
      </p>
      <p>
        <strong>Recogida mientras tienes la sesión cerrada o la app está eliminada.</strong> Si lo
        aceptaste (la app te lo indica en la pantalla de consentimiento, en un aviso único o al
        cerrar sesión), el relay sigue recogiendo el historial de tu sensor después de que cierres
        sesión de tu cuenta del sensor en Dulce o elimines la app, unas cuantas veces al día en
        lugar de cada minuto, con la credencial del sensor que ya tiene:
      </p>
      <ul>
        <li>
          LibreLinkUp: el token de sesión. Nightscout: la dirección de tu sitio y tu token de acceso
          o la huella de tu secreto de API.
        </li>
        <li>
          Medtronic CareLink: los tokens de acceso que Medtronic emitió para Dulce (nunca tu
          contraseña), que el relay renueva como exige Medtronic.
        </li>
        <li>
          Dexcom Share: si «Mantener la sesión iniciada» está activado, tu contraseña de Dexcom,
          cifrada como se explica en 2.3. Si está desactivado, la recogida se detiene
          aproximadamente un día después de tu último inicio de sesión, porque Dexcom cierra la
          sesión.
        </li>
      </ul>
      <p>
        La recogida mientras no estás termina con lo primero que ocurra de lo siguiente: vuelves a
        iniciar sesión en Dulce con la misma cuenta del sensor; la desactivas en Ajustes o eliges
        «Parar y borrar» al cerrar sesión; desactivas el historial guardado de la gráfica o usas
        «Eliminar cuenta»; termina tu suscripción a Dulce Pro; el servicio de tu sensor rechaza el
        inicio de sesión o sigue fallando durante aproximadamente una semana; o ha pasado 1 año.
        Cuando termina, se borra la credencial conservada para ella. El historial ya guardado se
        conserva hasta que lo borres o venza el plazo indicado arriba, salvo que hayas elegido
        borrarlo. Si eliminas la app sin cerrar sesión, la app no puede preguntarte en ese
        momento: la recogida solo continúa si ya la habías aceptado; para detenerla, escríbenos
        (ver «Cómo desactivarlo y borrarlo» más abajo). Mientras tienes la sesión cerrada o no
        estás, tus seguidores no reciben lecturas en tiempo real, alertas ni historial nuevo.
      </p>
      <p>
        <strong>Puede tener huecos o perderse.</strong> El historial guardado es una comodidad: no
        es un historial médico ni una copia de seguridad. Puede tener huecos o perderse, por
        ejemplo cuando caduca la sesión de tu sensor o cambias la contraseña del sensor, cuando
        Dexcom cierra la sesión y «Mantener la sesión iniciada» está desactivado, cuando el
        servicio de tu sensor tiene una interrupción o aún no ha recibido datos de tu teléfono,
        cuando termina tu suscripción, cuando reinstalas Dulce en Android o pasas a un iPhone sin
        tu Llavero de iCloud, cuando usas «Eliminar cuenta», cuando un fabricante de sensores
        cambia o cierra su servicio, o por un fallo por nuestra parte. Conserva los registros que
        necesite tu médico en la app oficial del fabricante de tu sensor.
      </p>
      <p>
        <strong>Quién puede verlo.</strong> Tú y los seguidores que invitaste mientras compartas
        con ellos: ven el historial guardado de tu gráfica (incluidas las lecturas de antes de que
        aceptaran) y, mientras el uso compartido del diario esté activado, tu diario compartido,
        incluidas las notas de texto libre. Dejan de verlo cuando revocas su acceso, cuando se
        pausa el uso compartido o cuando borras tu historial. Nunca ven la copia completa del
        diario que solo puedes leer tú. Al activar el uso compartido ven el diario guardado de
        los últimos 90 días. Tu diario en el teléfono se queda cuando desactivas el uso
        compartido. Tus
        seguidores pueden leer las notas que compartes, así que no escribas información sobre
        otras personas en las notas que compartas. Quien haya iniciado sesión con la misma cuenta
        del sensor en su propio teléfono no recibe tu historial guardado a través de Dulce. El
        relay trata estos datos de forma automática para entregarlos; no miramos el historial ni
        las notas de un usuario concreto, salvo cuando sea necesario para resolver un problema que
        nos comuniques, para mantener la seguridad del servicio o cuando lo exija la ley.
      </p>
      <p>
        <strong>Cómo reconocemos tu historial sin una cuenta.</strong> Dulce no tiene cuentas de
        usuario. Tu historial está vinculado a una «clave de historial» secreta y aleatoria creada
        en tu teléfono, combinada con un identificador del paciente de tu cuenta del sensor (un
        número o nombre de usuario asignado por el servicio de tu sensor, o una huella de tu
        dirección de Nightscout), nunca con el correo de tu sensor. En iPhone, si usas el Llavero
        de iCloud, la clave de historial se sincroniza a través de tu propio Llavero de iCloud, por
        lo que tus otros iPhone con la misma cuenta de Apple comparten el mismo historial; por el
        mismo motivo, desactivar el guardado en uno de ellos lo desactiva en los demás. «Eliminar
        cuenta» borra la clave de tu Llavero de iCloud, así que Dulce empezará un historial nuevo
        en tus otros iPhone. Si inicias sesión con otra cuenta del sensor en el mismo teléfono,
        los historiales no se mezclan.
      </p>
      <p>
        <strong>Cómo desactivarlo y borrarlo.</strong>
      </p>
      <ul>
        <li>
          En la app, desactiva «Guardar historial de la gráfica» en Ajustes y confirma «Dejar y
          borrar»: la copia guardada en el relay (lecturas y diario) se borra de inmediato.
        </li>
        <li>
          En la app, desactiva «Guardar mi diario» en los ajustes del historial de la gráfica:
          mientras el uso compartido del diario esté desactivado, se borra el diario guardado en
          el relay. Tus lecturas siguen guardadas.
        </li>
        <li>
          En la app, desactiva «Seguir recogiendo si cierro sesión o elimino la app»: Dulce deja de
          recoger después de que cierres sesión o elimines la app, y no conserva ninguna credencial
          del sensor para ello.
        </li>
        <li>
          En la app, desactiva «Compartir mi diario con la familia»: tus seguidores dejan de poder
          ver tu diario. La copia guardada se queda en el relay para ti mientras «Guardar mi
          diario» esté activado, y se borra si está desactivado.
        </li>
        <li>Al cerrar sesión, elige «Parar y borrar» (o «Borrarlo»).</li>
        <li>
          Usa Ajustes → Eliminar cuenta: se borra todo, como se explica en el apartado 9.
        </li>
        <li>
          Sin la app, escribe a{" "}
          <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>. Como no hay cuenta,
          incluye tu ID de soporte (en la app: Ajustes › Cuenta › ID de soporte) o el email de
          contacto que guardaste (apartado 2.7), si los tienes; si no, te pediremos información que
          nos permita encontrar tus datos (por ejemplo, el servicio de tu sensor y cuándo usaste
          Dulce por última vez). Solo podemos actuar sobre los datos que podamos identificar, y te
          avisaremos si no podemos.
        </li>
      </ul>

      <h3>2.7 Email de contacto (opcional)</h3>
      <p>
        Dulce funciona sin dirección de email. Si quieres, puedes guardar un email de contacto en
        la app. Lo guardamos en el relay de Dulce, vinculado a tu instalación (el ID de soporte que
        muestra la app), y lo usamos solo para:
      </p>
      <ul>
        <li>responder a tus consultas de soporte y encontrar tu instalación cuando nos escribes;</li>
        <li>
          escribirte sobre tu instalación de Dulce o tu suscripción, por ejemplo un problema con la
          conexión de tu sensor, un cambio en esta política o en los términos, o un mes gratis que
          te ofrezcamos.
        </li>
      </ul>
      <p>
        No lo usamos para marketing ni boletines salvo que lo aceptes por separado, y no lo
        compartimos con Meta, con servicios de analítica ni con nadie más, salvo con nuestro
        proveedor de alojamiento Cloudflare, que lo guarda por nosotros. Nunca se escribe en los
        registros. Como está vinculado a tu instalación, nos permite saber de quién es esa
        instalación cuando te ayudamos (por ejemplo, el estado de tu suscripción o si usas el
        seguimiento familiar); el soporte no ve tus lecturas de glucosa.
      </p>
      <p>
        <strong>Base jurídica:</strong> tu consentimiento (art. 6.1.a RGPD). Darlo es opcional y
        puedes cambiarlo o quitarlo en la app cuando quieras; al quitarlo se borra del relay.{" "}
        <strong>Plazo:</strong> hasta que lo quites, uses Eliminar cuenta o nos pidas que lo
        borremos. Se conserva cuando cierras sesión en tu cuenta del sensor, para que podamos
        seguir ayudándote. Los emails que nos envías se tratan como se describe para los mensajes
        de contacto en el apartado 6.
      </p>

      <h3>2.8 Estimación de carbohidratos con una foto (opcional)</h3>
      <p>
        Al añadir una entrada puedes usar «Estimar carbohidratos con una foto». Dulce solo hace una
        foto de tu comida cuando decides usar esta función. Su uso es opcional y la app te lo
        pregunta antes de la primera foto. La función no se ofrece en algunos países.
      </p>
      <ul>
        <li>
          <strong>Adónde va la foto.</strong> La app envía la foto, a través del relay de Dulce, a
          Anthropic (Anthropic, PBC, Estados Unidos), un proveedor de servicios de inteligencia
          artificial que la trata por cuenta nuestra para estimar los carbohidratos de la comida y, donde la app los muestra, sus proteínas, grasas y calorías.
        </li>
        <li>
          <strong>Qué se envía con ella.</strong> Solo el idioma de la app, para que los nombres de
          los alimentos se devuelvan en ese idioma. Nada más: ni tu nombre, ni tu email, ni ningún
          identificador del dispositivo, ni lecturas de glucosa ni otros datos de salud. Antes de
          enviarla, la app reduce y vuelve a codificar la foto, lo que elimina los metadatos de
          ubicación y de la cámara.
        </li>
        <li>
          <strong>Qué conserva Dulce.</strong> Dulce no guarda la foto ni el resultado en sus
          servidores. El relay solo conserva un recuento de cuántas fotos ha usado tu dispositivo
          ese día, para aplicar el límite diario; el recuento se borra a los dos días.
        </li>
        <li>
          <strong>Qué guardas tú.</strong> La estimación se introduce en el campo de carbohidratos y los nombres de los alimentos en la nota de la entrada; si has activado los campos opcionales de nutrición, los valores de proteínas, grasas y calorías también se introducen en ellos. Puedes cambiarlo todo antes de guardar.
          Lo que guardas es una entrada normal del diario y se trata como cualquier otra entrada
          del diario (apartados 2.2 y 2.6).
        </li>
        <li>
          <strong>Qué conserva Anthropic.</strong> Anthropic borra las entradas y salidas de su API
          en un plazo de 30 días. Si sus sistemas automáticos de seguridad marcan una solicitud
          como posible infracción de su política de uso, puede conservar esa entrada y esa salida
          hasta 2 años, y las puntuaciones de clasificación de seguridad hasta 7 años. Anthropic no
          usa estos datos para entrenar sus modelos.
        </li>
      </ul>
      <p>
        Fotografía solo tu comida, no a personas ni documentos.
      </p>
      <p>
        <strong>Base jurídica:</strong> tu consentimiento (art. 6.1.a RGPD) y, cuando una foto
        pueda revelar información sobre tu salud, tu consentimiento explícito (art. 9.2.a RGPD),
        que la app te pide antes de la primera foto. Puedes retirarlo en cualquier momento
        simplemente dejando de usar la función. Anthropic trata la foto en Estados Unidos
        (apartado 8).
      </p>

      <p>
        <strong>Código de barras de alimentos envasados (iPhone).</strong> También puedes escanear
        el código de barras de un alimento envasado; el escaneo es opcional y solo ocurre cuando tú
        lo inicias. Entonces el teléfono envía únicamente el número del código de barras,
        directamente y sin pasar por los servidores de Dulce, a Open Food Facts
        (world.openfoodfacts.org), una base de datos de alimentos pública y abierta gestionada por
        una asociación sin ánimo de lucro con sede en Francia, para obtener el nombre del producto y
        sus valores nutricionales por 100 g. La petición no lleva datos de glucosa, ningún
        identificador de cuenta o del dispositivo ni ninguna foto, solo el nombre y la versión de
        la app; como en cualquier petición por internet, Open Food Facts puede ver la dirección IP
        de tu teléfono, y a esa petición se aplica su política de privacidad. Si esa dirección no
        responde o devuelve un error, el teléfono consulta del mismo modo una segunda dirección de
        Open Food Facts (search.openfoodfacts.org). Dulce no guarda nada
        del escaneo en sus servidores: el resultado (nombre del producto y carbohidratos para la
        cantidad que escribes) se guarda solo en el diario de tu teléfono, como cualquier otra
        entrada del diario (apartados 2.2 y 2.6). Tu teléfono también recuerda los productos que
        escaneaste y los carbohidratos que escribes a partir de un envase, para el próximo escaneo;
        esta lista no se envía ni a nosotros ni a Open Food Facts, y «Eliminar cuenta» la borra.
      </p>

      <h3>2.9 Relojes Garmin (opcional)</h3>
      <p>
        Si quieres, puedes vincular un reloj Garmin a Dulce: la app de Dulce para el reloj, la esfera o el campo de datos de la tienda Connect IQ de Garmin. Una vez vinculado, el reloj pide a nuestro relay tu último valor de glucosa, la tendencia y el cambio, la gráfica reciente (hasta 12 horas), tu rango objetivo y tus límites de alerta, la unidad y, si sigues a familiares, el nombre de pila que haya puesto cada persona a la que sigues, y lo muestra en el reloj.
      </p>
      <ul>
        <li>
          <strong>Por dónde pasa.</strong> La petición pasa por la app Garmin Connect de tu móvil; Garmin la transporta hasta el reloj. Cómo trata Garmin los datos de su propia app y de tu cuenta de Garmin se rige por la política de privacidad de Garmin.
        </li>
        <li>
          <strong>Qué guardan el reloj y el relay.</strong> El reloj guarda un token de vinculación aleatorio, nunca tu cuenta del sensor ni tu contraseña. El relay guarda solo un hash de ese token, junto con el ID aleatorio de instalación de tu móvil, el tipo de app del reloj, la unidad, la fecha de vinculación y el identificador de tu cuenta CGM (solo para eliminar las vinculaciones si en ese móvil se inicia sesión con otra cuenta del sensor). Los códigos de vinculación caducan a los 15 minutos.
        </li>
        <li>
          <strong>Desvincular.</strong> Puedes desvincular un reloj cuando quieras en Dulce › Ajustes › Reloj Garmin. «Eliminar cuenta», o iniciar sesión con otra cuenta del sensor, también elimina las vinculaciones.
        </li>
        <li>
          <strong>Campo de datos: la glucosa en tu actividad.</strong> Si usas el campo de datos, su ajuste «Guardar la glucosa en la actividad» (activado por defecto; puedes desactivarlo en los ajustes del campo en Garmin Connect) escribe tus valores de glucosa en el archivo de esa actividad en el reloj. Después, Garmin guarda y sincroniza ese archivo con el resto de la actividad en tu cuenta de Garmin, también con los servicios que hayas conectado a Garmin. Dulce no recibe ni controla esa copia; se borra o se gestiona a través de Garmin.
        </li>
      </ul>
      <p>
        <strong>Base jurídica:</strong> tu consentimiento explícito (art. 9.2.a RGPD), como para las demás funciones que muestran tu glucosa en tus dispositivos (apartado 4). <strong>Plazo:</strong> las vinculaciones se conservan hasta que desvinculas el reloj o hasta que se borran tus datos con «Eliminar cuenta».
      </p>

      <h3>2.10 Extensión para Chrome (opcional)</h3>
      <p>
        Si quieres, puedes vincular la extensión de Dulce para Chrome (también funciona en Edge y Brave) a Dulce. Una vez vinculada, la extensión pide a nuestro relay, más o menos una vez por minuto, los mismos datos que recibe un reloj vinculado: tu último valor de glucosa, la tendencia y el cambio, la gráfica reciente (hasta 12 horas), tu rango objetivo y tus límites de alerta, la unidad y, si sigues a familiares, el nombre de pila que ha puesto cada persona que sigues, y los muestra en tu navegador.
      </p>
      <ul>
        <li>
          <strong>Por dónde pasa.</strong> La extensión se comunica directamente con nuestro relay mediante una conexión cifrada. Google solo distribuye la extensión a través de Chrome Web Store; tu glucosa no pasa por Google.
        </li>
        <li>
          <strong>Qué guardan la extensión y el relay.</strong> La extensión guarda un token de vinculación aleatorio y su última respuesta (para mostrarla sin conexión) en el almacenamiento local de extensiones del navegador, solo en ese ordenador; no se sincroniza con tus otros dispositivos y nunca contiene tu cuenta del sensor ni tu contraseña. El relay guarda solo un hash del token, junto con el ID aleatorio de instalación de tu móvil, el tipo de vinculación, la unidad, la fecha de vinculación y el identificador de tu cuenta CGM (solo para eliminar las vinculaciones si en ese móvil se inicia sesión con otra cuenta del sensor). Los códigos de vinculación caducan a los 15 minutos.
        </li>
        <li>
          <strong>Quién puede verlo.</strong> Cualquier persona que use ese perfil del navegador puede ver la glucosa que muestra la extensión.
        </li>
        <li>
          <strong>Desvincular.</strong> Puedes quitar un ordenador cuando quieras en Dulce › Ajustes › Chrome en un ordenador; la extensión deja de mostrar datos en menos de un minuto. «Desvincular este ordenador» en la extensión también elimina la vinculación de nuestro relay y borra los datos guardados de la extensión en ese ordenador; quitar la extensión del navegador también borra esos datos (la vinculación sigue apareciendo en Dulce hasta que la quites allí). «Eliminar cuenta», o iniciar sesión con otra cuenta del sensor, también elimina las vinculaciones.
        </li>
      </ul>
      <p>
        <strong>Base jurídica:</strong> tu consentimiento explícito (art. 9.2.a RGPD), como para las demás funciones que muestran tu glucosa en tus dispositivos (apartado 4). <strong>Plazo:</strong> las vinculaciones se conservan hasta que quitas el ordenador o hasta que se borran tus datos con «Eliminar cuenta».
      </p>

      <h3>2.11 Textos con IA (opcionales)</h3>
      <p>
        Dulce puede poner tus números en palabras sencillas con ayuda de IA: un repaso de tu noche, lo que se repite en tus días, qué fue distinto en un momento de tu gráfico y respuestas a tus preguntas en Pregunta a Dulce. Estos textos son opcionales y siguen desactivados hasta que los aceptes en la app; puedes desactivarlos en cualquier momento en Ajustes (Cuenta). La función no se ofrece en algunos países.
      </p>
      <ul>
        <li>
          <strong>Adónde van los datos.</strong> Cuando pides un texto, la app calcula en tu teléfono unos datos resumidos y los envía, a través del relay de Dulce, a Anthropic (Anthropic, PBC, Estados Unidos), un proveedor de servicios de IA que escribe el texto por encargo nuestro. En Pregunta a Dulce se envían además tu pregunta y hasta los últimos cuatro intercambios de esa conversación.
        </li>
        <li>
          <strong>Qué contienen esos datos.</strong> Valores de glucosa, horas, tiempo en rango, duraciones y recuentos, los carbohidratos de las comidas que registraste, cuándo registraste insulina y el tipo y la duración de tus entrenamientos. No incluyen nombre, correo electrónico, cuenta del sensor, notas ni nombres de insulinas, ni nombres de alimentos (salvo lo que se describe en el punto siguiente, con tu aceptación aparte), ni nada de las personas a las que sigues; la petición a Anthropic no lleva ningún identificador del dispositivo.
        </li>
        <li>
          <strong>Carbohidratos e insulina registrados (aceptación aparte).</strong> Solo si aceptaste la segunda versión del consentimiento de IA, que la app pide una vez («Dejarlo como antes» la omite), los datos incluyen también tus propias entradas de carbohidratos e insulina (fecha, hora, gramos o unidades, rápida o lenta, y si se anotó a mano, con un bolígrafo o con una bomba) y los totales diarios, para que el texto pueda decir qué registraste y cuándo. No se incluyen los cebados. Los textos solo describen tus datos: Dulce nunca te dice cuánta insulina ponerte, los textos pueden equivocarse y no son consejo médico. Con la tercera versión del consentimiento de IA, que la app también pide una vez, los datos incluyen además a qué comida correspondía una entrada de carbohidratos (desayuno, almuerzo, cena o tentempié) y los alimentos que elegiste para ella en la lista de alimentos incluida en Dulce, con sus gramos, para que un texto pueda decir qué contenía una comida. Nunca se incluyen los alimentos que escribiste tú, tus notas ni las fotos.
        </li>
        <li>
          <strong>Qué conserva Dulce.</strong> El relay no guarda ni registra los datos, tu pregunta ni el texto. Solo guarda un recuento de cuántos textos de IA ha usado tu dispositivo ese día, para aplicar el límite diario; el recuento se borra a los dos días. La app guarda tus últimos textos y las conversaciones recientes de Pregunta a Dulce solo en tu teléfono y los borra cuando desactivas los textos de IA.
        </li>
        <li>
          <strong>Qué conserva Anthropic.</strong> Anthropic elimina las entradas y salidas de la API en un plazo de 30 días. Si sus sistemas automáticos de seguridad marcan una solicitud como posible infracción de su política de uso, puede conservar esa entrada y salida hasta 2 años y las puntuaciones de clasificación de seguridad hasta 7 años. Anthropic no usa estos datos para entrenar sus modelos.
        </li>
        <li>
          <strong>Informar de una respuesta.</strong> Si pulsas «Informar de esta respuesta», el texto que informas, la pregunta (en Pregunta a Dulce), el idioma de la app y el tipo de texto se envían a Dulce, se guardan 90 días y se envían por correo a nuestro buzón de soporte (hola@dulceglucosa.com, entregado por Resend) para que podamos revisar la respuesta. No llevan ninguno de los datos resumidos ni ningún identificador del dispositivo, solo el mismo código seudónimo corto de los registros operativos (apartado 2.3). No se envía nada si no pulsas.
        </li>
      </ul>
      <p>
        <strong>Base jurídica:</strong> tu consentimiento (art. 6.1.a RGPD) y, como los datos son datos de salud, tu consentimiento explícito (art. 9.2.a RGPD), que la app pide antes del primer texto de IA y, para los carbohidratos e insulina registrados, por separado. Puedes retirarlo en cualquier momento desactivando los textos de IA en Ajustes. Anthropic trata los datos en Estados Unidos (apartado 8).
      </p>

      <h2 id="purpose">3. Para qué usamos tus datos</h2>
      <ul>
        <li>
          Mostrar tu glucosa en tus dispositivos y, si tú lo decides, en los de tus
          seguidores.
        </li>
        <li>Entregarte las alertas que configuras.</li>
        <li>
          Conservar el historial de tu gráfica para que tu gráfica y la de tus seguidores sean la
          misma, también después de cerrar sesión, reinstalar o cambiar de teléfono, conservar tu
          diario y compartirlo con la familia que invitaste (Dulce Pro, con tu consentimiento; apartado 2.6).
        </li>
        <li>
          Si así lo decides, estimar los carbohidratos de una comida a partir de una foto que haces
          (apartado 2.8).
        </li>
        <li>Validar tu suscripción y desbloquear las funciones Pro.</li>
        <li>
          Si guardaste un email de contacto, responder a tus consultas de soporte y escribirte sobre
          tu instalación o tu suscripción (apartado 2.7).
        </li>
        <li>Avisarte cuando Dulce esté disponible (lista de espera).</li>
        <li>Responder a las consultas enviadas mediante el formulario de contacto.</li>
        <li>Proteger el sitio del abuso (hash de IP, límite de peticiones).</li>
        <li>Entender las visitas al sitio, las derivaciones a App Store y el uso del servicio y su configuración.</li>
        <li>Cumplir obligaciones legales y responder a tus solicitudes de derechos.</li>
      </ul>

      <h2 id="legal-basis">4. Base jurídica</h2>
      <ul>
        <li>
          <strong>Consentimiento explícito</strong> (art. 9.2.a RGPD): el tratamiento de tus
          datos de salud cuando conectas tu sensor en la app y usas las funciones relacionadas
          (lecturas en directo, alertas, Actividad en directo, widgets, reloj y seguimiento
          familiar). Lo das al conectar tu sensor, después de que la app te haya explicado qué hace
          Dulce y enlazado esta política. Puedes retirarlo cuando quieras cerrando sesión en tu
          cuenta del sensor en Dulce, lo que detiene el tratamiento en el relay (salvo la recogida
          de tu historial guardado de la gráfica mientras no estás, si la aceptaste; apartado 2.6),
          usando Eliminar cuenta o escribiéndonos.
        </li>
        <li>
          <strong>Consentimiento explícito</strong> (art. 9.2.a RGPD) para el historial guardado
          de la gráfica (que incluye tu diario), la recogida mientras tienes la sesión cerrada o la app está eliminada, y
          el uso compartido del diario: se pide en la app, para cada cuenta del sensor, antes de
          empezar a guardar, y puedes retirarlo en cualquier momento en Ajustes (apartado 2.6).
        </li>
        <li>
          <strong>Contrato</strong> (art. 6.1.b RGPD): prestarte la app y las funciones a las
          que te suscribes.
        </li>
        <li>
          <strong>Consentimiento</strong> (art. 6.1.a RGPD): cuando te apuntas a la lista de
          espera o a la beta.
        </li>
        <li>
          <strong>Consentimiento</strong> (art. 6.1.a RGPD): también para la medición de
          anuncios opcional descrita en el apartado 2.2.2 (el interruptor de Meta); puedes retirarlo cuando quieras en
          Ajustes.
        </li>
        <li>
          <strong>Consentimiento</strong> (art. 6.1.a RGPD): para el email de contacto opcional
          del apartado 2.7; puedes quitarlo cuando quieras en la app.
        </li>
        <li>
          <strong>Consentimiento</strong> (art. 6.1.a RGPD) y, cuando una foto pueda revelar
          información sobre tu salud, <strong>consentimiento explícito</strong> (art. 9.2.a RGPD):
          para la estimación opcional de carbohidratos con una foto del apartado 2.8; se pide en la
          app antes de la primera foto y puedes retirarlo cuando quieras dejando de usar la función.
        </li>
        <li>
          <strong>Consentimiento</strong> (art. 6.1.a RGPD) y <strong>consentimiento explícito</strong> (art. 9.2.a RGPD): para los textos de IA opcionales del apartado 2.11, pedido en la app antes del primer texto y, para enviar tus carbohidratos e insulina registrados, por separado; puedes retirarlo en cualquier momento desactivando los textos de IA en Ajustes.
        </li>
        <li>
          <strong>Interés legítimo</strong> (art. 6.1.f RGPD): seguridad básica del sitio y
          respuesta a las consultas que nos envías mediante el formulario de contacto o por email.
          Analítica web: tu consentimiento donde nuestra Política de Cookies lo pide (en el EEE, el
          Reino Unido y Suiza, o cuando no podemos saber dónde estás) y, en otros lugares, nuestro
          interés legítimo en entender cómo se usa el sitio.
        </li>
      </ul>

      <h2 id="health">5. Datos de categoría especial (art. 9 RGPD)</h2>
      <p>
        Las lecturas de glucosa y otros datos de salud son <strong>categorías especiales</strong>{" "}
        de datos personales. Nuestro enfoque:
      </p>
      <ul>
        <li>
          Tu historial de glucosa a largo plazo, tu diario y los datos de Apple Salud o Health
          Connect se procesan y almacenan en tu dispositivo. El relay también procesa las lecturas recientes como se
          explica arriba. Si usas Dulce Pro y aceptas el historial guardado de la gráfica, tu
          historial de glucosa y tu diario también se guardan en el relay (apartado 2.6).
        </li>
        <li>
          Cuando conectas tu CGM, el relay procesa las lecturas recientes necesarias para las
          funciones en segundo plano y de seguimiento que uses; conserva una ventana breve y,
          solo para los suscriptores de Dulce Pro que lo aceptan, el historial guardado de la
          gráfica descrito en 2.6.
        </li>
        <li>
          Si usas la estimación de carbohidratos con una foto, la foto de la comida pasa por el
          relay hasta Anthropic solo para obtener la estimación, sin tus lecturas de glucosa ni
          otros datos de salud (apartado 2.8).
        </li>
        <li>
          Si usas los textos de IA, unos datos resumidos calculados en tu teléfono (y, solo con tu aceptación aparte, tus carbohidratos e insulina registrados) pasan por el relay a Anthropic únicamente para escribir el texto, sin tu nombre ni tu cuenta del sensor (apartado 2.11).
        </li>
        <li>Siempre van cifrados en tránsito (TLS).</li>
        <li>
          Se usan exclusivamente para entregar tus propios datos a tus propios dispositivos y
          a los seguidores que tú eliges — nunca para publicidad, perfiles ni reventa.
        </li>
      </ul>

      <h2 id="retention">6. Cuánto tiempo conservamos tus datos</h2>
      <ul>
        <li>
          <strong>Datos activos del relay:</strong> las lecturas recientes se sustituyen
          continuamente en una ventana corta. Los tokens de sesión del proveedor y de
          notificación se conservan mientras los necesite el dispositivo conectado y se
          eliminan al desconectarlo o darlo de baja, cerrar sesión o usar Ajustes → Eliminar cuenta.
          Excepción: mientras Dulce siga recogiendo tu historial guardado de la gráfica después de
          que cierres sesión o elimines la app (apartado 2.6), la credencial del sensor necesaria
          para ello (token de sesión de LibreLinkUp, token del sitio de Nightscout, tokens de
          acceso de Medtronic CareLink o la contraseña cifrada de Dexcom) se conserva solo para eso
          y se borra cuando termina la recogida, como muy tarde al cabo de 1 año.
        </li>
        <li>
          <strong>Historial guardado de la gráfica y diario (Dulce Pro):</strong>{" "}
          mientras tu suscripción esté activa, como máximo 1 año aproximadamente; los días más
          antiguos se eliminan automáticamente. Se borran de inmediato cuando desactivas el
          guardado, eliges «Parar y borrar» al cerrar sesión o usas Eliminar cuenta (el diario solo,
          también cuando desactivas «Guardar mi diario» mientras el uso compartido del diario
          está desactivado); se borran 90 días
          después de que tu suscripción termine o se reembolse.
        </li>
        <li>
          <strong>Email de contacto:</strong> hasta que lo quites en la app, uses Eliminar cuenta
          o nos pidas que lo borremos (apartado 2.7).
        </li>
        <li>
          <strong>Estimación de carbohidratos con una foto:</strong> Dulce no guarda la foto ni el
          resultado en sus servidores; el recuento diario de fotos se borra a los dos días.
          Anthropic borra la foto y el resultado en un plazo de 30 días, salvo en los casos
          descritos en el apartado 2.8.
        </li>
        <li>
          <strong>Textos de IA:</strong> Dulce no guarda en sus servidores los datos, tu pregunta ni el texto; el recuento diario de uso se borra a los dos días. Anthropic elimina los datos en un plazo de 30 días, salvo lo descrito en el apartado 2.11. Una respuesta que informas se conserva 90 días y se envía por correo a nuestro buzón de soporte (pueden quedar copias en nuestros sistemas de correo y en los de Resend).
        </li>
        <li>
          <strong>Relojes Garmin:</strong> las vinculaciones se conservan hasta que desvinculas el reloj, usas «Eliminar cuenta» o inicias sesión con otra cuenta del sensor (apartado 2.9). Los códigos de vinculación caducan a los 15 minutos.
        </li>
        <li>
          <strong>Extensión para Chrome:</strong> las vinculaciones se conservan hasta que quitas el ordenador, usas «Eliminar cuenta» o inicias sesión con otra cuenta del sensor (apartado 2.10). Los códigos de vinculación caducan a los 15 minutos.
        </li>
        <li>
          <strong>Copias de seguridad:</strong> los datos borrados del relay pueden permanecer
          hasta 30 días en las copias de seguridad automáticas de la base de datos de nuestro
          proveedor de alojamiento; después se sobrescriben. Solo usamos esas copias para
          recuperarnos de un fallo.
        </li>
        <li>
          <strong>Datos de la app en tu dispositivo:</strong> hasta que los borres o
          desinstales la app.
        </li>
        <li>
          <strong>Lista de espera para Android:</strong> hasta seis meses después del lanzamiento
          de Android o hasta que pidas que te eliminemos. Las altas se guardan como correos en
          nuestro buzón de soporte y se eliminan manualmente; pueden quedar copias en los sistemas
          de Resend según su configuración de conservación.
        </li>
        <li>
          <strong>Formulario de interés en la beta:</strong> durante la beta y 12 meses más.
          Estos registros también se eliminan manualmente o a petición; el hash de IP asociado
          se conserva con el registro.
        </li>
        <li>
          <strong>Mensajes de contacto:</strong> mientras atendemos tu consulta y cualquier
          seguimiento necesario. Las copias de correo pueden permanecer en nuestro buzón y en
          los sistemas de Resend según su configuración de conservación; puedes pedirnos que las
          borremos cuando no exista una obligación legal de conservarlas.
        </li>
        <li>
          <strong>Eventos de uso del relay:</strong> los registros asociados a un ID aleatorio
          de instalación se conservan hasta 45 días; las estadísticas diarias agregadas del
          servicio, hasta 400 días.
        </li>
        <li>
          <strong>Registros operativos:</strong> Cloudflare Workers Logs se borran a los 7 días.
        </li>
        <li>
          <strong>Marcador de instalación:</strong> el ID aleatorio y la fecha del primer
          registro se conservan tras borrar los datos del relay para reconocer instalaciones
          que vuelven. No tiene caducidad automática; puedes pedirnos que borremos también este
          marcador.
        </li>
      </ul>

      <h2 id="recipients">7. Con quién compartimos tus datos</h2>
      <p>
        Usamos los proveedores que se indican a continuación. Algunos tratan datos por nuestra
        cuenta bajo contrato; Abbott, Dexcom, Medtronic, Garmin, Apple y Google también prestan servicios sujetos
        a sus propias condiciones y políticas de privacidad:
      </p>
      <ul>
        <li>
          <strong>Cloudflare</strong> — aloja el relay de Dulce descrito arriba y guarda el
          historial guardado de la gráfica y el diario (apartado 2.6) y el email de
          contacto opcional (apartado 2.7), como encargado del tratamiento.
        </li>
        <li>
          <strong>DigitalOcean (DigitalOcean, LLC, Estados Unidos)</strong> — aloja el servidor de reenvío por el que nuestro relay llega al servicio estadounidense de Dexcom (apartado 2.3), como encargado del tratamiento.
        </li>
        <li>
          <strong>Anthropic (Anthropic, PBC, Estados Unidos)</strong> — proveedor de servicios de
          inteligencia artificial que estima los carbohidratos de una foto de comida cuando usas
          «Estimar carbohidratos con una foto» (apartado 2.8), como encargado del tratamiento. También escribe los textos de IA cuando los usas (apartado 2.11).
        </li>
        <li>
          <strong>Resend</strong> — entrega además a nuestro buzón de soporte una respuesta de IA que informas (apartado 2.11).
        </li>
        <li>
          <strong>Apple</strong> — notificaciones push (APNs), Live Activities, Apple Salud
          (en el dispositivo), pagos y, si usas el Llavero de iCloud, la conservación de tu clave
          de historial en tu propio Llavero de iCloud (apartado 2.6).
        </li>
        <li>
          <strong>Google Firebase</strong> — notificaciones push en Android.
        </li>
        <li>
          <strong>Google Health Connect</strong> — el almacén de datos de salud de Android; Dulce
          lo lee solo en tu dispositivo.
        </li>
        <li>
          <strong>Google Analytics 4 (Google Ireland Ltd.)</strong> — analítica web según la
          configuración regional de consentimiento descrita en la Política de Cookies.
        </li>
        <li>
          <strong>RevenueCat</strong> — validación de suscripciones (solo ID seudónimo).
        </li>
        <li>
          <strong>Meta (Meta Platforms Ireland Ltd.)</strong> — solo si activas compartir con Meta
          en la app (apartado 2.2.2).
        </li>
        <li>
          <strong>Garmin</strong> — solo si vinculas un reloj Garmin: la app Garmin Connect de tu móvil transporta los datos que pide el reloj, y Garmin guarda en tu cuenta de Garmin las actividades con la glucosa del campo de datos (apartado 2.9). Se aplica la política de privacidad de Garmin.
        </li>
        <li>
          <strong>Open Food Facts</strong> — base de datos de alimentos pública y abierta (asociación sin ánimo de lucro, Francia): solo si escaneas un código de barras, tu teléfono le envía directamente el número del código de barras (apartado 2.8). Se aplica la política de privacidad de Open Food Facts.
        </li>
        <li>
          <strong>Supabase</strong> (almacenamiento de la beta) — alojado en
          la UE (eu-west-3).
        </li>
        <li>
          <strong>Resend</strong> (entrega de los mensajes del formulario de contacto y de las
          altas en la lista de espera para Android, y sus correos de confirmación) y{" "}
          <strong>Vercel</strong> (alojamiento web y analítica web agregada).
        </li>
        <li>
          <strong>Abbott (LibreLinkUp)</strong> — tu dispositivo y nuestro relay se conectan
          al servicio de Abbott con tus credenciales/sesión para obtener tus lecturas. Esa
          conexión se rige por la política de privacidad de Abbott.
        </li>
        <li>
          <strong>Dexcom (Share)</strong> — tu dispositivo y, mientras tu CGM está conectado,
          nuestro relay se conecta a Dexcom Share mediante un ID de sesión para obtener
          lecturas. Se aplican las condiciones de privacidad de Dexcom.
        </li>
        <li>
          <strong>Medtronic (CareLink)</strong> — si conectas CareLink, tu dispositivo y nuestro relay se conectan al servicio de Medtronic mediante tokens de acceso para obtener tus lecturas. Se aplican las condiciones de privacidad de Medtronic.
        </li>
        <li>
          <strong>Nightscout</strong> — si conectas Nightscout, tu dispositivo y nuestro relay obtienen las lecturas del sitio que gestionas o eliges. Quien aloja ese sitio es responsable de él.
        </li>
      </ul>
      <p>
        Nunca vendemos, alquilamos ni cedemos tus datos a terceros con fines publicitarios o
        comerciales. Lo único relacionado con publicidad que se comparte es la medición de
        anuncios del apartado 2.2.2 (los valores agregados de SKAdNetwork de Apple y compartir con Meta, que sigue desactivado salvo que lo actives).
      </p>

      <h2 id="transfers">8. Transferencias internacionales</h2>
      <p>
        Algunos proveedores y servicios que usamos (Cloudflare, DigitalOcean, Anthropic, RevenueCat, Resend,
        Vercel, Meta, Apple y Google) pueden tratar datos en EE. UU. u otros países. Cuando el RGPD exige
        garantías para una transferencia, el mecanismo aplicable depende del proveedor y del
        servicio, y puede incluir una decisión de adecuación o las Cláusulas Contractuales Tipo
        (SCC) de la Comisión Europea. Google LLC figura como participante activo del Marco de
        Privacidad de Datos UE-EE. UU., dentro del alcance de su certificación. Escríbenos para
        consultar los detalles y obtener copia de las garantías aplicables en{" "}
        <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>.
      </p>
      <p>
        El historial guardado de la gráfica y las entradas del diario se guardan en una
        base de datos de nuestro proveedor de alojamiento Cloudflare, que puede tratar datos en la
        UE y en otros países con las garantías descritas arriba.
      </p>
      <p>
        Las fotos de comidas que envías para estimar los carbohidratos (apartado 2.8) las trata
        Anthropic en Estados Unidos conforme a su Anexo de Tratamiento de Datos (Data Processing
        Addendum), que incluye las Cláusulas Contractuales Tipo de la Comisión Europea y su anexo
        para el Reino Unido.
      </p>

      <p>
        Los datos de los textos de IA (apartado 2.11) los trata Anthropic en Estados Unidos con el mismo Anexo de Tratamiento de Datos.
      </p>

      <h2 id="rights">9. Tus derechos</h2>
      <p>Según el RGPD y sujeto a sus condiciones, tienes derecho a:</p>
      <ul>
        <li>Acceder a tus datos personales.</li>
        <li>Rectificarlos si son inexactos.</li>
        <li>Solicitar su supresión.</li>
        <li>Oponerte al tratamiento o pedir su limitación.</li>
        <li>La portabilidad de los datos que nos hayas facilitado.</li>
        <li>Retirar tu consentimiento en cualquier momento.</li>
      </ul>
      <p>
        Usa <strong>Ajustes → Eliminar cuenta</strong> en la app para borrar los datos locales y
        los registros activos del relay, incluidos tu historial guardado de la gráfica y tu
        diario; también borra la clave de historial de Dulce de tu Llavero de iCloud,
        así que Dulce empezará un historial nuevo en tus otros iPhone. También puedes desactivar
        el historial guardado de la gráfica en Ajustes, lo que borra la copia guardada de
        inmediato (lecturas y diario), y desactivar por separado «Guardar mi diario», lo que borra
        el diario guardado mientras el uso compartido del diario esté desactivado. La app no tiene un botón para exportar el historial guardado;
        escríbenos y te enviaremos una copia en un formato electrónico de uso común (por ejemplo,
        CSV). El marcador mínimo de instalación descrito arriba permanece hasta que solicites su
        borrado. Puedes ejercer cualquiera de estos derechos escribiendo a{" "}
        <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>. Como Dulce no tiene
        cuentas, incluye tu ID de soporte (en la app: Ajustes › Cuenta › ID de soporte) o el email
        de contacto que guardaste, si los tienes; si no, te pediremos otra información que nos
        permita encontrar tus datos, y solo podemos actuar sobre los datos que podamos
        identificar. Respondemos en el plazo de un mes. Si la solicitud es compleja o recibimos
        muchas solicitudes, el RGPD permite ampliarlo hasta dos meses más; te explicaremos
        cualquier ampliación durante el primer mes.
      </p>
      <p>
        Si un usuario de Dulce ha fallecido, un familiar cercano o un heredero puede pedirnos que
        borremos sus datos y detengamos cualquier recogida de su historial; le pediremos una
        prueba razonable.
      </p>
      <p>
        Si crees que nuestro tratamiento no cumple la ley, tienes derecho a presentar una
        reclamación ante la{" "}
        <a href="https://www.aepd.es" target="_blank" rel="noopener">
          Agencia Española de Protección de Datos (AEPD)
        </a>
        .
      </p>

      <h2 id="minors">10. Menores</h2>
      <p>
        Dulce no está dirigida a menores de 14 años. En Android, Dulce está pensada para adultos de 18 años o más. Un padre, madre o tutor legal puede usar
        Dulce para seguir la glucosa de un menor bajo su propia responsabilidad; en ese caso, es
        el padre, la madre o el tutor quien da o niega el consentimiento para el historial
        guardado de la gráfica y el uso compartido del diario. Si tienes entre 14 y 18 años,
        necesitas el consentimiento de tu padre, madre o tutor legal para usar Dulce (Términos de
        uso, apartado 4), y eso incluye el historial guardado de la gráfica, el uso compartido del
        diario y el email de contacto. La estimación de carbohidratos con una foto (apartado 2.8)
        está disponible para todas las personas que pueden usar Dulce según los Términos de uso,
        incluidos los usuarios de iPhone de entre 14 y 18 años que cuenten con ese
        consentimiento. Si crees que
        un menor a tu cargo nos ha facilitado datos sin tu consentimiento, contáctanos y los
        eliminaremos.
      </p>

      <h2 id="cookies">11. Cookies</h2>
      <p>
        Usamos cookies técnicas estrictamente necesarias y, con tu consentimiento donde la ley
        lo exige, cookies de Google Analytics. No usamos cookies de publicidad. Qué cookies son y
        cómo cambiar tu elección está en nuestra{" "}
        <Link href="/legal/cookies">Política de Cookies</Link>.
      </p>

      <h2 id="changes">12. Cambios en esta política</h2>
      <p>
        Si hacemos cambios sustanciales, te avisamos antes de que se apliquen: en la app (en la
        nota «Novedades» de la actualización que los trae y en un aviso que enlaza esta página) y,
        si guardaste un email de contacto, por email. Esta página muestra la fecha de la versión
        actual, un breve resumen de lo que cambia y un enlace a la versión anterior. Si un cambio
        necesita tu consentimiento, por ejemplo un nuevo uso de tus datos de salud, la app te lo
        pide primero y no pasa nada nuevo hasta que respondas; las versiones de la app que no lo
        piden siguen funcionando como antes. Los cambios en el historial guardado de la gráfica
        que te quiten algo se anuncian en la app con al menos 30 días de antelación (Términos de
        uso, apartados 8.1 y 15).
      </p>

      <h2 id="contact">13. Contacto</h2>
      <p>
        Para cualquier duda sobre esta Política de Privacidad o el tratamiento de tus datos,
        escribe a <a href="mailto:hola@dulceglucosa.com">hola@dulceglucosa.com</a>.
      </p>
    </>
  );
}
