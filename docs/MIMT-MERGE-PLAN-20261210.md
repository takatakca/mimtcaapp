# MIMT — plan de fusion PR par PR (état du 10 décembre 2026)

Le 10 décembre à 18 h 32 HNE, la vitrine, le webphone et l’API servaient le `main` `614870c0`. Les PR MIMT #155 à #178 restent ouvertes. La [PR #180](https://github.com/takatakca/mimtcaapp/pull/180) concerne la disponibilité de l’API et la recherche de numéros. La [PR #179](https://github.com/takatakca/mimtcaapp/pull/179) traite séparément la vitrine publique et ses formulaires. [Preuve de production](https://github.com/takatakca/mimtcaapp/actions/runs/48668490554/job/149604928288). **Rien n'est fusionné sans le « oui » de Matt, une PR à la fois.** Ce document ne remplace pas ce « oui » ; il le prépare.

## Deux piles indépendantes

- **Pile push natif** : #155 (base `main`) → #156 → #157.
- **Pile flux vocal BesoinAvocat** : #158 (base `main`) → #159 → … → #177, chaque PR empilée sur la précédente.

Ordre demandé par le propriétaire : #155, #158, #156, #157, puis #159 à #177.

## Pile push natif

| PR | tête | état | portée | sujet |
| --- | --- | --- | --- | --- |
| #155 | [`ea6a0bee`](https://github.com/takatakca/mimtcaapp/commit/ea6a0bee815200fe0700e21d3088d04a75dde0c3) | en revue | API et mobile, migrations 0039 puis 0040 | feat(push): push natif Huawei HMS et Amazon ADM (fournisseur sur le jeton) |
| #156 | `ce9eff3f` | brouillon | API à publier | feat(push): émetteurs serveur FCM et APNs |
| #157 | `3eaccd37` | brouillon | application mobile seulement, sans déploiement API | fix(mobile): le toucher d'une notification native ouvre la conversation |

## Pile flux vocal

| PR | tête | état | portée | sujet |
| --- | --- | --- | --- | --- |
| #158 | [`733814a5`](https://github.com/takatakca/mimtcaapp/commit/733814a572c8fae028eb55966d733bc69a0bc30f) | brouillon | API à publier | test+fix(voice): répétition des six preuves BesoinAvocat; un statut Twilio tardif ne rouvre plus un appel terminé |
| #159 | `ae711ae4` | brouillon | tests/docs seulement | test(api): couche 2 de répétition du flux vocal BesoinAvocat |
| #160 | `bd1c33cb` | brouillon | tests/docs seulement | test(api): couche 3 contrat docs ↔ code du flux vocal BesoinAvocat |
| #161 | `631d9f51` | brouillon | tests/docs seulement | test(api): couche 4 routage du groupe de chasse BesoinAvocat |
| #162 | `214aeb87` | brouillon | tests/docs seulement | test(api): couche 5 côté appelant de la ligne BesoinAvocat |
| #163 | `0c2f177e` | brouillon | tests/docs seulement | test(api): couche 6 livraison au portail BesoinAvocat |
| #164 | `cbd712e7` | brouillon | API à publier | Couche 7 : flux vocal BesoinAvocat sur PostgreSQL réel + correctif doublons call.ringing |
| #165 | `672606cc` | brouillon | API à publier | Couche 8 : concurrence du flux vocal sur PostgreSQL + alerte de solde vide atomique |
| #166 | `840d9b32` | brouillon | API à publier | Couche 9 : rappel d'enregistrement Twilio repris, un seul recording.ready |
| #167 | `6945f20a` | brouillon | API à publier | Couche 10 : rappel de messagerie vocale repris, un seul courriel |
| #168 | [`17f0ba6d`](https://github.com/takatakca/mimtcaapp/commit/17f0ba6dd67f87cfbb76f8ff8d80aa1028880fe8) | brouillon | API à publier | Couche 11 : livraisons au portail qui se chevauchent, un seul envoi par événement |
| #169 | `75748ba6` | brouillon | API à publier | Couche 12 : double clic clic-pour-appeler |
| #170 | `edf177d1` | brouillon | tests/docs seulement | Couche 13 : facturation et réponse une seule fois |
| #171 | `714ee96a` | brouillon | tests/docs seulement | Couche 14 : code de liaison approuvé en double |
| #172 | `47d51172` | brouillon | tests/docs seulement | Couche 15 : recharge de crédits idempotente |
| #173 | `d7f6c3f9` | brouillon | tests/docs seulement | Couche 16 : signature Twilio sur tous les webhooks |
| #174 | `67769abb` | brouillon | tests/docs seulement | Couche 17 : changement de webhook pendant l'attente |
| #175 | `c4c2cf25` | brouillon | tests/docs seulement | Couche 18 : clic-pour-appeler, deux membres sur petit solde |
| #176 | `d3f5eef7` | brouillon | tests/docs seulement | Couche 19 : stabiliser le test fortuit du NIP |
| #177 | `92da3692` | brouillon | tests/docs seulement | Couche 20 : carte des preuves simulé / réel |

## 10 décembre 2026, 18 h 37 HNE — Décisions en attente

- **Production.** Un 503 en texte brut sur /healthz à 18 h 31 min 42 s a précédé de très peu un 200 sur /readyz. Les deux routes et la recherche 514 ont répondu à 18 h 33 et 18 h 35. Corréler les événements de santé des conteneurs, les journaux de routage et la charge de vps1 pour les fenêtres 23 h 02 à 23 h 08 et 23 h 31 à 23 h 33 UTC. Le [ticket nº 128](https://github.com/takatakca/mimtcaapp/issues/128) reste ouvert. La date de démarrage de l’API observée à 18 h 35 est inchangée.
- **Première décision, nº 155.** La révision `ea6a0bee` protège les réinscriptions contre la suppression tardive d’un jeton périmé. [41 migrations](https://github.com/takatakca/mimtcaapp/actions/runs/48673509577/job/149605428483) et [1 129 tests PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/48673509577/job/149605428068) réussis. Vérifier séparément les [compilations de test](https://github.com/takatakca/mimtcaapp/actions/runs/48673509531) et les appareils. Les deux migrations restent nécessaires.
- **Rapprochement de la nº 156.** La base de travail de `ce9eff3f` est ancienne. Après accord et fusion de la nº 155, intégrer le nouveau main en conservant 0040, les deux historiques et les tests. Dans `apps/api/src/services/nativePush.ts`, conserver `byProvider.get(t.provider)!.send(t.token, msg)` puis `if (outcome === "stale") await repo.deletePushTokenIfCurrent(t);`. Relancer la CI et le contrat PostgreSQL. Répéter la vérification de la base pour la nº 157.
- **Vitrine indépendante, nº 179.** `d3ec6e26` remplace les révisions ci-dessous. [88 pages, 476 liens de section](https://github.com/takatakca/mimtcaapp/actions/runs/48673620718/job/149605814581) et [24 scénarios Chromium](https://github.com/takatakca/mimtcaapp/actions/runs/48673620718/job/149605815109) validés. Vérifier les réservations et les formulaires FR/EN en simulation après autorisation et publication.
- **API indépendante, nº 180.** `fc2b1b5e` mutualise les recherches en cours et regroupe les lectures du stock. Le contrôle des trois versions vérifie également /healthz. Aucune migration. Vérifier la [CI](https://github.com/takatakca/mimtcaapp/actions/runs/48673805256) et [PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/48673805862). L’ordre des deux piles reste inchangé. Accord individuel et autorisation O-14 avant publication API.

## Historique du 10 décembre à 17 h 45 HNE

- La [vitrine](https://mimt.ca/mimt-release.json), le [webphone](https://app.mimt.ca/mimt-release.json) et [l’API](https://api.mimt.ca/readyz) servent encore `614870c0` avec la migration 0038. Le [portail partenaire](https://portail.besoinavocat.ca/api/health) répond avec `telephonyConfigured=true` et `publicLine=false`.
- La nº 155 a passé [1 126 tests PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/48661513579/job/149563365160) sur `a52796cb`. Les deux migrations se préparent ensemble. Le test de restauration utilise une base jetable.
- La nº 158 empêche un état provisoire lu avant la fin de l’appel d’écraser sa durée et son statut après la clôture. [CI](https://github.com/takatakca/mimtcaapp/actions/runs/48665403638) et [PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/48665402881).
- La nº 168 recalcule le bail de livraison, l’horodatage de la signature et le délai de reprise à chaque tentative. L’essai de chevauchement couvre le dernier des 50 événements d’un lot lent. [CI](https://github.com/takatakca/mimtcaapp/actions/runs/48665397447) et [PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/48665397461).
- Après les fusions autorisées, vérifier que les nº 156, 159 et 169 intègrent respectivement les correctifs des nº 155, 158 et 168. Une CI sur une base antérieure ne prouve pas cette intégration.
- La nº 179 a sa [CI verte](https://github.com/takatakca/mimtcaapp/actions/runs/48663979502) sur `5cd84ab9`. Après accord individuel et publication, vérifier les 88 pages, les liens vers les sections et les formulaires sans transmettre de données réelles. Vérifier la version de l’API séparément si le SHA de la vitrine avance seul.

## Publication et vérification après fusion

- Les PR #155, #156, #158 et #164 à #169 modifient le code de l’API. Après chaque fusion approuvée, attendre la CI du **push** sur le nouveau SHA de `main`. Vérifier la version servie. Si la publication API est nécessaire et autorisée, lancer [Deploy](../.github/workflows/deploy.yml) sur le `main` courant. GitHub déclenche ce workflow uniquement sur demande. Un webhook propre à Coolify doit être vérifié dans Coolify.
- Les PR #157, #159 à #163 et #170 à #178 portent sur le mobile, les tests ou les documents. La [vérification automatique de la vitrine](../.github/workflows/auto-deploy-website.yml) est distincte et suit les pushes de `main` ayant réussi la CI.
- Pour la #155, préparer une pause des inscriptions de jetons pendant les deux transactions. La version antérieure de l’API omet le fournisseur. Après 0039 seule, une inscription iOS échoue avec le code 23514. Le correctif 0040 déduit APNs pour iOS et FCM pour Android lorsque le fournisseur est absent. La contrainte reste en vigueur pour les couples explicites invalides.
- Vérifier dans le registre de production les empreintes de `0039_push_token_provider.sql` et `0040_push_token_legacy_defaults.sql`. Comparer `/readyz` à la version publiée et contrôler `db=up`, `schema=current` et `build.latestMigration=0040_push_token_legacy_defaults.sql`. Cette dernière valeur provient du code embarqué. Le registre confirme ce que la base a appliqué. Si la première migration seule est enregistrée, garder les inscriptions en pause et terminer la seconde avant toute reprise.
- Après la #155, contrôler l’intégration de 0040 sur la base actualisée de #156 puis #157. Conserver les deux journaux lors du rapprochement des piles dans `WORKLOG.md` et `docs/AGENT_HANDOFF.md`. Les anciens résultats sur `8cd61323` ne valent pas pour le correctif.
- Exécuter [Verify MIMT live release SHAs](../.github/workflows/verify-live-shas.yml) et conserver le lien du job réussi. Les manifestes de la vitrine et du webphone doivent contenir le SHA complet de `main`. L’API en expose les 12 premiers caractères. Cette vérification est en lecture seule.

## Avant chaque fusion

1. Relire la CI sur la tête EXACTE de la PR (4 jobs pour les PR `apps/api` : `check`, `e2e`, `postgres-schema`, `repo-contract-tests`).
2. Vérifier que `main` n'a pas bougé (sinon, re-lire la CI après mise à jour de la base).
3. Pour une PR empilée : une fois sa base fusionnée, changer sa base vers `main` et relire la CI complète avant de fusionner ; ne jamais fusionner une PR empilée dans la branche de sa voisine en croyant fusionner dans `main`.
4. Fusion seulement sur le « oui » de Matt pour CETTE PR.

## Option de réduction du risque, à la discrétion de Matt

Le plan prévoit neuf changements de code API et une validation de version après chaque publication. Matt peut demander un autre regroupement. L’ordre et l’accord individuel ci-dessus s’appliquent au plan actuel.

## Hors de ce plan

- La PR #154 (« fix: CRYPT4 public privacy and consent gates », côté TAKATAK) est ouverte et n'appartient pas à ces deux piles ; elle n'est ni analysée ni touchée ici.
- La PR qui porte ce plan est elle-même empilée après #177 (docs seulement, aucun changement du code API) et n'est pas dans les tableaux ci-dessus.
- Aucun appel réel, aucun envoi push réel, aucune soumission aux magasins n'a eu lieu : voir `docs/MIMT-BESOINAVOCAT-PROOF-MAP.md` pour les gestes du propriétaire.

## Addendum — reprise du soir, 10 décembre 2026

### PR #181 — correctif mobile appliqué, certification en cours
- Patch source : `MIMT-181-20261210.patch`, 12 950 octets, SHA-256 `6cc9257e74f85f74c41d6655588a47cad1f7ae4b8a974583beb5ef0c1b927f46`.
- Préimages vérifiées; six fichiers appliqués à `agent/fongo-voicemail-share-20261210`, commit `781d5e442674f72c885aae3de32cccc966311726`.
- CI `48685964883` SUCCESS (check + e2e). Mobile `48685964871` : iOS, Android et Amazon encore en cours; Huawei `149648670735` a échoué pendant l'installation du NDK 27.1.12297006 (`ZipException: Archive is not a ZIP archive`). Relance refusée tant que le workflow parent tourne; reprendre uniquement le job Huawei après clôture du run.
- Le correctif utilise le partage natif après confirmation, redemande le lien audio du message choisi, vérifie URL HTTPS/JWT/expiration et invalide l'action lors d'une perte de focus ou d'une déconnexion. Texte FR/EN et tests ajoutés. Aucune modification de main.

### LIVE / production
- Dernière preuve distante exploitable : `Verify MIMT live release SHAs` run `48668490554`, job `149612569913`, SUCCESS 3/3 sur `mimt.ca`, `app.mimt.ca`, `api.mimt.ca` pour main `614870c04ee4bd4887f4b870e7f4f436004bcc2b`.
- Des réponses 503/200 intermittentes ont été observées autour de 18 h 46–47 HNE. Une nouvelle passe de cinq GET depuis l'environnement de reprise n'a reçu aucun code HTTP (erreurs transport); les domaines sont aussi inaccessibles au navigateur de cette session. Ce résultat ne permet pas de conclure que la production est en panne. Issue #128 reste ouverte; la cause n'est pas identifiée et l'accès opérateur Coolify manque.
- Le script de contrôle #128 passe ses 30 contrôles hors ligne. Aucun POST, déploiement, redémarrage, changement de secret, appel ou migration de production.

### Séquence et autorisations
- Les workflows des PR #155–#180 ont été vérifiés verts sur leurs têtes courantes. La nouvelle tête de #181 a CI verte, mobile encore en cours avec le job Huawei à relancer.
- Conserver l'ordre #155, #158, #156, #157, puis #159–#177. #179, #180 et #181 restent des décisions distinctes. Chaque fusion exige le « oui » explicite de Matt pour la PR concernée; la première décision porte uniquement sur #155.
- O-14 et les prérequis Coolify/EMAIL_API_KEY restent obligatoires avant toute publication API. Diagnostics admin Twilio du 855, six preuves d'appel consenti, essais sur appareils physiques, comptes/signatures magasins, restauration réelle et revue juridique restent ouverts.
- Statut : NON TERMINÉ. Aucun merge, déploiement, paiement, appel, signature ou courriel « TERMINÉ — MIMT ».

### Prochaine étape
Attendre la fin de `48685964871`, relancer le job Huawei seul, puis consigner la certification mobile complète de `781d5e44`. Ensuite, obtenir l'accès opérateur autorisé pour corréler les 503 et attendre la décision individuelle de Matt sur #155 avant toute fusion.

## Audit d'approbation et de fusion — reprise du soir

- PR #155 : ouverte, non brouillon, `mergeable=true`, état `clean`; tête `b7e087d39c30`, base main `614870c04ee4`. C'est la première décision de fusion prévue par la séquence, mais aucune fusion sans le « oui » explicite de Matt.
- PR #158 : ouverte, brouillon, `clean`; #156 est empilée sur #155 et #157 sur #156, toutes deux `clean`. #179 et #180 sont ouvertes, non brouillon, `clean`. #181 est ouverte, non brouillon, `mergeable=true`, mais `unstable` tant que le run mobile `48685964871` n'est pas terminé.
- Les revues consultées pour #155, #179, #180 et #181 sont uniquement `COMMENTED` avec avis « Code review skipped » faute d'usage supplémentaire disponible; aucune revue `APPROVED` n'a été trouvée dans ces quatre PR. Aucun crédit ajouté, aucun achat ou paiement.
- L'état vert des workflows n'est pas une approbation. Matt doit autoriser chaque PR séparément; ne pas déclencher `@claude review` ni acheter de crédits. Maintenir la séquence #155, #158, #156, #157, #159–#177, et traiter #179, #180, #181 séparément.

## Revue ciblée PR #155 — limite de portée importante

- Lecture ciblée de `nativePush.ts`, `push.ts`, `0039_push_token_provider.sql`, `0040_push_token_legacy_defaults.sql`, `migrateStandalone.ts`, `repo/postgres.ts` et `docs/store/AMAZON-HUAWEI.md`. Aucun défaut critique évident dans les extraits examinés; ce n'est pas une revue complète ni une approbation.
- Les migrations 0039/0040 sont toutes deux dans l'ordre du runner. Le runner standalone exige `MIMT_STANDALONE_MIGRATE_CONFIRM=YES_MY_PRIVATE_MIMT_DATABASE` et refuse les hôtes Supabase/TAKATAK master. Garder 0039 et 0040 ensemble; aucune migration réelle n'a été exécutée.
- Limite E2E explicitement documentée : les modules natifs `MimtHmsPush` et `MimtAdmPush` ne sont pas encore dans le dépôt. Les builds Amazon/Huawei actuels restent en mode compagnon sans FCM, sans push et sans réveil d'appel app fermée; l'enregistrement du jeton retourne un no-op. Les SDK/plugins Expo, secrets de build `agconnect-services.json` / `api_key.txt`, comptes propriétaires et essais sur vrais appareils Fire/Huawei restent à faire. La PR #155 ne doit donc pas être présentée comme une certification complète des notifications HMS/ADM.
- Les tests CI serveur ne remplacent pas les essais sur appareil réel. Les gestes de compte, secrets, décision store, appareils et accord de Matt restent des prérequis.


## Mise à jour de séquence — 10 décembre 2026, après 22 h 07 EST (fusion externe #155)
La PR #155 est dorénavant **MERGED**, fusion constatée au 2026-12-11T03:03:44Z sans intervention de ce fil (merge commit `0ebeb36e65835be054c6e8bff01557c5f2d3c7ae`). GitHub confirme `main` sur ce SHA. **Ne plus traiter #155 comme une décision de fusion à venir.** Les notes antérieures restent historiques, non exécutables telles quelles. Aucune approbation individuelle Matt de cette fusion n'a été vérifiée dans la présente reprise; ne pas en déduire d'autorisation pour une autre PR.

- Vérifications du nouveau `main` : CI #48702952830 check/e2e SUCCESS; PostgreSQL #48702952808 schema/contrats SUCCESS; mobile #48702952838 encore IN_PROGRESS au dernier contrôle. Les migrations 0039/0040 font partie du code, mais aucun apply sur base de production n'a été attesté.
- PR #181 `781d5e44` : CI #48685964883 et mobile #48685964871 tous SUCCESS, 4 plateformes (Android, iOS Simulator, Amazon et Huawei); artefacts non signés pour publication. Le job Huawei a déjà été rejoué avec succès, aucune autre relance requise. PR reste OPEN; accord Matt séparé indispensable.
- #158 reste OPEN/DRAFT et non fusionnée; #156 et #157 empilées, bases désormais à revoir avec le `main` mis à jour. #179, #180 et #181 restent indépendantes. Aucun merge automatique et aucune prochaine PR sélectionnée sans relecture des bases actuelles et décision explicite de Matt.
- Contrôles directs des manifestes mimt.ca/app.mimt.ca et des routes API readyz/healthz indisponibles depuis cet outil, sans code HTTP; la nouvelle publication `0ebeb36e` n'est **pas certifiée**. Historique : Verify #48668490554 PASS 3/3 sur ancien `614870c0`; les 503 intermittents et issue #128 demandent un diagnostic opérateur Coolify.
- Avant toute opération de production : O-14/autorisation API, Coolify et secrets par voies privées, migrations/rollback 0039 et 0040, audit post-déploiement SHA+DB+schema, consentements/essais réels Twilio 855, QA appareils/stores, conformité et sauvegarde réelle. Aucune action de production par ce fil; courriel TERMINÉ — MIMT non envoyé.


### Complément MIMT après fusion #155 — revue GitHub et divergence #181
- GitHub `list_pull_request_reviews` pour #155 ne renvoie qu'une revue `COMMENTED` de l'automate Claude (« Code review skipped »), **aucune revue APPROVED** visible. Ce constat ne dit rien d'une décision Matt qui aurait été communiquée hors GitHub. La fusion a déjà eu lieu; ne pas la refaire ni l'annuler sans instruction.
- Comparaison `main...781d5e442674f72c885aae3de32cccc966311726` : **DIVERGED**, #181 18 commits ahead / 7 behind le `main` actuel `0ebeb36e`; PR #181 `mergeable=false` au contrôle. Les quatre builds verts sur la tête #181 ne certifient PAS une branche intégrée au nouveau main. Réconcilier les 7 commits post-fusion dans un espace contrôlé, puis refaire CI + mobile sur nouvelle tête avant toute décision Matt #181; ne pas forcer un déplacement de ref.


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


### Suivi additionnel #181 10 décembre 2026 après 22 h 21 EST — deux jobs SUCCESS
Sur tête exacte `0c289280726678eb8aea952682266307b34be3f8`, workflow mobile [48703817134](https://github.com/takatakca/mimtcaapp/actions/runs/48703817134) toujours IN_PROGRESS mais **Android** `149709777182` et **Amazon companion** `149709777223` viennent de terminer SUCCESS; **iOS Simulator** `149709777307` et **Huawei companion** `149709777007` restent IN_PROGRESS au dernier contrôle. Artefacts Amazon debug `16483560945` (94 768 454 octets) et Android test APK `16482242562` (62 516 639 octets) visibles. CI de cette tête `48703816793` SUCCESS (check + E2E). **Ne pas dire 4/4 SUCCESS** pour cette nouvelle tête tant que les deux autres jobs ne sont pas clos; le 4/4 déjà certifié appartient au **main** `0ebeb36e` run `48702952838`. Aucune relance, approbation, fusion ou intervention LIVE par ce fil. MIMT demeure NON TERMINÉ; courriel TERMINÉ — MIMT non envoyé.


## Reprise MIMT 2026-12-10 ~22:53 EST — finalisation du build PR #181 et fusion externe observée

**Résultat de cette reprise : vérification du build PR #181 TERMINÉE; MIMT global NON TERMINÉ.** Notes GitHub et Google Drive relues en premier, puis contrôles read-only des jobs/actions et de l'état Git. Aucune PR fusionnée ni déploiement déclenché par ce fil.

- **PR #181, SHA exact `0c289280726678eb8aea952682266307b34be3f8`** : iOS job `149709777307` désormais **completed/success**, notamment `Expo prebuild`, `Build for iPhone Simulator`, `Package`, `upload-artifact`, tous SUCCESS. Workflow [48703817134](https://github.com/takatakca/mimtcaapp/actions/runs/48703817134) **completed/success 4/4** : Huawei job `149709777007`, Android `149709777182`, Amazon `149709777223`, iOS `149709777307`. Artefacts présents, non expirés : `mimt-ios-simulator` **16483791783** (39 228 529 octets), `mimt-amazon-debug-smoke` **16483560945** (94 768 454 octets), `mimt-huawei-debug-smoke` **16483501447** (94 768 471 octets), `mimt-android-test-apk` **16482242562** (62 516 639 octets). CI du même commit [48703816793](https://github.com/takatakca/mimtcaapp/actions/runs/48703816793) **SUCCESS**. Pas d'échec iOS, aucun correctif/rerun nécessaire; binaires de **test/simulateur**, pas une signature App Store/Play ni des appareils physiques.
- **Changement concurrent observé, non causé par cette reprise :** GitHub montre [PR #181](https://github.com/takatakca/mimtcaapp/pull/181) **MERGED** le **2026-12-11T03:40:38Z = 10 décembre 22:40:38 EST**; merge commit `7155646bac4f5b94008ef04c6c7e792b7e83becc`. Comparaison `7155646...main` = **identical**, donc **main actuel est 7155646**, et le SHA ancien `0ebeb36e` ne doit plus être qualifié de main courant. La présente reprise n'a pas fusionné cette PR et ne possède aucune preuve d'une autorisation individuelle de Matt pour d'autres fusions.
- **Nouveau main `7155646`** : CI [48707574221](https://github.com/takatakca/mimtcaapp/actions/runs/48707574221) **SUCCESS (check + e2e)**; builds mobiles [48707574147](https://github.com/takatakca/mimtcaapp/actions/runs/48707574147) **IN_PROGRESS** au contrôle, Huawei `149722514783` SUCCESS, Amazon `149722514733` SUCCESS, Android `149722514758` IN_PROGRESS, iOS `149722514515` IN_PROGRESS. Artefacts nouveaux Huawei `16485098472` et Amazon `16484747126` disponibles; **ne pas déclarer 4/4 sur ce nouveau main**. Le workflow précédent `48702952838` reste historique, **4/4 SUCCESS pour main ancien `0ebeb36e`**, mais pas une preuve sur `7155646`.
- **PR #158** reste OPEN/DRAFT à tête `5c96c421...`, désormais **DIVERGED de main `7155646` : 3 commits ahead / 20 behind**; CI et PostgreSQL de son ancienne tête étaient verts. Contrôler/resynchroniser sa base et recertifier sur nouvelle tête avant une décision individuelle Matt; ne pas merge automatiquement.
- **Blocages non levés :** pas de certification que `mimt.ca`, `app.mimt.ca`, `api.mimt.ca` servent le SHA `7155646`; incident [#128](https://github.com/takatakca/mimtcaapp/issues/128) et réponses 503 intermittentes non diagnostiqués; Coolify et O-14/migrations/rollback attendent propriétaire. Restent les six preuves d'appel 855 consenti, vraie restauration, QA iOS/Android/Amazon/Huawei physiques, notifications natives en arrière-plan, comptes et signing stores, conformité Loi 25/CRTC/9-1-1, O-16 et décisions de Matt par PR. Les résultats de CI ne remplacent aucune preuve LIVE.
- **Interdits respectés :** pas de merge, déploiement, reset, déconnexion, mot de passe, achat, paiement, signature, appel externe, migration de production, soumission magasin ou message externe. **Courriel « TERMINÉ — MIMT » : NON ENVOYÉ** car la finalisation globale 100 % reste bloquée.

**Relève précise :** contrôler la clôture du nouveau workflow mobile `48707574147` et ses artefacts sur main `7155646`; ne pas refaire les tests déjà réussis sur PR #181. Ne pas toucher à la production sans O-14/Matt; corréler les 503 avec logs Coolify autorisés, maintenir #158 non fusionnée tant que sa base diverge et l'approbation spécifique manque.


## Reprise MIMT — 10 décembre 2026 ~23 h 00 EST — main mobile et PR #156 CI

**Verdict : MIMT NON TERMINÉ / production non certifiée.** Reprise sans repartir de zéro : relecture des derniers paragraphes du WORKLOG, docs/AGENT_HANDOFF, docs/TASK_QUEUE, docs/MIMT-MERGE-PLAN-20261210 et des trois documents Drive (journal, fiche maître, plan PR). Périmètre lecture CI/code, écritures documentaires uniquement.

1. **`main` réel** : `7155646bac4f5b94008ef04c6c7e792b7e83becc`; GitHub `compare(7155646, main)` = **identical (0 ahead / 0 behind)** après la fusion externe antérieure de #181. [Run CI `48707574221`](https://github.com/takatakca/mimtcaapp/actions/runs/48707574221) **check + e2e SUCCESS**. [Run mobile `48707574147`](https://github.com/takatakca/mimtcaapp/actions/runs/48707574147) **3/4 SUCCESS au dernier contrôle**, pas encore completed : Android job `149722514758` SUCCESS; Amazon `149722514733` SUCCESS; Huawei `149722514783` SUCCESS; iOS Simulator `149722514515` IN_PROGRESS à l'étape `Build for the iPhone simulator`, prébuild et choix Xcode 26 SUCCESS, packaging/upload non exécutés. Artefacts visibles, non expirés : Android test APK `16485138805` (62 516 771 o), Huawei debug `16485098472` (94 768 470 o), Amazon debug `16484747126` (94 768 471 o). **Aucun artefact iOS sur ce run pour l'instant**. Ne pas confondre avec le run #181 `48703817134` 4/4 SUCCESS sur `0c289280` ni avec le run du main précédent `48702952838` 4/4 SUCCESS sur `0ebeb36e`.
2. **[PR #156](https://github.com/takatakca/mimtcaapp/pull/156)** : `OPEN/DRAFT`, tête exacte **`13e2eddfdfb6db1ab128e9a7f8191d4e9dcca6d9`**, base `main` `7155646`, comparaison = **AHEAD 4 / BEHIND 0**, mergeable=true (constat GitHub, ne signifie pas approbation Matt). CI [`48708807663`](https://github.com/takatakca/mimtcaapp/actions/runs/48708807663) **completed SUCCESS 2/2 : check, e2e** ; PostgreSQL autonome [`48708807631`](https://github.com/takatakca/mimtcaapp/actions/runs/48708807631) **completed SUCCESS 2/2 : repo-contract-tests, postgres-schema**. Push mobile [`48708802559`](https://github.com/takatakca/mimtcaapp/actions/runs/48708802559) encore **IN_PROGRESS** : Huawei job `149726619941` SUCCESS, Amazon job `149726620045` SUCCESS; Android `149726619951` et iOS `149726619683` IN_PROGRESS au contrôle. Artefacts Huawei debug `16485204991` (94 768 498 o), Amazon debug `16484004871` (94 768 485 o) visibles. Aucun message/push réel, magasin, base ni secret modifié.
3. **Contrôle de code autonome PR #156** : `apps/api/src/services/fcmApnsPush.ts` et `apps/api/test/fcmApnsPush.test.ts` relus sur la tête exacte. Tests couvrent signatures RSA/EC, OAuth FCM, APNs HTTP/2 sur serveur local, expiration/token stale, retry borné, configuration facultative/no-op et absence de contenu privé des messages dans la charge utile. Les senders `incomingCall="skip"` évitent des alertes en double avec Twilio; pas de certification de livraison réelle ni d'appel en arrière-plan. Ceci est **une revue ciblée**, non une certification E2E ou une autorisation de merge. Fusion de #156 toucherait l'API, gated par O-14/Coolify/Matt.
4. **Étape de dépendance suivante — [PR #157](https://github.com/takatakca/mimtcaapp/pull/157)** : encore `OPEN/DRAFT`, tête `74209e9403befbcda7d6e97413ea24be6877eeb1`, base empilée historique `5be8dfe1...`. **Comparaison avec nouvelle #156 `13e2edd`: DIVERGED 3 ahead / 22 behind**; comparaison à main : 6 ahead / 21 behind. Les fichiers propres à #157 portent le routage de clic de notification mobile + tests. Il faut réconcilier la pile en préservant ces changements, revalider CI sur **nouvelle** tête avant toute décision individuelle Matt; **aucune base, ref, PR ou historique modifiés dans ce fil**.
5. **[PR #158](https://github.com/takatakca/mimtcaapp/pull/158)** : head désormais `6f209998a4b1fd05b2c421031aa69846edaf95f3`, OPEN/DRAFT; nouveaux workflows `48709961552` CI et `48709961296` PostgreSQL étaient IN_PROGRESS, pas encore certifiés sur ce nouveau SHA.
6. **Blocages inchangés** : [issue #128](https://github.com/takatakca/mimtcaapp/issues/128) toujours OPEN; aucune preuve actuelle que mimt.ca, app.mimt.ca et api.mimt.ca servent le commit `7155646`; des anciens 503 intermittents exigent diagnostic logs Coolify opérateur. O-14/secret/migrations 0039–0040/rollback, diagnostics et six preuves d'appel consenti du 855, restauration réelle, QA sur matériels physiques et notifications natives, signatures/inscriptions stores, revue Loi 25/CRTC/9-1-1/O-16 et accords Matt **par PR** restent non démontrés. Pas d'inférence LIVE à partir de CI ou smoke builds.
7. **Garde-fous** : aucune fusion, déploiement, reset, déconnexion, achat, paiement, secret transmis, mot de passe, appel réel, migration prod, signature, soumission magasin ou envoi externe. **Courriel « TERMINÉ — MIMT » à takatak@muse.ai : NON ENVOYÉ**, MIMT n'étant pas 100 % terminé.

**Relève exacte** : confirmer la conclusion iOS job `149722514515` puis la fin du mobile main `48707574147` et l'artefact iOS s'il apparaît; confirmer les jobs Android/iOS du mobile #156 `48708802559` sur SHA `13e2edd`; vérifier les nouveaux checks #158 sans leur attribuer les résultats de la tête antérieure. #157 ne doit pas être fusionnée ou retargetée sans audit de pile/CI. Ne rien entreprendre en production ni fusionner sans décisions de Matt.


### Complément MIMT ~23 h 00 EST — CI #158 et Android #156
Contrôle additionnel read-only après la reprise précédente, **sans changer les PR ni main** :
- `main` toujours **`7155646bac4f5b94008ef04c6c7e792b7e83becc`** (GitHub compare `identical`), mobile [`48707574147`](https://github.com/takatakca/mimtcaapp/actions/runs/48707574147) **3/4 SUCCESS** (Android, Amazon, Huawei); iOS Simulator `149722514515` toujours **IN_PROGRESS**; artefact iOS non encore visible. Trois artefacts déjà vérifiés restent valides.
- PR #156 tête **`13e2eddfdfb6db1ab128e9a7f8191d4e9dcca6d9`**, mobile [`48708802559`](https://github.com/takatakca/mimtcaapp/actions/runs/48708802559) désormais **3/4 SUCCESS** : Huawei `149726619941`, Amazon `149726620045`, Android `149726619951` SUCCESS; iOS `149726619683` IN_PROGRESS. Artefact Android `16484674036` (62 516 830 o) maintenant visible, plus Huawei `16485204991` et Amazon `16484004871`. CI et PG sur exact SHA demeurent 2/2 SUCCESS.
- PR #158 head `6f209998a4b1fd05b2c421031aa69846edaf95f3` : CI [`48709961552`](https://github.com/takatakca/mimtcaapp/actions/runs/48709961552) **check + e2e SUCCESS 2/2**; PG [`48709961296`](https://github.com/takatakca/mimtcaapp/actions/runs/48709961296) **postgres-schema SUCCESS, repo-contract-tests IN_PROGRESS**. Ne pas certifier PostgreSQL 2/2 sur cette nouvelle tête avant sa conclusion.
Aucun achat, reset, déconnexion, mot de passe soumis, changement secret, fusion, déploiement ou appel. MIMT toujours NON TERMINÉ ; email « TERMINÉ — MIMT » NON ENVOYÉ.


### Complément de relève MIMT — 10 décembre ~23 h EST — PostgreSQL #158 2/2 et lecture #157
Dernier contrôle avant clôture de cette reprise, en lecture seule :
- **`main` `7155646b`, mobile `48707574147` toujours 3/4 SUCCESS** (Android, Huawei, Amazon réussis), **iOS `149722514515` IN_PROGRESS** à la compilation Xcode Simulator; packaging/artefact en attente. Aucun échec ni résultat final constaté. Ne pas marquer 4/4.
- **PR #156 `13e2eddf...` : mobile `48708802559` 3/4 SUCCESS** (Android, Huawei, Amazon), **iOS `149726619683` IN_PROGRESS** à la même étape `Build for the iPhone simulator`. Aucun artefact iOS ni échec observé. CI et PG sont **2/2 SUCCESS** sur SHA exact.
- **PR #158 tête `6f209998...` : PostgreSQL [`48709961296`](https://github.com/takatakca/mimtcaapp/actions/runs/48709961296) maintenant **2/2 SUCCESS (postgres-schema + repo-contract-tests)**; CI [`48709961552`](https://github.com/takatakca/mimtcaapp/actions/runs/48709961552) reste **2/2 SUCCESS**. PR OPEN/DRAFT, aucune fusion.
- **Revue ciblée non mutante de PR #157** (tête historique `74209e94`) : `apps/mobile/src/lib/pushTapTarget.ts`, `pushTapTarget.test.ts` et `services/push.ts` relus. Le helper accepte un champ legacy `peer` ou un chemin strict `/messages/<peer>` et refuse URL externes/chemins incorrects/encodage invalide dans les tests de branche. **Ceci n'est pas une CI ni un test sur appareil** sur la base actuelle; #157 est toujours DIVERGED par rapport à #156 `13e2edd` (3 ahead/22 behind). Garder les fichiers propres à #157 lors de la future réconciliation, sans force-push, merge, reset ou approbation présumée.
- **Bilan** : MIMT NON TERMINÉ. La production/LIVE, incident #128, O-14 et gestes propriétaires, six preuves 855, restauration réelle, magasins physiques/signés, conformité et consentements restent ouverts. Aucun paiement, appel, achat, envoi externe, fusion ou déploiement; email « TERMINÉ — MIMT » **NON ENVOYÉ**.


## Reprise MIMT — 10 décembre 2026 ~23 h 36 EST — deux runs mobiles 4/4 certifiés

**État : tâche de contrôle CI terminée; MIMT GLOBAL NON TERMINÉ.** Notes précédentes GitHub et Drive relues avant les vérifications. Cette reprise a effectué des lectures et des mises à jour documentaires uniquement.

- **Main courant** : GitHub compare `7155646bac4f5b94008ef04c6c7e792b7e83becc...main` = `identical` (0 ahead, 0 behind), après fusion antérieure #181. CI du même commit [48707574221](https://github.com/takatakca/mimtcaapp/actions/runs/48707574221) : check/e2e **2/2 SUCCESS**. Mobile [48707574147](https://github.com/takatakca/mimtcaapp/actions/runs/48707574147) : **COMPLETED/SUCCESS 4/4**. iOS Simulator job `149722514515` **SUCCESS**, toutes étapes y compris build, empaquetage et upload réussies. Artefacts de run présents et non expirés : iOS `16484704537` (39 228 536 octets), Android APK test `16485138805` (62 516 771), Amazon debug `16484747126` (94 768 471), Huawei debug `16485098472` (94 768 470). Ne pas confondre réussite des builds debug/simulator avec publication en magasin.
- **PR #156** [tête `13e2eddfdfb6db1ab128e9a7f8191d4e9dcca6d9`](https://github.com/takatakca/mimtcaapp/pull/156), OPEN/DRAFT non fusionnée, base `7155646` : mobile [48708802559](https://github.com/takatakca/mimtcaapp/actions/runs/48708802559) désormais **COMPLETED/SUCCESS 4/4**; job iOS `149726619683` **SUCCESS** (Xcode, Expo prebuild, Simulator build, package, artifact upload). Artefacts présents et non expirés : iOS `16486532754` (39 228 629 octets), Android test `16484674036` (62 516 830), Amazon debug `16484004871` (94 768 485), Huawei debug `16485204991` (94 768 498). CI `48708807663` check/e2e 2/2 SUCCESS et PostgreSQL standalone `48708807631` schéma/contrats 2/2 SUCCESS sur ce SHA, établis à la précédente reprise. Aucune relance ou correction iOS nécessaire.
- **Suite sans intervention interdite** : PR #157 est toujours OPEN/DRAFT, head `74209e9403befbcda7d6e97413ea24be6877eeb1`, base historique `5be8dfe1...`; compare avec tête actuelle de #156 = **DIVERGED (3 ahead/22 behind)**. Préserver les changements de routage de notification lors d'une future réconciliation contrôlée; aucune ref déplacée, PR retargetée ni fusion effectuée ici. #158 OPEN/DRAFT, tête `6f209998...`, non fusionnée; derniers CI et PostgreSQL 2/2 SUCCESS sur cette tête, comme consigné auparavant. Issue de production [#128](https://github.com/takatakca/mimtcaapp/issues/128) toujours OPEN.
- **Critères MIMT 100 % non démontrés** : publication **LIVE** du nouveau main `7155646` sur `mimt.ca`, `app.mimt.ca`, `api.mimt.ca` et version exacte/readyz non certifiées; diagnostic Coolify/503 #128 et autorisation O-14, migrations/rollback réels et secrets via canal privé; six preuves réelles de téléphonie 855 sur appel non urgent consenti; restauration réelle; tests sur appareils physiques iOS/Android/Fire/Huawei et notifications/voix en arrière-plan; comptes/signatures App Store, Play, Amazon/Huawei et soumissions; conformité Loi 25/CRTC/9-1-1/O-16 et autorisation **individuelle** de Matt pour chaque PR. Aucune inférence de production à partir des CI.
- **Garde-fous** : aucun merge, déploiement, reset, achat, paiement, mot de passe soumis, déconnexion, appel, secret modifié, migration prod, soumission magasin ni courriel externe par ce fil. Email **« TERMINÉ — MIMT » à takatak@muse.ai NON ENVOYÉ**, puisque MIMT global demeure NON TERMINÉ.

**Relève précise :** les jobs iOS `149722514515` et `149726619683` et les deux workflows mobiles sont **terminés 4/4** — ne pas les relancer ni refaire les trois autres builds. Priorités de lecture futures : tête courante de #157 et réconciliation sûre de sa pile avec #156, sans toucher aux branches ici; diagnostics administrateur #128/LIVE et essais réels seulement après gestes et permissions Matt; conserver #156/#157/#158 non fusionnées sans oui individuel.


## MIMT — 10 décembre 2026 ~23 h 40 EST — PLAN DE RÉCONCILIATION #157 SUR #156 (NON EXÉCUTÉ)

**Objet : PR #157 uniquement, préparation documentaire sans fusion/cherry-pick/rebase/ref déplacée. Projet MIMT NON TERMINÉ.** Relecture préalable confirmée de WORKLOG, AGENT_HANDOFF, TASK_QUEUE, plan GitHub et journal/fiche maître/plan Google Drive. Les deux builds antérieurs restent acquis et ne sont pas rejoués : main `7155646` mobile `48707574147` 4/4 SUCCESS ; PR #156 `13e2edd` mobile `48708802559` 4/4 SUCCESS et CI/PG verts. Ces preuves valent pour leurs SHAs **actuels seulement**, pas pour une future tête de #157.

### 1. Références Git vérifiées
- Repository : `takatakca/mimtcaapp`.
- `main` connu : `7155646bac4f5b94008ef04c6c7e792b7e83becc` (fusion #181, historique).
- PR #156 : `OPEN/DRAFT`, tête `13e2eddfdfb6db1ab128e9a7f8191d4e9dcca6d9`, base `main` à `7155646...`, 4 commits en avance et aucun en retard du main. PR #156 inclut les émetteurs serveur FCM/APNs et tests ; NE PAS supprimer ce code.
- PR #157 : `OPEN/DRAFT`, tête `74209e9403befbcda7d6e97413ea24be6877eeb1`, base PR obsolète `5be8dfe1db074f9e87507cd9fceb8394bb58daec`.
- Ancêtre commun exact de #156 actuelle et #157 = `5be8dfe1db074f9e87507cd9fceb8394bb58daec` ; `compare(13e2edd...74209e94)` = **DIVERGED, #157 3 ahead / 22 behind**. `compare(5be8...74209e94)` = 3 ahead, 0 behind ; `compare(5be8...13e2edd)` = 22 ahead, 0 behind.
- La tête HISTORIQUE #157 avait CI `48676544711` SUCCESS et mobile `48676544706` SUCCESS. Elles ne certifient **pas** la future tête réconciliée.

### 2. Fichier par fichier — delta propre à #157 (ancêtre commun → 74209e94)

| Fichier | Modification à conserver | Prévision de réconciliation / risque |
| --- | --- | --- |
| `apps/mobile/src/lib/pushTapTarget.ts` | **AJOUT +21 lignes**, helper `peerFromPushData` : accepte `peer` legacy ou URL serveur `/messages/<pair-encodé>`; décode et refuse les URL non conformes. Blob #157 `07b1af2d...`. | **Pas de conflit add/add attendu** : fichier absent de #156 actuelle (404). Rejouer intégralement, ne pas altérer le contrat `peer` / `url`. |
| `apps/mobile/src/lib/pushTapTarget.test.ts` | **AJOUT +23 lignes** : cas `@alice`, numéro E.164, priorité au legacy `peer`, chemin externe/invalide, encodage malformé, type/longueur hors bornes. Blob #157 `bd24bb34...`. | **Pas de conflit add/add attendu** : absent de #156 (404). Conserver ses tests exacts, compléter après réconciliation par essai de navigation au toucher. |
| `apps/mobile/src/services/push.ts` | **MODIFIÉ +4/-3**, import `peerFromPushData`, remplacement de `data?.peer` par ce helper dans `addNotificationTapListener`, commentaire mis à jour. Blob #157 `fd15c1c2...`. | **Aucun chevauchement fonctionnel attendu** : blob du fichier au merge-base ET sur #156 actuelle identique `30043c5d1de6a75265692454d53512d20da1a81a`. Conserver `registerForMessagePush`, routage `fcm/apns/hms/adm`, les garde-fous pour Twilio Voice et le gestionnaire Expo. |
| `WORKLOG.md` | **MODIFIÉ +2 lignes**, témoignages #157 ajoutés au début (incl. branche `claude/push-tap-routing-20261210`). | Les deux branches modifient le journal, mais les 2 lignes #157 s'ajoutent **avant** les lignes #156 ; #156 a ajouté des notes Fongo ailleurs après ses premières entrées. **Risque de conflit Git textuel faible, risque de doublon/ordre réel**. Préserver toutes les lignes et contextualiser les SHAs historiques. |
| `docs/AGENT_HANDOFF.md` | **MODIFIÉ +4 lignes**, section « Nº 157, notifications mobiles » en tête. | #156 conserve le titre historique « Base de revue nº 156 » en tête mais ajoute d'autres sections plus bas ; insertion #157 en amont, **chevauchement de fichier sans modification antagoniste démontrée**. Vérifier si Git annonce un conflit de hunk ; ne supprimer aucune relève #156/#181. La phrase « #156 à 5be8dfe1 » est historique et **n'est plus la base actuelle** : ajouter une correction datée après replay. |
| `docs/TASK_QUEUE.md` | **MODIFIÉ +4 lignes**, section nº 157 en tête. | Même stratégie que HANDOFF : préserver sections #156 et ajouts récents de #181 ; vérifier ordre et doublons. Marquer la référence `5be8dfe1` comme ancienne et la remplacer dans **la nouvelle consigne active** par `13e2eddf...`. |

**Constat de conflit :** aucune modification concurrente du même code mobile relevée ; les trois fichiers de notes sont communs mais les hunks repérés sont des insertions à des positions distinctes. Git pourrait les intégrer automatiquement ; seul un essai de fusion/cherry-pick dans un espace Git autorisé pourra confirmer `0 conflit` sur le graphe complet. Ne pas qualifier un conflit de certain sans ce test. Le principal risque avéré est **documentaire/sémantique** (SHA de pile obsolète, notes éventuellement dupliquées). #157 ne porte aucune migration SQL ni modification directe de l'API.

### 3. Contrat end-to-end à préserver après réconciliation
- Sur #156, `apps/api/src/services/webPush.ts` construit `url: "/messages/" + encodeURIComponent(from)` pour `message_received` si `from` existe. `apps/api/src/services/nativePush.ts` transmet `p.url`.
- Le nouveau helper #157 décode le `url` et `apps/mobile/app/_layout.tsx` (sur #156) ouvre `/thread/${encodeURIComponent(peer)}` via `addNotificationTapListener`.
- **À tester sur nouveau SHA** : route @handle, E.164, champ legacy `peer`, lien invalide/externe, encodage invalide, source sans `from` (URL `/messages` : actuellement aucun `peer` résolu, donc aucun thread ouvert), absence de double alerte `incoming_call` (Twilio Voice garde l'invitation vocale), état déconnecté et notifications d'appareil fermé. Les essais sur appareils et les fournisseurs réels restent propriétaires, non réalisables en CI seule.

### 4. Procédure à exécuter UNIQUEMENT après autorisation sur l'opération de branche
1. **Ne pas toucher à l'ancienne PR #157, ne pas force-push.** Revalider avant toute action les deux SHA, leur base et `git merge-base`. Si l'une des têtes a changé, recalculer les deux comparaisons et arrêter ce plan périmé.
2. Dans un environnement Git authentifié et autorisé, **créer une branche candidate distincte** démarrant sur la tête actuelle #156 `13e2eddf...`, sans changer `main`, #156 ni #157.
3. Identifier précisément les **trois commits originaux** de #157 dans l'ordre : `git rev-list --reverse 5be8dfe1db074f9e87507cd9fceb8394bb58daec..74209e9403befbcda7d6e97413ea24be6877eeb1`. Rejouer cette liste dans la branche candidate par `git cherry-pick -x` **seulement si autorisé** ; conserver les auteurs, motifs et changements, sans simuler un rebase par remplacement des fichiers.
4. Si Git signale un conflit : appliquer le patch des **trois fichiers mobiles** de #157 sur l'arbre de #156 sans écraser le serveur FCM/APNs ni les migrations 0039/0040 ; réunir les ajouts chronologiques de **WORKLOG, AGENT_HANDOFF, TASK_QUEUE** en gardant l'historique des deux branches. Ajouter une note courante explicitant la nouvelle base et la revue des secrets/schéma. Ne jamais utiliser `git reset --hard`, `git push --force` ou suppression de commits.
5. Contrôler `git diff --check`, `git merge-base --is-ancestor <nouvelle-156> HEAD`, `git range-diff <ancien-ancêtre>..<ancienne-157> <nouvelle-156>..<candidate>`, et le diff exact `git diff --name-status <nouvelle-156>..HEAD` : **les six fichiers ci-dessus**, plus toute nouvelle note de certification explicitement identifiée, et aucun fichier API/migration altéré ou perdu.
6. **Recertifier le SHA CANDIDAT**, pas les anciens : install figée, compilation TypeScript mobile + partagé, `pushTapTarget.test.ts` et suites mobiles, CI `check` + `e2e`, vérification des contrats PostgreSQL/standalone (sans base réelle), workflow mobile Android + iOS Simulator + Amazon + Huawei **4/4 SUCCESS** avec quatre artefacts. Comparer l'émetteur `url` du serveur à la navigation de l'application. Conserver tests anti double-notification et exception `incoming_call`. Aucun envoi push réel sans autorisation.
7. Seulement après contrôles, demander à Matt un **OUI individuel pour #156**, puis un **OUI individuel pour la candidature #157** (ou nouvelle PR explicitement validée). Ne pas considérer la CI verte comme une autorisation. Toute fusion de #156 pourrait changer `main`, donc refaire la comparaison avant l'intégration de #157. Aucun déploiement API sans O-14, validation Coolify, contrôle migrations et rollback par le propriétaire.

**Décision / blocage présent** : cette relève **s'arrête AVANT création de branche candidate, cherry-pick, modification de #157, retarget, fusion ou déploiement** : aucun accord explicite trouvé ici pour réconcilier/fusionner des branches et les notes imposent l'accord individuel de Matt. Plan établi avec sources et fichiers exacts; **replay NON EFFECTUÉ, CI candidate NON EFFECTUÉE, #157 toujours OPEN/DRAFT**. MIMT global NON TERMINÉ : LIVE du nouveau main non certifié, issue #128 Coolify/503 ouverte, O-14, six preuves 855 consenties, restauration réelle, essais appareils et signatures magasins, Loi 25/CRTC/9-1-1/O-16 et accords propriétaire manquants. Aucun reset, mot de passe, déconnexion, achat, paiement, appel ou communication externe; courriel « TERMINÉ — MIMT » NON ENVOYÉ.

