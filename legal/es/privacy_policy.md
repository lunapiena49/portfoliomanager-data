# Política de Privacidad -- Portfolio Manager by PluriFin

**Versión**: 1.0.6
**Última actualización**: 2026-12-20
**Idioma original**: italiano (en caso de diferencias entre las versiones lingüísticas prevalece el texto italiano)

---

## 1. Responsable del tratamiento

- **Responsable**: Filippo Salemi, persona física (desarrollador independiente), que opera con la marca PluriFin
- **País**: Italia
- **Email para privacidad y para ejercer tus derechos**: `gdpr@plurifin.app`
- **Email general**: `info@plurifin.app`

No se ha designado un delegado de protección de datos (DPO): el responsable es una persona física y la actividad no entra en los supuestos del art. 37 del Reglamento (UE) 2016/679 ("RGPD").

Esta política se refiere a la app Portfolio Manager, a su versión web (`plurifin.app/app/`) y al sitio `plurifin.app`.

## 2. Resumen

- Los datos de tu cartera (carteras, posiciones, objetivos, ajustes) se guardan en tu dispositivo. En la app de Android están cifrados; en la versión web permanecen en el navegador sin cifrar.
- PluriFin no tiene un servidor que reciba tus datos: la app no requiere cuenta y no envía nada a PluriFin.
- Algunas conexiones se producen automáticamente y no contienen los datos de tu cartera: la descarga de datos de mercado públicos y, en Android, las consultas a Google Play sobre planes y compras (secciones 4.1 y 4.2).
- Otros datos salen del dispositivo solo si activas una función que los necesita: el análisis con inteligencia artificial con tu clave de Gemini, los precios con tu clave de EODHD o FMP, el diagnóstico de fallos (secciones 4.3, 4.4 y 4.5).
- La app no contiene publicidad ni herramientas de análisis de uso (analytics), y PluriFin no vende datos.
- Puedes ver, exportar y borrar tus datos desde la app, con los límites descritos en las secciones 6 y 7.

## 3. Datos guardados en el dispositivo

### 3.1 Qué se guarda

- **Carteras y posiciones**: los datos que introduces o importas de los extractos del bróker, por ejemplo nombre e identificador de la cuenta, valores (ticker y nombre), cantidades, precios, divisas, costes y resultados; si el extracto importado los contiene, también los datos del perfil del inversor (por ejemplo nombre, tipo de cuenta, edad, objetivos, patrimonio estimado).
- **Objetivos**: título, importe, plazo y aportaciones.
- **Ajustes**: idioma, divisa, tema, objetivos de reequilibrio, la última pantalla abierta (para volver a ella si reabres la app en menos de 10 minutos) y otras preferencias.
- **Registro de consentimientos** (sección 3.3) y **estado de la prueba y de las compras** (sección 3.4).
- **Claves API** que introduces para Gemini y para los proveedores de datos de mercado.
- **Datos de mercado públicos** descargados (sección 4.1), en una carpeta de caché; en la versión web la app no los guarda.
- **Indicadores técnicos**, guardados sin cifrar en las preferencias del sistema reservadas a la app (SharedPreferences) y sin datos de tu cartera: el idioma elegido (que la biblioteca de traducciones, easy_localization, también guarda ahí), si completaste la presentación inicial y viste las pantallas informativas, tu elección sobre el diagnóstico de fallos, los contadores usados para la solicitud de valoración (número de importaciones, número de posiciones introducidas a mano, fecha de la última solicitud; sección 4.2), el estado del aviso de actualización de esta política (sección 11), si confirmaste el aviso sobre la comprobación del dispositivo (sección 8), los indicadores de las migraciones internas ya realizadas y dos indicadores que recuerdan un restablecimiento de los datos locales iniciado y una parte dañada eliminada (sección 7), que la app, salvo la versión web, copia también en un pequeño archivo de su propia memoria.
- **Informes de fallos** pendientes de envío, si se han generado (sección 4.5).

Cuando importas un extracto (CSV o PDF), el archivo se lee en el dispositivo: la app guarda los datos extraídos, no una copia del archivo. La posible copia temporal creada para leerlo se elimina justo después de la lectura.

### 3.2 Cómo se protegen

- En la app de Android, las carteras, los objetivos, los ajustes, el registro de consentimientos y el estado de la prueba y de las compras se guardan en una base de datos local (Hive) cifrada con AES-256 (CBC).
- La clave de cifrado (32 bytes) se genera en el dispositivo y se guarda en el almacenamiento seguro del sistema operativo (en Android, protegido por Android Keystore). Nunca se envía fuera del dispositivo.
- La integridad de cada registro se comprueba con el control CRC32 de Hive: sirve para detectar datos dañados o una clave incorrecta y no es una firma criptográfica.
- Las claves API se guardan en el mismo almacenamiento seguro del sistema operativo, nunca en la base de datos.
- Los indicadores técnicos y los datos de mercado descargados se guardan sin cifrar y no contienen los datos de tu cartera.
- El archivo de exportación (sección 6) contiene los datos de tu cartera y no está cifrado. La app no lo conserva: lo guardas tú, donde elijas.
- En la versión web todos los datos, incluidas las claves API que introduces, permanecen en el almacenamiento del navegador (IndexedDB y localStorage) sin el cifrado de la app de Android.

### 3.3 Registro de consentimientos

Cuando aceptas un documento legal en la app, la app registra en el dispositivo el documento, la versión, la fecha y la hora (UTC) y, para los documentos incluidos en la app, una huella SHA-256 del texto exacto que se te mostró en tu idioma. El registro sirve para demostrar el consentimiento (art. 7.1 RGPD); base jurídica: cumplimiento de una obligación legal (art. 6.1.c RGPD). La función «Borrar Todos los Datos» no lo elimina (sección 7).

### 3.4 Prueba gratuita y compras (Android)

- En el primer inicio la app activa una prueba gratuita de 7 días. Para gestionarla genera en el dispositivo un valor aleatorio y obtiene de él un identificador (una huella SHA-256), que guarda en el dispositivo junto con las fechas de inicio y fin de la prueba. El identificador no deriva de identificadores del dispositivo o de la cuenta y no se envía a nadie.
- Las compras se realizan a través de Google Play. La app recibe de Google Play el resultado de las compras de sus propios planes y guarda en el dispositivo el plan activo y sus fechas; no recibe los datos de pago. La app no envía el recibo de compra ni otros datos de la compra a servidores de PluriFin: el recibo vuelve solo a Google Play, que lo usa para confirmar la compra.
- En la versión web la prueba y las compras no están disponibles.

## 4. Datos que salen del dispositivo

### 4.1 Datos de mercado públicos (automático)

Cuando la app se inicia (también la primera vez, antes de la presentación inicial) y cuando carga o actualiza los datos de mercado, descarga los archivos públicos `top_movers.json` y `prices_index.json`, publicados por PluriFin en GitHub Pages y, para el dominio `plurifin.app`, distribuidos a través de Cloudflare. Al inicio descarga siempre `top_movers.json` y, si no lo ha hecho ese día, también `prices_index.json`; sin una clave de EODHD o FMP vuelve a descargar `prices_index.json` cuando actualiza los precios de tus posiciones, según la frecuencia de actualización elegida o cuando pulsas Actualizar. La solicitud no contiene los datos de tu cartera: quien aloja los archivos recibe solo los datos técnicos de la conexión (por ejemplo dirección IP, fecha y hora, tipo de cliente). Si no has introducido una clave de EODHD o FMP, los precios de tus posiciones se buscan en el archivo descargado, en el dispositivo. Base jurídica: interés legítimo en ofrecer datos de mercado actualizados (art. 6.1.f RGPD).

### 4.2 Google Play (solo Android)

- En cada inicio la app pregunta a Google Play, a través de la app Play Store del dispositivo, los precios de sus planes y, si no tienes un plan de pago activo, si tienes compras que restaurar. Cuando compras un plan, el pago lo gestiona íntegramente Google Play.
- Como desarrollador, PluriFin puede ver en Google Play Console la información de los pedidos que Google pone a su disposición (por ejemplo número de pedido, producto y fecha) y la usa solo para gestionar compras, reembolsos y solicitudes de asistencia.
- Tras algunas importaciones o posiciones introducidas, o algunos días después de una compra, la app puede pedirte que la valores con la ventana de reseñas de Google Play, como máximo una vez cada 90 días. «Borrar Todos los Datos» borra también la fecha de la última solicitud: tras el borrado la ventana puede volver antes de los 90 días. Lo que escribas allí lo gestiona Google Play.
- Base jurídica: ejecución del contrato (art. 6.1.b RGPD). Los tratamientos realizados por Google Play se rigen por la política de privacidad de Google.

### 4.3 Análisis con inteligencia artificial (Gemini, opcional)

Solo funciona si introduces en Ajustes tu propia clave API de Google Gemini y no está disponible en la versión web. Cuando pides un análisis o escribes en el chat, la app envía directamente a Google (API de Gemini), con tu clave:

- para el análisis: un resumen de la cartera (nombre e identificador de la cuenta tal como aparecen en la app, divisa base, valor, coste, resultado y número de posiciones) y las secciones que elijas entre posiciones principales (hasta 50: ticker, nombre, tipo, sector, cantidad, precio, valor, coste, resultado), asignaciones por sector, tipo de instrumento, región y divisa, índices de concentración, estadísticas de la cuenta, rentabilidades históricas y perfil del inversor (nombre, tipo de cuenta, edad, objetivos, patrimonio estimado);
- para el chat: nombre de la cuenta, divisa base, valor y resultado totales, número de posiciones y las 10 posiciones de mayor valor (ticker, valor y resultado porcentual), junto con los mensajes de la conversación en curso;
- tu pregunta o solicitud.

Antes de enviar un análisis puedes abrir la vista previa exacta del texto que se enviará. La verificación de la clave desde Ajustes envía a Google solo una solicitud de prueba, sin datos de la cartera. La solicitud va de tu dispositivo a Google sin pasar por PluriFin, que no la recibe ni la guarda; se aplican los [términos de la API de Gemini](https://ai.google.dev/terms) que aceptaste con Google. Si eliminas la clave, desde ese momento no se envía ninguna solicitud. Base jurídica: ejecución del contrato, a petición tuya (art. 6.1.b RGPD).

### 4.4 Precios de EODHD o FMP (opcional)

Si introduces una clave API de EODHD o de Financial Modeling Prep (FMP), cuando la app carga o actualiza los datos de mercado (por ejemplo al abrir la pantalla principal) envía directamente al proveedor, con tu clave, los tickers de tus posiciones para obtener sus precios; con una clave de FMP también puede pedir precios y variaciones de los valores que aparecen en las listas de mercado. Si tienes ambas claves, para los precios de las posiciones se usa EODHD. No se envía ningún otro dato de la cartera y la solicitud no pasa por PluriFin. Base jurídica: ejecución del contrato, a petición tuya (art. 6.1.b RGPD).

### 4.5 Diagnóstico de fallos (opcional, solo Android)

- El interruptor «Diagnóstico anónimo de fallos» (Ajustes > Privacidad) está apagado hasta que tú lo enciendas.
- Cuando se produce un error inesperado, o un error de arranque que la app gestionó por sí misma (por ejemplo el almacenamiento local que no se pudo abrir), el SDK Firebase Crashlytics de Google prepara un informe y lo guarda en el dispositivo, incluso con el interruptor apagado.
- Con el interruptor apagado no se envía nada. Cuando lo enciendes, la app empieza a enviar a Google los informes guardados hasta ese momento y, desde entonces, los nuevos. Cuando lo apagas, el envío se detiene y los informes no enviados permanecen en el dispositivo; se eliminan si desinstalas la app o borras sus datos desde los ajustes del sistema.
- Según la documentación de Google, un informe contiene: la traza del error (ofuscada en las versiones publicadas), el tipo y el mensaje del error, fecha y hora, identificador y versión de la app, sistema operativo y versión, modelo del dispositivo, arquitectura del procesador, memoria y espacio disponibles, algunos estados del dispositivo (por ejemplo orientación de la pantalla, app en primer o segundo plano, dispositivo con root) e identificadores aleatorios de la instalación, entre ellos el Firebase installation ID.
- La app no añade a los informes los datos de tu cartera, las claves API ni el contenido de las conversaciones con la IA.
- Google trata los informes por cuenta de PluriFin y, según su documentación, los conserva 90 días antes de iniciar su eliminación. Base jurídica: tu consentimiento (art. 6.1.a RGPD), que puedes retirar en cualquier momento apagando el interruptor.
- En iOS, en los ordenadores y en la versión web el diagnóstico no está activo.

### 4.6 Versión web

- La versión web funciona en el navegador: los datos permanecen en el almacenamiento del navegador (sección 3.2) y no incluye el análisis con IA, la importación, los objetivos, la prueba ni las compras.
- Para funcionar, el navegador descarga el motor gráfico de Flutter del mismo dominio `plurifin.app` y, de los servidores de Google, algunas fuentes no incluidas en la app (`fonts.gstatic.com`): Google recibe los datos técnicos de la conexión (por ejemplo dirección IP y tipo de navegador).
- Las páginas de la versión web las sirve GitHub Pages a través de Cloudflare (sección 10).
- Si introduces una clave de EODHD o FMP, se aplican las reglas de la sección 4.4.

### 4.7 Claves de otros proveedores

En Ajustes también puedes guardar claves para Alpha Vantage, Twelve Data, Finnhub, Polygon.io, Marketstack, Tiingo y Nasdaq Data Link, y aparece Stooq, que no necesita clave. En esta versión la app no usa estos proveedores: no les envía ningún dato y las claves permanecen en el dispositivo.

## 5. Destinatarios y transferencias fuera de la Unión Europea

Los únicos sujetos que pueden recibir datos a través de la app o del sitio son:

- **Google**: Google Play (sección 4.2), la API de Gemini si la usas con tu clave (sección 4.3), Firebase Crashlytics si activas el diagnóstico (sección 4.5), los servidores de fuentes `fonts.gstatic.com` para la versión web (sección 4.6) y, en algunos dispositivos Android, el servicio con el que el sistema operativo obtiene sus propias claves de atestación (sección 8). [Política de privacidad de Google](https://policies.google.com/privacy)
- **EODHD** y **Financial Modeling Prep (FMP)**, solo si introduces su clave (sección 4.4). [Política de privacidad de EODHD](https://eodhd.com/financial-academy/privacy-policy/), [política de privacidad de FMP](https://site.financialmodelingprep.com/privacy-policy)
- **GitHub, Inc.** (GitHub Pages), que aloja el sitio, la versión web y los archivos de datos de mercado y recibe los datos técnicos de las conexiones. [Declaración de privacidad de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare, Inc.**, que distribuye el dominio `plurifin.app` y recibe los datos técnicos de las conexiones y, en caso de errores de conexión, los informes que le envía el navegador. [Política de privacidad de Cloudflare](https://www.cloudflare.com/privacypolicy/)

Cuando usas tu propia clave para Gemini, EODHD o FMP, la solicitud sale de tu dispositivo y la relación es entre tú y el proveedor, en las condiciones que aceptaste con él: PluriFin no ve la solicitud.

Google, GitHub y Cloudflare tienen su sede en Estados Unidos. Las transferencias se basan en el Marco de Privacidad de Datos UE-EE. UU. para las empresas adheridas (la lista es pública en [dataprivacyframework.gov](https://www.dataprivacyframework.gov/list)) o en las cláusulas contractuales tipo de la Comisión Europea. Para EODHD y FMP se aplican las condiciones que aceptaste con ellos. Si no activas las funciones opcionales, del dispositivo solo salen los datos técnicos de las conexiones descritas en las secciones 4.1, 4.2 y 4.6, además de la posible solicitud de claves del sistema operativo descrita en la sección 8.

## 6. Tus derechos

Tienes derecho de acceso, rectificación, supresión, limitación, portabilidad y oposición (arts. 15-22 RGPD), a retirar en cualquier momento tu consentimiento sin que ello afecte al tratamiento ya realizado y a presentar una reclamación ante una autoridad de control: en Italia el [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/), o la autoridad del país donde vives.

Como los datos están en tu dispositivo, la mayoría de los derechos se ejercen directamente en la app:

- **Acceso y rectificación**: ves y modificas carteras, posiciones y objetivos en la app.
- **Exportación**: Ajustes > Gestión de Datos > «Exportar Datos», o Ajustes > Acerca de > Documentos legales > «Exportar mis datos (RGPD)», crea un archivo JSON con carteras y posiciones, objetivos, ajustes (sin claves API), el registro de consentimientos y el estado de la prueba y de las compras. Antes de crearlo, la app te avisa de que el archivo no está cifrado y te pide confirmación; después eliges dónde guardarlo con la ventana de guardado del sistema (en Android, por ejemplo, la carpeta Descargas). En la versión web el navegador lo descarga como cualquier otra descarga. La app no conserva copias del archivo.
- **Supresión**: Ajustes > Gestión de Datos > «Borrar Todos los Datos» (sección 7), o desinstalar la app.
- **Retirada del consentimiento al diagnóstico de fallos**: apaga el interruptor (sección 4.5).
- **Limitación y oposición**: no actives, o desactiva, las funciones opcionales, eliminando la clave o apagando el interruptor.

Para todo lo demás escribe a `gdpr@plurifin.app`. Respondemos en el plazo de un mes desde la recepción (art. 12.3 RGPD), en el idioma de la solicitud. PluriFin no guarda copias de los datos de tu dispositivo.

## 7. Conservación y supresión

- Los datos del dispositivo permanecen hasta que los borras (el elemento concreto, o con «Borrar Todos los Datos») o desinstalas la app. La excepción es una parte dañada que la app ya no puede leer: para abrir el resto, la app puede eliminarla, con un aviso en la app de Android y sin aviso en la versión web.
- «Borrar Todos los Datos» apaga el diagnóstico de fallos (sección 4.5) y elimina carteras, objetivos, ajustes, claves API guardadas, indicadores técnicos, las copias de exportaciones que las versiones anteriores dejaron en la memoria de la app y los archivos temporales de importación y exportación. No elimina el registro de consentimientos, el estado de la prueba y de las compras, los datos de mercado públicos descargados ni los informes de fallos pendientes de envío.
- Si la app no puede abrir los datos guardados en el dispositivo, la pantalla «Datos locales no accesibles» ofrece «Empezar de cero y borrar los datos locales»: tras tu confirmación elimina carteras, objetivos, ajustes, el registro de consentimientos y el estado de la prueba y de las compras y, en la app de Android, también la clave de cifrado. Las claves API guardadas, los indicadores técnicos, los datos de mercado públicos descargados y los informes de fallos pendientes de envío permanecen en el dispositivo.
- Los archivos que exportaste (sección 6) permanecen donde los guardaste: la app no los conserva ni los elimina, ni con «Borrar Todos los Datos» ni al desinstalarla.
- En la app de Android, todo lo que guarda la app se elimina al desinstalarla o al borrar sus datos desde los ajustes del sistema; en la versión web, al borrar los datos del sitio en el navegador.
- Los informes de fallos enviados los conserva Google durante 90 días (sección 4.5).
- En los proveedores que usas con tu clave (Google Gemini, EODHD, FMP), la conservación se rige por sus condiciones.
- Si nos escribes, conservamos el mensaje y tu dirección durante el tiempo necesario para gestionar la solicitud y demostrar que la hemos gestionado.

## 8. Seguridad

- Cifrado AES-256 de los datos locales en la app de Android, con la clave en el almacenamiento seguro del sistema operativo (sección 3.2).
- Conexiones cifradas: las direcciones configuradas en la app para los datos de mercado, Gemini, EODHD y FMP son todas direcciones HTTPS. En la app de Android la configuración de seguridad de red también desactiva el tráfico sin cifrar, pero solo para los componentes de red del sistema que la aplican: las conexiones que la app abre con su propio código, incluidas las que se acaban de enumerar, no pasan por ella y se basan en las direcciones HTTPS.
- En Android, las capturas y la grabación de pantalla están bloqueadas (FLAG_SECURE) en las pantallas con datos de la cartera: la pantalla principal con las pestañas Cartera, Mercado, Reequilibrio y Objetivos, el detalle, la introducción y la edición de posiciones, la importación, la creación de la cartera, el análisis con IA y el chat.
- La copia de seguridad automática de Android está desactivada (`android:allowBackup="false"`): los datos de la app no se incluyen en las copias de seguridad de Google Drive.
- Comprobación del dispositivo: en Android e iOS, en cada inicio, la app busca en el dispositivo algunos indicios de un sistema modificado (root o jailbreak), por ejemplo la presencia de apps que conceden permisos de root. Si los encuentra, muestra al iniciarse un aviso, que vuelve a aparecer hasta que lo confirmas con su botón, y un aviso permanente en la parte superior de Ajustes; si una comprobación posterior ya no encuentra indicios y luego los vuelve a encontrar, el aviso al iniciarse regresa. No bloquea ninguna función y el resultado no se envía a nadie.
- Bootloader: en Android, cuando abres Ajustes, la app comprueba en el dispositivo si el bootloader está desbloqueado. Para saberlo, crea en Android Keystore una clave temporal, lee su certificado de atestación y la elimina enseguida. Si el bootloader está desbloqueado y el sistema no parece modificado, en la parte superior de Ajustes aparece un aviso más leve; no hay avisos al iniciarse y no se bloquea ninguna función. El resultado permanece en memoria mientras la app está abierta: no se guarda ni se envía. En algunos dispositivos, para crear el certificado, el sistema operativo puede conectarse a los servidores de Google para obtener sus propias claves de atestación (aprovisionamiento remoto de claves, RKP): es una función del sistema operativo gestionada por Google, a la que la app no añade datos.
- En la versión web estas comprobaciones no se realizan.
- Las versiones de Android publicadas se compilan con ofuscación del código Dart.
- La app no escribe archivos de registro con tus datos.
- Ninguna medida es infalible: en un dispositivo comprometido la protección de los datos locales es menor.

## 9. Menores

La app no está destinada a menores de 18 años y PluriFin no recoge conscientemente datos de menores. Si un padre, una madre o un tutor cree que un menor nos ha facilitado datos, puede escribir a `gdpr@plurifin.app`.

## 10. Cookies y sitio web

- La app de Android no usa cookies.
- El sitio `plurifin.app` y la versión web están alojados en GitHub Pages y se distribuyen a través de Cloudflare. Las páginas no instalan cookies ni contienen herramientas de análisis o de publicidad. GitHub y Cloudflare tratan los datos técnicos de las conexiones (por ejemplo la dirección IP) para prestar y proteger el servicio, según sus políticas de privacidad (sección 5).
- La versión web guarda los datos en el almacenamiento del navegador (sección 3.2), no en cookies.
- El sitio no tiene formularios de registro: sus contactos son direcciones de correo electrónico (sección 12). Si nos escribes, se aplica lo indicado en la sección 7.

## 11. Cambios en esta política

- Cuando cambiamos esta política de forma sustancial aumentamos el número de versión indicado arriba.
- En el primer inicio tras la actualización de la app que contiene la nueva versión, la app te lleva de nuevo a la presentación inicial: para continuar debes aceptar la nueva versión en el último paso. Hasta que la aceptes, la app se queda en la presentación inicial.
- Después de que la aceptes, durante 30 días la pestaña Cartera de la pantalla principal muestra un aviso que indica la nueva versión y abre el texto. Puedes cerrarlo con «Cerrar»; si no, desaparece por sí solo al cumplirse los 30 días. El aviso solo aparece si habías aceptado una versión anterior; si usas «Borrar Todos los Datos», un aviso ya cerrado puede volver a aparecer hasta que se cumplan los 30 días.
- La versión vigente está publicada en la app y en el sitio `plurifin.app`. Las versiones anteriores están disponibles previa solicitud a `gdpr@plurifin.app`.

## 12. Contactos

- Privacidad y ejercicio de derechos: `gdpr@plurifin.app`
- Privacidad y seguridad: `privacy@plurifin.app`
- Asistencia: `support@plurifin.app`
- Cuestiones legales: `legal@plurifin.app`
- Contacto general: `info@plurifin.app`

## 13. Ley aplicable

Esta política se rige por el Reglamento (UE) 2016/679 (RGPD) y por la ley italiana. Para las controversias es competente el fuero del consumidor según el D.Lgs. 206/2005 italiano (Código de consumo). Quedan a salvo las normas más favorables al consumidor del país donde resides y tu derecho a dirigirte a la autoridad de control de tu país.

En caso de discrepancia entre las versiones lingüísticas del presente documento, prevalece el texto italiano.
