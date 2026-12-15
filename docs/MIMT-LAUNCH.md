# MIMT : liste de lancement (propriétaire)

Cette liste couvre les décisions du propriétaire, les intégrations et les essais à terminer. Protéger les secrets dans Coolify ou GitHub. Une vérification de disponibilité ne donne aucune autorisation de lancement.

Documents de référence
- [Vérification de la version en ligne et reprise de la vitrine](runbooks/mimt-reprise-web.md).
- [MIMT-SELFHOSTED-POSTGRES-RECOVERY.md](MIMT-SELFHOSTED-POSTGRES-RECOVERY.md) : base PostgreSQL privée et migrations.
- [MIMT-AI.md](MIMT-AI.md), [MIMT-RESALE.md](MIMT-RESALE.md), [MIMT-REGULATORY.md](MIMT-REGULATORY.md).

## 1. Base de données (bloquant)

- [ ] Coolify → MIMT → `mimt-prod-postgres` : vérifier ~1 Go de mémoire libre, ~20 Go de disque, un volume persistant, pas de port public, puis démarrer.
- [ ] Mettre `DATABASE_URL` (URL interne de cette ressource) et, si TLS, `DATABASE_SSL_CA_PEM` dans l'app API.
- [ ] Vérifier le registre et les empreintes des migrations selon `MIGRATION_ORDER` dans `apps/api/src/jobs/migrateStandalone.ts`. Suivre le guide autonome avant toute migration de production.
- [x] Vérifier `https://api.mimt.ca/readyz` → `ok: true`, `db: "up"` (confirmé le 2026-10-11).
- [ ] Sauvegardes planifiées et une restauration testée.

## 2. API (Coolify) : variables d'environnement

Noms seulement. Les valeurs viennent de chaque fournisseur.

**Obligatoires en production** (l'API refuse de démarrer sans elles) :
`DATABASE_URL`, `TWILIO_ACCOUNT_SID`, `TWILIO_API_KEY_SID`, `TWILIO_API_KEY_SECRET`, `TWILIO_AUTH_TOKEN`, `TWILIO_TWIML_APP_SID`, `TAKATAK_ISSUER`, `TAKATAK_CLIENT_ID`, `TAKATAK_WEBHOOK_URL`, `TAKATAK_WEBHOOK_SECRET`, `MIMT_SESSION_SIGNING_KEY`, `MESSAGE_ENCRYPTION_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `MIMT_API_KEY` (ou `MIMT_API_KEY_SHA256`), `PUBLIC_BASE_URL=https://api.mimt.ca`.

**Optionnelles** (la fonction reste désactivée ou répond 503 sans elles) :

| Fonction | Variables |
|---|---|
| Vérification par texto | `TWILIO_VERIFY_SERVICE_SID`, `TWILIO_MESSAGING_SERVICE_SID` |
| Notifications d'appel | `TWILIO_PUSH_CREDENTIAL_SID_IOS`, `TWILIO_PUSH_CREDENTIAL_SID_ANDROID` |
| IA (Claude) | `ANTHROPIC_API_KEY`, `AI_RECEPTIONIST_WS_URL` |
| Photos (MMS), message d'accueil | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_MEDIA_BUCKET` |
| Messagerie vocale par courriel | `EMAIL_PROVIDER=smtp`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM` |
| Achats intégrés (docs/store/app-store.md) | `APPLE_BUNDLE_ID`, `APPLE_TEAM_ID`, `APPLE_ROOT_CA_PEM`, `GOOGLE_PLAY_PACKAGE_NAME`, `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`, `GOOGLE_PLAY_RTDN_TOKEN` |
| Transfert de numéro | `TWILIO_PORTING_ENABLED`, `PORT_IN_FEE_CENTS` (0 par défaut), `PORT_IN_NOTIFICATION_EMAIL` |
| Réunions vidéo (LiveKit) | `LIVEKIT_URL` (`wss://rtc.mimt.ca`), `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` |
| Internet et mobile | `PROVISIONING_PROVIDER`, `VIDEOTRON_*`, `CATALOG_ADMIN_USER_IDS` |
| Cuba | `CUBA_CARRIER`, `CUBA_SIP_HOST` |
| Surveillance | `SENTRY_DSN`, `BETTER_STACK_HEARTBEAT_URL`, `DAILY_SPEND_ALERT_CAD` |
| Garde-fou du forfait gratuit (section 7 ter) | `FREE_NEW_NUMBERS_PER_DAY`, `FREE_ACTIVE_NUMBERS_MAX`, `FREE_TIER_MONTHLY_BUDGET_CAD`, `FREE_OUTBOUND_PSTN_ENABLED`, `FREE_SIGNUPS_ENABLED` (valeurs par défaut sûres) |

- [ ] Le proxy Coolify doit laisser passer les WebSocket sur `/ws/ai/receptionist`.

## 3. Twilio

- [ ] Compte payant (pas d'essai), sous-compte MIMT, ensemble réglementaire canadien approuvé, permissions géographiques Voice.
- [ ] Numéros : URL voix `https://api.mimt.ca/webhooks/twilio/voice/inbound` (aussi pour les numéros d'affaires), URL texto `https://api.mimt.ca/webhooks/twilio/sms/inbound`, statut `…/sms/status`.
- [ ] Application TwiML : voix `https://api.mimt.ca/webhooks/twilio/voice/outbound`.
- [ ] Partenaire 9-1-1 configuré et testé (adresse civique, appel test sans réel appel d'urgence, selon le partenaire).
- [ ] ConversationRelay activé (réceptionniste IA), accepter les conditions IA de Twilio si demandé.
- [ ] Porting API : confirmer l'accès pour les numéros canadiens, enregistrer le webhook `https://api.mimt.ca/webhooks/twilio/porting`, puis `TWILIO_PORTING_ENABLED=true`.

## 4. Paiements

- [ ] Stripe : webhook `https://api.mimt.ca/webhooks/stripe` avec l'événement **`invoice.paid`** activé (sinon les récompenses de parrainage ne se règlent jamais).
- [ ] App Store et Google Play : abonnements `ca.mimt.app.noads.monthly` (3,99 $) et `ca.mimt.app.noads.yearly` (29,99 $), dans un groupe séparé des forfaits.
- [ ] AdMob : unités de publicité récompensée avec la vérification côté serveur (SSV) vers l'API.
- [ ] Gamme de lancement (`docs/MIMT-UNIT-ECONOMICS.md`) : Gratuit sans numéro, Essentiel 12,99 $, Premium 29,99 $, Affaires 34,99 $ et Affaires Pro 44,99 $ par ligne. Stripe crée les prix tout seul à partir du code. Prix et quotas modifiables dans Coolify (`PLAN_LOCK_PRICE_CENTS`, `PLAN_PREMIUM_OUT_MIN`, etc.) : l'API refuse de démarrer si un forfait perd de l'argent au pire cas.
- [ ] App Store et Google Play : les produits `ca.mimt.app.lock.*` sont maintenant **Essentiel**. Prix magasin d'au moins 13,99 $ (Essentiel) et 32,99 $ (Premium) à cause de la commission, ou vente sur le Web seulement.
- [ ] Essai de 7 jours (facultatif) : `TRIAL_ENABLED=true` dans Coolify. Carte exigée; un essai non converti coûte environ 3,89 $.
- [ ] Confirmer les tarifs internationaux de `packages/shared/src/rates.ts` (ce sont des valeurs provisoires), puis mettre `INTL_RATES_ARE_PLACEHOLDERS = false`. Revoir la liste de pays permis au forfait gratuit.

## 5. Sites web

- [ ] Confirmer les certificats et le routage de mimt.ca, app.mimt.ca et api.mimt.ca sur Coolify.
- [ ] Valider la vitrine et le portail selon [la procédure de preuve](runbooks/mimt-reprise-web.md). Vérifier les deux manifestes, les pages FR/EN, les liens profonds et les fichiers JS/CSS.
- [ ] **API** — Vérifier la révision, la base et le schéma. Le flux GitHub `Deploy` concerne uniquement l’API. Confirmer aussi le mode de déploiement côté hébergeur. Valider séparément Twilio, le 9-1-1 et les paiements.
- [ ] Remplacer chaque `[À confirmer par MIMT]` du site (responsable des renseignements personnels, raison sociale, durées de conservation, centre 9-1-1, dates de mise à jour). Les chercher dans `apps/web`.
- [ ] Faire relire par un avocat les pages 9-1-1, confidentialité, conditions et plaintes (marquées « à valider par l'avocat »), ainsi que les constantes du Code sur les services sans fil et du Code sur l'Internet.
- [ ] Entente écrite pour le transfert de données IA hors Québec (Loi 25) avant d'activer l'IA : le site s'y engage.

## 6. Applications mobiles

- [ ] Comptes Apple Developer et Google Play, fiches en français d'abord, build de développement sur un vrai téléphone, premier vrai appel et premier 9-1-1 test (selon la procédure du partenaire).

## 7. Revente Internet et mobile (plus tard)

- [ ] Entente Vidéotron, documentation de l'API revendeur, accès de test, puis remplir l'adaptateur. La liste des questions est dans MIMT-RESALE.md.

## 7 bis. Réunions vidéo (Réunions MIMT)

Guide complet : [MIMT-VIDEO.md](MIMT-VIDEO.md). Sans ces étapes, la page Réunions affiche « pas encore offertes » et l'API répond 503.

- [ ] Appliquer la migration `0010_meetings.sql` (migrateur unique, voir section 1).
- [ ] Choisir l'hébergement : LiveKit sur Coolify (recommandé, données chez MIMT) ou LiveKit Cloud (prix [À VÉRIFIER], EFVP Loi 25 requise).
- [ ] Coolify : générer la clé et le secret (`docker run --rm livekit/livekit-server generate-keys`), DNS `rtc.mimt.ca` → serveur, ressource `livekit/livekit-server` en réseau hôte, domaine `https://rtc.mimt.ca` → port 7880 avec TLS, pare-feu ouvert pour `7881/tcp` et `50000-60000/udp` (TURN/TLS au besoin).
- [ ] Webhook LiveKit vers `https://api.mimt.ca/webhooks/livekit` (même clé que l'API).
- [ ] API Coolify : `LIVEKIT_URL=wss://rtc.mimt.ca`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` (secret), puis redéployer. Facultatif : fournisseur de courriel pour envoyer les invitations.
- [ ] Tests réels : Premium à 2, Affaires avec un invité en salle d'attente, partage d'écran, cellulaire en LTE, réseau d'entreprise sans UDP.
- [ ] Politique de confidentialité : aucun enregistrement, données conservées (titre, invitations, journal d'arrivées) et leur durée [À confirmer par MIMT].

## 7 ter. Publicités et coûts

Un utilisateur gratuit coûte environ 6 $ par mois chez Twilio (numéro 1,60 $, 9-1-1 1,04 $, minutes et textos; `docs/MIMT-STACK.md` §2). Les publicités rapportent environ 1 à 3 $ par utilisateur actif. Deux protections évitent de payer de sa poche : les **publicités** (Web : AdSense; mobile : AdMob) et le **garde-fou de coûts** de l'API.

### Garde-fou de coûts (API, Coolify)

Depuis la gamme de lancement, le Gratuit n'a plus de numéro : les variables ci-dessous ne servent que si
`PLAN_FREE_NUMBER=true` (ancien gratuit avec numéro, pour les numéros déjà attribués ou une promotion).

Toutes facultatives; sans elles, les valeurs par défaut s'appliquent dès le déploiement de l'API.

| Variable | Défaut | Recommandé au lancement | Effet |
|---|---|---|---|
| `FREE_NEW_NUMBERS_PER_DAY` | 5 | 5 | Nouveaux numéros gratuits par jour UTC. Au-delà : « Les numéros gratuits du jour sont tous attribués… » (409). `0` = aucun. |
| `FREE_ACTIVE_NUMBERS_MAX` | 50 | 50 | Total des numéros gratuits détenus (actifs, verrouillés ou en période de grâce). Atteint : même refus (409). 50 numéros ≈ 132 $ par mois de frais fixes. `0` = aucun nouveau numéro gratuit. |
| `FREE_TIER_MONTHLY_BUDGET_CAD` | 150 | 150 | Dépense Twilio estimée de tous les comptes gratuits ce mois-ci (appels facturés + 0,023 $ par texto sortant). Atteinte : appels et textos sortants vers le réseau refusés pour le forfait gratuit jusqu'au 1er du mois. |
| `FREE_OUTBOUND_PSTN_ENABLED` | `true` | `true` | `false` coupe tout de suite les appels et textos sortants du forfait gratuit. |
| `FREE_SIGNUPS_ENABLED` | `true` | `true` | `false` arrête toute attribution de numéro gratuit (les forfaits payants continuent). |

- Jamais touchés : le **9-1-1**, les appels et textos entre applications MIMT, les appels et textos entrants, les forfaits payants (Essentiel, Premium, Affaires).
- Le budget mensuel ne compte pas la location des numéros (1,60 $ + 9-1-1 1,04 $ = 2,64 $ par numéro et par mois). Elle est plafonnée par `FREE_ACTIVE_NUMBERS_MAX` (total détenu) et `FREE_NEW_NUMBERS_PER_DAY` (rythme). Avec les valeurs par défaut, au plus 50 numéros gratuits, soit environ 132 $ par mois de frais fixes, plus le budget d'usage de 150 $. Monter ces plafonds quand les revenus publicitaires sont mesurés. Les numéros inactifs 30 jours sont repris et libèrent une place.
- Suivi : `GET https://api.mimt.ca/v1/admin/costs` (jeton d'un utilisateur listé dans `CATALOG_ADMIN_USER_IDS`) → `month`, `freeSpendCad`, `budgetCad`, `freeNumbersToday`, `capToday`, `activeFreeNumbers`, `activeFreeMax`, `estimatedFixedMonthlyCad`.
- Urgence (facture qui s'emballe) : `FREE_SIGNUPS_ENABLED=false` et `FREE_OUTBOUND_PSTN_ENABLED=false` dans Coolify, puis redéployer l'API. Le 9-1-1 reste permis.

### Connexion par texto (Twilio Verify)

- [ ] Console Twilio → Verify → Services → créer « MIMT » (canal SMS, langue française), copier le SID `VA…`.
- [ ] Coolify (API) : `TWILIO_VERIFY_SERVICE_SID` = ce SID, puis redéployer. Sans lui, `app.mimt.ca/connexion/texto` et la connexion par texto de l'app répondent « non configuré » (503).

### Publicités Web (Google AdSense, app.mimt.ca)

Le code est prêt : les annonces ne s'affichent qu'au forfait gratuit et à Essentiel (sans module « Sans pub »), en bas des listes Messages, Appels et Messagerie vocale et dans la barre latérale sur ordinateur. Jamais pendant un appel, ni sur Compte (9-1-1, facturation), Services (paiement), Réunions, Affaires ou la connexion. Non personnalisées par défaut (Loi 25) : personnalisées seulement si l'utilisateur active « Publicités personnalisées » dans Compte › Confidentialité. Chaque annonce porte « Publicité » et un lien « Enlever les publicités » vers le module Sans pub (3,99 $/mois). Sans identifiants AdSense, aucune annonce et aucun script Google.

- [ ] Créer le compte AdSense avec le compte Google de MIMT (bénéficiaire = raison sociale, paiement en CAD, renseignements fiscaux).
- [ ] AdSense → Sites → ajouter **mimt.ca** (le domaine racine; app.mimt.ca est couvert comme sous-domaine). Méthode de validation : **ads.txt**.
- [ ] Pour la vitrine, vérifier le compte propriétaire et le fichier public [ads.txt](https://mimt.ca/ads.txt) du domaine racine. [Le générateur](../apps/web/lib/adsTxt.ts) utilise par défaut l’identifiant public MIMT et accepte une surcharge `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` à la compilation dans Coolify. Une valeur invalide arrête le build. Vérifier le fichier publié après la prochaine livraison autorisée.
- [ ] Attendre l'approbation du site (quelques jours à quelques semaines). Risque à connaître : app.mimt.ca est derrière une connexion et marqué `noindex`; si AdSense refuse (« contenu insuffisant » ou « écran sans contenu d'éditeur »), configurer l'accès du robot d'exploration aux pages connectées (AdSense → Compte → Accès et autorisation → Accès du robot d'exploration) ou passer à Google Ad Manager.
- [ ] AdSense → Annonces → Par bloc d'annonces → Annonces display : créer « MIMT Web bannière » (horizontal, adaptatif) et « MIMT Web barre latérale » (carré, adaptatif). Copier les `data-ad-slot`.
- [ ] Pour le portail, vérifier séparément les variables de compilation publiques de Coolify `VITE_ADSENSE_CLIENT`, `VITE_ADSENSE_SLOT_BANNER` et, si nécessaire, `VITE_ADSENSE_SLOT_SIDEBAR`. L’absence du client ou de la bannière désactive les annonces du portail. Le workflow manuel `Deploy` concerne seulement l’API. Suivre la [procédure de vérification](runbooks/mimt-reprise-web.md) après la prochaine livraison autorisée.
- [ ] AdSense → Confidentialité et messages : activer le message pour l'EEE, le Royaume-Uni et la Suisse (CMP certifiée Google) ou y restreindre les annonces; garder les annonces non personnalisées par défaut au Québec.
- [ ] Mettre à jour la politique de confidentialité (Google comme fournisseur publicitaire hors Québec, témoins, retrait) et l'EFVP Loi 25 pour Google.
- [ ] Vérifier en direct avec un compte gratuit : `https://app.mimt.ca/messages` affiche « Publicité », aucune erreur CSP dans la console, rien sur `/compte` ni pendant un appel; un compte Premium n'en voit aucune.

### Publicités mobiles (AdMob)

- [ ] AdMob : créer les applications iOS et Android, une bannière et une unité **récompensée** (« Gagnez 10 minutes ») avec la vérification côté serveur vers `https://api.mimt.ca/webhooks/admob/ssv`.
- [ ] EAS : `ADMOB_ANDROID_APP_ID`, `ADMOB_IOS_APP_ID`. **À faire dans le code avant la publication** : l'app utilise encore les identifiants de test de Google pour les blocs d'annonces (`apps/mobile/src/services/ads.ts`, `testUnitIds`); brancher les vrais identifiants de blocs (variables EAS) au moment de publier les applications.

## 8. Avant d'ouvrir au public

- [ ] Ne pas ouvrir la voix et les textos aux abonnés avant l'approbation séparée du 9-1-1, de la conformité (CRTC, Loi 25) et des paiements.
