# MIMT — État vérifié du projet

## 5 décembre 2026 — reprise GPT-6, contrôle après PR #126

**Fusion effectuée :** PR [#126](https://github.com/takatakca/mimtcaapp/pull/126), nouveau `main` `d7fed35da082d0a59c688fae6e5ae4b9535a9c7b`. Cette PR apporte la clôture atomique des appels partenaires (une transaction PostgreSQL pour durée, débit crédits, finalisation et événement `call.completed`), lecture Twilio non destructive des fins manquantes et curseur keyset. Vérifications du SHA source `c40c5593ed862e00cd2f99fd4f126240e6082309` : CI #47574654731 et PostgreSQL #47574654732 réussies.

**Contrôle après fusion :** CI du nouveau `main` [#47574938717](https://github.com/takatakca/mimtcaapp/actions/runs/47574938717) réussie, mais la suite PostgreSQL [#47574938731](https://github.com/takatakca/mimtcaapp/actions/runs/47574938731) a échoué avec **955/956 tests réussis**, seul `apps/api/test/affiliates.test.ts` en échec. La chaîne chiffrée aléatoire contenait la courte séquence `555`, sans divulgation de numéro; assertion probabiliste incorrecte. Correctif sur `fix/affiliate-ciphertext-test-20261205` : exiger le préfixe de chiffrement `v1.`, l'absence des valeurs personnelles complètes et conserver le test de déchiffrement. Aucun mécanisme de chiffrement de production modifié, aucun test ignoré.

**Production :** dernier SHA API/manifestes documenté par revue du 5 décembre 21:43 UTC = `6aa4cc758591` (`readyz db:up schema:current`), et les routes partenaire sans clé (401) / Twilio sans signature (403) ont été contrôlées. **Aucune preuve que le SHA `d7fed35` ni le correctif test soient déjà publiés.** Les lectures directes par cet agent échouent en résolution DNS (pas une preuve de panne). Le déclenchement API GitHub `COOLIFY_TOKEN` refusait HTTP 401 : le propriétaire/technicien doit corriger cette autorisation par voie privée. Attendre CI + PostgreSQL verts sur le correctif, puis fusionner; demander le déploiement API sur le `main` final, prouver le SHA `/readyz.build.commit`, diagnostiquer le numéro `+18553286228` (`issues: []`), faire un appel non urgent réellement consenti et vérifier les événements signés jusqu'au portail BesoinAvocat et le solde de crédits. Aucune intervention sur 9-1-1, numéros historiques, AdMob TODO(launch) ou PR #77/#81.

**Fichiers modifiés :** `WORKLOG.md`, `apps/api/test/affiliates.test.ts`, les cinq `docs/` de relève. **Commits poussés sur la branche** : `4a48798e16eaedfb010f1df8a493be6e56904f80` (claim), `259de0d59cda83c94b272aa0336991a87672a91c` (test), `9c0b417d0b926e44885483d68677bf2bfe993609` (correctif de l'expression). Consulter le commit de documentation après push. **Prochaine commande :** vérifier les deux workflows de la PR sur son HEAD; si verts, fusionner dans `main`, recontrôler la CI/PostgreSQL; le déploiement API exige toujours une preuve de version et les accès Coolify valides.


---


## 5 décembre 2026 — Revue de reprise des appels et réception réelle

La lecture publique du 5 décembre à 21:43 UTC confirme `main` **6aa4cc758591627e54deb42244b792a7663bc0ac** sur les manifestes du site et de l'app; `/readyz.build.commit` = `6aa4cc758591`, base disponible et schéma courant. Le POST Twilio vide sans signature a répondu **403** à 21:55 UTC; l'API partenaire sans clé répond **401**. Les anciens blocages de SHA des notes ci-dessous sont historiques. Ces lectures ne prouvent aucun appel réel. Le portail BesoinAvocat sert maintenant `app-mode.js` identique au blob GitHub `f98e56a0` de son `main` `d50529a0`.

La revue indépendante de la PR #122 (`a2f677a6`) a reproduit trois défauts : clôture d'un appel encore vivant par son âge, famine derrière les 50 premières lignes et perte définitive du débit/outbox après une panne. La branche **fix/partner-call-atomic-reconcile-20261205**, issue de #122, corrige ces points avec transaction atomique, rotation keyset et exclusion des passages concurrents. Les callbacks tardifs de jambe ne réécrivent plus un appel finalisé. Aucune migration ajoutée, aucun appel réel, aucun déploiement déclenché. Preuves, limites et prochaines actions : [revue détaillée](MIMT-PARTNER-RECONCILIATION-REVIEW-2026-12-05.md).

**Validation locale :** 956/956 tests API sur PostgreSQL 17.11 réel, zéro ignoré; 31 migrations vérifiées deux fois, TypeScript et compilation réussis.

**Suite :** revue/CI distante de cette correction, intégration dans #122 puis revue du candidat complet avant `main`; ensuite vérifier le nouveau SHA en production et effectuer les appels autorisés A/B/C. Ne pas réactiver automatiquement les anciens dossiers partiellement finalisés : leur registre doit d'abord être rapproché.


## Twilio 855 / BesoinAvocat — 5 décembre 2026, 17:30 UTC (claude, session 013t9Luz)

Branche `claude/twilio-855-diagnostics-179649419815632` (nouvelle PR, après la fusion de #123) : le diagnostic admin `GET /v1/admin/twilio/diagnostics` donne, par numéro, la méthode voix, le status callback et sa méthode, l'app TwiML et le côté MIMT (type, état, entreprise, partenaire, route DID) avec une liste `issues`. Un status callback absent ou erroné sur le 855 empêcherait toute clôture d'appel partenaire (ni débit, ni `call.completed`). Contrat webhook MIMT ↔ portail BesoinAvocat vérifié dans les deux dépôts : identique. Tableau des corrections : `docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md`. PR #122 (fermeture des appels perdus) appartient à une autre session : non touchée. **Prochaine action :** fusion + déploiement API, lecture du diagnostic (855 : `issues: []`), puis l'appel d'essai consenti.

## Vitrine mimt.ca — 5 décembre 2026, 17:05 UTC (claude, session 013t9Luz)

« Auto deploy MIMT website » échouait sur `44763291` (run 47526011920) et `c62835cf` (run 47532515804) : `COOLIFY_TOKEN` refusé (HTTP 401) par Coolify, ce qui raccourcissait l'attente à 3 minutes alors que la construction Coolify déclenchée par la poussée prend plus longtemps. Le site se publie quand même : relance du run 47532515804 (tentative 2, 16:49 UTC) verte, `mimt-release.json` = `c62835cf97d218f6f923b3a208fcd39ed5957f5a`. Correctif fusionné (PR #123, `193f309`) : attente fixe de 30 minutes, annotation `COOLIFY_TOKEN rejected`, garde CI. Vérifié : run 47547008313 vert, mimt.ca sert `193f309` (construction Coolify ≈ 14 min). Détail signé : [MIMT-WEBSITE-DEPLOY-2026-12-05.md](MIMT-WEBSITE-DEPLOY-2026-12-05.md). **Propriétaire :** nouveau jeton API Coolify (lecture + déploiement) dans le secret `COOLIFY_TOKEN`.

**Contrôle additionnel de la PR #121 (5 décembre 2026) :** Actions [CI #47491367660](https://github.com/takatakca/mimtcaapp/actions/runs/47491367660) **completed/success** (jobs check et e2e) pour le code et la relève SHA `372d568eb5f0e38a911d437d6ba38862e748bcb4`. Le présent commit de suivi fera avancer le SHA de PR; vérifier sa nouvelle CI avant fusion. PR #121 demeure **ouverte/non fusionnée**, car le disque VPS saturé et les erreurs Coolify HTTP 500 / 401 subsistent. Aucune preuve de release API exacte ni appel réel, aucun nouveau déploiement déclenché. Prochaine action : traiter PR #120 (disque/inodes/jeton Coolify), puis approuver fusion et déploiement et confirmer le SHA live / Twilio / webhook / appel consenti.


## 5 décembre 2026 — API live et MIMT Connect

La PR #118 est fusionnée au commit `8ce99ad1` et sa CI est verte, mais l'API live était encore au SHA `c773cfc` selon la note d'exploitation de la PR #120. Les essais de déploiement #47489567664 (Coolify 500) et #47489644938 (401) ont échoué; saturations disque rapportées pour vps1. Le site public échoue également au contrôle de nouveau manifeste (#47486208465). Priorité code: garde de publication vérifiant SHA API exact, migration current, Twilio/Stripe et les protections de signature/clé; correctif sur branche `fix/mimt-api-live-release-proof-20261205`, en attente de CI et d'une restauration fiable de la capacité VPS. **Aucun appel réel, webhook signé ou E911 certifié par cette vérification.**

## Partenaire BesoinAvocat — 5 décembre 2026

Audit du code de `main` `8ce99ad1` : webhook voix Twilio et parcours partenaire (tarif 2 crédits/min) complets, sauf la fermeture d'un appel dont le statut final est perdu (corrigée dans la PR de la branche `claude/adoring-faraday-eu7mxd`, en attente de CI et de fusion). Rien n'est déployé par cette session; `api.mimt.ca` n'est pas joignable depuis le conteneur de l'agent (proxy), l'état en ligne n'est donc pas revérifié ici. Voir [MIMT-REDEPLOY-BESOINAVOCAT.md](MIMT-REDEPLOY-BESOINAVOCAT.md).

## CRYPT4 — 4 décembre 2026

La vitrine de présentation entre dans l’export avec ses routes FR et EN. État vérifié en local avec 65 tests et 74 pages exportées. La publication doit être attestée par le manifeste MIMT. Le portail privé et la messagerie CRYPT4 suivent leur propre livraison.

## État vérifié le 29 octobre 2026

Dépôt actif confirmé par le dossier maître Drive : `takatakca/mimtcaapp`, `main` SHA `93d303d0e3128652e5a0230edc2d61c77acd34c9` (PR #84 fusionnée). CI `40846622396`, migrations standalone `40846622271` réussies. Publication vitrine `40846814733` : le contrôle GitHub Actions a confirmé que `mimt.ca` servait le manifeste du **SHA exact** le 29 octobre à 09:07 UTC. Déploiement API `40846623390` réussi côté workflow, mais pas de preuve visible du SHA exact de l'API ou du fonctionnement réel des services télécom. Uptime `40935863819`: 3 services UP. Le moniteur avait un risque de perte silencieuse des notifications GitHub; correction MON-ALERT-01 fusionnée via PR #85 (merge SHA 540b295c, CI PR #40946466956 et migrations #40946466884 réussies). Le SHA public de cette fusion n'est pas encore confirmé. Voir `docs/AGENT_HANDOFF.md`. État commercial non certifié.

## Reprise vérifiée — 26 octobre 2026, Codex

PR #63–#68 fusionnées, main vérifié c308dd8; CI 40420964736 réussie. Publication 40421110321 échouée : manifeste 8d38458 pendant 60 essais. Surveillance 40438511037 : trois services UP, sans comparaison de SHA. Les crédits ont bloqué la revue automatique Claude, pas la sauvegarde des modifications.
**État : vérification documentaire terminée; finalisation production bloquée par accès Coolify/réseau et tests réels.**
La démo IA a une preuve d'activation le 25 octobre; sa disponibilité actuelle contredit le journal du 26 et reste à contrôler avant de demander une clé.
Voir [la vérification finale](FINAL_AUDIT_2026-10-26.md) et [l'action #69](https://github.com/takatakca/mimtcaapp/issues/69) : preuves, limites et prochaines étapes exactes. Les sections datées plus anciennes ci-dessous sont historiques.


## IA activée — 25 octobre 2026

La clé Anthropic du propriétaire est enregistrée dans Coolify. API `c27010bd83d37a4e9d681f6005df58641839f101` redéployée avec succès (Coolify `linln0s30zq4vib8j514clio`, fin 14:05:15 UTC). Health/readiness HTTP 200, base et schéma courants; démo publique `available:true`. Trois scénarios ont reçu une vraie réponse IA en français; le site a terminé une commande fictive avec ticket affiché. Ce ticket ne prouve pas un SMS livré. Les fonctions privées résumés/assistant/réceptionniste attendent leurs tests avec compte, consentement, forfait et appel réels. Les autres blocages des six chantiers restent ouverts.

## Opérations vérifiées — 25 octobre 2026

Coolify est accessible et le travail a dépassé la préparation : sauvegarde quotidienne locale de `mimt_production` activée (07:00 UTC, rétention 3), exécution manuelle et première exécution planifiée réussies, puis **restauration réelle isolée réussie** (17 migrations, 4 tables lisibles). Voir `MIMT-BACKUPS.md`. Hors hôte R2 et alertes restent incomplets (0 stockage S3, aucun canal de notification). Clé Anthropic absente des variables MIMT; IA non activée. Authentification Cloudflare et navigateur GitHub non disponibles pour poursuivre leurs opérations. Aucun numéro acheté, aucun lancement magasins/CRTC ni déploiement API/webphone dans cette reprise.


## Vérification complémentaire du 24 octobre 2026 — activation

Voir `docs/MIMT-ACTIVATION.md` pour les six chantiers, les accès et leurs critères. Les observations ci-dessous remplacent les anciens blocages de disponibilité/FTP lorsqu'ils se contredisent : `app.mimt.ca/connexion/texto` répond et affiche le formulaire; la vitrine sert `25a0520`, l'app `612284e`. L'API répond HTTP 200 sur health/readiness, base et schéma à jour; la recherche 514 retourne 12 numéros. Cela ne valide pas la téléphonie. La démo IA reste indisponible (`available:false`); aucun ID GA4/Google Ads dans l'accueil servi. La connexion par texto a indiqué un code envoyé, puis l'a refusé comme invalide/expiré. Android reste bloqué par les quatre secrets de signature (run `40080169700`). Tests hermétiques sauvegarde réussis, mais aucune sauvegarde/restauration réelle prouvée dans cette intervention. Accès Coolify/R2/magasins/Google et revue légale encore requis.


Dernière revue : **2026-10-22**. Source de vérité : branche `main` de `takatakca/mimtcaapp`, `AGENTS.md`, `WORKLOG.md`, `docs/MIMT-LAUNCH.md`, GitHub Actions. Ce document distingue **code présent**, **tests CI** et **service réel opérationnel**.

## 22 octobre 2026 — héros et notification d'appel

PR #40 est sur `main` (`804956d7c0201c85be68025c1c8d780eb014caaf`) : le héros dit les textos @nom et les 120 minutes d'appels entre applications, et le Web Push « Appel entrant » part quand l'app sonne. **Le commit sur `main` n'est pas une publication.** `mimt.ca` se met à jour après la CI de ce commit. `app.mimt.ca` et `api.mimt.ca` attendent un Deploy manuel, portée `all`. Aucun de ces changements ne lance les appels, les textos ou le 9-1-1.

## Produits et propriétaires

| Périmètre | Code constaté | Vérification | Statut |
| --- | --- | --- | --- |
| Site vitrine `mimt.ca` | Next.js export statique, français/anglais, tarifs, aide, juridique | CI 38610373813 et auto-publication 38610692280 réussies au SHA `3fdcc676` | **En production comme vitrine/prélancement** |
| Webphone `app.mimt.ca` | React/Vite, appels WebRTC, SMS, messagerie vocale, PBX, AI, paramètres, PWA | CI et e2e en mémoire réussis sur les versions examinées; dernière publication manuelle 38116824409 : échec FTPS `ENOTFOUND` | **Code présent, déploiement non validé** |
| API `api.mimt.ca` | Fastify, appels/SMS/9-1-1, comptes, portabilité, facturation, webhooks, PBX | `/readyz` avec PostgreSQL privé déclaré OK le 2026-10-11 (issue #5); disponibilité du jour non revérifiée | **Base rétablie, lancement non certifié** |
| PostgreSQL MIMT privé | `mimt-prod-postgres` dans Coolify, migrations MIMT | Test de migrations GitHub 38181589120 réussi; sauvegardes/restauration non prouvées | **Protection des données à compléter** |
| Mobile iOS/Android | Expo React Native, Twilio Voice natif, onboarding, SMS, appels, contacts | CI TypeScript/tests; test sur appareils et publications magasins non prouvés | **Non lancé** |
| Revendeur Internet/mobile | Modèles d'offres et commandes, adaptateur de fournisseur | Accès commercial/API Vidéotron pas validé | **Dépendance externe** |

## Dernière intervention du 14 octobre 2026

Le flux `CI → Auto deploy MIMT website` publie déjà la vitrine; une exécution réussie a été constatée au SHA `3fdcc676`. Suite aux redéploiements répétitifs, le workflow compare maintenant le commit approuvé par CI à la tête distante de `main` juste avant l'envoi FTPS : une version dépassée est ignorée. La publication inclut aussi `mimt-release.json`, dont le SHA doit correspondre au commit réellement envoyé. La publication manuelle du site vérifie la même preuve. La CI et la nouvelle publication de ces modifications doivent être constatées indépendamment.

Le workflow manuel `Deploy` vérifie seulement les secrets utilisés par la portée choisie : `website`, `webphone`, `api` ou `all`. Les applications télécom ne sont **pas** ajoutées à la publication automatique.

## Bloquants explicites

1. Corriger la valeur GitHub `MOCHAHOST_APP_FTP_SERVER` (un hôte FTPS réel et résoluble), puis publier et tester `app.mimt.ca`, y compris les URL profondes et TLS.
2. Configurer des sauvegardes PostgreSQL chiffrées **hors hôte** et exécuter une restauration documentée sans toucher TAKATAK.
3. Certifier l'état de l'API, les migrations attendues, OAuth TAKATAK et les vrais flux Twilio sur un environnement contrôlé.
4. Valider le partenaire 9-1-1, les avis réglementaires, la confidentialité/Loi 25, les paiements Stripe/IAP, les paramètres de taxation et les accords fournisseurs avant activation commerciale.
5. Vérifier les connexions stockages MMS/voicemail, le service email, les offres/prix et les appareils iOS/Android réels.
6. Conserver le déploiement API **manuel** jusqu'aux autorisations opérationnelles. Aucune CI ne certifie les urgences.
7. Le script `scripts/db/backup-mimt.sh` de sauvegarde PostgreSQL privée, chiffrée age vers stockage S3 hors hôte, et son test hermétique `scripts/db/test-backup-mimt.sh` ont été ajoutés en octobre 2026. **Aucun backup de production, planification, stockage ou restauration réelle n'a été effectué par cette seule addition de code.**

## Publication vérifiée et confidentialité (14 octobre 2026)

La correction du contrôle GitHub Actions a réussi au commit `024dc80ce6de9a8cee5d9bb1ea90ec08ded4ea59` (CI [38622709087](https://github.com/takatakca/mimtcaapp/actions/runs/38622709087)). La **publication FTP avec validation HTTP du manifeste SHA** a réussi dans [38622899829](https://github.com/takatakca/mimtcaapp/actions/runs/38622899829). Ces preuves s'appliquent à la vitrine seulement, pas à la téléphonie.

Les adaptateurs de secours de notifications/logs ont été corrigés et testés dans le code pour ne jamais journaliser transcription, sujet d'email, numéro d'appelant ou destinataire; la CI de la nouvelle révision était encore en attente lors de la mise à jour. **Un adaptateur de log n'est pas un prestataire de notification** : l'envoi réel exige une intégration push/email certifiée et des accès fournisseur.

## Livraison consentements (16 octobre 2026)

- `GET /v1/consents` est implémenté côté API, authentifié, restreint aux décisions du compte connecté, réduit à la plus récente par catégorie et ne retourne ni IP ni historique complet. Les écrans Confidentialité mobile et webphone restaurent les valeurs enregistrées après reconnexion; les consentements publicitaires ne sont pas présumés accordés en cas d'échec réseau.
- **CI réussie :** [38949670716](https://github.com/takatakca/mimtcaapp/actions/runs/38949670716) ; **tests PostgreSQL réussis :** [38949670692](https://github.com/takatakca/mimtcaapp/actions/runs/38949670692) ; **site vitrine FTPS + preuve SHA :** [38949802395](https://github.com/takatakca/mimtcaapp/actions/runs/38949802395) au code `e71fefe21d81fe82aabf95a8f8ec1aa3cc0367d6`.
- L'effacement local de la personnalisation publicitaire à la déconnexion (`b4b0c873...`) est poussé; un test de régression isolé (`4b3a6d50...`) et la CI [38950202953](https://github.com/takatakca/mimtcaapp/actions/runs/38950202953) ont réussi. Cela ne remplace pas un test sur un appareil réel. **API, webphone et applications mobiles ne sont pas pour autant publiés en production.** L'identité TAKATAK reste centrale; les consentements sont des enregistrements propres à MIMT.

## Principes

TAKATAK est maître d'identité et des habilitations. MIMT est propriétaire des données télécom isolées; aucun secret, donnée client ou schéma du tableau de bord TAKATAK ne doit être copié ici. Chaque entreprise doit être isolée côté serveur. Le 9-1-1 n'est jamais bloqué par le forfait, un plafond ou une suspension; ses obligations de configuration/consentement restent en vigueur.

Suivi actif : [issue #5](https://github.com/takatakca/mimtcaapp/issues/5), [GitHub Actions](https://github.com/takatakca/mimtcaapp/actions), [checklist du lancement](MIMT-LAUNCH.md).
