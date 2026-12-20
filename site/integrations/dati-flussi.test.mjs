// IL RIASSUNTO DELLA PRIVACY NON TACE I FLUSSI (S424, corsia PMSITE).
//
// `finance.dati` e' la versione corta dell'informativa. Il doc-reviewer S424
// (DOCPRIV_VERDETTO, due WARN) vi ha trovato due silenzi rispetto alla privacy
// 1.0.6, in sei lingue:
//  W1. La voce "A terzi, solo se l'utente lo accende" taceva due flussi
//      AUTOMATICI verso Google: l'app Android interroga Google Play a ogni
//      avvio (privacy sez. 2 e 4.2; `subscription_bloc.dart` `_onLoad` ->
//      `catalog()` fuori dal web, lanciato da `main.dart` all'avvio) e la
//      versione web scarica font da `fonts.gstatic.com` (privacy 4.6;
//      `app-web-deploy.yml`: il CDN e' tolto solo per CanvasKit).
//  W2. La voce di Gemini elencava "titoli, quantita', prezzi medi", ma
//      l'analisi manda anche nome e identificativo del conto e, se scelto, il
//      profilo dell'investitore (privacy 4.3; `analysis_prompt_builder.dart`
//      `Account: name (id)` e `_writeInvestorProfile`).
// Questo presidio cade se una delle due voci torna a tacere: lo provano i
// mutanti in fondo, costruiti sulle frasi STORICHE di ogni lingua.
//
// S424 PMDE (DOCPRIV2_VERDETTO, due NIT):
//  N1. La voce automatico taceva il terzo flusso verso Google: su alcuni
//      Android il controllo del bootloader fa chiedere al sistema le chiavi di
//      attestazione ai server di Google (RKP, privacy 1.0.6 sez. 5 e 8).
//  N2. Voce e paragrafo di Gemini davano le posizioni come sempre inviate:
//      nell'analisi e' fisso solo il riepilogo (`analysis_preset.dart`
//      `_alwaysOn = {coreSummary}`, il pannello lascia togliere le altre
//      sezioni), ma la chat manda SEMPRE le 10 posizioni di valore maggiore
//      (`gemini_service.dart` `_buildSystemPrompt`, `take(10)`; privacy 4.3).
//      Il riassunto deve dire entrambe le cose: la scelta e la chat.
//
// S424 PMSITE2 (DOCPRIV3_VERDETTO, un BLOCK e due NIT):
//  B1. "posizioni, altre sezioni e profilo vanno solo se l'utente li include"
//      era falso: la pagina si apre su `fullReview` con posizioni e sezioni
//      gia' spuntate (`analysis_page.dart` `_selectedPreset` e `initState`,
//      `analysis_preset.dart` `fullReview.requiredSlices`), quindi senza
//      toccare nulla partono fino a 50 posizioni
//      (`analysis_prompt_builder.dart` `maxPositionsInPrompt`). Solo il
//      profilo, in nessun preset, aspetta che l'utente lo aggiunga. Il
//      riassunto dice ora: vanno quando l'analisi scelta le include (SCELTA),
//      la completa predefinita le include (PREDEFINITA), si tolgono prima
//      dell'invio (TOGLIERE), il profilo solo se aggiunto (PROFILO_AGGIUNTO);
//      la frase vecchia (SCELTA_VECCHIA) e' un difetto ovunque in `finance`.
//  N1. Il tetto di 90 giorni della recensione riparte con "Cancella Tutti i
//      Dati" (`LocalStorageService.clearAllData` -> `_prefs.clear()` cancella
//      `review.last_request_iso_v1`; privacy 1.0.6 sez. 4.2): AZZERA.
//  N2. La chat manda anche i messaggi precedenti della conversazione
//      (`ai_chat_bloc.dart` `historyPayload` -> `conversationHistory`;
//      privacy 4.3): CHAT_STORIA.
//
// S424 PMPUB (DOCPRIV4_VERDETTO, un WARN): "il conteggio riparte da zero con
// Cancella Tutti i Dati" si leggeva come una nuova attesa di 90 giorni, cioe'
// il contrario del codice: `_prefs.clear()` cancella la data dell'ultima
// richiesta e `_withinPolicyWindow` senza data da' vero
// (`review_prompt_service.dart`), quindi la finestra puo' tornare PRIMA dei 90
// giorni. Il riassunto lo dice (PRIMA_DEI_90); la frase vecchia
// (AZZERA_VECCHIA) e' un difetto ovunque in `finance`.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const SITO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dizionari = readdirSync(path.join(SITO, 'src/i18n/testi')).filter((f) => f.endsWith('.ts'));

async function carica(file) {
  return (await import(new URL(`../src/i18n/testi/${file}`, import.meta.url).href)).default;
}
const copia = (t) => JSON.parse(JSON.stringify(t));

// Le parole che l'informativa usa, lingua per lingua (privacy 1.0.6, 4.3).
export const CONTO = {
  it: /identificativo del conto/,
  en: /account name and identifier/,
  es: /identificador de la cuenta/,
  fr: /identifiant du compte/,
  de: /Kennung des Kontos/,
  pt: /identificador da conta/,
};
export const PROFILO = {
  it: /profilo dell’investitore/,
  en: /investor profile/,
  es: /perfil del inversor/,
  fr: /profil de l’investisseur/,
  de: /Anlegerprofil/,
  pt: /perfil do investidor/,
};
// Il terzo flusso automatico (privacy 1.0.6, sez. 8): le chiavi di attestazione.
export const ATTESTAZIONE = {
  it: /chiavi di attestazione/,
  en: /attestation keys/,
  es: /claves de atestación/,
  fr: /clés d’attestation/,
  de: /Attestierungsschlüssel/,
  pt: /chaves de atestação/,
};
// L'analisi: oltre al riepilogo, posizioni e sezioni partono quando l'analisi
// scelta le include...
export const SCELTA = {
  it: /quando l’analisi scelta le include/,
  en: /when the chosen analysis includes them/,
  es: /cuando el análisis elegido las incluye/,
  fr: /quand l’analyse choisie les inclut/,
  de: /wenn die gewählte Analyse sie enthält/,
  pt: /quando a análise escolhida as inclui/,
};
// ...e l'analisi completa, che e' la predefinita, le include gia' spuntate...
export const PREDEFINITA = {
  it: /quella predefinita, le include già spuntate/,
  en: /the default one, includes them already ticked/,
  es: /la opción predeterminada, las incluye ya marcadas/,
  fr: /celle par défaut, les inclut déjà cochées/,
  de: /die voreingestellte, enthält sie schon angehakt/,
  pt: /a predefinida, inclui-as já marcadas/,
};
// ...ma l'utente le puo' togliere prima dell'invio...
export const TOGLIERE = {
  it: /prima dell’invio si possono togliere/,
  en: /can be unticked before sending/,
  es: /se pueden desmarcar antes del envío/,
  fr: /peuvent être décochées avant l’envoi/,
  de: /vor dem Senden lassen sie sich abwählen/,
  pt: /podem ser desmarcadas antes do envio/,
};
// ...mentre il profilo dell'investitore (in nessun preset) va solo se aggiunto.
export const PROFILO_AGGIUNTO = {
  it: /va solo se l’utente lo aggiunge/,
  en: /goes only if the user adds it/,
  es: /va solo si el usuario lo añade/,
  fr: /ne part que si l’utilisateur l’ajoute/,
  de: /geht nur mit, wenn Nutzer es hinzufügen/,
  pt: /só vai se o utilizador o acrescentar/,
};
// La frase di a9c4f2f (DOCPRIV3 BLOCK): posizioni e sezioni "solo se l'utente
// le include", cioe' un invio che parte gia' scelto detto come opt-in.
export const SCELTA_VECCHIA = {
  it: /se l’utente li include/,
  en: /if the user includes them/,
  es: /si el usuario los incluye/,
  fr: /si l’utilisateur les inclut/,
  de: /wenn Nutzer sie auswählen/,
  pt: /se o utilizador os incluir/,
};
// La recensione: il tetto di 90 giorni riparte con "Cancella Tutti i Dati"
// (nome del pulsante in `assets/translations/<l>.json`).
export const AZZERA = {
  it: /«Cancella Tutti i Dati»/,
  en: /“Clear All Data”/,
  es: /«Borrar Todos los Datos»/,
  fr: /«\u00a0Effacer Toutes les Données\u00a0»/,
  de: /„Alle Daten löschen“/,
  pt: /«Limpar Todos os Dados»/,
};
// ...e che proprio per questo la finestra puo' tornare prima dei 90 giorni.
export const PRIMA_DEI_90 = {
  it: /la finestra può tornare prima dei 90 giorni/,
  en: /the window can come back before 90 days have passed/,
  es: /la ventana puede volver antes de los 90 días/,
  fr: /la fenêtre peut revenir avant 90 jours/,
  de: /kann das Fenster nach dem Löschen schon vor Ablauf der 90 Tage wiederkommen/,
  pt: /a janela pode voltar antes dos 90 dias/,
};
// La frase di 99d24ff (DOCPRIV4 WARN): "il conteggio riparte da zero", letta
// come una nuova attesa di 90 giorni.
export const AZZERA_VECCHIA = {
  it: /riparte da zero/,
  en: /starts again from zero/,
  es: /vuelve a cero/,
  fr: /repart de zéro/,
  de: /beginnt von vorn/,
  pt: /recomeça do zero/,
};
// La chat: anche i messaggi precedenti della conversazione.
export const CHAT_STORIA = {
  it: /messaggi precedenti della conversazione/,
  en: /earlier messages of the conversation/,
  es: /mensajes anteriores de la conversación/,
  fr: /messages précédents de la conversation/,
  de: /früheren Nachrichten des Gesprächs/,
  pt: /mensagens anteriores da conversa/,
};
// La chat: le 10 posizioni di valore maggiore partono sempre.
export const CHAT10 = {
  it: /10 posizioni di valore maggiore/,
  en: /10 largest positions/,
  es: /10 posiciones de mayor valor/,
  fr: /10 positions les plus importantes/,
  de: /10 wertmäßig größten Positionen/,
  pt: /10 posições de maior valor/,
};
// Il termine che prometteva l'esclusiva ("solo se"): falso finche' esistono
// flussi automatici.
export const ESCLUSIVA = {
  it: /\bsolo se\b/i,
  en: /\bonly if\b/i,
  es: /\bsolo si\b/i,
  fr: /\bseulement si\b/i,
  de: /\bnur wenn\b/i,
  pt: /(^|\s)só se\b/i,
};
// L'elenco storico che faceva sembrare completo un invio parziale.
const ELENCO_STORICO = {
  it: 'titoli, quantità, prezzi medi',
  en: 'securities, quantities, average prices',
  es: 'títulos, cantidades, precios medios',
  fr: 'titres, quantités, prix moyens',
  de: 'Titel, Stückzahlen, Durchschnittskurse',
  pt: 'títulos, quantidades, preços médios',
};

const lingua = (file) => file.replace('.ts', '');
const voce = (t, id) => t.finance.dati.voci.find((v) => v.id === id);

function foglie(o, uscita = []) {
  if (typeof o === 'string') uscita.push(o);
  else if (Array.isArray(o)) o.forEach((v) => foglie(v, uscita));
  else if (o && typeof o === 'object') Object.values(o).forEach((v) => foglie(v, uscita));
  return uscita;
}

/** I silenzi del riassunto in una lingua: [] se dice entrambi i flussi. */
export function silenzi(t, l) {
  if (!(l in CONTO)) throw new Error(`lingua senza parole dell'informativa: ${l}`);
  const d = [];
  const auto = voce(t, 'automatico');
  if (!auto) d.push('manca la voce automatico');
  else {
    if (!/Google Play/.test(auto.descrizione)) d.push('automatico: tace Google Play');
    if (!/fonts\.gstatic\.com/.test(auto.descrizione)) d.push('automatico: tace i font da fonts.gstatic.com');
    if (!ATTESTAZIONE[l].test(auto.descrizione)) d.push('automatico: tace le chiavi di attestazione (RKP)');
    if (!AZZERA[l].test(auto.descrizione)) d.push('automatico: tace che il tetto di 90 giorni riparte con Cancella Tutti i Dati');
    if (!PRIMA_DEI_90[l].test(auto.descrizione)) d.push('automatico: tace che dopo Cancella Tutti i Dati la finestra puo\' tornare prima dei 90 giorni');
  }
  const ric = voce(t, 'su-richiesta');
  if (!ric) d.push('manca la voce su-richiesta');
  else {
    if (!/Gemini/.test(ric.descrizione)) d.push('su-richiesta: non nomina Gemini');
    if (!CONTO[l].test(ric.descrizione)) d.push('su-richiesta: tace nome e identificativo del conto');
    if (!PROFILO[l].test(ric.descrizione)) d.push('su-richiesta: tace il profilo dell\'investitore');
    for (const [re, cosa] of COSE_DI_GEMINI) if (!re[l].test(ric.descrizione)) d.push(`su-richiesta: ${cosa}`);
  }
  for (const v of t.finance.dati.voci) {
    if (ESCLUSIVA[l].test(v.termine)) d.push(`termine "${v.termine}": promette un'esclusiva che i flussi automatici smentiscono`);
  }
  // Ogni testo che elenca che cosa va a Gemini deve dire il conto e il profilo.
  for (const s of foglie(t.finance)) {
    if (s.includes(ELENCO_STORICO[l])) d.push(`elenco storico di Gemini: "${s.slice(0, 60)}..."`);
    if (AZZERA_VECCHIA[l].test(s)) d.push(`conteggio che riparte da zero: si legge come una nuova attesa di 90 giorni, ma la finestra puo' tornare prima: "${s.slice(0, 60)}..."`);
    if (SCELTA_VECCHIA[l].test(s)) d.push(`scelta vecchia: posizioni e sezioni date come opt-in, ma la predefinita le manda: "${s.slice(0, 60)}..."`);
  }
  return d;
}

// Che cosa ogni testo su Gemini deve dire, oltre a conto e profilo: [regex, silenzio].
const COSE_DI_GEMINI = [
  [SCELTA, 'tace che posizioni e sezioni vanno quando l\'analisi scelta le include'],
  [PREDEFINITA, 'tace che l\'analisi predefinita le include gia\' spuntate'],
  [TOGLIERE, 'tace che si possono togliere prima dell\'invio'],
  [PROFILO_AGGIUNTO, 'tace che il profilo va solo se l\'utente lo aggiunge'],
  [CHAT10, 'tace le 10 posizioni della chat'],
  [CHAT_STORIA, 'tace i messaggi precedenti della chat'],
];

/** I silenzi del paragrafo di Gemini della pagina Finance: [] se dice tutto. */
export function silenziParagrafo(t, l) {
  const paragrafo = t.finance.capitoli
    .flatMap((c) => c.paragrafi)
    .find((p) => /Gemini/.test(p) && CONTO[l].test(p));
  if (!paragrafo) return ['nessun paragrafo di finance.capitoli dice che a Gemini va il conto'];
  const d = [];
  if (!PROFILO[l].test(paragrafo)) d.push('paragrafo: tace il profilo');
  for (const [re, cosa] of COSE_DI_GEMINI) if (!re[l].test(paragrafo)) d.push(`paragrafo: ${cosa}`);
  return d;
}

test('dati: in sei lingue il riassunto dice i flussi automatici verso Google e tutto cio\' che va a Gemini', async () => {
  assert.deepEqual(dizionari.map(lingua).sort(), ['de', 'en', 'es', 'fr', 'it', 'pt']);
  for (const file of dizionari) {
    const t = await carica(file);
    assert.deepEqual(silenzi(t, lingua(file)), [], file);
  }
});

test('dati: la voce automatico viene PRIMA di quella su richiesta, e il paragrafo di Gemini della pagina dice conto e profilo', async () => {
  for (const file of dizionari) {
    const t = await carica(file);
    const l = lingua(file);
    const ids = t.finance.dati.voci.map((v) => v.id);
    assert.ok(ids.indexOf('automatico') >= 0 && ids.indexOf('automatico') < ids.indexOf('su-richiesta'), `${file}: ordine`);
    assert.deepEqual(silenziParagrafo(t, l), [], file);
  }
});

test('mutante, sei lingue: la voce storica (esclusiva, elenco corto, nessun flusso automatico) viene fermata', async () => {
  const STORICO = {
    it: ['A terzi, solo se l’utente lo accende', 'Con l’intelligenza artificiale accesa, la domanda e la composizione del portafoglio (titoli, quantità, prezzi medi) vanno a Google Gemini.'],
    en: ['To third parties, only if the user turns it on', 'With artificial intelligence on, the question and the portfolio’s composition (securities, quantities, average prices) go to Google Gemini.'],
    es: ['A terceros, solo si el usuario lo activa', 'Con la inteligencia artificial activada, la pregunta y la composición de la cartera (títulos, cantidades, precios medios) van a Google Gemini.'],
    fr: ['À des tiers, seulement si l’utilisateur l’active', 'Intelligence artificielle activée, la question et la composition du portefeuille (titres, quantités, prix moyens) vont à Google Gemini.'],
    de: ['An Dritte, nur wenn Nutzer es einschalten', 'Ist die künstliche Intelligenz eingeschaltet, gehen die Frage und die Zusammensetzung des Portfolios (Titel, Stückzahlen, Durchschnittskurse) an Google Gemini.'],
    pt: ['A terceiros, só se o utilizador o ativar', 'Com a inteligência artificial ativada, a pergunta e a composição da carteira (títulos, quantidades, preços médios) vão para o Google Gemini.'],
  };
  for (const file of dizionari) {
    const l = lingua(file);
    const m = copia(await carica(file));
    const ia = m.finance.dati.voci.findIndex((v) => v.id === 'automatico');
    m.finance.dati.voci.splice(ia, 1);
    const ir = m.finance.dati.voci.findIndex((v) => v.id === 'su-richiesta');
    m.finance.dati.voci[ir] = { termine: STORICO[l][0], descrizione: STORICO[l][1] };
    const d = silenzi(m, l);
    assert.ok(d.includes('manca la voce automatico'), `${file}: ${d}`);
    assert.ok(d.some((x) => x.startsWith('termine ')), `${file}: l'esclusiva passa`);
    assert.ok(d.some((x) => x.startsWith('elenco storico')), `${file}: l'elenco storico passa`);
  }
});

test('mutante, sei lingue: ciascun silenzio da solo fa rosso (Google Play, font, conto, profilo, attestazione, 90 giorni, scelta, predefinita, togliere, profilo aggiunto, chat, storia della chat)', async () => {
  for (const file of dizionari) {
    const l = lingua(file);
    const base = await carica(file);
    const casi = [
      ['automatico', /Google Play/g, 'X', 'tace Google Play'],
      ['automatico', /fonts\.gstatic\.com/g, 'X', 'tace i font'],
      ['su-richiesta', CONTO[l], 'X', 'tace nome e identificativo'],
      ['su-richiesta', PROFILO[l], 'X', 'tace il profilo'],
      ['automatico', ATTESTAZIONE[l], 'X', 'tace le chiavi di attestazione'],
      ['automatico', AZZERA[l], 'X', 'tace che il tetto di 90 giorni riparte'],
      ['automatico', PRIMA_DEI_90[l], 'X', 'tornare prima dei 90 giorni'],
      ['su-richiesta', SCELTA[l], 'X', 'vanno quando l\'analisi scelta le include'],
      ['su-richiesta', PREDEFINITA[l], 'X', 'l\'analisi predefinita le include'],
      ['su-richiesta', TOGLIERE[l], 'X', 'si possono togliere'],
      ['su-richiesta', PROFILO_AGGIUNTO[l], 'X', 'il profilo va solo se'],
      ['su-richiesta', CHAT10[l], 'X', 'tace le 10 posizioni'],
      ['su-richiesta', CHAT_STORIA[l], 'X', 'tace i messaggi precedenti'],
    ];
    for (const [id, da, a, atteso] of casi) {
      const m = copia(base);
      const v = m.finance.dati.voci.find((x) => x.id === id);
      v.descrizione = v.descrizione.replace(da, a);
      const d = silenzi(m, l);
      assert.equal(d.length, 1, `${file} ${atteso}: ${d}`);
      assert.match(d[0], new RegExp(atteso));
    }
  }
});

test('confine: il termine con "solo" ma senza esclusiva condizionale resta lecito; "only if" in un\'altra voce no', async () => {
  const t = copia(await carica('en.ts'));
  t.finance.dati.voci[0].termine = 'Only on the phone';
  assert.deepEqual(silenzi(t, 'en'), []);
  t.finance.dati.voci[0].termine = 'Elsewhere, only if asked';
  assert.equal(silenzi(t, 'en').length, 1);
});

test('errore: un dizionario senza voci o con una lingua ignota non passa in silenzio', async () => {
  const t = copia(await carica('it.ts'));
  t.finance.dati.voci = [];
  assert.deepEqual(silenzi(t, 'it'), ['manca la voce automatico', 'manca la voce su-richiesta']);
  assert.throws(() => silenzi(copia(t), 'xx'));
});

test('mutante, sei lingue: il paragrafo di Gemini che torna a tacere profilo, scelta o chat viene fermato, uno alla volta', async () => {
  for (const file of dizionari) {
    const l = lingua(file);
    const casi = [
      [PROFILO[l], 'tace il profilo'],
      [SCELTA[l], 'vanno quando l\'analisi scelta'],
      [PREDEFINITA[l], 'l\'analisi predefinita'],
      [TOGLIERE[l], 'si possono togliere'],
      [PROFILO_AGGIUNTO[l], 'il profilo va solo se'],
      [CHAT10[l], 'tace le 10 posizioni'],
      [CHAT_STORIA[l], 'tace i messaggi precedenti'],
    ];
    for (const [re, atteso] of casi) {
      const m = copia(await carica(file));
      let toccati = 0;
      for (const c of m.finance.capitoli) {
        c.paragrafi = c.paragrafi.map((p) => {
          if (/Gemini/.test(p) && CONTO[l].test(p) && re.test(p)) { toccati += 1; return p.replace(re, 'X'); }
          return p;
        });
      }
      assert.equal(toccati, 1, `${file} ${atteso}: il paragrafo vero non dice la frase`);
      const d = silenziParagrafo(m, l);
      assert.equal(d.length, 1, `${file} ${atteso}: ${d}`);
      assert.ok(d[0].includes(atteso), `${file}: ${d}`);
    }
    // Il paragrafo che non dice piu' il conto non viene piu' trovato: rosso.
    const senza = copia(await carica(file));
    for (const c of senza.finance.capitoli) c.paragrafi = c.paragrafi.map((p) => p.replace(CONTO[l], 'X'));
    assert.deepEqual(silenziParagrafo(senza, l), ['nessun paragrafo di finance.capitoli dice che a Gemini va il conto'], file);
  }
});

// Le clausole di a9c4f2f fermate da DOCPRIV3 (paragrafo di finance.capitoli).
const CLAUSOLA_A9C4F2F = {
  it: 'mentre posizioni, altre sezioni e profilo dell’investitore vanno solo se l’utente li include',
  en: 'while positions, other sections and the investor profile go only if the user includes them',
  es: 'mientras que las posiciones, las demás secciones y el perfil del inversor van solo si el usuario los incluye',
  fr: 'tandis que les positions, les autres sections et le profil de l’investisseur ne partent que si l’utilisateur les inclut',
  de: 'Positionen, übrige Abschnitte und das Anlegerprofil gehen nur mit, wenn Nutzer sie auswählen',
  pt: 'enquanto as posições, as outras secções e o perfil do investidor só vão se o utilizador os incluir',
};

test('mutante, sei lingue: la frase vecchia ("solo se l\'utente li include") torna nella voce o nel paragrafo e da sola fa rosso', async () => {
  for (const file of dizionari) {
    const l = lingua(file);
    assert.ok(SCELTA_VECCHIA[l].test(CLAUSOLA_A9C4F2F[l]), `${file}: la regex non riconosce la clausola di a9c4f2f`);
    // Nella voce su-richiesta, accanto al testo curato.
    const m = copia(await carica(file));
    const v = m.finance.dati.voci.find((x) => x.id === 'su-richiesta');
    v.descrizione = `${v.descrizione} ${CLAUSOLA_A9C4F2F[l]}.`;
    const d = silenzi(m, l);
    assert.equal(d.length, 1, `${file} voce: ${d}`);
    assert.ok(d[0].startsWith('scelta vecchia'), `${file}: ${d}`);
    // Nel paragrafo di Gemini della pagina.
    const p = copia(await carica(file));
    let toccati = 0;
    for (const c of p.finance.capitoli) {
      c.paragrafi = c.paragrafi.map((x) => {
        if (/Gemini/.test(x) && CONTO[l].test(x)) { toccati += 1; return `${x} ${CLAUSOLA_A9C4F2F[l]}.`; }
        return x;
      });
    }
    assert.equal(toccati, 1, `${file}: paragrafo di Gemini non trovato`);
    const dp = silenzi(p, l);
    assert.equal(dp.length, 1, `${file} paragrafo: ${dp}`);
    assert.ok(dp[0].startsWith('scelta vecchia'), `${file}: ${dp}`);
  }
});

test('confine: le frasi nuove non sono la frase vecchia, e il profilo "solo se lo aggiunge" resta lecito', async () => {
  for (const file of dizionari) {
    const l = lingua(file);
    const t = await carica(file);
    const testi = foglie(t.finance);
    assert.equal(testi.filter((s) => SCELTA_VECCHIA[l].test(s)).length, 0, file);
    // Ogni frase nuova compare due volte: voce su-richiesta e paragrafo.
    for (const re of [SCELTA, PREDEFINITA, TOGLIERE, PROFILO_AGGIUNTO, CHAT_STORIA]) {
      assert.equal(testi.filter((s) => re[l].test(s)).length, 2, `${file} ${re[l]}`);
    }
    assert.equal(SCELTA_VECCHIA[l].test(PROFILO_AGGIUNTO[l].source), false, `${file}: profilo aggiunto scambiato per la frase vecchia`);
  }
});

// Le parentesi di 99d24ff fermate da DOCPRIV4 (voce automatico): "il conteggio
// riparte da zero", che si legge come una nuova attesa di 90 giorni.
const PARENTESI_99D24FF = {
  it: '(il conteggio riparte da zero con «Cancella Tutti i Dati»)',
  en: '(the count starts again from zero with “Clear All Data”)',
  es: '(el recuento vuelve a cero con «Borrar Todos los Datos»)',
  fr: '(le décompte repart de zéro avec «\u00a0Effacer Toutes les Données\u00a0»)',
  de: '(die Zählung beginnt von vorn mit „Alle Daten löschen“)',
  pt: '(a contagem recomeça do zero com «Limpar Todos os Dados»)',
};

test('mutante, sei lingue: la parentesi di 99d24ff al posto della frase vera viene fermata (tace il prima, dice il conteggio che riparte)', async () => {
  for (const file of dizionari) {
    const l = lingua(file);
    const m = copia(await carica(file));
    const auto = m.finance.dati.voci.find((v) => v.id === 'automatico');
    // La frase vera intera (dal pulsante al punto) torna la parentesi storica.
    const frase = new RegExp(`${AZZERA[l].source}[^.]*${PRIMA_DEI_90[l].source}[^.]*\\.`);
    assert.ok(frase.test(auto.descrizione), `${file}: la frase vera non c'e'`);
    auto.descrizione = auto.descrizione.replace(frase, PARENTESI_99D24FF[l]);
    const d = silenzi(m, l);
    assert.equal(d.length, 2, `${file}: ${d}`);
    assert.ok(d.some((x) => x.includes('tornare prima dei 90 giorni')), `${file}: ${d}`);
    assert.ok(d.some((x) => x.startsWith('conteggio che riparte da zero')), `${file}: ${d}`);
  }
});

test('mutante e confine: la frase vecchia e\' un difetto in qualunque testo di finance; "zero" da solo no', async () => {
  for (const file of dizionari) {
    const l = lingua(file);
    const m = copia(await carica(file));
    m.finance.capitoli[0].paragrafi.push(`X ${PARENTESI_99D24FF[l]}`);
    const d = silenzi(m, l);
    assert.equal(d.length, 1, `${file}: ${d}`);
    assert.ok(d[0].startsWith('conteggio che riparte da zero'), `${file}: ${d}`);
  }
  const t = copia(await carica('it.ts'));
  t.finance.capitoli[0].paragrafi.push('Nessuna commissione: zero euro, e il conto parte da zero.');
  assert.deepEqual(silenzi(t, 'it'), []);
});
