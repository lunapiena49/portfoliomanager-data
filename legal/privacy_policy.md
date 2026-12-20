# Privacy Policy -- Portfolio Manager by PluriFin

**Versione**: 1.0.6
**Ultimo aggiornamento**: 2026-12-20
**Lingua originale**: italiano (in caso di differenze tra le versioni linguistiche prevale il testo italiano)

---

## 1. Titolare del trattamento

- **Titolare**: Filippo Salemi, persona fisica (sviluppatore indipendente), che opera con il marchio PluriFin
- **Paese**: Italia
- **Email per la privacy e per l'esercizio dei diritti**: `gdpr@plurifin.app`
- **Email generale**: `info@plurifin.app`

Non è designato un responsabile della protezione dei dati (DPO): il titolare è una persona fisica e l'attività non rientra nei casi previsti dall'art. 37 del Regolamento (UE) 2016/679 ("GDPR").

Questa informativa riguarda l'app Portfolio Manager, la sua versione web (`plurifin.app/app/`) e il sito `plurifin.app`.

## 2. In sintesi

- I dati del tuo portafoglio (portafogli, posizioni, obiettivi, impostazioni) sono conservati sul tuo dispositivo. Nell'app Android sono cifrati; nella versione web restano nel browser senza cifratura.
- PluriFin non ha un server che riceve i tuoi dati: l'app non richiede un account e non invia nulla a PluriFin.
- Alcuni collegamenti avvengono in automatico e non contengono i dati del tuo portafoglio: il download dei dati di mercato pubblici e, su Android, le richieste a Google Play sui piani e sugli acquisti (sezioni 4.1 e 4.2).
- Altri dati escono dal dispositivo solo se attivi una funzione che li richiede: l'analisi con l'intelligenza artificiale con la tua chiave Gemini, i prezzi con la tua chiave EODHD o FMP, la diagnostica dei crash (sezioni 4.3, 4.4 e 4.5).
- L'app non contiene pubblicità né strumenti di analisi dell'uso (analytics) e PluriFin non vende dati.
- Puoi vedere, esportare e cancellare i tuoi dati dall'app, con i limiti descritti nelle sezioni 6 e 7.

## 3. Dati conservati sul dispositivo

### 3.1 Cosa viene conservato

- **Portafogli e posizioni**: i dati che inserisci o importi dagli estratti del broker, per esempio nome e identificativo del conto, titoli (ticker e nome), quantità, prezzi, valute, costi e risultati; se l'estratto importato li contiene, anche i dati del profilo dell'investitore (per esempio nome, tipo di conto, età, obiettivi, patrimonio stimato).
- **Obiettivi**: titolo, importo, scadenza e contributi.
- **Impostazioni**: lingua, valuta, tema, obiettivi di ribilanciamento, l'ultima schermata aperta (per riprenderla se riapri l'app entro 10 minuti) e altre preferenze.
- **Registro dei consensi** (sezione 3.3) e **stato della prova e degli acquisti** (sezione 3.4).
- **Chiavi API** che inserisci per Gemini e per i fornitori di dati di mercato.
- **Dati di mercato pubblici** scaricati (sezione 4.1), in una cartella di cache; nella versione web l'app non li salva.
- **Indicatori tecnici**, salvati senza cifratura nelle preferenze di sistema riservate all'app (SharedPreferences) e senza dati del tuo portafoglio: la lingua scelta (che la libreria delle traduzioni, easy_localization, salva anche qui), se hai completato la presentazione iniziale e visto le schermate informative, la tua scelta sulla diagnostica dei crash, i contatori usati per la richiesta di valutazione (numero di importazioni, numero di posizioni inserite a mano, data dell'ultima richiesta; sezione 4.2), lo stato dell'avviso di aggiornamento di questa informativa (sezione 11), se hai confermato l'avviso sul controllo del dispositivo (sezione 8), gli indicatori delle migrazioni interne già eseguite e due indicatori che ricordano un ripristino dei dati locali avviato e una parte danneggiata rimossa (sezione 7), che l'app, tranne la versione web, copia anche in un piccolo file nella propria memoria.
- **Rapporti di crash** in attesa di invio, se ne sono stati prodotti (sezione 4.5).

Quando importi un estratto (CSV o PDF), il file viene letto sul dispositivo: l'app conserva i dati estratti, non una copia del file. L'eventuale copia temporanea creata per leggerlo viene eliminata subito dopo la lettura.

### 3.2 Come sono protetti

- Nell'app Android portafogli, obiettivi, impostazioni, registro dei consensi e stato della prova e degli acquisti sono salvati in un database locale (Hive) cifrato con AES-256 (CBC).
- La chiave di cifratura (32 byte) è generata sul dispositivo e custodita nell'archivio sicuro del sistema operativo (su Android, protetto dall'Android Keystore). Non viene mai inviata fuori dal dispositivo.
- L'integrità di ogni record è verificata con il controllo CRC32 previsto da Hive: serve a riconoscere dati danneggiati o una chiave errata e non è una firma crittografica.
- Le chiavi API sono salvate nello stesso archivio sicuro del sistema operativo, mai nel database.
- Gli indicatori tecnici e i dati di mercato scaricati sono salvati senza cifratura e non contengono i dati del tuo portafoglio.
- Il file di esportazione (sezione 6) contiene i dati del tuo portafoglio e non è cifrato. L'app non lo conserva: lo salvi tu, dove scegli.
- Nella versione web tutti i dati, comprese le chiavi API che inserisci, restano nell'archivio del browser (IndexedDB e localStorage) senza la cifratura dell'app Android.

### 3.3 Registro dei consensi

Quando accetti un documento legale nell'app, l'app registra sul dispositivo il documento, la versione, la data e l'ora (UTC) e, per i documenti inclusi nell'app, un'impronta SHA-256 del testo esatto che ti è stato mostrato nella tua lingua. Il registro serve a dimostrare il consenso (art. 7.1 GDPR); base giuridica: adempimento di un obbligo legale (art. 6.1.c GDPR). La funzione «Cancella Tutti i Dati» non lo elimina (sezione 7).

### 3.4 Prova gratuita e acquisti (Android)

- Al primo avvio l'app attiva una prova gratuita di 7 giorni. Per gestirla genera sul dispositivo un valore casuale e ne ricava un identificativo (un'impronta SHA-256), che conserva sul dispositivo insieme alle date di inizio e di fine della prova. L'identificativo non deriva da identificativi del dispositivo o dell'account e non viene inviato a nessuno.
- Gli acquisti avvengono tramite Google Play. L'app riceve da Google Play l'esito degli acquisti dei propri piani e conserva sul dispositivo il piano attivo e le relative date; non riceve i dati di pagamento. L'app non invia la ricevuta d'acquisto né altri dati dell'acquisto a server di PluriFin: la ricevuta torna solo a Google Play, che la usa per confermare l'acquisto.
- Nella versione web la prova e gli acquisti non sono disponibili.

## 4. Dati che escono dal dispositivo

### 4.1 Dati di mercato pubblici (automatico)

Quando l'app si avvia (anche la prima volta, prima della presentazione iniziale) e quando carica o aggiorna i dati di mercato, scarica i file pubblici `top_movers.json` e `prices_index.json`, pubblicati da PluriFin su GitHub Pages e, per il dominio `plurifin.app`, distribuiti tramite Cloudflare. All'avvio scarica sempre `top_movers.json` e, se non l'ha già fatto quel giorno, anche `prices_index.json`; senza una chiave EODHD o FMP scarica di nuovo `prices_index.json` quando aggiorna i prezzi delle posizioni, secondo la frequenza di aggiornamento scelta o quando tocchi Aggiorna. La richiesta non contiene i dati del tuo portafoglio: chi ospita i file riceve solo i dati tecnici della connessione (per esempio indirizzo IP, data e ora, tipo di client). Se non hai inserito una chiave EODHD o FMP, i prezzi delle tue posizioni vengono cercati nel file scaricato, sul dispositivo. Base giuridica: legittimo interesse a fornire dati di mercato aggiornati (art. 6.1.f GDPR).

### 4.2 Google Play (solo Android)

- A ogni avvio l'app chiede a Google Play, tramite l'app Play Store del dispositivo, i prezzi dei propri piani e, se non hai un piano a pagamento attivo, se hai acquisti da ripristinare. Quando acquisti un piano, il pagamento è gestito interamente da Google Play.
- Come sviluppatore, PluriFin può vedere nella Google Play Console le informazioni sugli ordini che Google mette a disposizione (per esempio numero d'ordine, prodotto e data) e le usa solo per gestire acquisti, rimborsi e richieste di assistenza.
- Dopo alcune importazioni o posizioni inserite, oppure alcuni giorni dopo un acquisto, l'app può chiederti di valutarla con la finestra di recensione di Google Play, al massimo una volta ogni 90 giorni. «Cancella Tutti i Dati» cancella anche la data dell'ultima richiesta: dopo la cancellazione la finestra può tornare prima dei 90 giorni. Ciò che scrivi lì è gestito da Google Play.
- Base giuridica: esecuzione del contratto (art. 6.1.b GDPR). I trattamenti svolti da Google Play sono regolati dall'informativa di Google.

### 4.3 Analisi con l'intelligenza artificiale (Gemini, facoltativa)

Funziona solo se inserisci nelle Impostazioni la tua chiave API di Google Gemini e non è disponibile nella versione web. Quando chiedi un'analisi o scrivi nella chat, l'app invia direttamente a Google (API Gemini), con la tua chiave:

- per l'analisi: un riepilogo del portafoglio (nome e identificativo del conto come appaiono nell'app, valuta di base, valore, costo, risultato e numero di posizioni) e le sezioni che scegli tra posizioni principali (fino a 50: ticker, nome, tipo, settore, quantità, prezzo, valore, costo, risultato), allocazioni per settore, tipo di strumento, area geografica e valuta, indici di concentrazione, statistiche del conto, rendimenti storici e profilo dell'investitore (nome, tipo di conto, età, obiettivi, patrimonio stimato);
- per la chat: nome del conto, valuta di base, valore e risultato complessivi, numero di posizioni e le 10 posizioni di valore maggiore (ticker, valore e risultato percentuale), insieme ai messaggi della conversazione in corso;
- la tua domanda o richiesta.

Prima di inviare un'analisi puoi aprire l'anteprima esatta del testo che verrà inviato. La verifica della chiave dalle Impostazioni invia a Google solo una richiesta di prova, senza dati del portafoglio. La richiesta va dal tuo dispositivo a Google senza passare da PluriFin, che non la riceve né la conserva; si applicano i [termini dell'API Gemini](https://ai.google.dev/terms) che hai accettato con Google. Se rimuovi la chiave, da quel momento non viene inviata alcuna richiesta. Base giuridica: esecuzione del contratto, su tua richiesta (art. 6.1.b GDPR).

### 4.4 Prezzi da EODHD o FMP (facoltativo)

Se inserisci una chiave API di EODHD o di Financial Modeling Prep (FMP), quando l'app carica o aggiorna i dati di mercato (per esempio all'apertura della schermata principale) invia direttamente al fornitore, con la tua chiave, i ticker delle tue posizioni per ottenerne i prezzi; con una chiave FMP può chiedere anche prezzi e variazioni dei titoli presenti negli elenchi di mercato. Se hai entrambe le chiavi, per i prezzi delle posizioni viene usato EODHD. Non viene inviato nessun altro dato del portafoglio e la richiesta non passa da PluriFin. Base giuridica: esecuzione del contratto, su tua richiesta (art. 6.1.b GDPR).

### 4.5 Diagnostica dei crash (facoltativa, solo Android)

- L'interruttore «Diagnostica crash anonima» (Impostazioni > Privacy) è spento finché non lo accendi tu.
- Quando si verifica un errore imprevisto, o un errore di avvio che l'app ha gestito da sola (per esempio l'archivio locale che non si è potuto aprire), l'SDK Firebase Crashlytics di Google prepara un rapporto e lo conserva sul dispositivo, anche con l'interruttore spento.
- Con l'interruttore spento non viene inviato nulla. Quando lo accendi, l'app avvia l'invio a Google dei rapporti conservati fino a quel momento e, da allora, di quelli nuovi. Quando lo spegni l'invio si ferma e i rapporti non inviati restano sul dispositivo; vengono eliminati se disinstalli l'app o ne cancelli i dati dalle impostazioni di sistema.
- Secondo la documentazione di Google un rapporto contiene: la traccia dell'errore (offuscata nelle versioni pubblicate), il tipo e il messaggio dell'errore, data e ora, identificativo e versione dell'app, sistema operativo e versione, modello del dispositivo, architettura del processore, memoria e spazio disponibili, alcuni stati del dispositivo (per esempio orientamento dello schermo, app in primo piano o in background, dispositivo sottoposto a root) e identificativi casuali dell'installazione, tra cui il Firebase installation ID.
- L'app non aggiunge ai rapporti i dati del tuo portafoglio, le chiavi API o i contenuti delle conversazioni con l'AI.
- Google tratta i rapporti per conto di PluriFin e, secondo la sua documentazione, li conserva per 90 giorni prima di avviarne la cancellazione. Base giuridica: il tuo consenso (art. 6.1.a GDPR), che puoi revocare in qualsiasi momento spegnendo l'interruttore.
- Su iOS, sui computer e nella versione web la diagnostica non è attiva.

### 4.6 Versione web

- La versione web funziona nel browser: i dati restano nell'archivio del browser (sezione 3.2) e non comprende l'analisi AI, l'importazione, gli obiettivi, la prova e gli acquisti.
- Per funzionare il browser scarica il motore grafico di Flutter dallo stesso dominio `plurifin.app` e, dai server di Google, alcuni font (caratteri) non inclusi nell'app (`fonts.gstatic.com`): Google riceve i dati tecnici della connessione (per esempio indirizzo IP e tipo di browser).
- Le pagine della versione web sono servite da GitHub Pages tramite Cloudflare (sezione 10).
- Se inserisci una chiave EODHD o FMP valgono le regole della sezione 4.4.

### 4.7 Chiavi di altri fornitori

Nelle Impostazioni puoi salvare chiavi anche per Alpha Vantage, Twelve Data, Finnhub, Polygon.io, Marketstack, Tiingo e Nasdaq Data Link, e trovi indicato Stooq, che non richiede chiave. In questa versione l'app non usa questi fornitori: non invia loro alcun dato e le chiavi restano sul dispositivo.

## 5. Destinatari e trasferimenti fuori dall'Unione europea

I soli soggetti che possono ricevere dati tramite l'app o il sito sono:

- **Google**: Google Play (sezione 4.2), l'API Gemini se la usi con la tua chiave (sezione 4.3), Firebase Crashlytics se attivi la diagnostica (sezione 4.5), i server dei font `fonts.gstatic.com` per la versione web (sezione 4.6) e, su alcuni dispositivi Android, il servizio con cui il sistema operativo ottiene le proprie chiavi di attestazione (sezione 8). [Informativa di Google](https://policies.google.com/privacy)
- **EODHD** e **Financial Modeling Prep (FMP)**, solo se inserisci la loro chiave (sezione 4.4). [Informativa di EODHD](https://eodhd.com/financial-academy/privacy-policy/), [informativa di FMP](https://site.financialmodelingprep.com/privacy-policy)
- **GitHub, Inc.** (GitHub Pages), che ospita il sito, la versione web e i file dei dati di mercato e riceve i dati tecnici delle connessioni. [Informativa di GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare, Inc.**, che distribuisce il dominio `plurifin.app` e riceve i dati tecnici delle connessioni e, in caso di errori di connessione, le segnalazioni che il browser gli invia. [Informativa di Cloudflare](https://www.cloudflare.com/privacypolicy/)

Quando usi la tua chiave per Gemini, EODHD o FMP, la richiesta parte dal tuo dispositivo e il rapporto è tra te e il fornitore, alle condizioni che hai accettato con lui: PluriFin non vede la richiesta.

Google, GitHub e Cloudflare hanno sede negli Stati Uniti. I trasferimenti avvengono sulla base del Data Privacy Framework UE-USA per le società che vi aderiscono (l'elenco è pubblico su [dataprivacyframework.gov](https://www.dataprivacyframework.gov/list)) oppure delle clausole contrattuali standard della Commissione europea. Per EODHD e FMP valgono le condizioni che hai accettato con loro. Se non attivi le funzioni facoltative, dal dispositivo escono solo i dati tecnici delle connessioni descritte nelle sezioni 4.1, 4.2 e 4.6, oltre all'eventuale richiesta di chiavi del sistema operativo descritta nella sezione 8.

## 6. I tuoi diritti

Hai diritto di accesso, rettifica, cancellazione, limitazione, portabilità e opposizione (artt. 15-22 GDPR), di revocare in qualsiasi momento il consenso senza effetti sul trattamento già avvenuto e di proporre reclamo all'autorità di controllo: in Italia il [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/), oppure l'autorità del paese in cui vivi.

Poiché i dati sono sul tuo dispositivo, la maggior parte dei diritti si esercita direttamente nell'app:

- **Accesso e rettifica**: vedi e modifichi portafogli, posizioni e obiettivi nell'app.
- **Esportazione**: Impostazioni > Gestione Dati > «Esporta Dati», oppure Impostazioni > Informazioni > Documenti legali > «Esporta i miei dati (GDPR)», crea un file JSON con portafogli e posizioni, obiettivi, impostazioni (senza chiavi API), registro dei consensi e stato della prova e degli acquisti. Prima di crearlo l'app ti avvisa che il file non è cifrato e ti chiede conferma; poi scegli dove salvarlo con la finestra di salvataggio del sistema (su Android, per esempio, la cartella Download). Nella versione web il browser lo scarica come un normale download. L'app non conserva copie del file.
- **Cancellazione**: Impostazioni > Gestione Dati > «Cancella Tutti i Dati» (sezione 7), oppure la disinstallazione dell'app.
- **Revoca del consenso alla diagnostica dei crash**: spegni l'interruttore (sezione 4.5).
- **Limitazione e opposizione**: non attivare, o disattiva, le funzioni facoltative, rimuovendo la chiave o spegnendo l'interruttore.

Per tutto il resto scrivi a `gdpr@plurifin.app`. Rispondiamo entro un mese dal ricevimento (art. 12.3 GDPR), nella lingua della richiesta. PluriFin non conserva copie dei dati del tuo dispositivo.

## 7. Conservazione e cancellazione

- I dati sul dispositivo restano finché non li cancelli (la singola voce oppure con «Cancella Tutti i Dati») o non disinstalli l'app. Fa eccezione una parte danneggiata che l'app non riesce più a leggere: per aprire il resto l'app può rimuoverla, con un avviso nell'app Android e senza avviso nella versione web.
- «Cancella Tutti i Dati» spegne la diagnostica dei crash (sezione 4.5) ed elimina portafogli, obiettivi, impostazioni, chiavi API salvate, indicatori tecnici, le copie delle esportazioni rimaste nella memoria dell'app dalle versioni precedenti e i file temporanei di importazione ed esportazione. Non elimina il registro dei consensi, lo stato della prova e degli acquisti, i dati di mercato pubblici scaricati e i rapporti di crash in attesa di invio.
- Se l'app non riesce ad aprire i dati salvati sul dispositivo, la schermata «Dati locali non accessibili» offre «Riparti da zero ed elimina i dati locali»: dopo la tua conferma elimina portafogli, obiettivi, impostazioni, il registro dei consensi e lo stato della prova e degli acquisti e, nell'app Android, anche la chiave di cifratura. Le chiavi API salvate, gli indicatori tecnici, i dati di mercato pubblici scaricati e i rapporti di crash in attesa di invio restano sul dispositivo.
- I file che hai esportato (sezione 6) restano dove li hai salvati: l'app non li conserva e non li elimina, né con «Cancella Tutti i Dati» né quando la disinstalli.
- Nell'app Android tutto ciò che l'app conserva viene eliminato disinstallando l'app o cancellandone i dati dalle impostazioni di sistema; nella versione web, cancellando i dati del sito dal browser.
- I rapporti di crash inviati sono conservati da Google per 90 giorni (sezione 4.5).
- Presso i fornitori che usi con la tua chiave (Google Gemini, EODHD, FMP) la conservazione è regolata dalle loro condizioni.
- Se ci scrivi, conserviamo il messaggio e il tuo indirizzo per il tempo necessario a gestire la richiesta e a dimostrare di averla gestita.

## 8. Sicurezza

- Cifratura AES-256 dei dati locali nell'app Android, con la chiave nell'archivio sicuro del sistema operativo (sezione 3.2).
- Connessioni cifrate: gli indirizzi impostati nell'app per i dati di mercato, Gemini, EODHD e FMP sono tutti indirizzi HTTPS. Nell'app Android la configurazione di sicurezza di rete disattiva anche il traffico non cifrato, ma solo per i componenti di rete del sistema che la applicano: le connessioni che l'app apre con il proprio codice, comprese quelle appena elencate, non passano da lì e si affidano agli indirizzi HTTPS.
- Su Android lo screenshot e la registrazione dello schermo sono bloccati (FLAG_SECURE) nelle schermate con i dati del portafoglio: la schermata principale con le schede Portafoglio, Mercato, Ribilanciamento e Obiettivi, il dettaglio, l'inserimento e la modifica delle posizioni, l'importazione, la creazione del portafoglio, l'analisi AI e la chat.
- Il backup automatico di Android è disattivato (`android:allowBackup="false"`): i dati dell'app non vengono inclusi nei backup su Google Drive.
- Controllo del dispositivo: su Android e iOS, a ogni avvio, l'app cerca sul dispositivo alcuni segni di un sistema modificato (root o jailbreak), per esempio la presenza di app che concedono i permessi di root. Se li trova, mostra all'avvio un avviso, che si ripresenta finché non lo confermi con il suo pulsante, e un avviso permanente in cima alle Impostazioni; se un controllo successivo non trova più segni e poi li ritrova, l'avviso all'avvio torna. Non blocca nessuna funzione e il risultato non viene inviato a nessuno.
- Bootloader: su Android, quando apri le Impostazioni, l'app controlla sul dispositivo se il bootloader è sbloccato. Per saperlo crea nell'Android Keystore una chiave temporanea, ne legge il certificato di attestazione e la elimina subito. Se il bootloader è sbloccato e il sistema non risulta modificato, in cima alle Impostazioni compare un avviso più leggero; non ci sono avvisi all'avvio e nessuna funzione viene bloccata. Il risultato resta in memoria finché l'app è aperta: non viene salvato né inviato. Su alcuni dispositivi, per creare il certificato, il sistema operativo può collegarsi ai server di Google per ottenere le proprie chiavi di attestazione (fornitura remota delle chiavi, RKP): è una funzione del sistema operativo gestita da Google, a cui l'app non aggiunge dati.
- Nella versione web questi controlli non vengono eseguiti.
- Le versioni Android pubblicate sono compilate con l'offuscamento del codice Dart.
- L'app non scrive file di log con i tuoi dati.
- Nessuna misura è infallibile: su un dispositivo compromesso la protezione dei dati locali è ridotta.

## 9. Minori

L'app non è destinata ai minori di 18 anni e PluriFin non raccoglie consapevolmente dati di minori. Se un genitore o un tutore ritiene che un minore ci abbia fornito dati, può scrivere a `gdpr@plurifin.app`.

## 10. Cookie e sito web

- L'app Android non usa cookie.
- Il sito `plurifin.app` e la versione web sono ospitati su GitHub Pages e distribuiti tramite Cloudflare. Le pagine non impostano cookie e non contengono strumenti di analisi o di pubblicità. GitHub e Cloudflare trattano i dati tecnici delle connessioni (per esempio indirizzo IP) per erogare e proteggere il servizio, secondo le loro informative (sezione 5).
- La versione web conserva i dati nell'archivio del browser (sezione 3.2), non in cookie.
- Il sito non ha moduli di iscrizione: i contatti sono indirizzi email (sezione 12). Se ci scrivi, vale quanto indicato nella sezione 7.

## 11. Modifiche a questa informativa

- Quando cambiamo questa informativa in modo sostanziale aumentiamo il numero di versione indicato in alto.
- Al primo avvio dopo l'aggiornamento dell'app che contiene la nuova versione, l'app ti riporta alla presentazione iniziale: per continuare devi accettare la nuova versione nell'ultimo passaggio. Finché non la accetti, l'app resta alla presentazione iniziale.
- Dopo che l'hai accettata, per 30 giorni la scheda Portafoglio della schermata principale mostra un avviso che indica la nuova versione e apre il testo. Puoi chiuderlo con «Chiudi»; altrimenti scompare da solo allo scadere dei 30 giorni. L'avviso compare solo se avevi accettato una versione precedente; se usi «Cancella Tutti i Dati», un avviso già chiuso può ricomparire fino allo scadere dei 30 giorni.
- La versione in vigore è pubblicata nell'app e sul sito `plurifin.app`. Le versioni precedenti sono disponibili su richiesta a `gdpr@plurifin.app`.

## 12. Contatti

- Privacy ed esercizio dei diritti: `gdpr@plurifin.app`
- Privacy e sicurezza: `privacy@plurifin.app`
- Assistenza: `support@plurifin.app`
- Questioni legali: `legal@plurifin.app`
- Contatto generale: `info@plurifin.app`

## 13. Legge applicabile

Questa informativa è regolata dal Regolamento (UE) 2016/679 (GDPR) e dalla legge italiana. Per le controversie è competente il foro del consumatore ai sensi del D.Lgs. 206/2005 (Codice del consumo). Restano salve le norme più favorevoli al consumatore del paese in cui risiedi e il diritto di rivolgerti all'autorità di controllo del tuo paese.

In caso di divergenza fra le versioni linguistiche del presente documento prevale il testo italiano.
