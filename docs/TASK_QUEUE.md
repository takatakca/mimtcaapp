## 2026-12-10 — reprise du soir / relève MIMT

- Périmètre confirmé : `takatakca/mimtcaapp` est le dépôt actif. `takatakca/mimt` est l'ancien doublon dormant; ne pas publier depuis ce dépôt.
- PR #181 : le correctif `MIMT-181-20261210.patch` a été vérifié (12 950 octets, SHA-256 `6cc9257e74f85f74c41d6655588a47cad1f7ae4b8a974583beb5ef0c1b927f46`) et appliqué aux six fichiers attendus sur `agent/fongo-voicemail-share-20261210`. Nouveau commit `781d5e442674f72c885aae3de32cccc966311726`; PR toujours ouverte contre main `614870c04ee4bd4887f4b870e7f4f436004bcc2b`. Le correctif ajoute confirmation explicite, renouvellement du lien vocal, contrôle HTTPS/JWT/expiration, invalidation sur changement de compte/écran, textes FR/EN et six tests ciblés.
- CI PR #181 : run `48685964883` SUCCESS (e2e et check, tests/typecheck/builds web/webphone/gates hermétiques). Mobile run `48685964871` encore en cours au dernier contrôle : iOS, Android et Amazon en cours; job Huawei `149648670735` échoué sur `ZipException: Archive is not a ZIP archive` pendant l'installation du NDK 27.1.12297006. Échec de téléchargement/runner, pas une erreur applicative démontrée. La relance du job a été refusée (403) car le workflow parent tournait encore; relancer uniquement le job Huawei après la fin du run.
- Vérificateur `MIMT-128-controle-5-routes.cjs` : 30/30 contrôles hors ligne PASS. Une passe LIVE read-only a tenté cinq routes, mais les cinq ont échoué au niveau transport depuis cet environnement; le navigateur Web n'a pas pu ouvrir les domaines. Aucun code HTTP n'a été obtenu : cela ne prouve pas une panne de production. Dernière preuve indépendante disponible : run `48668490554`, job `149612569913`, PASS 3/3 sur les trois SHA publics (`614870c04ee4...`), avec observations directes mixtes 503/200 autour de 18 h 46–47 HNE. La cause des 503 intermittents reste inconnue; issue #128 ouverte et accès opérateur Coolify indisponible.
- Avant la mise à jour de #181, les workflows des PR #155–#180 étaient verts sur leurs têtes vérifiées. Main n'a pas été modifié. Ordre de fusion inchangé : #155, #158, #156, #157, puis #159–#177; #179, #180 et #181 restent des décisions distinctes. Accord individuel de Matt obligatoire pour chaque PR.
- Aucun merge, déploiement, changement de secret/production, migration réelle, appel téléphonique, achat, paiement, signature, soumission magasin, approbation Gmail ou courriel externe. MIMT demeure NON TERMINÉ; « TERMINÉ — MIMT » non envoyé.

### Prochaine relève
1. Attendre la fin de `48685964871`; relancer le seul job Huawei en échec, puis certifier iOS/Android/Amazon/Huawei sur le commit `781d5e44`.
2. Obtenir une voie réseau fiable ou l'accès opérateur autorisé pour corréler les 503 (conteneur, proxy, journaux Coolify, capacité VPS); ne pas redémarrer, changer de secret ni publier sans Matt.
3. Demander à Matt la décision individuelle sur #155 en premier, puis suivre la séquence documentée. Conserver 0039/0040 ensemble et ne suspendre les inscriptions qu'après accord.
4. O-14, diagnostics administrateur Twilio du 855 et six preuves d'appel consenti, comptes/secrets de magasins, appareils physiques, décisions Amazon/Huawei, restauration réelle et revue juridique restent des prérequis propriétaire.


## 2026-12-08 ~22:10 UTC — Finalisation : file 149–153 fusionnée, modèle A complété, preuves LIVE (claude, session 013t9Lv1)

**Fusions (pré-approuvées par ordre de Matt, file 149 → 150 puis fin de file)** :
- PR #149 (magasins mobiles Amazon/Huawei) : conflits de journaux résolus (union), CI + 2 builds mobiles verts sur 13f2ba33 → fusionnée (38433d78).
- PR #150 (identité d'appel, **migration 0038**_member_caller_identity — titre corrigé, 0037 était pris par ring_group_queue) : conflits résolus (journaux, imports pbx/engine.ts, ordre des migrations 0035→0038 dans migrateStandalone.ts) ; CI, PostgreSQL, backup drill, mobiles (ios/android/amazon/huawei) verts sur 11c90c36 → fusionnée (6415ecad).
- PR #151 (fix auth pending-deletion + bornes OIDC) : CI + PostgreSQL verts → ready → fusionnée (8f4d5c61).
- PR #152 (docs conception TTS) : CI verte → ready → fusionnée (31301e6e).
- PR #153 (**modèle A complété**) : lien client↔sous-compte Twilio (colonne existante telecom_accounts.twilio_subaccount_sid, routes admin link/list) + refacturation de l'usage Twilio en CAD avec marge sur la facture Stripe MIMT (invoice item idempotent `subaccount-rebill:<sid>:<période>`) ; tests 9/9, suite API 991 verts, CI + PostgreSQL verts → fusionnée (818bea53). Runbook docs/MIMT-SOUS-COMPTES-TWILIO.md mis à jour.

**Preuves LIVE** : run « Verify MIMT live release SHAs » 48170510317 (21:54 UTC) : mimt.ca, app.mimt.ca et api.mimt.ca servent tous **818bea535d28** (= main complet avec #147–#153). Relance sur la tête documentaire cae8517 : run 48176073612 = SUCCESS (PASS 3/3, 22:4x UTC) — preuve LIVE exacte du main final.

**Vérifié en direct cette rotation** :
- api.mimt.ca/readyz : ok, db up, schema current (20:14 UTC sur c1ae0be/0037 ; 21:54 UTC l'API sert 818bea53 → migration 0038 appliquée par le vérificateur schema=current).
- portail.besoinavocat.ca/api/health : `publicLine: false`, `telephonyConfigured: true` (19:0x UTC).
- Console Twilio (Chrome du propriétaire, ~21:40 UTC) : page de connexion — aucune session ; aucune vérification console possible, aucun identifiant saisi (interdit).

**Gestes propriétaire restants (aucun contournement possible d'ici)** :
1. Twilio console : vérifier le +1 855 328-6228 — Voice « A call comes in » = https://api.mimt.ca/webhooks/twilio/voice/inbound (POST), Status callback = /webhooks/twilio/voice/status ; état Twilio Verify.
2. Coolify portail BesoinAvocat : poser BESOINAVOCAT_TEAM_MEMBERS, lier le membre (carte Équipe), « Synchroniser le groupe » → publicLine true.
3. L'appel vocal réel traversé et ses six preuves (docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md) : composer le 855 depuis un téléphone autorisé ; lecture admin des événements call.*.
4. Modèle A : jeton du sous-compte dans TWILIO_SUBACCOUNT_TOKENS (Coolify), choix de la cadence et de la marge standard de refacturation ; appel test du 819-803-3772.
5. Magasins mobiles : compte Google Play, clé + 4 secrets ANDROID_UPLOAD_*, Firebase, captures appareil réel (PR #149 documente tout).
Aucun secret écrit ; rien chez Twilio modifié ; aucun appel réel placé ; 9-1-1 intact.

## 2026-12-08 02:03 EST — reprise et certification CI de la tête actuelle

- PR #147 confirmée OPEN + DRAFT, base main f906bc8022c4724d6b4792578f11a6c675c7f3c6. Tête vérifiée au début de cette rotation : b06a867c18de0570fc2f0cbbe4f5edd13f6ac099. Aucun merge ni déploiement.
- Workflows GitHub Actions associés à la tête b06a867c : CI 48001968235 SUCCESS; Verify MIMT standalone PostgreSQL migrations 48001968231 SUCCESS; Backup restore drill 48001968245 SUCCESS; Mobile test builds (free, no secret) 48001968229 SUCCESS. Cela ne prouve pas une restauration d'une sauvegarde réelle ni un appel réel.
- Primitives PBX ajoutées dans apps/api/src/pbx/queue.ts et tests apps/api/test/pbx.queue.test.ts : identité de file limitée à 64 caractères dérivée des UUID entreprise+groupe, TwiML Enqueue, Dial Queue, Leave, boucle d'attente bornée. La file n'est PAS encore branchée au routage PBX réel; aucun callback wait/action de file, admission d'agent, état/timeout persistant, overflow ou abandon complet. Ne pas annoncer musique d'attente LIVE.
- Concurrent direct RingCentral RingEX déjà documenté et commenté sur PR #147; lacunes restantes comparées : file réelle, hold music, connecting audio, interrupt prompts et horaires.
- Restant bloquant : intégrer le flux de file au PBX et PostgreSQL avec validation de signature Twilio, tests d'intégration et contrôles de sécurité; terminer connecting audio/interrupt prompts; Branded Calling/Trust Hub exige accès et approbation du propriétaire et support opérateur; config Twilio réelle et test d'appel autorisé; revue légale FR/EN/ES; restauration réelle; preuves LIVE mimt.ca/app.mimt.ca/api.mimt.ca après autorisation de fusion. Aucun secret, transfert de numéro, appel réel, test 9-1-1, merge ou déploiement n'a été effectué.
- Prochaine étape : examiner les détails de jobs/logs du CI sur b06a867c, puis concevoir et implémenter la configuration persistante de file et ses callbacks tenant-scoped en s'appuyant sur les schémas/repositories existants. Maintenir PR #147 en draft et ne jamais fusionner sans Matt.
- Statut global : NOT FINISHED. Ne pas envoyer « TERMINÉ — MIMT ».

2026-12-08 — PR #147 draft: branch rebuilt directly on main f906bc80 after detecting original audio branch 7 commits behind. Current head ca35cbd9 (WORKLOG claim after implementation commits). Migration 0035, AudioRepository interface, Postgres+Memory repos wired to Repository, authenticated business-scoped GET list/GET binary/POST upload/DELETE, role admin for mutations, MP3 ID3/frame sync and WAV RIFF/WAVE header checks, 10 MiB cap, tenant isolation tests. PR #147 draft opened. CI runs: 47994559006 migrations/contract tests in progress; 47994559106 backup drill in progress; 47994559154 check/e2e in progress. No green certification yet. Important incomplete: signed Twilio playback URL not implemented; UI upload/preview/assignment not implemented; hold music not wired to call flow; caller ID remains separate. Review Fastify audio parser and API tests; migration PostgreSQL schema; typecheck. No deployment. Continue on PR #147, do not merge until CI/review complete.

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


# MIMT — File des tâches exécutables

## 5 décembre 2026, 20 h 27 HNE — P0 production bloquée; contrôle reproductible des versions

**Source vérifiée :** `takatakca/mimtcaapp`, `main` **`8481cacc2773f5833d19b232280d5d4c5addf1a4`**, PR #127 fusionnée (test chiffré affilié non probabiliste), PR #126 fusionnée (finalisation financière atomique). Actions [CI #47576048856](https://github.com/takatakca/mimtcaapp/actions/runs/47576048856) et [PostgreSQL #47576048857](https://github.com/takatakca/mimtcaapp/actions/runs/47576048857) `completed/success`. Aucune PR ouverte au début de cette reprise.

**Déploiement refusé/non confirmé :** [API Deploy #47590858954](https://github.com/takatakca/mimtcaapp/actions/runs/47590858954) : POST Coolify `/api/v1/deploy` → **HTTP 401**, donc aucune publication certifiée. [Web Auto deploy #47576235562](https://github.com/takatakca/mimtcaapp/actions/runs/47576235562) : **120/120 manifestes** ont indiqué `6aa4cc758591627e54deb42244b792a7663bc0ac`, pas le `8481cacc` attendu. Les trois URL ne sont pas résolues depuis le runtime ChatGPT de cette session (résolution DNS locale), sans que cela signifie une panne extérieure. Un `/readyz` sain avec un vieux SHA ne prouve pas un déploiement.

**Dépendance administrative tracée :** [issue #128](https://github.com/takatakca/mimtcaapp/issues/128). Propriétaire/administrateur Coolify : vérifier la capacité du VPS et les ressources MIMT; créer/autoriser un nouveau jeton API Coolify (lecture + déploiement); remplacer uniquement le secret privé GitHub Actions **`COOLIFY_TOKEN`**. Le jeton ne doit pas être exposé. Ne pas supprimer de volumes, de données ni de sauvegardes; ne pas réessayer le même jeton 401 en boucle.

**Tâche de code distincte en branche :** `agent/verify-live-surface-shas-20261205`, non fusionnée. `scripts/deploy/verify-live-surfaces.mjs` compare les manifestes complets de `mimt.ca` et `app.mimt.ca`, puis le préfixe SHA de `api.mimt.ca/readyz` avec `main`, et exige base, schéma, Twilio, Stripe prêts. Trois GET non mutateurs, pas de client ni fournisseur contacté pour une action réelle; aucune donnée sensible affichée. `scripts/deploy/verify-live-surfaces.test.mjs` : **8 tests hermétiques** (8/8 exécutés localement sur Node, CI exacte à vérifier). `.github/workflows/verify-live-shas.yml` : contrôle manuel `main` courant uniquement, sans secret ni déploiement. `.github/workflows/ci.yml` exécute les tests. WORKLOG et les cinq documents de relève sont actualisés. **Commits poussés branche** : `49b5e1a0df4d38403d1057f58cce29c4809457af` (claim), `bc9dc965d5b310e5866909707fc3783cf6b12f7a` (script), `7bd82945da71c7ccf40c1ce438f3250d3fb1af8d` (tests), `c3b5392ce7f0f5a4a8e229ef1012a18ffe6d2fbb` (CI/workflow). Lire la PR et son dernier SHA après documentation.

**Prochaine action exacte :** vérifier CI de la PR, la laisser non fusionnée tant que `main` est derrière en production; réparer `COOLIFY_TOKEN` par le propriétaire, déployer `main` vert, comparer les 3 SHA publics puis diagnostiquer `+18553286228` avec session admin (issues vides), contrat/consentement BesoinAvocat, **un appel consenti non urgent** et réception signée des événements `call.ringing`, `call.answered`, `call.completed` avec rapprochement du débit. Pas de test 9-1-1, de secret, de changement AdMob TODO(launch) ni de PR #77/#81.


---


## 5 décembre 2026, 22:12 UTC — Prochaines actions vérifiées

- **CI AFFILIATE CIPHERTEXT — PR isolée en préparation** : remplacer l'interdiction d'un fragment base64 aléatoire par la vérification de l'enveloppe AES-GCM et du retour exact des données personnelles. Conserver les tests crypto de nonce distinct, altération et mauvaise clé; relire la CI exacte avant intégration.
- **API/SITE/APP d7fed35d — publication non attestée** : #125/#126 sont intégrées au main, avec 956 tests PostgreSQL sur le candidat; le premier push PG échoue sur le faux positif affilié et est relancé. L'auto-confirmation vitrine47575134554 est en cours. Les trois surfaces servent encore 6aa4cc75 à 22:09 UTC; vérifier leurs SHA et le vrai résultat du déploiement avant toute qualification de release.
- **Réception réelle partenaire — non faite** : conserver le rapprochement des historiques incomplets et les vérifications live A/B/C; aucune opération fournisseur réelle n'a été lancée par cette correction de test.

## 5 décembre 2026 — Revue de reprise des appels et réception réelle

La lecture publique du 5 décembre à 21:43 UTC confirme `main` **6aa4cc758591627e54deb42244b792a7663bc0ac** sur les manifestes du site et de l'app; `/readyz.build.commit` = `6aa4cc758591`, base disponible et schéma courant. Le POST Twilio vide sans signature a répondu **403** à 21:55 UTC; l'API partenaire sans clé répond **401**. Les anciens blocages de SHA des notes ci-dessous sont historiques. Ces lectures ne prouvent aucun appel réel. Le portail BesoinAvocat sert maintenant `app-mode.js` identique au blob GitHub `f98e56a0` de son `main` `d50529a0`.

La revue indépendante de la PR #122 (`a2f677a6`) a reproduit trois défauts : clôture d'un appel encore vivant par son âge, famine derrière les 50 premières lignes et perte définitive du débit/outbox après une panne. La branche **fix/partner-call-atomic-reconcile-20261205**, issue de #122, corrige ces points avec transaction atomique, rotation keyset et exclusion des passages concurrents. Les callbacks tardifs de jambe ne réécrivent plus un appel finalisé. Aucune migration ajoutée, aucun appel réel, aucun déploiement déclenché. Preuves, limites et prochaines actions : [revue détaillée](MIMT-PARTNER-RECONCILIATION-REVIEW-2026-12-05.md).

**Validation locale :** 956/956 tests API sur PostgreSQL 17.11 réel, zéro ignoré; 31 migrations vérifiées deux fois, TypeScript et compilation réussis.

**Suite :** revue/CI distante de cette correction, intégration dans #122 puis revue du candidat complet avant `main`; ensuite vérifier le nouveau SHA en production et effectuer les appels autorisés A/B/C. Ne pas réactiver automatiquement les anciens dossiers partiellement finalisés : leur registre doit d'abord être rapproché.


**Contrôle additionnel de la PR #121 (5 décembre 2026) :** Actions [CI #47491367660](https://github.com/takatakca/mimtcaapp/actions/runs/47491367660) **completed/success** (jobs check et e2e) pour le code et la relève SHA `372d568eb5f0e38a911d437d6ba38862e748bcb4`. Le présent commit de suivi fera avancer le SHA de PR; vérifier sa nouvelle CI avant fusion. PR #121 demeure **ouverte/non fusionnée**, car le disque VPS saturé et les erreurs Coolify HTTP 500 / 401 subsistent. Aucune preuve de release API exacte ni appel réel, aucun nouveau déploiement déclenché. Prochaine action : traiter PR #120 (disque/inodes/jeton Coolify), puis approuver fusion et déploiement et confirmer le SHA live / Twilio / webhook / appel consenti.


## Priorités exploitation au 5 décembre 2026

- **P0 TWILIO-855-READY — code fait (nouvelle PR depuis `claude/twilio-855-diagnostics-179649419815632`)** : après déploiement, un admin lit `GET /v1/admin/twilio/diagnostics`; le 855 doit montrer `issues: []` (voir le tableau de `docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md`). Ensuite l'appel d'essai consenti.
- **P0 WEB-DEPLOY-WAIT — fait et vérifié (PR #123 fusionnée, run 47547008313 vert sur `193f309`)** : le workflow vitrine n'abrège plus son attente quand la relance Coolify échoue; il attend 30 minutes la construction que Coolify lance à la poussée. Voir `docs/MIMT-WEBSITE-DEPLOY-2026-12-05.md`.
- **P0 COOLIFY-TOKEN (propriétaire)** : le secret `COOLIFY_TOKEN` reçoit HTTP 401 (vitrine et API Deploy). Créer un jeton Coolify lecture + déploiement et remplacer le secret GitHub.
- **P0 VPS-CAPACITY** : vps1 à 100% disque selon PR #120. Diagnostiquer espace/inodes/builds/registries et nettoyer uniquement les artefacts inutilisés après inventaire; préserver volumes de production, Postgres et sauvegardes. Contrôler ressources et absence de build pendant l'intervention.
- **P0 COOLIFY-AUTH** : run #47489644938 HTTP 401; vérifier token actif et scope deploy dans Coolify sans afficher ni exporter sa valeur. Run précédent #47489567664 HTTP 500; ne pas répéter tant que l'hôte n'est pas sain.
- **P0 API-RELEASE-PROOF** : correctif sur branche `fix/mimt-api-live-release-proof-20261205`; CI/tests requis, puis fusion quand capacité rétablie. Déploiement uniquement du SHA main green et comparaison obligatoire avec `readyz.build.commit`.
- **P0 BESOINFO-PORTAL** : le dépôt `takatakca/BESOINAVOCAT.CA` a déjà le récepteur HMAC/déduplication `POST /api/mimt/webhook`, mais son dernier workflow [#47490097071](https://github.com/takatakca/BESOINAVOCAT.CA/actions/runs/47490097071) a **ignoré le déploiement portail** (variable auto-déploiement désactivée). Confirmer l'instance réelle `portail.besoinavocat.ca`, activer une publication approuvée avec son secret d'environnement et contrôler le récepteur, sans inventer de webhook reçu.
- **P0 BESOINFO** : `docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md` — vérifier Twilio voice URL, DID `+18553286228` dans le compte de l'API et l'entreprise partenaire active, consentements, groupe de chasse, signature du webhook sortant, appel réel autorisé, téléversement d'événements, facturation crédits. Aucun test 9-1-1.
- **Ne pas toucher** : TODO(launch) AdMob, dossiers des PR #77/#81; PR #120 traite déjà la saturation dans son suivi.

## Partenaire BesoinAvocat : appels et redéploiement — 5 décembre 2026, Claude (branche `claude/adoring-faraday-eu7mxd`)

| ID | État | Prochaine preuve requise |
| --- | --- | --- |
| CONNECT-CALL-RECONCILE | Code prêt : `reconcilePartnerCalls` ferme (débit unique, `call.completed`) les appels partenaires dont le statut final Twilio est perdu; lecture Twilio seule; tests verts | CI verte, fusion, redéploiement; essai de contrôle du document § 7 |
| CONNECT-BESOINAVOCAT-TEST | Liste prête : [MIMT-REDEPLOY-BESOINAVOCAT.md](MIMT-REDEPLOY-BESOINAVOCAT.md) (preuve `build.commit`, appels A/B/C, débit attendu `ceil(s/60) × 2`) | Appels réels faits par le propriétaire, résultats consignés dans `WORKLOG.md` |

## CRYPT4 — 4 décembre 2026

- **C4-WEB** — Ajouter et vérifier les routes bilingues de présentation. Le contact reprend le courriel MIMT.
- **C4-PILOT** — L’application CRYPT4 est suivie dans [takatakca/CRYPT4](https://github.com/takatakca/CRYPT4). La connexion TAKATAK et l’essai Android sont hors du déploiement de la vitrine.

## Réconciliation et surveillance — 29 octobre 2026

- **MON-ALERT-01 — terminé côté code, PR #85 fusionnée :** échouer explicitement si le moniteur ne peut pas signaler/mettre à jour une issue d'incident; exiger `schema=current` pour la disponibilité API; 7 tests hermétiques (aucune issue réelle). Branch `agent/uptime-alert-delivery-20261029`, vérification CI/PR à terminer. Respecter les deux PR ouvertes #77 (FTP) et #81 (actions propriétaire).
- **DEP-VERIFY — partiellement vérifié :** manifeste public du site du SHA `93d303d` confirmé par Actions #40846814733, mais preuve SHA exacte API et appels/SMS/achats réels absents. Ne jamais transformer `UP` en certification 9-1-1.
- **Source de vérité :** `takatakca/mimtcaapp` est le dépôt actif selon la fiche maître Drive; l'ancien `takatakca/mimt` du 16 octobre ne doit pas être utilisé pour la publication.

## Sécurité : sessions, clés d'accès, confirmation — 29 octobre 2026, Claude (branche `claude/security-sessions`, PR à ouvrir par le propriétaire)

| ID | État | Prochaine preuve requise |
| --- | --- | --- |
| SEC-SESSIONS | Code prêt : migration 0022, inventaire des sessions (`sid` vérifié à chaque requête), « Déconnecter » / « Déconnecter partout ailleurs », rétention 90 jours | CI Postgres (`security.repo.contract`), migration 0022 appliquée, puis `/compte/securite` sur app.mimt.ca |
| SEC-PASSKEYS | Code prêt : WebAuthn (`@simplewebauthn` 13.3.x), connexion sans mot de passe et confirmation; `WEBAUTHN_RP_ID=mimt.ca`, `WEBAUTHN_ORIGINS=https://app.mimt.ca` par défaut | Ajout réel d'une clé d'accès sur app.mimt.ca (iPhone + Chrome) après déploiement |
| SEC-STEPUP | Code prêt : renvoi vers un nouveau numéro externe, suppression du compte, clés d'accès, politique d'entreprise | Port-out et clés partenaires/API : brancher `requireRecentAuth` quand ces routes existeront |
| SEC-BIZ-POLICY | Code prêt : `require_strong_auth` (défaut désactivé) | Test réel avec un compte Affaires |
## Authentification : Google sign-in — 29 octobre 2026, TWILO (branche `twilo/google-signin`)

| ID | État | Prochaine preuve requise |
| --- | --- | --- |
| AUTH-GOOGLE | Code prêt : `POST /v1/auth/google/exchange` (PKCE, ID token Google vérifié via JWKS, nonce + anti-rejeu `jti`), création ou rattachement du compte par courriel vérifié, migration 0025 (`google_sub` unique, `email_verified_at`, index unique partiel sur `lower(email)`), `AuthMethod` += `google`/`email` | CI verte; propriétaire : client OAuth Google Cloud + `https://app.mimt.ca/auth/callback/google` en URI de redirection autorisée, `GOOGLE_OAUTH_*` dans Coolify, migration 0025 appliquée |
| AUTH-EMAIL-SIGNUP | Pas commencé : inscription par courriel + mot de passe (nécessite Resend vérifié pour l'envoi) | Vérification Resend, puis implémentation |
| AUTH-PURCHASE-FLOW | Code prêt : `users.onboarding_stage` (`signed_up` → `phone_verified` → `passkey_enrolled` → `full`), migration 0026; porte d'achat dans `provisionHeldNumber` (reporté à `awaiting_verification` si téléphone non vérifié, hold conservé); `POST /v1/numbers/provision/resume` (428 `phone_verification_required` + jeton de reprise); OTP verify lie le téléphone à l'utilisateur connecté, avance l'étape, signale `passkeyEnrollmentRequired`; inscription passkey avance l'étape; 10 nouveaux tests | CI verte; propriétaire : revue + merge |
## Tableau de bord « expérience » — 30 octobre 2026, TWILO (PR #91 fusionnée, commit `4062f58`)

| ID | État | Prochaine preuve requise |
| --- | --- | --- |
| DASH-API | Fusionné : 6 routes `/v1/admin/*` en lecture seule (overview, users, usage, revenue, fraud, support-queue), garde `CATALOG_ADMIN_USER_IDS`; 11 méthodes d’agrégation au dépôt (mémoire + Postgres), `totalLiability` aux points; tests `adminDashboard.test.ts` + contrats dépôt verts (CI 4/4) | aucun pipeline de données ajouté |
| DASH-APP | Fusionné : échafaudage `apps/dashboard` (Next.js 16, rendu serveur) : Vue d’ensemble, Utilisateurs, Utilisation, Revenus, Santé, Soutien; jeton porteur admin en cookie httpOnly | `MIMT_API_URL` + déploiement (Coolify ou Vercel); durcir l’auth (compte de service) avant exposition |
## MIMT Connect (plateforme partenaire) — 29 octobre 2026, Claude (branche `claude/partners`, PR à ouvrir par le propriétaire)

| ID | État | Prochaine preuve requise |
| --- | --- | --- |
| CONNECT-API | Code prêt derrière `PARTNERS=off` : migration 0023, clés hachées, membres → postes, groupes de chasse → groupes d'appel, crédits (registre en ajout seulement), webhooks signés, section « Partenaire » de l'app Web ([MIMT-CONNECT.md](MIMT-CONNECT.md)) | CI Postgres; après fusion de 0021 (points-clawback) et 0022 (sécurité), déploiement API + webphone, puis `PARTNERS=on` |
| CONNECT-CONSENT | Code prêt (2026-10-31, branche `claude/connect-consent`, non fusionné : gel du serveur) : migration 0029, accès nommés vérifiés sur chaque route et webhook, conditions partenaire + DPA avant toute demande, `/lier` case par case, reçus, retrait par accès, journal d'accès 90 jours ([MIMT-CONNECT.md](MIMT-CONNECT.md) « Consentement ») | Revue du propriétaire; révision par un avocat de `docs/legal/conditions-partenaire-mimt-connect.md`; fusion et déploiement après le gel (0029 avec l'API) |
| CONNECT-BESOINAVOCAT | Pas commencé : entente de traitement (Loi 25) à signer, forfait Affaires Pro, numéro public | Appel réel sur le numéro du groupe « Trouver un avocat », webhooks reçus et vérifiés chez besoinavocat |

## Fiabilité des appels — 29 octobre 2026, Claude (branche `claude/call-reliability`, PR à ouvrir par le propriétaire)

| ID | État | Prochaine preuve requise |
| --- | --- | --- |
| REL-EDGE | Code prêt : edge Twilio `ashburn,umatilla` (Web), `VITE_TWILIO_EDGE`; mobile inchangé (SDK RN sans option edge) | Appel réel depuis app.mimt.ca après déploiement du webphone |
| REL-FALLBACK | Code prêt : `TWILIO_VOICE_FALLBACK_URL` / `TWILIO_SMS_FALLBACK_URL` à l'achat, au transfert et au démarrage (jamais avant le 2026-10-23) | Propriétaire : TwiML Bin + variable Coolify ([MIMT-CALL-RELIABILITY.md](MIMT-CALL-RELIABILITY.md)), puis journal `number fallback backfill done` |
| REL-PREFLIGHT | Code prêt : « Tester ma connexion » (onglet Audio), jambe de test sans `To` dans l'API | Test réel dans un navigateur après déploiement API + webphone |

## Annuel 12 pour 11 + Missions MIMT — 27 octobre 2026, Claude (branche `claude/missions`, PR à ouvrir par le propriétaire)

| ID | État | Prochaine preuve requise |
| --- | --- | --- |
| GROW-YEARLY | Code prêt : prix annuels 11 ×, bascule Mensuel / Annuel (app), plafond annuel distinct 80 % | Paiement Stripe annuel réel en mode test; produits annuels App Store / Play à 11 × (propriétaire) |
| GROW-MISSIONS | Code prêt : migration 0017, `GET /v1/missions`, récompenses dans les routes et webhooks, page `/missions` | CI Postgres (contrats `missions.repo.contract`), puis déploiement API (migration au démarrage) et webphone |

## Reprise vérifiée — 26 octobre 2026, Codex

PR #63–#68 fusionnées, main vérifié c308dd8; CI 40420964736 réussie. Publication 40421110321 échouée : manifeste 8d38458 pendant 60 essais. Surveillance 40438511037 : trois services UP, sans comparaison de SHA. Les crédits ont bloqué la revue automatique Claude, pas la sauvegarde des modifications.
**État : vérification documentaire terminée; finalisation production bloquée par accès Coolify/réseau et tests réels.**
La démo IA a une preuve d'activation le 25 octobre; sa disponibilité actuelle contredit le journal du 26 et reste à contrôler avant de demander une clé.
Voir [la vérification finale](FINAL_AUDIT_2026-10-26.md) et [l'action #69](https://github.com/takatakca/mimtcaapp/issues/69) : preuves, limites et prochaines étapes exactes. Les sections datées plus anciennes ci-dessous sont historiques.


## Activation IA vérifiée — 25 octobre 2026

| ID | État actuel | Prochaine preuve requise |
| --- | --- | --- |
| ACT-AI-PUBLIC | **Terminé** : clé sauvegardée par le propriétaire, redéploiement c27010b réussi; HTTP 200; trois scénarios en français et commande fictive sur le site | Surveiller les erreurs et l'usage dans les comptes existants; aucune nouvelle clé requise |
| ACT-AI-PRIVATE | **À vérifier avec compte de test autorisé** | Résumé vocal/appel, assistant, budgets/consentement, réceptionniste avec appel et WebSocket; la démo publique ne les certifie pas |

Déploiement Coolify `linln0s30zq4vib8j514clio`, terminé 14:05:15 UTC. Les tickets de démonstration sont simulés, aucun SMS d'entreprise livré par ces essais. Les autres accès bloquants de la liste précédente restent nécessaires.

## Avancement opérationnel — 25 octobre 2026

| ID | État actuel | Prochaine preuve requise |
| --- | --- | --- |
| ACT-BACKUP / DB-01 | **Local quotidien + vraie restauration locale vérifiés**; hors hôte bloqué | R2 privé, stockage S3 validé, conservation distante 14, restauration depuis R2; détails dans MIMT-BACKUPS.md |
| ACT-ALERT | Seuil absence de backup = 2 jours; **aucun canal** | Canal approuvé, notification de test reçue |
| ACT-AI | Coolify connecté; **clé Anthropic absente** | Entrée privée de la clé, redéploiement API, réponse IA réelle |
| ACT-DEPLOY | Site 9605bee publié; app encore 612284e | Accès GitHub pour Deploy scope webphone et concordance du manifeste |

Les blocages magasins/mesure/juriste/téléphone de la liste précédente restent ouverts. Ne pas refaire les sauvegardes locales simplement parce que R2 n'est pas encore accessible.


## Activation propriétaire — 24 octobre 2026

| ID | État constaté | Prochaine action / preuve |
| --- | --- | --- |
| ACT-AI | blocked: accès Coolify/Anthropic; démo indisponible | Clé serveur, redéploiement, vraie réponse IA en français; consentements/forfaits pour fonctions privées |
| ACT-PHONE | blocked: code refusé | Reprendre connexion sécurisée; achat au prix accepté; appel et texto reçus dans les deux sens |
| ACT-STORE | blocked: comptes/secrets; Android run 40080169700 | Quatre secrets de signature + comptes Apple/Expo/Play, produits et tests réels; inventaire dans MIMT-ACTIVATION.md. État des magasins (8 déc.) et listes propriétaire/Claude : `docs/store/ETAT-MAGASINS-2026-12-08.md` (branche `claude/mobile-stores-20261208`, non fusionnée : `STORE_TARGET` Amazon/Huawei, script de clé Android, fiches) |
| ACT-CRTC | prepared; blocked: faits privés/juriste | Compléter MIMT-CRTC-DRAFT.md, avis approuvés et pièces fournisseur, dépôt puis reçu privé |
| ACT-ADS | blocked: identifiants des comptes | GA4/Ads absents du HTML servi; renseigner les IDs, publier et valider avec consentement |
| ACT-BACKUP | tests hermétiques pass; blocked: R2/Coolify | Sauvegarde planifiée + premier objet + restauration isolée réelle |

Ne pas réinterpréter ces blocages d'accès comme des erreurs de code. Préserver les travaux parallèles et consigner les preuves réelles.


Date de tri : 2026-10-14. Trier par dépendances; statut `done`, `next`, `blocked` ou `pending`. Ne pas assimiler présence de code et disponibilité du service.

| ID | Priorité | Statut | Tâche et critère d'acceptation |
| --- | --- | --- | --- |
| WEB-02 | P1 | merged 804956d; site après CI de main | Accueil mimt.ca (fr+en) : sans numéro, textos gratuits avec @nom et appels entre applications limités à `PLANS.free.caps.onNetMinutes` (120). Ne pas écrire que ces appels sont illimités. Critère : `apps/web/lib/hero.ts` branché dans le héros, test `site.test.ts`. |
| PUSH-02 | P1 | merged 804956d; Deploy portée all | Web Push quand l'app sonne vraiment (par @nom, vers un numéro MIMT, ou depuis le réseau). Titre « Appel entrant » / « Incoming call », écran verrouillé = @nom ou E.164 seulement, ouvre `/appels`, expire en 60 s. Pas de notification sur refus, blocage, renvoi ou messagerie. Critère : `apps/api/test/incomingCallPush.test.ts`. |
| DEP-01 | P0 | done (code) | Ignorer l'ancien commit lors d'une publication auto; comparer SHA CI à `main` avant FTP. Voir `.github/workflows/auto-deploy-website.yml`. |
| DEP-02 | P0 | done (code) | Ajouter `mimt-release.json` et exiger que le SHA téléchargé soit égal au commit publié, en auto et manuel. Constater ensuite CI et déploiement réels. |
| DEP-03 | P0 | done (code) | Isoler les prérequis de secrets des portées `website` / `webphone` / `api` dans `deploy.yml`. Depuis le 28 oct. 2026, seule la portée `api` reste (les portées FTP sont retirées). |
| DEP-04 | P0 | obsolète (28 oct. 2026) | `app.mimt.ca` est servi par Coolify depuis le 26 oct.; la portée FTP `webphone` est retirée de `deploy.yml`. Historique : corriger `MOCHAHOST_APP_FTP_SERVER` (DNS `ENOTFOUND`), vérifier le document root du compte FTPS dédié, relancer le déploiement `webphone`, puis vérifier accueil, JS/CSS, `/connexion`, `/messages` et HTTPS. |
| DB-01 | P0 | code prêt; blocked: infrastructure/validation | `scripts/db/backup-mimt.sh` chiffre le dump age en flux et le copie hors hôte S3 avec validation de taille; `scripts/db/test-backup-mimt.sh` teste les gardes sans données. **Reste** : CI du commit, destination S3 approuvée, outil pg_dump/age/AWS sur réseau privé, cadence et alertes, rétention puis **restauration isolée réellement testée**. Ne pas toucher TAKATAK. |
| API-01 | P0 | pending | Revalider `/healthz` et `/readyz`, journaux Coolify, versions des migrations et connectivité. Une réponse `db:up` seule ne confirme pas Twilio. |
| PRIV-01 | P1 | code terminé; API non publiée | Lire les consentements existants après reconnexion via `GET /v1/consents` côté API/mobile/webphone; test d'isolation utilisateurs, retrait et absence d'IP vérifié dans CI 38949670716. Vérifier la publication API contrôlée et les applications sur appareils réels avant de déclarer l'expérience de bout en bout lancée. |
| PRIV-02 | P1 | code + CI terminés; déploiement mobile requis | Désactiver immédiatement les publicités personnalisées à la déconnexion mobile, même quand SecureStore échoue. Test `apps/mobile/src/services/ads.test.ts` et CI [38950202953](https://github.com/takatakca/mimtcaapp/actions/runs/38950202953) réussis. Tester sur appareils réels lors de la publication mobile. |
| AUTH-01 | P0 | code/tests partiellement renforcés sur PR #151; CI pending; live IdP validation blocked | PKCE/JWKS/nonce/replay/redirect allowlist + workspace binding tests; pending-deletion session issue fixed for TAKATAK/Google. Still verify real TAKATAK provider, consent + entitlements contract, cross-tenant API isolation and revocation end-to-end. |

| AUTH-02 | P0 | code fix + tests on draft PR #151; exact-head CI pending | Reject new TAKATAK/Google sessions for pending_deletion users; test nonce mismatch, one-time jti replay, redirect allowlist, tenant binding immutability and one-time short-lived handoff tokens. No merge until exact SHA CI is green. |
| TEL-01 | P0 | blocked: fournisseur/réglementaire | Vérifier sous-compte Twilio, numéros canadiens, routage appels/SMS, géopermissions, antiraude, partenaire 9-1-1, adresses et avis; tests d'urgence selon protocole approuvé. |
| BILL-01 | P0 | blocked: comptes et validation | Stripe webhook signé `invoice.paid`, taxes, références de produits, vérification des reçus App Store/Play, remboursement et limites. |
| LEG-01 | P0 | blocked: propriétaire/juriste | Raison sociale, responsable de la confidentialité, rétention, centre 9-1-1, pages contractuelles et conformité CRTC/Loi 25. Remplacer les marqueurs `[À confirmer par MIMT]` après validation. |
| MOB-01 | P1 | blocked: équipements et comptes | Dev builds Expo iOS/Android sur appareils réels, notifications VoIP, premier appel contrôlé et publication officielle après TEL-01. |
| MED-01 | P1 | pending | Intégration réelle fichiers MMS/accueil téléphonique (stockage privé), accès, expirations, scans, email voix; aucune démo comme preuve de production. |
| PBX-01 | P1 | en cours : code sièges ↔ Stripe terminé (2026-10-16), vérification Stripe réelle côté propriétaire | Vérifier sièges PBX vs quantités Stripe, rôles par entreprise, redirections, IVR et WebSocket en conditions réelles. **Fait (code + tests `business.seats.test.ts`)** : lignes → quantité Stripe au prorata avec clé d'idempotence, Checkout si aucun abonnement, minimum = postes en usage (409), webhook `customer.subscription.updated/deleted` = source de vérité (sièges, `past_due` = paiement à régulariser, `canceled` = appels sortants d'entreprise bloqués, entrants et 9-1-1 maintenus). **Reste (propriétaire)** : essai en mode test Stripe (ajout/retrait de lignes, factures au prorata, lignes TPS/TVQ/9-1-1), événements `customer.subscription.*` activés sur le webhook, puis redirections, IVR et WebSocket en conditions réelles. |
| RES-01 | P2 | blocked: accord revendeur | Vidéotron/équivalent : contrat, documentation API et environnement sandbox; ne pas activer l'adaptateur fictif. |
| QA-02 | P1 | code terminé, CI à confirmer | Les adaptateurs de notification sans fournisseur ne doivent plus écrire transcriptions, destinataires ou numéros d'appelants en logs. Vérifier `apps/api/test/notification-privacy.test.ts`, puis l'activation d'un vrai fournisseur push/email avant de présenter la notification comme livrée. |
| VID-01 | P1 | code prêt; blocked: infrastructure | Réunions MIMT (LiveKit) : API `/v1/meetings` + `/webhooks/livekit`, migration `0010_meetings.sql`, pages `app.mimt.ca/reunions` et `/reunion/<jeton>`, liste mobile. **Reste** (propriétaire) : migration 0010, serveur LiveKit `rtc.mimt.ca` sur Coolify (ou LiveKit Cloud + EFVP), variables `LIVEKIT_*`, webhook, tests réels multi-appareils, politique de confidentialité. Guide : `docs/MIMT-VIDEO.md`. |
| ADS-01 | P0 | code prêt (branche `claude/cost-guard-ads`); blocked: comptes AdSense/AdMob | Garde-fou de coûts du forfait gratuit (API : `FREE_NEW_NUMBERS_PER_DAY`, `FREE_ACTIVE_NUMBERS_MAX`, `FREE_TIER_MONTHLY_BUDGET_CAD`, `FREE_OUTBOUND_PSTN_ENABLED`, `FREE_SIGNUPS_ENABLED`, `GET /v1/admin/costs`; 9-1-1 et appels entre apps jamais bloqués; tests `freeTier.test.ts` + contrat Postgres) et publicités AdSense du forfait gratuit dans app.mimt.ca (`apps/webphone/src/ads/`, CSP, consentement « Publicités personnalisées », ads.txt sur mimt.ca). **Reste (propriétaire)** : `docs/MIMT-LAUNCH.md` « Publicités et coûts » — compte et approbation AdSense, variables GitHub `ADSENSE_CLIENT`/`ADSENSE_SLOT_BANNER`/`ADSENSE_SLOT_SIDEBAR`, `TWILIO_VERIFY_SERVICE_SID` dans Coolify, valeurs du garde-fou; AdMob mobile : vrais identifiants de blocs encore à brancher. |
| QA-01 | P1 | pending | Élargir les e2e aux risques réels (auth déconnectée, erreur réseau, changement de locataire, gestion SMS, secours 9-1-1). |

## Règle d'exécution

Prendre la première tâche `next` ou `pending` réalisable sans secret supplémentaire. Pour une tâche `blocked`, préserver les preuves et poursuivre la suivante. Commiter les progrès, mettre à jour `WORKLOG.md` et `AGENT_HANDOFF.md`, et suivre le run CI jusqu'à résultat avant d'annoncer le succès.


## 2026-12-08 01:22 EST — reprise ChatGPT Instant, état CI corrigé

- Reprise depuis les notes GitHub + Drive et historique MIMT. Dépôt canonique confirmé : `takatakca/mimtcaapp`; main exact `f906bc8022c4724d6b4792578f11a6c675c7f3c6`.
- PR #147 reste OPEN + DRAFT, branche `feat/audio-library-main-20261208`, tête exacte `865133b97cfa17f70eab0473ae8db602f0d2762d`, base main f906bc80. Aucun merge, aucun déploiement.
- CI run 48001200577 (run #501) sur la tête exacte 865133b : PENDING au contrôle 01:22 EST; conclusion absente. Ne pas reprendre les anciens statuts CI PASS de 323d030b/8188e350 comme preuve pour cette tête.
- PostgreSQL run 48001200573 (run #242) sur 865133b : SUCCESS; jobs postgres-schema et repo-contract-tests terminés avec succès, migration runner appliqué puis rejoué, tests API via TEST_DATABASE_URL sans skips (succès du job).
- Backup restore drill run 48001200553 (#84) : SUCCESS du job drill, mais cela certifie le scénario synthétique seulement; une restauration d'une sauvegarde réelle n'est pas prouvée.
- Mobile test builds run 48001200549 (#92) : IN_PROGRESS au contrôle; ne pas certifier iOS/Android.
- Statut GitHub combined statuses : aucun status externe publié (statuses=[]); les conclusions ci-dessus viennent des workflow runs Actions.
- Écart de documentation repéré : WORKLOG contient une ligne plus ancienne affirmant « CI code+E2E+Postgres PASS » sur head 323d030b; cette affirmation ne vaut pas pour 865133b. La ligne de ce rapport corrige la portée et la tête exactes.
- Travail PR #147 déjà présent : migration 0035 audio library + 0036 FK composite business/asset, repos Memory/Postgres, routes tenant-scoped, validation MP3/WAV et limite 10 MiB, capability URL signée, sélection d'accueil IVR et TwiML Play. Les primitives queue Enqueue/Dequeue/Leave/queueWait existent, mais pas le flux complet : configuration persistante, admission agent autorisée, callbacks wait/action signés, renouvellement continu audio, overflow/abandon et tests d'intégration Twilio restent ouverts.
- Reste également : Branded Calling/Trust Hub (profil et autorisation propriétaire + validation opérateur), configuration Twilio réelle, revue juridique FR/EN/ES, vérification LIVE exacte des 3 domaines, restauration réelle. Aucun appel réel, transfert de numéro, test 9-1-1, merge ou déploiement effectué.
- Prochaine action : surveiller/inspecter CI 48001200577 sur le SHA exact; si échec, lire les logs du job et corriger sur cette branche; ensuite terminer le flux queue et tests, puis revalider les migrations et contrats PostgreSQL. Maintenir PR #147 en brouillon; aucune fusion sans Matt.
- Courriel « TERMINÉ — MIMT » non envoyé : projet non terminé.


## 2026-12-08 02:28 EST — queue feature and new owner gate

| ID | Priority | Status | Scope / proof |
| --- | --- | --- | --- |
| PBX-02 | P1 | code implemented on draft PR #147; exact-head CI pending | Opt-in FIFO ring-group queue, business-private hold music, agent dequeue by active MIMT extension, signed wait/input/connecting/action callbacks, DTMF 0 exit to overflow, bilingual connecting prompt. Migration 0037. Tests in pbx.router.test.ts, pbx.queue.test.ts, business.routes.test.ts, audio.repo.contract.test.ts. Next: certify exact SHA workflows; real call test requires owner/Twilio access. Wait threshold is checked on callbacks; current audio track may finish first. |
| BRAND-01 | P1 | blocked: Twilio ISV private-beta access + owner/customer authorization | Canada Basic Branded Calling is public beta, but Trust Hub Compliance API for ISV customer onboarding is private beta. Owner must request API access via account manager; approved primary Business Profile, approved Voice Integrity, Address SID, signed customer LOA and legal authority for each display name required. No submission until explicit customer consent. See docs/MIMT-BRANDED-CALLING.md. |


## 2026-12-08 02:54 EST — reprise, corrections CI et état de lancement

- Relecture GitHub + Drive effectuée. Main réel via refs/heads/main : 5e22be45474601a549515d5aee5576343612747e (merge PR #148). L'ancien f906bc80 est désormais l'ancêtre immédiat avant #148. L'API PR #147 retourne encore base.sha f906bc80, alors que refs/heads/main pointe 5e22be45; conserver cette divergence de métadonnées et ne pas fusionner tant qu'elle n'est pas réconciliée. PR #147 OPEN/DRAFT, branche feat/audio-library-main-20261208, code head au contrôle 4bad423e6cbbbfbe5717193f7fdd11810d0c1d0e; compare main...branch : ahead 126, behind 2.
- CI sur SHA exact 4bad423e : CI run 48014892065 PASS (check + E2E); PostgreSQL run 48014892109 PASS (repo-contract-tests + postgres-schema, migration runner idempotent, tests via TEST_DATABASE_URL); backup drill 48014892120 PASS pour dump synthétique seulement, restauration du dernier backup réel explicitement SKIPPED. Mobile builds run 48014892224 encore IN_PROGRESS à la dernière lecture (iOS + Android). Aucun build mobile n'est certifié tant que ces deux jobs ne terminent pas.
- Échecs de la tête précédente 5f89e324 diagnostiqués et corrigés : MIGRATION_ORDER omettait 0037; le test legacy PUT réutilisait le numéro 200 déjà affecté; l'assertion XML cherchait <Queue> sans attribut alors que Twilio rend <Queue url=...>. Corrections commits d60f8ce9, 8b2c9d01, 4bad423e. La migration 0037 est maintenant incluse au migrateur autonome et la CI PostgreSQL exacte est verte.
- Conflit inter-PR à résoudre avant intégration : PR #147 crée supabase/migrations/0037_ring_group_queue.sql; PR #150 crée également migration 0037_member_caller_identities.sql. Les deux ne peuvent pas conserver 0037. PR #150 CI verte (run 48002130122 CI, 48002130177 PostgreSQL, 48002130122? vérifier workflow id, 48002130332 mobile, 48002130112 backup); aucun merge demandé/autorisé. Si #150 est fusionnée avant #147, renommer la migration queue en 0038 et réconcilier MIGRATION_ORDER après intégration de #150; sinon renuméroter #150. Ne pas résoudre par un placeholder.
- PR #148 déjà fusionnée (main commit 5e22be45), PR #149 et #150 restent ouvertes; leurs CI sont vertes selon les runs 48000734192/34218 (#148), 48000738811/38847 (#149), 48002130122/30177/30332 (#150). Aucun merge de #149 ou #150 effectué.
- Voix OTP : PR #145 et #146 sont déjà intégrées dans main. L'API accepte channel=sms|call sur /v1/auth/otp/start, TwilioRestGateway envoie Verify verifications.create({channel:"call"}), le client mobile offre « Recevoir le code par appel vocal » et renvoie le même canal; budget OTP partagé + limite appels 2/10 min, tests mockés API/mobile. TWILIO_VERIFY_SERVICE_SID a un défaut MIMT VAc17f03b98d76d6f0183445ab09458afc, mais les secrets/API credentials, l'état réel du service Verify, les canaux activés, les permissions Geo et la délivrabilité de l'appel n'ont pas été lus dans la console Twilio. Aucun appel réel effectué. Prochain geste propriétaire : confirmer service MIMT et pays Canada/voix activés, credentials/Verify SID dans Coolify, puis autoriser un appel de test non urgent depuis +18198033772; ne jamais utiliser 9-1-1.
- Magasins : PR #149 (claude/mobile-stores-20261208) CI mobile 48000738847 PASS, Android test APK artefact 16141512997 (62,512,100 octets) et iOS simulateur artefact 16142539091 (39,224,570 octets). Ces artefacts sont des builds de test, PAS un AAB signé Google Play ni des builds store Amazon/Huawei. EAS profils Amazon/Huawei APK + STORE_TARGET et scripts/keystore préparés, mais aucune clé upload, compte développeur, fiche console, compte Expo/EAS, test sur appareil réel ou soumission magasin. Google Play public 404 seulement; console privée non vérifiée. Amazon/Huawei non publiés/non vérifiés. Les magasins restent bloqués par les comptes/identité/keys/visuels et essais du propriétaire.
- Concurrent direct : rapport docs/MIMT-COMPETITOR-RINGCENTRAL.md mis à jour dans ce commit : MIMT possède maintenant le flux queue FIFO opt-in avec musique privée signée, DTMF 0, agent dequeue, overflow et connecting prompt FR/EN; écart restant vs RingCentral : règles de file/horaires distinctes, configuration avancée de capacité/agents, intégration opérateur et qualité d'exploitation/analytics; aucune comparaison de prix sans offres équivalentes vérifiées.
- Toujours bloqué/non certifié : test réel d'appel entrant sur 819 et réception du code vocal, Twilio Verify live, Branded Calling (ISV private beta, Business Profile + Voice Integrity + Address SID + LOA), restauration d'une vraie sauvegarde, vérification des SHA LIVE mimt.ca/app.mimt.ca/api.mimt.ca, déploiement API O-14 + Resend EMAIL_API_KEY, tests appareils physiques et publication magasins, revue juridique FR/EN/ES. Aucun merge sans Matt, aucun changement Twilio, aucun appel réel, aucun déploiement de production.
- Courriel « TERMINÉ — MIMT » non envoyé : MIMT n'est pas finalisé à 100 %.

## 2026-12-08 02:54 EST — certification complémentaire et gates réels

- PR #147 head précédent 14cf72de5af9dff21022b77ce759252bc4047dcd : CI 48015907790 check + E2E SUCCESS; PostgreSQL 48015907806 schema + repo-contract-tests SUCCESS; backup drill 48015907774 SUCCESS (synthetic dump only; real latest backup restore SKIPPED). Mobile builds 48015907904 Android/iOS encore IN_PROGRESS au dernier contrôle; typecheck et tests mobiles déjà PASS, étapes de build APK et iOS Simulator encore en cours. La prochaine tête sera un commit de documentation/runbook; revalider CI sur son SHA exact.
- PR #150 workflows IDs corrigés : CI 48002130122 SUCCESS; PostgreSQL 48002130177 SUCCESS; backup restore drill 48002130112 SUCCESS; mobile 48002130332 SUCCESS. PR #149 CI 48000738811 SUCCESS; mobile 48000738847 SUCCESS, artefacts test Android 16141512997 et iOS simulator 16142539091. PR #148 fusionnée dans main 5e22be45; aucun merge #149/#150.
- PR #151 (AUTH-01) n'est PAS certifiée : head 8617b20ac416f926803ff8f4045a0419a6bc4974; CI 48011460474 FAILURE (typecheck test/auth.test.ts TS2554 deux appels avec argument alors que helper attend 0) + PostgreSQL 48011460478 repo-contract-tests FAILURE (3 auth tests : nonce mismatch attendu 401 reçu 200; redirect allowlist attendu 400 reçu 200; Google pending-deletion attendu 401 reçu 200). Postgres schema PASS et E2E PASS. PR #151 reste OPEN/DRAFT; à corriger sur sa branche avant fusion.
- Twilio Verify docs vérifiées : channel="call" est bien la valeur API pour Voice (pas "voice"). Twilio Verify Voice joue un challenge keypad avant le code; Canada Voice doit être autorisé dans Verify > Settings > Geo permissions. Ces permissions Verify sont distinctes de Programmable Voice Geo Permissions. Le propriétaire doit confirmer Canada/Voice en lecture seule, puis autoriser un seul appel non urgent vers le numéro de test; aucun appel réel fait. Sources : https://www.twilio.com/docs/verify/authentication-channels ; https://www.twilio.com/docs/verify/preventing-toll-fraud/verify-geo-permissions .
- Plan de test propriétaire : ouvrir Twilio Console > Verify > Settings > Geo permissions, vérifier que Canada / Voice est sur Allow; vérifier le service SID MIMT et API credentials dans Coolify sans les partager; puis autoriser explicitement un seul appel de test non urgent vers +18198033772, répondre au challenge clavier, récupérer le code, le saisir dans MIMT et vérifier session/anti-abus. Pas de test 9-1-1. Le service SID par défaut dans code est VAc17f03b98d76d6f0183445ab09458afc; sa présence dans le code ne prouve pas que le service/credentials sont actifs.
- Magasins : les builds #149 sont des artefacts test seulement; profils EAS Amazon/Huawei et scripts préparés, mais aucun build store signé (Google AAB/Amazon APK/Huawei APK), aucun compte magasin confirmé, aucun test appareil physique, aucune soumission. Comptes, identité, clés, captures et validations restent à l'owner.
- Conflit de migrations #147/#150 toujours ouvert : #147 0037_ring_group_queue.sql et #150 0037_member_caller_identities.sql. Décision d'ordre/renumérotation nécessaire; ne pas fusionner sans Matt. Main refs/heads/main 5e22be45474601a549515d5aee5576343612747e; PR #147 base snapshot f906bc80 incohérent/stale, compare main...branch 126 ahead / 2 behind.
- Projet NOT FINISHED. Aucun appel réel, aucune écriture Twilio, aucun déploiement, aucun merge. Email TERMINÉ — MIMT non envoyé.

## 2026-12-08 02:54 EST — dernier état de certification (correction)

- PR #147 branche feat/audio-library-main-20261208, tête précédente f3ef5586c34f2bcc227710141c71c552e04db41e : CI 48016773960 PASS (check + E2E); PostgreSQL 48016774206 PASS (repo-contract-tests + schema); backup 48016774069 PASS (dump synthétique; restauration réelle SKIPPED). Builds Android/iOS 48016774041 encore IN_PROGRESS au dernier contrôle. Les tests mobile et prebuild sont PASS; compilation APK / iOS Simulator en cours. Nouvelle mise à jour documentaire à certifier sur son nouveau SHA.
- PR #149 branche claude/mobile-stores-20261208 : ajout d'une matrice CI pour compiler deux APK debug de fumée sans services Google (Amazon + Huawei), avec vérification manifeste. Premier run 48017531995 échoue aux tests car STORE_TARGET hérité du job matrix polluait le test de défaut; correction beforeEach sur le test d'isolation, nouvelle tête b64e7df4594df3ed87b78afb23607667b24d9201. Run 48017763441 : Android/iOS + Amazon/Huawei smoke builds encore IN_PROGRESS; les deux cibles ont passé install, shared build, typecheck, tests, Expo prebuild et sont dans Gradle assembleDebug. Ces APK debug ne sont pas des packages publiables.
- PR #151 AUTH-01 corrigée sur tête 79b2e29585c04d1b7e9a8528e5ad96b0d5177aa8 : correction du helper de test TAKATAK pour transmettre nonce/redirectUri et rejet de pending_deletion dans Google exchange. Runs 48017300459 (CI check+E2E) PASS et 48017300571 (repo-contract-tests+schema) PASS. PR #151 reste draft, aucun merge.
- PR #149 et #150 sont encore divergentes par rapport au main actuel 5e22be45474601a549515d5aee5576343612747e : #149 ahead 2 / behind 2; #150 ahead 1 / behind 2. PR #147 ahead 126 / behind 2. La base SHA affichée par les PR #147/#149/#150 reste f906bc80 malgré refs/heads/main 5e22be45. Ne pas fusionner; les branches doivent être synchronisées avant toute fusion autorisée.
- Conflit exact de migration : PR #147 supabase/migrations/0037_ring_group_queue.sql; PR #150 supabase/migrations/0037_member_caller_identity.sql. Si #150 est fusionnée avant #147, queue devient 0038 et MIGRATION_ORDER doit être réconcilié après rebase. Si #147 avant #150, renuméroter #150. Attendre décision Matt.
- Twilio Verify : channel="call" correct; Verify Geo Permissions Canada/Voice à Allow dans Verify > Settings > Geo permissions, distinct de Voice Geo Permissions. Code/tests sont prêts, service/credentials live non vérifiés, aucun appel effectué. Runbook dans docs/MIMT-TWILIO-ADMIN.md.
- Restent owner-gated : un appel de test OTP non urgent vers +18198033772 (après vérification Verify Geo Permissions), comptes/identité/keys/captures et tests appareils physiques des magasins, LOA/Trust Hub Branded Calling, vraie restauration, live SHA 3 domaines, O-14 API deploy/Resend, validation juridique FR/EN/ES. Aucun merge, appel réel, changement Twilio, déploiement. Email TERMINÉ — MIMT non envoyé.


## 2026-12-08 03:32 EST — reprise de certification

- Relecture GitHub + Google Drive effectuée. main = 5e22be45474601a549515d5aee5576343612747e. PR #147 head 5b0a392591383eb451b74d52d448f3618ea2e78c (draft); #149 b64e7df4594df3ed87b78afb23607667b24d9201; #150 5054b5f483fb7b5f5aabc53caa3bab8c55cdce92; #151 79b2e29585c04d1b7e9a8528e5ad96b0d5177aa8 (draft).
- PR #147 exact head 5b0a3925: CI 48018504862 PASS (check + E2E); PostgreSQL 48018504774 PASS (repo-contract-tests + postgres-schema); backup drill 48018504806 PASS (synthetic only). Mobile 48018504771: Android + iOS still building at last read. Earlier head f3ef5586 mobile was canceled by superseding workflow; no signed release build. Keep #147 draft.
- PR #149 exact head b64e7df4: CI base 48000738811 PASS; mobile 48017763441: Android PASS, Amazon debug smoke PASS, Huawei debug smoke PASS, iOS Simulator still building at last read. Artifacts: Amazon debug APK 16148792658 (94,768,453 bytes, sha256 b142a9d6d361b7c32168a07ec4e3f4022fd15906afe6f881c1c9711e14945829); Huawei debug APK 16148837236 (94,768,489 bytes, sha256 3c83de8bd38f91b4f9d88d70f9d85ff17fdb6c5aabccc68032d4ed97fc01ba8c); Android test APK 16148263716 (62,511,852 bytes, sha256 10fd825a5d1c26f2d3f8e1efdeb111e63eb2e1be8df13e29d67efab072a6ece7). These are debug/test artifacts, not signed store releases; no accounts/devices/submissions verified.
- PR #150 exact head 5054b5f4: CI 48002130122 PASS; PostgreSQL 48002130177 PASS; backup drill 48002130112 PASS (synthetic); mobile 48002130332 PASS. Migration filename 0037_member_caller_identity.sql conflicts with #147 0037_ring_group_queue.sql. Do not merge/renumber without an approved order; current compare against main: #150 ahead 1 / behind 2, diverged.
- PR #151 exact head 79b2e295: CI 48017300459 PASS; PostgreSQL 48017300571 PASS; draft; not merged.
- Current compare main→branches: #147 diverged 132 ahead / 2 behind; #149 diverged 4 ahead / 2 behind; #150 diverged 1 ahead / 2 behind. PR metadata base for #147/#149/#150 remains f906bc80 despite main refs/heads/main 5e22be45. Before merge, sync/rebase and resolve migration collision; no merge without Matt.
- RingCentral analysis corrected in this branch: stale initial section claiming queue missing is superseded. PR #147 has Twilio Enqueue/Dequeue, wait callback with fresh signed media URL, DTMF 0 exit, overflow and connecting prompt FR/EN; queue max wait 30–1800s. Remaining gaps: queue capacity/full policy, per-hours/holiday queue rules, live queue analytics/SLA dashboard, audio recording/normalization, load and operator tests. RingCentral official docs: call queue custom Business/After Hours/custom rules, audio/hold/interrupt, and Business Analytics API add-on. Competitor report is updated in commit 256c1c9ce3da52936b8986333526160c2a8589ca.
- Still owner-gated: O-14 API publish + valid Resend EMAIL_API_KEY; O-16 Trust Hub/Branded Calling private beta, Business Profile/Voice Integrity/Address SID/LOA; Verify Canada/Voice Allow and one authorized non-urgent call; real backup restore; actual release SHA for mimt.ca/app.mimt.ca/api.mimt.ca; legal and CRTC/9-1-1 review; Play/Amazon/Huawei developer accounts, signed artifacts, device tests, submissions. No call, Twilio setting change, deployment, or merge performed.
- Email « TERMINÉ — MIMT » not sent: project is not 100% LIVE.

## 2026-12-08 03:32 EST — dernière vérification des workflows

- Tête PR #147 actuelle avant cette note : 6d2ab6455d4410cadfb8ac724b6a36fe70692f84. CI exacte run 48021127277 vient de terminer PASS : check + E2E. Le check confirme typecheck, suite de tests, builds web et webphone, gates API/release SHA/backup avec HTTP fakes, et contrat de handoff/deploy safety. PostgreSQL exact code head 5b0a3925 : run 48018504774 PASS (repo-contract-tests + postgres-schema); aucun code applicatif modifié depuis ce code head, uniquement documentation. Backup run 48021103277 PASS, test synthétique uniquement. Mobile run 48021126981 Android/iOS toujours IN_PROGRESS au dernier contrôle (typecheck/tests/prebuild déjà PASS; compilation APK et simulateur en cours).
- PR #149 code head b64e7df4594df3ed87b78afb23607667b24d9201 : mobile run 48017763441 désormais complet PASS sur Android, iOS Simulator, Amazon debug smoke et Huawei debug smoke. Artefacts de test documentés dans docs/store/ETAT-MAGASINS-2026-12-08.md sur tête doc b1dfbce4117483b219d3eba4bd11d3e9cf7e7085. Aucun store signing, comptes, appareil réel ou soumission.
- Le rapport concurrentiel RingCentral dans cette branche a été corrigé dans commit 256c1c9ce3da52936b8986333526160c2a8589ca : ancienne assertion « queue non implémentée » remplacée par l'état réel PR147; sources officielles récentes et écarts queue capacity, horaires/holiday, analytics/SLA, recording, load/operator test.
- Le test de disponibilité LIVE a été tenté en GET read-only sur mimt.ca/mimt-release.json, app.mimt.ca/mimt-release.json, api.mimt.ca/readyz et api.mimt.ca/health/ready; le navigateur disponible ne peut pas récupérer ces URL. Statut de disponibilité et release SHA LIVE donc NON CERTIFIÉS dans cette session, sans conclure que les sites sont en panne.
- Aucun merge, appel réel, changement Twilio ni déploiement. PR147 draft. Migration collision #147/#150 sur numéro 0037 et branches diverged de main à résoudre après décision de Matt. O-14 API publish + EMAIL_API_KEY, O-16 Trust Hub/LOA, Verify Canada/Voice et test OTP, vraie restauration, stores, devices et validation juridique restent owner-gated. Email TERMINÉ — MIMT non envoyé.

## 2026-12-08 04:17 EST — reprise / certification mobile terminée

- Relecture des notes GitHub (WORKLOG, PROJECT_STATUS, AGENT_HANDOFF, OWNER_ACTIONS, TASK_QUEUE) et Google Drive effectuée avant reprise.
- PR #147 tête code 007e6f0a7b2c9b3dca1df5dd0b1fd1534fd1fa4c certifiée : CI 48021675249 check + E2E PASS; PostgreSQL 48021675237 schema + repo-contract-tests PASS; backup drill 48021675278 PASS (synthétique); mobile 48021675163 Android + iOS Simulator PASS.
- Artefacts PR147 : Android 16151660779, SHA256 17c9e08a1e48419316236e0621dcdb3576270f38df762450bab8200920521c17 (62,511,346 bytes); iOS simulator 16152175850, SHA256 79baa57530074cbda7a32282a53f8afaa3b356ad5f6138fc5bc9300240fcee50 (39,224,621 bytes). Ce sont des builds de test/simulateur, pas des releases signées pour stores.
- PR #147 retargetée de base f906bc80 vers main 5e22be45474601a549515d5aee5576343612747e. GitHub rapporte mergeable=true; PR conservée draft. Le SHA head 007e6f0a n'a pas changé; aucun merge sans accord explicite de Matt.
- PR #150 retargetée vers main 5e22be45. Migration en conflit renommée 0038_member_caller_identity.sql sur commit 6aeaa9d684f5d51da3e20ca35c02d41f2f73c5f8, après 0037_ring_group_queue de #147. #150 compare main : 3 ahead / 2 behind, mergeable=false; à resynchroniser et recertifier après #147. CI précédente 48002130122, PG 48002130177, backup synthétique 48002130112, mobile 48002130332 PASS sur ancien SHA 5054b5f4; le renommage nécessite une nouvelle CI.
- PR147 docs/MIMT-COMPETITOR-RINGCENTRAL.md a été corrigé pour retirer les priorités obsolètes « concevoir la file »; priorité actuelle : intégrer queue existante après accord et valider sur appel réel autorisé; gaps parité : capacité max, règles horaires/fériés, analytics/SLA, audio recording/normalisation, charge multi-agents.
- PR #147 body mis à jour à 09:22:35Z avec ces preuves et gates. Head actuel de la branche est 23495d21 (commit documentaire après 007e6f0a); la tête 007e6f0a reste la tête de code certifiée. Le commit 23495d21 est uniquement documentaire (analyse concurrentielle). Nouvelle CI pour 23495d21 à vérifier si la tête PR avance ensuite.
- Production : dernier uptime connu 48019507470 (08:25 UTC) PASS sur mimt.ca + ads.txt, app.mimt.ca, api healthz/readyz, DB, schema. Aucun nouveau workflow uptime observé à 09:17 UTC; workflow schedule */10 et workflow_dispatch, mais le connecteur GitHub n'expose pas l'action dispatch. Le web check direct confirme page mimt.ca lisible et app.mimt.ca répond via navigateur, mais API /healthz et /readyz ne sont pas accessibles au navigateur. Contrôle exact SHA servi toujours manquant; derniers runs de publication ont confirm-website SKIPPED.
- Aucun appel réel, changement Twilio, déploiement API, ni merge. O-14 (autorisation API + Resend EMAIL_API_KEY), O-16 (Trust Hub/Voice Integrity/Address SID/LOA), autorisation Canada/Voice et appel OTP, restauration réelle, manifest SHA 3 domaines, validation CRTC/9-1-1, comptes et builds stores signés/appareils/soumissions restent ouverts. Email « TERMINÉ — MIMT » non envoyé.


## Reprise MIMT mobile — 2026-12-08 16:46 HNE
- **Verdict : NON TERMINÉ / lancement bloqué propriétaire.** Main au début de la passe : 818bea535d28f70cd978c82bf7bd52c9421a45c4. CI exacte 48163631125 SUCCESS (check, e2e); PostgreSQL 48163631086 SUCCESS (repo-contract-tests, postgres-schema). Build mobile 48136686463 SUCCESS sur SHA mobile fusionné 13f2ba33be46eb6686a903f1c21a655fc60ca5d7 : Android, iOS Simulator, Huawei companion et Amazon companion tous SUCCESS; debug/test uniquement, pas de binaire signé ni QA appareil réel. PR #145, #146, #147, #149, #150, #151, #152 et #153 fusionnées. Aucun Mobile test build sur SHA main 818bea53 exact.
- Page publique mimt.ca indique toujours « Apps iPhone et Android : soyez avisé à leur sortie »; aucune fiche magasin publique. app.mimt.ca et api.mimt.ca/readyz non accessibles depuis l'environnement; pas de preuve fraîche de publication API/app. Ne pas déclarer LIVE.
- Bloqueurs : comptes/fiche Play et App Store Connect, signatures EAS, Firebase/FCM et APNs VoIP, secrets de build uniquement dans consoles sécurisées, AAB/IPA signés, QA iPhone/Android réels, push et appels non urgents autorisés, Amazon/Huawei comptes/appareils et limite push, revue Loi 25/ÉFVP/9-1-1. API production reste gated O-14/Coolify/COOLIFY_TOKEN/EMAIL_API_KEY; pas de contournement.
- Benchmark mobile Fongo Works : avantage MIMT = SMS/MMS natifs, IA, masquage, TAK Auth multi-entreprises; Fongo garde un prix Pro agressif et une app déjà établie. RingCentral RingEX est le benchmark PBX; rapport conservé.
- Cette passe n'a effectué aucun paiement, changement de secret/console, appel réel, test 9-1-1, déploiement, publication ou soumission magasin. Rapport complet : docs/MIMT-MOBILE-FINALIZATION-2026-12-08.md.

### Mise à jour CI #181 — état mobile partiel
- Run `48685964883` : SUCCESS; typecheck PASS; tests mobiles 117/117 (dont `voicemailShare.test.ts` 6/6), webphone 166/166, shared 237/237, API 1 000 PASS / 103 SKIP; e2e PASS.
- Run mobile `48685964871` : Android SUCCESS et Amazon companion SUCCESS; iOS Simulator encore en cours; Huawei job `149648670735` échoué sur archive NDK invalide. Le même NDK 27.1.12297006 a réussi sur le précédent run `48675720327` / job `149613174922` (`BUILD SUCCESSFUL`, 10 min 25 s). Le patch ne touche pas Gradle/config Android; relancer Huawei seul après la clôture du workflow parent.
- PR #181 reste non certifiée mobile tant que iOS et le rerun Huawei ne sont pas terminés. Aucun merge/déploiement. Le plan PR #178 a été mis à jour; ses contrôles documentaires restent en cours au dernier contrôle.

## Reprise Chat MIMT — 10 décembre 2026, après 22 h 07 EST — run 48685964871 clôturé

**Verdict : NON TERMINÉ — NO-GO publication/100 %.** Relecture du WORKLOG GitHub (main et branche de relève), de docs/AGENT_HANDOFF.md, du plan PR #178 et des documents Drive « 00 — FICHE MAÎTRE — MIMT », « 2026-12-10 — MIMT — JOURNAL » et « MIMT — PR178 plan de fusion PR par PR ».

- **PR #181, tête exacte** `781d5e442674f72c885aae3de32cccc966311726` : workflow CI [48685964883](https://github.com/takatakca/mimtcaapp/actions/runs/48685964883) SUCCESS (check + e2e) et workflow mobile [48685964871](https://github.com/takatakca/mimtcaapp/actions/runs/48685964871) **complet 4/4 SUCCESS** (Android job 149682919204, iOS Simulator 149682973002, Amazon 149682919775, Huawei 149682917553). Les runs sont associés à ce SHA précis par GitHub Actions; aucune relance supplémentaire nécessaire. Dans le journal Huawei, `BUILD SUCCESSFUL in 10m 45s` puis upload artefact debug `16479372043` (94 768 499 octets). iOS Simulator Release sans signature Apple (`CODE_SIGNING_ALLOWED=NO`), artefact `16475821840` (39 228 226 octets). Android test `16473314796`, Amazon debug `16474117636`. Aucun test sur appareil physique, build store signé ou preuve de push natif HMS/ADM.
- **Révision du contexte de relève :** le commit `13e9c24f` et la branche `feat/mimt-native-identity-recovery` mentionnés dans le message n'ont pas été retrouvés dans `takatakca/mimtcaapp` (branche absente; SHA non résolu). La preuve du run 48685964871 porte **uniquement** sur `781d5e44`; ne pas attribuer ce résultat à `13e9c24f`.
- **Fusion concurrente observée, non exécutée par cette reprise :** PR [#155](https://github.com/takatakca/mimtcaapp/pull/155) marquée MERGED le **11 décembre à 03:03:44 UTC (10 décembre 22:03:44 EST)**, merge commit `0ebeb36e65835be054c6e8bff01557c5f2d3c7ae`. `main` est exactement ce SHA (comparaison GitHub identique). Aucune approbation individuelle de Matt n'a été vérifiée dans ce fil; ne présumer ni qui a décidé la fusion ni l'autorisation de fusionner la suivante. PR #134 et #123 étaient fusionnées historiquement (7 et 5 décembre), contrairement à l'état indiqué dans la relève; PR #158 OPEN/DRAFT. #156/#157 et #178/#179/#180/#181 encore ouvertes à ce contrôle.
- **Post-merge main exact `0ebeb36e` :** CI [48702952830](https://github.com/takatakca/mimtcaapp/actions/runs/48702952830) check + e2e SUCCESS; PostgreSQL [48702952808](https://github.com/takatakca/mimtcaapp/actions/runs/48702952808) postgres-schema + repo-contract-tests SUCCESS. Mobile [48702952838](https://github.com/takatakca/mimtcaapp/actions/runs/48702952838) 4 jobs EN COURS au contrôle (ne pas le certifier). La fusion inclut les migrations 0039/0040 côté Git; cela **ne prouve aucune migration en production**.
- **LIVE :** tentatives HTTP publiques read-only sur `mimt.ca/mimt-release.json`, `app.mimt.ca/mimt-release.json`, `api.mimt.ca/readyz`, `api.mimt.ca/healthz` impossibles depuis l'outil (erreur d'accès/transport, sans statut HTTP). Pas de preuve nouvelle que les trois domaines servent `0ebeb36e`. Dernière preuve distante historique signalée dans les journaux : Verify run `48668490554`, PASS 3/3 sur ancien `614870c0`. Les 503 intermittents demeurent sans cause démontrée; issue #128 ouverte, diagnostic Coolify opérateur requis. Ne pas déclarer panne sur la base de cet échec client.
- **Blocages 100 % :** O-14/autorisation API et Coolify, `COOLIFY_TOKEN` et `EMAIL_API_KEY` par circuit privé; après déploiement autorisé, vérifier version exacte /readyz, DB, schéma, Twilio/Stripe; 6 preuves Twilio +1855 sur appel non urgent consenti; restauration réelle; modules natifs HMS/ADM absents et notifications Fire/Huawei non E2E; FCM/APNs, vrais appareils iOS/Android/Fire/Huawei; comptes, signatures, releases stores; légalité/Loi 25/ÉFVP/CRTC/9-1-1, O-16. Ne pas démarrer l'API, faire de migration, appel, achat, signature ou soumission sans autorisation distincte.
- **Actions de ce fil :** lectures/contrôles et écriture documentaire seulement; aucun merge, force-push, changement de secret, mot de passe, reset, déconnexion, déploiement, migration prod, appel ou email. Le message « TERMINÉ — MIMT » à takatak@muse.ai **NON ENVOYÉ**.

**Relève :** vérifier la clôture mobile du nouveau main 48702952838 et le run de vérification SHA complet des trois domaines après publication autorisée; corréler les 503 dans les journaux vps1 (issue #128). Revalider et faire approuver chaque PR individuellement par Matt à partir de l'état GitHub **actuel** (ne plus planifier une fusion de #155, déjà fusionnée). Conserver #181 non fusionnée sans autorisation spécifique.


## Relève MIMT 10 décembre 2026 ~22 h 21 EST — certification mobile sur main

**Statut : NON TERMINÉ.** La relève précédente GitHub et Google Drive a été relue avant toute opération. Cette passe a été une certification de lecture et une synchronisation des notes uniquement, sans fusion, déploiement ni intervention opérateur.

**Main exact:** `0ebeb36e65835be054c6e8bff01557c5f2d3c7ae` (comparaison avec `main` = identical, après fusion antérieure de #155). Sur ce SHA exact, GitHub Actions `push` renvoie les trois workflows suivants :
- [Mobile test builds 48702952838](https://github.com/takatakca/mimtcaapp/actions/runs/48702952838) **completed SUCCESS, 4/4 jobs** : Android `149706848065`, iOS Simulator `149706848449`, Amazon `149706848549`, Huawei `149706848570`. Les étapes typecheck, tests mobiles et build/prebuild sont vertes selon les jobs. L'étape Android « Publish the APK on the test release page » est également SUCCESS (GitHub test release; aucune publication Google Play/App Store).
- **Quatre artefacts présents, non expirés** : `mimt-android-test-apk` id `16483400738` (62 512 570 octets); `mimt-ios-simulator` id `16482907841` (39 226 143 octets); `mimt-amazon-debug-smoke` id `16482827302` (94 768 483 octets); `mimt-huawei-debug-smoke` id `16482436126` (94 768 496 octets). Amazon/Huawei restent **debug-signed companion smoke**, iOS reste simulateur (pas de signature Apple); aucune preuve de push, appels app fermée ou QA sur appareils réels.
- [CI 48702952830](https://github.com/takatakca/mimtcaapp/actions/runs/48702952830) **SUCCESS 2/2** (check, e2e). [Standalone PostgreSQL 48702952808](https://github.com/takatakca/mimtcaapp/actions/runs/48702952808) **SUCCESS 2/2** (postgres-schema, repo-contract-tests). Ces tests sur CI ne prouvent pas que 0039/0040 ont été exécutées dans la base réelle.

**Travail indépendant de vérification sur PR non fusionnées :**
- [#181](https://github.com/takatakca/mimtcaapp/pull/181) a changé de tête depuis la relève antérieure : `0c289280726678eb8aea952682266307b34be3f8`, OPEN, `mergeable=true` à la lecture. Comparaison **main...#181 = AHEAD (19 ahead, 0 behind)**, donc l'ancienne conclusion « DIVERGED 18/7 » est **historique et périmée**, pas une consigne actuelle. CI [48703816793](https://github.com/takatakca/mimtcaapp/actions/runs/48703816793) SUCCESS check+e2e sur cette tête; **mobile [48703817134](https://github.com/takatakca/mimtcaapp/actions/runs/48703817134) encore IN_PROGRESS 4 jobs** au dernier contrôle. Les anciens mobiles verts `48685964871` appartiennent au SHA `781d5e44`, pas à la nouvelle tête. Aucun merge ni nouvelle certification avant clôture.
- [#158](https://github.com/takatakca/mimtcaapp/pull/158) : OPEN/DRAFT, tête actualisée `5c96c42107cfd883f39cd2d4a97cc1c820554a17`, base `main` `0ebeb36e`, comparaison AHEAD 3/0, mergeable=true. CI [48704878426](https://github.com/takatakca/mimtcaapp/actions/runs/48704878426) **check+e2e SUCCESS 2/2** et PostgreSQL [48704878454](https://github.com/takatakca/mimtcaapp/actions/runs/48704878454) **repo-contract-tests + postgres-schema SUCCESS 2/2**. Audit de lecture ciblé du garde-fou Twilio : `twilioVoice.ts` refuse callbacks tardifs non terminaux, `MemoryRepository.updateCall` et `PostgresRepository.updateCall` empêchent la réouverture (condition en SQL au moment de l'écriture), test de course `voice.test.ts` lu; pas de test réel Twilio ni revue complète de tous les fichiers.
- #156 (`5be8dfe1`) et #157 (`74209e94`) sont toujours OPEN/DRAFT, empilées sur les têtes des branches d'origine et **DIVERGED de main** lors de la comparaison (respectivement 3 ahead/1 behind et 6 ahead/1 behind). Ne pas fusionner ou publier sans résoudre les bases de branches puis vérifier CI sur SHA final et décision Matt par PR.

**Production / statut métier :** lecture read-only des quatre URL `https://mimt.ca/mimt-release.json`, `https://app.mimt.ca/mimt-release.json`, `https://api.mimt.ca/readyz`, `https://api.mimt.ca/healthz` refusée par l'outil web (pas de réponse HTTP exploitable). Ce n'est pas une preuve de 503. Aucune preuve neuve que le nouveau `main` sert réellement les trois domaines; ancienne preuve 48668490554 porte sur `614870c0`. Issue #128 (503 intermittents, Coolify/vps1) toujours requise. O-14, secrets et API migration/rollback, 6 preuves +1855 sur appel consenti, vraie restauration, appareils physiques et signatures magasins, natif HMS/ADM, APNs/FCM et revue juridique restent bloqués par autorisations / démarches extérieures. Le run mobile vert ne lève pas ces gates.

**Aucune intervention interdite :** zéro PR fusionnée, zéro changement prod/Coolify/Twilio/Stripe, zéro mot de passe transmis, zéro reset, déconnexion, achat, appel, paiement, migration réelle ou soumission magasin. **Courriel « TERMINÉ — MIMT » : NON ENVOYÉ**.

**Prochaine relève :** (1) vérifier la fin du mobile #181 `48703817134` sur `0c289280` sans attribuer les anciens résultats; (2) maintenir les notes CI #158 / PG verts et le besoin d'accord individuel Matt; (3) requalifier les bases empilées #156/#157 sans merge; (4) pour le LIVE, exiger preuve SHA complet des trois domaines et diagnostic opérateur #128 après autorisations, sans reset ni contournement.


## Reprise MIMT — 10 décembre 2026 vers 22 h 34 EST — suivi mobile PR #181
**État : NON TERMINÉ — suivi CI en lecture seule, aucune fusion, aucun déploiement, aucun courriel TERMINÉ.** Notes de relève GitHub et documents Drive relus avant contrôle.

- **main** comparé à `0ebeb36e65835be054c6e8bff01557c5f2d3c7ae` via GitHub compare : **identical (ahead=0/behind=0)**. Sur ce SHA, workflow mobile [48702952838](https://github.com/takatakca/mimtcaapp/actions/runs/48702952838) **completed SUCCESS, quatre jobs sur quatre** (android `149706848065`, ios `149706848449`, amazon `149706848549`, huawei `149706848570`). Workflow CI `48702952830` et PostgreSQL standalone `48702952808` **SUCCESS**. Ceci certifie les **builds de test** du code, pas une version signée ni le LIVE.
- **PR #181** [48703817134](https://github.com/takatakca/mimtcaapp/actions/runs/48703817134), head confirmé `0c289280726678eb8aea952682266307b34be3f8`, OPEN, non fusionnée : trois jobs **SUCCESS** — Android `149709777182`, Amazon debug `149709777223`, Huawei debug `149709777007`. Job iOS Simulator `149709777307` **IN_PROGRESS** au contrôle : `Expo prebuild` et préparation Xcode PASS, étape `Build for the iPhone simulator` en cours; emballage et dépôt d'artefact encore pending. Il serait inexact de conclure 4/4 avant sa clôture. Artefacts déjà présents : Android `16482242562`, Amazon `16483560945`, Huawei `16483501447`; aucun artefact iOS de cette exécution pour l'instant. CI PR #181 [48703816793](https://github.com/takatakca/mimtcaapp/actions/runs/48703816793) SUCCESS sur cette tête. Aucun rerun requis pour les trois jobs verts.
- **Limites / gates propriétaire** : aucune preuve fraîche que `mimt.ca`, `app.mimt.ca`, `api.mimt.ca` publient le nouveau SHA `0ebeb36e`; incident [#128](https://github.com/takatakca/mimtcaapp/issues/128) et 503 intermittents sans diagnostic opérateur Coolify confirmé; O-14 et migration/rollback de prod; six preuves de téléphonie 855 sur appel non urgent consenti; vraie restauration; essais physiques iOS/Android/Fire/Huawei, push/app fermée et builds signés pour magasins; conformité Loi 25, CRTC/9-1-1, O-16; chaque PR encore ouverte nécessite décision **individuelle** de Matt. Aucune de ces preuves n'est inférée de la CI.
- **Garde-fous respectés** : ni fusion PR, ni déploiement, ni reset, ni mot de passe, ni déconnexion, ni achat/paiement, ni migration, ni appel réel, ni message externe. Les écritures de notes GitHub/Drive sont les seules mutations. Courriel « TERMINÉ — MIMT » **NON ENVOYÉ**.

**Relève suivante :** reconsulter l'état iOS job `149709777307` puis les quatre jobs et artefacts du run `48703817134`; seulement quand `completed/success`, certifier 4/4 sur **head exact `0c289280`**, sinon journaliser l'échec exact et uniquement une relance du job si autorisée. Reconfirmer la tête `main` et ne rien faire en production.


## Reprise MIMT 2026-12-10 ~22:53 EST — finalisation du build PR #181 et fusion externe observée

**Résultat de cette reprise : vérification du build PR #181 TERMINÉE; MIMT global NON TERMINÉ.** Notes GitHub et Google Drive relues en premier, puis contrôles read-only des jobs/actions et de l'état Git. Aucune PR fusionnée ni déploiement déclenché par ce fil.

- **PR #181, SHA exact `0c289280726678eb8aea952682266307b34be3f8`** : iOS job `149709777307` désormais **completed/success**, notamment `Expo prebuild`, `Build for iPhone Simulator`, `Package`, `upload-artifact`, tous SUCCESS. Workflow [48703817134](https://github.com/takatakca/mimtcaapp/actions/runs/48703817134) **completed/success 4/4** : Huawei job `149709777007`, Android `149709777182`, Amazon `149709777223`, iOS `149709777307`. Artefacts présents, non expirés : `mimt-ios-simulator` **16483791783** (39 228 529 octets), `mimt-amazon-debug-smoke` **16483560945** (94 768 454 octets), `mimt-huawei-debug-smoke` **16483501447** (94 768 471 octets), `mimt-android-test-apk` **16482242562** (62 516 639 octets). CI du même commit [48703816793](https://github.com/takatakca/mimtcaapp/actions/runs/48703816793) **SUCCESS**. Pas d'échec iOS, aucun correctif/rerun nécessaire; binaires de **test/simulateur**, pas une signature App Store/Play ni des appareils physiques.
- **Changement concurrent observé, non causé par cette reprise :** GitHub montre [PR #181](https://github.com/takatakca/mimtcaapp/pull/181) **MERGED** le **2026-12-11T03:40:38Z = 10 décembre 22:40:38 EST**; merge commit `7155646bac4f5b94008ef04c6c7e792b7e83becc`. Comparaison `7155646...main` = **identical**, donc **main actuel est 7155646**, et le SHA ancien `0ebeb36e` ne doit plus être qualifié de main courant. La présente reprise n'a pas fusionné cette PR et ne possède aucune preuve d'une autorisation individuelle de Matt pour d'autres fusions.
- **Nouveau main `7155646`** : CI [48707574221](https://github.com/takatakca/mimtcaapp/actions/runs/48707574221) **SUCCESS (check + e2e)**; builds mobiles [48707574147](https://github.com/takatakca/mimtcaapp/actions/runs/48707574147) **IN_PROGRESS** au contrôle, Huawei `149722514783` SUCCESS, Amazon `149722514733` SUCCESS, Android `149722514758` IN_PROGRESS, iOS `149722514515` IN_PROGRESS. Artefacts nouveaux Huawei `16485098472` et Amazon `16484747126` disponibles; **ne pas déclarer 4/4 sur ce nouveau main**. Le workflow précédent `48702952838` reste historique, **4/4 SUCCESS pour main ancien `0ebeb36e`**, mais pas une preuve sur `7155646`.
- **PR #158** reste OPEN/DRAFT à tête `5c96c421...`, désormais **DIVERGED de main `7155646` : 3 commits ahead / 20 behind**; CI et PostgreSQL de son ancienne tête étaient verts. Contrôler/resynchroniser sa base et recertifier sur nouvelle tête avant une décision individuelle Matt; ne pas merge automatiquement.
- **Blocages non levés :** pas de certification que `mimt.ca`, `app.mimt.ca`, `api.mimt.ca` servent le SHA `7155646`; incident [#128](https://github.com/takatakca/mimtcaapp/issues/128) et réponses 503 intermittentes non diagnostiqués; Coolify et O-14/migrations/rollback attendent propriétaire. Restent les six preuves d'appel 855 consenti, vraie restauration, QA iOS/Android/Amazon/Huawei physiques, notifications natives en arrière-plan, comptes et signing stores, conformité Loi 25/CRTC/9-1-1, O-16 et décisions de Matt par PR. Les résultats de CI ne remplacent aucune preuve LIVE.
- **Interdits respectés :** pas de merge, déploiement, reset, déconnexion, mot de passe, achat, paiement, signature, appel externe, migration de production, soumission magasin ou message externe. **Courriel « TERMINÉ — MIMT » : NON ENVOYÉ** car la finalisation globale 100 % reste bloquée.

**Relève précise :** contrôler la clôture du nouveau workflow mobile `48707574147` et ses artefacts sur main `7155646`; ne pas refaire les tests déjà réussis sur PR #181. Ne pas toucher à la production sans O-14/Matt; corréler les 503 avec logs Coolify autorisés, maintenir #158 non fusionnée tant que sa base diverge et l'approbation spécifique manque.

