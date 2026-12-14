## MIMT — preuve LIVE + audit API d'annulation actualisés — 14 décembre 2026, 18:17 UTC

**Main exact :** `1cbdef3902c1a21004d92962f4171579007b37c4`; aucun changement sur main.

### Production — sonde publique GET-only #49353308429, attempt 4
Job `live-release-probe` #151898107594, résultat horodaté `2026-12-14T18:17:32.889Z` :
- `mimt.ca` HTTP 200, SHA `685b527c2862afc380aedd8150d92b33f2a5b00a` — stale;
- `app.mimt.ca` HTTP 200, SHA `d9d078014527aa9c1ac0c159c63fc2882ea6e62c` — stale;
- `api.mimt.ca` HTTP 200, build `d9d078014527` — stale;
- `api.mimt.ca/healthz` HTTP 200, `ok`.
Résultat : **0/3 SHA exact-main**. Le run #49353308429 reste COMPLETED/SUCCESS 3/3 jobs parce que live probe est non bloquant; son résultat d'évidence est FAIL pour les trois SHA. Il ne faut pas confondre succès du workflow avec réussite de la publication.

### Audit Coolify des annulations — résultats exacts, aucun secret
- Classifier GET-only #49358082449 SUCCESS sur PR #215 HEAD `dabcc0306c256ec3575737eeb1441d929943c58f`; 8 tests hermétiques ont PASS (dont corrélation API audit, sanitisation et `actor_token_match`).
- 40 événements d'audit lus, 4 lignes reliées aux deux deployments web annulés par `resource_uuid` (les UUID eux-mêmes ne sont jamais émis) : 16:08:13Z `api.deployment.cancelled` + `ui.deployment.cancelled`, et 17:14:20Z la même paire. Quatre événements `actor_type=api_token`.
- `actor_token_match=unavailable` sur toutes les lignes : champ `actor_token_id` absent/masqué dans la réponse du jeton actuel. Les permissions Coolify exigent `read:sensitive`/root pour ces champs. Donc : **action d'annulation exécutée via un jeton API**, mais le jeton/personne précis ne peut pas être identifié avec le scope actuel. Les paires API/UI peuvent représenter le double audit d'une seule action, pas deux actions séparées.
- La route API Coolify `/deployments/{uuid}/cancel` écrit `api.deployment.cancelled` et peut aussi écrire le doublon UI; l'audit prouve l'annulation par jeton, pas le responsable. Ne pas élargir le secret et ne pas publier identité/email/IP/metadata.

### Coolify / états et CI
- Version Coolify `4.7.10`; VPS1 reachable/usable, role `both`, concurrency 1, timeout 3600 s, queue 25, no high-disk warning; metrics GET HTTP 404 (aucune mesure CPU/RAM/disque). Les journaux non exposés ne sont pas prouvés vides.
- PR #215 HEAD `dabcc0306c256ec3575737eeb1441d929943c58f`: classifier #49358082449 SUCCESS; CI #49358104160 en cours (`check`/`e2e`). PR OPEN/DRAFT/unmerged.
- PR #211 HEAD `704092324fc0ff30bc225d24f1911ca5c4de57bb`: run #49353308429 attempt 4 SUCCESS 3/3, dont live probe; preuve publique ci-dessus demeure stale. PR OPEN/DRAFT/unmerged.
- PR #206 documentation HEAD en cours de validation; aucune fusion et aucun changement production.
- Incidents : #214 CLOSED (health/readiness API rétablies); #128 OPEN (versions public exact-main non convergées).
- Google Drive `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; aucune lecture/écriture de Drive disponible. La dernière lecture rapportée antérieurement vers 17:12 UTC n'est pas revalidée dans cette session.

**Verdict : NO-GO 100 % LIVE.** Prochaine action de résolution : administrateur/owner Coolify consulte les Audit Events avec `read:sensitive`/root pour identifier le jeton responsable, puis vérifie les logs/étapes worker/build-helper et le déclencheur exact avant de décider d'une récupération unique. Aucun nouveau deploy/restart/rollback sans ces éléments. Après résolution, aligner les trois versions puis obtenir 3/3 SHA exacts, HTTP 200 et readiness stable T0/T+5/T+15.

Aucun email, message externe, appel, SMS/OTP, achat, paiement, reset, logout, secret, merge, deploy, restart ou rollback effectué.

---
## MIMT — corrélation du journal d'audit Coolify — 14 décembre 2026, 18:16 UTC

**Main** toujours `1cbdef3902c1a21004d92962f4171579007b37c4`; aucun changement production.

- Classificateur read-only #49358082449 SUCCESS sur PR #215 HEAD `dabcc0306c256ec3575737eeb1441d929943c58f`; tests hermétiques 8/8 PASS (GET-only, redaction, comparaison token id). CI exacte #49358104160 encore IN_PROGRESS au dernier point (jobs check/e2e).
- Lecture GET `GET /api/v1/audit-events?per_page=100&page=1&action=cancelled&source=all`, 40 événements parcourus, 4 correspondances exactes sur les resource_uuid des deux déploiements web annulés :
  - 16:08:13 UTC : `api.deployment.cancelled` (source api) et `ui.deployment.cancelled` (source ui), tous deux `actor_type=api_token`.
  - 17:14:20 UTC : mêmes deux événements, même type d'acteur.
- Conclusion prouvée : les deux déploiements web ont été annulés par une action enregistrée sous un acteur jeton API. Cela réduit le problème à une action d'annulation utilisant un jeton API; cela n'identifie ni le détenteur ni le jeton exact.
- `actor_token_match=unavailable` sur les quatre événements : `actor_token_id` est masqué dans la réponse de l'audit avec le scope du jeton actuel. Coolify exige `read:sensitive`/root pour exposer ces champs. On ne doit ni élargir le secret courant ni publier l'identité / nom / IP / métadonnées. Pour déterminer l'identité, un administrateur/owner doit lire le détail dans l'écran Audit Events avec autorisation appropriée.
- Le endpoint API Coolify `POST /deployments/{uuid}/cancel` enregistre `api.deployment.cancelled` et fait aussi écrire un événement `ui.deployment.cancelled`; le doublon observé n'indique donc pas nécessairement deux annulations distinctes. L'API a aussi `cancel_previous` mais les requêtes actuelles du script ne le passent pas (défaut `none`).
- Coolify version 4.7.10; server reachable/usable, rôle both, build concurrence 1, timeout 3600 s, metrics endpoint HTTP 404. Les logs déploiement non exposés ne sont pas la preuve de logs serveur vides.
- Public : dernière sonde confirmée 18:07:16 UTC : vitrine `685b527c...`, app `d9d07801...`, API `d9d078014527` (toutes périmées); healthz HTTP 200. Résultat 0/3 exact-main; sondage GET-only suivant en cours.

**Décision :** NO-GO 100 % LIVE. Ne pas déclencher une autre récupération tant que l'événement d'audit/acteur n'est pas examiné par un administrateur et que la raison d'annulation du worker/build helper n'est pas comprise. Aucun accès `read:sensitive` n'est demandé ou créé par cette session.

---
## MIMT — précision sur les journaux Coolify et permissions — 14 décembre 2026, ~18 h 06 UTC

La classification Coolify indique `log_size=empty`, mais cette donnée décrit uniquement le champ `logs` exposé à l'intégration actuelle. La documentation officielle Coolify précise que `read` masque les valeurs sensibles et que les logs API nécessitent `read:sensitive` ou `root`; les jetons limités doivent conserver le moindre privilège. Il ne faut donc pas affirmer que le journal de build est réellement vide : il peut être absent/expurgé pour le jeton actuel.

Prochaine preuve sûre : consultation par un administrateur dans la page Deployment Logs de Coolify, ou par une intégration administrateur explicitement autorisée, avec permission `read:sensitive` et accès limité au projet MIMT. Ne pas modifier/élargir le jeton existant depuis cette session, ne jamais publier de ligne brute ni de valeur sensible. La cause/acteur des annulations API reste inconnue.

Coolify vérifié 4.7.10; metrics endpoint GET retourne HTTP 404; VPS1 rôle both, donc aucun CPU/RAM/disque mesuré. Le dernier /readyz API passe mais le SHA build reste d9d078014527, et site/app/API restent 0/3 exact-main. Verdict NO-GO inchangé.

---
## MIMT — version Coolify confirmée et limite métriques — 14 décembre 2026, 18 h 02 UTC

**Main inchangé :** `1cbdef3902c1a21004d92962f4171579007b37c4`.

- PR #215 classifier read-only, HEAD `e1625f3137c995919f0ae0f39f1743bb05dbdc4c` : workflow classifier #49355028071 SUCCESS; CI exacte #49355045404 SUCCESS 2/2 (`check`, `e2e`). PR #215 reste OPEN/DRAFT/non fusionnée.
- Nouvelle lecture GET-only Coolify : `GET /api/v1/version` retourne `4.7.10`. Le champ est maintenant ajouté au classificateur avec validation de format et sans exposer URL/jeton/configuration.
- VPS1 : reachable=true, usable=true, rôle `both`, concurrent_builds=1, deployment_timeout=3600 s, queue limit=25, high_disk_warning=false, Sentinel/metrics enabled.
- `GET /servers/{uuid}/metrics?minutes=10&types=cpu,memory,disk` retourne HTTP 404 sur Coolify 4.7.10. Les chartes serveur documentées nécessitent une version ultérieure/éligible et le rôle `both` peut exclure les métriques dédiées; il n'y a donc aucune mesure CPU/RAM/disque disponible dans ce run. Ne pas interpréter le 404 comme une surcharge disque ou un incident matériel.
- Derniers déploiements `mimt-web` : deux états terminal `cancelled`, tous deux `source=api`, durées respectives 1899 s et 6387 s; aucun process/image courant, queue `not-listed`, logs vides et 0 catégorie de cause. Le code de récupération principal POST `/deploy?uuid=...&force=false` n'inclut pas `cancel_previous`. Les notes officielles indiquent que l'auto-annulation par défaut vise surtout les anciens déploiements webhook en file; les déploiements API/manuels ne sont pas annulés par défaut. Cela ne prouve pas le chemin d'annulation : un autre appel/API action ou une raison d'infrastructure reste possible. Motif et acteur exacts non disponibles.
- Public LIVE : dernière sonde 17:56:45 UTC toujours 0/3 SHA exact-main : vitrine `685b527c...`, portail `d9d07801...`, API `d9d078014527`. À ce point, `/healthz` et `/readyz` répondent HTTP 200 et API readiness valide `db=up`, `schema=current`, `twilio=true`, `stripe=true`, mais sur une ancienne révision. Issue #214 CLOSED (disponibilité rétablie), #128 OPEN (convergence release non terminée).
- Verdict : **NO-GO 100 % LIVE**. Aucune autre récupération/redeploy/restart/rollback sans premier log/événement d'annulation et worker/build-helper/Docker state. Étape opérateur : ouvrir Coolify/VPS1 et obtenir l'événement d'annulation, logs premier build step, état worker/build helper, Docker queue, API request audit; ensuite autoriser un seul recovery web, puis versions app/API via leurs canaux canoniques et vérifier HTTP 200 + SHA exact 3/3 à T0/T+5/T+15.
- Google Drive reste `DISABLED_BY_ADMIN / NOT_AVAILABLE / installed=false`; une relève antérieure consigne la dernière confirmation readback du master/journal à 17:12 UTC. Aucun nouvel accès Drive possible dans cette session, donc pas de nouvel append ni readback revendiqué.
- Aucun courriel, envoi externe, appel/SMS/OTP, achat/paiement, secret, reset/logout, merge, déploiement, redémarrage ou rollback effectué.

---
## MIMT — contrôle LIVE et hébergement frais — 14 décembre 2026, 07 h 43 HNE (12 h 43 UTC)

**Périmètre :** relecture de workflows manuels GET-only sur le main exact et mise à jour documentaire. Aucun déploiement, redémarrage, rollback, merge, achat, paiement, courriel, appel, SMS/OTP, reset ou déconnexion.

### Référence et CI
- Dépôt public takatakca/mimtcaapp; main=1cbdef3902c1a21004d92962f4171579007b37c4, confirmé par git/ref/heads/main et les trois workflows.
- CI push main #49197169785 SUCCESS.
- PR documentaire #206 : HEAD 1774b265f4bdef0eeff19195a7d89dd9337a4650, CI #49288275586 SUCCESS 2/2 (check et e2e). PR ouverte/DRAFT; changements isolés sur sa branche, aucun changement sur main.
- Déploiement automatique site #49288819076 (12:42:47 UTC) et runs #49288296887/#49288034008 : SKIPPED. Aucun déploiement n'a été déclenché par ce contrôle.

### Preuve publique exacte — 12:41:33 UTC
Le workflow manuel GET-only Verify MIMT live release SHAs #49288580645 (run 86; job 151649718390) a vérifié quatre cibles contre le SHA attendu 1cbdef3902c1a21004d92962f4171579007b37c4 :
- https://mimt.ca/mimt-release.json : HTTP 200, SHA servi 685b527c2862afc380aedd8150d92b33f2a5b00a — ancien.
- https://app.mimt.ca/mimt-release.json : HTTP 200, SHA servi d9d078014527aa9c1ac0c159c63fc2882ea6e62c — ancien.
- https://api.mimt.ca/readyz : HTTP 503, réponse HTML, readiness inconnue, aucun champ DB/schema lisible.
- https://api.mimt.ca/healthz : HTTP 503, réponse HTML, liveness non confirmée.
- Résultat : 0/3 surfaces certifiées sur le SHA main; les trois surfaces échouent à la vérification release (les deux manifests sont lisibles, mais périmés; l'API renvoie 503).

### Disponibilité — vérification distincte
- Uptime manuel #49288576905 (run 211; 12:41:24–12:42:15 UTC) : mimt.ca UP, app.mimt.ca UP, api.mimt.ca DOWN après trois réponses HTTP 503.
- Le code check_api() appelle /healthz puis /readyz avec &&; les trois réponses 503 du journal font échouer /healthz et court-circuitent donc l'appel /readyz dans CE contrôle uptime. Le vérificateur de release ci-dessus, lui, a testé séparément les deux routes et obtenu HTTP 503 pour chacune. La base, le registre de migrations et le proxy ne sont donc pas diagnostiqués par ces réponses HTML.

### Contrôle Coolify — échec sans preuve d'authentification refusée
- Workflow manuel hébergement lecture seule #49288585076 (run 2; 12:41:27–12:42:37 UTC) : tests hors ligne du script 5/5 PASS, puis résultat unavailable pour mimt.ca, app.mimt.ca et api.mimt.ca; job en FAILURE. Aucun statut HTTP de Coolify n'est exposé par le journal.
- Lecture du code exécuté : les UUID web/app facultatifs sont vides et le script tente leur découverte via GET /api/v1/resources; COOLIFY_API_UUID est configuré (masqué) et le script tente GET /api/v1/applications/{UUID} pour l'API. Les trois résultats restent unavailable. Les journaux ne montrent pas de 401/403 et ne démontrent donc pas un jeton invalide; ils ne révèlent pas la cause réseau/timeout exacte. Ne pas interpréter les UUID web/app vides comme une erreur en soi : l'auto-découverte est prévue.
- Aucun accès au tableau Coolify privé, aux files de build, aux conteneurs/images/digests, aux logs non expurgés ou aux métriques VPS1 n'est disponible dans le contexte actuel.

### PR, notes et suite
- PR #210 (conditionner le maintien de 10 minutes à la disponibilité) : HEAD d855771ffb48b663700c4ef73db0f9f89e88b46a, ouverte/DRAFT/non fusionnée. Le texte public peut donc rester non conditionnel tant que cette correction n'est pas intégrée et publiée.
- PR #211 (HTTP 200 strict pour les preuves release) : HEAD 6ca2cb02f47b509361fa5b9aad7f9b3e2d150701, CI #49287579376 SUCCESS, ouverte/DRAFT/non fusionnée. La correction n'est pas encore sur main.
- Google Drive : DISABLED_BY_ADMIN, NOT_AVAILABLE, installed=false; ni fiche maître ni journal Drive ne sont accessibles en lecture/écriture. Aucun changement Drive n'est revendiqué.
- Prochaine étape sûre : inspecter Coolify via une session opérateur autorisée en lecture seule; relever les ressources, identifiants, déploiements, files, commits/digests, logs expurgés, proxy/TLS et métriques VPS1. Obtenir ensuite des requêtes GET séparées sur /healthz et /readyz, puis déterminer la correction minimale. Pas de rerun/redeploy/restart/rollback à l'aveugle. Après diagnostic et autorisation distincte, exiger HTTP 200 et SHA exact main sur les trois surfaces, stable à T0/T+5/T+15.
- Verdict : NON TERMINÉ — pas de certification 100 % LIVE. Incidents #128 et #205 restent ouverts; O-14/API, SMTP privé (sans envoi), Twilio/Verify et preuves téléphonie consenties, restauration réelle hors hôte, signatures/QA physiques/stores et conformité Loi 25/CRTC/9-1-1 restent ouverts. Jamais de test 9-1-1.

---
## MIMT — relève vérifiée — 14 décembre 2026, 07 h 36 HNE

**Périmètre :** diagnostic GET/lecture seule et mise à jour documentaire sur la branche PR #206. Aucun push sur `main`, aucun rerun/dispatch, aucun merge, déploiement, redémarrage, rollback, appel, message, courriel, paiement, achat, reset ou déconnexion.

### Déploiement vitrine — cause établie pour le run #49197494719
- Dépôt `takatakca/mimtcaapp`; `main=1cbdef3902c1a21004d92962f4171579007b37c4`; CI push #49197169785 SUCCESS (check + e2e, 2/2).
- Auto deploy #49197494719 : `release-candidate` SUCCESS, `confirm-website` FAILURE. Le job 151346910727 a terminé les 120/120 sondes; chaque relevé indiquait que `mimt.ca` servait encore `685b527c2862afc380aedd8150d92b33f2a5b00a`, au lieu du SHA attendu `1cbdef3902c1a21004d92962f4171579007b37c4`. Le contrôle de version final a donc échoué; ce n'est pas une simple absence de contenu dans le lecteur.
- Dans l'étape de récupération, `COOLIFY_URL` et `COOLIFY_TOKEN` étaient fournis au job (valeurs masquées); `COOLIFY_WEB_UUID` était vide. À 02:18:49.888 UTC, le script s'est arrêté sur `The operation was aborted due to timeout`, correspondant au délai d'attente de 18 secondes de ses lectures Coolify. Le code devait découvrir la ressource via l'index des applications/ressources. Les journaux n'identifient pas l'URL exacte de la requête expirée; ils ne montrent ni HTTP 401 ni HTTP 403 et ne prouvent donc pas un jeton invalide. La récupération n'a pas confirmé de nouveau déploiement. Le workflow a continué, puis les 120 vérifications publiques ont confirmé l'ancien SHA.
- Le run #49196253547 visait le SHA antérieur `dfb36dad...`; il s'est arrêté lorsque `main` a avancé. Son statut de workflow SUCCESS n'est pas une preuve que ce SHA ait été servi.

### Disponibilité et vérification publique
- Dernier workflow Uptime planifié retrouvé : #49214880197, 04:48:39 UTC le 14 décembre. Il a relevé `mimt.ca` et `app.mimt.ca` UP, puis trois réponses HTTP 503 sur le contrôle combiné de `api.mimt.ca`; l'incident #205 reste OPEN. Aucun run planifié plus récent n'a été retrouvé à 12:36 UTC.
- La description « base de données en ligne » dans le texte de l'incident est statique. Le moniteur de ce run faisait `/healthz` puis `/readyz` avec `&&`; son journal ne révèle pas laquelle des deux routes a renvoyé 503. L'état PostgreSQL, le schéma, le proxy et la cause racine de l'API demeurent NON VÉRIFIÉS.
- Lecture Web du jour : la page d'accueil `https://mimt.ca/` est lisible; elle affiche encore la réservation « 10 minutes » sans condition explicite de disponibilité. `https://app.mimt.ca/` expose le titre « MIMT Web » mais aucune ligne lisible. Les deux manifestes `/mimt-release.json` et les endpoints `/healthz` et `/readyz` ne sont pas accessibles à cet outil. Les sondes depuis le runtime de cette session échouent à la résolution DNS (curl exit 6 / HTTP 000); ce résultat local n'établit pas une panne DNS mondiale. Aucun SHA actuel n'est certifié sur les trois surfaces : 0/3 preuves valides.
- PR #210 corrige la promesse de réservation conditionnelle; son HEAD `d855771ffb48b663700c4ef73db0f9f89e88b46a` a CI #49236108071 SUCCESS, mais la PR reste DRAFT/non fusionnée/non déployée. La page actuelle n'est donc pas corrigée par cette PR.
- PR #211 corrige la condition HTTP du vérificateur (exiger exactement 200 au lieu de `response.ok`). Le HEAD courant au dernier contrôle est `6ca2cb02f47b509361fa5b9aad7f9b3e2d150701`; CI #49287579376 IN_PROGRESS. Un ancêtre de code `0c0a9364...` avait CI #49232319733 SUCCESS, mais cette preuve ne remplace pas la CI de la tête courante. PR #211 reste DRAFT/non fusionnée.

### Notes et décision
- Google Drive a été recherché de nouveau dans le catalogue d'intégrations : `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed=false`. La fiche maître et le journal Drive ne peuvent pas être lus ou modifiés depuis cette session; aucune synchronisation Drive n'est revendiquée.
- **Option réversible retenue :** ne pas relancer le déploiement et ne pas redémarrer/rollback les conteneurs. L'API Coolify de lecture a expiré et l'image/queue/logs/proxy du serveur ne sont pas inspectés. Une nouvelle tentative aveugle peut empiler un build, redéployer le mauvais commit ou masquer l'état du service.
- **Prochaine action opérateur précise :** ouvrir Coolify dans le contexte navigateur d'origine, en lecture seule; relever pour `mimt-web`, `mimt-app`, `mimt-api` le dépôt/branche/SHA, l'image/digest, l'état de build/queue, les logs expurgés, le domaine/proxy/TLS et les métriques VPS1. Séparer ensuite les GET `/healthz` et `/readyz` et relever uniquement les champs DB/schema non sensibles. Aucun workflow-dispatch n'est exposé par le connecteur actuel; les workflows existants `mimt-host-status.yml` et `verify-live-shas.yml` doivent être lancés par un opérateur autorisé depuis GitHub sur `main`.
- Après diagnostic et autorisation distincte de récupération : vérifier les SHA exacts de `main` sur vitrine, portail et API; exiger HTTP 200 et stabilité à T0/T+5/T+15. Garder #128 et #205 ouverts jusque-là.
- Autres gates toujours ouverts : publication API O-14 et configuration SMTP privée (sans envoi), Twilio/Verify Canada/Voice et six preuves corrélées d'un appel non urgent uniquement sur autorisation expresse, restauration PostgreSQL réelle hors hôte, signature et QA sur appareils physiques, push arrière-plan et magasins, Loi 25/ÉFVP, CRTC et 9-1-1. Jamais de test 9-1-1.
- Verdict : **NON TERMINÉ — 100 % LIVE non démontré**. `inntime.ca` et Délices d'Aden restent hors périmètre.

---

## MIMT — gestes propriétaire / opérateur — 14 décembre 2026, 00 h 25 HNE

1. **P0 Coolify, lecture seule :** ouvrir le contexte navigateur d'origine et relever les ressources mimt-api, mimt-web et mimt-app : état, dépôt/branche/SHA, image/digest, file/builds, logs expurgés, proxy/TLS/503, ressources VPS1, DB/schema, sauvegarde et rollback. Ne pas redémarrer, déployer ni restaurer.
2. **API #205 :** fournir les résultats distincts GET /healthz et /readyz (HTTP + champs DB/schema) et identifier la cause du 503. L'incident reste OPEN; le texte « base de données en ligne » est statique.
3. **O-14 :** décider explicitement si l'API doit être publiée; configurer les variables SMTP privées dans le coffre Coolify si approuvé. Ne jamais mettre de valeurs dans GitHub/Drive/chat; aucun email ne sera envoyé dans cette tâche.
4. **Twilio :** session admin pour diagnostic complet du partenaire (ligne, état, webhook, route, groupe et membres consentants), Verify Canada/Voice; six preuves corrélées uniquement lors d'un appel non urgent expressément autorisé. Jamais 9-1-1.
5. **Sauvegarde :** fournir un accès sécurisé à une sauvegarde réelle hors hôte et à un environnement isolé pour restauration de preuve. Le drill synthétique n'est pas une restauration réelle.
6. **Mobile/stores :** comptes, identité, clés de signature, QA sur appareils physiques, push et fiches; aucune soumission sans approbation explicite.
7. **Conformité :** fermer Loi 25/ÉFVP, CRTC et avis/limites 9-1-1 avant lancement.

État courant : main `1cbdef3902c1a21004d92962f4171579007b37c4`; PR #204 OPEN/DRAFT (CI 2/2, mobile 15 SUCCESS, aucun publish signé); #205 OPEN (API 503); dernier uptime 2/3 UP, SHA runtime 0/3 certifié. MIMT NON TERMINÉ À 100 % LIVE.

Aucun secret, email, appel, SMS/OTP, paiement, achat, reset, déconnexion, déploiement, fusion ou action inntime.ca dans cette passe.

## Actions propriétaire restantes — état relu 2026-12-12 ~08:5x EST

- `main` = `7c1ab8253e791868e569edc2036def81c05992f7`; CI main run 48897822304 SUCCESS.
- Verify MIMT live release SHAs #78 / run 48911104476 = SUCCESS : mimt.ca + app.mimt.ca sur le SHA complet, api.mimt.ca sur le préfixe `7c1ab8253e79`, /healthz ok; preuve 3/3 datée, aucun appel.
- Uptime #207 / run 48953687615 = SUCCESS : mimt.ca, app.mimt.ca, api.mimt.ca UP; services down = 0. Aucun nouveau Deploy observé lors de la revalidation 2026-12-12 ~08:41 EST.
- PR #189 = OPEN/DRAFT/mergeable, HEAD `8e1370948c9e39d24a2c6498f1c19c13b10db045`; CI #770 / 48958812485 SUCCESS (check+e2e, Huawei 5/5) et Mobile #246 / 48958812569 SUCCESS (Android, iOS Simulator, Amazon, Huawei). Builds test/debug seulement : aucune signature/store, QA physique ou push opérateur certifiés.
- PR #190 reste une branche documentaire DRAFT isolée; aucune fusion/rebase/déploiement autorisés implicitement par cette mise à jour.
- Issue #128 reste OPEN : les gates Matt/propriétaire (Twilio console/diagnostic `issues: []`, appel réel non urgent explicitement autorisé + six preuves, SMTP/Coolify privé, restauration hors-hôte, appareils/stores, Loi 25/CRTC/9-1-1) restent ouverts.
- Google Drive est de nouveau accessible dans cette session sans reconnexion; fiche maîtresse et journal MIMT ont été relus.

### À faire uniquement par Matt / propriétaire / opérateur autorisé
1. Décider du sort de #189 et #190; avant toute fusion, revalider tête exacte, base et CI.
2. Vérifier en privé la configuration SMTP/Coolify requise sans exposer de valeur et sans envoyer de courriel sous l'ordre actuel.
3. Vérifier la console Twilio du +1 855 328-6228 et le diagnostic admin `issues: []`; aucun appel réel sans autorisation explicite. Ne jamais tester 9-1-1.
4. Si autorisé, réaliser un seul appel non urgent et recueillir les six preuves corrélées jusqu'à la facturation.
5. Fermer les gates appareils/push, signatures et stores, restauration hors-hôte et conformité Loi 25/CRTC/9-1-1.

---

# Owner actions — mimt.ca · app.mimt.ca · api.mimt.ca

Updated 2026-10-29. Hands-on checklist for the hosting move (MochaHost → Coolify). The main file for all sites is in Google Drive › 00 — Opérations TAKATAK: “2026-10-29 — TAKATAK hosting (MochaHost → Coolify) — MAIN FILE — OWNER and CLAUDE actions”. Item numbers are the same everywhere. This repository is public: no secret values and no hosting-account details are written here, only key names, settings and steps; account-level steps are in the private Drive main file.

**Labels**

- 🔧 OWNER — you do it by hand (accounts, keys, payments, approvals, merges, WHM)
- 🤖 CLAUDE — the agent does it; usually waits for an OWNER item
- ✅ DONE — finished and verified

## Where this site runs

- mimt.ca, www and app.mimt.ca — Coolify vps1 (apps `mimt-web`, `mimt-app`), auto-deploy from `main`; the website workflow confirms the live commit via /mimt-release.json
- api.mimt.ca — Coolify vps1, auto-deploy **off** on purpose (O-14 / C-11)
- DNS zone mimt.ca is in the main MochaHost account; mail stays at MochaHost

## 🔧 OWNER — manual work

### O-01 · 🔧 OWNER · ⬜ TO DO — Merge the open pull requests
- ocarinaspa #3 (removes Lovable; it also contains #2, so #2 closes by itself)
- The notes/fix PRs opened on 2026-10-29: revers-canada-hope (header fix + notes), droneair (revision + health check + notes), mimtcaapp (notes), r2neet (notes)
- mimtcaapp #77 (from another agent: removes the old FTP uploads from the Deploy workflow)

### O-13 · 🔧 OWNER · ⬜ TO DO — Retire the old MochaHost account of this domain
- Only after this site works on Coolify; first download that account's backup
- The exact account, backup file and WHM steps are in the private Drive main file (item O-13)
- *Waits on:* each site working (O-02…O-11)

### O-14 · 🔧 OWNER · ⬜ TO DO — api.mimt.ca: approve publishing and configure SMTP credentials
- The API's auto-deploy is off on purpose; say “publish the API” when ready (C-11)
- Set EMAIL_PROVIDER=smtp and SMTP_HOST/SMTP_PORT/SMTP_SECURE/SMTP_USER/SMTP_PASSWORD in the MIMT API app in Coolify. Do not configure SMTP; SMTP credentials stay private.

### O-15 · 🔧 OWNER · ⬜ TO DO — Plan the Next.js 16.4.0 security upgrade
- The build printed a security notice for Next.js 16.4.0

## 🤖 CLAUDE — agent work

### C-08 · 🤖 CLAUDE · ⏳ WAITING — Test each site end to end after its keys are in
- Restart/redeploy, then forms, emails, Stripe test payment, /readyz; update the GitHub notes and this main file
- *Waits on:* O-02…O-11

### C-10 · 🤖 CLAUDE · ⏳ WAITING — After the old account is retired, check that DNS and mail are served by the main MochaHost account
- Compare the served zone with the prepared copy, re-save it if needed, then check the website and mail
- *Waits on:* O-13

### C-11 · 🤖 CLAUDE · ⏳ WAITING — Deploy and verify the API
- *Waits on:* O-14

### C-12 · 🤖 CLAUDE · 🔁 ONGOING — Keep the notes current
- docs/OWNER_ACTIONS.md in each repo and this main file

When you finish an OWNER item, tell the agent its number (for example “O-02 done”); the agent then does the CLAUDE items waiting on it and updates this file.


### O-16 · OWNER · TO DO — Enable Canadian Branded Calling for MIMT ISV customers
- Ask the Twilio account manager for access to the Trust Hub Compliance API private beta for ISV customer onboarding.
- Ensure the primary Business Profile and Voice Integrity registration are approved, and obtain the required Address SID.
- For each client display name, verify the customer has legal authority and provide a customer-signed Letter of Authorization (LOA); do not submit without the customer's explicit approval.
- Submit/track registration and number assignment only after the above. Twilio and carrier approval/provisioning are external gates; no guarantee of activation date.
- Technical detail: docs/MIMT-BRANDED-CALLING.md. No credentials or customer documents belong in this public repository.
