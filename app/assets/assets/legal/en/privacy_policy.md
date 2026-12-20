# Privacy Policy -- Portfolio Manager by PluriFin

**Version**: 1.0.6
**Last update**: 2026-12-20
**Original language**: Italian (if the language versions differ, the Italian text prevails)

---

## 1. Data controller

- **Controller**: Filippo Salemi, a natural person (independent developer) operating under the PluriFin brand
- **Country**: Italy
- **Email for privacy matters and for exercising your rights**: `gdpr@plurifin.app`
- **General email**: `info@plurifin.app`

No Data Protection Officer (DPO) is appointed: the controller is a natural person and the activity does not fall within the cases listed in art. 37 of Regulation (EU) 2016/679 ("GDPR").

This policy covers the Portfolio Manager app, its web version (`plurifin.app/app/`) and the `plurifin.app` website.

## 2. Summary

- Your portfolio data (portfolios, positions, goals, settings) is stored on your device. In the Android app it is encrypted; in the web version it stays in the browser without encryption.
- PluriFin has no server that receives your data: the app requires no account and sends nothing to PluriFin.
- Some connections happen automatically and do not contain your portfolio data: the download of public market data and, on Android, the requests to Google Play about plans and purchases (sections 4.1 and 4.2).
- Other data leaves the device only if you turn on a feature that needs it: AI analysis with your Gemini key, prices with your EODHD or FMP key, crash diagnostics (sections 4.3, 4.4 and 4.5).
- The app contains no advertising and no usage analytics, and PluriFin does not sell data.
- You can view, export and delete your data from the app, within the limits described in sections 6 and 7.

## 3. Data stored on the device

### 3.1 What is stored

- **Portfolios and positions**: the data you enter or import from broker statements, for example account name and identifier, securities (ticker and name), quantities, prices, currencies, costs and results; if the imported statement contains them, also investor profile data (for example name, account type, age, objectives, estimated net worth).
- **Goals**: title, amount, deadline and contributions.
- **Settings**: language, currency, theme, rebalancing targets, the last screen you had open (to return to it if you reopen the app within 10 minutes) and other preferences.
- **Consent record** (section 3.3) and **trial and purchase status** (section 3.4).
- **API keys** you enter for Gemini and for market-data providers.
- **Public market data** that has been downloaded (section 4.1), in a cache folder; in the web version the app does not save it.
- **Technical flags**, stored without encryption in the system preferences reserved to the app (SharedPreferences) and holding none of your portfolio data: the chosen language (which the translation library, easy_localization, also saves there), whether you completed the introduction and saw the information screens, your crash-diagnostics choice, the counters used for the rating request (number of imports, number of positions entered by hand, date of the last request; section 4.2), the status of the notice about updates to this policy (section 11), whether you confirmed the device-check notice (section 8), the flags of internal migrations already run and two flags that record a reset of the local data that was started and a damaged part that was removed (section 7), which the app, except the web version, also copies into a small file in its own storage.
- **Crash reports** waiting to be sent, if any were produced (section 4.5).

When you import a statement (CSV or PDF), the file is read on the device: the app keeps the extracted data, not a copy of the file. Any temporary copy created to read it is deleted right after reading.

### 3.2 How it is protected

- In the Android app, portfolios, goals, settings, the consent record and the trial and purchase status are saved in a local database (Hive) encrypted with AES-256 (CBC).
- The encryption key (32 bytes) is generated on the device and kept in the operating system's secure storage (on Android, protected by the Android Keystore). It is never sent off the device.
- The integrity of each record is checked with Hive's CRC32 check: it detects damaged data or a wrong key and is not a cryptographic signature.
- API keys are saved in the same secure storage of the operating system, never in the database.
- Technical flags and downloaded market data are saved without encryption and do not contain your portfolio data.
- The export file (section 6) contains your portfolio data and is not encrypted. The app does not keep it: you save it, wherever you choose.
- In the web version all data, including the API keys you enter, stays in the browser's storage (IndexedDB and localStorage) without the encryption of the Android app.

### 3.3 Consent record

When you accept a legal document in the app, the app records on the device the document, the version, the date and time (UTC) and, for documents included in the app, a SHA-256 fingerprint of the exact text you were shown in your language. The record serves to demonstrate consent (art. 7.1 GDPR); legal basis: compliance with a legal obligation (art. 6.1.c GDPR). The "Clear All Data" function does not delete it (section 7).

### 3.4 Free trial and purchases (Android)

- On first launch the app starts a 7-day free trial. To manage it, it generates a random value on the device and derives an identifier from it (a SHA-256 fingerprint), which it keeps on the device together with the trial start and end dates. The identifier is not derived from device or account identifiers and is not sent to anyone.
- Purchases go through Google Play. The app receives from Google Play the outcome of purchases of its own plans and keeps the active plan and its dates on the device; it does not receive payment details. The app does not send the purchase receipt or other purchase data to PluriFin servers: the receipt goes back to Google Play only, which uses it to confirm the purchase.
- In the web version the trial and purchases are not available.

## 4. Data that leaves the device

### 4.1 Public market data (automatic)

When the app starts (including the first time, before the introduction) and when it loads or refreshes market data, it downloads the public files `top_movers.json` and `prices_index.json`, published by PluriFin on GitHub Pages and, for the `plurifin.app` domain, delivered through Cloudflare. At startup it always downloads `top_movers.json` and, if it has not done so that day, `prices_index.json` too; without an EODHD or FMP key it downloads `prices_index.json` again when it refreshes the prices of your positions, following the chosen refresh frequency or when you tap Refresh. The request does not contain your portfolio data: whoever hosts the files receives only the technical data of the connection (for example IP address, date and time, client type). If you have not entered an EODHD or FMP key, the prices of your positions are looked up in the downloaded file, on the device. Legal basis: legitimate interest in providing up-to-date market data (art. 6.1.f GDPR).

### 4.2 Google Play (Android only)

- At every start the app asks Google Play, through the Play Store app on the device, for the prices of its plans and, if you have no active paid plan, whether you have purchases to restore. When you buy a plan, payment is handled entirely by Google Play.
- As the developer, PluriFin can see in the Google Play Console the order information that Google makes available (for example order number, product and date) and uses it only to manage purchases, refunds and support requests.
- After some imports or added positions, or some days after a purchase, the app may ask you to rate it with the Google Play review window, at most once every 90 days. "Clear All Data" also erases the date of the last request: after the deletion the window can come back before 90 days have passed. What you write there is handled by Google Play.
- Legal basis: performance of the contract (art. 6.1.b GDPR). Processing carried out by Google Play is governed by Google's privacy policy.

### 4.3 AI analysis (Gemini, optional)

It works only if you enter your own Google Gemini API key in Settings, and it is not available in the web version. When you request an analysis or write in the chat, the app sends directly to Google (Gemini API), with your key:

- for the analysis: a portfolio summary (account name and identifier as shown in the app, base currency, value, cost, result and number of positions) and the sections you choose among main positions (up to 50: ticker, name, type, sector, quantity, price, value, cost, result), allocations by sector, instrument type, region and currency, concentration metrics, account statistics, historical returns and investor profile (name, account type, age, objectives, estimated net worth);
- for the chat: account name, base currency, total value and result, number of positions and the 10 largest positions (ticker, value and percentage result), together with the messages of the current conversation;
- your question or request.

Before sending an analysis you can open an exact preview of the text that will be sent. Checking the key from Settings sends Google only a test request, with no portfolio data. The request goes from your device to Google without passing through PluriFin, which neither receives nor stores it; the [Gemini API terms](https://ai.google.dev/terms) you accepted with Google apply. If you remove the key, no request is sent from that moment on. Legal basis: performance of the contract, at your request (art. 6.1.b GDPR).

### 4.4 Prices from EODHD or FMP (optional)

If you enter an EODHD or Financial Modeling Prep (FMP) API key, when the app loads or refreshes market data (for example when the main screen opens) it sends directly to the provider, with your key, the tickers of your positions to get their prices; with an FMP key it may also request prices and changes of the securities shown in the market lists. If you have both keys, EODHD is used for position prices. No other portfolio data is sent and the request does not pass through PluriFin. Legal basis: performance of the contract, at your request (art. 6.1.b GDPR).

### 4.5 Crash diagnostics (optional, Android only)

- The "Anonymous crash diagnostics" switch (Settings > Privacy) stays off until you turn it on.
- When an unexpected error occurs, or a startup error that the app handled itself (for example local storage that could not be opened), Google's Firebase Crashlytics SDK prepares a report and keeps it on the device, even with the switch off.
- With the switch off nothing is sent. When you turn it on, the app starts sending Google the reports kept until then and, from then on, new ones. When you turn it off, sending stops and unsent reports stay on the device; they are deleted if you uninstall the app or clear its data from the system settings.
- According to Google's documentation a report contains: the error trace (obfuscated in published versions), the type and message of the error, date and time, app identifier and version, operating system and version, device model, processor architecture, available memory and storage, some device states (for example screen orientation, whether the app was in the foreground or background, whether the device is rooted) and random installation identifiers, including the Firebase installation ID.
- The app does not add your portfolio data, API keys or the content of AI conversations to the reports.
- Google processes the reports on behalf of PluriFin and, according to its documentation, keeps them for 90 days before starting their deletion. Legal basis: your consent (art. 6.1.a GDPR), which you can withdraw at any time by turning the switch off.
- On iOS, on computers and in the web version diagnostics are not active.

### 4.6 Web version

- The web version runs in the browser: data stays in the browser's storage (section 3.2), and it does not include AI analysis, importing, goals, the trial or purchases.
- To run, the browser downloads the Flutter graphics engine from the same `plurifin.app` domain and, from Google's servers, some fonts not included in the app (`fonts.gstatic.com`): Google receives the technical data of the connection (for example IP address and browser type).
- The pages of the web version are served by GitHub Pages through Cloudflare (section 10).
- If you enter an EODHD or FMP key, the rules of section 4.4 apply.

### 4.7 Keys for other providers

In Settings you can also save keys for Alpha Vantage, Twelve Data, Finnhub, Polygon.io, Marketstack, Tiingo and Nasdaq Data Link, and Stooq, which needs no key, is listed. In this version the app does not use these providers: it sends them no data and the keys stay on the device.

## 5. Recipients and transfers outside the European Union

The only parties that can receive data through the app or the website are:

- **Google**: Google Play (section 4.2), the Gemini API if you use it with your key (section 4.3), Firebase Crashlytics if you turn on diagnostics (section 4.5), the font servers `fonts.gstatic.com` for the web version (section 4.6) and, on some Android devices, the service through which the operating system obtains its own attestation keys (section 8). [Google Privacy Policy](https://policies.google.com/privacy)
- **EODHD** and **Financial Modeling Prep (FMP)**, only if you enter their key (section 4.4). [EODHD privacy policy](https://eodhd.com/financial-academy/privacy-policy/), [FMP privacy policy](https://site.financialmodelingprep.com/privacy-policy)
- **GitHub, Inc.** (GitHub Pages), which hosts the website, the web version and the market-data files and receives the technical data of the connections. [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare, Inc.**, which delivers the `plurifin.app` domain and receives the technical data of the connections and, in case of connection errors, the reports that the browser sends it. [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)

When you use your own key for Gemini, EODHD or FMP, the request starts from your device and the relationship is between you and the provider, under the terms you accepted with it: PluriFin does not see the request.

Google, GitHub and Cloudflare are based in the United States. Transfers take place on the basis of the EU-US Data Privacy Framework for the companies that participate in it (the list is public at [dataprivacyframework.gov](https://www.dataprivacyframework.gov/list)) or of the European Commission's standard contractual clauses. For EODHD and FMP the terms you accepted with them apply. If you do not turn on the optional features, only the technical data of the connections described in sections 4.1, 4.2 and 4.6 leaves the device, plus any operating-system key request described in section 8.

## 6. Your rights

You have the right of access, rectification, erasure, restriction, portability and objection (arts. 15-22 GDPR), the right to withdraw your consent at any time without affecting processing already carried out, and the right to lodge a complaint with a supervisory authority: in Italy the [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/), or the authority of the country where you live.

Since the data is on your device, most rights are exercised directly in the app:

- **Access and rectification**: you view and edit portfolios, positions and goals in the app.
- **Export**: Settings > Data Management > "Export Data", or Settings > About > Legal documents > "Export my data (GDPR)", creates a JSON file with portfolios and positions, goals, settings (without API keys), the consent record and the trial and purchase status. Before creating it the app tells you that the file is not encrypted and asks you to confirm; then you choose where to save it with the system save window (on Android, for example, the Download folder). In the web version the browser downloads it like any other download. The app keeps no copy of the file.
- **Erasure**: Settings > Data Management > "Clear All Data" (section 7), or uninstalling the app.
- **Withdrawing consent to crash diagnostics**: turn the switch off (section 4.5).
- **Restriction and objection**: do not turn on, or turn off, the optional features, by removing the key or turning the switch off.

For anything else write to `gdpr@plurifin.app`. We reply within one month of receipt (art. 12.3 GDPR), in the language of the request. PluriFin keeps no copies of the data on your device.

## 7. Retention and deletion

- Data on the device remains until you delete it (a single item, or with "Clear All Data") or uninstall the app. The exception is a damaged part that the app can no longer read: to open the rest, the app can remove it, with a notice in the Android app and without one in the web version.
- "Clear All Data" turns off crash diagnostics (section 4.5) and deletes portfolios, goals, settings, saved API keys, technical flags, the export copies left in the app's storage by earlier versions and the temporary import and export files. It does not delete the consent record, the trial and purchase status, the downloaded public market data or crash reports waiting to be sent.
- If the app cannot open the data stored on the device, the "Local data is locked" screen offers "Start over and delete local data": after you confirm, it deletes portfolios, goals, settings, the consent record and the trial and purchase status and, in the Android app, also the encryption key. Saved API keys, technical flags, the downloaded public market data and crash reports waiting to be sent stay on the device.
- The files you exported (section 6) stay where you saved them: the app does not keep them and does not delete them, neither with "Clear All Data" nor when you uninstall it.
- In the Android app, everything the app keeps is deleted by uninstalling the app or clearing its data from the system settings; in the web version, by clearing the site's data in the browser.
- Crash reports that have been sent are kept by Google for 90 days (section 4.5).
- With the providers you use with your own key (Google Gemini, EODHD, FMP), retention is governed by their terms.
- If you write to us, we keep the message and your address for as long as needed to handle the request and to show that we handled it.

## 8. Security

- AES-256 encryption of local data in the Android app, with the key in the operating system's secure storage (section 3.2).
- Encrypted connections: the addresses set in the app for market data, Gemini, EODHD and FMP are all HTTPS addresses. In the Android app the network security configuration also disables unencrypted traffic, but only for the system's network components that apply it: the connections the app opens with its own code, including those just listed, do not go through it and rely on the HTTPS addresses.
- On Android, screenshots and screen recording are blocked (FLAG_SECURE) on the screens with portfolio data: the main screen with the Portfolio, Market, Rebalancing and Goals tabs, position details, adding and editing positions, import, portfolio creation, AI analysis and chat.
- Android automatic backup is disabled (`android:allowBackup="false"`): the app's data is not included in Google Drive backups.
- Device check: on Android and iOS, at every start, the app looks on the device for some signs of a modified system (root or jailbreak), for example apps that grant root permissions. If it finds them, it shows a notice at startup, which comes back until you confirm it with its button, and a permanent notice at the top of Settings; if a later check no longer finds signs and then finds them again, the startup notice returns. It blocks no function and the result is not sent to anyone.
- Bootloader: on Android, when you open Settings, the app checks on the device whether the bootloader is unlocked. To find out, it creates a temporary key in the Android Keystore, reads its attestation certificate and deletes it at once. If the bootloader is unlocked and the system does not appear modified, a milder notice appears at the top of Settings; there are no notices at startup and no function is blocked. The result stays in memory while the app is open: it is neither saved nor sent. On some devices, to create the certificate, the operating system may connect to Google's servers to obtain its own attestation keys (remote key provisioning, RKP): this is an operating-system function managed by Google, to which the app adds no data.
- In the web version these checks are not run.
- Published Android versions are built with Dart code obfuscation.
- The app does not write log files containing your data.
- No measure is infallible: on a compromised device the protection of local data is reduced.

## 9. Minors

The app is not intended for people under 18 and PluriFin does not knowingly collect data from minors. A parent or guardian who believes that a minor has given us data can write to `gdpr@plurifin.app`.

## 10. Cookies and website

- The Android app does not use cookies.
- The `plurifin.app` website and the web version are hosted on GitHub Pages and delivered through Cloudflare. The pages set no cookies and contain no analytics or advertising tools. GitHub and Cloudflare process the technical data of the connections (for example IP address) to deliver and protect the service, under their privacy policies (section 5).
- The web version keeps data in the browser's storage (section 3.2), not in cookies.
- The website has no sign-up forms: its contacts are email addresses (section 12). If you write to us, section 7 applies.

## 11. Changes to this policy

- When we change this policy substantially we increase the version number shown at the top.
- On the first start after the app update that contains the new version, the app takes you back to the introduction: to continue you must accept the new version in the last step. Until you accept it, the app stays on the introduction.
- After you accept it, for 30 days the Portfolio tab of the main screen shows a notice that names the new version and opens the text. You can close it with "Close"; otherwise it disappears by itself when the 30 days are over. The notice appears only if you had accepted an earlier version; if you use "Clear All Data", a notice you already closed may reappear until the 30 days are over.
- The version in force is published in the app and on the `plurifin.app` website. Earlier versions are available on request at `gdpr@plurifin.app`.

## 12. Contacts

- Privacy and exercising your rights: `gdpr@plurifin.app`
- Privacy and security: `privacy@plurifin.app`
- Support: `support@plurifin.app`
- Legal matters: `legal@plurifin.app`
- General contact: `info@plurifin.app`

## 13. Applicable law

This policy is governed by Regulation (EU) 2016/679 (GDPR) and by Italian law. For disputes, the consumer's court has jurisdiction under Italian Legislative Decree 206/2005 (Consumer Code). This is without prejudice to the more favourable consumer rules of the country where you live and to your right to contact the supervisory authority of your country.

In case of discrepancy between the language versions of this document, the Italian text prevails.
