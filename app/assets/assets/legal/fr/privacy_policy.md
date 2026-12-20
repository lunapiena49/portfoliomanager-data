# Politique de Confidentialité -- Portfolio Manager by PluriFin

**Version**: 1.0.6
**Dernière mise à jour**: 2026-12-20
**Langue originale**: italien (en cas de différence entre les versions linguistiques, le texte italien prévaut)

---

## 1. Responsable du traitement

- **Responsable**: Filippo Salemi, personne physique (développeur indépendant), qui exerce sous la marque PluriFin
- **Pays**: Italie
- **Email pour la confidentialité et l'exercice de vos droits**: `gdpr@plurifin.app`
- **Email général**: `info@plurifin.app`

Aucun délégué à la protection des données (DPO) n'est désigné : le responsable est une personne physique et l'activité ne relève pas des cas prévus par l'art. 37 du Règlement (UE) 2016/679 (« RGPD »).

Cette politique concerne l'application Portfolio Manager, sa version web (`plurifin.app/app/`) et le site `plurifin.app`.

## 2. En bref

- Les données de votre portefeuille (portefeuilles, positions, objectifs, paramètres) sont conservées sur votre appareil. Dans l'application Android, elles sont chiffrées ; dans la version web, elles restent dans le navigateur sans chiffrement.
- PluriFin n'a pas de serveur qui reçoit vos données : l'application ne demande pas de compte et n'envoie rien à PluriFin.
- Certaines connexions ont lieu automatiquement et ne contiennent pas les données de votre portefeuille : le téléchargement de données de marché publiques et, sur Android, les demandes à Google Play sur les formules et les achats (sections 4.1 et 4.2).
- D'autres données ne quittent l'appareil que si vous activez une fonction qui en a besoin : l'analyse par intelligence artificielle avec votre clé Gemini, les prix avec votre clé EODHD ou FMP, le diagnostic des plantages (sections 4.3, 4.4 et 4.5).
- L'application ne contient ni publicité ni outil de mesure d'audience (analytics), et PluriFin ne vend pas de données.
- Vous pouvez consulter, exporter et supprimer vos données depuis l'application, dans les limites décrites aux sections 6 et 7.

## 3. Données conservées sur l'appareil

### 3.1 Ce qui est conservé

- **Portefeuilles et positions** : les données que vous saisissez ou importez depuis les relevés de votre courtier, par exemple nom et identifiant du compte, titres (ticker et nom), quantités, prix, devises, coûts et résultats ; si le relevé importé les contient, également les données du profil de l'investisseur (par exemple nom, type de compte, âge, objectifs, patrimoine estimé).
- **Objectifs** : titre, montant, échéance et contributions.
- **Paramètres** : langue, devise, thème, cibles de rééquilibrage, le dernier écran ouvert (pour y revenir si vous rouvrez l'application dans les 10 minutes) et d'autres préférences.
- **Registre des consentements** (section 3.3) et **état de l'essai et des achats** (section 3.4).
- **Clés API** que vous saisissez pour Gemini et pour les fournisseurs de données de marché.
- **Données de marché publiques** téléchargées (section 4.1), dans un dossier de cache ; dans la version web, l'application ne les enregistre pas.
- **Indicateurs techniques**, enregistrés sans chiffrement dans les préférences système réservées à l'application (SharedPreferences) et sans données de votre portefeuille : la langue choisie (que la bibliothèque de traduction, easy_localization, y enregistre aussi), si vous avez terminé la présentation initiale et vu les écrans d'information, votre choix concernant le diagnostic des plantages, les compteurs utilisés pour la demande d'évaluation (nombre d'importations, nombre de positions saisies à la main, date de la dernière demande ; section 4.2), l'état de l'avis de mise à jour de cette politique (section 11), si vous avez confirmé l'avertissement sur le contrôle de l'appareil (section 8), les indicateurs des migrations internes déjà effectuées et deux indicateurs qui gardent la trace d'une réinitialisation des données locales commencée et d'une partie endommagée supprimée (section 7), que l'application, sauf la version web, copie aussi dans un petit fichier de sa propre mémoire.
- **Rapports de plantage** en attente d'envoi, s'il y en a eu (section 4.5).

Lorsque vous importez un relevé (CSV ou PDF), le fichier est lu sur l'appareil : l'application conserve les données extraites, pas une copie du fichier. L'éventuelle copie temporaire créée pour le lire est supprimée juste après la lecture.

### 3.2 Comment elles sont protégées

- Dans l'application Android, les portefeuilles, les objectifs, les paramètres, le registre des consentements et l'état de l'essai et des achats sont enregistrés dans une base de données locale (Hive) chiffrée en AES-256 (CBC).
- La clé de chiffrement (32 octets) est générée sur l'appareil et conservée dans le stockage sécurisé du système d'exploitation (sur Android, protégé par Android Keystore). Elle n'est jamais envoyée hors de l'appareil.
- L'intégrité de chaque enregistrement est vérifiée par le contrôle CRC32 de Hive : il sert à détecter des données endommagées ou une clé erronée et ce n'est pas une signature cryptographique.
- Les clés API sont enregistrées dans le même stockage sécurisé du système d'exploitation, jamais dans la base de données.
- Les indicateurs techniques et les données de marché téléchargées sont enregistrés sans chiffrement et ne contiennent pas les données de votre portefeuille.
- Le fichier d'exportation (section 6) contient les données de votre portefeuille et n'est pas chiffré. L'application ne le conserve pas : c'est vous qui l'enregistrez, là où vous le choisissez.
- Dans la version web, toutes les données, y compris les clés API que vous saisissez, restent dans le stockage du navigateur (IndexedDB et localStorage) sans le chiffrement de l'application Android.

### 3.3 Registre des consentements

Lorsque vous acceptez un document juridique dans l'application, celle-ci enregistre sur l'appareil le document, la version, la date et l'heure (UTC) et, pour les documents inclus dans l'application, une empreinte SHA-256 du texte exact qui vous a été présenté dans votre langue. Le registre sert à démontrer le consentement (art. 7.1 RGPD) ; base juridique : respect d'une obligation légale (art. 6.1.c RGPD). La fonction « Effacer Toutes les Données » ne le supprime pas (section 7).

### 3.4 Essai gratuit et achats (Android)

- Au premier lancement, l'application active un essai gratuit de 7 jours. Pour le gérer, elle génère sur l'appareil une valeur aléatoire et en tire un identifiant (une empreinte SHA-256), qu'elle conserve sur l'appareil avec les dates de début et de fin de l'essai. L'identifiant ne provient pas d'identifiants de l'appareil ou du compte et n'est envoyé à personne.
- Les achats passent par Google Play. L'application reçoit de Google Play le résultat des achats de ses propres formules et conserve sur l'appareil la formule active et ses dates ; elle ne reçoit pas les données de paiement. L'application n'envoie ni le reçu d'achat ni d'autres données de l'achat à des serveurs de PluriFin : le reçu retourne uniquement à Google Play, qui l'utilise pour confirmer l'achat.
- Dans la version web, l'essai et les achats ne sont pas disponibles.

## 4. Données qui quittent l'appareil

### 4.1 Données de marché publiques (automatique)

Lorsque l'application démarre (y compris la première fois, avant la présentation initiale) et lorsqu'elle charge ou actualise les données de marché, elle télécharge les fichiers publics `top_movers.json` et `prices_index.json`, publiés par PluriFin sur GitHub Pages et, pour le domaine `plurifin.app`, distribués par Cloudflare. Au démarrage, elle télécharge toujours `top_movers.json` et, si elle ne l'a pas déjà fait ce jour-là, aussi `prices_index.json` ; sans clé EODHD ou FMP, elle télécharge de nouveau `prices_index.json` lorsqu'elle rafraîchit les prix de vos positions, selon la fréquence de rafraîchissement choisie ou lorsque vous appuyez sur Actualiser. La requête ne contient pas les données de votre portefeuille : l'hébergeur des fichiers ne reçoit que les données techniques de la connexion (par exemple adresse IP, date et heure, type de client). Si vous n'avez pas saisi de clé EODHD ou FMP, les prix de vos positions sont recherchés dans le fichier téléchargé, sur l'appareil. Base juridique : intérêt légitime à fournir des données de marché à jour (art. 6.1.f RGPD).

### 4.2 Google Play (Android uniquement)

- À chaque démarrage, l'application demande à Google Play, via l'application Play Store de l'appareil, les prix de ses formules et, si vous n'avez pas de formule payante active, si vous avez des achats à restaurer. Lorsque vous achetez une formule, le paiement est entièrement géré par Google Play.
- En tant que développeur, PluriFin peut voir dans la Google Play Console les informations sur les commandes que Google met à sa disposition (par exemple numéro de commande, produit et date) et ne les utilise que pour gérer les achats, les remboursements et les demandes d'assistance.
- Après quelques importations ou positions saisies, ou quelques jours après un achat, l'application peut vous demander de l'évaluer avec la fenêtre d'avis de Google Play, au plus une fois tous les 90 jours. « Effacer Toutes les Données » efface aussi la date de la dernière demande : après l'effacement, la fenêtre peut revenir avant 90 jours. Ce que vous y écrivez est géré par Google Play.
- Base juridique : exécution du contrat (art. 6.1.b RGPD). Les traitements effectués par Google Play sont régis par la politique de confidentialité de Google.

### 4.3 Analyse par intelligence artificielle (Gemini, facultative)

Elle ne fonctionne que si vous saisissez dans les Paramètres votre propre clé API Google Gemini, et elle n'est pas disponible dans la version web. Lorsque vous demandez une analyse ou écrivez dans le chat, l'application envoie directement à Google (API Gemini), avec votre clé :

- pour l'analyse : un résumé du portefeuille (nom et identifiant du compte tels qu'ils apparaissent dans l'application, devise de base, valeur, coût, résultat et nombre de positions) et les sections que vous choisissez parmi les positions principales (jusqu'à 50 : ticker, nom, type, secteur, quantité, prix, valeur, coût, résultat), les répartitions par secteur, type d'instrument, région et devise, les indices de concentration, les statistiques du compte, les rendements historiques et le profil de l'investisseur (nom, type de compte, âge, objectifs, patrimoine estimé) ;
- pour le chat : nom du compte, devise de base, valeur et résultat totaux, nombre de positions et les 10 positions les plus importantes en valeur (ticker, valeur et résultat en pourcentage), ainsi que les messages de la conversation en cours ;
- votre question ou demande.

Avant d'envoyer une analyse, vous pouvez ouvrir l'aperçu exact du texte qui sera envoyé. La vérification de la clé depuis les Paramètres n'envoie à Google qu'une requête de test, sans données du portefeuille. La requête va de votre appareil à Google sans passer par PluriFin, qui ne la reçoit ni ne la conserve ; les [conditions de l'API Gemini](https://ai.google.dev/terms) que vous avez acceptées avec Google s'appliquent. Si vous supprimez la clé, aucune requête n'est plus envoyée à partir de ce moment. Base juridique : exécution du contrat, à votre demande (art. 6.1.b RGPD).

### 4.4 Prix via EODHD ou FMP (facultatif)

Si vous saisissez une clé API EODHD ou Financial Modeling Prep (FMP), lorsque l'application charge ou actualise les données de marché (par exemple à l'ouverture de l'écran principal), elle envoie directement au fournisseur, avec votre clé, les tickers de vos positions pour en obtenir les prix ; avec une clé FMP, elle peut aussi demander les prix et les variations des titres figurant dans les listes de marché. Si vous avez les deux clés, EODHD est utilisé pour les prix des positions. Aucune autre donnée du portefeuille n'est envoyée et la requête ne passe pas par PluriFin. Base juridique : exécution du contrat, à votre demande (art. 6.1.b RGPD).

### 4.5 Diagnostic des plantages (facultatif, Android uniquement)

- L'interrupteur « Diagnostic de crash anonyme » (Paramètres > Confidentialité) reste désactivé tant que vous ne l'activez pas.
- Lorsqu'une erreur inattendue se produit, ou une erreur de démarrage que l'application a gérée elle-même (par exemple un stockage local impossible à ouvrir), le SDK Firebase Crashlytics de Google prépare un rapport et le conserve sur l'appareil, même avec l'interrupteur désactivé.
- Avec l'interrupteur désactivé, rien n'est envoyé. Lorsque vous l'activez, l'application commence à envoyer à Google les rapports conservés jusque-là puis, à partir de ce moment, les nouveaux. Lorsque vous le désactivez, l'envoi s'arrête et les rapports non envoyés restent sur l'appareil ; ils sont supprimés si vous désinstallez l'application ou effacez ses données depuis les paramètres du système.
- Selon la documentation de Google, un rapport contient : la trace de l'erreur (obscurcie dans les versions publiées), le type et le message de l'erreur, la date et l'heure, l'identifiant et la version de l'application, le système d'exploitation et sa version, le modèle de l'appareil, l'architecture du processeur, la mémoire et l'espace disponibles, certains états de l'appareil (par exemple orientation de l'écran, application au premier plan ou en arrière-plan, appareil rooté) et des identifiants aléatoires de l'installation, dont le Firebase installation ID.
- L'application n'ajoute pas aux rapports les données de votre portefeuille, les clés API ni le contenu des conversations avec l'IA.
- Google traite les rapports pour le compte de PluriFin et, selon sa documentation, les conserve 90 jours avant d'engager leur suppression. Base juridique : votre consentement (art. 6.1.a RGPD), que vous pouvez retirer à tout moment en désactivant l'interrupteur.
- Sur iOS, sur ordinateur et dans la version web, le diagnostic n'est pas actif.

### 4.6 Version web

- La version web fonctionne dans le navigateur : les données restent dans le stockage du navigateur (section 3.2), et elle ne comprend ni l'analyse par IA, ni l'importation, ni les objectifs, ni l'essai, ni les achats.
- Pour fonctionner, le navigateur télécharge le moteur graphique de Flutter depuis le même domaine `plurifin.app` et, depuis les serveurs de Google, certaines polices absentes de l'application (`fonts.gstatic.com`) : Google reçoit les données techniques de la connexion (par exemple adresse IP et type de navigateur).
- Les pages de la version web sont servies par GitHub Pages via Cloudflare (section 10).
- Si vous saisissez une clé EODHD ou FMP, les règles de la section 4.4 s'appliquent.

### 4.7 Clés d'autres fournisseurs

Dans les Paramètres, vous pouvez aussi enregistrer des clés pour Alpha Vantage, Twelve Data, Finnhub, Polygon.io, Marketstack, Tiingo et Nasdaq Data Link, et Stooq, qui ne demande pas de clé, y figure. Dans cette version, l'application n'utilise pas ces fournisseurs : elle ne leur envoie aucune donnée et les clés restent sur l'appareil.

## 5. Destinataires et transferts hors de l'Union européenne

Les seuls acteurs qui peuvent recevoir des données via l'application ou le site sont :

- **Google** : Google Play (section 4.2), l'API Gemini si vous l'utilisez avec votre clé (section 4.3), Firebase Crashlytics si vous activez le diagnostic (section 4.5), les serveurs de polices `fonts.gstatic.com` pour la version web (section 4.6) et, sur certains appareils Android, le service par lequel le système d'exploitation obtient ses propres clés d'attestation (section 8). [Règles de confidentialité de Google](https://policies.google.com/privacy)
- **EODHD** et **Financial Modeling Prep (FMP)**, uniquement si vous saisissez leur clé (section 4.4). [Politique de confidentialité d'EODHD](https://eodhd.com/financial-academy/privacy-policy/), [politique de confidentialité de FMP](https://site.financialmodelingprep.com/privacy-policy)
- **GitHub, Inc.** (GitHub Pages), qui héberge le site, la version web et les fichiers de données de marché et reçoit les données techniques des connexions. [Déclaration de confidentialité de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare, Inc.**, qui distribue le domaine `plurifin.app` et reçoit les données techniques des connexions et, en cas d'erreur de connexion, les signalements que le navigateur lui envoie. [Politique de confidentialité de Cloudflare](https://www.cloudflare.com/privacypolicy/)

Lorsque vous utilisez votre propre clé pour Gemini, EODHD ou FMP, la requête part de votre appareil et la relation est entre vous et le fournisseur, aux conditions que vous avez acceptées avec lui : PluriFin ne voit pas la requête.

Google, GitHub et Cloudflare ont leur siège aux États-Unis. Les transferts reposent sur le cadre de protection des données UE-États-Unis (Data Privacy Framework) pour les sociétés qui y adhèrent (la liste est publique sur [dataprivacyframework.gov](https://www.dataprivacyframework.gov/list)) ou sur les clauses contractuelles types de la Commission européenne. Pour EODHD et FMP, les conditions que vous avez acceptées avec eux s'appliquent. Si vous n'activez pas les fonctions facultatives, seules les données techniques des connexions décrites aux sections 4.1, 4.2 et 4.6 quittent l'appareil, ainsi que l'éventuelle demande de clés du système d'exploitation décrite à la section 8.

## 6. Vos droits

Vous disposez des droits d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition (art. 15 à 22 RGPD), du droit de retirer votre consentement à tout moment sans effet sur le traitement déjà effectué et du droit d'introduire une réclamation auprès d'une autorité de contrôle : en Italie le [Garante per la protezione dei dati personali](https://www.garanteprivacy.it/), ou l'autorité du pays où vous vivez.

Comme les données se trouvent sur votre appareil, la plupart des droits s'exercent directement dans l'application :

- **Accès et rectification** : vous consultez et modifiez portefeuilles, positions et objectifs dans l'application.
- **Exportation** : Paramètres > Gestion des Données > « Exporter les Données », ou Paramètres > À Propos > Documents légaux > « Exporter mes données (RGPD) », crée un fichier JSON avec les portefeuilles et les positions, les objectifs, les paramètres (sans les clés API), le registre des consentements et l'état de l'essai et des achats. Avant de le créer, l'application vous avertit que le fichier n'est pas chiffré et vous demande de confirmer ; vous choisissez ensuite où l'enregistrer avec la fenêtre d'enregistrement du système (sur Android, par exemple, le dossier Téléchargements). Dans la version web, le navigateur le télécharge comme n'importe quel autre fichier. L'application ne conserve aucune copie du fichier.
- **Effacement** : Paramètres > Gestion des Données > « Effacer Toutes les Données » (section 7), ou désinstallation de l'application.
- **Retrait du consentement au diagnostic des plantages** : désactivez l'interrupteur (section 4.5).
- **Limitation et opposition** : n'activez pas, ou désactivez, les fonctions facultatives, en supprimant la clé ou en désactivant l'interrupteur.

Pour tout le reste, écrivez à `gdpr@plurifin.app`. Nous répondons dans un délai d'un mois à compter de la réception (art. 12.3 RGPD), dans la langue de la demande. PluriFin ne conserve aucune copie des données de votre appareil.

## 7. Conservation et suppression

- Les données de l'appareil restent jusqu'à ce que vous les supprimiez (l'élément concerné, ou avec « Effacer Toutes les Données ») ou que vous désinstalliez l'application. Fait exception une partie endommagée que l'application ne parvient plus à lire : pour ouvrir le reste, l'application peut la supprimer, avec un avis dans l'application Android et sans avis dans la version web.
- « Effacer Toutes les Données » désactive le diagnostic des plantages (section 4.5) et supprime les portefeuilles, les objectifs, les paramètres, les clés API enregistrées, les indicateurs techniques, les copies d'exportation laissées dans la mémoire de l'application par les versions précédentes et les fichiers temporaires d'importation et d'exportation. Elle ne supprime pas le registre des consentements, l'état de l'essai et des achats, les données de marché publiques téléchargées ni les rapports de plantage en attente d'envoi.
- Si l'application ne parvient pas à ouvrir les données enregistrées sur l'appareil, l'écran « Données locales inaccessibles » propose « Repartir de zéro et supprimer les données locales » : après votre confirmation, il supprime les portefeuilles, les objectifs, les paramètres, le registre des consentements et l'état de l'essai et des achats et, dans l'application Android, aussi la clé de chiffrement. Les clés API enregistrées, les indicateurs techniques, les données de marché publiques téléchargées et les rapports de plantage en attente d'envoi restent sur l'appareil.
- Les fichiers que vous avez exportés (section 6) restent là où vous les avez enregistrés : l'application ne les conserve pas et ne les supprime pas, ni avec « Effacer Toutes les Données » ni lorsque vous la désinstallez.
- Dans l'application Android, tout ce que l'application conserve est supprimé en désinstallant l'application ou en effaçant ses données depuis les paramètres du système ; dans la version web, en effaçant les données du site dans le navigateur.
- Les rapports de plantage envoyés sont conservés par Google pendant 90 jours (section 4.5).
- Chez les fournisseurs que vous utilisez avec votre clé (Google Gemini, EODHD, FMP), la conservation est régie par leurs conditions.
- Si vous nous écrivez, nous conservons le message et votre adresse le temps nécessaire pour traiter la demande et démontrer que nous l'avons traitée.

## 8. Sécurité

- Chiffrement AES-256 des données locales dans l'application Android, avec la clé dans le stockage sécurisé du système d'exploitation (section 3.2).
- Connexions chiffrées : les adresses définies dans l'application pour les données de marché, Gemini, EODHD et FMP sont toutes des adresses HTTPS. Dans l'application Android, la configuration de sécurité réseau désactive aussi le trafic non chiffré, mais seulement pour les composants réseau du système qui l'appliquent : les connexions que l'application ouvre avec son propre code, y compris celles qui viennent d'être citées, n'y passent pas et reposent sur les adresses HTTPS.
- Sur Android, les captures et l'enregistrement de l'écran sont bloqués (FLAG_SECURE) sur les écrans contenant des données du portefeuille : l'écran principal avec les onglets Portefeuille, Marché, Rééquilibrage et Objectifs, le détail, la saisie et la modification des positions, l'importation, la création du portefeuille, l'analyse par IA et le chat.
- La sauvegarde automatique d'Android est désactivée (`android:allowBackup="false"`) : les données de l'application ne sont pas incluses dans les sauvegardes Google Drive.
- Contrôle de l'appareil : sur Android et iOS, à chaque démarrage, l'application recherche sur l'appareil certains signes d'un système modifié (root ou jailbreak), par exemple la présence d'applications qui accordent les droits root. Si elle en trouve, elle affiche au démarrage un avertissement, qui réapparaît tant que vous ne l'avez pas confirmé avec son bouton, et un avertissement permanent en haut des Paramètres ; si un contrôle ultérieur ne trouve plus de signes puis en retrouve, l'avertissement au démarrage revient. Elle ne bloque aucune fonction et le résultat n'est envoyé à personne.
- Bootloader : sur Android, lorsque vous ouvrez les Paramètres, l'application vérifie sur l'appareil si le bootloader est déverrouillé. Pour le savoir, elle crée dans Android Keystore une clé temporaire, lit son certificat d'attestation et la supprime aussitôt. Si le bootloader est déverrouillé et que le système ne semble pas modifié, un avertissement plus léger apparaît en haut des Paramètres ; il n'y a aucun avertissement au démarrage et aucune fonction n'est bloquée. Le résultat reste en mémoire tant que l'application est ouverte : il n'est ni enregistré ni envoyé. Sur certains appareils, pour créer le certificat, le système d'exploitation peut se connecter aux serveurs de Google pour obtenir ses propres clés d'attestation (provisionnement à distance des clés, RKP) : c'est une fonction du système d'exploitation gérée par Google, à laquelle l'application n'ajoute aucune donnée.
- Dans la version web, ces contrôles ne sont pas effectués.
- Les versions Android publiées sont compilées avec l'obscurcissement du code Dart.
- L'application n'écrit pas de fichiers journaux contenant vos données.
- Aucune mesure n'est infaillible : sur un appareil compromis, la protection des données locales est réduite.

## 9. Mineurs

L'application n'est pas destinée aux personnes de moins de 18 ans et PluriFin ne collecte pas sciemment de données concernant des mineurs. Un parent ou un tuteur qui pense qu'un mineur nous a fourni des données peut écrire à `gdpr@plurifin.app`.

## 10. Cookies et site web

- L'application Android n'utilise pas de cookies.
- Le site `plurifin.app` et la version web sont hébergés sur GitHub Pages et distribués par Cloudflare. Les pages ne déposent pas de cookies et ne contiennent aucun outil de mesure d'audience ou de publicité. GitHub et Cloudflare traitent les données techniques des connexions (par exemple l'adresse IP) pour fournir et protéger le service, selon leurs politiques de confidentialité (section 5).
- La version web conserve les données dans le stockage du navigateur (section 3.2), pas dans des cookies.
- Le site n'a pas de formulaire d'inscription : ses contacts sont des adresses e-mail (section 12). Si vous nous écrivez, la section 7 s'applique.

## 11. Modifications de cette politique

- Lorsque nous modifions cette politique de manière substantielle, nous augmentons le numéro de version indiqué en haut.
- Au premier démarrage après la mise à jour de l'application qui contient la nouvelle version, l'application vous ramène à la présentation initiale : pour continuer, vous devez accepter la nouvelle version à la dernière étape. Tant que vous ne l'avez pas acceptée, l'application reste sur la présentation initiale.
- Après votre acceptation, pendant 30 jours, l'onglet Portefeuille de l'écran principal affiche un avis qui indique la nouvelle version et ouvre le texte. Vous pouvez le fermer avec « Fermer » ; sinon il disparaît de lui-même à l'issue des 30 jours. L'avis n'apparaît que si vous aviez accepté une version précédente ; si vous utilisez « Effacer Toutes les Données », un avis déjà fermé peut réapparaître jusqu'à la fin des 30 jours.
- La version en vigueur est publiée dans l'application et sur le site `plurifin.app`. Les versions précédentes sont disponibles sur demande à `gdpr@plurifin.app`.

## 12. Contacts

- Confidentialité et exercice des droits : `gdpr@plurifin.app`
- Confidentialité et sécurité : `privacy@plurifin.app`
- Assistance : `support@plurifin.app`
- Questions juridiques : `legal@plurifin.app`
- Contact général : `info@plurifin.app`

## 13. Droit applicable

Cette politique est régie par le Règlement (UE) 2016/679 (RGPD) et par le droit italien. Pour les litiges, le tribunal du consommateur est compétent conformément au décret législatif italien 206/2005 (Code de la consommation). Demeurent réservées les règles plus favorables au consommateur du pays où vous résidez et votre droit de saisir l'autorité de contrôle de votre pays.

En cas de divergence entre les versions linguistiques du présent document, le texte italien prévaut.
