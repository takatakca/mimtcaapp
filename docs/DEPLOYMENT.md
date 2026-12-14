## MIMT — synchronisation CI documentaire — 14 décembre 2026, 18:56 UTC

La mise à jour de notes GitHub/Drive de 18:50 UTC a fait avancer la tête de PR #216. Tête actuelle exacte : `71ab22a8d4ec4030b28178f1de4cdfff31be2f6b`, base main `1cbdef3902c1a21004d92962f4171579007b37c4`, PR toujours OPEN/DRAFT. Nouvelle CI #49365619884 terminée SUCCESS 2/2 : `check` SUCCESS et `e2e` SUCCESS. La tête précédente #216 `33be7ed6...` avait aussi CI #49355910958 SUCCESS 2/2. La nouvelle tête contient uniquement les mises à jour documentaires; aucun merge ni déploiement.
Les autres états restent : #204 mobile 15/15 PASS; #213 mobile 13/15 FAIL (deux anciens smoke APKPure/Uptodown); #215 HEAD dabcc030…, CI #49358104160 PASS 2/2, diagnostic GET-only #49358082449 attempt2 PASS 7/7. Main inchangé. LIVE Verify #49304272027 attempt23 : 0/3 SHA exact-main (web 685b527c, app/API d9d07801), /healthz 200 ok. Aucun recovery/redeploy/restart/rollback.
## MIMT — delta indépendant — 14 décembre 2026, 18:50 UTC (~13:50 HNE)

### Relecture et anti-doublon
Relecture avant action : GitHub issue #128 commentaire 7709736642 + fiche maître Drive (~18:32 UTC). La preuve d'audit API-token, les quatre événements et l'absence d'accès privé Coolify étaient déjà consignés par l'autre fil; aucune répétition de cette investigation opérateur. Ce passage ajoute uniquement le scan GitHub multi-dépôts des intégrations susceptibles d'annuler, et une nouvelle preuve LIVE GET-only.

### Distinction des deux incidents
- Le courriel de coordination du 14 décembre 16:18:54Z rapporte la panne de disque du matin : 96G/96G (100 %), nettoyage ayant libéré environ 32 Go, niveau final 67 %/32 Go libres à la capture de Matt 11:09 HNE; prévention déclarée : Docker cleanup toutes les 6h au seuil 80 %, contrôle/alerte chaque heure à 80 %, sans toucher aux volumes/réseaux inutilisés. C'est un rapport de coordination, pas une mesure disque fraîche prise par ce passage.
- Cet incident antérieur ne suffit pas à expliquer l'annulation API-token de 17:14:20Z, qui est postérieure au nettoyage annoncé. La mesure Coolify GET-only la plus récente rapporte high_disk_warning=false; métriques serveur API HTTP404 sur Coolify 4.7.10, donc pas de mesure CPU/RAM/disque fraîche par cet endpoint.
- Les événements d'audit exact-UUID restent : 16:08:13Z et 17:14:20Z, paires api.deployment.cancelled + ui.deployment.cancelled, actor_type=api_token; 40 événements scannés, 4 entrées correspondantes. Les paires peuvent être des doublons de journalisation, pas quatre actions. 2e déploiement créé 17:03:09Z, événement à 17:14:20Z (11m11), terminal cancelled à 17:34:48Z (20m28 plus tard). actor_token_id/contexte sensible masqués par scope; aucun élargissement de permission.
- L'état de file à 17:14 n'est pas établi (le relevé terminal dit queue_state=not-listed). Ne pas prétendre que le job était alors en build ou en attente.

### Scan indépendant des clients GitHub Coolify (lecture seule)
- Recherche GitHub code organisation `org:takatakca cancel_previous=building` : 0 résultat; aucun appel direct codé à `/api/v1/deployments/{uuid}/cancel` trouvé dans le code actif. Recherche `cancel_previous` montre deux implémentations actives utilisant uniquement `queued` : SEOTAKATAK `scripts/deploy-coolify.sh` et BMBD.CA `.github/workflows/deploy-bmbd-coolify.yml`.
- Documentation Coolify actuelle : `queued` annule les déploiements encore en file; `building` arrête aussi les builds encore actifs; un déploiement qui a commencé le remplacement des conteneurs va au bout; défaut `none`. Donc les appels `queued` seuls ne prouvent pas une annulation d'un build déjà actif; la file à 17:14 demeure inconnue. Source : https://coolify.io/docs/api/endpoints/deployments/deploy-by-tag-or-uuid ; https://coolify.io/docs/core/automation/deploy-webhooks .
- SEOTAKATAK utilise des secrets/variables dédiés `SEOTAKATAK_COOLIFY_API_TOKEN` / `SEOTAKATAK_COOLIFY_APP_UUID`; aucun run GitHub dans la fenêtre 16:00–18:00Z.
- BMBD utilise un UUID d'application BMBD codé dans son workflow, un jeton BMBD prioritaire avec fallback générique; aucun run entre 17:00–17:30Z. Ses déploiements observés commencent après 17:50Z, donc postérieurs à l'événement 17:14:20Z et ciblent son application, pas mimt-web.
- Le dépôt `mimt` utilise le secret dédié `MIMT_COOLIFY_DEPLOY_TOKEN` et son workflow cible l'API; aucun run 16:00–18:00Z.
- Dans `mimtcaapp`, `deploy.yml` et `api-env.yml` sont manuels (workflow_dispatch) et ciblent l'API; aucun run manuel/API env dans la fenêtre. `mimt-host-status.yml` est GET-only. Auto deploy #49343916579, #49344472829 et #49345491987 ont zéro job; aucun script Coolify exécuté par ces runs.
- Alkao/AHM/Academy/SEDITION : aucun run correspondant 16:00–18:00Z; Alkao/AHM `cancel-in-progress:true` annule des runs GitHub, pas une opération Coolify; SEDITION est inspect GET-only; Academy bootstrap est manuel.
- Conclusion bornée : aucune exécution GitHub Actions connue dans les dépôts scannés ne correspond à la fenêtre et à l'application web; les pistes `cancel_previous=queued` connues n'expliquent pas l'événement à elles seules. L'origine peut être un opérateur ou un client externe, mais cela n'est pas prouvé. L'identité ne peut être résolue qu'avec Team > Audit Log et permission `read:sensitive`/root.

### LIVE — nouvelle preuve fraîche
Verify MIMT live release SHAs #49304272027, attempt 23, job 151921777419, terminé 18:49:46Z. Workflow confirmé GET-only, permissions `contents:read`, aucun secret Coolify, aucun deploy.
- main attendu : `1cbdef3902c1a21004d92962f4171579007b37c4`.
- `mimt.ca` HTTP 200, SHA `685b527c2862afc380aedd8150d92b33f2a5b00a` — stale.
- `app.mimt.ca` HTTP 200, SHA `d9d078014527aa9c1ac0c159c63fc2882ea6e62c` — stale.
- `api.mimt.ca` HTTP 200, SHA `d9d078014527` — stale.
- `api.mimt.ca/healthz` HTTP 200, `ok`.
Résultat **0/3 exact-main**; /readyz T0/T+5/T+15 non certifié. Aucune récupération, restart, rollback ou déploiement exécuté.

### PRs exactes — état actuel
- #204 HEAD `03ebdeb6e95bed16164a57c27dd02bcf6c229df1`, OPEN/DRAFT; CI #49212846529 SUCCESS 2/2; Mobile #49212846538 SUCCESS 15/15.
- #213 HEAD `c80ba9ad0d9aefdabf47e2f081dcc267323fd3bd`, base #206 `ddd6d693a083c26d8d911930a7a411b870aa4615`, OPEN/DRAFT; CI #49313836384 SUCCESS 2/2; Mobile #49313836632 FAILURE 13/15 (APKPure/Uptodown ancien smoke, fix déjà couvert par #204).
- #215 HEAD `dabcc0306c256ec3575737eeb1441d929943c58f`, base main, OPEN/DRAFT; CI #49358104160 SUCCESS 2/2; diagnostic #49358082449 attempt 2 SUCCESS 7/7, y compris audit correlation sanitization.
- #216 HEAD `33be7ed60d73852538cd14c79d6a0921d5b68f06`, base main, OPEN/DRAFT; CI #49355910958 SUCCESS 2/2.
Aucune fusion; aucune modification de main (toujours `1cbdef3902c1a21004d92962f4171579007b37c4`).

### Prochain geste / blocage exact
Opérateur Coolify Admin/Owner : ouvrir Team > Audit Log pour 16:08:13Z et 17:14:20Z avec `read:sensitive`/root; résoudre actor_token_id, description/token label, metadata et contexte de requête sans publier secret/IP/PII; corréler l'intégration autorisée. Vérifier l'état queue à l'instant de l'événement, premier vrai log/command, worker/build helper, Docker, proxy et ressources/usage disque via UI/CLI prise en charge. Vérifier si l'action était un cancel direct, un deploy API avec `cancel_previous=queued/building`, ou un client externe. Ne changer aucun scope/token et ne pas révoquer avant attribution/procédure autorisée.
Après preuve de la source et correction seulement, demander l'autorisation explicite de Matt pour un unique recovery web; ensuite app/API selon leurs gates, puis 3/3 SHA + /healthz + /readyz T0/T+5/T+15.
**NO-GO — 0/3 LIVE, cause API-token établie mais identité/client non attribués.** Aucun email envoyé, aucun reset, achat, logout, external send, merge, déploiement, restart, rollback, changement de permission/token, appel/SMS/OTP ou publication magasin.
## MIMT — delta Coolify version / cancellation path — 14 décembre 2026, 18:02 UTC (~13:02 HNE)

### Version et chemin d'annulation vérifiés
- Le diagnostic GET-only #49355028071, job 151886378636, lit `GET /api/v1/version` et retourne la version assainie **Coolify 4.7.10**. PR #215 HEAD `e1625f3137c995919f0ae0f39f1743bb05dbdc4c`, CI #49355045404 SUCCESS 2/2; diagnostic GET-only SUCCESS. La version n'expose aucun token/URL/UUID.
- Le script main `scripts/deploy/recover-mimt-web.mjs` (SHA `21e727d73c9bcfcf4f1928f189ea20df64ec6f19`) appelle `POST /deploy?uuid=...&force=false`; il ne transmet aucun `cancel_previous`. Recherche du dépôt : aucun usage de `cancel_previous`; le seul usage de `COOLIFY_WEB_UUID` est le script de recovery et son workflow.
- Le workflow `.github/workflows/auto-deploy-website.yml` a `concurrency.cancel-in-progress: false`; il lance le script une fois, puis exécute ses 120 probes. Il n'annule pas lui-même le déploiement Coolify.
- La documentation officielle Coolify précise que `cancel_previous` vaut `none` par défaut; les déploiements manuels/API/restart/rollback ne sont pas annulés automatiquement par le mécanisme des webhooks, sauf demande explicite via ce paramètre. Le release v4.7.0 confirme que l'auto-cancel par défaut cible les anciens webhooks en attente. Donc le code de recovery connu ne demande pas l'annulation, et le mécanisme d'auto-cancel par défaut ne l'explique pas. Un autre appel explicite, une annulation manuelle ou un chemin interne reste possible; aucun acteur/événement d'annulation n'est prouvé.
- Réglage Coolify observé : deployment timeout 3600s; docs disent que ce délai est le maximum avant annulation. Le déploiement le plus récent s'est terminé cancelled après 1899s (<3600s); il n'est donc pas expliqué par ce timeout. Le watchdog d'inactivité documenté est timeout+10min (4200s); 1899s est également inférieur. L'ancien deployment de 6387s dépasse 3600s, mais ses logs sont vides et son dernier log réel inconnu; aucune cause ne peut être attribuée.
- Version 4.7.10 : le endpoint public API `GET /servers/{uuid}/metrics` est documenté comme ajouté dans v4.8.0-rc.1; HTTP 404 sur cette version est cohérent avec une route non présente, pas une preuve que Sentinel/metrics sont désactivés. Les métriques doivent être inspectées par l'opérateur dans l'UI/CLI prise en charge; l'éligibilité doit tenir compte du rôle serveur `both`.
- Sources officielles : https://coolify.io/docs/api/endpoints/system/version ; https://coolify.io/docs/api/endpoints/deployments/deploy-by-tag-or-uuid ; https://github.com/coollabsio/coolify/releases ; https://coolify.io/docs/applications/deployments/overview ; https://coolify.io/docs/core/infrastructure/servers/manage-server ; https://coolify.io/docs/core/observability/monitoring/metrics ; https://github.com/coollabsio/coolify/releases/tag/v4.8.0-rc.1 .

### Têtes/CI actualisées
- #204 HEAD 03ebdeb6…; CI 49212846529 SUCCESS 2/2; Mobile 49212846538 SUCCESS 15/15; OPEN/DRAFT.
- #213 HEAD c80ba9ad… base ddd6d693… (#206); CI 49313836384 SUCCESS 2/2; Mobile 49313836632 FAILURE 13/15 (APKPure/Uptodown ancien smoke); OPEN/DRAFT.
- #215 HEAD `e1625f3137c995919f0ae0f39f1743bb05dbdc4c`, base main; CI 49355045404 SUCCESS 2/2; diagnostic 49355028071 SUCCESS; version Coolify 4.7.10; OPEN/DRAFT.
- #216 HEAD `1cf9652a15654405181c36b81691395cc473066f`, base main; CI 49354816013 SUCCESS 2/2; docs-only; OPEN/DRAFT.
- Pas de merge, deploy, restart, rollback, email ou publication.

### LIVE inchangé / verdict
Verify #49304272027 attempt 21 : 0/3 exact-main (web 685b527c, app d9d07801, API d9d078014527); /healthz 200 ok, /readyz HTTP 200 mais SHA stale. Recovery attempt3 #49197494719 : 120/120 probes stale; aucun quatrième recovery.
**REAL BLOCKER — NO-GO 100% LIVE.** Prochain geste opérateur : lire l'événement d'annulation et le premier log réel dans Coolify 4.7.10, vérifier worker/build helper/Docker/queue/proxy et metrics UI/CLI; identifier si annulation manuelle ou autre requête. Aucun retry avant ce diagnostic et autorisation.
## MIMT — reprise vérifiée — 14 décembre 2026, 17:56 UTC (~12:56 HNE)

**Main de référence inchangé :** `1cbdef3902c1a21004d92962f4171579007b37c4`.

### Production — preuve LIVE fraîche
- Verify MIMT live release SHAs #49304272027, attempt 21, job 151882418050, preuve `2026-12-14T17:56:40.114Z` : `mimt.ca` HTTP 200 mais SHA `685b527c2862afc380aedd8150d92b33f2a5b00a` stale; `app.mimt.ca` HTTP 200 mais SHA `d9d078014527aa9c1ac0c159c63fc2882ea6e62c` stale; `api.mimt.ca/readyz` HTTP 200 mais release SHA `d9d078014527` stale; `api.mimt.ca/healthz` HTTP 200 `ok`. Résultat **0/3 SHA exact-main**. La readiness de l'API n'est pas certifiée car la version servie est antérieure au main.
- Le job est strictement GET-only (workflow `verify-live-shas.yml`, permissions contents:read). Aucun déploiement déclenché.
- Web direct via lecteur Web inaccessible; TinyFish fetch a épuisé son quota quotidien gratuit (reset 00:00 UTC). Aucun rechargement/achat effectué. La preuve fraîche vient du workflow GitHub.

### Recovery web — résultat définitif de la troisième tentative
- Auto deploy website #49197494719 attempt 3, job 151841904819 : FAILURE à 17:35:10Z. Récupération acceptée, mais 120/120 probes ont encore observé `685b527c...`; le main exact `1cbdef39...` n'a jamais été servi.
- Aucun quatrième recovery/redeploy/restart/rollback : les notes canoniques l'interdisent avant cause racine. L'étape suivante est l'inspection privée de l'annulation, pas un nouvel essai aveugle.

### Coolify — diagnostic GET-only amélioré et preuve nouvelle
- PR #215 HEAD `b70ff43cae84c5474378b148247401c0f0c5567f`, base main, DRAFT/OPEN. CI #49353597482 SUCCESS 2/2; diagnostic GET-only #49353581432 SUCCESS, job 151881405973, tests 5/5.
- Le diagnostic a ajouté le mapping du serveur par `GET /servers/{uuid}/resources` lorsque le déploiement ne contient pas de server_id; seules des données assainies sortent.
- `mimt.ca` application_state=running; force_https=true; certificate_resolver=not-configured.
- Serveur mappé : reachable=true, usable=true, role=both, `dynamic_timeout=3600s`, `concurrent_builds=1`, `deployment_queue_limit=25`, metrics_enabled=true, Sentinel=true, high_disk_warning=false. `GET /servers/{uuid}/metrics?minutes=10&types=cpu,memory,disk` retourne HTTP 404 : aucune mesure CPU/RAM/disque exploitable.
- Dernier déploiement web déclenché par API : CANCELLED, 17:03:09Z→17:34:48Z, elapsed=1899s, revision=unspecified, process/image absents, queue not-listed, logs empty, 0 catégorie. Précédent : CANCELLED, 14:21:46Z→16:08:13Z, 6387s, process/image absents, queue not-listed, logs empty.
- Coolify documente un délai de déploiement serveur et l'échec après absence de logs pendant timeout+10min. Avec le réglage observé 3600s, cette fenêtre vaut 4200s (70min); la durée totale de 1899s est inférieure. Cette annulation n'est donc pas expliquée par ce watchdog standard si le réglage s'applique sur toute la durée. Cause racine/acteur d'annulation non prouvés. `concurrent_builds=1` est un possible facteur de capacité, pas une cause démontrée.
- Sources techniques officielles : https://coolify.io/docs/core/infrastructure/servers/manage-server ; https://coolify.io/docs/applications/deployments/overview ; https://coolify.io/docs/core/build-deployment-model ; https://coolify.io/docs/api/endpoints/servers/get-server-by-uuid ; https://coolify.io/docs/core/observability/monitoring/metrics.

### PRs — têtes exactes et CI
- **#204** HEAD `03ebdeb6e95bed16164a57c27dd02bcf6c229df1`, base main, OPEN/DRAFT : CI #49212846529 SUCCESS 2/2; Mobile #49212846538 SUCCESS 15/15 (builds/lancements Android, iOS simulator, Amazon, Samsung, APKPure, Uptodown, Huawei, Aptoide); publish-android-test SKIPPED. Fix smoke natif par polling borné; aucun APK publié.
- **#213** HEAD `c80ba9ad0d9aefdabf47e2f081dcc267323fd3bd`, base `ddd6d693a083c26d8d911930a7a411b870aa4615` (empilée sur #206), OPEN/DRAFT : CI #49313836384 SUCCESS 2/2; Mobile #49313836632 FAILURE 13/15 (8/8 builds, 5/7 launches; APKPure + Uptodown échouent sur l'ancien smoke `Expected one native area code input`). Le correctif est déjà dans #204; ne pas dupliquer.
- **#215** HEAD `b70ff43cae84c5474378b148247401c0f0c5567f`, base main, OPEN/DRAFT : CI #49353597482 SUCCESS 2/2; GET-only diagnostic #49353581432 SUCCESS 5/5. Aucune mutation production.
- **#216** HEAD `c8246e1627bba4d509fd6f93dfbcb4d335aef1d7`, base main, OPEN/DRAFT : CI #49344862118 SUCCESS 2/2; documentation seulement. Cette mise à jour créera une nouvelle tête et exigera une nouvelle CI.
- Aucune de ces PR n'a été fusionnée. Aucun déploiement, publication, email, achat, paiement, secret, reset/logout, appel/SMS/OTP.

### Concurrent direct — correction de disponibilité
- Fongo Mobile : application gratuite, numéro local canadien, appels Canada et messagerie Fongo; SMS vers les autres réseaux avec add-on Canada Texting à 2,79 $/mois; les short codes ne sont pas tous garantis.
- Fongo Works : Free jusqu'à 6 extensions; Pro 10 $/mois **par compte** jusqu'à 15 extensions, incluant notamment texting, hunt groups, call logs, fax et desktop app. L'avantage prix de Fongo pour petite équipe est net.
- MIMT Mobile : Essentiel 12,99 $/mois et Premium 29,99 $/mois. **Correction importante :** la page officielle MIMT Affaires indique explicitement « n'est pas encore offert »; 34,99 $/ligne et 44,99 $/ligne Pro sont des prix proposés pour le lancement, pas un service commercial actuellement disponible. Ne pas présenter MIMT Affaires comme LIVE.
- Différenciation MIMT à démontrer : français d'abord/Québec, accueil bilingue, jours fériés QC, fonctions IA avec consentement, séparation de numéro personnel/professionnel et qualité d'appel. La priorité commerciale est d'aligner la page publique et le lancement réel avant toute comparaison de fonctionnalités comme disponibles.
- Sources officielles : https://www.fongo.com/services/fongo-mobile/ ; https://www.fongo.com/services/fongo-mobile/unlimited-texting-add-ons/ ; https://www.fongo.com/services/fongo-works/ ; https://www.fongo.com/services/fongo-works/features/ ; https://mimt.ca/deuxieme-numero/ ; https://mimt.ca/affaires/.

### Verdict / prochain geste
**REAL BLOCKER — NO-GO 100 % LIVE.** 0/3 SHA exact-main. L'opérateur doit examiner le déploiement annulé dans Coolify (premier command/log, déclencheur d'annulation, worker/build helper, file, Docker daemon, proxy/TLS, version Coolify, télémétrie via UI/CLI prise en charge). Aucun quatrième recovery avant cette preuve et correction. Après autorisation : un seul retry web, puis app selon push main/autorisation de fusion #204, API manuelle après O-14 (« publish the API »), enfin 3/3 SHA + /readyz (ok/db/schema/twilio/stripe) + /healthz à T0/T+5/T+15.

## MIMT — delta finalisation — 14 décembre 2026, 17:03 UTC

- Main exact : `1cbdef3902c1a21004d92962f4171579007b37c4`.
- Verify #49304272027 attempt 16, job 151833252502, 16:51:52.670Z : mimt.ca HTTP 200 SHA 685b527c2862afc380aedd8150d92b33f2a5b00a; app.mimt.ca HTTP 200 SHA d9d078014527aa9c1ac0c159c63fc2882ea6e62c; api.mimt.ca HTTP 200 SHA d9d078014527; tous stale. /healthz 200. **0/3 exact-main**.
- Host-status #49304278431 attempt 12, job 151833486967, 16:52:15Z : web current unknown; app failed + 2 finished; API failed/unspecified + failed + finished.
- PR #215 exact HEAD `c969d73e5c0b3fa0f09bbc2064d43f40751d479b`, CI #49341606777 SUCCESS 2/2; diagnostic #49341589722 SUCCESS, tests GET-only/non-divulgation 3/3 PASS. Coolify 16:58:16Z : mimt.ca running, force HTTPS true, déploiement exact-main/source API CANCELLED (14:21:46Z→16:08:13Z, 6387 s), queue not-listed, process/image/digest absents, logs empty/0 catégorie, telemetry serveur unavailable. App/API running mais aucun déploiement exact-main récent. Le resolver not-configured est une donnée de configuration, pas une cause racine prouvée.
- Recovery web contrôlé : rerun unique du job confirm-website #151716772455, workflow #49197494719 attempt 3, sur le main exact. Nouveau job #151841904819 : main check + checkout PASS, recovery script SUCCESS, vérification publique SHA encore IN_PROGRESS au dernier contrôle. Pas de deuxième recovery.
- PR #216 doc-only HEAD précédent `b726387a512afb3106b33b440b7c79e2ad7fe4e0` CI #49341715868 SUCCESS 2/2; la présente mise à jour documentaire va créer une nouvelle tête et exige une nouvelle CI.
- Aucun workflow/script de recovery app dédié n'existe. L'app est annoncée auto-deploy depuis main; déclencher un push main exige une fusion/autorisation PR (notamment #204 DRAFT). API est manual-only via deploy.yml workflow_dispatch; O-14 exige la décision « publish the API » et configuration SMTP privée. Aucun courriel.
- Fongo revalidé : Mobile gratuit numéro local/appels Canada, SMS externes payants et short codes non garantis; Works Free jusqu'à 6 extensions, Pro 10 $/compte jusqu'à 15. MIMT /affaires affiche un parcours 5 minutes/en ligne et demande ailleurs une démo « dès qu'il sera prêt »; clarifier la disponibilité. Aucun prix modifié.
- Verdict NO-GO 100 % LIVE. Prochain pas : attendre le SHA web; ensuite app après autorisation de push/merge; API seulement après O-14; enfin prouver 3/3 et readiness. Backup, Twilio/Verify, stores/appareils, ADM/HMS et conformité restent ouverts. Aucun email/achat/paiement/secret/code/reset/logout/appel/SMS/OTP/publication magasin.

## MIMT — preuve de déploiement — 14 décembre 2026

- Référence main : `1cbdef3902c1a21004d92962f4171579007b37c4`.
- Verify #49304272027 attempt 15 : mimt.ca HTTP 200 sur `685b527c2862afc380aedd8150d92b33f2a5b00a`; app.mimt.ca HTTP 200 sur `d9d078014527aa9c1ac0c159c63fc2882ea6e62c`; api.mimt.ca HTTP 200 sur `d9d078014527`; tous antérieurs au main. /healthz 200 ok. **0/3 SHA exacts.**
- Host-status #49304278431 attempt 11 : web current unknown; app et API ont des déploiements failed/finished; aucune cause racine.
- Classifier #49318670045 attempt 3 : aucun log exploitable, 0 catégorie. Ne pas conclure à un manque de disque, mémoire, build ou DB sans preuve privée.
- Auto deploy #49329093742 et #49328531679 : SKIPPED. Aucun nouveau déploiement exécuté par cette reprise.
- API auto-deploy volontairement OFF (O-14). Une publication API ne doit pas être supposée à partir d'un push main.
- Prochaine preuve : après correction opérateur autorisée, vérifier SHA web/app/API et health/readiness à T0, T+5, T+15. Pas de redéploiement aveugle.

## MIMT — relève de finalisation — 13 décembre 2026, 21 h 10 HNE

- Reprise des notes et du dernier état exact; dépôt `takatakca/mimtcaapp`; `main=dfb36dad51a7d15a5f073ae7527843e92200aad4`.
- PR #200 fusionnée (`1781604c`): CI #49134410874 SUCCESS 2/2; Mobile #49134410914 SUCCESS sur Android, iOS Simulator, six profils compagnons et huit lancements. `publish-android-test` SKIPPED; artefacts de test uniquement, pas de signatures ou de soumissions magasin.
- PR #202 fusionnée (`dfb36dad`): CI #49195261880 SUCCESS 2/2 sur le HEAD exact `d84b7b27`. Vérificateur GET-only désormais horodaté, PASS/FAIL/UNVERIFIED, SHA attendu/observé, HTTP et motif neutralisé; quatre tests ajoutés. Fusion ≠ LIVE.
- CI push main #49196000686 SUCCESS. Build mobile main #49195976840 en cours au dernier contrôle.
- Auto deploy website #49196253547: release-candidate SUCCESS; confirm-website IN_PROGRESS au dernier contrôle. Ne pas déclarer le site déployé avant la conclusion et la preuve du SHA servi.
- PR #203 contient le runbook Coolify lecture seule et la relève; CI #49196206854 SUCCESS 2/2 au dernier contrôle initial, mais la tête peut changer avec cette mise à jour documentaire. Revalider la CI de la tête finale avant fusion.
- Live: page HTML mimt.ca lisible, mais app.mimt.ca et les manifestes / healthz / readyz sont inaccessibles au lecteur Web. Curl GET-only a échoué DNS (exit 6, aucun HTTP observé). Donc 3/3 SHA LIVE NON PROUVÉS; aucune conclusion de panne basée sur HTTP 000.
- Fongo: benchmark officiel Fongo Works (Pro 10 $/mois, numéro local additionnel 2,50 $/mois) et page de statut par composant; diagnostic distinct par composant implémenté dans #202. Aucun changement de prix MIMT.
- Gates ouverts: Coolify privé et images/queues/proxy/503; publication API O-14 + configuration SMTP privée; Twilio/Verify Canada-Voice et appel réel non urgent autorisé + six preuves; restauration réelle hors hôte; signatures, QA physique, push fermé et soumissions stores; revue Loi 25/ÉFVP, CRTC et 9-1-1. Incident #128 reste OPEN.
- Contraintes: aucun courriel, appel réel, paiement/achat, reset, déconnexion, secret affiché, soumission magasin ni action sur inntime.ca. Verdict: NON TERMINÉ À 100 % LIVE.

État de publication : le workflow de site est en cours; la confirmation du contenu/version est encore IN_PROGRESS. API distincte : O-14 exige publication manuelle et configuration SMTP privée dans Coolify; aucune action possible via les outils GitHub GET-only et aucun secret consulté. Les probes HTTP directes de cette session n'ont pas résolu les domaines (curl exit 6), donc aucun code HTTP/SHA actuel n'est connu. La prochaine preuve doit être le même main courant sur mimt.ca et app.mimt.ca, plus /readyz et /healthz API, puis recontrôle après publication.

## 2026-12-13 • État de la publication MIMT en lecture seule

La vérification de 39995e2 a trouvé trois versions antérieures. Sur la base 7487ef5, le flux manuel mimt-host-status.yml est limité à main. Il affiche pour chaque domaine MIMT jusqu’à trois états d’hébergement, la correspondance de version et le type de déclenchement. Le script scripts/deploy/host-status.mjs ne divulgue ni identifiant d’application, ni journal, ni configuration. Cinq essais locaux sans réseau. Confirmer ensuite les versions publiques avec verify-live-shas.yml. Aucun redéploiement ni envoi Play par ce flux. Signé par OpenAI Codex.

## 2026-12-13 • Saisie Android et compatibilité des indicatifs

[Tests, captures 262 et correctifs](inventaire-2026-12-13/README.md) · Branche codex/mimt-inventaire-exact-20261213, base 39995e26fd8e. Vérifier la saisie sur les six variantes, les versions en production et le stock exact. Brouillon Play en attente des sept preuves.

## 2026-12-13 • Instruction de 22 h 49 HNE

[Sept conditions, journaux et preuves de consentement](validation-2026-12-13/README.md). Base a31535f. Aucun dépôt Google Play. Conserver le brouillon. Corriger les déclarations, confirmer le consentement en ligne puis vérifier la réception sur le binaire signé. Le dossier indique les blocages de chaque condition.

## 2026-12-13 • Nouveau compte, suivi et avis de vocal

[Preuves, limites et prochaine vérification](parcours-2026-12-13/README.md). Base 947474b. Accueil sans ligne, reprise en lecture seule, alertes individuelles et navigation mobile. Vérifier la CI, les six paquets et les trois révisions en ligne. Aucun AAB publiable confirmé.

## 2026-12-13 • Attribution et preuves mobiles

[Limites des essais 257 et correctifs](attribution-2026-12-13/MOBILE.md). Base e86f3e6, 253 tests par client. Refaire la vérification Android et l’essai du 514 sur les services publiés. Aucune commande ni communication réelle.

## 2026-12-13 • Première ligne dans le portail

[Validation, captures et limites](attribution-2026-12-13/README.md). Base aab8426, 253 tests portail. Le GET 514 public a répondu 503. Vérifier le service, l’admissibilité et le numéro exact avant de conclure à une attribution. Aucun achat ni envoi en production.

## 2026-12-13 • Contrôles clients • PR 194

[Modifications, tests, incident en cours et accès requis](MIMT-CONTROLES-2026-12-13.md). Vérifier la reprise du site, du portail et de l’API puis le lancement Android. La livraison Play et les essais opérateur restent bloqués.

## 2026-12-13 • PR 194 • Indicatif uniquement

Mise à jour du 12 décembre à 21 h 36 HNE. La sélection par ville est remplacée avant livraison. [Recherche exacte, expérience native et conditions](MIMT-MOBILE-CANADA-2026-12-13.md). Référence de branche publiée 5bdf3af, base de production après #191 d9d07801. Portail et API observés sur d9d07801, vitrine en attente au dernier contrôle. Modifications dans apps/mobile, apps/web, apps/webphone, apps/api, packages/shared et tests. Les 228 tests mobiles, 265 partagés et 104 tests ciblés de l’API réussissent. Prochaine étape, vérifier le SHA de la livraison, la recherche réelle et les captures dans le journal de #194. L’accès, la signature et les validations opérateur restent bloquants. Aucun paiement ni attribution réelle. Ne pas déconnecter les comptes.

## 2026-12-13 • Codex • Applications mobiles canadiennes

[Comparatif des douze fiches et parcours natifs](MIMT-MOBILE-CANADA-2026-12-13.md) sur la branche codex/mimt-mobile-stores-20261213. Base publiée de branche 42f8a3e (#191), production observée 685b527c. Dans apps/mobile, accueil et diagnostic sans compte, indicatifs, lignes, appels, textos, historique et boîte vocale. Les 200 tests mobiles, le contrôle TypeScript et l’export Android passent en local. Les scripts de lancement vérifient aussi Premium et le diagnostic. Le téléchargement de l’émulateur Samsung sur #191 a renvoyé une archive invalide après la reprise Maven. Les nouvelles tentatives automatiques se limitent à l’installation du SDK. Vérifier les six lancements et les SHA en ligne dans le journal GitHub de la PR mobile avant de conclure. Publication bloquée par la signature (ANDROID_UPLOAD_KEYSTORE_BASE64, ANDROID_UPLOAD_KEYSTORE_PASSWORD, ANDROID_UPLOAD_KEY_ALIAS, ANDROID_UPLOAD_KEY_PASSWORD), les consoles et les contrôles de téléphonie, dont la réception en arrière-plan sans GOOGLE_SERVICES_JSON_BASE64. Aucun déploiement télécom ni paiement. Voir [magasins](store/ANDROID-2026-12-13.md) et #128.

## 2026-12-13 • Codex • Livraison Android, portail et comparaison

Base vérifiée le 13 décembre UTC, `685b527c` sur les trois surfaces après intégration de #189 et #190. Voir [les six offres et le code](MIMT-COMPARATIF-2026-12-13.md) et [les six magasins](store/ANDROID-2026-12-13.md). Prochain contrôle sur le SHA de fusion, puis appareils, signalisation, signature et magasins. Prix, base et activation télécom inchangés. Le suivi #128 reste ouvert. [PR 191](https://github.com/takatakca/mimtcaapp/pull/191) — au point de contrôle `a38931e`, CI et les 1 319 tests PostgreSQL ont réussi. Maven a limité le téléchargement de Hermes pour Amazon (HTTP 429). Le lot suivant ajoute l’historique par contact, l’analyse par ligne et période, une reprise limitée des téléchargements et le contrôle du lancement Android sur les six canaux. La révision `85f39c0` passe la CI, les 24 scénarios navigateur et les 1 319 tests PostgreSQL. Après contrôle visuel, les raccourcis dans Messages ont été déplacés pour laisser le bouton Envoyer accessible. Le test Playwright du portail vérifie la zone cliquable sans expédier de texto. La [correction du portail](https://github.com/takatakca/mimtcaapp/pull/192), `a32766f`, passe la CI. Les six APK 251 ont réussi leur validation de paquet. L’émulateur n’a pas trouvé son fichier de configuration dans le premier essai. Utiliser le répertoire AVD propre à la tâche et vérifier le lancement sur les six émulateurs. Relire le journal signé de la PR pour les résultats de la nouvelle révision et les preuves de production.

## État de déploiement vérifié — 2026-12-12 ~08:5x EST — PR #190 DRAFT

> Note historique de la PR #190. Les PR #189 et #190 ont depuis été fusionnées. Les résultats ci-dessous datés de 20 h 46 HNE ou après remplacent les consignes de mise en attente de ces deux PR.

## Contrôle de restauration avant mise en service — 12 décembre 2026, Écran 6

Le job `drill` sur PR restaure exclusivement des données synthétiques. Le contrôle public de `685b527c2862` a réussi sur les trois domaines le 12 décembre à 20 h 46 HNE. Aucune publication requise pour tester la restauration. [Procédure](MIMT-BACKUPS.md) · [Suivi et résultats actualisés](https://github.com/takatakca/mimtcaapp/issues/128).

### Historique avant les fusions du 12 décembre

- `main` = `7c1ab8253e791868e569edc2036def81c05992f7`; CI main run 48897822304 SUCCESS.
- Verify MIMT live release SHAs #78 / run 48911104476 = SUCCESS : mimt.ca + app.mimt.ca sur le SHA complet, api.mimt.ca sur le préfixe `7c1ab8253e79`, /healthz ok; preuve 3/3 datée, aucun appel.
- Uptime #207 / run 48953687615 = SUCCESS : mimt.ca, app.mimt.ca, api.mimt.ca UP; services down = 0. Aucun nouveau Deploy observé lors de la revalidation 2026-12-12 ~08:41 EST.
- PR #189 = OPEN/DRAFT/mergeable, HEAD `8e1370948c9e39d24a2c6498f1c19c13b10db045`; CI #770 / 48958812485 SUCCESS (check+e2e, Huawei 5/5) et Mobile #246 / 48958812569 SUCCESS (Android, iOS Simulator, Amazon, Huawei). Builds test/debug seulement : aucune signature/store, QA physique ou push opérateur certifiés.
- PR #190 reste une branche documentaire DRAFT isolée; aucune fusion/rebase/déploiement autorisés implicitement par cette mise à jour.
- Issue #128 reste OPEN : les gates Matt/propriétaire (Twilio console/diagnostic `issues: []`, appel réel non urgent explicitement autorisé + six preuves, SMTP/Coolify privé, restauration hors-hôte, appareils/stores, Loi 25/CRTC/9-1-1) restent ouverts.
- Google Drive est de nouveau accessible dans cette session sans reconnexion; fiche maîtresse et journal MIMT ont été relus.

### Règle de publication
Aucun déploiement n'est requis ni autorisé par cette branche documentaire. Le dernier état prouvé du `main` est Verify #78 3/3 + Uptime #207 3 UP/0 DOWN. Toute future fusion qui change `main` exige une nouvelle certification 3/3 du SHA résultant; ne jamais assimiler CI verte, fusion ou Uptime à une preuve de version publiée.

---

## 2026-12-11 09:xx EST — SMTP-only finalisation, PR #187 (ChatGPT GPT-5.6 Sol, écran 8 repli nuage)

- Production de référence inchangée : main `c749e8431e6adec4c7114e7b50e7b05f90d8e6a0`. Preuve fraîche avant branche : Verify MIMT live release SHAs #65 / run 48795982971 = SUCCESS (mimt.ca + app.mimt.ca = SHA complet c749e843…, api.mimt.ca = c749e8431e6a, /healthz ok, aucun appel) ; Uptime #197 / 48795986843 = SUCCESS, 3 services UP, 0 down.
- Écart autonome trouvé : main contenait encore `EMAIL_PROVIDER=resend`, `EMAIL_API_KEY` et un sender HTTP Resend alors que l'ordre finalisation impose SMTP seulement / jamais Resend.
- PR #187 `fix/smtp-only-email-20261211` : retire Resend du runtime ; ajoute SMTP natif TLS implicite ou STARTTLS obligatoire, AUTH PLAIN/LOGIN, validation d'adresses et anti-injection CR/LF, corps UTF-8 base64 ; config `EMAIL_PROVIDER=log|smtp` avec `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`. Aucun secret ajouté.
- Première CI a trouvé une regex CR/LF mal sérialisée ; corrigée. Tête code certifiée `1d001f83174a5b9b29b8102f12a21edec3aa2189` : CI #711 = check SUCCESS + e2e SUCCESS ; PostgreSQL #380 = postgres-schema SUCCESS + repo-contract-tests SUCCESS.
- Aucun merge ni déploiement de #187 : le propriétaire doit d'abord vérifier la valeur actuelle de `EMAIL_PROVIDER` dans Coolify et poser la configuration SMTP privée. L'API a récemment suivi main automatiquement, donc fusion avant préparation de l'environnement est interdite.
- Google Drive : aucun montage `/Google Drive` accessible dans le Library ; le connecteur demande Reconnect/approbation. Chrome PC est hors ligne et aucune reconnexion/déconnexion n'est autorisée. La note Drive ne peut donc pas être mise à jour depuis ce repli ; blocage consigné ici.
- Restent après #187 : geste propriétaire SMTP + accord de fusion ; console/diagnostic Twilio du +1 855 328-6228, Verify, BESOINAVOCAT_TEAM_MEMBERS + sync, appel réel non urgent autorisé + six preuves ; TWILIO_SUBACCOUNT_TOKENS/cadence/marge ; comptes/signatures/secrets stores + QA appareils ; restauration hors-hôte/réelle ; revue juridique/Loi 25/CRTC/9-1-1. Aucun courriel envoyé.

## 10 décembre 2026, 18 h 32 HNE — Vitrine et formulaires, PR nº 179

Base vérifiée `2cb22599`. En revue, sans mise en production. Vérifier le résultat des tests Chromium avec réponses simulées, obtenir l’accord de Matt et reprendre les parcours FR/EN sur les domaines publiés.
## 10 décembre 2026, 18 h 32 HNE — Disponibilité et recherche de numéros, suivi nº 128

Base vérifiée `614870c0`. En revue, sans mise en production. Corréler les 503 du 10 décembre entre 23 h 02 et 23 h 08 UTC avec les événements du proxy, la santé des conteneurs et la capacité Coolify. Contrôler la CI et obtenir les accords individuels et O-14 avant déploiement API. Refaire les mesures après publication.
## 2026-12-10 18:42 EST — rotation screen 8 : preuve LIVE + amélioration Fongo

- Main vérifié : `614870c04ee4bd4887f4b870e7f4f436004bcc2b`.
- GitHub Actions `Verify MIMT live release SHAs` run 48668490554 : **SUCCESS** le 2026-12-10 23:32 UTC. Logs : `mimt.ca` et `app.mimt.ca` servent le SHA complet 614870c04ee4bd4887f4b870e7f4f436004bcc2b; `api.mimt.ca` sert `614870c04ee4`; PASS 3/3; aucun appel placé.
- Concurrent direct relu sur sources officielles Fongo Works/Fongo Mobile. Écart autonome choisi : partage de messagerie vocale visuelle.
- Branche `agent/fongo-voicemail-share-20261210` : ajout d'un bouton natif Partager/Share au message vocal, utilisant le lien audio privé temporaire déjà signé par l'API; FR/EN; aucun WebView, secret, achat, appel, changement Twilio/Stripe/9-1-1.
- Rapport : `docs/MIMT-COMPETITOR-FONGO-2026-12-10.md`.
- Ce changement n'est pas encore sur `main` à cette entrée : PR/CI/fusion et nouvelle preuve LIVE requises.
- Restent propriétaire/réglementaire : tests appareils physiques + builds/signatures/comptes stores; essai Twilio/Verify non urgent explicitement autorisé; revue Loi 25/ÉFVP/9-1-1; restauration d'une vraie sauvegarde production. Aucun de ces gates n'est déduit d'un healthcheck.
## 10 décembre 2026, 18 h 32 HNE — Notifications natives, PR nº 155

Base vérifiée `a52796cb`. En revue, sans mise en production. Contrôler la CI PostgreSQL et mobile, puis obtenir le oui de Matt pour la nº 155. Maintenir la pause des inscriptions pendant 0039 et 0040. Pour la nº 156, conserver le routage par fournisseur et deletePushTokenIfCurrent(t).

Le [contrôle des trois versions à 18 h 28 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48668490554/job/149602656957) confirme `614870c0` en production. Les ajouts de cette branche ne sont pas déployés. Aucun appel, envoi externe ou paiement. Voir [le suivi nº 128](https://github.com/takatakca/mimtcaapp/issues/128).

## 2026-12-08 02:03 EST — reprise et certification CI de la tête actuelle

- PR #147 confirmée OPEN + DRAFT, base main f906bc8022c4724d6b4792578f11a6c675c7f3c6. Tête vérifiée au début de cette rotation : b06a867c18de0570fc2f0cbbe4f5edd13f6ac099. Aucun merge ni déploiement.
- Workflows GitHub Actions associés à la tête b06a867c : CI 48001968235 SUCCESS; Verify MIMT standalone PostgreSQL migrations 48001968231 SUCCESS; Backup restore drill 48001968245 SUCCESS; Mobile test builds (free, no secret) 48001968229 SUCCESS. Cela ne prouve pas une restauration d'une sauvegarde réelle ni un appel réel.
- Primitives PBX ajoutées dans apps/api/src/pbx/queue.ts et tests apps/api/test/pbx.queue.test.ts : identité de file limitée à 64 caractères dérivée des UUID entreprise+groupe, TwiML Enqueue, Dial Queue, Leave, boucle d'attente bornée. La file n'est PAS encore branchée au routage PBX réel; aucun callback wait/action de file, admission d'agent, état/timeout persistant, overflow ou abandon complet. Ne pas annoncer musique d'attente LIVE.
- Concurrent direct RingCentral RingEX déjà documenté et commenté sur PR #147; lacunes restantes comparées : file réelle, hold music, connecting audio, interrupt prompts et horaires.
- Restant bloquant : intégrer le flux de file au PBX et PostgreSQL avec validation de signature Twilio, tests d'intégration et contrôles de sécurité; terminer connecting audio/interrupt prompts; Branded Calling/Trust Hub exige accès et approbation du propriétaire et support opérateur; config Twilio réelle et test d'appel autorisé; revue légale FR/EN/ES; restauration réelle; preuves LIVE mimt.ca/app.mimt.ca/api.mimt.ca après autorisation de fusion. Aucun secret, transfert de numéro, appel réel, test 9-1-1, merge ou déploiement n'a été effectué.
- Prochaine étape : examiner les détails de jobs/logs du CI sur b06a867c, puis concevoir et implémenter la configuration persistante de file et ses callbacks tenant-scoped en s'appuyant sur les schémas/repositories existants. Maintenir PR #147 en draft et ne jamais fusionner sans Matt.
- Statut global : NOT FINISHED. Ne pas envoyer « TERMINÉ — MIMT ».

2026-12-08 — PR #147 draft: branch rebuilt directly on main f906bc80 after detecting original audio branch 7 commits behind. Current head ca35cbd9 (WORKLOG claim after implementation commits). Migration 0035, AudioRepository interface, Postgres+Memory repos wired to Repository, authenticated business-scoped GET list/GET binary/POST upload/DELETE, role admin for mutations, MP3 ID3/frame sync and WAV RIFF/WAVE header checks, 10 MiB cap, tenant isolation tests. PR #147 draft opened. CI runs: 47994559006 migrations/contract tests in progress; 47994559106 backup drill in progress; 47994559154 check/e2e in progress. No green certification yet. Important incomplete: signed Twilio playback URL not implemented; UI upload/preview/assignment not implemented; hold music not wired to call flow; caller ID remains separate. Review Fastify audio parser and API tests; migration PostgreSQL schema; typecheck. No deployment. Continue on PR #147, do not merge until CI/review complete.

## 10 décembre 2026 · Vitrine FR et EN

Le [contrôle en lecture seule de 17 h 13 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48529510562/job/149557921854) confirme le site et le portail sur `614870c04ee4bd4887f4b870e7f4f436004bcc2b` et l’API sur `614870c04ee4`. Il précède le correctif de la vitrine. Vérifier la nouvelle révision après publication et distinguer la version du site des preuves télécom.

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


# MIMT — Déploiement et preuve de publication

## 5 décembre 2026, 20 h 27 HNE — P0 production bloquée; contrôle reproductible des versions

**Source vérifiée :** `takatakca/mimtcaapp`, `main` **`8481cacc2773f5833d19b232280d5d4c5addf1a4`**, PR #127 fusionnée (test chiffré affilié non probabiliste), PR #126 fusionnée (finalisation financière atomique). Actions [CI #47576048856](https://github.com/takatakca/mimtcaapp/actions/runs/47576048856) et [PostgreSQL #47576048857](https://github.com/takatakca/mimtcaapp/actions/runs/47576048857) `completed/success`. Aucune PR ouverte au début de cette reprise.

**Déploiement refusé/non confirmé :** [API Deploy #47590858954](https://github.com/takatakca/mimtcaapp/actions/runs/47590858954) : POST Coolify `/api/v1/deploy` → **HTTP 401**, donc aucune publication certifiée. [Web Auto deploy #47576235562](https://github.com/takatakca/mimtcaapp/actions/runs/47576235562) : **120/120 manifestes** ont indiqué `6aa4cc758591627e54deb42244b792a7663bc0ac`, pas le `8481cacc` attendu. Les trois URL ne sont pas résolues depuis le runtime ChatGPT de cette session (résolution DNS locale), sans que cela signifie une panne extérieure. Un `/readyz` sain avec un vieux SHA ne prouve pas un déploiement.

**Dépendance administrative tracée :** [issue #128](https://github.com/takatakca/mimtcaapp/issues/128). Propriétaire/administrateur Coolify : vérifier la capacité du VPS et les ressources MIMT; créer/autoriser un nouveau jeton API Coolify (lecture + déploiement); remplacer uniquement le secret privé GitHub Actions **`COOLIFY_TOKEN`**. Le jeton ne doit pas être exposé. Ne pas supprimer de volumes, de données ni de sauvegardes; ne pas réessayer le même jeton 401 en boucle.

**Tâche de code distincte en branche :** `agent/verify-live-surface-shas-20261205`, non fusionnée. `scripts/deploy/verify-live-surfaces.mjs` compare les manifestes complets de `mimt.ca` et `app.mimt.ca`, puis le préfixe SHA de `api.mimt.ca/readyz` avec `main`, et exige base, schéma, Twilio, Stripe prêts. Trois GET non mutateurs, pas de client ni fournisseur contacté pour une action réelle; aucune donnée sensible affichée. `scripts/deploy/verify-live-surfaces.test.mjs` : **8 tests hermétiques** (8/8 exécutés localement sur Node, CI exacte à vérifier). `.github/workflows/verify-live-shas.yml` : contrôle manuel `main` courant uniquement, sans secret ni déploiement. `.github/workflows/ci.yml` exécute les tests. WORKLOG et les cinq documents de relève sont actualisés. **Commits poussés branche** : `49b5e1a0df4d38403d1057f58cce29c4809457af` (claim), `bc9dc965d5b310e5866909707fc3783cf6b12f7a` (script), `7bd82945da71c7ccf40c1ce438f3250d3fb1af8d` (tests), `c3b5392ce7f0f5a4a8e229ef1012a18ffe6d2fbb` (CI/workflow). Lire la PR et son dernier SHA après documentation.

**Prochaine action exacte :** vérifier CI de la PR, la laisser non fusionnée tant que `main` est derrière en production; réparer `COOLIFY_TOKEN` par le propriétaire, déployer `main` vert, comparer les 3 SHA publics puis diagnostiquer `+18553286228` avec session admin (issues vides), contrat/consentement BesoinAvocat, **un appel consenti non urgent** et réception signée des événements `call.ringing`, `call.answered`, `call.completed` avec rapprochement du débit. Pas de test 9-1-1, de secret, de changement AdMob TODO(launch) ni de PR #77/#81.


---


## 5 décembre 2026, 22:12 UTC — Échec de test identifié, SHA live indépendant

Main **d7fed35d** contient #126 et exactement l'arbre `ad4ff91` de la correction relue. Le candidat PR a 956 tests PostgreSQL réussis sans ignoré; la première exécution PG push a 955 réussites et un faux positif de chiffrement affilié (`555` apparu dans du base64 aléatoire). Relance ciblée du job 145845993897 et correction isolée du test, sans toucher à la cryptographie ni aux services.

Le run vitrine 47574062237 de l'ancien main daf9 est devenu `success` parce que main avait avancé, après 33 sondes restées sur 6aa; il ne prouve aucune publication de daf9. Le nouveau suivi 47575134554 cible d7. Derniers GET publics à 22:09 UTC : site/app/API **6aa4cc75**. Attendre les manifestes exacts et `/readyz.build.commit`, puis les gardes de signature/authentification. Ne pas confondre CI, intégration de branche, demande de build et SHA effectivement servi.

## 5 décembre 2026 — Revue de reprise des appels et réception réelle

La lecture publique du 5 décembre à 21:43 UTC confirme `main` **6aa4cc758591627e54deb42244b792a7663bc0ac** sur les manifestes du site et de l'app; `/readyz.build.commit` = `6aa4cc758591`, base disponible et schéma courant. Le POST Twilio vide sans signature a répondu **403** à 21:55 UTC; l'API partenaire sans clé répond **401**. Les anciens blocages de SHA des notes ci-dessous sont historiques. Ces lectures ne prouvent aucun appel réel. Le portail BesoinAvocat sert maintenant `app-mode.js` identique au blob GitHub `f98e56a0` de son `main` `d50529a0`.

La revue indépendante de la PR #122 (`a2f677a6`) a reproduit trois défauts : clôture d'un appel encore vivant par son âge, famine derrière les 50 premières lignes et perte définitive du débit/outbox après une panne. La branche **fix/partner-call-atomic-reconcile-20261205**, issue de #122, corrige ces points avec transaction atomique, rotation keyset et exclusion des passages concurrents. Les callbacks tardifs de jambe ne réécrivent plus un appel finalisé. Aucune migration ajoutée, aucun appel réel, aucun déploiement déclenché. Preuves, limites et prochaines actions : [revue détaillée](MIMT-PARTNER-RECONCILIATION-REVIEW-2026-12-05.md).

**Validation locale :** 956/956 tests API sur PostgreSQL 17.11 réel, zéro ignoré; 31 migrations vérifiées deux fois, TypeScript et compilation réussis.

**Suite :** revue/CI distante de cette correction, intégration dans #122 puis revue du candidat complet avant `main`; ensuite vérifier le nouveau SHA en production et effectuer les appels autorisés A/B/C. Ne pas réactiver automatiquement les anciens dossiers partiellement finalisés : leur registre doit d'abord être rapproché.


## Vitrine mimt.ca — 5 décembre 2026, 17:05 UTC (claude, session 013t9Luz)

« Auto deploy MIMT website » échouait sur `44763291` (run 47526011920) et `c62835cf` (run 47532515804) : `COOLIFY_TOKEN` refusé (HTTP 401) par Coolify, ce qui raccourcissait l'attente à 3 minutes alors que la construction Coolify déclenchée par la poussée prend plus longtemps. Le site se publie quand même : relance du run 47532515804 (tentative 2, 16:49 UTC) verte, `mimt-release.json` = `c62835cf97d218f6f923b3a208fcd39ed5957f5a`. Correctif sur `claude/kind-ramanujan-qojntc` : attente fixe de 30 minutes, annotation `COOLIFY_TOKEN rejected`, garde CI. Détail signé : [MIMT-WEBSITE-DEPLOY-2026-12-05.md](MIMT-WEBSITE-DEPLOY-2026-12-05.md). **Propriétaire :** nouveau jeton API Coolify (lecture + déploiement) dans le secret `COOLIFY_TOKEN`.

**Contrôle additionnel de la PR #121 (5 décembre 2026) :** Actions [CI #47491367660](https://github.com/takatakca/mimtcaapp/actions/runs/47491367660) **completed/success** (jobs check et e2e) pour le code et la relève SHA `372d568eb5f0e38a911d437d6ba38862e748bcb4`. Le présent commit de suivi fera avancer le SHA de PR; vérifier sa nouvelle CI avant fusion. PR #121 demeure **ouverte/non fusionnée**, car le disque VPS saturé et les erreurs Coolify HTTP 500 / 401 subsistent. Aucune preuve de release API exacte ni appel réel, aucun nouveau déploiement déclenché. Prochaine action : traiter PR #120 (disque/inodes/jeton Coolify), puis approuver fusion et déploiement et confirmer le SHA live / Twilio / webhook / appel consenti.


## Garde API de production — 5 décembre 2026 (branche en CI)

La vérification `scripts/deploy/verify-api-production.mjs` impose `/healthz.ok=true`, `/readyz.ok=true`, `db=up`, `schema=current`, Twilio et Stripe configurés, et `build.commit` égal au SHA Git exact lancé (12 caractères). Elle envoie un POST **sans signature et sans paramètres d'appel** sur `/webhooks/twilio/voice/inbound` (attendu 403, aucune émission téléphonique), puis un GET **sans clé partenaire** sur `/v1/partner/members` (attendu 401, preuve limitée que la route est active et protégée). C'est un contrôle d'accès non destructif, pas une preuve d'appel réel ni de webhook sortant BesoinAvocat. Dix tests Node sans réseau sont exécutés par la CI. Le workflow manuel refuse une branche autre que `main`, un SHA supplanté ou sans CI green. Les secrets `COOLIFY_URL`, `COOLIFY_TOKEN`, `COOLIFY_API_UUID` restent dans GitHub Secrets.

**Blocage constaté :** Coolify 500 dans Actions #47489567664, puis 401 dans #47489644938; PR #120 rapporte vps1 plein, l'API live plus ancienne que main. Pas de redéploiement réussi ni appel réalisé. Après nettoyage VPS non destructif et remise en état de l'API token, utiliser le workflow manuel GitHub Deploy sur `main`, puis archiver ses preuves; ne pas contourner ces contrôles.

## Récupération de la vitrine CRYPT4

Le contrôle de publication [47426206014](https://github.com/takatakca/mimtcaapp/actions/runs/47426206014) a expiré. MIMT.CA servait toujours `c773cfc` et les deux routes CRYPT4 renvoyaient 404. Après une CI réussie sur `main`, le workflow peut demander une seule relance pour `mimt-web` en vérifiant son domaine, son dépôt et sa branche via Coolify. Les secrets Coolify existants doivent autoriser la lecture des applications et leur déploiement. Le manifeste et les réponses HTTP restent la preuve de mise en ligne. Le [run 47473332319](https://github.com/takatakca/mimtcaapp/actions/runs/47473332319) a confirmé un HTTP 500 de l’index Coolify des applications. En cas de même erreur, essayer l’index des ressources puis lire mimt-web par UUID. La variable d’environnement GitHub COOLIFY_WEB_UUID peut aussi cibler l’application si les index sont indisponibles. La vérification de son domaine, dépôt et branche s’applique dans les deux cas.

## CRYPT4 — 4 décembre 2026

Les routes `/securise/` et `/en/secure/` font partie de l’export statique. Après publication, comparer `/mimt-release.json` au commit attendu et vérifier les deux réponses HTTP et leur titre. L’environnement privé CRYPT4 suit sa propre chaîne de livraison.

## Vérification reprise du 29 octobre 2026

Actions #40846814733 : vérification réussie du manifeste public `mimt-release.json` au SHA `93d303d0e3128652e5a0230edc2d61c77acd34c9` après plusieurs lectures anciennes; ce contrôle valide **la vitrine seulement**. Actions #40846623390 : déploiement API demandé à Coolify, `healthz` et `readyz` passés, sans API commit/version certifié dans les journaux. Surveillance #40935863819 : trois services UP. L'ancien workflow manuel `deploy.yml` garde encore des portées FTP obsolètes; la PR #77 les retire, ne pas utiliser ces portées. L'issue #69 reste le suivi des preuves. La correction MON-ALERT-01 (PR #85 fusionnée sur main au SHA 540b295c; publication exacte encore non démontrée) ajoute des erreurs de notification visibles et la vérification `schema=current` dans la surveillance, sans toucher aux déploiements ou aux données clients.

## Reprise vérifiée — 26 octobre 2026, Codex

PR #63–#68 fusionnées, main vérifié c308dd8; CI 40420964736 réussie. Publication 40421110321 échouée : manifeste 8d38458 pendant 60 essais. Surveillance 40438511037 : trois services UP, sans comparaison de SHA. Les crédits ont bloqué la revue automatique Claude, pas la sauvegarde des modifications.
**État : vérification documentaire terminée; finalisation production bloquée par accès Coolify/réseau et tests réels.**
La démo IA a une preuve d'activation le 25 octobre; sa disponibilité actuelle contredit le journal du 26 et reste à contrôler avant de demander une clé.
Voir [la vérification finale](FINAL_AUDIT_2026-10-26.md) et [l'action #69](https://github.com/takatakca/mimtcaapp/issues/69) : preuves, limites et prochaines étapes exactes. Les sections datées plus anciennes ci-dessous sont historiques.


## API publiée — 25 octobre 2026, activation Anthropic

- Révision déployée : `c27010bd83d37a4e9d681f6005df58641839f101`, CI `40174104925` réussie avant publication.
- Coolify : déploiement manuel `linln0s30zq4vib8j514clio`, début 14:01:35 UTC, conteneur sain à 14:05:10, mise à jour roulante terminée à 14:05:15 UTC. La clé a été saisie par le propriétaire; aucune valeur lue ou enregistrée par l'agent.
- Contrôles après publication : HTTP 200 `/healthz`, `/readyz` (`db:up`, `schema:current`), `/v1/public/ai-demo/status` (`available:true`). Trois réponses fournisseur réelles en français via POST `/v1/public/ai-demo` (restaurant, soutien, rendez-vous); parcours restaurant dans mimt.ca terminé avec confirmation et ticket fictifs.
- Aucun SMS réel, rendez-vous réel ou commande réelle créé. Aucun déploiement webphone/mobile effectué; aucune certification télécom ou des fonctions IA privées depuis ces seuls essais.

## Reprise du 25 octobre 2026 — sauvegardes

Base revue `9605bee5417c5a5e7cefef74028d17f796cc1dd8` : CI `40083012517`, PostgreSQL `40083012511`, publication vitrine `40083110006` réussis; manifeste vitrine correspondant. App encore `612284efba406d3bf708f2a4e0c574000fde5fed`; aucun nouveau déploiement webphone/API dans cette reprise. Sauvegardes Coolify quotidiennes locales et première restauration réelle isolée terminées : preuve actuelle dans `MIMT-BACKUPS.md`. Le calendrier fonctionne; R2, restauration distante et livraison d'alertes restent à configurer. Absence de clé Anthropic confirmée dans l'API MIMT.


## Contrôle direct du 24 octobre 2026 (Codex)

Baseline examinée : `25a0520db3568397c5d50e3950f9aac6cd4e9424`. Au dernier contrôle HTTP, le manifeste de la vitrine sert ce SHA; celui d'app.mimt.ca sert encore `612284efba406d3bf708f2a4e0c574000fde5fed`. L'app répond sur `/connexion/texto`. API : health/readiness HTTP 200, `db:up`, `schema:current`; démo IA `available:false`. Aucun redéploiement, secret changé, numéro acheté ou backup de production effectué par Codex dans cette intervention. Avant toute action, relire HEAD et les publications car d'autres agents publient aussi. Les variables IA serveur sont désormais listées dans `.env.example`; le plan d'activation et ses accès sont dans `MIMT-ACTIVATION.md`.


Vérifié au 2026-10-14. Repository `takatakca/mimtcaapp`, branche `main`. Node 22, pnpm 10.28.0. **Ne pas lancer de builds Node directement sur MochaHost** : GitHub Actions compile les artefacts statiques.

## Environnements

| Nom | Origine | Destination | Procédure |
| --- | --- | --- | --- |
| `mimt.ca` | `apps/web/out/` (Next.js statique) | Coolify vps1, application `mimt-web` (nginx), depuis le 26 octobre 2026 | Coolify construit `main` à chaque poussée (la construction exécute `verify-out.mjs`); `auto-deploy-website.yml` confirme ensuite, après CI, que `mimt-release.json` sert le SHA testé. Plus de FTP. |
| `app.mimt.ca` | `apps/webphone/dist/` (Vite) | Coolify vps1, application `mimt-app` (nginx), depuis le 26 octobre 2026 | Coolify construit `main` à chaque poussée; `mimt-release.json` vient de `SOURCE_COMMIT`. Plus de FTP (portée `webphone` retirée de `deploy.yml` le 28 octobre 2026). |
| `api.mimt.ca` | `apps/api/Dockerfile` | application MIMT sur Coolify, proxy HTTPS vers 8080 | manuel (télécom, conformité et paiements restent des portes de lancement) |
| PostgreSQL | `mimt-prod-postgres` | PostgreSQL privée sur Coolify | migration explicite, sauvegardes/restore séparés |

## Secrets GitHub (noms seulement)

- API : `COOLIFY_URL`, `COOLIFY_TOKEN`, `COOLIFY_API_UUID` (lus par `deploy.yml`).
- Variables non secrètes : `API_URL`, `TAKATAK_ISSUER`, `TAKATAK_CLIENT_ID`, `FORMS_ENDPOINT`.
- Anciens secrets FTP (depuis le 28 octobre 2026, plus aucune publication ne les lit) : `MOCHAHOST_APP_FTP_SERVER`, `MOCHAHOST_APP_FTP_USERNAME`, `MOCHAHOST_APP_FTP_PASSWORD` et la variable `FTP_PROTOCOL` peuvent être supprimés de GitHub. `MOCHAHOST_FTP_SERVER`, `MOCHAHOST_FTP_USERNAME`, `MOCHAHOST_FTP_PASSWORD` ne servent plus qu'au diagnostic manuel en lecture seule `diagnose-ftp-paths.yml`.

Ne jamais inclure des valeurs dans un commit, une URL, un journal ou une réponse publique.

## Notifications push natives (variables de l'API, noms seulement)

Toutes optionnelles : un fournisseur dont les variables manquent ou sont invalides est ignoré en silence (jamais une erreur d'appel). Aucune valeur dans git.

- **FCM** (Android Google Play) : `FCM_PROJECT_ID`, `FCM_SERVICE_ACCOUNT_JSON_BASE64` (JSON de compte de service Firebase encodé en base64).
- **APNs** (iOS) : `APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_PRIVATE_KEY_BASE64` (clé .p8 PEM en base64), `APNS_BUNDLE_ID`, `APNS_ENVIRONMENT` (`production` par défaut, ou `development`).
- **Huawei / Amazon** : `HMS_PUSH_APP_ID`, `HMS_PUSH_APP_SECRET`, `ADM_CLIENT_ID`, `ADM_CLIENT_SECRET`.
- FCM et APNs n'envoient jamais l'appel entrant : Twilio Voice le livre déjà (docs/DECISIONS.md, 2026-12-10). Aucun envoi réel vers FCM/APNs n'est vérifié tant qu'un essai sur appareil n'a pas eu lieu.

## Contrôles de livraison

1. Une modification sur `main` déclenche `CI` : installation figée, compilation du paquet partagé, TypeScript, tests unitaires, sites statiques, e2e Playwright et vérifications de sécurité du webphone.
2. Lorsque la CI d'un **push de la branche main** réussit, `Auto deploy MIMT website` commence par le job `release-candidate` (comparaison du SHA CI à `main`). Un ancien commit est **ignoré avant les installations/builds**. Si le SHA est encore courant, `deploy-website` construit ce commit et refait la comparaison dans `release-gate` juste avant FTP. **Un workflow vert dont le job d'envoi est `skipped` ne prouve aucune nouvelle publication.** Vérifier les étapes `Upload` et `Confirm` comme `success` pour annoncer une livraison.
3. Le site publié doit contenir `/mimt-release.json`, par exemple `{"commit":"<sha de 40 caractères>"}`. Le contrôle HTTP compare l'identifiant servi au SHA de la CI, et vérifie la présence de la marque française MIMT et l'absence des anciennes références Fongo. Un transfert seul n'est pas une preuve de succès.
4. Publication manuelle de l'API : GitHub → Actions → **Deploy** → Run workflow → portée `api`. Depuis le 28 octobre 2026, ce workflow ne publie plus les sites : Coolify construit `mimt.ca` et `app.mimt.ca` depuis `main`. La CI échoue si `deploy.yml` contient à nouveau un envoi FTP.
5. Le portail (`app.mimt.ca`) est construit par Coolify (`mimt-app`, nginx) : vérifier que `https://app.mimt.ca/mimt-release.json` donne le SHA de `main`, puis le titre `MIMT Web`, `/connexion` et `/messages`. Le `.htaccess` Apache reste dans le build pour mémoire. Vérifier les assets et TLS indépendamment.
6. **Preuve du build servi (2026-12-03)** : `GET /` et `GET /readyz` donnent `build.commit` (commit Git construit par
   Coolify, si « Include Source Commit in Build » est coché dans Coolify › API, sinon `null`), `build.latestMigration`
   (la dernière migration que ce code attend) et `build.startedAt` (démarrage du processus). Un redéploiement est prouvé
   quand `build.commit` vaut la tête de `main` voulue (ou, à défaut, quand `startedAt` change). Ne jamais écrire
   « déployé » sans cette lecture.
7. L'API nécessite `GET https://api.mimt.ca/healthz` -> `ok:true` et `GET /readyz` -> `ok:true, db:up`. Cela **ne valide pas** appels, SMS, 9-1-1, billing ou conformité.
7. Pour un échec : ouvrir l'étape exacte dans GitHub Actions, classifier DNS/TLS/auth/transfert/docroot/schéma/health, corriger la cause, et éviter de relancer la même erreur sans modification.

**État confirmé le 14 octobre :** [CI 38622709087](https://github.com/takatakca/mimtcaapp/actions/runs/38622709087) et [publication 38622899829](https://github.com/takatakca/mimtcaapp/actions/runs/38622899829) ont réussi au SHA `024dc80ce6de9a8cee5d9bb1ea90ec08ded4ea59`. Une révision ultérieure doit être vérifiée séparément; les envois FTPS `skipped` ne changent pas la production. Les adaptateurs `LogNotifier` et `LogEmailSender` n'envoient pas de messages et ne doivent jamais écrire de contenus clients dans les logs.

## Preuves récentes — 16 octobre 2026

La CI du consentement par utilisateur ([38949670716](https://github.com/takatakca/mimtcaapp/actions/runs/38949670716)), les tests PostgreSQL ([38949670692](https://github.com/takatakca/mimtcaapp/actions/runs/38949670692)) et la publication **du site vitrine seulement** ([38949802395](https://github.com/takatakca/mimtcaapp/actions/runs/38949802395)) ont réussi au SHA `e71fefe21d81fe82aabf95a8f8ec1aa3cc0367d6`. La route API `GET /v1/consents` reste dans le code jusqu'au **déploiement manuel et contrôle de l'API**; ne pas la déclarer disponible depuis la seule réussite du site vitrine. Le commit mobile `b4b0c873...` (effacement local de personnalisation à la déconnexion mobile) et son test `4b3a6d50...` ont passé la CI [38950202953](https://github.com/takatakca/mimtcaapp/actions/runs/38950202953). Les modules API et mobile nécessitent toujours leur publication manuelle autorisée.

## Débogage reproductible

```bash
pnpm install --frozen-lockfile
pnpm --filter @mimt/shared build
pnpm typecheck
pnpm test
pnpm --filter @mimt/web build
pnpm --filter @mimt/webphone build
curl -fsS https://mimt.ca/mimt-release.json
curl -fsS https://api.mimt.ca/healthz
curl -fsS https://api.mimt.ca/readyz
```

Les requêtes sont **en lecture seule** et échouent si DNS/TLS n'est pas disponible. Pour l'app : vérifier dans un navigateur sans cache `https://app.mimt.ca/connexion` et `https://app.mimt.ca/messages`.

**Attention** : `MOCHAHOST_APP_FTP_SERVER` était invalide à la dernière publication manuelle examinée (run 38116824409). Il faut un véritable **nom DNS FTP**, sans `ftp://`, numéro de port ni répertoire. Ne pas réutiliser l'identifiant FTPS du site vitrine sur la racine du portail.

## Sauvegarde chiffrée PostgreSQL privée (outil prêt, production non configurée)

`bash scripts/db/backup-mimt.sh` est un utilitaire **manuel / cron Coolify séparé**; il ne migre rien, ne restaure rien et n'exécute aucune transaction d'écriture. Il fait un `pg_dump --format=custom` **sans archive en clair sur disque**, chiffre le flux avec une **clé publique age** et envoie l'objet chiffré en S3 avec chiffrement côté stockage (`--sse AES256`). Il contrôle les octets de l'objet distant. La script refuse toute base autre que `mimt_production`, le rôle inattendu ou un hôte Supabase. Le test CI `bash scripts/db/test-backup-mimt.sh` simule les fournisseurs sans accès ni secret réel.

Conditions à mettre dans un environnement de sauvegarde privé (noms seulement, ne pas coller de valeurs dans GitHub) :

- Accès PostgreSQL privé : `PGHOST`, `PGPORT`, `PGUSER=mimt_owner`, `PGDATABASE=mimt_production`, `PGPASSWORD`, **`PGSSLMODE=verify-full`** et CA TLS authentique correspondant au nom de l'hôte; le mot de passe n'apparaît pas dans les arguments de commande. La sauvegarde refuse le mode TLS permissif; configurer le certificat avant le premier lancement.
- Chiffrement : `MIMT_BACKUP_AGE_RECIPIENT` (**clé publique** age uniquement). Conserver la clé de déchiffrement séparément, avec procédure de récupération.
- Stockage hors hôte : `MIMT_BACKUP_S3_BUCKET`, facultatif `MIMT_BACKUP_S3_PREFIX`, identifiants AWS/compatible provenant d'un gestionnaire de secrets. Privilégier un coffre avec versioning, règles de rétention et suppression bloquée.
- Exécutables disponibles dans l'environnement de sauvegarde : `pg_dump` (version compatible PostgreSQL 17), `age`, `aws`, Bash. Planifier une cadence quotidienne *après* validation humaine du stockage et des coûts. Alerter si un job échoue ou aucun objet récent n'existe.

**Restauration de preuve obligatoire :** créer une base **jetable**, hors production et distincte de `mimt_production`, avec des autorisations minimales; télécharger un objet chiffré, puis `age --decrypt -i /chemin/protégé/identité.age` en flux vers `pg_restore --no-owner --no-acl` sur cette base jetable. Contrôler les tables, le contenu attendu de façon non sensible et les migrations, puis détruire l'environnement d'essai. Ne jamais diriger cette commande vers la production ou la base TAKATAK. Le contrôle de taille S3 du script **ne prouve pas** qu'une restauration fonctionne.

Documents complémentaires : [MIMT-LAUNCH.md](MIMT-LAUNCH.md), [MIMT-SELFHOSTED-POSTGRES-RECOVERY.md](MIMT-SELFHOSTED-POSTGRES-RECOVERY.md), [issue #5](https://github.com/takatakca/mimtcaapp/issues/5).


## Reprise MIMT mobile — 2026-12-08 16:46 HNE
- **Verdict : NON TERMINÉ / lancement bloqué propriétaire.** Main au début de la passe : 818bea535d28f70cd978c82bf7bd52c9421a45c4. CI exacte 48163631125 SUCCESS (check, e2e); PostgreSQL 48163631086 SUCCESS (repo-contract-tests, postgres-schema). Build mobile 48136686463 SUCCESS sur SHA mobile fusionné 13f2ba33be46eb6686a903f1c21a655fc60ca5d7 : Android, iOS Simulator, Huawei companion et Amazon companion tous SUCCESS; debug/test uniquement, pas de binaire signé ni QA appareil réel. PR #145, #146, #147, #149, #150, #151, #152 et #153 fusionnées. Aucun Mobile test build sur SHA main 818bea53 exact.
- Page publique mimt.ca indique toujours « Apps iPhone et Android : soyez avisé à leur sortie »; aucune fiche magasin publique. app.mimt.ca et api.mimt.ca/readyz non accessibles depuis l'environnement; pas de preuve fraîche de publication API/app. Ne pas déclarer LIVE.
- Bloqueurs : comptes/fiche Play et App Store Connect, signatures EAS, Firebase/FCM et APNs VoIP, secrets de build uniquement dans consoles sécurisées, AAB/IPA signés, QA iPhone/Android réels, push et appels non urgents autorisés, Amazon/Huawei comptes/appareils et limite push, revue Loi 25/ÉFVP/9-1-1. API production reste gated O-14/Coolify/COOLIFY_TOKEN/EMAIL_API_KEY; pas de contournement.
- Benchmark mobile Fongo Works : avantage MIMT = SMS/MMS natifs, IA, masquage, TAK Auth multi-entreprises; Fongo garde un prix Pro agressif et une app déjà établie. RingCentral RingEX est le benchmark PBX; rapport conservé.
- Cette passe n'a effectué aucun paiement, changement de secret/console, appel réel, test 9-1-1, déploiement, publication ou soumission magasin. Rapport complet : docs/MIMT-MOBILE-FINALIZATION-2026-12-08.md.
