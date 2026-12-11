## Reprise MIMT — recontrôle du 11 décembre 2026 ~18:24 UTC

**Verdict : NON FINALISÉ à 100 %.** Aucun changement de production, d'API, de base, de secrets ou de configuration n'a été fait.

### État vérifié
- `main` = `399ba960709a3f8726832aeac46a4b8e676fe619`; comparaison avec `d55a45b9c839444215caf0e8df6fa62d918d4e0e` : exactement 1 commit en avance / 0 derrière, un seul fichier `docs/AGENT_HANDOFF.md`, +3 lignes / 0 suppression. Aucun changement de code applicatif ou migration.
- CI main [run #48846201005](https://github.com/takatakca/mimtcaapp/actions/runs/48846201005) = **SUCCESS** sur le SHA exact `399ba960709a3f8726832aeac46a4b8e676fe619`; jobs `check` et `e2e` SUCCESS (typecheck, tests, builds Web/Webphone, contrôles de sécurité et scénarios E2E).
- Auto deploy website [run #48846679836](https://github.com/takatakca/mimtcaapp/actions/runs/48846679836) : **IN_PROGRESS** après mise en file, SHA `399ba960709a3f8726832aeac46a4b8e676fe619`; pas encore de réussite de publication constatée.
- Dernière vérification complète trois surfaces [run #48822480361](https://github.com/takatakca/mimtcaapp/actions/runs/48822480361) : PASS 3/3 sur `db71336b803236ad261bd8c1c404d99d56f6de66`, antérieure à `main` actuel. Elle avait prouvé les deux manifestes web et `api.mimt.ca/readyz` ainsi que `/healthz`, mais ne certifie pas le SHA `399ba960709a3f8726832aeac46a4b8e676fe619`.
- Aucun nouveau run « Verify MIMT live release SHAs » depuis #74. Les ouvertures directes des 4 URL publiques (`mimt.ca/mimt-release.json`, `app.mimt.ca/mimt-release.json`, `api.mimt.ca/readyz`, `api.mimt.ca/healthz`) sont « non accessibles » dans le lecteur Web de cette session; cela ne permet pas de conclure à une panne publique.
- PR #189 reste OPEN/DRAFT, tête `268ee99d427fceaa68837ceb62a8d0b766c6c98f`, base `d55a45b9...`; CI #718 / [48838895028](https://github.com/takatakca/mimtcaapp/actions/runs/48838895028) SUCCESS et builds mobiles #202 / [48838895852](https://github.com/takatakca/mimtcaapp/actions/runs/48838895852) SUCCESS 4/4 (Android, iOS Simulator, Amazon, Huawei), mais builds test/debug seulement — pas de signing/store ni QA physique.
- PR documentaire #190 reste OPEN/DRAFT; base retargetée sur `399ba960709a3f8726832aeac46a4b8e676fe619`. Sa CI antérieure #720 / [48843274004](https://github.com/takatakca/mimtcaapp/actions/runs/48843274004) SUCCESS; après résolution du chevauchement documentaire, nouvelle CI exacte requise.
- Issue #128 reste OPEN. Elle conserve le blocage historique HTTP 401 comme élément historique, mais le dernier déploiement du site et les preuves récentes doivent être distingués de ce constat ancien.

### Google Drive
Recherche actuelle du connecteur : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. Aucun outil d'écriture Drive accessible. **Aucune note Drive modifiée, aucune synchronisation effectuée ou revendiquée.**

### Prochaine action propriétaire / opérateur
1. Lire le résultat et le log du déploiement automatique déjà en cours #48846679836; ne pas lancer de deuxième déploiement depuis cette reprise.
2. Lancer manuellement dans GitHub Actions le workflow GET-only **Verify MIMT live release SHAs** sur le `main` exact `399ba960709a3f8726832aeac46a4b8e676fe619`; il vérifie les manifestes web/app, `/readyz` et `/healthz`. Cette session ne possède pas d'action de dispatch GitHub et le lecteur Web ne peut pas ouvrir ces routes.
3. Si un SHA diffère, inspecter la ressource Coolify existante **en lecture seule** : webhook GitHub, file/queue et logs de build, `SOURCE_COMMIT`, digest de l'image active, healthcheck et proxy. Diagnostiquer avant toute mutation.
4. Dans Coolify, contrôler en privé `EMAIL_PROVIDER=smtp` et la présence de `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`; ne jamais partager les valeurs. Aucun courriel de test/envoi.
5. Les autres gates restent propriétaire/opérateur : Twilio callbacks/Verify/diagnostic admin, liaison BesoinAvocat, un appel non urgent seulement après autorisation explicite et six preuves corrélées, jeton sous-compte/cadence/marge, Firebase/APNs/HMS/ADM, QA appareils réels, signatures et comptes stores, restauration d'une vraie sauvegarde hors-hôte, revue FR/EN/ES, Loi 25/ÉFVP, CRTC et intégrité 9-1-1.

### Actions de cette reprise
Notes GitHub réconciliées sur une branche documentaire/PR DRAFT; pas de merge, pas de dispatch d'action, pas de déploiement, pas de secret, pas d'appel, pas de paiement, pas d'email, pas d'approbation ou partage de données personnelles.

---

## Mise à jour de la décision — 11 décembre 2026, reprise ChatGPT

- PR #187 (SMTP natif seulement, retrait Resend) et PR #188 (RFC 2047) sont désormais dans l'historique de main; le main actuel est `d55a45b9c839444215caf0e8df6fa62d918d4e0e`. La configuration privée SMTP de Coolify n'est pas lisible par GitHub et n'a pas été vérifiée dans cette reprise. Ne pas traiter le merge comme la preuve que les variables SMTP sont présentes.
- La preuve #74 / run 48822480361 est PASS 3/3 sur le parent applicatif `db71336b...`; le déploiement #677 / run 48823333033 a ensuite confirmé `mimt.ca` sur le main documentaire `d55a45b9c839444215caf0e8df6fa62d918d4e0e`. Il manque une preuve courante post-`d55a45b9c839444215caf0e8df6fa62d918d4e0e` pour `app.mimt.ca` et `api.mimt.ca`. Le workflow Verify est manuel, en lecture seule; prochaine action propriétaire = déclencher le workflow sur le main exact et lire ses quatre résultats.
- L'ordre « aucun courriel » reste strict : aucune vérification fonctionnelle SMTP ne doit envoyer de message, même vers une adresse de test, sans nouvelle autorisation.
- Google Drive confirmé `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`; aucune synchronisation possible depuis cette session.

---

## 2026-12-11 — Courriel MIMT : SMTP uniquement, Resend retiré

**Décision appliquée par l'ordre de finalisation :** MIMT n'utilise plus Resend. Le seul fournisseur d'envoi applicatif autorisé est SMTP (`EMAIL_PROVIDER=smtp`) ; `log` reste le mode fail-closed par défaut qui laisse la file en pause. Les secrets restent uniquement dans Coolify : `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`.

**Sécurité :** TLS implicite ou STARTTLS obligatoire avant authentification ; certificat TLS vérifié par Node ; AUTH PLAIN/LOGIN seulement après chiffrement ; aucune journalisation du mot de passe, du corps, du destinataire complet ou des liens de messagerie vocale. Resend/EMAIL_API_KEY n'est plus un chemin runtime dans PR #187.

**Gate de production :** ne pas fusionner #187 avant configuration SMTP privée côté propriétaire, car les dernières observations montrent que l'API peut suivre `main` automatiquement. Après configuration et fusion autorisée : certifier CI, SHA LIVE, /readyz, puis faire un envoi fonctionnel autorisé vers une adresse de test contrôlée sans exposer le contenu.

## 2026-12-10 — Push natif serveur FCM + APNs : pas d'alerte « Appel entrant » en double (branche empilée sur PR #155)

**Décision :** `FcmPushSender` et `ApnsPushSender` (`apps/api/src/services/fcmApnsPush.ts`) envoient les notifications de **texto, message vocal, réceptionniste IA et numéro** (mêmes textes d'écran verrouillé que Web Push, aucun corps de message), mais **jamais `incoming_call`**. Chaque envoyeur déclare `incomingCall: "skip"`; `NativePushNotifier` filtre les jetons en conséquence. HMS et ADM gardent `incomingCall: "alert"` (Twilio ne peut pas les joindre, PR #155).

**Pourquoi :** Twilio Voice livre déjà l'invitation d'appel sur ces appareils avec ses propres identifiants push (PushKit VoIP sur iOS, FCM sur Android; `TWILIO_PUSH_CREDENTIAL_SID_IOS/ANDROID`). Une alerte serveur en plus ferait sonner deux fois (deux bannières ou une bannière par-dessus l'écran d'appel natif), et sur iOS une alerte ordinaire ne peut de toute façon pas afficher l'écran d'appel CallKit. Une alerte « informative sans sonnerie » a été écartée : elle serait redondante pendant l'appel et un appel manqué est déjà couvert par les messages vocaux et l'historique. Les envoyeurs savent quand même envoyer une priorité haute (FCM `HIGH`, APNs `10`) si `urgent` est vrai, pour rester corrects si la politique change; elle n'est simplement jamais déclenchée pour un appel. Test : `fcmApnsPush.test.ts` « INCOMING CALL POLICY ».

**Garde-fous :** variables d'environnement par nom seulement (`FCM_PROJECT_ID`, `FCM_SERVICE_ACCOUNT_JSON_BASE64`, `APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_PRIVATE_KEY_BASE64`, `APNS_BUNDLE_ID`, `APNS_ENVIRONMENT`); absentes ou malformées = fournisseur ignoré en silence. Jetons OAuth (FCM) et JWT (APNs, ES256, ~50 min) en cache; délai 5 s; jeton avec le détail `UNREGISTERED` sur HTTP 400 ou 404 (FCM) ou 410/`Unregistered`/`BadDeviceToken` (APNs) supprimé. Journaux : comptes seulement. 9-1-1 non touché. **Non vérifié :** aucun appel réel vers FCM ni APNs (formats d'après la documentation fournisseur); un `BadDeviceToken` causé par un mauvais `APNS_ENVIRONMENT` supprimerait des jetons valides, donc régler cette variable avec soin.
## 2026-12-10 18:42 EST — rotation screen 8 : preuve LIVE + amélioration Fongo

- Main vérifié : `614870c04ee4bd4887f4b870e7f4f436004bcc2b`.
- GitHub Actions `Verify MIMT live release SHAs` run 48668490554 : **SUCCESS** le 2026-12-10 23:32 UTC. Logs : `mimt.ca` et `app.mimt.ca` servent le SHA complet 614870c04ee4bd4887f4b870e7f4f436004bcc2b; `api.mimt.ca` sert `614870c04ee4`; PASS 3/3; aucun appel placé.
- Concurrent direct relu sur sources officielles Fongo Works/Fongo Mobile. Écart autonome choisi : partage de messagerie vocale visuelle.
- Branche `agent/fongo-voicemail-share-20261210` : ajout d'un bouton natif Partager/Share au message vocal, utilisant le lien audio privé temporaire déjà signé par l'API; FR/EN; aucun WebView, secret, achat, appel, changement Twilio/Stripe/9-1-1.
- Rapport : `docs/MIMT-COMPETITOR-FONGO-2026-12-10.md`.
- Ce changement n'est pas encore sur `main` à cette entrée : PR/CI/fusion et nouvelle preuve LIVE requises.
- Restent propriétaire/réglementaire : tests appareils physiques + builds/signatures/comptes stores; essai Twilio/Verify non urgent explicitement autorisé; revue Loi 25/ÉFVP/9-1-1; restauration d'une vraie sauvegarde production. Aucun de ces gates n'est déduit d'un healthcheck.

## 2026-12-08 02:03 EST — reprise et certification CI de la tête actuelle

- PR #147 confirmée OPEN + DRAFT, base main f906bc8022c4724d6b4792578f11a6c675c7f3c6. Tête vérifiée au début de cette rotation : b06a867c18de0570fc2f0cbbe4f5edd13f6ac099. Aucun merge ni déploiement.
- Workflows GitHub Actions associés à la tête b06a867c : CI 48001968235 SUCCESS; Verify MIMT standalone PostgreSQL migrations 48001968231 SUCCESS; Backup restore drill 48001968245 SUCCESS; Mobile test builds (free, no secret) 48001968229 SUCCESS. Cela ne prouve pas une restauration d'une sauvegarde réelle ni un appel réel.
- Primitives PBX ajoutées dans apps/api/src/pbx/queue.ts et tests apps/api/test/pbx.queue.test.ts : identité de file limitée à 64 caractères dérivée des UUID entreprise+groupe, TwiML Enqueue, Dial Queue, Leave, boucle d'attente bornée. La file n'est PAS encore branchée au routage PBX réel; aucun callback wait/action de file, admission d'agent, état/timeout persistant, overflow ou abandon complet. Ne pas annoncer musique d'attente LIVE.
- Concurrent direct RingCentral RingEX déjà documenté et commenté sur PR #147; lacunes restantes comparées : file réelle, hold music, connecting audio, interrupt prompts et horaires.
- Restant bloquant : intégrer le flux de file au PBX et PostgreSQL avec validation de signature Twilio, tests d'intégration et contrôles de sécurité; terminer connecting audio/interrupt prompts; Branded Calling/Trust Hub exige accès et approbation du propriétaire et support opérateur; config Twilio réelle et test d'appel autorisé; revue légale FR/EN/ES; restauration réelle; preuves LIVE mimt.ca/app.mimt.ca/api.mimt.ca après autorisation de fusion. Aucun secret, transfert de numéro, appel réel, test 9-1-1, merge ou déploiement n'a été effectué.
- Prochaine étape : examiner les détails de jobs/logs du CI sur b06a867c, puis concevoir et implémenter la configuration persistante de file et ses callbacks tenant-scoped en s'appuyant sur les schémas/repositories existants. Maintenir PR #147 en draft et ne jamais fusionner sans Matt.
- Statut global : NOT FINISHED. Ne pas envoyer « TERMINÉ — MIMT ».

# MIMT — Décisions approuvées et contraintes

## 10 décembre 2026 · Vitrine FR et EN

Le sélecteur de numéros ne sert pas de contrôle d’admissibilité au transfert. La vitrine dirige vers les étapes préparatoires et le formulaire de contact. La disponibilité du transfert, de la messagerie par courriel, des réunions vidéo et de la synchronisation du calendrier doit être vérifiée avant leur affichage comme fonctions incluses. Les prix et les droits des forfaits restent inchangés. Un courriel préparé par le navigateur ne vaut pas confirmation de réception.

## 8 décembre 2026 — Bibliothèque audio privée + accueil IVR (PR #147, brouillon)

**État vérifié :** main `f906bc8022c4724d6b4792578f11a6c675c7f3c6`; branche `feat/audio-library-main-20261208` basée sur main, 54 commits ahead / 0 behind au moment du contrôle; PR #147 ouverte, brouillon conservé, tête `323d030b31416cc82f1c4cac5109c07d38411e7d`. Aucune fusion ni publication.

**Implémenté :** migration 0035 (bibliothèque audio tenant-scoped) et 0036 (liaison IVR audio par FK composite business_id + asset_id; suppression asset met uniquement la référence à NULL); repository mémoire et PostgreSQL; API authentifiée de liste/import MP3-WAV (10 Mio)/lecture/suppression; capability URL signée 15 minutes; webphone audio library FR/EN, préécoute et rafraîchissement des liens expirés; sélection du message audio dans l'éditeur IVR; URL de lecture signée renouvelée dans chaque snapshot d'appel et TwiML Play; assistant réceptionniste préserve le choix audio; tests de séparation des entreprises, flux de lecture, affectation IVR et FK PostgreSQL.

**CI vérifiée sur la tête 323d030b :**
- CI check #47998536485 : SUCCESS (typecheck, tests, web + webphone builds, garde-fous).
- E2E #47998536485 : SUCCESS.
- PostgreSQL migrations #47998536548 : SUCCESS (schema + migration idempotence).
- PostgreSQL repo-contract #47998536548 : SUCCESS, sans tests ignorés.
- Backup drill #47998536501 : SUCCESS pour le dump synthétique; restauration d'une vraie sauvegarde ignorée dans ce run, donc non certifiée.
- Builds Android/iOS de test #47998536423 encore en cours à la dernière vérification.

**Restant / blocages :** les assets hold_music sont importables et préécoutables mais aucun flux réel de file d'attente/Enqueue/Dequeue/waitUrl n'est encore en place; ne pas prétendre que la musique d'attente est LIVE. Caller ID numérique sur DID détenu existe déjà; Branded Calling/identité de nom nécessite profil et enregistrement Trust Hub autorisés par le propriétaire; CNAM n'est pas une promesse viable pour les numéros canadiens. Revue légale des politiques FR/EN/ES, configuration Twilio réelle et vérification des trois domaines LIVE non certifiées. Pas de merge, pas de déploiement. Décision de fusion réservée à Matt.

**Concurrent direct :** RingCentral RingEX. Rapport détaillé dans `docs/MIMT-COMPETITOR-RINGCENTRAL.md` et commentaire PR #147. Gaps : file d'attente, hold music réellement routée, connecting audio, interrupt prompts, réglages par horaire.


## 5 décembre 2026, 20 h 27 HNE — P0 production bloquée; contrôle reproductible des versions

**Source vérifiée :** `takatakca/mimtcaapp`, `main` **`8481cacc2773f5833d19b232280d5d4c5addf1a4`**, PR #127 fusionnée (test chiffré affilié non probabiliste), PR #126 fusionnée (finalisation financière atomique). Actions [CI #47576048856](https://github.com/takatakca/mimtcaapp/actions/runs/47576048856) et [PostgreSQL #47576048857](https://github.com/takatakca/mimtcaapp/actions/runs/47576048857) `completed/success`. Aucune PR ouverte au début de cette reprise.

**Déploiement refusé/non confirmé :** [API Deploy #47590858954](https://github.com/takatakca/mimtcaapp/actions/runs/47590858954) : POST Coolify `/api/v1/deploy` → **HTTP 401**, donc aucune publication certifiée. [Web Auto deploy #47576235562](https://github.com/takatakca/mimtcaapp/actions/runs/47576235562) : **120/120 manifestes** ont indiqué `6aa4cc758591627e54deb42244b792a7663bc0ac`, pas le `8481cacc` attendu. Les trois URL ne sont pas résolues depuis le runtime ChatGPT de cette session (résolution DNS locale), sans que cela signifie une panne extérieure. Un `/readyz` sain avec un vieux SHA ne prouve pas un déploiement.

**Dépendance administrative tracée :** [issue #128](https://github.com/takatakca/mimtcaapp/issues/128). Propriétaire/administrateur Coolify : vérifier la capacité du VPS et les ressources MIMT; créer/autoriser un nouveau jeton API Coolify (lecture + déploiement); remplacer uniquement le secret privé GitHub Actions **`COOLIFY_TOKEN`**. Le jeton ne doit pas être exposé. Ne pas supprimer de volumes, de données ni de sauvegardes; ne pas réessayer le même jeton 401 en boucle.

**Tâche de code distincte en branche :** `agent/verify-live-surface-shas-20261205`, non fusionnée. `scripts/deploy/verify-live-surfaces.mjs` compare les manifestes complets de `mimt.ca` et `app.mimt.ca`, puis le préfixe SHA de `api.mimt.ca/readyz` avec `main`, et exige base, schéma, Twilio, Stripe prêts. Trois GET non mutateurs, pas de client ni fournisseur contacté pour une action réelle; aucune donnée sensible affichée. `scripts/deploy/verify-live-surfaces.test.mjs` : **8 tests hermétiques** (8/8 exécutés localement sur Node, CI exacte à vérifier). `.github/workflows/verify-live-shas.yml` : contrôle manuel `main` courant uniquement, sans secret ni déploiement. `.github/workflows/ci.yml` exécute les tests. WORKLOG et les cinq documents de relève sont actualisés. **Commits poussés branche** : `49b5e1a0df4d38403d1057f58cce29c4809457af` (claim), `bc9dc965d5b310e5866909707fc3783cf6b12f7a` (script), `7bd82945da71c7ccf40c1ce438f3250d3fb1af8d` (tests), `c3b5392ce7f0f5a4a8e229ef1012a18ffe6d2fbb` (CI/workflow). Lire la PR et son dernier SHA après documentation.

**Prochaine action exacte :** vérifier CI de la PR, la laisser non fusionnée tant que `main` est derrière en production; réparer `COOLIFY_TOKEN` par le propriétaire, déployer `main` vert, comparer les 3 SHA publics puis diagnostiquer `+18553286228` avec session admin (issues vides), contrat/consentement BesoinAvocat, **un appel consenti non urgent** et réception signée des événements `call.ringing`, `call.answered`, `call.completed` avec rapprochement du débit. Pas de test 9-1-1, de secret, de changement AdMob TODO(launch) ni de PR #77/#81.


---


## D-CRYPTO-ASSERT-2026-12-05 — Confidentialité vérifiée par le format et l'authentification

Un ciphertext AES-GCM encodé en base64url peut contenir fortuitement `555`, `julie` ou d'autres fragments alphanumériques. Leur absence n'est pas une propriété de sécurité et provoquait un échec aléatoire de la CI main d7fed35d. Le test affilié exige l'enveloppe versionnée chiffrée, l'absence des valeurs personnelles complètes (nom avec espace, courriel, téléphone normalisé) et la restitution exacte des six champs par le vrai déchiffrement authentifié. Les tests crypto existants vérifient nonce distinct, altération et mauvaise clé. Aucune primitive de chiffrement, clé, donnée de production ou test financier n'est modifié.

## 5 décembre 2026 — Revue de reprise des appels et réception réelle

La lecture publique du 5 décembre à 21:43 UTC confirme `main` **6aa4cc758591627e54deb42244b792a7663bc0ac** sur les manifestes du site et de l'app; `/readyz.build.commit` = `6aa4cc758591`, base disponible et schéma courant. Le POST Twilio vide sans signature a répondu **403** à 21:55 UTC; l'API partenaire sans clé répond **401**. Les anciens blocages de SHA des notes ci-dessous sont historiques. Ces lectures ne prouvent aucun appel réel. Le portail BesoinAvocat sert maintenant `app-mode.js` identique au blob GitHub `f98e56a0` de son `main` `d50529a0`.

La revue indépendante de la PR #122 (`a2f677a6`) a reproduit trois défauts : clôture d'un appel encore vivant par son âge, famine derrière les 50 premières lignes et perte définitive du débit/outbox après une panne. La branche **fix/partner-call-atomic-reconcile-20261205**, issue de #122, corrige ces points avec transaction atomique, rotation keyset et exclusion des passages concurrents. Les callbacks tardifs de jambe ne réécrivent plus un appel finalisé. Aucune migration ajoutée, aucun appel réel, aucun déploiement déclenché. Preuves, limites et prochaines actions : [revue détaillée](MIMT-PARTNER-RECONCILIATION-REVIEW-2026-12-05.md).

**Validation locale :** 956/956 tests API sur PostgreSQL 17.11 réel, zéro ignoré; 31 migrations vérifiées deux fois, TypeScript et compilation réussis.

**Suite :** revue/CI distante de cette correction, intégration dans #122 puis revue du candidat complet avant `main`; ensuite vérifier le nouveau SHA en production et effectuer les appels autorisés A/B/C. Ne pas réactiver automatiquement les anciens dossiers partiellement finalisés : leur registre doit d'abord être rapproché.


## D-WEB-DEPLOY-WAIT-2026-12-05 — Une relance Coolify échouée n'abrège pas la vérification

Coolify construit mimt-web à chaque poussée sur `main`, sans passer par GitHub. La relance par l'API Coolify n'est qu'un secours : son échec (jeton refusé, 500) ne réduit pas l'attente de `auto-deploy-website.yml` (30 minutes, interrompue seulement par une poussée plus récente). Le manifeste `mimt-release.json` au SHA exact reste la seule preuve de publication. La CI refuse un retour à une attente conditionnée par cette relance.

## D-API-RELEASE-2026-12-05 — Un 200 n'est pas une preuve de mise en ligne

Un déploiement API n'est déclaré réussi que si le SHA servi par `readyz.build.commit` correspond au SHA GitHub dont la CI a réussi, que le schéma est à jour, Twilio/Stripe présents et les routes sensibles refusent les appels non signés et les accès partenaire sans clé. Ce contrôle ne remplace pas les tests de voix réels, les contrats DPA ni l'homologation 9-1-1. En cas de disque VPS plein ou d'erreurs 500/401 Coolify, **ne pas déclencher de déploiements répétés** ni supprimer des volumes/bases/backups; résoudre l'infrastructure d'abord. Pas d'accès aux secrets, aucun numéro Twilio historique modifié, TODO(launch) AdMob préservé.

## D-OPS-MON — Politique de surveillance fiable (29 octobre 2026, PR #85 fusionnée, CI verte)

Conserver le fonctionnement choisi du moniteur : une panne de service correctement signalée par une issue GitHub ne fait pas automatiquement échouer chaque exécution de cron. **Exception indispensable** : lorsqu'une issue d'incident ne peut être recherchée, ouverte, commentée ou fermée, l'exécution doit échouer et rendre l'échec visible. Exiger aussi `readyz.ok=true`, `db=up` et `schema=current`. Régression hermétique sur branche `agent/uptime-alert-delivery-20261029`, sans accès réel aux services. Ne jamais confondre un job UP avec une téléphonie conforme et certifiée.

## Activation autorisée de la clé IA — 25 octobre 2026

Le propriétaire a confirmé l'enregistrement de la clé Anthropic après les instructions de saisie privée. Redéploiement de l'API MIMT depuis le `main` approuvé c27010b, puis essais courts avec données entièrement fictives : trois scénarios publics répondent en français, commande restaurant visible dans le site. Consentements, budgets et forfaits existants conservés. Les fonctions privées et les flux télécom restent soumis à leurs preuves propres; aucune nouvelle approbation de lancement commercial ou réglementaire déduite de la réponse IA.

## Exécution autorisée du 25 octobre 2026

La demande de poursuivre les six actions a été appliquée aux sauvegardes : base MIMT uniquement, quotidien 07:00 UTC, rétention locale 3, exercice de restauration dans un conteneur temporaire sans réseau, aucun changement dans la production TAKATAK. Aucun nouveau coût récurrent, contrat, tarif ni accès de tiers créé. Le seuil d'alerte est 2 jours, mais un canal reste requis; les copies R2 et leur rétention 14 restent à réaliser avec les accès du propriétaire.


## Demande d'exécution du 24 octobre 2026

Le propriétaire a demandé de réaliser les six actions d'activation (IA, téléphone réel, magasins, CRTC, mesure/pub, sauvegardes) et d'indiquer les accès manquants. Cette demande autorise le travail de préparation et de configuration correspondant; elle ne constitue pas une preuve de conformité, de livraison des tests ou d'approbation des magasins. Les tests d'urgence suivent leur protocole et la lettre CRTC reste soumise aux faits vérifiés et à la revue du juriste. Aucun changement de prix, fournisseur ou règle de coûts n'a été décidé lors de cette intervention. Dossier de suivi : `MIMT-ACTIVATION.md`.


Dernière consolidation : 2026-10-14. Une proposition non validée n'est pas une décision. Ne pas modifier prix, coûts récurrents, opérateurs ou garanties réglementaires sans approbation explicite.

| Date | Décision | Raison / conséquence |
| --- | --- | --- |
| 2026-10 | **TAKATAK** reste la source maîtresse d'identité, des espaces de travail et des habilitations; **MIMT** reste une application autonome avec comptes et données télécom privés. | Utiliser le lien OAuth2/OIDC PKCE et JWT serveur; pas de CRM maître parallèle ni de mélange multi-entreprises. |
| 2026-10-10 | **Pas de nouveau projet Supabase payant.** PostgreSQL privée `mimt-prod-postgres` sur l'environnement Coolify déjà utilisé. | Ne pas recréer un projet Supabase facturable ni connecter les tables du tableau de bord TAKATAK à l'API télécom. Assurer backups et capacité serveur. |
| 2026-10-20 | **Règle du propriétaire : jamais de perte par client.** Coût Twilio au pire cas ≤ 70 % du prix après frais Stripe. Gamme de lancement : Gratuit sans numéro (entre applications, pub), **Essentiel 12,99 $** (code interne `lock`, numéro compris), Premium 29,99 $ (200/300 min), Affaires 34,99 $/ligne (300/400 min), Affaires Pro 44,99 $/ligne. Vrai numéro payé d'avance; essai de 7 jours facultatif, carte exigée. | `docs/MIMT-UNIT-ECONOMICS.md`. Le code `lock` reste dans la base, Stripe et les SKU des magasins; seul le nom affiché change. Un forfait qui casse la règle fait échouer la CI et refuse le démarrage de l'API. Remplace les deux lignes du 2026-10-10 ci-dessous. |
| 2026-10-27 | **Annuel : 12 mois pour le prix de 11** (« un mois gratuit si t'achètes pour un an ») pour Essentiel, Premium, Affaires et Affaires Pro. Plafond annuel distinct `MAX_COST_SHARE_YEARLY = 0,80`, jamais au-delà de 100 % (perte); la règle mensuelle de 70 % reste inchangée. **Missions MIMT** : minutes en prime vérifiées par le serveur, une fois par compte, 150 min au plus, coupe-circuit `MISSIONS`. | Coût du mois gratuit au pire cas : Essentiel 70,6 %, Premium 75,4 %, Affaires 74,6 %, Affaires Pro 72,8 % (`MIMT-UNIT-ECONOMICS.md`). Règles et limites juridiques des missions : `MIMT-MISSIONS.md` (aucune récompense d'avis, de « j'aime » ou de partage social, aucun hasard). Branche `claude/missions`. |
| 2026-10-10 | ~~Maintenir les tarifs approuvés calculés selon les coûts : Premium 19,99 $/mois, Affaires 34,99 $/ligne/mois, Affaires Pro 44,99 $/ligne/mois.~~ Remplacé le 2026-10-20. | Ne pas appliquer les réductions de prix proposées dans `MIMT-PARITY.md` sans nouvelle décision. |
| 2026-10-10 | ~~Forfait gratuit limité à 30 minutes sortantes mensuelles~~ (remplacé le 2026-10-20 : Gratuit sans numéro); publicité récompensée pour du temps additionnel. | Ne pas annoncer un illimité gratuit; préserver les contrôles antifraude et la priorité 9-1-1. |
| 2026-10 | Français d'abord; identité visuelle MIMT bleu électrique sur marine profond, vert réservé à l'état. | Respecter `docs/BRAND.md` pour Web, mobile et business. |
| 2026-10 | Publication automatique du **site vitrine seulement** après CI réussie sur `main`; webphone et API restent manuels jusqu'à la levée des blocages. | Bloquer le rollback par ancienne CI, attester le commit par un manifeste public; ne pas confondre publication du marketing avec lancement télécom. |
| 2026-10 | **9-1-1 n'est jamais bloqué par les limites de forfait, solde ou suspension.** | Les avis, adresses, partenaires d'urgence et tests réels suivent leur procédure et autorisations; jamais de faux appel d'urgence. |
| 2026-10 | Twilio pour Voice/SMS et intégration TAKATAK; Stripe pour la facturation selon le périmètre défini dans le code. | Activer en production seulement lorsque clés, webhooks, responsabilités contractuelles et conformité sont prouvés. |
| 2026-10 | Vidéotron ou autre revendeur nécessite un accord et une API officielle. | Conserver l'adaptateur sandbox inactif côté production jusqu'à entente et validation. |
| 2026-10-22 | **Écran verrouillé d'un appel entrant :** titre « Appel entrant » / « Incoming call », corps limité à un @nom ou un numéro E.164, ouverture de `/appels`, expiration 60 secondes. Pas de notification si l'appel est refusé, bloqué, renvoyé ou envoyé en messagerie. Le héros de mimt.ca dit les textos gratuits avec @nom et le plafond d'appels entre applications du forfait Gratuit (`PLANS.free.caps.onNetMinutes`, 120), sans appeler ces appels illimités. | Un écran verrouillé n'est pas un lieu privé (Loi 25). Le plafond vient du forfait, pas d'une phrase marketing. |

## Décisions non prises ou restant à documenter

- Responsable des renseignements personnels, raison sociale finale, rétention des enregistrements, établissement des avis 9-1-1, ententes de transfert IA/Loi 25.
- Coûts et tarification finale des numéros additionnels, options interurbaines/internationales et offres de revente, lorsque marquées provisoires.
- Modalités de sauvegarde, espace libre sur Coolify et preuve de restauration; contrat et configuration du fournisseur de secours.
- Activation commerciale effective des appels, textos, paiements, stores et revente : **pas encore approuvée**.

Toute décision future doit citer le dossier/issue/PR où elle a été acceptée, et mettre à jour cette page et la file des tâches.


## Reprise MIMT mobile — 2026-12-08 16:46 HNE
- **Verdict : NON TERMINÉ / lancement bloqué propriétaire.** Main au début de la passe : 818bea535d28f70cd978c82bf7bd52c9421a45c4. CI exacte 48163631125 SUCCESS (check, e2e); PostgreSQL 48163631086 SUCCESS (repo-contract-tests, postgres-schema). Build mobile 48136686463 SUCCESS sur SHA mobile fusionné 13f2ba33be46eb6686a903f1c21a655fc60ca5d7 : Android, iOS Simulator, Huawei companion et Amazon companion tous SUCCESS; debug/test uniquement, pas de binaire signé ni QA appareil réel. PR #145, #146, #147, #149, #150, #151, #152 et #153 fusionnées. Aucun Mobile test build sur SHA main 818bea53 exact.
- Page publique mimt.ca indique toujours « Apps iPhone et Android : soyez avisé à leur sortie »; aucune fiche magasin publique. app.mimt.ca et api.mimt.ca/readyz non accessibles depuis l'environnement; pas de preuve fraîche de publication API/app. Ne pas déclarer LIVE.
- Bloqueurs : comptes/fiche Play et App Store Connect, signatures EAS, Firebase/FCM et APNs VoIP, secrets de build uniquement dans consoles sécurisées, AAB/IPA signés, QA iPhone/Android réels, push et appels non urgents autorisés, Amazon/Huawei comptes/appareils et limite push, revue Loi 25/ÉFVP/9-1-1. API production reste gated O-14/Coolify/COOLIFY_TOKEN/EMAIL_API_KEY; pas de contournement.
- Benchmark mobile Fongo Works : avantage MIMT = SMS/MMS natifs, IA, masquage, TAK Auth multi-entreprises; Fongo garde un prix Pro agressif et une app déjà établie. RingCentral RingEX est le benchmark PBX; rapport conservé.
- Cette passe n'a effectué aucun paiement, changement de secret/console, appel réel, test 9-1-1, déploiement, publication ou soumission magasin. Rapport complet : docs/MIMT-MOBILE-FINALIZATION-2026-12-08.md.
