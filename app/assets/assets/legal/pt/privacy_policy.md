# Política de Privacidade -- Portfolio Manager by PluriFin

**Versão**: 1.0.6
**Última atualização**: 2026-12-20
**Idioma original**: italiano (em caso de diferença entre as versões linguísticas prevalece o texto italiano)

---

## 1. Responsável pelo tratamento

- **Responsável**: Filippo Salemi, pessoa singular (programador independente), que opera com a marca PluriFin
- **País**: Itália
- **Email para privacidade e para exercer os seus direitos**: `gdpr@plurifin.app`
- **Email geral**: `info@plurifin.app`

Não foi designado um encarregado da proteção de dados (DPO): o responsável é uma pessoa singular e a atividade não se enquadra nos casos previstos no art. 37 do Regulamento (UE) 2016/679 («RGPD»).

Esta política abrange a app Portfolio Manager, a sua versão web (`plurifin.app/app/`) e o site `plurifin.app`.

## 2. Resumo

- Os dados da sua carteira (carteiras, posições, objetivos, definições) são guardados no seu dispositivo. Na app para Android estão cifrados; na versão web ficam no navegador sem cifragem.
- A PluriFin não tem um servidor que receba os seus dados: a app não exige conta e não envia nada à PluriFin.
- Algumas ligações acontecem automaticamente e não contêm os dados da sua carteira: a transferência de dados de mercado públicos e, no Android, os pedidos ao Google Play sobre planos e compras (secções 4.1 e 4.2).
- Outros dados só saem do dispositivo se ativar uma função que precise deles: a análise com inteligência artificial com a sua chave Gemini, os preços com a sua chave EODHD ou FMP, o diagnóstico de falhas (secções 4.3, 4.4 e 4.5).
- A app não contém publicidade nem ferramentas de análise de utilização (analytics), e a PluriFin não vende dados.
- Pode ver, exportar e apagar os seus dados a partir da app, com os limites descritos nas secções 6 e 7.

## 3. Dados guardados no dispositivo

### 3.1 O que é guardado

- **Carteiras e posições**: os dados que introduz ou importa dos extratos da corretora, por exemplo nome e identificador da conta, títulos (ticker e nome), quantidades, preços, moedas, custos e resultados; se o extrato importado os contiver, também os dados do perfil do investidor (por exemplo nome, tipo de conta, idade, objetivos, património estimado).
- **Objetivos**: título, montante, prazo e contribuições.
- **Definições**: idioma, moeda, tema, objetivos de reequilíbrio, o último ecrã aberto (para voltar a ele se reabrir a app dentro de 10 minutos) e outras preferências.
- **Registo de consentimentos** (secção 3.3) e **estado do período experimental e das compras** (secção 3.4).
- **Chaves API** que introduz para o Gemini e para os fornecedores de dados de mercado.
- **Dados de mercado públicos** transferidos (secção 4.1), numa pasta de cache; na versão web a app não os guarda.
- **Indicadores técnicos**, guardados sem cifragem nas preferências do sistema reservadas à app (SharedPreferences) e sem dados da sua carteira: o idioma escolhido (que a biblioteca de traduções, easy_localization, também guarda aí), se concluiu a apresentação inicial e viu os ecrãs informativos, a sua escolha sobre o diagnóstico de falhas, os contadores usados para o pedido de avaliação (número de importações, número de posições inseridas à mão, data do último pedido; secção 4.2), o estado do aviso de atualização desta política (secção 11), se confirmou o aviso sobre a verificação do dispositivo (secção 8), os indicadores das migrações internas já executadas e dois indicadores que registam uma reposição dos dados locais iniciada e uma parte danificada removida (secção 7), que a app, exceto a versão web, copia também para um pequeno ficheiro na sua própria memória.
- **Relatórios de falhas** a aguardar envio, se tiverem sido produzidos (secção 4.5).

Quando importa um extrato (CSV ou PDF), o ficheiro é lido no dispositivo: a app guarda os dados extraídos, não uma cópia do ficheiro. A eventual cópia temporária criada para o ler é eliminada logo após a leitura.

### 3.2 Como são protegidos

- Na app para Android, as carteiras, os objetivos, as definições, o registo de consentimentos e o estado do período experimental e das compras são guardados numa base de dados local (Hive) cifrada com AES-256 (CBC).
- A chave de cifragem (32 bytes) é gerada no dispositivo e guardada no armazenamento seguro do sistema operativo (no Android, protegido pelo Android Keystore). Nunca é enviada para fora do dispositivo.
- A integridade de cada registo é verificada com o controlo CRC32 do Hive: serve para detetar dados danificados ou uma chave errada e não é uma assinatura criptográfica.
- As chaves API são guardadas no mesmo armazenamento seguro do sistema operativo, nunca na base de dados.
- Os indicadores técnicos e os dados de mercado transferidos são guardados sem cifragem e não contêm os dados da sua carteira.
- O ficheiro de exportação (secção 6) contém os dados da sua carteira e não está cifrado. A app não o guarda: é o utilizador que o guarda, onde escolher.
- Na versão web todos os dados, incluindo as chaves API que introduz, ficam no armazenamento do navegador (IndexedDB e localStorage) sem a cifragem da app para Android.

### 3.3 Registo de consentimentos

Quando aceita um documento legal na app, a app regista no dispositivo o documento, a versão, a data e a hora (UTC) e, para os documentos incluídos na app, uma impressão digital SHA-256 do texto exato que lhe foi apresentado no seu idioma. O registo serve para demonstrar o consentimento (art. 7.1 RGPD); fundamento jurídico: cumprimento de uma obrigação legal (art. 6.1.c RGPD). A função «Limpar Todos os Dados» não o elimina (secção 7).

### 3.4 Período experimental gratuito e compras (Android)

- No primeiro arranque a app ativa um período experimental gratuito de 7 dias. Para o gerir, gera no dispositivo um valor aleatório e obtém dele um identificador (uma impressão digital SHA-256), que guarda no dispositivo juntamente com as datas de início e de fim do período experimental. O identificador não deriva de identificadores do dispositivo ou da conta e não é enviado a ninguém.
- As compras são feitas através do Google Play. A app recebe do Google Play o resultado das compras dos seus próprios planos e guarda no dispositivo o plano ativo e as respetivas datas; não recebe os dados de pagamento. A app não envia o recibo de compra nem outros dados da compra para servidores da PluriFin: o recibo volta apenas ao Google Play, que o usa para confirmar a compra.
- Na versão web o período experimental e as compras não estão disponíveis.

## 4. Dados que saem do dispositivo

### 4.1 Dados de mercado públicos (automático)

Quando a app arranca (também na primeira vez, antes da apresentação inicial) e quando carrega ou atualiza os dados de mercado, transfere os ficheiros públicos `top_movers.json` e `prices_index.json`, publicados pela PluriFin no GitHub Pages e, para o domínio `plurifin.app`, distribuídos através da Cloudflare. No arranque transfere sempre `top_movers.json` e, se ainda não o fez nesse dia, também `prices_index.json`; sem uma chave EODHD ou FMP volta a transferir `prices_index.json` quando atualiza os preços das suas posições, segundo a frequência de atualização escolhida ou quando toca em Atualizar. O pedido não contém os dados da sua carteira: quem aloja os ficheiros recebe apenas os dados técnicos da ligação (por exemplo endereço IP, data e hora, tipo de cliente). Se não introduziu uma chave EODHD ou FMP, os preços das suas posições são procurados no ficheiro transferido, no dispositivo. Fundamento jurídico: interesse legítimo em fornecer dados de mercado atualizados (art. 6.1.f RGPD).

### 4.2 Google Play (só Android)

- Em cada arranque a app pergunta ao Google Play, através da app Play Store do dispositivo, os preços dos seus planos e, se não tiver um plano pago ativo, se tem compras a restaurar. Quando compra um plano, o pagamento é gerido integralmente pelo Google Play.
- Como programador, a PluriFin pode ver na Google Play Console as informações sobre as encomendas que a Google disponibiliza (por exemplo número da encomenda, produto e data) e usa-as apenas para gerir compras, reembolsos e pedidos de assistência.
- Após algumas importações ou posições introduzidas, ou alguns dias depois de uma compra, a app pode pedir-lhe que a avalie com a janela de avaliações do Google Play, no máximo uma vez a cada 90 dias. «Limpar Todos os Dados» apaga também a data do último pedido: depois da limpeza, a janela pode voltar antes dos 90 dias. O que lá escrever é gerido pelo Google Play.
- Fundamento jurídico: execução do contrato (art. 6.1.b RGPD). Os tratamentos efetuados pelo Google Play regem-se pela política de privacidade da Google.

### 4.3 Análise com inteligência artificial (Gemini, opcional)

Só funciona se introduzir nas definições a sua própria chave API do Google Gemini, e não está disponível na versão web. Quando pede uma análise ou escreve no chat, a app envia diretamente à Google (API Gemini), com a sua chave:

- para a análise: um resumo da carteira (nome e identificador da conta tal como aparecem na app, moeda base, valor, custo, resultado e número de posições) e as secções que escolher entre posições principais (até 50: ticker, nome, tipo, setor, quantidade, preço, valor, custo, resultado), alocações por setor, tipo de instrumento, região e moeda, indicadores de concentração, estatísticas da conta, rendibilidades históricas e perfil do investidor (nome, tipo de conta, idade, objetivos, património estimado);
- para o chat: nome da conta, moeda base, valor e resultado totais, número de posições e as 10 posições de maior valor (ticker, valor e resultado percentual), juntamente com as mensagens da conversa em curso;
- a sua pergunta ou pedido.

Antes de enviar uma análise pode abrir a pré-visualização exata do texto que será enviado. A verificação da chave nas definições envia à Google apenas um pedido de teste, sem dados da carteira. O pedido vai do seu dispositivo para a Google sem passar pela PluriFin, que não o recebe nem o guarda; aplicam-se os [termos da API Gemini](https://ai.google.dev/terms) que aceitou com a Google. Se remover a chave, a partir desse momento não é enviado nenhum pedido. Fundamento jurídico: execução do contrato, a seu pedido (art. 6.1.b RGPD).

### 4.4 Preços da EODHD ou da FMP (opcional)

Se introduzir uma chave API da EODHD ou da Financial Modeling Prep (FMP), quando a app carrega ou atualiza os dados de mercado (por exemplo ao abrir o ecrã principal) envia diretamente ao fornecedor, com a sua chave, os tickers das suas posições para obter os respetivos preços; com uma chave FMP pode também pedir preços e variações dos títulos presentes nas listas de mercado. Se tiver as duas chaves, é usada a EODHD para os preços das posições. Não é enviado nenhum outro dado da carteira e o pedido não passa pela PluriFin. Fundamento jurídico: execução do contrato, a seu pedido (art. 6.1.b RGPD).

### 4.5 Diagnóstico de falhas (opcional, só Android)

- O interruptor «Diagnóstico de crash anónimo» (Definições > Privacidade) fica desligado até que o ligue.
- Quando ocorre um erro inesperado, ou um erro de arranque que a app tratou por si própria (por exemplo o armazenamento local que não foi possível abrir), o SDK Firebase Crashlytics da Google prepara um relatório e guarda-o no dispositivo, mesmo com o interruptor desligado.
- Com o interruptor desligado nada é enviado. Quando o liga, a app começa a enviar à Google os relatórios guardados até esse momento e, a partir daí, os novos. Quando o desliga, o envio para e os relatórios não enviados ficam no dispositivo; são eliminados se desinstalar a app ou apagar os seus dados nas definições do sistema.
- Segundo a documentação da Google, um relatório contém: o rasto do erro (ofuscado nas versões publicadas), o tipo e a mensagem do erro, data e hora, identificador e versão da app, sistema operativo e versão, modelo do dispositivo, arquitetura do processador, memória e espaço disponíveis, alguns estados do dispositivo (por exemplo orientação do ecrã, app em primeiro ou segundo plano, dispositivo com root) e identificadores aleatórios da instalação, entre os quais o Firebase installation ID.
- A app não acrescenta aos relatórios os dados da sua carteira, as chaves API nem o conteúdo das conversas com a IA.
- A Google trata os relatórios por conta da PluriFin e, segundo a sua documentação, conserva-os durante 90 dias antes de iniciar a sua eliminação. Fundamento jurídico: o seu consentimento (art. 6.1.a RGPD), que pode retirar a qualquer momento desligando o interruptor.
- No iOS, nos computadores e na versão web o diagnóstico não está ativo.

### 4.6 Versão web

- A versão web funciona no navegador: os dados ficam no armazenamento do navegador (secção 3.2) e não inclui a análise com IA, a importação, os objetivos, o período experimental nem as compras.
- Para funcionar, o navegador transfere o motor gráfico do Flutter do mesmo domínio `plurifin.app` e, dos servidores da Google, alguns tipos de letra não incluídos na app (`fonts.gstatic.com`): a Google recebe os dados técnicos da ligação (por exemplo endereço IP e tipo de navegador).
- As páginas da versão web são servidas pelo GitHub Pages através da Cloudflare (secção 10).
- Se introduzir uma chave EODHD ou FMP, aplicam-se as regras da secção 4.4.

### 4.7 Chaves de outros fornecedores

Nas definições pode também guardar chaves para Alpha Vantage, Twelve Data, Finnhub, Polygon.io, Marketstack, Tiingo e Nasdaq Data Link, e aparece o Stooq, que não precisa de chave. Nesta versão a app não usa estes fornecedores: não lhes envia nenhum dado e as chaves ficam no dispositivo.

## 5. Destinatários e transferências para fora da União Europeia

As únicas entidades que podem receber dados através da app ou do site são:

- **Google**: Google Play (secção 4.2), a API Gemini se a usar com a sua chave (secção 4.3), o Firebase Crashlytics se ativar o diagnóstico (secção 4.5), os servidores de tipos de letra `fonts.gstatic.com` para a versão web (secção 4.6) e, em alguns dispositivos Android, o serviço com que o sistema operativo obtém as suas próprias chaves de atestação (secção 8). [Política de privacidade da Google](https://policies.google.com/privacy)
- **EODHD** e **Financial Modeling Prep (FMP)**, apenas se introduzir a chave deles (secção 4.4). [Política de privacidade da EODHD](https://eodhd.com/financial-academy/privacy-policy/), [política de privacidade da FMP](https://site.financialmodelingprep.com/privacy-policy)
- **GitHub, Inc.** (GitHub Pages), que aloja o site, a versão web e os ficheiros de dados de mercado e recebe os dados técnicos das ligações. [Declaração de privacidade do GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare, Inc.**, que distribui o domínio `plurifin.app` e recebe os dados técnicos das ligações e, em caso de erros de ligação, os relatórios que o navegador lhe envia. [Política de privacidade da Cloudflare](https://www.cloudflare.com/privacypolicy/)

Quando usa a sua própria chave para o Gemini, a EODHD ou a FMP, o pedido parte do seu dispositivo e a relação é entre si e o fornecedor, nas condições que aceitou com ele: a PluriFin não vê o pedido.

A Google, o GitHub e a Cloudflare têm sede nos Estados Unidos. As transferências baseiam-se no Quadro de Privacidade de Dados UE-EUA para as empresas que a ele aderem (a lista é pública em [dataprivacyframework.gov](https://www.dataprivacyframework.gov/list)) ou nas cláusulas contratuais-tipo da Comissão Europeia. Para a EODHD e a FMP aplicam-se as condições que aceitou com elas. Se não ativar as funções opcionais, do dispositivo só saem os dados técnicos das ligações descritas nas secções 4.1, 4.2 e 4.6, além do eventual pedido de chaves do sistema operativo descrito na secção 8.

## 6. Os seus direitos

Tem direito de acesso, retificação, apagamento, limitação, portabilidade e oposição (arts. 15.º a 22.º RGPD), a retirar o consentimento a qualquer momento sem afetar o tratamento já efetuado e a apresentar reclamação a uma autoridade de controlo: em Itália o [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/), ou a autoridade do país onde vive.

Como os dados estão no seu dispositivo, a maioria dos direitos exerce-se diretamente na app:

- **Acesso e retificação**: vê e altera carteiras, posições e objetivos na app.
- **Exportação**: Definições > Gestão de Dados > «Exportar Dados», ou Definições > Sobre > Documentos legais > «Exportar os meus dados (RGPD)», cria um ficheiro JSON com carteiras e posições, objetivos, definições (sem chaves API), o registo de consentimentos e o estado do período experimental e das compras. Antes de o criar, a app avisa que o ficheiro não está cifrado e pede confirmação; depois é o utilizador que escolhe onde o guardar com a janela de gravação do sistema (no Android, por exemplo, a pasta Transferências). Na versão web o navegador transfere-o como qualquer outra transferência. A app não guarda cópias do ficheiro.
- **Apagamento**: Definições > Gestão de Dados > «Limpar Todos os Dados» (secção 7), ou a desinstalação da app.
- **Retirada do consentimento ao diagnóstico de falhas**: desligue o interruptor (secção 4.5).
- **Limitação e oposição**: não ative, ou desative, as funções opcionais, removendo a chave ou desligando o interruptor.

Para tudo o resto escreva para `gdpr@plurifin.app`. Respondemos no prazo de um mês a contar da receção (art. 12.º, n.º 3, RGPD), no idioma do pedido. A PluriFin não guarda cópias dos dados do seu dispositivo.

## 7. Conservação e apagamento

- Os dados no dispositivo ficam até os apagar (o elemento em causa, ou com «Limpar Todos os Dados») ou desinstalar a app. A exceção é uma parte danificada que a app já não consegue ler: para abrir o resto, a app pode removê-la, com um aviso na app para Android e sem aviso na versão web.
- «Limpar Todos os Dados» desliga o diagnóstico de falhas (secção 4.5) e elimina carteiras, objetivos, definições, chaves API guardadas, indicadores técnicos, as cópias de exportações deixadas na memória da app pelas versões anteriores e os ficheiros temporários de importação e exportação. Não elimina o registo de consentimentos, o estado do período experimental e das compras, os dados de mercado públicos transferidos nem os relatórios de falhas a aguardar envio.
- Se a app não conseguir abrir os dados guardados no dispositivo, o ecrã «Dados locais inacessíveis» oferece «Recomeçar do zero e apagar os dados locais»: depois da sua confirmação elimina carteiras, objetivos, definições, o registo de consentimentos e o estado do período experimental e das compras e, na app para Android, também a chave de cifragem. As chaves API guardadas, os indicadores técnicos, os dados de mercado públicos transferidos e os relatórios de falhas a aguardar envio ficam no dispositivo.
- Os ficheiros que exportou (secção 6) ficam onde os guardou: a app não os guarda nem os elimina, nem com «Limpar Todos os Dados» nem quando a desinstala.
- Na app para Android, tudo o que a app guarda é eliminado ao desinstalar a app ou ao apagar os seus dados nas definições do sistema; na versão web, ao apagar os dados do site no navegador.
- Os relatórios de falhas enviados são conservados pela Google durante 90 dias (secção 4.5).
- Nos fornecedores que usa com a sua própria chave (Google Gemini, EODHD, FMP), a conservação rege-se pelas respetivas condições.
- Se nos escrever, guardamos a mensagem e o seu endereço durante o tempo necessário para tratar o pedido e demonstrar que o tratámos.

## 8. Segurança

- Cifragem AES-256 dos dados locais na app para Android, com a chave no armazenamento seguro do sistema operativo (secção 3.2).
- Ligações cifradas: os endereços definidos na app para os dados de mercado, Gemini, EODHD e FMP são todos endereços HTTPS. Na app para Android a configuração de segurança de rede também desativa o tráfego não cifrado, mas apenas para os componentes de rede do sistema que a aplicam: as ligações que a app abre com o seu próprio código, incluindo as acabadas de referir, não passam por ela e assentam nos endereços HTTPS.
- No Android, as capturas e a gravação do ecrã estão bloqueadas (FLAG_SECURE) nos ecrãs com dados da carteira: o ecrã principal com os separadores Carteira, Mercado, Reequilíbrio e Objetivos, o detalhe, a introdução e a edição de posições, a importação, a criação da carteira, a análise com IA e o chat.
- A cópia de segurança automática do Android está desativada (`android:allowBackup="false"`): os dados da app não são incluídos nas cópias de segurança do Google Drive.
- Verificação do dispositivo: no Android e no iOS, em cada arranque, a app procura no dispositivo alguns sinais de um sistema modificado (root ou jailbreak), por exemplo a presença de apps que concedem permissões de root. Se os encontrar, mostra no arranque um aviso, que volta a aparecer até o confirmar com o respetivo botão, e um aviso permanente no topo das definições; se uma verificação posterior deixar de encontrar sinais e depois os voltar a encontrar, o aviso no arranque regressa. Não bloqueia nenhuma função e o resultado não é enviado a ninguém.
- Bootloader: no Android, quando abre as definições, a app verifica no dispositivo se o bootloader está desbloqueado. Para o saber, cria no Android Keystore uma chave temporária, lê o respetivo certificado de atestação e elimina-a logo a seguir. Se o bootloader estiver desbloqueado e o sistema não parecer modificado, aparece no topo das definições um aviso mais leve; não há avisos no arranque e nenhuma função é bloqueada. O resultado fica na memória enquanto a app está aberta: não é guardado nem enviado. Em alguns dispositivos, para criar o certificado, o sistema operativo pode ligar-se aos servidores da Google para obter as suas próprias chaves de atestação (aprovisionamento remoto de chaves, RKP): é uma função do sistema operativo gerida pela Google, à qual a app não acrescenta dados.
- Na versão web estas verificações não são feitas.
- As versões Android publicadas são compiladas com ofuscação do código Dart.
- A app não escreve ficheiros de registo com os seus dados.
- Nenhuma medida é infalível: num dispositivo comprometido a proteção dos dados locais é menor.

## 9. Menores

A app não se destina a menores de 18 anos e a PluriFin não recolhe conscientemente dados de menores. Um pai, uma mãe ou um tutor que considere que um menor nos forneceu dados pode escrever para `gdpr@plurifin.app`.

## 10. Cookies e site

- A app para Android não usa cookies.
- O site `plurifin.app` e a versão web estão alojados no GitHub Pages e são distribuídos através da Cloudflare. As páginas não instalam cookies nem contêm ferramentas de análise ou de publicidade. O GitHub e a Cloudflare tratam os dados técnicos das ligações (por exemplo o endereço IP) para prestar e proteger o serviço, de acordo com as respetivas políticas de privacidade (secção 5).
- A versão web guarda os dados no armazenamento do navegador (secção 3.2), não em cookies.
- O site não tem formulários de inscrição: os contactos são endereços de email (secção 12). Se nos escrever, aplica-se o indicado na secção 7.

## 11. Alterações a esta política

- Quando alteramos esta política de forma substancial, aumentamos o número de versão indicado no topo.
- No primeiro arranque após a atualização da app que contém a nova versão, a app leva-o de volta à apresentação inicial: para continuar, tem de aceitar a nova versão no último passo. Enquanto não a aceitar, a app fica na apresentação inicial.
- Depois de a aceitar, durante 30 dias o separador Carteira do ecrã principal mostra um aviso que indica a nova versão e abre o texto. Pode fechá-lo com «Fechar»; caso contrário, desaparece sozinho ao fim dos 30 dias. O aviso só aparece se tiver aceitado uma versão anterior; se usar «Limpar Todos os Dados», um aviso já fechado pode voltar a aparecer até ao fim dos 30 dias.
- A versão em vigor está publicada na app e no site `plurifin.app`. As versões anteriores estão disponíveis mediante pedido para `gdpr@plurifin.app`.

## 12. Contactos

- Privacidade e exercício de direitos: `gdpr@plurifin.app`
- Privacidade e segurança: `privacy@plurifin.app`
- Assistência: `support@plurifin.app`
- Questões legais: `legal@plurifin.app`
- Contacto geral: `info@plurifin.app`

## 13. Lei aplicável

Esta política rege-se pelo Regulamento (UE) 2016/679 (RGPD) e pela lei italiana. Para os litígios é competente o foro do consumidor nos termos do Decreto Legislativo italiano 206/2005 (Código do Consumo). Ficam ressalvadas as normas mais favoráveis ao consumidor do país onde reside e o seu direito de recorrer à autoridade de controlo do seu país.

Em caso de divergência entre as versões linguísticas do presente documento, prevalece o texto italiano.
