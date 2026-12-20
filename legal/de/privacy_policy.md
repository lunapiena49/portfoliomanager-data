# Datenschutzerklärung -- Portfolio Manager by PluriFin

**Version**: 1.0.6
**Letzte Aktualisierung**: 2026-12-20
**Originalsprache**: Italienisch (bei Abweichungen zwischen den Sprachfassungen ist der italienische Text maßgeblich)

---

## 1. Verantwortlicher

- **Verantwortlicher**: Filippo Salemi, natürliche Person (unabhängiger Entwickler), tätig unter der Marke PluriFin
- **Land**: Italien
- **E-Mail für Datenschutz und für die Ausübung Ihrer Rechte**: `gdpr@plurifin.app`
- **Allgemeine E-Mail**: `info@plurifin.app`

Ein Datenschutzbeauftragter ist nicht benannt: Der Verantwortliche ist eine natürliche Person und die Tätigkeit fällt nicht unter die Fälle des Art. 37 der Verordnung (EU) 2016/679 („DSGVO“).

Diese Erklärung gilt für die App Portfolio Manager, ihre Webversion (`plurifin.app/app/`) und die Website `plurifin.app`.

## 2. Zusammenfassung

- Ihre Portfoliodaten (Portfolios, Positionen, Ziele, Einstellungen) werden auf Ihrem Gerät gespeichert. In der Android-App sind sie verschlüsselt; in der Webversion bleiben sie unverschlüsselt im Browser.
- PluriFin hat keinen Server, der Ihre Daten empfängt: Die App verlangt kein Konto und sendet nichts an PluriFin.
- Einige Verbindungen erfolgen automatisch und enthalten keine Portfoliodaten: der Download öffentlicher Marktdaten und unter Android die Anfragen an Google Play zu Tarifen und Käufen (Abschnitte 4.1 und 4.2).
- Andere Daten verlassen das Gerät nur, wenn Sie eine Funktion einschalten, die sie benötigt: die KI-Analyse mit Ihrem Gemini-Schlüssel, Preise mit Ihrem EODHD- oder FMP-Schlüssel, die Absturzdiagnose (Abschnitte 4.3, 4.4 und 4.5).
- Die App enthält keine Werbung und keine Nutzungsanalyse (Analytics), und PluriFin verkauft keine Daten.
- Sie können Ihre Daten in der App ansehen, exportieren und löschen, mit den in den Abschnitten 6 und 7 beschriebenen Einschränkungen.

## 3. Auf dem Gerät gespeicherte Daten

### 3.1 Was gespeichert wird

- **Portfolios und Positionen**: die Daten, die Sie eingeben oder aus Broker-Auszügen importieren, zum Beispiel Name und Kennung des Kontos, Wertpapiere (Ticker und Name), Mengen, Preise, Währungen, Kosten und Ergebnisse; wenn der importierte Auszug sie enthält, auch Daten des Anlegerprofils (zum Beispiel Name, Kontoart, Alter, Ziele, geschätztes Vermögen).
- **Ziele**: Titel, Betrag, Fälligkeit und Beiträge.
- **Einstellungen**: Sprache, Währung, Design, Rebalancing-Ziele, der zuletzt geöffnete Bildschirm (um dorthin zurückzukehren, wenn Sie die App innerhalb von 10 Minuten erneut öffnen) und weitere Präferenzen.
- **Einwilligungsprotokoll** (Abschnitt 3.3) und **Status der Testphase und der Käufe** (Abschnitt 3.4).
- **API-Schlüssel**, die Sie für Gemini und für Marktdatenanbieter eingeben.
- Heruntergeladene **öffentliche Marktdaten** (Abschnitt 4.1) in einem Cache-Ordner; in der Webversion speichert die App sie nicht.
- **Technische Merker**, unverschlüsselt in den der App vorbehaltenen Systemeinstellungen (SharedPreferences) gespeichert und ohne Daten Ihres Portfolios: die gewählte Sprache (die die Übersetzungsbibliothek easy_localization dort ebenfalls speichert), ob Sie die Einführung abgeschlossen und die Informationsbildschirme gesehen haben, Ihre Wahl zur Absturzdiagnose, die Zähler für die Bewertungsanfrage (Anzahl der Importe, Anzahl der von Hand eingegebenen Positionen, Datum der letzten Anfrage; Abschnitt 4.2), der Status des Hinweises auf Änderungen dieser Erklärung (Abschnitt 11), ob Sie den Hinweis zur Geräteprüfung bestätigt haben (Abschnitt 8), die Merker bereits ausgeführter interner Migrationen und zwei Merker, die ein begonnenes Zurücksetzen der lokalen Daten und einen entfernten beschädigten Teil festhalten (Abschnitt 7) und die die App, außer in der Webversion, zusätzlich in einer kleinen Datei in ihrem eigenen Speicher ablegt.
- **Absturzberichte**, die auf den Versand warten, falls welche entstanden sind (Abschnitt 4.5).

Wenn Sie einen Auszug (CSV oder PDF) importieren, wird die Datei auf dem Gerät gelesen: Die App speichert die extrahierten Daten, keine Kopie der Datei. Eine eventuell zum Lesen erstellte temporäre Kopie wird direkt nach dem Lesen gelöscht.

### 3.2 Wie sie geschützt werden

- In der Android-App werden Portfolios, Ziele, Einstellungen, das Einwilligungsprotokoll und der Status der Testphase und der Käufe in einer lokalen Datenbank (Hive) gespeichert, die mit AES-256 (CBC) verschlüsselt ist.
- Der Verschlüsselungsschlüssel (32 Byte) wird auf dem Gerät erzeugt und im sicheren Speicher des Betriebssystems aufbewahrt (unter Android durch den Android Keystore geschützt). Er wird nie vom Gerät gesendet.
- Die Integrität jedes Datensatzes wird mit der CRC32-Prüfung von Hive kontrolliert: Sie erkennt beschädigte Daten oder einen falschen Schlüssel und ist keine kryptografische Signatur.
- API-Schlüssel werden im selben sicheren Speicher des Betriebssystems gespeichert, nie in der Datenbank.
- Technische Merker und heruntergeladene Marktdaten werden unverschlüsselt gespeichert und enthalten keine Portfoliodaten.
- Die Exportdatei (Abschnitt 6) enthält Ihre Portfoliodaten und ist nicht verschlüsselt. Die App bewahrt sie nicht auf: Sie speichern sie selbst, wo Sie möchten.
- In der Webversion bleiben alle Daten, einschließlich der eingegebenen API-Schlüssel, im Speicher des Browsers (IndexedDB und localStorage) ohne die Verschlüsselung der Android-App.

### 3.3 Einwilligungsprotokoll

Wenn Sie in der App ein rechtliches Dokument akzeptieren, speichert die App auf dem Gerät das Dokument, die Version, Datum und Uhrzeit (UTC) und, bei in der App enthaltenen Dokumenten, einen SHA-256-Fingerabdruck des genauen Textes, der Ihnen in Ihrer Sprache angezeigt wurde. Das Protokoll dient dem Nachweis der Einwilligung (Art. 7 Abs. 1 DSGVO); Rechtsgrundlage: Erfüllung einer rechtlichen Verpflichtung (Art. 6 Abs. 1 lit. c DSGVO). Die Funktion „Alle Daten löschen“ entfernt es nicht (Abschnitt 7).

### 3.4 Kostenlose Testphase und Käufe (Android)

- Beim ersten Start aktiviert die App eine kostenlose Testphase von 7 Tagen. Dazu erzeugt sie auf dem Gerät einen Zufallswert und leitet daraus eine Kennung ab (einen SHA-256-Fingerabdruck), die sie zusammen mit Beginn und Ende der Testphase auf dem Gerät speichert. Die Kennung wird nicht aus Geräte- oder Kontokennungen abgeleitet und an niemanden gesendet.
- Käufe erfolgen über Google Play. Die App erhält von Google Play das Ergebnis der Käufe ihrer eigenen Tarife und speichert den aktiven Tarif und seine Daten auf dem Gerät; Zahlungsdaten erhält sie nicht. Die App sendet weder den Kaufbeleg noch andere Kaufdaten an Server von PluriFin: Der Beleg geht nur an Google Play zurück, das ihn zur Bestätigung des Kaufs verwendet.
- In der Webversion sind Testphase und Käufe nicht verfügbar.

## 4. Daten, die das Gerät verlassen

### 4.1 Öffentliche Marktdaten (automatisch)

Wenn die App startet (auch beim ersten Mal, vor der Einführung) und wenn sie Marktdaten lädt oder aktualisiert, lädt sie die öffentlichen Dateien `top_movers.json` und `prices_index.json` herunter, die PluriFin auf GitHub Pages veröffentlicht und die für die Domain `plurifin.app` über Cloudflare ausgeliefert werden. Beim Start lädt sie immer `top_movers.json` herunter und, falls noch nicht an diesem Tag geschehen, auch `prices_index.json`; ohne EODHD- oder FMP-Schlüssel lädt sie `prices_index.json` erneut herunter, wenn sie die Preise Ihrer Positionen aktualisiert, gemäß der gewählten Aktualisierungsfrequenz oder wenn Sie auf Aktualisieren tippen. Die Anfrage enthält keine Portfoliodaten: Wer die Dateien bereitstellt, erhält nur die technischen Daten der Verbindung (zum Beispiel IP-Adresse, Datum und Uhrzeit, Art des Clients). Wenn Sie keinen EODHD- oder FMP-Schlüssel eingegeben haben, werden die Preise Ihrer Positionen in der heruntergeladenen Datei gesucht, auf dem Gerät. Rechtsgrundlage: berechtigtes Interesse an der Bereitstellung aktueller Marktdaten (Art. 6 Abs. 1 lit. f DSGVO).

### 4.2 Google Play (nur Android)

- Bei jedem Start fragt die App bei Google Play über die Play-Store-App des Geräts die Preise ihrer Tarife ab und, wenn Sie keinen aktiven kostenpflichtigen Tarif haben, ob Sie Käufe wiederherstellen können. Wenn Sie einen Tarif kaufen, wird die Zahlung vollständig von Google Play abgewickelt.
- Als Entwickler kann PluriFin in der Google Play Console die Bestellinformationen sehen, die Google bereitstellt (zum Beispiel Bestellnummer, Produkt und Datum), und nutzt sie nur zur Abwicklung von Käufen, Erstattungen und Supportanfragen.
- Nach einigen Importen oder eingegebenen Positionen oder einige Tage nach einem Kauf kann die App Sie bitten, sie über das Bewertungsfenster von Google Play zu bewerten, höchstens einmal alle 90 Tage. „Alle Daten löschen“ löscht auch das Datum der letzten Anfrage: Nach dem Löschen kann das Fenster schon vor Ablauf der 90 Tage wiederkommen. Was Sie dort schreiben, verarbeitet Google Play.
- Rechtsgrundlage: Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO). Die Verarbeitung durch Google Play unterliegt der Datenschutzerklärung von Google.

### 4.3 KI-Analyse (Gemini, optional)

Sie funktioniert nur, wenn Sie in den Einstellungen Ihren eigenen Google-Gemini-API-Schlüssel eingeben, und ist in der Webversion nicht verfügbar. Wenn Sie eine Analyse anfordern oder im Chat schreiben, sendet die App direkt an Google (Gemini-API), mit Ihrem Schlüssel:

- für die Analyse: eine Portfolioübersicht (Name und Kennung des Kontos, wie sie in der App erscheinen, Basiswährung, Wert, Kosten, Ergebnis und Anzahl der Positionen) und die Bereiche, die Sie auswählen, aus den wichtigsten Positionen (bis zu 50: Ticker, Name, Art, Sektor, Menge, Preis, Wert, Kosten, Ergebnis), Aufteilungen nach Sektor, Instrumentart, Region und Währung, Konzentrationskennzahlen, Kontostatistiken, historischen Renditen und dem Anlegerprofil (Name, Kontoart, Alter, Ziele, geschätztes Vermögen);
- für den Chat: Kontoname, Basiswährung, Gesamtwert und Gesamtergebnis, Anzahl der Positionen und die 10 größten Positionen (Ticker, Wert und prozentuales Ergebnis), zusammen mit den Nachrichten des laufenden Gesprächs;
- Ihre Frage oder Anfrage.

Bevor Sie eine Analyse senden, können Sie eine genaue Vorschau des zu sendenden Textes öffnen. Die Prüfung des Schlüssels in den Einstellungen sendet an Google nur eine Testanfrage ohne Portfoliodaten. Die Anfrage geht von Ihrem Gerät an Google, ohne über PluriFin zu laufen, das sie weder erhält noch speichert; es gelten die [Nutzungsbedingungen der Gemini-API](https://ai.google.dev/terms), die Sie mit Google vereinbart haben. Wenn Sie den Schlüssel entfernen, wird ab diesem Zeitpunkt keine Anfrage mehr gesendet. Rechtsgrundlage: Vertragserfüllung auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO).

### 4.4 Preise von EODHD oder FMP (optional)

Wenn Sie einen API-Schlüssel von EODHD oder Financial Modeling Prep (FMP) eingeben, sendet die App beim Laden oder Aktualisieren der Marktdaten (zum Beispiel beim Öffnen des Hauptbildschirms) mit Ihrem Schlüssel die Ticker Ihrer Positionen direkt an den Anbieter, um deren Preise zu erhalten; mit einem FMP-Schlüssel kann sie auch Preise und Veränderungen der Wertpapiere aus den Marktlisten abfragen. Wenn Sie beide Schlüssel haben, wird für die Preise der Positionen EODHD verwendet. Andere Portfoliodaten werden nicht gesendet und die Anfrage läuft nicht über PluriFin. Rechtsgrundlage: Vertragserfüllung auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO).

### 4.5 Absturzdiagnose (optional, nur Android)

- Der Schalter „Anonyme Crash-Diagnose“ (Einstellungen > Datenschutz) bleibt ausgeschaltet, bis Sie ihn einschalten.
- Tritt ein unerwarteter Fehler auf oder ein Startfehler, den die App selbst abgefangen hat (zum Beispiel ein lokaler Speicher, der nicht geöffnet werden konnte), erstellt das Firebase-Crashlytics-SDK von Google einen Bericht und bewahrt ihn auf dem Gerät auf, auch bei ausgeschaltetem Schalter.
- Bei ausgeschaltetem Schalter wird nichts gesendet. Wenn Sie ihn einschalten, beginnt die App, die bis dahin aufbewahrten Berichte an Google zu senden, und danach die neuen. Wenn Sie ihn ausschalten, endet der Versand und nicht gesendete Berichte bleiben auf dem Gerät; sie werden gelöscht, wenn Sie die App deinstallieren oder ihre Daten in den Systemeinstellungen löschen.
- Laut der Dokumentation von Google enthält ein Bericht: den Fehlerverlauf (in veröffentlichten Versionen verschleiert), Art und Meldung des Fehlers, Datum und Uhrzeit, Kennung und Version der App, Betriebssystem und Version, Gerätemodell, Prozessorarchitektur, verfügbaren Arbeitsspeicher und Speicherplatz, einige Gerätezustände (zum Beispiel Bildschirmausrichtung, App im Vorder- oder Hintergrund, ob das Gerät gerootet ist) und zufällige Installationskennungen, darunter die Firebase installation ID.
- Die App fügt den Berichten weder Ihre Portfoliodaten noch API-Schlüssel noch Inhalte von KI-Gesprächen hinzu.
- Google verarbeitet die Berichte im Auftrag von PluriFin und bewahrt sie laut seiner Dokumentation 90 Tage auf, bevor die Löschung beginnt. Rechtsgrundlage: Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die Sie jederzeit widerrufen können, indem Sie den Schalter ausschalten.
- Unter iOS, auf Computern und in der Webversion ist die Diagnose nicht aktiv.

### 4.6 Webversion

- Die Webversion läuft im Browser: Die Daten bleiben im Speicher des Browsers (Abschnitt 3.2), und sie umfasst weder KI-Analyse noch Import, Ziele, Testphase oder Käufe.
- Damit sie funktioniert, lädt der Browser die Grafik-Engine von Flutter von derselben Domain `plurifin.app` und von Servern von Google einige Schriftarten, die nicht in der App enthalten sind (`fonts.gstatic.com`): Google erhält die technischen Daten der Verbindung (zum Beispiel IP-Adresse und Browsertyp).
- Die Seiten der Webversion werden von GitHub Pages über Cloudflare ausgeliefert (Abschnitt 10).
- Wenn Sie einen EODHD- oder FMP-Schlüssel eingeben, gelten die Regeln aus Abschnitt 4.4.

### 4.7 Schlüssel anderer Anbieter

In den Einstellungen können Sie auch Schlüssel für Alpha Vantage, Twelve Data, Finnhub, Polygon.io, Marketstack, Tiingo und Nasdaq Data Link speichern, und Stooq, das keinen Schlüssel benötigt, wird aufgeführt. In dieser Version nutzt die App diese Anbieter nicht: Sie sendet ihnen keine Daten und die Schlüssel bleiben auf dem Gerät.

## 5. Empfänger und Übermittlungen außerhalb der Europäischen Union

Die einzigen Stellen, die über die App oder die Website Daten erhalten können, sind:

- **Google**: Google Play (Abschnitt 4.2), die Gemini-API, wenn Sie sie mit Ihrem Schlüssel nutzen (Abschnitt 4.3), Firebase Crashlytics, wenn Sie die Diagnose einschalten (Abschnitt 4.5), die Schriftarten-Server `fonts.gstatic.com` für die Webversion (Abschnitt 4.6) und auf einigen Android-Geräten der Dienst, über den das Betriebssystem seine eigenen Attestierungsschlüssel bezieht (Abschnitt 8). [Datenschutzerklärung von Google](https://policies.google.com/privacy)
- **EODHD** und **Financial Modeling Prep (FMP)**, nur wenn Sie deren Schlüssel eingeben (Abschnitt 4.4). [Datenschutzerklärung von EODHD](https://eodhd.com/financial-academy/privacy-policy/), [Datenschutzerklärung von FMP](https://site.financialmodelingprep.com/privacy-policy)
- **GitHub, Inc.** (GitHub Pages), das die Website, die Webversion und die Marktdatendateien bereitstellt und die technischen Daten der Verbindungen erhält. [Datenschutzerklärung von GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare, Inc.**, das die Domain `plurifin.app` ausliefert und die technischen Daten der Verbindungen sowie bei Verbindungsfehlern die Meldungen erhält, die der Browser an Cloudflare sendet. [Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/privacypolicy/)

Wenn Sie Ihren eigenen Schlüssel für Gemini, EODHD oder FMP nutzen, geht die Anfrage von Ihrem Gerät aus und das Verhältnis besteht zwischen Ihnen und dem Anbieter, zu den Bedingungen, die Sie mit ihm vereinbart haben: PluriFin sieht die Anfrage nicht.

Google, GitHub und Cloudflare haben ihren Sitz in den Vereinigten Staaten. Die Übermittlungen erfolgen auf Grundlage des EU-US-Datenschutzrahmens (Data Privacy Framework) für die daran teilnehmenden Unternehmen (die Liste ist öffentlich unter [dataprivacyframework.gov](https://www.dataprivacyframework.gov/list)) oder der Standardvertragsklauseln der Europäischen Kommission. Für EODHD und FMP gelten die Bedingungen, die Sie mit ihnen vereinbart haben. Wenn Sie die optionalen Funktionen nicht einschalten, verlassen nur die technischen Daten der in den Abschnitten 4.1, 4.2 und 4.6 beschriebenen Verbindungen das Gerät, dazu gegebenenfalls die in Abschnitt 8 beschriebene Schlüsselanfrage des Betriebssystems.

## 6. Ihre Rechte

Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch (Art. 15-22 DSGVO), das Recht, Ihre Einwilligung jederzeit zu widerrufen, ohne dass die bereits erfolgte Verarbeitung berührt wird, und das Recht auf Beschwerde bei einer Aufsichtsbehörde: in Italien der [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/) oder die Behörde des Landes, in dem Sie leben.

Da die Daten auf Ihrem Gerät liegen, werden die meisten Rechte direkt in der App ausgeübt:

- **Auskunft und Berichtigung**: Sie sehen und ändern Portfolios, Positionen und Ziele in der App.
- **Export**: Einstellungen > Datenverwaltung > „Daten exportieren“ oder Einstellungen > Über > Rechtliche Dokumente > „Meine Daten exportieren (DSGVO)“ erstellt eine JSON-Datei mit Portfolios und Positionen, Zielen, Einstellungen (ohne API-Schlüssel), dem Einwilligungsprotokoll und dem Status der Testphase und der Käufe. Bevor die Datei erstellt wird, weist die App Sie darauf hin, dass sie nicht verschlüsselt ist, und bittet um Bestätigung; danach wählen Sie im Speicherdialog des Systems aus, wo sie gespeichert wird (unter Android zum Beispiel im Ordner Downloads). In der Webversion lädt der Browser sie wie jeden anderen Download herunter. Die App bewahrt keine Kopie der Datei auf.
- **Löschung**: Einstellungen > Datenverwaltung > „Alle Daten löschen“ (Abschnitt 7) oder Deinstallation der App.
- **Widerruf der Einwilligung in die Absturzdiagnose**: Schalten Sie den Schalter aus (Abschnitt 4.5).
- **Einschränkung und Widerspruch**: Schalten Sie die optionalen Funktionen nicht ein oder schalten Sie sie aus, indem Sie den Schlüssel entfernen oder den Schalter ausschalten.

Für alles andere schreiben Sie an `gdpr@plurifin.app`. Wir antworten innerhalb eines Monats nach Eingang (Art. 12 Abs. 3 DSGVO) in der Sprache der Anfrage. PluriFin bewahrt keine Kopien der Daten Ihres Geräts auf.

## 7. Speicherdauer und Löschung

- Die Daten auf dem Gerät bleiben erhalten, bis Sie sie löschen (den einzelnen Eintrag oder mit „Alle Daten löschen“) oder die App deinstallieren. Ausgenommen ist ein beschädigter Teil, den die App nicht mehr lesen kann: Um den Rest zu öffnen, kann die App ihn entfernen, in der Android-App mit einem Hinweis, in der Webversion ohne Hinweis.
- „Alle Daten löschen“ schaltet die Absturzdiagnose aus (Abschnitt 4.5) und entfernt Portfolios, Ziele, Einstellungen, gespeicherte API-Schlüssel, technische Merker, die Exportkopien, die frühere Versionen im Speicher der App hinterlassen haben, und die temporären Import- und Exportdateien. Nicht entfernt werden das Einwilligungsprotokoll, der Status der Testphase und der Käufe, die heruntergeladenen öffentlichen Marktdaten und Absturzberichte, die auf den Versand warten.
- Wenn die App die auf dem Gerät gespeicherten Daten nicht öffnen kann, bietet der Bildschirm „Lokale Daten nicht zugänglich“ die Schaltfläche „Neu beginnen und lokale Daten löschen“ an: Nach Ihrer Bestätigung entfernt sie Portfolios, Ziele, Einstellungen, das Einwilligungsprotokoll und den Status der Testphase und der Käufe und in der Android-App auch den Verschlüsselungsschlüssel. Gespeicherte API-Schlüssel, technische Merker, die heruntergeladenen öffentlichen Marktdaten und Absturzberichte, die auf den Versand warten, bleiben auf dem Gerät.
- Die Dateien, die Sie exportiert haben (Abschnitt 6), bleiben dort, wo Sie sie gespeichert haben: Die App bewahrt sie nicht auf und löscht sie nicht, weder mit „Alle Daten löschen“ noch bei der Deinstallation.
- In der Android-App wird alles, was die App speichert, durch Deinstallation der App oder durch Löschen ihrer Daten in den Systemeinstellungen entfernt; in der Webversion durch Löschen der Websitedaten im Browser.
- Gesendete Absturzberichte bewahrt Google 90 Tage auf (Abschnitt 4.5).
- Bei den Anbietern, die Sie mit Ihrem eigenen Schlüssel nutzen (Google Gemini, EODHD, FMP), richtet sich die Speicherdauer nach deren Bedingungen.
- Wenn Sie uns schreiben, bewahren wir die Nachricht und Ihre Adresse so lange auf, wie es nötig ist, um die Anfrage zu bearbeiten und die Bearbeitung nachzuweisen.

## 8. Sicherheit

- AES-256-Verschlüsselung der lokalen Daten in der Android-App, mit dem Schlüssel im sicheren Speicher des Betriebssystems (Abschnitt 3.2).
- Verschlüsselte Verbindungen: Die in der App hinterlegten Adressen für Marktdaten, Gemini, EODHD und FMP sind alle HTTPS-Adressen. In der Android-App deaktiviert die Netzwerksicherheitskonfiguration zusätzlich unverschlüsselten Datenverkehr, aber nur für die Netzwerkkomponenten des Systems, die sie anwenden: Die Verbindungen, die die App mit ihrem eigenen Code aufbaut, einschließlich der eben genannten, laufen nicht darüber und stützen sich auf die HTTPS-Adressen.
- Unter Android sind Screenshots und Bildschirmaufnahmen (FLAG_SECURE) auf den Bildschirmen mit Portfoliodaten gesperrt: dem Hauptbildschirm mit den Tabs Portfolio, Markt, Rebalancing und Ziele, der Detailansicht, dem Hinzufügen und Bearbeiten von Positionen, dem Import, dem Anlegen eines Portfolios, der KI-Analyse und dem Chat.
- Die automatische Android-Sicherung ist deaktiviert (`android:allowBackup="false"`): Die Daten der App werden nicht in Google-Drive-Sicherungen aufgenommen.
- Geräteprüfung: Unter Android und iOS sucht die App bei jedem Start auf dem Gerät nach Anzeichen eines veränderten Systems (Root oder Jailbreak), zum Beispiel nach Apps, die Root-Rechte vergeben. Findet sie solche Anzeichen, zeigt sie beim Start einen Hinweis, der wiederkehrt, bis Sie ihn über seine Schaltfläche bestätigen, und einen dauerhaften Hinweis oben in den Einstellungen; findet eine spätere Prüfung keine Anzeichen mehr und danach wieder welche, erscheint der Hinweis beim Start erneut. Sie sperrt keine Funktion und das Ergebnis wird an niemanden gesendet.
- Bootloader: Unter Android prüft die App beim Öffnen der Einstellungen auf dem Gerät, ob der Bootloader entsperrt ist. Dazu erzeugt sie im Android Keystore einen temporären Schlüssel, liest dessen Attestierungszertifikat und löscht ihn sofort. Ist der Bootloader entsperrt und erscheint das System nicht verändert, wird oben in den Einstellungen ein milderer Hinweis angezeigt; beim Start erscheint kein Hinweis und keine Funktion wird gesperrt. Das Ergebnis bleibt im Arbeitsspeicher, solange die App geöffnet ist: Es wird weder gespeichert noch gesendet. Auf einigen Geräten kann sich das Betriebssystem zum Erstellen des Zertifikats mit Servern von Google verbinden, um seine eigenen Attestierungsschlüssel zu beziehen (Remote Key Provisioning, RKP): Das ist eine Funktion des Betriebssystems, die Google verwaltet und der die App keine Daten hinzufügt.
- In der Webversion werden diese Prüfungen nicht ausgeführt.
- Veröffentlichte Android-Versionen werden mit Verschleierung des Dart-Codes erstellt.
- Die App schreibt keine Protokolldateien mit Ihren Daten.
- Keine Maßnahme ist unfehlbar: Auf einem kompromittierten Gerät ist der Schutz der lokalen Daten geringer.

## 9. Minderjährige

Die App ist nicht für Personen unter 18 Jahren bestimmt und PluriFin erhebt nicht wissentlich Daten von Minderjährigen. Eltern oder Erziehungsberechtigte, die annehmen, dass ein Minderjähriger uns Daten übermittelt hat, können an `gdpr@plurifin.app` schreiben.

## 10. Cookies und Website

- Die Android-App verwendet keine Cookies.
- Die Website `plurifin.app` und die Webversion werden auf GitHub Pages bereitgestellt und über Cloudflare ausgeliefert. Die Seiten setzen keine Cookies und enthalten keine Analyse- oder Werbewerkzeuge. GitHub und Cloudflare verarbeiten die technischen Daten der Verbindungen (zum Beispiel die IP-Adresse), um den Dienst zu erbringen und zu schützen, gemäß ihren Datenschutzerklärungen (Abschnitt 5).
- Die Webversion speichert die Daten im Speicher des Browsers (Abschnitt 3.2), nicht in Cookies.
- Die Website hat keine Anmeldeformulare: Die Kontakte dort sind E-Mail-Adressen (Abschnitt 12). Wenn Sie uns schreiben, gilt Abschnitt 7.

## 11. Änderungen dieser Erklärung

- Wenn wir diese Erklärung wesentlich ändern, erhöhen wir die oben angegebene Versionsnummer.
- Beim ersten Start nach dem App-Update, das die neue Version enthält, führt die App Sie zur Einführung zurück: Um fortzufahren, müssen Sie im letzten Schritt die neue Version akzeptieren. Solange Sie sie nicht akzeptieren, bleibt die App bei der Einführung.
- Nachdem Sie sie akzeptiert haben, zeigt der Tab Portfolio des Hauptbildschirms 30 Tage lang einen Hinweis, der die neue Version nennt und den Text öffnet. Sie können ihn mit „Schließen“ schließen; andernfalls verschwindet er nach Ablauf der 30 Tage von selbst. Der Hinweis erscheint nur, wenn Sie eine frühere Version akzeptiert hatten; wenn Sie „Alle Daten löschen“ verwenden, kann ein bereits geschlossener Hinweis bis zum Ablauf der 30 Tage erneut erscheinen.
- Die geltende Version ist in der App und auf der Website `plurifin.app` veröffentlicht. Frühere Versionen sind auf Anfrage an `gdpr@plurifin.app` erhältlich.

## 12. Kontakt

- Datenschutz und Ausübung Ihrer Rechte: `gdpr@plurifin.app`
- Datenschutz und Sicherheit: `privacy@plurifin.app`
- Support: `support@plurifin.app`
- Rechtliche Fragen: `legal@plurifin.app`
- Allgemeiner Kontakt: `info@plurifin.app`

## 13. Anwendbares Recht

Diese Erklärung unterliegt der Verordnung (EU) 2016/679 (DSGVO) und italienischem Recht. Für Streitigkeiten ist der Gerichtsstand des Verbrauchers gemäß dem italienischen Gesetzesdekret 206/2005 (Verbraucherkodex) zuständig. Günstigere Verbraucherschutzvorschriften des Landes, in dem Sie wohnen, und Ihr Recht, sich an die Aufsichtsbehörde Ihres Landes zu wenden, bleiben unberührt.

Bei Abweichungen zwischen den Sprachfassungen dieses Dokuments hat der italienische Text Vorrang.
