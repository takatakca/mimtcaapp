## 2026-12-16 — Affichage public du forfait gratuit : correction en brouillon, aucune publication

Le contrôle de la vitrine a révélé des montants publics numériques pour le forfait Gratuit : page /forfaits (via `price()`), FAQ FR/EN, `llms.txt`, JSON-LD (Offer à 0.00) et texte source des cartes OG. La branche `codex/mimt-no-public-zero-price-20261216` prépare uniquement le libellé « Gratuit / Free » et la mention « avec publicités / with ads ». Les valeurs de `PLANS`, les prix payants, taxes et calculs ne changent pas. Le forfait reste réellement gratuit; aucun tarif client payant n'est modifié.

**Blocages avant fusion/publication :**
- Les PNG `apps/web/public/og/plans-fr.png` et `plans-en.png` sont des artefacts commités et doivent être régénérés à partir de `apps/web/scripts/og-cards.mjs`; ils n'ont pas encore été remplacés dans cette branche.
- La modification des cartes de prix/FAQ est visible. Brouillon seulement; Matt doit approuver explicitement chaque élément visuel avant fusion et toute publication. Aucun déploiement, merge ou prix modifié.
- CI doit être relue sur la tête finale. Ne pas confondre le code source OG modifié avec les PNG publics déjà commités.

Signé : OpenAI ChatGPT GPT-6.2 — 2026-12-16.

---

## 15 décembre 2026 UTC — Santé du tableau de bord interne

La branche `codex/mimt-dashboard-readiness-20261215` part de [#218](https://github.com/takatakca/mimtcaapp/pull/218), dernier commit de cette base vérifié sur GitHub `49bde352deea4682216a11ff2765ae83aac97e8b` (CI 49470800070 réussie). `apps/dashboard/app/sante/page.tsx` vérifie d’abord le droit d’accès. `lib/readiness.ts` refuse les réponses ambiguës et ne conserve aucun texte brut. Tests dans `apps/dashboard/test/`, procédure dans le README et CI mise à jour.

Node 22.24.0, pnpm 10.28.0, installation figée, typecheck, build, cinq tests et parcours serveur réussis. Chromium local a aussi vérifié six renvois anonymes, deux refus de session et sept réponses synthétiques. Aucun jeton réel. Aucune publication. Vérifier la CI de la nouvelle tête et intégrer la dernière version de #217 avant revue finale. Le tableau reste privé. En exploitation, le serveur utilise `MIMT_API_URL` et les droits de l’API relèvent de `CATALOG_ADMIN_USER_IDS`.

## Compléments historiques conservés de la branche #219

Base publiée `31d97be625747a37a0e8b5f159f791a1f22f57d9`, CI [49427347247](https://github.com/takatakca/mimtcaapp/actions/runs/49427347247) réussie. Sur `codex/mimt-recovery-sha-20261215`, voir [le diagnostic et les commandes](runbooks/mimt-reprise-web.md). Scripts de reprise, preuve API, workflows CI, site et API, instructions de publication mis à jour. 76 tests de scripts, 32 scénarios Chromium et 1 339 tests API sous PostgreSQL 17 réussis localement. Aucune publication. Vérifier les contrôles au SHA de revue, puis l’identité numérique exposée par Coolify avant intégration.

## 19 décembre 2026 HNE — Réservations sur conflit, Codex

[PR #231](https://github.com/takatakca/mimtcaapp/pull/231) — Le sélecteur web distingue recherche et libération. Le retour vérifie la réservation par GET avant de proposer le lien vers l’application. Tests Chromium FR/EN dans public-forms.spec.ts. Ne pas cumuler les changements API de #232.

Base `92962bbdf0124f02933e5a91f249e886aefefddc`, branche `codex/mimt-reservations-20261219`. Correctif privé vérifié par empreinte et appliqué aux dépôts numberHolds, à la route numberPicker et aux deux suites Vitest. Un refus 409 de B doit conserver A et son échéance. Cas supplémentaires avec deux connexions, conflit entre visiteurs et échec SQL à la réinsertion. La clé reste liée à l’IP et au processus. Aucun changement de fournisseur, de schéma ou de paiement. Vérifier CI, Chromium et PostgreSQL 17 sur le commit candidat. Seule une base jetable convient à TEST_DATABASE_URL. Aucune publication. Suivi dans [#128](https://github.com/takatakca/mimtcaapp/issues/128).

## 15 décembre 2026 UTC — Dépendances et artefacts du portail

Branche `codex/mimt-deps-20261215` sur [#217](https://github.com/takatakca/mimtcaapp/pull/217) à `fd5341c09c9425681a2b6bb13a064a858fca59ef`. Les manifestes pnpm, le verrou, les tests et la configuration Vite changent. [Bilan des versions, tests et risques résiduels](runbooks/mimt-dependances.md). CI de #217 en cours lors de la préparation, à relire sur chaque tête. Les versions publiques restent à vérifier dans #128. Aucun déploiement ni signature.

## 19 décembre 2026 HNE — Restauration synthétique, Codex

Branche `codex/mimt-restore-holds-20261219`, base `92962bbd`. Les trois scripts de l’exercice et [le guide](MIMT-BACKUPS.md) couvrent maintenant les empreintes et l’unicité des numéros. Syntaxe bash vérifiée. Attendre le job Backup restore drill sur la PR. DRILL_DATABASE_URL vise uniquement le PostgreSQL 17 jetable de CI. Aucun secret de sauvegarde requis.

## 15 décembre 2026 UTC — Reprise de la vitrine et preuves de publication

Base publiée `31d97be625747a37a0e8b5f159f791a1f22f57d9`, CI [49427347247](https://github.com/takatakca/mimtcaapp/actions/runs/49427347247) réussie. Sur `codex/mimt-recovery-sha-20261215`, voir [le diagnostic et les commandes](runbooks/mimt-reprise-web.md). Scripts de reprise, preuve API, workflows CI, site et API, instructions de publication mis à jour. 78 tests de scripts, 32 scénarios Chromium et 1 339 tests API sous PostgreSQL 17 réussis localement. Aucune publication. La [CI 49470529464](https://github.com/takatakca/mimtcaapp/actions/runs/49470529464) est verte sur `fd5341c09c9425681a2b6bb13a064a858fca59ef`. Confirmer la nouvelle CI après le complément d’identité de #217, vérifié sur des réponses simulées et par rapprochement en lecture seule.

Dernière tête de reprise vérifiée avant ce complément, `6f75476c9ace39f28e70000f7820842418d2ecb7`, [CI 49471081982](https://github.com/takatakca/mimtcaapp/actions/runs/49471081982) réussie. Le nom réel de l’API diffère du nom supposé. Le diagnostic `host-status.mjs` accepte désormais une ressource de domaine unique avec contrôle de la fiche. `recover-mimt-web.mjs` refuse les erreurs enveloppées et la pagination ambiguë. 81 tests locaux de scripts réussis. Confirmer la CI de cette nouvelle tête. Vérifier les données AdSense du guide de lancement sans les modifier. Aucune publication.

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

Relève exacte : main dfb36dad; PR #200 et #202 fusionnées; #201 fermée comme remplacée par #203; #203 est la PR active du runbook. Surveiller les workflows #49196253547 (site), #49195976840 (mobile main) et #49196206854 (CI PR203). Après fusion #203, relire le main courant, les commentaires #128 et la fiche maître/journal Drive. Aucun déploiement API, test réel, paiement, email, reset, déconnexion, secret ou inntime.ca.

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

## Reprise superviseur flotte — 2026-12-12 ~08:5x EST — état faisant foi de PR #190

> Note historique de la PR #190. Les PR #189 et #190 ont depuis été fusionnées. Les résultats ci-dessous datés de 20 h 46 HNE ou après remplacent les consignes de mise en attente de ces deux PR.

## Relève de l’exercice PostgreSQL — 12 décembre 2026, Écran 6

La vérification synthétique de la branche `codex/mimt-restore-fixture-20261212` associe `scripts/db/test-restore-fixture.sh`, le mode `--fixture` de `scripts/db/restore-drill.sh` et le workflow de restauration. Syntaxe Bash, YAML et `bash scripts/db/test-backup-mimt.sh` vérifiés localement. Le [job de la PR #193](https://github.com/takatakca/mimtcaapp/actions/runs/49053209048/job/150886895597) a retrouvé les 41 migrations et le témoin après deux rejets attendus sur `a1e3c6b9`. L’exercice réel dépend d’une destination hors hôte privée via `MIMT_BACKUP_S3_BUCKET` ou `MIMT_BACKUP_URL`. Aucun déploiement par cette branche. [Procédure](MIMT-BACKUPS.md) · [Suivi et résultats actualisés](https://github.com/takatakca/mimtcaapp/issues/128).

### Historique avant les fusions du 12 décembre

- `main` = `7c1ab8253e791868e569edc2036def81c05992f7`; CI main run 48897822304 SUCCESS.
- Verify MIMT live release SHAs #78 / run 48911104476 = SUCCESS : mimt.ca + app.mimt.ca sur le SHA complet, api.mimt.ca sur le préfixe `7c1ab8253e79`, /healthz ok; preuve 3/3 datée, aucun appel.
- Uptime #207 / run 48953687615 = SUCCESS : mimt.ca, app.mimt.ca, api.mimt.ca UP; services down = 0. Aucun nouveau Deploy observé lors de la revalidation 2026-12-12 ~08:41 EST.
- PR #189 = OPEN/DRAFT/mergeable, HEAD `8e1370948c9e39d24a2c6498f1c19c13b10db045`; CI #770 / 48958812485 SUCCESS (check+e2e, Huawei 5/5) et Mobile #246 / 48958812569 SUCCESS (Android, iOS Simulator, Amazon, Huawei). Builds test/debug seulement : aucune signature/store, QA physique ou push opérateur certifiés.
- PR #190 reste une branche documentaire DRAFT isolée; aucune fusion/rebase/déploiement autorisés implicitement par cette mise à jour.
- Issue #128 reste OPEN : les gates Matt/propriétaire (Twilio console/diagnostic `issues: []`, appel réel non urgent explicitement autorisé + six preuves, SMTP/Coolify privé, restauration hors-hôte, appareils/stores, Loi 25/CRTC/9-1-1) restent ouverts.
- Google Drive est de nouveau accessible dans cette session sans reconnexion; fiche maîtresse et journal MIMT ont été relus.

### Relève exacte
- Périmètre autonome documentaire : terminé et CI à recertifier sur la tête finale de #190.
- Ne pas fusionner #189 ou #190 sans décision explicite Matt/TAKATAK; relire tête/base/CI juste avant toute décision.
- Après tout futur changement de `main`, refaire une preuve LIVE 3/3 sur le nouveau SHA. Les gates propriétaire restent distincts de la convergence SHA.

---

## 2026-12-11 ~16:1x UTC — Relance (session 013t9Lv1) : #187 (SMTP seul, plus de Resend) et #188 (RFC 2047) fusionnées ; déploiement db71336b d'abord en échec (Coolify n'a pas reconstruit mimt-web sur le push), récupéré par relance du job confirm (build de récupération) ; PASS 3/3 run 48822480361 sur db71336b. File vide. Les crons Uptime + Verify re-certifient périodiquement la tête courante. Gestes propriétaire inchangés (voir WORKLOG).

## 2026-12-11 09:xx EST — SMTP-only finalisation, PR #187 (ChatGPT GPT-5.6 Sol, écran 8 repli nuage)

- Production de référence inchangée : main `c749e8431e6adec4c7114e7b50e7b05f90d8e6a0`. Preuve fraîche avant branche : Verify MIMT live release SHAs #65 / run 48795982971 = SUCCESS (mimt.ca + app.mimt.ca = SHA complet c749e843…, api.mimt.ca = c749e8431e6a, /healthz ok, aucun appel) ; Uptime #197 / 48795986843 = SUCCESS, 3 services UP, 0 down.
- Écart autonome trouvé : main contenait encore `EMAIL_PROVIDER=resend`, `EMAIL_API_KEY` et un sender HTTP Resend alors que l'ordre finalisation impose SMTP seulement / jamais Resend.
- PR #187 `fix/smtp-only-email-20261211` : retire Resend du runtime ; ajoute SMTP natif TLS implicite ou STARTTLS obligatoire, AUTH PLAIN/LOGIN, validation d'adresses et anti-injection CR/LF, corps UTF-8 base64 ; config `EMAIL_PROVIDER=log|smtp` avec `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`. Aucun secret ajouté.
- Première CI a trouvé une regex CR/LF mal sérialisée ; corrigée. Tête code certifiée `1d001f83174a5b9b29b8102f12a21edec3aa2189` : CI #711 = check SUCCESS + e2e SUCCESS ; PostgreSQL #380 = postgres-schema SUCCESS + repo-contract-tests SUCCESS.
- Aucun merge ni déploiement de #187 : le propriétaire doit d'abord vérifier la valeur actuelle de `EMAIL_PROVIDER` dans Coolify et poser la configuration SMTP privée. L'API a récemment suivi main automatiquement, donc fusion avant préparation de l'environnement est interdite.
- Google Drive : aucun montage `/Google Drive` accessible dans le Library ; le connecteur demande Reconnect/approbation. Chrome PC est hors ligne et aucune reconnexion/déconnexion n'est autorisée. La note Drive ne peut donc pas être mise à jour depuis ce repli ; blocage consigné ici.
- Restent après #187 : geste propriétaire SMTP + accord de fusion ; console/diagnostic Twilio du +1 855 328-6228, Verify, BESOINAVOCAT_TEAM_MEMBERS + sync, appel réel non urgent autorisé + six preuves ; TWILIO_SUBACCOUNT_TOKENS/cadence/marge ; comptes/signatures/secrets stores + QA appareils ; restauration hors-hôte/réelle ; revue juridique/Loi 25/CRTC/9-1-1. Aucun courriel envoyé.

## 2026-12-11 ~08:4x UTC — Finalisation LIVE : file #155–#185 entièrement traitée, PASS 3/3 sur ba815b75 (claude, session 013t9Lv1, ordre de reprise du propriétaire)

**Fusions de cette rotation (ordre du plan docs/MIMT-MERGE-PLAN-20261210.md ; base rapprochée sur main et CI relue sur la tête exacte avant chaque fusion)** : #158, #156 (lignes clés nativePush préservées), #157 (retarget main, mobiles verts), puis les couches #159→#177 une à une (CI + PostgreSQL verts sur chaque tête rapprochée ; aucun fichier mobile dans ces PR), puis #180, #179, #183, #185, #178 (plan, avec addendum d'exécution). #184 fermée comme remplacée par #183 ; #182 (certification sans fusion) fermée après la fusion normale de #156/#157 ; #154 (TAKATAK) non touchée, hors périmètre. #155 et #181 étaient déjà fusionnées à la reprise.

**Incident déploiement trouvé et réglé en file** : depuis main 7155646, « Auto deploy MIMT website » échouait (`Unexpected /deployments response shape: object with keys [0,1,2…]`, Coolify) et les surfaces restaient sur 614870c0. Le correctif #183 (normalisation des 4 formes de réponse + test hermétique en CI) a rétabli l'auto-déploiement : SUCCESS observé sur c9e8cd45 puis ba815b75.

**PREUVE LIVE** : « Verify MIMT live release SHAs » run 48759202477 = **SUCCESS (PASS 3/3)** — mimt.ca, app.mimt.ca et api.mimt.ca servent tous `ba815b75818119d85912f34e460246dbd0f251c9` (main final de la file), api/healthz ok, aucun appel placé. L'API a suivi main d'elle-même : la note « auto-deploy off (O-14/C-11) » de docs/OWNER_ACTIONS.md ne correspond plus au comportement observé — le dispatch manuel du workflow Deploy a été refusé par le garde-fou de la session et n'a PAS été nécessaire.

**Gestes propriétaire restants (inchangés, aucun contournement)** : O-14 partie courriel (clé EMAIL_API_KEY dans Coolify — noter la contradiction avec la règle « SMTP seulement, jamais Resend » à trancher par Matt) ; console Twilio du +1 855 328-6228 (webhooks Voice/Status) et Twilio Verify ; BESOINAVOCAT_TEAM_MEMBERS + liaison + sync → publicLine true ; l'appel vocal réel traversé et ses six preuves ; TWILIO_SUBACCOUNT_TOKENS + cadence/marge du modèle A ; comptes/signatures/secrets des magasins et QA appareils réels ; restauration réelle ; revue juridique FR/EN/ES ; incident #128 (503 intermittents, accès opérateur Coolify).

Aucun courriel envoyé (ordre explicite). Aucun secret écrit. 9-1-1 intact.

**10 décembre 2026, 17 h 45 HNE.** Les lectures directes des deux manifestes et de `/readyz` confirment toujours `614870c0`, base accessible et schéma 0038. Le [plan à jour](MIMT-MERGE-PLAN-20261210.md) référence #155 `a52796cb` (0039 puis 0040), #158 `733814a5` (appels terminés), #168 `17f0ba6d` (lots lents) et #179 `5cd84ab9` (vitrine). Ces changements restent sur leurs branches. La [CI de la vitrine](https://github.com/takatakca/mimtcaapp/actions/runs/48663979502) a vérifié 88 pages et 476 liens vers des sections. Aucun appel, envoi ou déploiement effectué.

[Vérification de production du 10 décembre à 17 h 13 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48529510562/job/149557921854) réussie sur les trois domaines. Les deux manifestes servent `614870c04ee4bd4887f4b870e7f4f436004bcc2b` et l’API sert `614870c04ee4`. Les lectures directes depuis la session ont reçu HTTP 503. Le contrôle GitHub Actions en lecture seule a réussi ensuite. La nº 155 est ouverte sur `8cd61323` avec quatre workflows réussis. Le plan nº 178 précise la publication manuelle de l’API et la vérification de la migration 0039. Les 18 tests locaux des deux vérificateurs de publication ont réussi. Prochaine décision de Matt : fusion de la nº 155. Les appels consentis au 855, les appareils et signatures mobiles, la restauration réelle et la revue juridique restent à prouver.

## 2026-12-10 — Plan de fusion PR par PR (claude)

- PR brouillon #178, branche `claude/merge-plan-20261210`, base #177. Docs seulement : aucun changement de code, aucun appel réel, aucun secret, rien soumis aux magasins.
- `docs/MIMT-MERGE-PLAN-20261210.md` : deux piles indépendantes (push natif #155 → #157 ; flux vocal #158 → #177), table PR par PR (tête, portée, migration), versions API à publier après accord (#155, #156, #158, #164 à #169), workflow GitHub Deploy manuel après CI sur le nouveau main, vérification « Verify MIMT live release SHAs » (3 SHA), règle de changement de base des PR empilées, option de réduction du nombre de déploiements à la seule discrétion de Matt.
- Source : API GitHub en lecture seule à la rédaction : `main` = `614870c0`, 23 PR ouvertes (#155 à #177) sans fusion, sans commentaire ni revue ; la PR #154 (CRYPT4, côté TAKATAK) est hors périmètre.
- Aucun changement dans `apps/api/src/` → aucune modification du code API dans #178. Index des skills TAKATAK absent : règles du dépôt appliquées.
- Prochaine action : relire la CI sur la tête exacte ; Matt choisit l'ordre et donne son « oui » PR par PR ; aucune nouvelle couche de preuve n'est nécessaire avant cela.
## 10 décembre 2026, 18 h 32 HNE — Vitrine et formulaires, PR nº 179

Base vérifiée `2cb22599`. Le sélecteur exige une réponse 201 cohérente avec le numéro choisi et bloque une seconde demande pendant la réservation. Le formulaire des affiliés préserve la saisie sans accusé valide et évite l’envoi trop rapide. La promotion respecte la saisie en cours et le parcours au clavier. Voir apps/web/components et e2e/tests/public-forms.spec.ts.

Vérifier le résultat des tests Chromium avec réponses simulées, obtenir l’accord de Matt et reprendre les parcours FR/EN sur les domaines publiés.

Le [contrôle des trois versions à 18 h 28 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48668490554/job/149602656957) confirme `614870c0` en production. Les ajouts de cette branche ne sont pas déployés. Aucun appel, envoi externe ou paiement. Voir [le suivi nº 128](https://github.com/takatakca/mimtcaapp/issues/128).

## 10 décembre 2026, 18 h 32 HNE — Disponibilité et recherche de numéros, suivi nº 128

Base vérifiée `614870c0`. Les contrôles de version distinguent les réponses HTML 503 et les états JSON de l’API. Une erreur de lecture du registre ne signifie plus que toutes les migrations manquent. La surveillance du Webphone lit la réponse complète. La recherche regroupe les appels concurrents par indicatif, vérifie les numéros par lot et signale une recherche incomplète en FR/EN. Voir scripts/deploy/verify-live-surfaces.mjs, scripts/monitor/uptime.sh et apps/api/src/routes/{health,numberPicker}.ts.

Corréler les 503 du 10 décembre entre 23 h 02 et 23 h 08 UTC avec les événements du proxy, la santé des conteneurs et la capacité Coolify. Contrôler la CI et obtenir les accords individuels et O-14 avant déploiement API. Refaire les mesures après publication.

Le [contrôle des trois versions à 18 h 28 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48668490554/job/149602656957) confirme `614870c0` en production. Les ajouts de cette branche ne sont pas déployés. Aucun appel, envoi externe ou paiement. Voir [le suivi nº 128](https://github.com/takatakca/mimtcaapp/issues/128).

## 2026-12-10 — Couche 20 : carte des preuves simulé / réel (claude)

- PR brouillon #177, branche `claude/voice-proofs-checklist-20261210`, base #176. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `docs/MIMT-BESOINAVOCAT-PROOF-MAP.md` : pour chacune des six preuves de l'appel réel (`docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md`), les fichiers de test qui la couvrent en simulation et ce que le propriétaire doit encore constater en vrai ; garde-fous prouvés ; limite de conception du solde (couche 18) ; rappel : aucun appel réel n'a eu lieu. Le document de vérification existant n'est pas modifié.
- `apps/api/test/partnerProofMap.test.ts` : la carte nomme six preuves, chaque fichier de test cité existe (≥ 10), et « LIVE VALIDÉ » n'apparaît que dans l'avertissement « Ne jamais afficher ».
- Aucun changement dans `apps/api/src/` → pas de déploiement API à la fusion.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1224 réussis, 0 échec, 0 ignoré. Index des skills TAKATAK absent : règles du dépôt appliquées.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #176. Le propriétaire peut utiliser la carte comme feuille de route pour l'appel réel.

## 2026-12-10 — Couche 19 : le test fortuit « 4321 » est stabilisé (claude)

- PR brouillon #176, branche `claude/voice-proofs-flaky-20261210`, base #175. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- Cause : dans `apps/api/test/partnerMembers.test.ts` (« lot B : number transfers… »), la vérification « aucun secret dans la réponse » cherchait le NIP `4321` comme simple sous-chaîne ; un UUID aléatoire de la réponse le contenait parfois (échec observé une fois, couche 12 ; repasse 3/3 ensuite).
- Correctif de TEST seulement : le NIP est maintenant cherché comme jeton entier (`(?<![0-9A-Za-z-])4321(?![0-9A-Za-z-])`), jamais à l'intérieur d'un identifiant ; les autres secrets restent vérifiés par sous-chaîne. Vérifié directement : un UUID contenant 4321 est ignoré ; `"pin":"4321"`, `"pin":4321`, `[4321,1]` sont toujours détectés. Le test n'est ni sauté ni affaibli. 12 passages sur 12.
- Aucun changement dans `apps/api/src/` → pas de déploiement API à la fusion.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1222 réussis, 0 échec, 0 ignoré. Index des skills TAKATAK absent : règles du dépôt appliquées.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #175.

## 2026-12-10 — Couche 18 : clic-pour-appeler de deux membres sur un petit solde (claude)

- PR brouillon #175, branche `claude/voice-proofs-c2c-balance-20261210`, base #174. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerClickToCallBalance.test.ts` (mémoire + PostgreSQL) : solde 4 crédits (2 crédits/min = 2 min), deux membres du même partenaire cliquent au même instant → 201 et 201 ; chaque appel reçoit `tl=120` s (mesuré) : 240 s autorisées pour 120 s financées. Garanties prouvées malgré cela : solde final 0 (jamais négatif), une seule alerte `partner.credits_exhausted`, aucun appel resté ouvert.
- LIMITE DE CONCEPTION (non corrigée, décision propriétaire) : la durée maximale de chaque appel vient du solde complet, pas du solde moins les appels ouverts. Perte bornée : au plus (appels simultanés − 1) × solde en minutes non facturées, par partenaire ; une réservation par appel ouvert la supprimerait, au prix de refuser des appels légitimes. Le test n'inscrit pas ce défaut comme un comportement voulu : il ne prouve que les bornes.
- Aucun changement dans `apps/api/src/` → pas de déploiement API à la fusion.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1222 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), Twilio réel. Index des skills TAKATAK absent : règles du dépôt appliquées.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #174.

## 2026-12-10 — Couche 17 : changer le webhook du portail pendant que des événements attendent (claude)

- PR brouillon #174, branche `claude/voice-proofs-rotation-20261210`, base #173. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerWebhookChange.test.ts` (mémoire + PostgreSQL) : (1) `PUT …/webhook` avec `rotateSecret` pendant qu'un `call.ringing` attend → livré à la nouvelle URL, la signature `X-MIMT-Signature` (`t=…,v1=HMAC(t.corps)`) vérifie avec le NOUVEAU secret et ne vérifie plus avec l'ancien ; (2) changement d'URL sans rotation → `secret: null`, le secret déjà détenu par le portail vérifie toujours ; (3) rien n'est jamais envoyé à l'ancienne URL.
- Résultat : AUCUN défaut. Preuve pure : aucun changement dans `apps/api/src/` → pas de déploiement API à la fusion.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1220 réussis, 0 échec, 0 ignoré. Non vérifié : portail BesoinAvocat réel, appel réel au (855). Index des skills TAKATAK absent : règles du dépôt appliquées.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #173.

## 2026-12-10 — Couche 16 : la signature Twilio est exigée sur chaque webhook (claude)

- PR brouillon #173, branche `claude/voice-proofs-signature-20261210`, base #172. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/twilioSignatureAllRoutes.test.ts` : la liste des routes POST `/webhooks/twilio/*` est lue depuis le routeur lui-même (un webhook ajouté plus tard est couvert automatiquement ; garde « plus de 20 routes » contre une liste vide) ; sans signature ou avec une mauvaise signature → 403 sur chaque route, aucun appel ouvert, aucun événement partenaire ; requête bien signée → passe la vérification ; jeton Twilio absent → 403/503, jamais une porte ouverte.
- Résultat : AUCUN défaut (le `preHandler` unique de `twilioWebhooks.ts` protège tout). Preuve pure : aucun changement dans `apps/api/src/` → pas de déploiement API à la fusion.
- Limite : les signatures sont celles du jeton de test ; la vraie URL/le vrai jeton du (855) ne sont pas vérifiés ici (geste propriétaire : `GET /v1/admin/twilio/diagnostics`, `issues: []`).
- Index des skills TAKATAK `~/workspace/custom-skills/TAKATAK-SKILLS-INDEX.md` toujours ABSENT dans cet environnement : règles du dépôt appliquées (AGENTS.md, WORKLOG, handoff) ; `main` vérifié = 614870c0.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1214 réussis, 0 échec, 0 ignoré.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #172.

## 2026-12-10 — Couche 15 : la recharge de crédits ne s'applique qu'une fois (claude)

- PR brouillon #172, branche `claude/voice-proofs-topup-20261210`, base #171. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerTopupOnce.test.ts` (mémoire + PostgreSQL) : (1) même `idempotencyKey` ×5 simultanés → 50 crédits ajoutés une fois, une ligne de grand livre, toutes les réponses 2xx ; (2) deux clés distinctes → deux recharges, la reprise de la première ne change rien ; (3) recharge de 100 pendant la fin de 2 appels (65 s à 2 crédits/min) → solde exact 102, aucune mise à jour perdue.
- Résultat : AUCUN défaut. Preuve pure : aucun changement dans `apps/api/src/` → pas de déploiement API à la fusion.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1210 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), Twilio réel, appareils.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #171.

## 2026-12-10 — Couche 14 : un code de liaison approuvé en double ne crée qu'un lien (claude)

- PR brouillon #171, branche `claude/voice-proofs-links-20261210`, base #170. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerLinkApproveOnce.test.ts` (mémoire + PostgreSQL) : (1) même personne, même code ×4 simultanés (deux onglets) → un lien, un `member.linked`, aucun 5xx ; (2) deux comptes, même code → un gagnant (201), l'autre refus propre ; (3) deux codes distincts pour le même avocat, deux comptes → un seul lien actif.
- Résultat : AUCUN défaut ; `consumeLinkRequest` et `createLink` sont atomiques. Preuve pure : aucun changement dans `apps/api/src/` → pas de déploiement API à la fusion.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1204 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), Twilio réel, appareils.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #170.

## 2026-12-10 — Couche 13 : facturation et réponse une seule fois (claude)

- PR brouillon #170, branche `claude/voice-proofs-billing-20261210`, base #169. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerBillingOnce.test.ts` (mémoire + PostgreSQL) : (1) statut final Twilio ×5 simultanés → un seul débit (65 s à 2 crédits/min = 4 crédits, solde 96), un `call.completed`, une ligne de grand livre ; (2) fin de la jambe de l'avocat + statut du parent en même temps → facturé une fois ; (3) les deux avocats appuient sur 1 au même instant → un seul `call.answered`, un seul gagnant.
- Résultat : AUCUN défaut ; `finalizeCall` et la prise de la réponse sont atomiques. Couche de preuve pure : aucun changement dans `apps/api/src/` → la fusion ne déclenche pas de déploiement API.
- Vérifié localement : tsc propre ; suite complète sur PostgreSQL 16 jetable : 1198 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), Twilio réel, appareils.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #169.

## 2026-12-10 — Couche 12 : un double clic sur « appeler » ne place qu'un seul appel (claude)

- PR brouillon #169, branche `claude/voice-proofs-c2c-20261210`, base #168. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerClickToCallDoubleClick.test.ts` (mémoire + PostgreSQL) : 4 requêtes simultanées pour un membre → `[201, 409, 409, 409]`, un seul `createCall`, un seul appel ouvert ; un échec Twilio libère le membre (le clic suivant donne 201) ; deux membres différents peuvent appeler en même temps.
- DÉFAUT RÉEL n°6 : `POST /v1/partner/members/:externalId/calls` vérifiait « un appel à la fois » (`countOpenOutboundCalls`) avant `createCall` Twilio, mais la ligne d'appel n'est créée qu'après : les 4 requêtes passaient (4 × 201, 4 appels Twilio, 4 `call.ringing`). Correctif : `clickToCallInFlight` (Set par membre, réservé avant tout await, libéré en `finally`) dans `services/partnerLinks.ts`. Limite connue : une seule instance API (server.ts) ; plusieurs instances demanderaient un verrou en base.
- ATTENTION : touche `apps/api/src/` → fusion = déploiement API ; vérifier avec « Verify MIMT live release SHAs » (3 SHA).
- Non couvert : dépassement de solde par clics simultanés sur deux membres du même partenaire (chaque appel reçoit sa limite de durée du solde complet) ; à décider par le propriétaire.
- Vérifié localement : tsc propre ; partnerLinks + nouveau test verts ; suite complète sur PG : 1191 réussis, 1 échec fortuit préexistant (partnerMembers « lot B » : un UUID aléatoire contient « 4321 » comme le NIP ; repasse 3 fois sur 3), 0 ignoré. Non vérifié : appel réel au (855), Twilio réel, appareils.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #168.

## 2026-12-10 — Couche 11 : deux exécutions de livraison qui se chevauchent n'envoient qu'une fois (claude)

- PR brouillon #168, branche `claude/voice-proofs-delivery-concurrency-20261210`, base #167. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerDeliveryOverlap.test.ts` (mémoire + PostgreSQL) : 3 exécutions simultanées → un POST par événement ; portail en 503 sous chevauchement → une tentative, un seul palier de reprise (30 s) ; un événement dont l'exécution a échoué est retenté plus tard, jamais perdu.
- DÉFAUT RÉEL n°5 : `deliverPartnerWebhooks` lisait les événements dus puis les envoyait sans les réserver. Le minuteur (15 s, `server.ts`) peut chevaucher un tick lent (50 événements × jusqu'à 10 s), et un redéploiement roulant fait cohabiter deux instances : le portail recevait le même événement plusieurs fois (9 POST pour 3 événements en test). Le portail dédoublonne par `X-MIMT-Delivery` selon la doc, mais ce n'est plus nécessaire d'y compter. Correctif : `claimEventForDelivery(id, now, leaseUntil)` atomique (`update … where next_attempt_at <= now returning`) ; bail de 120 s (> timeout 10 s) ; une exécution qui meurt laisse l'événement de nouveau dû à l'échéance du bail ; une tentative terminée écrase le bail (livré, ou reprise réelle).
- Contrat ajouté (`partners.repo.contract.test.ts`) : 8 exécutions simultanées → un seul claim ; le bail cache l'événement puis le rend.
- ATTENTION : touche `apps/api/src/` → fusion = déploiement API ; pendant le redéploiement les deux instances coexistent brièvement : le claim protège ce cas pour les instances à jour ; vérifier ensuite avec « Verify MIMT live release SHAs » (3 SHA).
- Vérifié localement : tsc propre ; suite API complète sur PostgreSQL 16 jetable : 1186 réussis, 0 échec, 0 ignoré. Non vérifié : portail BesoinAvocat réel, appel réel au (855).
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #167.

## 2026-12-10 — Couche 10 : un rappel de messagerie vocale repris ne notifie qu'une fois (claude)

- PR brouillon #167, branche `claude/voice-proofs-voicemail-20261210`, base #166. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/voicemailCallbackRetry.test.ts` (mémoire ; le courrier sortant est lu via le double de test) : le même rappel `POST /webhooks/twilio/voice/recording` livré 4 fois (2 simultanés + 2 plus tard) → une messagerie, un courriel en file.
- DÉFAUT RÉEL n°4 : chaque livraison remettait en file `voicemail_received` (4 courriels pour un message) et rappelait le calendrier. Correctif : `createVoicemailOnce` (`{voicemail, created}`, mémoire + PG `on conflict do nothing returning`) ; seule la livraison qui insère déclenche courriel et calendrier (aussi dans `pbx/voicemail-recorded`). La copie privée/transcription n'est PAS conditionnée (comportement inchangé). Test de contrat ajouté dans `repo.contract.test.ts` (6 livraisons simultanées → une insertion, PG réel en CI).
- ATTENTION : touche `apps/api/src/` → fusion = déploiement API ; vérifier avec « Verify MIMT live release SHAs » (3 SHA).
- Vérifié localement : tsc propre ; suite API complète sur PostgreSQL 16 jetable : 1178 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), Twilio réel, appareils.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #166.

## 2026-12-10 — Couche 9 : un rappel d'enregistrement Twilio repris n'annonce qu'une fois (claude)

- PR brouillon #166, branche `claude/voice-proofs-recording-20261210`, base #165. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerRecordingCallbacks.test.ts` (mémoire + PostgreSQL) : même rappel envoyé 5 fois en parallèle + une reprise → un seul `recording.ready` (clés documentées présentes, aucune URL Twilio) ; deux enregistrements distincts d'un appel → deux avis ; statut non « completed » → aucun avis.
- DÉFAUT RÉEL n°3 : `POST /webhooks/twilio/pbx/recording` appelait `partnerRecordingReady` à chaque livraison, même quand l'enregistrement existait déjà (6 `recording.ready` pour un seul enregistrement, en mémoire comme sur PG). Correctif : `createRecordingOnce` (`{recording, created}`, mémoire + PG `on conflict do nothing returning`) ; seul le premier annonce. Le résumé IA reste déclenché à chaque livraison (comportement inchangé).
- Constat doc : la charge utile contient aussi `partner_id` (clé d'enveloppe), non listée dans MIMT-CONNECT.md ; non modifié.
- ATTENTION : touche `apps/api/src/` → fusion = déploiement API ; vérifier avec « Verify MIMT live release SHAs » (3 SHA).
- Vérifié localement : tsc propre ; suite API complète sur PostgreSQL 16 jetable : 1175 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), Twilio réel, appareils.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #165.

## 2026-12-10 — Couche 8 : événements qui doivent arriver une seule fois, même simultanés (claude)

- PR brouillon #165, branche `claude/voice-proofs-concurrency-20261210`, base #164. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerPostgresConcurrency.test.ts` (mémoire + PostgreSQL) : alerte de solde vide unique pour 4 appels simultanés ; un « 1 » tardif après la fin d'appel ne change rien (ni call.answered, ni débit) ; callbacks no-answer + completed simultanés → un seul call.completed gratuit.
- DÉFAUT RÉEL n°2 sur PostgreSQL : `creditsExhausted` lisait `creditsExhaustedAt` puis écrivait ; 4 appels simultanés ont produit 4 alertes (journal d'erreur + audit `partner.credits_exhausted`). Correctif : `markCreditsExhausted(id, at)` atomique (`update … where credits_exhausted_at is null returning id`), mémoire et PostgreSQL ; test de contrat ajouté.
- ATTENTION : touche `apps/api/src/` → fusion = déploiement API ; vérifier avec « Verify MIMT live release SHAs » (3 SHA).
- Vérifié localement : tsc propre ; suite API complète sur PostgreSQL 16 jetable : 1171 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), Twilio réel, appareils.
- L'index TAKATAK-SKILLS-INDEX.md est absent de cet environnement : règles du dépôt (AGENTS.md, handoff) appliquées.
- Prochaine action : relire la CI sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #164.

## 2026-12-10 — Couche 7 : le flux vocal rejoué sur PostgreSQL réel + défaut de doublons trouvé et corrigé (claude)

- PR brouillon #164, branche `claude/voice-proofs-postgres-20261210`, base #163. Aucun appel réel, aucun push réel, aucun secret, rien soumis aux magasins.
- `apps/api/test/partnerPostgresRehearsal.test.ts` : 4 scénarios (statuts terminaux simultanés → une réponse, un call.completed, un débit ; 5 entrants identiques simultanés → un appel, un call.ringing ; crédits jamais sous zéro sous 3 appels simultanés ; appel sans réponse gratuit) exécutés en mémoire ET sur PostgreSQL quand `TEST_DATABASE_URL` est défini (la CI `repo-contract-tests` le fait).
- DÉFAUT RÉEL trouvé sur PostgreSQL : `partnerCallRinging` faisait lire-puis-écrire ; 5 webhooks Twilio identiques simultanés produisaient 3 événements `call.ringing` (la mémoire en donnait 1). Correctif minimal : `createCallOnce` (interface, mémoire, PostgreSQL `insert … on conflict (call_sid) do nothing`) utilisé par `partnerCallRinging`. `createCall` inchangé. Test de contrat ajouté (8 reprises simultanées → une seule insertion).
- ATTENTION : cette PR touche `apps/api/src/` → la fusion déclenche un déploiement API ; vérifier ensuite avec « Verify MIMT live release SHAs » (3 SHA concordants).
- Vérifié localement : tsc api propre ; suite API complète sur PostgreSQL 16 jetable : 1163 réussis, 0 échec, 0 ignoré. Non vérifié : appel réel au (855), signatures/URLs Twilio réelles, appareils.
- Prochaine action : relire la CI (4 tâches) sur la tête exacte ; fusion seulement avec le « oui » de Matt, après #163.

## 2026-12-10 — Couche 6 : livraison au portail BesoinAvocat lent, en panne ou hostile (claude)

- Branche `claude/voice-proofs-delivery-20261210`, empilée sur #162. `apps/api/test/partnerDeliveryRehearsal.test.ts`, 4 tests, aucun changement de `src/` ni des docs.
- Couvre : reprises exactes (30 s, 60 s, 120 s…), rien d'envoyé 1 s trop tôt, 10e échec final puis plus jamais d'envoi; chaque requête = POST JSON signé, `redirect: "manual"`, `AbortSignal`, `X-MIMT-Event`/`X-MIMT-Delivery` cohérents avec le corps, URL sans secret, corps sans secret; timeout, reset réseau et 503 enregistrés sans secret ni signature dans `lastError`; un échec n'empêche pas les événements suivants du même passage, l'ordre d'essai = ordre de création, la reprise garde le même `id`.
- Mutation vérifiée : changer le délai de base de 30 s à 60 s fait échouer 2 tests.
- CONSTAT (docs ≠ code, rien modifié) : docs/MIMT-CONNECT.md dit « jusqu'à 4 h », mais avec 10 essais la plus longue attente est 30 s × 2^8 = 7680 s (~2 h 8); le plafond de 4 h n'est jamais atteint. Soit corriger la phrase des docs, soit relever le nombre d'essais : décision du propriétaire.
- Non vérifié : portail BesoinAvocat réel, appel réel, PostgreSQL pour ces tests (en mémoire).

## 2026-12-10 — Couche 5 : ce que vit l'appelant quand personne ne répond (claude)

- Branche `claude/voice-proofs-caller-20261210`, empilée sur #161. `apps/api/test/partnerCallerRehearsal.test.ts`, 10 tests, aucun changement de `src/` ni des docs.
- Couvre : `no-answer`/`busy`/`failed`/`canceled`/statut inconnu = messagerie vocale bilingue, français d'abord, bip, enregistrement borné; `completed`/`answered` = raccrocher sans messagerie; même résultat Twilio rejoué = même TwiML; résultat non signé = 403; entrées manquantes ou entreprise inconnue = pas de 5xx ni d'enregistrement; appel sans réponse gratuit; aucun audio, identifiant d'enregistrement ou transcription dans les événements du portail.
- Mutation vérifiée : porter VOICEMAIL_MAX_S à 3000 fait échouer 5 tests.
- À noter (décision du propriétaire, pas un défaut de test) : le TwiML de la messagerie demande `transcribe="true"` à Twilio; pour une ligne d'avocats (renseignements juridiques), confirmer avec la revue Loi 25 que cette transcription côté Twilio est voulue.
- Non vérifié : appel réel, Twilio réel, PostgreSQL pour ces tests (en mémoire).

## 2026-12-10 — Couche 4 : qui est réellement composé (claude)

- Branche `claude/voice-proofs-routing-20261210`, empilée sur #160. `apps/api/test/partnerRoutingRehearsal.test.ts`, 10 tests, aucun changement de `src/` ni des docs.
- Couvre : simultané = un seul `<Dial>` à deux `<Number>`; séquentiel = seul le premier avocat déclaré sonne, le suivant par le rappel `pbx/dial-result` (`no-answer`); avocat hors ligne ou désactivé jamais composé; personne de joignable = TwiML valide, appel enregistré, aucun débit, retour à la normale dès qu'un avocat revient; `ringTimeoutS` refusé hors 5–120 et reflété dans le TwiML; téléphones 911 refusés ou jamais composés comme urgence; téléphones mal formés = 4xx sans création; un nom d'avocat avec balises n'injecte pas de TwiML.
- Constat : `strategy` est obligatoire dans le PUT du groupe de chasse (400 sinon); ce n'est pas un défaut, juste à savoir pour BesoinAvocat.
- Non vérifié : appel réel, Twilio réel, PostgreSQL pour ces tests (en mémoire).

## 2026-12-10 — Couche 3 : contrat docs ↔ code du flux partenaire (claude)

- Branche `claude/voice-proofs-docs-contract-20261210`, empilée sur #159. `apps/api/test/partnerDocsContract.test.ts`, 5 tests, aucun changement de `src/` ni des docs.
- Les docs font foi : chaque événement cité existe et chaque événement envoyé est documenté; l'en-tête `X-MIMT-Signature` et « abandon après 10 essais » sont ceux du code; le vérificateur Node imprimé dans docs/MIMT-CONNECT.md est exécuté tel quel contre `signWebhook` (accepte, refuse corps modifié, mauvais secret, ±301 s, en-tête absent); les chemins `/webhooks/twilio/{voice/inbound,voice/status,sms/inbound,pbx/leg}` des docs sont de vraies routes (403 sans signature); les 10 codes `issues` de la table du 855 sont dans docs et code.
- Mutations vérifiées : tolérance changée ou événement renommé dans les docs = échec.
- Non vérifié : appel réel, Twilio réel, PostgreSQL pour ces tests (en mémoire), portail BesoinAvocat en direct.

## 2026-12-10 — Couche de répétition 2 : doublons simultanés, entrées mal formées, isolation (claude)

- Branche `claude/voice-proofs-hardening-20261210`, empilée sur #158 (e8e9f16d). Fichier `apps/api/test/partnerRehearsalEdges.test.ts`, 7 tests, tests seulement, aucun changement de `src/`.
- Couvre : statut terminal x8 en parallèle = un seul `call.completed` et un seul débit; deux « 1 » simultanés = un seul `call.answered`; inbound x5 = un appel et un `call.ringing`; champs vides/étranges sans 5xx ni trace; `CallDuration` négative sans charge négative; aucune clé/secret dans le TwiML; un appel vers un autre numéro ne touche pas le partenaire.
- Vérifié : api tsc propre, suite complète 86 fichiers, 1021 réussis, 103 ignorés (mémoire). Non vérifié : concurrence réelle PostgreSQL (le dépôt en mémoire est mono-fil), appel réel, Twilio réel.
- Prochaine action : sur « oui » de Matt, fusionner dans l'ordre #155, #158, #156, #157 (runbook Drive); PR #159 (brouillon, base #158, CI 4/4 verte sur 0b63e58f) : à fusionner après #158, sur le oui de Matt.
## 10 décembre 2026 — Nº 157, notifications mobiles

La branche de revue repose maintenant sur #156 à `5be8dfe1`, qui inclut #155 à `b7e087d3`. Les trois fichiers mobiles de #157 sont conservés à l’identique. Vérifier le routage au toucher en CI puis sur appareils avec les fournisseurs configurés. La validation de la base et l’accord individuel restent nécessaires après les fusions précédentes. Aucune notification réelle.

## 10 décembre 2026 — Base de revue de la nº 156

La branche reprend la nº 155 à `b7e087d3`, dont la migration 0040 et la suppression conditionnelle des inscriptions. Les appels FCM et APNs restent réservés à Twilio Voice. Dans fcmApnsPush.ts et son test, une erreur de projet ou un 404 générique conserve le jeton. Seule une erreur client avec le détail FCM UNREGISTERED autorise son retrait. [Référence Firebase](https://firebase.google.com/docs/cloud-messaging/error-codes)

Vérifier les contrôles sur cette tête, puis la nº 157. Après l’accord individuel sur les PR précédentes, réexaminer la base et la CI. Aucun changement de production. Les essais sur appareils et la configuration des fournisseurs restent à faire.

## 2026-12-10 — Envoi serveur FCM + APNs (claude, branche claude/native-push-fcm-apns-20261210, empilée sur PR #155, sans PR)

- **Fait** : `apps/api/src/services/fcmApnsPush.ts` (`FcmPushSender` HTTP v1 + JWT RS256 de compte de service; `ApnsPushSender` HTTP/2 + JWT ES256 en cache 50 min; transport HTTP/2 injectable) branché dans le `NativePushNotifier` de `bootstrap.ts` par `token.provider`; variables optionnelles `FCM_PROJECT_ID`, `FCM_SERVICE_ACCOUNT_JSON_BASE64`, `APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_PRIVATE_KEY_BASE64`, `APNS_BUNDLE_ID`, `APNS_ENVIRONMENT` (noms seulement; `config.ts`, docs/DEPLOYMENT.md). Politique : jamais d'alerte `incoming_call` via FCM/APNs (Twilio Voice sonne déjà ces appareils), voir docs/DECISIONS.md. Tests `apps/api/test/fcmApnsPush.test.ts` (clés jetables générées au test, fetch/transport simulés, serveur HTTP/2 local, JWT vérifiés avec la clé publique, suppression de jetons périmés, fournisseur ignoré si non configuré, aucune fuite dans les journaux).
- **Non vérifié** : aucun appel réel vers FCM ni APNs, aucun appareil, aucune clé réelle; formats d'après la documentation fournisseur. Mobile non touché. 9-1-1 non touché.
- **Prochaine action** : CI sur la tête de branche; la PR doit suivre la fusion de #155 (ou y être rebasée); puis fournir les variables ci-dessus (Matt: console Firebase + clé APNs .p8) et un essai sur appareil réel (texto reçu, jeton désinstallé supprimé).

## 2026-12-10 — Répétition en processus du flux webhook Twilio + partenaire BesoinAvocat (claude, session 01Hdrs2Ze8tcQT4tk63b1KvK)

- **Tâche** : prouver sans le propriétaire tout ce qui peut l'être avant l'arrivée du (855) 328-6228. Branche `claude/voice-partner-rehearsal-20261210` (depuis main 614870c), poussée, **aucun PR, aucune fusion**.
- **Fichiers** : `apps/api/test/partnerRehearsal.test.ts` (nouveau, 14 tests, mémoire); `apps/api/src/routes/twilioVoice.ts` (correctif minimal); `WORKLOG.md`.
- **Défaut réel trouvé et corrigé** : `POST /webhooks/twilio/voice/status` réécrivait `calls.status` avec un statut non terminal arrivé en retard (`ringing`/`in-progress` après `completed`). L'appel redevenait « actif » (`countActiveCalls`, limite d'appels simultanés) et plus aucun callback ne le refermait. Maintenant : un statut non terminal reçu après un statut terminal est ignoré (204). Test écrit d'abord, vu en échec (`'ringing'` au lieu de `'completed'`), puis vert. Le débit partenaire et `call.completed` étaient déjà uniques (garde `finalizedAt`).
- **Couvert par la répétition** : inbound signé → TwiML groupe de chasse conforme → `call.ringing` livré (2xx) → réponse (touche 1 seulement, premier gagnant, bon `externalId`) → `call.completed` unique malgré doublons/retards/désordre → grand livre idempotent, jamais négatif, 2 crédits par minute entamée; vérificateur BesoinAvocat écrit indépendamment depuis `docs/MIMT-CONNECT.md` (en-tête `t=,v1=`, tolérance 300 s, `X-MIMT-Delivery` = `id`, re-signature à chaque essai, même passé 300 s de backoff); signature absente/invalide => 403 sans effet de bord sur inbound, status, leg, whisper-input; numéro inconnu/libéré, compte suspendu/fermé, partenaire suspendu => TwiML sûr, rien d'enregistré; 9-1-1 sortant jamais bloqué (partenaire suspendu, crédits 0, entreprise et compte suspendus, DND, liste de blocage); chaque code `issues` du tableau de diagnostics produit isolément + garde de dérive docs/code.
- **NON prouvé** (gestes propriétaire / réel) : les six preuves sur un vrai appel; signature Twilio réelle et URL réelles du numéro; portail BesoinAvocat en ligne (déploiement ignoré), égalité des deux secrets; état Twilio/console; SHA live. Aucun appel Twilio/BesoinAvocat réel, aucun secret affiché ou écrit.
- **Prochaine action** : Matt — session admin `GET /v1/admin/twilio/diagnostics` (`issues: []` sur le 855), puis l'unique appel réel autorisé (docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md).
## 2026-12-10 18:42 EST — rotation screen 8 : preuve LIVE + amélioration Fongo

- Main vérifié : `614870c04ee4bd4887f4b870e7f4f436004bcc2b`.
- GitHub Actions `Verify MIMT live release SHAs` run 48668490554 : **SUCCESS** le 2026-12-10 23:32 UTC. Logs : `mimt.ca` et `app.mimt.ca` servent le SHA complet 614870c04ee4bd4887f4b870e7f4f436004bcc2b; `api.mimt.ca` sert `614870c04ee4`; PASS 3/3; aucun appel placé.
- Concurrent direct relu sur sources officielles Fongo Works/Fongo Mobile. Écart autonome choisi : partage de messagerie vocale visuelle.
- Branche `agent/fongo-voicemail-share-20261210` : ajout d'un bouton natif Partager/Share au message vocal, utilisant le lien audio privé temporaire déjà signé par l'API; FR/EN; aucun WebView, secret, achat, appel, changement Twilio/Stripe/9-1-1.
- Rapport : `docs/MIMT-COMPETITOR-FONGO-2026-12-10.md`.
- Ce changement n'est pas encore sur `main` à cette entrée : PR/CI/fusion et nouvelle preuve LIVE requises.
- Restent propriétaire/réglementaire : tests appareils physiques + builds/signatures/comptes stores; essai Twilio/Verify non urgent explicitement autorisé; revue Loi 25/ÉFVP/9-1-1; restauration d'une vraie sauvegarde production. Aucun de ces gates n'est déduit d'un healthcheck.
## 10 décembre 2026 — Alertes et inscriptions ADM, nº 155

Le [contrôle de 18 h 48 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48668490554/job/149612569913) confirme le main `614870c0` sur les trois domaines. Le suivi des 503 reste ouvert. Sur la base `ea6a0bee`, nativePush.ts et nativePush.test.ts distinguent désormais la désinscription ADM (400 Unregistered) d’une erreur de routage ou d’identité de l’émetteur. L’alerte HMS et ADM propose d’ouvrir MIMT en français et en anglais. Elle ne promet plus de décrocher. [Contrat ADM](https://developer.amazon.com/docs/adm/send-message)

Relire la CI, les tests PostgreSQL et l’essai mobile sur la nouvelle tête. Vérifier les alertes sur appareils après configuration. Conserver 0039 puis 0040 et le nettoyage conditionnel dans les branches suivantes. Accord individuel et autorisation O-14 requis avant publication. Aucune livraison réelle.

## 10 décembre 2026, 18 h 32 HNE — Notifications natives, PR nº 155

Base vérifiée `a52796cb`. Un accusé tardif de jeton périmé pouvait supprimer une réinscription ou un transfert récent. Le nettoyage compare désormais l’inscription utilisée lors de l’envoi, atomiquement sur PostgreSQL et en mémoire. Aucun changement de migration. Voir apps/api/src/services/nativePush.ts et le contrat des dépôts.

Contrôler la CI PostgreSQL et mobile, puis obtenir le oui de Matt pour la nº 155. Maintenir la pause des inscriptions pendant 0039 et 0040. Pour la nº 156, conserver le routage par fournisseur et deletePushTokenIfCurrent(t).

Le [contrôle des trois versions à 18 h 28 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48668490554/job/149602656957) confirme `614870c0` en production. Les ajouts de cette branche ne sont pas déployés. Aucun appel, envoi externe ou paiement. Voir [le suivi nº 128](https://github.com/takatakca/mimtcaapp/issues/128).

## 2026-12-10 — Push natif Amazon (ADM) et Huawei (HMS), tranche vérifiable sans appareil (claude, branche claude/native-push-hms-adm-20261210, non fusionnée, sans PR)

- **Fait** : `provider` (`fcm|apns|hms|adm`) sur `POST /v1/push/register` (partagé, route, dépôts mémoire + PostgreSQL, migration `0039_push_token_provider.sql` + `MIGRATION_ORDER`); `apps/api/src/services/nativePush.ts` (envoi REST HMS et ADM, `NativePushNotifier`, `CompositeNotifier` branché dans `bootstrap.ts`); variables optionnelles `HMS_PUSH_APP_ID/SECRET`, `ADM_CLIENT_ID/SECRET` (noms seulement); mobile `src/lib/nativePushProvider.ts` + `services/push.ts`; section « Notifications natives » dans `docs/store/AMAZON-HUAWEI.md`.
- **Constat** : le serveur ne contient AUCUN envoi APNs/FCM natif (les jetons sont stockés, `deps.notifier` n'envoie que Web Push avant cette tranche). Les jetons `fcm`/`apns` ne reçoivent donc toujours rien; ce n'est pas corrigé ici.
- **Non vérifié** : aucun envoi réel vers Huawei/Amazon (formats d'après la documentation fournisseur), aucun appareil, aucune réponse à un appel app fermée. Module natif `MimtHmsPush`/`MimtAdmPush` absent : l'app ne s'enregistre pas sur ces builds. 9-1-1 non touché.
- **Prochaine action** : CI (dont PostgreSQL) sur la tête de branche, puis revue; ensuite étapes natives du document (SDK HMS/ADM, fichiers `agconnect-services.json` / `api_key.txt`, plugins réservés à `STORE_TARGET`) et essai sur tablette Fire + appareil Huawei.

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

## 10 décembre 2026 · Vitrine FR et EN

Le contrôle de 17 h 29 HNE a trouvé 88 pages publiques accessibles et un lien #numero sans cible sur 84 pages. La [PR 179](https://github.com/takatakca/mimtcaapp/pull/179) redirige ce lien vers le sélecteur de la bonne langue, retire les promesses de transfert immédiat et sépare les fonctions prévues. Le contrôle d’export vérifie les ancres et les avis dans les deux langues.

Sur la révision 5cd84ab9, la CI a validé 88 pages et 476 liens vers des sections. La révision suivante retire les badges des magasins sans fiche publiée et présente 1 200 points sur le Web. La mission de 300 points requiert une attestation native, impossible avec un simple raccourci Web. Les règles et le plafond de l’API restent inchangés. Deux tests supplémentaires couvrent le menu mobile, le dialogue d’installation et la restitution du focus.

Les scénarios Chromium ont testé les formulaires et le sélecteur en interceptant le réseau. Aucune réservation ni transmission réelle. Vérifier la CI de la tête publiée et obtenir la décision de Matt. Après publication, contrôler les 88 pages et les versions servies. Le correctif PostgreSQL reste dans la [PR 155](https://github.com/takatakca/mimtcaapp/pull/155).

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


# MIMT — Relève du développeur principal

## 8 décembre 2026 — Identité d'appel : afficheur par membre + double identité avec horaire (claude, session 01Hdrs2Z)

- **Fait** (branche `claude/call-identity-20261208`, sans PR) : `apps/api/src/pbx/identity.ts` (`pickCallerIdentity`, pur) ; migration additive `0037_member_caller_identity.sql` (table `member_caller_identities`, une ligne par membre : choix principal `business | extension | number`, deuxième identité + `schedule_id` (ON DELETE SET NULL) + `when open|closed`) ; dépôt `callerIdentities` (mémoire, Postgres, test de contrat) ; routes `GET/PUT/DELETE /v1/business/:id/caller-identity/me` (tout membre) et `/v1/business/:id/members/:mid/caller-identity` (owner/admin), messages d'erreur en français, audit ; `pickBusinessLine` appelle `pickCallerIdentity`.
- **Règles** : le résultat est toujours un numéro détenu par le compte de l'entreprise (états actifs), sinon le numéro principal, sinon null (refus `no_number` comme avant). Sans réglage : comportement inchangé (numéro demandé par l'application s'il est détenu, sinon numéro du poste, sinon principal). **Avec réglage, il l'emporte sur le `CallerId` envoyé par l'application** (le mobile envoie toujours sa ligne) ; l'application ne fait que choisir l'entreprise. Horaire supprimé : deuxième identité inactive. Lecture du réglage en erreur : défaut sûr, l'appel part. 9-1-1 : jamais touché (déjà traité avant ce hook).
- **Numéro de migration** : 0037 ; 0035 et 0036 appartiennent à la PR #147 (bibliothèque d'accueils). `MIGRATION_ORDER` : ma ligne est après 0034 ; conflit trivial attendu à la fusion (garder 0035, 0036, 0037 dans l'ordre).
- **Non fait** : interface webphone/mobile, appel en attente, CNAM (geste propriétaire, vrais appels), « exempt d'intrusion », sonnerie séquentielle. Aucun appel Twilio réel.
- **Suite** : revue ; écran « Mon afficheur » ; puis appel en attente.
## 8 décembre 2026 — Magasins mobiles : état prouvé + build Amazon/Huawei (claude, session 01Hdrs2Z)

- **Fait** (branche `claude/mobile-stores-20261208`, base main `f906bc8`, pas de PR) : `docs/store/ETAT-MAGASINS-2026-12-08.md` (preuves par magasin, manques en gestes propriétaire / Claude) et `docs/store/AMAZON-HUAWEI.md` (build, liste, fiches FR/EN). `STORE_TARGET=amazon|huawei` dans `apps/mobile/app.config.ts` (compagnon, sans Firebase ni pub), profils EAS APK, `apps/mobile/scripts/android/create-upload-keystore.sh` (cité par le workflow mais exclu de git par `android/` dans `.gitignore`).
- **Preuves** : fiche Play publique 404 ; workflow Android : 1 run (40080169700) échoué avant build ; iOS : 0 run ; Amazon et Huawei : non vérifiables d'ici. Le build Play est inchangé (test dédié).
- **Vérifié** : `pnpm --filter @mimt/shared build`, `tsc` mobile vert, 111/111 tests mobiles, `expo config` réel pour amazon/huawei/play. Aucun secret lu, rien soumis, aucun appareil.
- **Limites** : builds Amazon/Huawei jamais essayés sur appareil ; appels app fermée impossibles sans FCM (HMS Push Kit = chantier à part).
- **Suite (propriétaire)** : compte Play organisation, clé + 4 secrets, Firebase, captures réelles ; décision Amazon/Huawei.
## 8 décembre 2026 — Tests des appels sortants Affaires (claude, session 01Hdrs2Z, section b)

- **Constat** : `pbxOutbound` / `pickBusinessLine` / `businessPstn` (pbx/engine.ts) n'avaient de test que pour le cas nominal et l'abonnement annulé (`business.seats.test.ts`). Aucune couverture de l'ownership de l'afficheur ni des refus `account_restricted`, `e911_required`, `destination_blocked`, `invalid_number`, `rate_limited`.
- **Fait** (branche `claude/finalize-gaps-20261208`, base main f906bc8, aucun code source modifié) : `apps/api/test/pbxOutbound.test.ts`, 12 tests. Mutation vérifiée : si `pickBusinessLine` accepte un afficheur non détenu, 3 tests échouent. 9-1-1 testé avec compte suspendu et limite de taux épuisée.
- **Vérifié localement** : `pnpm --filter @mimt/shared build`, `tsc --noEmit` API, vitest API 944 passés / 94 ignorés (contrats Postgres, aucun Postgres local). La CI fait foi.
- **Non couvert** : `too_many_calls` et `intl_no_credit` (cas `minutes_exhausted` couvert par l'usage mensuel ; `too_many_calls` observé en cours de rédaction mais non testé explicitement).
- **Suite** : voir la liste classée remise à Matt (identité d'appel, accueils #147).

## 8 décembre 2026 — Code de connexion par appel vocal (claude, session 01Hdrs2Z)

- **Contexte** : main `307aebf` est servi sur les trois surfaces (run « Verify MIMT live release SHAs » 47957672540, 00:52 UTC, PASS 3/3). Le déploiement 47938763231 avait échoué (délai de 120 sondes) mais Coolify a fini par publier. `latestMigration` n'est pas imprimé par le script ; le PASS implique `schema=current` avec une API construite à 307aebf (migration 0034 incluse) — preuve indirecte.
- **Fait** (branche `claude/otp-voice-call-20261208`) : `POST /v1/auth/otp/start` accepte `channel: "sms" | "call"` (défaut `sms`, rétrocompatible). `call` fait lire le code à voix haute par Twilio Verify. Le budget `otp:<numéro>` (3/10 min) est partagé, plus `otp-call:<numéro>` (2/10 min). Vérification inchangée. Webphone : bouton « Recevoir le code par appel vocal » (connexion par texto). Aucun numéro codé en dur ; aucun appel réel placé.
- **Limites** : écran mobile `apps/mobile/app/(onboarding)/sms.tsx` non traité ; le canal `call` dépend de la configuration du service Twilio Verify (non vérifiée ici) ; pas de test réel.
- **Preuve de déploiement** : #144 fusionnée → main `7d7e6a4` ; « Verify MIMT live release SHAs » run 47961150155 (2026-12-08 01:16 UTC) PASS 3/3 sur `7d7e6a4`. Le e2e de #145 a d'abord échoué parce que j'avais renommé le libellé « Votre numéro de cellulaire » (ciblé par `e2e/tests/webphone.spec.ts`) ; libellé rétabli, e2e vert.
- **Suite** : revue/fusion de #145, puis mobile (`sms.tsx`), bibliothèque d'accueils, identité d'appel.
## 7 décembre 2026 — Assistant du réceptionniste en 4 étapes + Réinitialiser (claude, session 01Hdrs2Z)

- **Fait** (branche `claude/attendant-wizard-20261207`, empilée sur #143, PR non ouverte : #142 et #143 attendent déjà la revue) : page `/affaires/:id/assistant` (heures → menu → accueils → révision ; la validation bloque chaque étape, « Enregistrer » écrit le menu puis les heures, reprise sans doublon), bouton « Réinitialiser » (heures 24/7, premier poste ou boîte vocale, fériés effacés, aucun menu supprimé), lien depuis « Réceptionniste automatique ». Fichiers : `apps/webphone/src/lib/attendant.ts` (+ test), `pages/business/Attendant.tsx`, i18n FR/EN, route dans `App.tsx`.
- **Limites connues** : un seul menu « principal » dans l'assistant (les sous-menus restent dans l'éditeur existant) ; l'accueil « après les heures » est une destination (messagerie, IA, numéro…), pas un menu distinct ; pas de test de rendu de la page (helpers et enregistrement testés).
- **Vérifié** : webphone 161/161, `tsc` vert. CI GitHub non encore lancée pour cette branche (pas de PR).
- **Suite** : ouvrir la PR après fusion de #142/#143 ; bibliothèque d'accueils et musique d'attente, identité d'appel, mobile.

## 7 décembre 2026 — Heures : période « fériés » avec sa propre destination (claude, session 01Hdrs2Z)

- **Fait** : migration **additive** `0034_business_hours_holiday_target.sql` (`business_hours.holiday_target` jsonb, null = comportement actuel : les fériés suivent `closed_target`), `holidayTarget?` sur `BusinessHours`, `hoursTarget()` du routeur (férié personnalisé ou du Québec → destination propre, sinon ouvert/fermé), même règle pour la messagerie partenaire (`huntKeyFor`), validation et étape de confirmation si numéro externe, le pilote IA conserve le champ en modifiant les heures, sélecteur « Fériés et événements spéciaux » (FR/EN) dans les heures du webphone. Une PUT des heures qui omet le champ le remet à null.
- **Impact déploiement** : après fusion, `/readyz` : `latestMigration = 0034_business_hours_holiday_target`, `schema = current`. Sans destination choisie, aucun appel ne change.
- **Vérifié localement** : tsc API et webphone verts ; PostgreSQL 16 jetable avec les 34 migrations : 1018/1018, zéro ignoré ; webphone vert. La CI fait foi.
- **Suite** : bibliothèque d'accueils et musique d'attente, identité d'appel, mobile (assistant en 4 étapes et Réinitialiser faits, branche `claude/attendant-wizard-20261207`).

## 7 décembre 2026 — Menu vocal : composer par nom (claude, session 01Hdrs2Z)

- **Fait** : nouvelle cible `directory_name` (shared `RouteTarget`, schéma `access.ts`, routeur `directoryName` / `directoryNameInput` / `directoryNamePick`, routes `directory-name-input` et `directory-name-pick`, paramètre signé `d`). Le client tape les premières lettres du prénom ou du nom (accents ignorés, tout mot du nom) ; 1 résultat sonne le poste, 2 à 9 sont lus pour un choix, 0 ou plus de 9 redemande (2 essais, puis au revoir). Aucun changement de base de données, 9-1-1 inchangé. Webphone : « Composer par nom (annuaire) » dans les sélecteurs de cible.
- **Vérifié localement** : tsc API et webphone verts ; 922 tests API passés (94 ignorés = contrats Postgres, aucune migration) ; webphone 154/154. La CI fait foi.
- **Suite** : périodes distinctes avec menus distincts, assistant en 4 étapes, Réinitialiser.

## 7 décembre 2026 — Modèle A : un sous-compte Twilio par client (claude, session 01Hdrs2Z)

- **Fait** : validation de signature par compte propriétaire (`twilioAuthTokenFor`, `TWILIO_SUBACCOUNT_TOKENS`, refus des comptes inconnus), méthodes gateway `createSubaccount` / `transferNumberToSubaccount` / `subaccountUsage`, routes admin `POST /v1/admin/twilio/subaccounts`, `POST /v1/admin/numbers/transfer-to-subaccount` (refuse tant que le jeton n'est pas enregistré), `GET /v1/admin/twilio/subaccounts/:sid/usage`; runbook `docs/MIMT-SOUS-COMPTES-TWILIO.md`; tests `test/twilioSubaccounts.test.ts`.
- **Non fait (accès requis)** : création du sous-compte Ocarina et transfert du 819-803-3772 (identifiants/console Twilio + Coolify = propriétaire). Accès nécessaires (noms seulement) : compte Twilio principal (console ou clé API autorisée aux sous-comptes), `TWILIO_SUBACCOUNT_TOKENS` dans Coolify.
- **Pas encore** : table client↔sous-compte, facture client (aucun module de facturation client dans l'API), revérification des webhooks après transfert (le numéro sort des diagnostics du compte principal).
- **Vérifié localement** : tsc vert ; 910 tests API passés, 94 ignorés (contrats Postgres, aucune migration ajoutée). La CI fait foi.
- **Vérification en direct** : « Verify MIMT live release SHAs » sur main, run 47869510269 (16:41 UTC) : succès, mimt.ca / app.mimt.ca / api.mimt.ca servent 17664200.
## 7 décembre 2026 — Ordre de Matt 822330 : installer le (819) 803-3772 pour l'appel test (claude, session 01Hdrs2Z)

- **Constat** : l'import administrateur d'un numéro ne règle rien chez Twilio (il signale seulement `voice_url_differs`…). Le (819) a son `voice_url` non configuré : il n'existait aucun moyen applicatif de le régler.
- **Fait (code, PR)** : `POST /v1/admin/numbers/configure-urls {e164}` (administrateur + confirmation récente) : règle voix, SMS et statut (POST) d'un numéro **déjà importé** du compte Twilio de l'API ; journalisé (`number.urls_configured`) ; refuse un numéro non importé, un SID différent, ou une App TwiML ; ne touche ni aux URL de secours ni à l'adresse 9-1-1. Runbook : `docs/MIMT-NUMERO-819-TEST.md`.
- **Pas fait (je n'ai ni session admin, ni accès Twilio/Coolify)** : import du numéro, règle des URL, route DID vers la boîte vocale de Lia, appel test. **« Lia » n'est nommée nulle part dans le dépôt** : hypothèse = un poste de l'entreprise BesoinAvocat (à confirmer par Matt).
- **Prochaine action exacte** : fusion + déploiement de cette PR (propriétaire), puis les étapes 1 à 5 du runbook avec une session admin ; appel test par Matt.
- **Vérifié localement** : typecheck vert ; `adminTwilio` 9/9 (3 nouveaux tests). La CI fait foi.
## 7 décembre 2026 — Tableau de bord, étape 4 (partie 1) : menus vocaux multiniveaux (claude, session 01Hdrs2Z)

- **Constat avant le chantier** : les sous-menus existent déjà (touche → cible `ivr`). Manquaient « répéter » (8) et « retour » (9) de MIMT-DASHBOARD-SPEC §4, et une vue d'ensemble.
- **Fait** : deux cibles réservées aux touches de menu, `ivr_repeat` et `ivr_back` (`RouteTarget`, zod, routeur). Le routeur garde la pile des menus traversés (paramètre `p` de l'URL `ivr-input`, ids écrits par nous, couverts par la signature Twilio, 5 niveaux max, regex stricte). « Retour » dépile ; au sommet ou si le parent n'existe plus, le menu est rejoué. Hors menu, ces deux cibles vont à la messagerie (jamais de silence). L'horaire propre d'un sous-menu (0033) s'applique à l'entrée du sous-menu. Aucune migration.
- **Webphone** : touches « Répéter ce menu » / « Retour au menu précédent », arbre « Structure des menus » (boucles marquées, profondeur limitée), bouton « Dupliquer » (copie nommée « (copie) », ouverte en édition — sert à la duplication par langue). FR/EN.
- **Pas encore fait** : composer par nom (annuaire), périodes distinctes avec menus distincts, assistant en 4 étapes, Réinitialiser.
- **Preuve en direct (constat)** : « Verify MIMT live release SHAs » sur main `17664200` : app.mimt.ca et api.mimt.ca servent ce SHA ; **mimt.ca sert encore `8a3f513`** (run 47858380624 en échec ; « Auto deploy MIMT website » 47842263264 : « mimt-web is already deploying » puis 120 tentatives sans publication). Le déploiement Coolify de `mimt-web` semble bloqué : geste du propriétaire (voir l'état du déploiement dans Coolify). Je n'ai pas d'accès Coolify pour le vérifier.
- **Vérifié localement** : typecheck API + webphone vert ; routeur 45/45 ; PostgreSQL 16 jetable (33 migrations) 1007/1007, zéro ignoré ; webphone 154/154. La CI fait foi.

## 7 décembre 2026 — Tableau de bord, étape 3 (partie 2) : horaire propre à un menu vocal (claude, session 01Hdrs2Z)

- **Empilée sur la PR #137** (migration 0032) : la branche `claude/menu-schedule-20261207` contient #137 ; fusionner #137 d'abord, ou cette PR (base = branche de #137).
- **Fait** : migration **additive** `0033_ivr_menu_schedule.sql` (`ivr_menus.schedule_id` ON DELETE SET NULL + `closed_target` jsonb), `scheduleId`/`closedTarget` sur `IvrMenu`/`IvrMenuRequest`, validation (`invalid_schedule`, cible hors horaire validée comme les autres cibles, étape de confirmation si externe), sélecteur « Horaire du menu » + destination « Hors horaire » (FR/EN), mock aligné. Routeur : `menuOpen()` évalué seulement à l'entrée du menu (cas `ivr` de `route`) ; hors horaire, pas d'accueil, la cible hors horaire s'applique (défaut : messagerie). Boucle coupée par la limite de sauts.
- **Sécurité** : échec ouvert (horaire absent/supprimé = menu toujours actif) ; sans horaire, aucun changement ; 9-1-1 inchangé.
- **Impact déploiement** : après fusion des deux, `/readyz` : `latestMigration = 0033_ivr_menu_schedule`, `schema = current`. Aucun appel test (855).
- **Vérifié localement** : typecheck API + webphone vert ; routeur 37/37 ; PostgreSQL 16 jetable avec 33 migrations : 998/998, zéro ignoré ; webphone 151/151. La CI fait foi.
- **Suite** : éditeur IVR multiniveau (sous-menus).

## 7 décembre 2026 — Tableau de bord, étape 3 (partie 1) : horaire propre au groupe de sonnerie (claude, session 01Hdrs2Z)

- **Fait** : `ring_groups.schedule_id` (migration **additive** `0032_ring_group_schedule.sql`, nullable, `ON DELETE SET NULL`), `scheduleId` sur `RingGroup`/`RingGroupRequest`, validation de la route (`invalid_schedule` 400 si l'horaire n'appartient pas à l'entreprise), sélecteur « Horaire » dans l'éditeur de groupes (FR/EN) et dans le mock. Routeur : `groupOpen()` n'est évalué qu'à l'entrée du groupe ; hors horaire, le groupe ne sonne pas et le repli (ou la messagerie du groupe) s'applique.
- **Choix de sécurité** : échec ouvert (horaire absent ou supprimé = groupe toujours actif) ; aucun changement pour les groupes sans horaire ; 9-1-1 inchangé (jamais routé par un groupe).
- **Pas encore fait** : horaire propre à un **menu vocal** (même mécanisme, tranche suivante).
- **Impact déploiement** : après fusion, `/readyz` doit afficher `build.latestMigration = 0032_ring_group_schedule` et `schema = current`. Fusion = décision du propriétaire. Aucun appel test (855).
- **Vérifié localement** : typecheck API + webphone vert ; routeur 31/31 ; PostgreSQL 16 jetable avec les 32 migrations : 989/989, zéro ignoré ; webphone 149+ tests verts. La CI de la PR fait foi.

## 6 décembre 2026 — Tableau de bord, étape 1 : bibliothèque d'horaires (claude, session 01Hdrs2Z)

- **Fait** : `GET/POST /v1/business/:id/schedules`, `PUT/DELETE .../:sid` (lecture membres, écriture owner/admin, 20 horaires max, nom unique par entreprise, audit). Migration **additive** `0031_business_schedules.sql` (+ `MIGRATION_ORDER`). Aucun routage ni `business_hours` modifié.
- **Vérifié localement** : typecheck vert, 882 tests API (mémoire) et 974/974 sur PostgreSQL 16 jetable avec les 31 migrations, zéro ignoré. La CI de la PR fait foi.
- **Impact déploiement** : après fusion, `/readyz` doit afficher `build.latestMigration = 0031_business_schedules` et `schema = current` (migration auto au démarrage sauf `MIMT_AUTO_MIGRATE=off`). Fusion = décision du propriétaire, après #132.
- **Suite** : consommation par le tableau de bord (équipe TAKATAK/MIMT-client), puis étape 2 de MIMT-DASHBOARD-SPEC. Ne pas toucher knowledgeAI ni les `TODO(launch)` AdMob.
## Preuve de déploiement — 6 décembre 2026 (claude, vérification_deploiement)

- **Prouvé (lecture, pas de déduction) :** Actions [Verify MIMT live release SHAs #47689185048](https://github.com/takatakca/mimtcaapp/actions/runs/47689185048), `main` `8c48b24810694dbd8ef0e2e9e210f3c39fc18e1b`, terminé en succès : mimt.ca, app.mimt.ca et api.mimt.ca servent ce SHA exact. L'API en ligne inclut donc la reprise atomique des appels partenaires (#122, #125, #126). Le job ne place aucun appel.
- **Revérifié le 6 décembre 2026, 20:05 UTC :** [run 47695390490](https://github.com/takatakca/mimtcaapp/actions/runs/47695390490), même `main` `8c48b248`, succès : les trois surfaces servent toujours ce SHA.
- **PR #131 (étape 1 backend/partenaire) fusionnée le 6 décembre 2026 :** `main` `1785c03265cb…` (CI verte sur la tête `39471ea0`). Preuve en direct : [run 47716056208](https://github.com/takatakca/mimtcaapp/actions/runs/47716056208) : `PASS api.mimt.ca: 1785c03265cb`; mimt.ca et app.mimt.ca servaient encore `8c48b248` (« Auto deploy MIMT website » en cours, construction Coolify d'environ 14 min; #131 ne change que l'API et la doc). À relire quand la vitrine aura fini : relancer « Verify MIMT live release SHAs ».
- **Non prouvé :** configuration Twilio du `+18553286228` (URL voix `…/webhooks/twilio/voice/inbound`, statut `…/voice/status`, POST), route DID vers `trouver-un-avocat`, réception réelle. Ce conteneur n'atteint pas `api.mimt.ca` (proxy 403) et n'a pas de session admin.
- **Prochaine action exacte (propriétaire/admin) :** `GET /v1/admin/twilio/diagnostics` avec une session de `CATALOG_ADMIN_USER_IDS` ; la ligne `+18553286228` doit avoir `issues: []` ; corriger selon le tableau de `MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md`, puis appels A/B/C de `MIMT-REDEPLOY-BESOINAVOCAT.md` et noter le résultat (métadonnées minimales) dans `WORKLOG.md`.

## 5 décembre 2026, 20 h 27 HNE — P0 production bloquée; contrôle reproductible des versions

**Source vérifiée :** `takatakca/mimtcaapp`, `main` **`8481cacc2773f5833d19b232280d5d4c5addf1a4`**, PR #127 fusionnée (test chiffré affilié non probabiliste), PR #126 fusionnée (finalisation financière atomique). Actions [CI #47576048856](https://github.com/takatakca/mimtcaapp/actions/runs/47576048856) et [PostgreSQL #47576048857](https://github.com/takatakca/mimtcaapp/actions/runs/47576048857) `completed/success`. Aucune PR ouverte au début de cette reprise.

**Déploiement refusé/non confirmé :** [API Deploy #47590858954](https://github.com/takatakca/mimtcaapp/actions/runs/47590858954) : POST Coolify `/api/v1/deploy` → **HTTP 401**, donc aucune publication certifiée. [Web Auto deploy #47576235562](https://github.com/takatakca/mimtcaapp/actions/runs/47576235562) : **120/120 manifestes** ont indiqué `6aa4cc758591627e54deb42244b792a7663bc0ac`, pas le `8481cacc` attendu. Les trois URL ne sont pas résolues depuis le runtime ChatGPT de cette session (résolution DNS locale), sans que cela signifie une panne extérieure. Un `/readyz` sain avec un vieux SHA ne prouve pas un déploiement.

**Dépendance administrative tracée :** [issue #128](https://github.com/takatakca/mimtcaapp/issues/128). Propriétaire/administrateur Coolify : vérifier la capacité du VPS et les ressources MIMT; créer/autoriser un nouveau jeton API Coolify (lecture + déploiement); remplacer uniquement le secret privé GitHub Actions **`COOLIFY_TOKEN`**. Le jeton ne doit pas être exposé. Ne pas supprimer de volumes, de données ni de sauvegardes; ne pas réessayer le même jeton 401 en boucle.

**Tâche de code distincte en branche :** `agent/verify-live-surface-shas-20261205`, non fusionnée. `scripts/deploy/verify-live-surfaces.mjs` compare les manifestes complets de `mimt.ca` et `app.mimt.ca`, puis le préfixe SHA de `api.mimt.ca/readyz` avec `main`, et exige base, schéma, Twilio, Stripe prêts. Trois GET non mutateurs, pas de client ni fournisseur contacté pour une action réelle; aucune donnée sensible affichée. `scripts/deploy/verify-live-surfaces.test.mjs` : **8 tests hermétiques** (8/8 exécutés localement sur Node, CI exacte à vérifier). `.github/workflows/verify-live-shas.yml` : contrôle manuel `main` courant uniquement, sans secret ni déploiement. `.github/workflows/ci.yml` exécute les tests. WORKLOG et les cinq documents de relève sont actualisés. **Commits poussés branche** : `49b5e1a0df4d38403d1057f58cce29c4809457af` (claim), `bc9dc965d5b310e5866909707fc3783cf6b12f7a` (script), `7bd82945da71c7ccf40c1ce438f3250d3fb1af8d` (tests), `c3b5392ce7f0f5a4a8e229ef1012a18ffe6d2fbb` (CI/workflow). Lire la PR et son dernier SHA après documentation.

**Prochaine action exacte :** vérifier CI de la PR, la laisser non fusionnée tant que `main` est derrière en production; réparer `COOLIFY_TOKEN` par le propriétaire, déployer `main` vert, comparer les 3 SHA publics puis diagnostiquer `+18553286228` avec session admin (issues vides), contrat/consentement BesoinAvocat, **un appel consenti non urgent** et réception signée des événements `call.ringing`, `call.answered`, `call.completed` avec rapprochement du débit. Pas de test 9-1-1, de secret, de changement AdMob TODO(launch) ni de PR #77/#81.


---


## 5 décembre 2026, 22:12 UTC — Assertion de confidentialité déterministe

Les corrections de #125 ont rejoint `main` par #126 : **d7fed35da082d0a59c688fae6e5ae4b9535a9c7b**, arbre `ad4ff91`. La PR complète a passé 956/956 tests PostgreSQL réels sans ignoré. Le premier push main a ensuite échoué sur une assertion préexistante (`affiliates.test.ts:113`) : la chaîne base64 chiffrée contenait fortuitement `555`. Son job 145845993897 conserve ce diagnostic; une relance ciblée est en cours.

Branche `fix/affiliate-cipher-assertion-20261205` : contrôle de l'enveloppe `v1.` base64url, absence des valeurs personnelles complètes en clair et restitution exacte des six champs par le déchiffrement AES-GCM authentifié. Le test crypto existant de nonce distinct, altération et mauvaise clé est conservé. Aucun code de production ni migration changé. Prochaine action : revue et CI de cette PR isolée.

La dernière lecture publique à 22:09 UTC reste **6aa4cc75** sur site/app/API. Le workflow vitrine 47575134554 attend d7; une CI verte n'est pas une preuve de publication. Aucun appel, SMS ou paiement réel déclenché. Les accès requis pour une publication restent ceux de Coolify, sans lecture ni changement de leurs valeurs.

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


## Reprise du 5 décembre 2026 — API live, Twilio et BesoinAvocat

**Dépôt autorité :** `takatakca/mimtcaapp`, `main` au démarrage `8ce99ad1bd7079757dc815c01cec5352e8ee745b` (PR #118 fusionnée, CI [#47485984566](https://github.com/takatakca/mimtcaapp/actions/runs/47485984566) réussie). La PR ouverte [#120](https://github.com/takatakca/mimtcaapp/pull/120) est revendiquée par un autre agent : ne pas écraser `WORKLOG` ni fusionner avant que la capacité disque soit confirmée. Ne pas modifier les TODO(launch) AdMob (identifiants du propriétaire), ni les PR historiques #77/#81.

**Constats d'exploitation :** [API Deploy #47489567664](https://github.com/takatakca/mimtcaapp/actions/runs/47489567664) répond HTTP 500 à la demande de déploiement Coolify; [#47489644938](https://github.com/takatakca/mimtcaapp/actions/runs/47489644938) répond HTTP 401. PR #120 rapporte vps1 disque 100 %, CPU 92 %, build pnpm bloqué, et API servie `c773cfc` au lieu de `8ce99ad`; ce sont des observations de son agent, non reproduites par un shell sur le VPS dans cette session. Sa vérification datée `2026-12-05 07:50 UTC` mentionne `/readyz` sain (db up, schema current, Twilio et Stripe disponibles) et réponse 401 sans clé sur `/v1/partner/members`, mais **aucune preuve de webhook signé, d'appel réel ou de SHA API courant**. Les lectures HTTP externes depuis cette session échouent à la résolution DNS; aucune assertion de disponibilité live nouvelle.

**Correctif développé en branche :** `fix/mimt-api-live-release-proof-20261205`. Fichiers :
- `scripts/deploy/verify-api-production.mjs` : vérifie exact `/readyz.build.commit` (12 premiers caractères de SHA), `/healthz`, migrations, Twilio/Stripe, refus 403 des callbacks Twilio non signés (POST vide, aucun CallSid, numéro ni appel) et refus 401 de la route partenaire sans clé. En cas de SHA périmé, le workflow n'est plus vert.
- `scripts/deploy/verify-api-production.test.mjs` : dix tests Node hermétiques (aucune requête réelle).
- `.github/workflows/deploy.yml` : seul `main` courant ayant réussi sa CI peut déclencher Coolify; vérifie le SHA exact après le déploiement, au lieu d'accepter un simple healthcheck 200.
- `.github/workflows/ci.yml` : exécute les dix tests.
- `WORKLOG.md`, cinq fichiers `docs/` de relève et `docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md`.
**SHA poussés :** revendication `81067a7a931c2908fde9ba1993374bfcac99a95a`, scripts+tests `d40372d8115c15398ffda56822db047b2bcbbecf`, workflow `88cc2fc301c5cdd33bfbe4ee6dac30b1482c4654`. Consulter le SHA du commit documentaire et la CI de PR après push.

**Vérification croisée BesoinAvocat (lecture seule) :** `takatakca/BESOINAVOCAT.CA` `main` `1c7cdb15ab7c1acfe8250ebf55bbb3f8d64adc27` implémente déjà le récepteur `/api/mimt/webhook` avec HMAC sur corps brut et déduplication, testé dans `platform/test/live.test.mjs`. Cependant Actions [#47490097071](https://github.com/takatakca/BESOINAVOCAT.CA/actions/runs/47490097071) : le job `deploy` du portail est **skipped** (auto-déploiement désactivé), et aucune réception réelle n'est confirmée. Les accès du dépôt séparé n'ont pas été modifiés; préparer le contrôle `https://portail.besoinavocat.ca/api/mimt/webhook` après mise en ligne des deux côtés et contrats.

**Aucune publication API exécutée depuis cette session** : le serveur est signalé saturé et les deux déclenchements ont échoué. Le code peut être fusionné seulement après CI/revue et récupération de capacité sans supprimer volumes ni sauvegardes. **Étapes d'après :** (1) vps1 : libérer l'espace en préservant bases, volumes, backups, vérifier df/inodes et docker; (2) confirmer le statut du jeton COOLIFY_TOKEN et sa permission `deploy` (401; remplacement dans GitHub Secrets via chemin privé si nécessaire); (3) relancer la publication API du HEAD approuvé; (4) contrôler build.commit exact, /readyz et la sécurité Twilio/partners; (5) confirmer l'entreprise et la signature contractuelle/DPA, la propriété du 855 et la route DID, effectuer un appel consentant non-urgent vers le 855; (6) vérifier `call.ringing`, `call.answered`, `call.completed`, l'envoi et l'accusé du webhook chez BesoinAvocat, la charge en crédits. Ne jamais utiliser le 9-1-1 comme appel d'essai. Un GET sain ou un 403 seul ne constitue pas une validation complète.


---

## Relève — 5 décembre 2026 (Claude, API et parcours partenaire BesoinAvocat)

- **Fait (branche `claude/adoring-faraday-eu7mxd`) :** audit du webhook voix Twilio et du parcours partenaire sur `main` `8ce99ad1`. Tout est présent sauf la fermeture d'un appel partenaire dont le statut final Twilio n'arrive jamais (redémarrage ou panne) : `reconcilePartnerCalls` (`apps/api/src/services/partners.ts`, minuterie de 60 s dans `server.ts`, `fetchCallStatus` en lecture seule dans la passerelle Twilio, `listOpenCalls` dans le dépôt). Tests : `partners.test.ts`, `partnerLinks.test.ts`, `partners.repo.contract.test.ts`. API : typecheck et 854 tests réussis en local (Postgres non exécuté ici : contrat vérifié par la CI).
- **Document :** Voir [MIMT-REDEPLOY-BESOINAVOCAT.md](MIMT-REDEPLOY-BESOINAVOCAT.md) (redéploiement, preuve par `build.commit`, trois appels tests, débit attendu `ceil(s/60) × 2`).
- **Non touché :** identifiants AdMob `TODO(launch)`. Les codes d'appel sont une fonction du portail BesoinAvocat (`call-verification.mjs`), rien à faire côté MIMT. Aucun déploiement, secret, appel ni migration fait par cette session; `api.mimt.ca` n'est pas joignable depuis ce conteneur (proxy), l'état `readyz` rapporté par le propriétaire n'est pas revérifié ici.
- **Prochaine action exacte :** fusionner la PR après CI verte, redéployer l'API (Deploy › `api`), lire `build.commit` sur `/readyz`, faire les appels A/B/C du document.

## Relève CRYPT4 — 4 décembre 2026

La branche `release/crypt4-product-page` ajoute la page de présentation CRYPT4, la navigation, les métadonnées et les liens bilingues. Les portées et preuves de publication suivent [DEPLOYMENT.md](DEPLOYMENT.md). La réception privée et le portail appartiennent au [dépôt CRYPT4](https://github.com/takatakca/CRYPT4).

## Relève — 18 novembre 2026 (Claude, « apps partout »)

- **Fait (branche `claude/apps-partout`) :** `docs/store/APPS-PARTOUT.md` = page d'entrée des magasins : app native (`apps/mobile`) pour les téléphones, MIMT Web (PWA, app.mimt.ca) pour Windows, Mac, Linux, Chromebook et tablettes; tableau des 11 plateformes (liens d'inscription et de dépôt, coûts, faisabilité); étapes Microsoft Store par PWABuilder; textes de fiche FR/EN. Manifeste de `apps/webphone` : `display_override` et 5 captures en mode démo (téléphone 780 × 1688, ordinateur 1440 × 900); test `src/manifest.test.ts`.
- **Non faits, et pourquoi :** télés et consoles (pas de micro ni de clavier pour appeler); Amazon et Huawei (pas de FCM ni de Google Play Billing); Samsung plus tard en mode `companion`.
- **Prochaine action :** le D-U-N-S existe déjà (Quadro Holdings Ltée); Microsoft = un seul compte Partner Center « Groupe TAKATAK » pour toutes les marques. Propriétaire : comptes entreprise Google Play et Apple. Puis redéployer app.mimt.ca, passer https://app.mimt.ca dans PWABuilder et téléverser le `.msix`.

## Statut de fusion vérifié — 29 octobre 2026, 16:13 HAE

- **MON-ALERT-01 terminé et fusionné :** PR [#85](https://github.com/takatakca/mimtcaapp/pull/85) fusionnée le 29 octobre 2026 à 20:12:53 UTC, commit `540b295cae9a6540c28dc38e2a43ba839c0d60ba`. CI PR [#40946466956](https://github.com/takatakca/mimtcaapp/actions/runs/40946466956) et migration [#40946466884](https://github.com/takatakca/mimtcaapp/actions/runs/40946466884) réussies avant fusion. CI `main` [#40947007313](https://github.com/takatakca/mimtcaapp/actions/runs/40947007313) et migrations `main` [#40947007441](https://github.com/takatakca/mimtcaapp/actions/runs/40947007441) lancées; lire leur conclusion. Aucune preuve publique de publication du nouveau SHA recueillie à cet instant.
- **Fichiers du correctif et tests :** `scripts/monitor/uptime.sh` et `apps/api/test/uptime-monitor.test.ts` (7 tests sans réseau). Documentation suivie dans `WORKLOG.md` et les cinq `docs/` obligatoires. Commits poussés de la branche : `0ae04b0`, `6fc35cf`, `ec21746`, `48555fb`; SHA de fusion `540b295c`.
- **Google Drive réconcilié :** [fiche maître MIMT](https://docs.google.com/document/d/1kItULXAByYazVZm_LDXakQT5-ICIBBz5XgEzweCtHZc/edit) mise à jour et relue (dépôt actif `mimtcaapp`, site SHA `93d303d` confirmé le 29 octobre 09:07 UTC, API non certifiée au SHA exact).
- **Tâche suivante :** vérifier CI/main et `Auto deploy MIMT website` pour le SHA actuel; vérifier `mimt-release.json` dans les journaux de confirmation. Continuer [issue #69](https://github.com/takatakca/mimtcaapp/issues/69) pour la preuve d'API et les vrais essais autorisés; ne pas toucher au retrait FTP déjà sur PR #77 ni à la checklist de PR #81, et ne jamais interpréter un healthcheck comme une validation 9-1-1. Secrets et données clients restent privés.

Signé 16:13 HAE — GPT-6 · agent MIMT — relais après fusion.

---


## Relève du 29 octobre 2026 — Vérification croisée GitHub / Drive et moniteur d'alertes

- **Vérité du projet :** le dossier [Fiche maître MIMT](https://docs.google.com/document/d/1kItULXAByYazVZm_LDXakQT5-ICIBBz5XgEzweCtHZc/edit) désigne `takatakca/mimtcaapp` (privé) comme dépôt produit actif. `takatakca/mimt` (SHA `dc75a392`, 16 octobre) est une ancienne ligne de travail distincte; **ne pas y pousser de nouveaux correctifs de production** sans réconciliation. Au démarrage, `main` actuel = `93d303d0e3128652e5a0230edc2d61c77acd34c9`, fusion PR #84, CI [#40846622396](https://github.com/takatakca/mimtcaapp/actions/runs/40846622396) réussie et migrations [#40846622271](https://github.com/takatakca/mimtcaapp/actions/runs/40846622271) réussies.
- **Publication vérifiée dans les journaux Actions :** Auto deploy website [#40846814733](https://github.com/takatakca/mimtcaapp/actions/runs/40846814733) a vu `mimt.ca/mimt-release.json` servir le SHA complet `93d303d0...` le 29 octobre à 09:07 UTC; API Deploy [#40846623390](https://github.com/takatakca/mimtcaapp/actions/runs/40846623390) a demandé le déploiement Coolify et exécuté des contrôles `healthz`/`readyz`, sans preuve du SHA exact de l'API ni d'appel téléphonique réel. Uptime [#40935863819](https://github.com/takatakca/mimtcaapp/actions/runs/40935863819) a journalisé 3 services UP et `services down: 0`; une issue non publiée ne pouvait cependant pas faire échouer le job.
- **Travail actif :** `MON-ALERT-01`, branche `agent/uptime-alert-delivery-20261029`. `scripts/monitor/uptime.sh` doit refuser de passer silencieusement au vert quand `gh issue list/create/comment/close` échoue; `/readyz` doit annoncer `schema=current`. Les incidents correctement publiés restent traités comme prévu, sans créer une série de runs rouges pour chaque panne. `apps/api/test/uptime-monitor.test.ts` fournit 7 tests avec faux curl/gh sans accès réseau ni issues réelles.
- **Commits poussés de cette branche :** revendication `0ae04b0fd2053b3fd4e3cd2af57cbc8af14c15c1`, code `6fc35cf6b5b0945abac7bd9f910d5ddb4063cd73`, tests `ec21746b78365e78812536f0417724625803aab6`. Le commit documentaire modifie aussi les cinq fichiers obligatoires et `WORKLOG.md`; lire le HEAD du PR et ses checks avant de prétendre une CI verte. Les fichiers des PR ouvertes [#77](https://github.com/takatakca/mimtcaapp/pull/77) (anciens déploiements FTP) et [#81](https://github.com/takatakca/mimtcaapp/pull/81) (actions du propriétaire) ne sont pas remplacés.
- **État réel et limites :** pas de déploiement déclenché par cette branche, pas de secret lu, aucun test 9-1-1, appel, SMS, achat ni migration en production. La fiche Drive datée du 28 octobre est historique sur certains points (elle cite `a619f2f` tandis que GitHub et la preuve du site montrent `93d303d`). L'homologation mobile, la facturation réelle, la conformité et les sauvegardes hors serveur restent à prouver séparément.
- **Prochaine action exacte :** ouvrir/contrôler la PR MON-ALERT-01, corriger d'éventuels tests, valider CI `check` et `e2e`, mettre la note Drive à jour avec les preuves, demander la revue/fusion plutôt que de contourner la branche `main`; ensuite reprendre l'issue [#69](https://github.com/takatakca/mimtcaapp/issues/69) sur preuves de publication avec les opérateurs Coolify et le propriétaire.

Signé : 16:01 HAE — GPT-6 · agent MIMT (reprise croisée) — travail sur branche isolée.

---

## Relève — 29 octobre 2026 (Claude, liste des actions du propriétaire)

- **`docs/OWNER_ACTIONS.md`** : les étapes manuelles (🔧 OWNER) et celles de l'agent (🤖 CLAUDE), numérotées comme dans le fichier principal privé sur Google Drive (00 — Opérations TAKATAK).
- **Pour MIMT :**
  - O-14 : approuver la publication de l'API et fournir une clé Resend valide (`EMAIL_API_KEY`).
  - O-15 : planifier la mise à niveau de Next.js 16.4.0.
  - La PR #77 (autre agent) retire les envois FTP du workflow Deploy.
- **Prochaine action exacte :** après O-14, Claude publie l'API et la vérifie (C-11).

## Relève — 28 octobre 2026 (Claude, retrait des envois FTP)

- **Fait :** `.github/workflows/deploy.yml` ne garde que la portée manuelle `api` (Coolify, contrôle `/healthz` et `/readyz`). Les portées `website`, `webphone` et `all` envoyaient par FTP vers MochaHost, qui ne sert plus `mimt.ca` ni `app.mimt.ca` depuis le 26 octobre. Le contrôle CI « Preserve deploy safety » échoue désormais si `deploy.yml` contient `FTP-Deploy-Action`; testé localement sur l'ancien (échec attendu) et le nouveau fichier (réussite).
- **Inchangé :** `auto-deploy-website.yml` (confirmation Coolify, sans envoi) et `diagnose-ftp-paths.yml` (lecture seule).
- **Next.js :** l'avis de sécurité visant 16.4.0 est réglé : `apps/web` et `pnpm-lock.yaml` sont en 16.4.3 sur `main` (vérifié le 28 octobre).
- **Suite :** propriétaire : supprimer de GitHub les secrets `MOCHAHOST_APP_FTP_*` et la variable `FTP_PROTOCOL` (plus lus).


## Reprise vérifiée — 26 octobre 2026, Codex

PR #63–#68 fusionnées, main vérifié c308dd8; CI 40420964736 réussie. Publication 40421110321 échouée : manifeste 8d38458 pendant 60 essais. Surveillance 40438511037 : trois services UP, sans comparaison de SHA. Les crédits ont bloqué la revue automatique Claude, pas la sauvegarde des modifications.
**État : vérification documentaire terminée; finalisation production bloquée par accès Coolify/réseau et tests réels.**
La démo IA a une preuve d'activation le 25 octobre; sa disponibilité actuelle contredit le journal du 26 et reste à contrôler avant de demander une clé.
Voir [la vérification finale](FINAL_AUDIT_2026-10-26.md) et [l'action #69](https://github.com/takatakca/mimtcaapp/issues/69) : preuves, limites et prochaines étapes exactes. Les sections datées plus anciennes ci-dessous sont historiques.


## Relève — 26 octobre 2026, après-midi (Claude, publication du site par Coolify)

- **Constat :** l'exécution `40336213065` (« Auto deploy MIMT website », `912d12c`) échouait à « Confirm published website content » : le contenu de mimt.ca était bon, mais `https://mimt.ca/mimt-release.json` répondait 404. Depuis le 26 octobre le site est servi par Coolify; le FTP publiait vers MochaHost, qui ne sert plus mimt.ca.
- **Correctif :** la construction écrit `out/mimt-release.json` depuis `GITHUB_SHA` ou `SOURCE_COMMIT` (`apps/web/lib/releaseManifest.ts`, `scripts/release-manifest.mjs`, test `apps/web/test/releaseManifest.test.ts`). `auto-deploy-website.yml` ne téléverse plus rien : après CI, il attend jusqu'à 15 minutes que mimt.ca serve le SHA testé, et s'arrête sans échec si `main` a avancé. app.mimt.ca lit aussi `SOURCE_COMMIT` (il affichait « unknown »).
- **Coolify (fait) :** « include source commit in build » activé sur `mimt-web` et `mimt-app`; leurs configurations nginx refusent désormais les fichiers commençant par un point (`.htaccess` était lisible publiquement), sauf `.well-known`.
- **Vérifications locales :** tests web 44/44, webphone 22 fichiers / 105 tests, typecheck webphone, construction du site avec `SOURCE_COMMIT` = `912d12c` : manifeste correct, `verify-out` 46 pages OK.
- **Avis Next.js :** la construction locale a affiché un avertissement de sécurité pour Next.js 16.4.0 (mise à niveau recommandée). Non traité ici : à planifier.
- **Vérifié après fusion (PR #61, commit `0b834b10e79fec8a7fad53e94349f70e0e5c95fd`) :** CI de `main` [40350437332](https://github.com/takatakca/mimtcaapp/actions/runs/40350437332) réussie; « Auto deploy MIMT website » [40352305767](https://github.com/takatakca/mimtcaapp/actions/runs/40352305767) réussi dès la 1re tentative (« Published MIMT French website at the expected CI-validated commit: 0b834b1… »); `https://mimt.ca/mimt-release.json` = `{"commit":"0b834b10e79fec8a7fad53e94349f70e0e5c95fd"}`.
- **Suite :** propriétaire : désactiver le workflow FTP `deploy.yml` (portées website/webphone), devenu inutile; planifier la mise à niveau de Next.js 16.4.0.

## Relève — 26 octobre 2026 (Claude, API racine, hébergement des sites, courriel)

- **Fait :** `GET /` de l'API répond 200 avec la description du service au lieu de 404 (`apps/api/src/routes/health.ts`, test `apps/api/test/root.test.ts`). Les routes inconnues restent en 404. Typecheck et tests API réussis localement : 50 fichiers, 494 réussis, 31 ignorés.
- **Hébergement des sites :** depuis le 26 octobre, `mimt.ca`/`www` et `app.mimt.ca` sont servis par Coolify sur vps1 (31.220.96.134), applications `mimt-web` et `mimt-app`, déploiement automatique depuis `main`. Seul l'enregistrement DNS du site a changé; courriel, ftp et cPanel restent chez MochaHost. Les 40 pages du plan du site ont été comparées avec l'ancienne copie avant la bascule; connexion TAKATAK conservée sur app.mimt.ca.
- **Workflows FTP à désactiver (propriétaire) :** `auto-deploy-website.yml` et `deploy.yml` (website/webphone) publient encore vers MochaHost, qui ne sert plus ces domaines; leur contrôle en ligne de `mimt-release.json` échouera. Coolify n'injecte pas le SHA dans la construction de mimt.ca; app.mimt.ca le calcule depuis git.
- **Courriel :** l'API reste en `EMAIL_PROVIDER=log`, file d'envoi en pause (« email outbox paused »). Le propriétaire a choisi le compte Resend d'Alkao, mais sa clé `RESEND_API_KEY` est refusée par Resend (« API key is invalid »). Requis : une clé Resend à accès complet, saisie directement dans Coolify; ensuite domaine mimt.ca dans Resend (DKIM `resend._domainkey`, MX et TXT `send`), `EMAIL_PROVIDER=resend` et `EMAIL_API_KEY`, puis publication de l'API.
- **Publication API :** l'auto-déploiement de l'API reste désactivé (téléphonie, facturation et 9-1-1 restent sous contrôle du propriétaire). Cette version est publiée à la demande explicite du propriétaire après CI verte; le SHA publié est consigné dans la ligne du journal.

## Relève — 25 octobre 2026 (Codex, clé IA activée)

- **Fait :** propriétaire : clé Anthropic enregistrée directement dans Coolify; nom `ANTHROPIC_API_KEY` confirmé sans lecture/copie de sa valeur. API MIMT redéployée depuis `main` approuvé `c27010bd83d37a4e9d681f6005df58641839f101`; Coolify `linln0s30zq4vib8j514clio`, succès à 14:05:15 UTC (19:05:15 Asia/Karachi). Aucun changement de code d'exécution.
- **Vérifications :** HTTP 200 health/readiness, `db:up`, `schema:current`; démo `available:true`. Réponses réelles du fournisseur en français pour restaurant, soutien et rendez-vous. Parcours du site mimt.ca : accueil IA, commande fictive, confirmation et ticket de commande affiché. Le ticket est une simulation, aucun SMS réel envoyé.
- **Base et CI :** `main` c27010b; CI `40174104925` et vitrine `40174202731` réussis avant intervention. Aucune PR ouverte lors de la reprise. La présente branche modifie uniquement la documentation; ses checks sont à lire dans la PR.
- **Limites :** aucune connexion à un compte MIMT de test autorisé; résumés vocaux/d'appels, assistant privé, consentements/budgets et réceptionniste WebSocket/téléphone non vérifiés de bout en bout. Ne pas les déclarer certifiés depuis la démo publique.
- **Suite :** reprendre la connexion téléphone sécurisée et les contrôles privés; R2/alertes, magasins, mesure/pub et revue juridique restent bloqués par les accès/faits précédemment listés. Ne pas redemander la clé Anthropic ni refaire les sauvegardes locales déjà vérifiées.

## Relève — 25 octobre 2026 (Codex, opérations de sauvegarde réelles)

- **Fait :** accès Coolify retrouvé dans le contexte précédent et session authentifiée réutilisée; absence de `ANTHROPIC_API_KEY` confirmée par le filtre de variables MIMT, sans lecture de valeurs secrètes. Sauvegarde quotidienne privée MIMT activée, rétention locale 3 et seuil d'alerte 2 jours persistés. Exécution manuelle 06:52:34 UTC et planifiée 07:00:15 UTC réussies le 25 octobre; archive 225,63 KB.
- **Vraie restauration :** archive locale montée en lecture seule dans PostgreSQL 17 Alpine jetable sans réseau, stockage tmpfs et ressources limitées. Restauration réussie, 17 migrations / 4 tables lisibles; conteneur supprimé automatiquement. Dossier MIMT `0700`, archive manuelle `0600`, modes vérifiés. Aucun dump/client/téléphone/secret dans le dépôt. Le premier essai a échoué sur le format de commande avant restauration; commande corrigée puis vérifiée.
- **Détails et preuve :** `docs/MIMT-BACKUPS.md`, `docs/MIMT-ACTIVATION.md`. Le code de référence reste `9605bee5417c5a5e7cefef74028d17f796cc1dd8` (CI `40083012517`, PostgreSQL `40083012511` et site `40083110006` réussis). Cette branche ne modifie que les documents; ses nouveaux checks se lisent dans la PR.
- **Blocages :** 0 stockage S3 dans Coolify; authentification Cloudflare non complétée, donc R2/restore distant non faits. Aucun canal de notification; seuil seul ne livre pas d'alerte. GitHub navigateur déconnecté, déploiement webphone non lancé. Clé Anthropic toujours requise. Les autres comptes magasins/Google, tests téléphone et revue juridique restent requis.
- **Prochaine action exacte :** propriétaire : entrer la clé existante dans le champ secret `ANTHROPIC_API_KEY` de l'API MIMT, puis reprendre pour sauvegarder/redéployer et tester l'IA. Avec accès Cloudflare : R2 privé, stockage validé, rétention 14 et restore de l'objet distant; configurer/tester les alertes. Ne pas déclarer le lancement télécom terminé.


## Relève — 24 octobre 2026 (Codex, activation demandée par le propriétaire)

- **Portée :** six actions demandées (IA, téléphone réel, magasins, CRTC, mesure/pub, sauvegardes). Dossier opérationnel : `docs/MIMT-ACTIVATION.md`; projet de lettre pour juriste : `docs/MIMT-CRTC-DRAFT.md` (non envoyé, faits privés manquants). Ajout des variables IA manquantes dans `apps/api/.env.example`, sans valeur secrète ni changement d'exécution.
- **Base examinée :** `25a0520db3568397c5d50e3950f9aac6cd4e9424`; travaux parallèles préservés, notamment IAP et suppression de compte. Les SHA de la branche et la CI se lisent dans GitHub avant fusion.
- **Preuves directes :** API health/readiness HTTP 200 (`db:up`, `schema:current`); recherche 514 = 12 numéros. IA démo `available:false`. Vitrine = `25a0520`; app = `612284e` au dernier contrôle. AdSense présent; aucun ID GA4/Google Ads trouvé dans le HTML de l'accueil.
- **Téléphone :** la page indique l'envoi d'un code; vérification refusée « Invalid or expired code. ». Session authentifiée, achat, appels et textos bidirectionnels non vérifiés. Aucun numéro/OTP/contenu privé dans le dépôt.
- **CI vérifiée sur le code poussé `05c5547937dcafe16cda4c5b10f05c8079258d5a` :** CI `40082716456` et PostgreSQL `40082716454` terminés `success`; PR #56. Le présent ajout documentaire est postérieur à ce SHA. Aucun secret ni déploiement ajouté.
- **Tests :** `bash scripts/db/test-backup-mimt.sh` réussi; `bash -n` sur backup/restore/drill réussi. Pas de sauvegarde ni restauration de production effectuée. Android run `40080169700`, job `120831896284` : quatre secrets `ANDROID_UPLOAD_*` manquants, avant build.
- **Accès bloquants :** URL et session Coolify + clé Anthropic dans son champ secret; Cloudflare R2; réglages secrets GitHub; comptes Expo/Apple/Play et Google mesure/pub; juriste, identité légale et preuves fournisseur 9-1-1. Le navigateur local connecté n'est pas disponible dans cette session.
- **Prochaine action exacte :** obtenir l'URL Coolify et l'accès sécurisé, activer l'IA puis valider une vraie réponse; configurer sauvegarde R2 et restaurer une copie jetable; reprendre connexion SMS avec un code neuf. Les étapes magasins et CRTC gardent leurs validations propres. Aucun lancement télécom certifié.


## Relève — 24 octobre 2026 (claude « mobile-iap », session 01GtWamF, App Store / Play)

- **Fait (code) :** l'app `apps/mobile` ne vend plus par Stripe : forfaits Essentiel/Premium et « Sans pub » par achat
  intégré (`expo-iap` 6.1.1, StoreKit 2 / Play Billing), prix du magasin, vérification par `POST /v1/billing/iap/verify`
  avant `finishTransaction`, restauration, « Gérer l'abonnement », achats en attente, erreurs en français. Mode de
  compilation `STORE_PURCHASES` : `iap` (défaut) ou `companion` (rien à vendre, règle 3.1.3(f)). Crédit international
  retiré de l'app (solde affiché seulement). Forfait Gratuit : l'étape « numéro » de l'accueil est sautée.
- **API :** liaison achat ↔ compte (`appAccountToken` / `obfuscatedAccountId`, refus `store_purchase_linked`), accusé
  de réception Google côté serveur, remplacement Play (`linkedPurchaseToken`), `SUBSCRIPTION_STATE_CANCELED` garde
  l'accès jusqu'à l'échéance, `POST /webhooks/appstore` (notifications V2), `POST /webhooks/google-play` (RTDN, jeton
  `GOOGLE_PLAY_RTDN_TOKEN`), abonnements de magasin expirés 2 jours après leur période, `me.account.planSource`.
  Stripe (Web, API) inchangé.
- **iOS :** manifeste de confidentialité, textes de permission fr + `locales/en.json`, `UIBackgroundModes` audio+voip,
  `ITSAppUsesNonExemptEncryption=false` (raison dans `docs/store/app-store.md`). URL de soutien corrigée (`/aide/`).
- **Fiche et étapes App Store Connect / Play :** `docs/store/app-store.md`.
- **Suppression réelle du compte (PR suivante, branche `claude/account-purge`) :** `apps/api/src/jobs/accountDeletion.ts`
  (quotidienne, `ACCOUNT_DELETION=off` pour la pause) efface les données personnelles 30 jours après `DELETE /v1/me`;
  la demande annule tout de suite les abonnements Stripe et coupe l'accès à l'API. Section publique
  `mimt.ca/confidentialite/#suppression`. Testé aussi sur PostgreSQL 16 local (`scripts/db/test-postgres.sh` : 523 tests).
- **Reste (propriétaire) :** comptes Apple et Google, produits, notifications, compte de démonstration TAKATAK;
  compléter les sections « à confirmer » de mimt.ca/conditions et les durées de conservation de la politique;
  vérifier si takatak.ca propose une connexion Google (alors « Se connecter avec Apple » requis). Déployer l'API
  (migrations inchangées) puis le site.

## Relève — 24 octobre 2026 (claude, agent « mobile-build », builds magasins)

- **Fait (code) :** icône MIMT (marque « M » + onde d'appel, électrique sur marine) générée par `apps/mobile/scripts/make-icons.mjs` (Playwright du paquet e2e) : `assets/icon.png`, icône adaptative + monochrome, splash, icône de notification, icône 512 et image de présentation Play (`assets/brand/`). Branchée dans `app.config.ts`. Plugin `apps/mobile/plugins/withAndroidReleaseSigning.js` (clé de téléversement par variables Gradle). Workflows `mobile-android.yml` (aab signé sans compte Expo, refus clair sans les 4 secrets, versionCode = numéro du run, envoi au test interne Play en brouillon si `PLAY_SERVICE_ACCOUNT_JSON`) et `mobile-ios.yml` (EAS Build + EAS Submit, clé API App Store Connect). `eas.json` production : `app-bundle`, `autoIncrement`, submit Android `internal`.
- **Bogue corrigé :** `microphonePermission: false` d'expo-image-picker retirait `RECORD_AUDIO` du manifeste Android (micro des appels). Test `apps/mobile/src/build/storeBuild.test.ts`. Aussi retirés : service média en arrière-plan d'expo-audio, caméra, stockage, médias, écriture des contacts, superposition.
- **Vérifié localement :** `expo prebuild` + `./gradlew :app:bundleRelease` réussi (arm64 seulement, clé jetable « smoke test » : **pas téléversable**), manifeste fusionné : targetSdk 36, minSdk 24, FGS `microphone`. Maven Central renvoyait 429 via le proxy : miroir Google utilisé en local seulement.
- **Bloquants pour la production Play (autres chantiers) :** l'onglet Compte ouvre encore Stripe (achats in-app : agent « mobile-iap »); la suppression réelle des données après 30 jours n'existe pas (`TODO` dans `apps/api/src/routes/me.ts`); compte d'examen Google; captures de l'app Android réelle.
- **Accès à ajouter (noms) :** secrets `ANDROID_UPLOAD_KEYSTORE_BASE64`, `ANDROID_UPLOAD_KEYSTORE_PASSWORD`, `ANDROID_UPLOAD_KEY_ALIAS`, `ANDROID_UPLOAD_KEY_PASSWORD`, `GOOGLE_SERVICES_JSON_BASE64`, `PLAY_SERVICE_ACCOUNT_JSON`, `EXPO_TOKEN`, `ASC_API_KEY_ID`, `ASC_API_ISSUER_ID`, `ASC_API_KEY_P8`; variables `EAS_PROJECT_ID`, `APPLE_TEAM_ID`, `ASC_APP_ID`, `TAKATAK_ISSUER`, `TAKATAK_MOBILE_CLIENT_ID`, `ADMOB_*`. Détails : `docs/store/android-build.md`, `docs/store/ios-build.md`, `docs/store/google-play.md`.
- **Prochaine action exacte :** propriétaire : créer la clé (`bash apps/mobile/scripts/android/create-upload-keystore.sh`), ajouter les 4 secrets, lancer Actions › Mobile Android (Google Play), téléverser le .aab à la main en test interne.

## Relève — 24 octobre 2026 (claude, agent biz-onboarding, « MIMT Affaires en 5 minutes »)

- **Trou corrigé :** un client qui payait le forfait Affaires n'avait aucun moyen de créer son entreprise dans l'app (`POST /v1/business` jamais appelé, `/affaires/:id` « introuvable »).
- **Fait (PR #52, app) :** assistant `app.mimt.ca/affaires/nouvelle` : nom + type → heures (préréglages, fériés du Québec par défaut) → accueil bilingue généré et modifiable (« Écouter » fr-CA puis en-CA) → réceptionniste IA (faits + acceptation des conditions par le propriétaire) → numéro principal → « Mettre mon standard en ligne ». Ordre des appels API : entreprise → poste 101 du propriétaire → IA (non bloquante) → menu « Accueil principal » (1 = poste 101, 2 = IA, 0/aucune touche = messagerie) → heures (ouvert → menu, fermé → IA ou messagerie) → `mainNumber` + route DID `schedule`. Reprise sans doublon après une erreur. Entrées : navigation (forfait Affaires sans entreprise), `/billing/success`, `/numero` (réservation convertie), page « introuvable ». Code : `apps/webphone/src/pages/business/NewBusiness.tsx`, `src/lib/bizSetup.ts`, `src/i18n/{fr,en}.biz.ts`, mock (`localStorage["mimt.demo.business"]="none"`).
- **Fait (PR #53, site) :** mimt.ca/affaires, bande « Votre standard en 5 minutes » (`apps/web/components/FiveMinutes.tsx`) + nom/type d'entreprise facultatifs sur le numéro réservé, transmis à l'app dans le fragment (`&biz=…&type=…`).
- **Aucun changement API, Stripe ni `apps/mobile`.** Vérifié : typecheck tous paquets, webphone 104 tests, site 41 tests + build, captures Chromium ordinateur/téléphone (démo), CI verte sur les deux PR.
- **Prochaine action exacte :** Actions → Deploy portée `webphone` (le site part seul après la CI de `main`), puis comparer `https://app.mimt.ca/mimt-release.json` au SHA de `main`. Propriétaire : essai réel avec un compte Affaires (Stripe test) jusqu'à « Votre standard est en ligne », puis un appel test au numéro.

## Relève — 24 octobre 2026 (claude, session 01GtWamF, corrections mimt.ca)

- **Fait (code) :** la classe `.consent` du bandeau de témoins collait l'encadré de la page IA en bas de l'écran (renommé `consent-example`); textes d'avant le lancement retirés (Affaires « Inclus », App Web, `llms.txt`, test mis à jour); journal : lignes du 22 octobre perdues à la fusion de la PR #25 restaurées.
- **Direction du propriétaire (24 oct.) :** un site animé, fluide et futuriste (pas un site plat), une démo d'appel IA dans le navigateur avec trois choix, et un achat plus fluide. Ces chantiers suivent en PR séparées.
- **À signaler :** `next build` affiche un avis de sécurité sur Next.js 16.4.0 et s'arrête à la première exécution (la relance passe). Mise à jour de Next.js à planifier.
- **Prochaine action exacte :** CI verte, fusion; le site part tout seul après la CI de `main`.

## Relève — 22 octobre 2026 (cursor, héros et appel entrant)

- **Fait (code, pas encore en production) :** le héros de mimt.ca, en français et en anglais, dit qu'on peut texter gratuitement les autres utilisateurs MIMT avec @nom sans numéro, et les appeler entre applications. Le plafond affiché est `PLANS.free.caps.onNetMinutes` (120 sur le forfait Gratuit). Les appels ne sont pas décrits comme illimités.
- **Fait (code) :** Web Push quand l'application sonne vraiment — appel par @nom, appel vers un numéro MIMT, ou appel du réseau téléphonique. Titre « Appel entrant » / « Incoming call ». L'écran verrouillé ne reçoit qu'un @nom ou un E.164 (jamais un identifiant utilisateur ni le texte d'un message). Le tap ouvre `/appels`. Le push expire en 60 secondes (`INCOMING_CALL_TTL_S`). Aucune notification sur refus, blocage, renvoi ou messagerie vocale.
- **Fichiers :** `apps/web/lib/hero.ts`, `apps/web/components/pages/HomePage.tsx`, `apps/api/src/services/webPush.ts`, `apps/api/src/routes/twilioVoice.ts`, `apps/webphone/public/sw.js`.
- **Vérifié localement :** tests API `incomingCallPush`, `webPush`, `voice`, `handleCalls`, `callControls`; tests site `site.test.ts`; typecheck web, webphone et API. Pas de secret lu. Pas d'appel 9-1-1 réel.
- **Déploiement :** le site vitrine part tout seul après une CI verte sur `main`. L'API et `app.mimt.ca` (le service worker qui ferme la notification) ne partent pas tout seuls. Portée Deploy à lancer pour que le site, l'app et l'API suivent le même commit : **`all`**.
- **Fusionné :** [#40](https://github.com/takatakca/mimtcaapp/pull/40) sur `main` au SHA `804956d7c0201c85be68025c1c8d780eb014caaf` (2026-10-22 16:24 Asia/Karachi). Checks de la PR verts avant fusion (CI `check` + `e2e`, PostgreSQL `postgres-schema` + `repo-contract-tests`).
- **Prochaine action exacte :** lancer Actions → Deploy → portée **`all`**, chemins FTPS `./`. Le site vitrine part aussi tout seul après la CI de `main`. Ensuite comparer `https://mimt.ca/mimt-release.json` et `https://app.mimt.ca/mimt-release.json` à `804956d7c0201c85be68025c1c8d780eb014caaf`, et `https://api.mimt.ca/healthz`. Cela ne certifie pas la téléphonie.

## Relève — 20 octobre 2026, sprint de lancement (claude, session 01GtWamF)

- **Fait et en ligne :** PR #17 (AdSense) : `mimt.ca/ads.txt` = `google.com, pub-4518068873401341, DIRECT, f08c47fec0942fa0`; balise AdSense sur chaque page avec Consent Mode v2 refusé par défaut (Loi 25), bannière Accepter/Refuser + « Gérer les témoins »; page À propos; politique de confidentialité (témoins Google). PR #18 : modèle de marge `packages/shared/src/unitEconomics.ts` + `docs/MIMT-UNIT-ECONOMICS.md`. PR #20 (fork) : nouveaux forfaits (Essentiel 12,99 = code `lock`, Premium 29,99, Affaires 34,99, Pro 44,99), API refuse de démarrer si un forfait perd de l'argent, migration `0011_usage_messages.sql`.
- **PR #19 (sélecteur de numéro) :** `GET /v1/public/numbers/search`, holds 10 min (`0012_number_holds.sql`), checkout `numberHold` → webhook Stripe achète le numéro; sélecteur sur l'accueil et Affaires; `app.mimt.ca/numero`; vraies captures de l'app (`apps/web/public/screens`, régénérer depuis le mode démo); copie honnête (pas de « gratuit entre utilisateurs » tant que la messagerie sans numéro n'existe pas). Test de fumée : `scripts/smoke/prod.sh <sha>`.
- **Bloquants propriétaire :** (1) `TAKATAK_ISSUER`/`TAKATAK_CLIENT_ID` invisibles pour le dépôt (ni variables ni secrets de `takatakca/mimtcaapp`; variables d'organisation exclues des dépôts publics par défaut). (2) `TWILIO_VERIFY_SERVICE_SID` dans Coolify (connexion par texto). (3) Serveur Coolify surchargé. (4) Prix magasins (App Store/Play) ≥ 13,99 / 32,99 ou vente Web seulement.
- **Prochaine action :** fusionner #19, déployer API (migrations 0011+0012 au démarrage) puis app, lancer `scripts/smoke/prod.sh`. Ensuite : messagerie et appels entre utilisateurs MIMT **sans numéro** (par identifiant MIMT) pour que le forfait Gratuit serve à quelque chose; E2E Playwright du tunnel complet en mode test Stripe.

## Relève complémentaire — 16 octobre 2026, fin du correctif de confidentialité

- **Dernier code poussé avant cette documentation :** `4b3a6d50fa4ee0aca693edec1da3f840aea3f52f`. Son test de régression dans `apps/mobile/src/services/ads.test.ts` vérifie la désactivation des publicités personnalisées au retrait du consentement et en cas d'échec de SecureStore. `signOutLocally` nettoie aussi l'état de personnalisation à la déconnexion, tout en conservant les consentements MIMT sur le serveur.
- **Dernière validation sur ce code :** [CI 38950202953](https://github.com/takatakca/mimtcaapp/actions/runs/38950202953) : jobs `check` et `e2e` tous deux **success**. Le dernier test PostgreSQL effectivement vérifié est [38949670692](https://github.com/takatakca/mimtcaapp/actions/runs/38949670692), au SHA `e71fefe21d81fe82aabf95a8f8ec1aa3cc0367d6`; aucun schéma n'a changé depuis.
- **Dernière publication publique prouvée :** [38949802395](https://github.com/takatakca/mimtcaapp/actions/runs/38949802395) au SHA `e71fefe21d81fe82aabf95a8f8ec1aa3cc0367d6`, FTPS et comparaison du manifeste HTTP **success**. Les versions `b4b0c873` et `4b3a6d50` contiennent seulement des modifications mobile/tests et docs, et ne représentent **pas** un nouveau déploiement API/webphone.
- **Fichiers ajoutés/modifiés dans cette dernière étape :** `apps/mobile/src/services/ads.test.ts`, `apps/mobile/src/services/ads.ts`, `apps/mobile/src/api/client.ts`, `apps/api/README.md`, `WORKLOG.md` et les documents de suivi ci-dessous. Les décisions approuvées dans `docs/DECISIONS.md` restent inchangées.
- **Prochaine action sans répétition :** vérifier HEAD et la CI du commit de documentation; conserver le workflow auto du site vitrine et exiger un FTPS + HTTP success pour le dernier SHA. La mise en production de `GET /v1/consents` nécessite un déploiement **manuel de l'API** validé puis un vrai test authentifié. Le portail `app.mimt.ca` exige toujours de corriger `MOCHAHOST_APP_FTP_SERVER`; la sauvegarde MIMT nécessite une destination S3/age autorisée et un test de restauration hors production; les flux Twilio/9-1-1, Stripe, appareils mobiles et conformité restent hors lancement.
- **Commandes et tests :** lecture de l'historique `main`, des CI et logs PostgreSQL; validation par GitHub Actions des types, builds, unités, e2e, test de sauvegarde hermétique et tests PostgreSQL. Pas de secrets lus, pas de mutation des bases de production, pas de véritable appel 9-1-1 ni publication API/mobile.

## Reprise du 16 octobre 2026 — ChatGPT (consentements et confidentialité)

- **Dernier code terminé :** ajout de `GET /v1/consents`, authentification obligatoire, dernière décision par type, champs publics seulement; réponses partagées TypeScript, clients mobiles/Web et états rétablis après reconnexion. Test `apps/api/test/me.test.ts` vérifiant retrait, isolation des autres utilisateurs et absence d'adresse IP. **SHA code :** `e71fefe21d81fe82aabf95a8f8ec1aa3cc0367d6`.
- **Preuves exécutées :** [CI 38949670716](https://github.com/takatakca/mimtcaapp/actions/runs/38949670716) `success`, [PostgreSQL 38949670692](https://github.com/takatakca/mimtcaapp/actions/runs/38949670692) `success`, [publication auto 38949802395](https://github.com/takatakca/mimtcaapp/actions/runs/38949802395) : transfert FTPS et contrôle HTTP du manifeste SHA `success`. **Ces vérifications certifient le build et le site vitrine uniquement**; le GET consents API n'est pas encore publié en production.
- **Autre correction du cycle :** `apps/mobile/src/api/client.ts` et `apps/mobile/src/services/ads.ts` neutralisent immédiatement la personnalisation publicitaire à la déconnexion, même si SecureStore échoue; code poussé au SHA `b4b0c8736040d683ad750279150321d4bfba21d2`. **CI de ce commit encore en cours à la mise à jour** (run 38950032553); revérifier avant de déclarer test validé.
- **Fichiers changés :** `packages/shared/src/api.ts`, `apps/api/src/routes/me.ts`, `apps/api/test/me.test.ts`, `apps/mobile/src/api/{types,client}.ts`, `apps/mobile/app/settings/privacy.tsx`, `apps/mobile/src/services/ads.ts`, `apps/mobile/README.md`, `apps/webphone/src/api/core.ts`, `apps/webphone/src/pages/Account.tsx`, plus ce `WORKLOG.md` et les quatre documents de suivi actualisés.
- **Statut du dernier commit :** le commit de documentation qui ajoute cette relève est postérieur au dernier SHA code `b4b0c873...`; lire `main` et les dernières Actions pour son SHA exact. Les commits successifs déclenchent de nouvelles CI qui annulent les précédentes, volontairement. Ne pas confondre un run `skipped` avec une publication.
- **Accès et blocages réels :** `app.mimt.ca` reste dépendant du secret `MOCHAHOST_APP_FTP_SERVER` valide (ancien `ENOTFOUND`); `api.mimt.ca` / `readyz` non re-certifiés en direct, et publication API manuelle conservée; PostgreSQL de production nécessite sauvegarde S3/age et restauration isolée (noms d'accès dans `docs/DEPLOYMENT.md`), accords et vérifications Twilio/9-1-1, Stripe, conformité CRTC/Loi 25 et applications mobiles sur appareils réels.
- **Contrôles faits :** inspection du HEAD GitHub, AGENTS/relève/file des tâches, dernières Actions, PR/issue #5, code source API/mobile/Web; écriture GitHub directement sur `main` avec vérification de tête avant commit, suivi des jobs CI et du déploiement; tentative de GET publique `mimt.ca/mimt-release.json`, `app.mimt.ca/connexion`, `api.mimt.ca/readyz` depuis l'outil externe : accès non disponible dans cet outil (pas preuve d'une panne). Aucun secret affiché, aucune migration ni appel réel d'urgence.
- **Prochaine action exacte :** vérifier la CI du dernier SHA `main` (en particulier `apps/mobile` typecheck et tests), corriger toute erreur; attendre une exécution de publication **avec** FTPS/HTTP `success` sur le dernier SHA; ensuite poursuivre `DEP-04` et `DB-01` si les accès existent, sinon API-01/AUTH-01 par tests indépendants. La branche `claude/mimt-video-meetings` et son PR sont travaillés par un autre agent; ne pas modifier leurs tâches PBX/visioconférence.
 
**Mise à jour : 2026-10-14.** Repository `takatakca/mimtcaapp`, branche de publication `main`. À la reprise, **lire `AGENTS.md`, ce fichier, `WORKLOG.md`, vérifier HEAD GitHub et les Actions avant toute modification**. Un document de relève ne remplace jamais une vérification de `main`.

## Relève — 17 octobre 2026 (claude, session 01GtWamF)

- **En ligne et vérifié :** mimt.ca au commit `a0f0376` (PR #15) : redirections HTTPS et www, en-têtes de sécurité, 404 de marque, 0 erreur console. api.mimt.ca redéployée (Deploy portée `api` réussie).
- **Panne intermittente de l'API (toutes les 1–2 min : blocage ~30 s puis 503 Traefik) :** pas un bug de code. Diagnostic en lecture seule (branche `diag/mimt-api-crashloop-20261017`, runs 38985422850 et 38985725105) : conteneur MIMT `running:healthy`, 0 redémarrage, aucune ligne d'erreur; l'API Coolify elle-même expire; le serveur héberge 17 applications, Redis TAKATAK prod/staging et le PostgreSQL MIMT, sans limites de ressources. → Propriétaire : métriques du serveur Coolify, arrêter les applications inutiles, agrandir le serveur ou isoler MIMT. Relancer ensuite le test : `curl https://api.mimt.ca/healthz` toutes les 3 s pendant 2 min.
- **app.mimt.ca encore au build du 10 oct. :** secret `MOCHAHOST_APP_FTP_SERVER` mal formé (doit être un nom d'hôte seul). Connexion TAKATAK désactivée : variables GitHub `TAKATAK_ISSUER` et `TAKATAK_CLIENT_ID` vides. Formulaires du site en `mailto:` : `FORMS_ENDPOINT` vide.
- **Prochaine action exacte :** quand le secret FTP est corrigé, lancer Deploy portée `webphone` et vérifier `https://app.mimt.ca/mimt-release.json` = SHA déployé (contrôle désormais automatique).

## Relève — 16 octobre 2026 (claude, session 01GtWamF)

- **CI rouge depuis `ac01dcb`** (correctif courriel) : le test `notification-privacy` attendait encore que `LogEmailSender.send` réussisse. Le test vérifie maintenant le refus `email_provider_not_configured` et l'absence de destinataire, sujet et lien dans les journaux. Local : 348/348 sur PostgreSQL 16 jetable, typecheck et tests de tous les paquets verts.
- **Ensuite (même jour), branche `claude/mimt-video-meetings` :** réunions vidéo LiveKit (migration 0010, `docs/MIMT-VIDEO.md`), PBX-01 sièges ↔ Stripe (code fait), libellé unique « Spam probable », refonte de mimt.ca (`docs/MIMT-SITE-BENCHMARK.md`), test d'ordre des messages rendu déterministe. Local : tous les paquets verts, PostgreSQL 378/378 deux fois.
- **Fusion PR #14 (aaa0ef8), 16 oct. 23 h 43 UTC :** CI de `main` rouge à cause du téléchargement de Montserrat par `next/font/google` pendant le build (le même code passait sur la PR). Polices maintenant hébergées dans `apps/web/fonts` (licence OFL) avec `next/font/local`. Déploiement manuel : API réussi (run 38982899266); webphone refusé par le contrôle de format (run 38982896945) : le secret `MOCHAHOST_APP_FTP_SERVER` doit être un nom d'hôte seul.
- **Prochaine action exacte :** lire la CI de la PR puis de `main` après fusion; vérifier `https://mimt.ca/mimt-release.json` au nouveau SHA. Côté propriétaire : LiveKit + `LIVEKIT_*` + migration 0010; essai Stripe en mode test; secret `MOCHAHOST_APP_FTP_SERVER`.

## Relève — troisième cycle du 14 octobre 2026

- **Repository et branche :** `takatakca/mimtcaapp`, `main`.
- **Dernière tâche validée :** correction de la CI de déploiement dans `.github/workflows/ci.yml` : le contrôle utilisait `release-gate:` à tort et doit chercher `id: release-gate`. **CI entièrement réussie** au commit `024dc80ce6de9a8cee5d9bb1ea90ec08ded4ea59`, run [38622709087](https://github.com/takatakca/mimtcaapp/actions/runs/38622709087) (tests unitaires, tests de sauvegarde, builds et e2e). **Publication du site vitrine confirmée** au même commit par le run [38622899829](https://github.com/takatakca/mimtcaapp/actions/runs/38622899829), avec étapes FTPS et contrôle HTTP de `mimt-release.json` toutes deux `success`.
- **Travail ensuite poussé sur `main` (révision en cours de validation) :** `apps/api/src/services/notifier.ts`, `apps/api/src/services/email.ts`, `apps/api/test/notification-privacy.test.ts`. L'ancien adaptateur de notification sans prestataire exposait des transcriptions IA, téléphones et informations d'utilisateur aux logs; le fallback email écrivait dans le log le sujet contenant potentiellement un numéro d'appelant. Les deux conservent maintenant uniquement des métadonnées de non-livraison; les tests vérifient l'absence de données sensibles.
- **Dernier SHA de code poussé avant le présent commit documentaire :** `58f0d90fefe042d32b4eb90990a90aaf5e792742`. Le SHA exact de cette mise à jour de relève est un descendant direct, à lire dans GitHub `main`.
- **Tests de la correction de confidentialité :** run `38623299278` (CI) et `38623299361` (PostgreSQL) encore `pending` au moment de cette rédaction. Ne pas annoncer de réussite tant que les nouveaux jobs ne sont pas `completed/success`.
- **État du déploiement :** `mimt.ca` vérifié au SHA `024dc80ce...`; **la dernière révision GitHub postérieure à ce SHA n'était pas encore publiée**. `app.mimt.ca` reste bloqué par le secret `MOCHAHOST_APP_FTP_SERVER` qui avait produit `ENOTFOUND` lors du dernier envoi manuel. `api.mimt.ca` et PostgreSQL étaient prêts dans l'audit du 11 octobre, pas re-certifiés en direct lors de cette session. Voix/SMS/9-1-1/paiements/mobiles non ouverts commercialement.
- **Vérifications réalisées :** lecture de `AGENTS.md`, de cette relève, des 4 autres documents de suivi et des issues/PR, inspection GitHub Actions des jobs et logs de l'échec `38615280960`; correctif GitHub poussé, CI entière relancée et réussie, déploiement public vérifié; inspection de code des adaptateurs, tests de non-divulgation poussés. Les URL directes `https://mimt.ca/mimt-release.json`, `https://api.mimt.ca/readyz`, `https://app.mimt.ca/` n'étaient pas résolues par l'environnement externe : utiliser en priorité la vérification HTTP effectuée dans GitHub Actions. Aucun appel réel 9-1-1, migration, achat ni modification de secrets n'a eu lieu.
- **Accès externes encore nécessaires (noms uniquement) :** GitHub secret `MOCHAHOST_APP_FTP_SERVER` corrigé; accès Coolify/private MIMT PostgreSQL, secrets sauvegarde chiffrée âge/S3, contrat Twilio et centre 9-1-1, comptes Stripe/Apple/Google et révision réglementaire. Ne jamais exposer de valeurs.
- **Prochaine action exacte :** lire le résultat du run `38623299278` sur `58f0d90fe` puis celui du dernier `main` après ce commit de suivi; réparer toute défaillance des tests `notification-privacy`. Vérifier le dernier `Auto deploy MIMT website` : le job de transfert FTP et le contrôle du SHA public doivent être `success` et non `skipped`. Puis résoudre `DEP-04`, effectuer un backup hors hôte réellement chiffré avec restauration isolée, puis tests opérationnels et conformité télécom.

## Complément de relève — deuxième cycle de développement

- **Dernier commit poussé vérifié avant cet ajout** : `1335708113a1758bf524cee11334d2960865e7c9` (`WORKLOG.md`); la branche `main` a évolué ensuite, lire son HEAD au prochain agent. Le présent commit de relève ne peut contenir son propre SHA.
- **Nouveaux fichiers** : `scripts/db/backup-mimt.sh` et `scripts/db/test-backup-mimt.sh`. Le premier prépare une sauvegarde PostgreSQL MIMT dédiée, chiffrée par clé publique age, vers S3 hors serveur, vérifiée par taille distante, sans dump clair sur disque. Il refuse une autre base, un rôle inattendu, Supabase, un SSL non vérifié et un endpoint S3 HTTP. Le second utilise des faux outils, **sans DB ni S3 réels**.
- **Autres modifications** : `.github/workflows/ci.yml` exécute les tests backup et annule les anciens CI concurrents; `.github/workflows/verify-standalone-postgres.yml` annule les anciens tests de push sans annuler les audits manuels. `supabase/README.md`, `apps/api/README.md`, `docs/MIMT-SELFHOSTED-POSTGRES-RECOVERY.md`, `docs/MIMT-MVP.md`, `README.md`, `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md` ont été corrigés pour la base MIMT privée et l'état du backup.
- **Résultats confirmés** : plusieurs anciens runs CI réussis (`38613148388`, `38613403340`, etc.), test PostgreSQL jetable `38614216456` réussi; run auto `38613261711` `success` mais FTP **skipped** (révision dépassée, comportement attendu). **Aucune preuve encore de sauvegarde/restauration réelle ni de publication du dernier SHA.**
- **Statut CI au dernier contrôle** : `38615064246` sur `16c8ce04` en cours, `38615119983` sur `13357081` en attente. Toutes les CI du commit actuel doivent être relues; les annulations d'anciens commits après ajout de `concurrency` sont intentionnelles. La compilation locale n'a pas été exécutée; les vérifications proviennent de GitHub Actions et des revues de code.
- **Accès requis sans divulguer de valeurs** : en plus des secrets de publication antérieurs, `PGHOST`, `PGPORT`, `PGUSER`, `PGDATABASE`, `PGPASSWORD`, `PGSSLMODE=verify-full` et CA, `MIMT_BACKUP_AGE_RECIPIENT` (clé publique), `MIMT_BACKUP_S3_BUCKET`, authentification AWS/S3 pour coffre hors hôte. L'identité age privée de déchiffrement doit être conservée en lieu distinct.
- **Prochaine action exacte** : ouvrir le dernier run CI de la branche `main` et vérifier l'étape `Check MIMT off-host backup safeguards with hermetic fakes`. Corriger le test si rouge, sinon lire le nouveau run `Auto deploy MIMT website` : les étapes FTP et HTTP du commit courant doivent être `success` et `https://mimt.ca/mimt-release.json` doit contenir exactement ce SHA. Si la CI et le transfert sont en attente, ne pas annoncer de succès. Puis configurer la sauvegarde réelle et une restauration **isolée**, corriger le secret FTP du portail `MOCHAHOST_APP_FTP_SERVER` (ancien `ENOTFOUND`), et valider séparément les contrats Twilio/9-1-1/Stripe.
- **Sécurité** : pas de nouvelle base Supabase payante, aucune migration dans TAKATAK, aucune activation publique de la téléphonie, aucune donnée/secrets divulgués.

## Dernière tâche terminée

1. Empêcher un ancien `workflow_run` CI de publier une version obsolète par FTPS : `.github/workflows/auto-deploy-website.yml` compare le SHA approuvé à la tête distante de `main` juste avant le transfert, et saute la publication si une version plus récente existe (commit `400e88a69084fdf27ad0ec8c9bed642362f9ca65`).
2. Découpler les secrets requis par cible `website` / `webphone` / `api` dans `.github/workflows/deploy.yml` (commit `3213d0b434fdc4397fe8b44a9d916f29f7dccd96`).
3. Générer et contrôler `mimt-release.json` pour obtenir la **preuve du SHA servi en production**, dans la publication automatique et manuelle (commits `bfcc01707a9975138e1b6f0ee81112763b4d6019`, `233ff06ce57acdda9605fd10fa5d670bf4afd2b2`).
4. Créer les documents obligatoires `PROJECT_STATUS.md`, `TASK_QUEUE.md`, `DEPLOYMENT.md`, `DECISIONS.md` et le présent `AGENT_HANDOFF.md`. Décrire l'état sans qualifier les services télécom de lancés.

## Tâche en cours

**Contrôler les résultats de la CI et de l'auto-publication depuis les changements du 2026-10-14**, puis corriger tout échec constaté. La file d'actions CI a été temporairement chargée à cause de plusieurs commits successifs. Le nouveau workflow possède deux portes : `release-candidate` AVANT compilation et `release-gate` juste avant FTPS. Un run `success` dont les étapes de transfert/vérification sont `skipped` ne prouve pas une publication; c'est un abandon sain d'un ancien commit. N'annoncer la publication comme « confirmée » qu'après la réussite réelle de ces étapes **et** concordance du SHA dans `https://mimt.ca/mimt-release.json`.

**Premier travail indépendant suivant :** contrôler la CI comprenant le nouveau test de sauvegarde, remédier aux éventuelles erreurs, puis obtenir une publication de la vitrine au SHA final. Le backup de production exige encore un environnement sécurisé, une cadence, des alertes et une restauration isolée éprouvée. Pour la priorité `DEP-04`, le blocage est externe : corriger la valeur de `MOCHAHOST_APP_FTP_SERVER` dans les secrets Actions; ne pas inventer le nom du serveur.

## Fichiers modifiés/créés pendant la reprise

- `.github/workflows/auto-deploy-website.yml` — validation HEAD en deux étapes (avant build et avant FTPS) et empreinte de release.
- `.github/workflows/deploy.yml` — secrets par portée, release SHA pour le site manuel; contrôle DNS préalable du webphone issu de la session précédente.
- `WORKLOG.md` — déclaration de travail et statut.
- `docs/PROJECT_STATUS.md` — preuve/stade par composant.
- `docs/TASK_QUEUE.md` — tâches indépendantes et dépendances.
- `docs/DEPLOYMENT.md` — procédures et contrôles.
- `docs/DECISIONS.md` — décisions approuvées.
- `docs/AGENT_HANDOFF.md` — relève.
- `AGENTS.md`, `.github/workflows/ci.yml` — lecture obligatoire de la relève et vérification en CI de la présence des cinq documents et des protections de déploiement.

## SHA Git

- **Dernier SHA de code de déploiement avant les nouveaux documents :** `233ff06ce57acdda9605fd10fa5d670bf4afd2b2`.
- **Dernier commit de documentation confirmé avant création de ce fichier :** `65a7750d4d5a898173a466e809923f8d36cb5418` (`docs/DECISIONS.md`).
- **Dernier commit de cette reprise vérifié avant la mise à jour finale de la relève :** `6bdcb607a8f1ae804a050c7535cb02cb08b0c863` (`WORKLOG.md`); optimisation pré-build : `9baf035918d72ccea15a1e93319abd89f1004432`; garde de contrat CI : `0b2dcbd4e2375da28c8309872cc7e1b5e3ca3c15`.
- **SHA courant de publication** : lire `refs/heads/main` dans GitHub; il doit être postérieur aux SHA ci-dessus. Le présent commit de relève et tout commit ultérieur ne peuvent pas s'auto-citer par SHA.

## Commandes / vérifications effectivement exécutées

- Lecture via le connecteur GitHub de `AGENTS.md`, `WORKLOG.md`, `docs/MIMT-LAUNCH.md` et des workflows `CI`, `Deploy`, `Auto deploy MIMT website`.
- Consultation GitHub du HEAD, des commits récents, de l'arborescence complète, des PR ouvertes (aucune à l'inspection), de l'issue #5 et des GitHub Actions.
- Dernière CI **antérieure à la reprise** : `38610373813`, succès à `3fdcc6768ef848ab53d45ac209213f5d60c6f33a`.
- Déploiement du site **antérieur à la reprise** : `38610692280`, succès au même SHA (ancienne validation du contenu du site; pas encore un contrôle de `mimt-release.json`).
- Les CI de cette nouvelle série ont commencé : `38612947004`, `38612979336`, `38613017799`, `38613110281`, `38613148388` et `38613403340` réussies à la dernière vérification. Les suivantes, incluant les changements de docs et la protection à deux étapes, étaient encore en file. **Ne pas déclarer le dernier SHA validé avant son statut GitHub `completed/success`.**
- Le run auto [38613261711](https://github.com/takatakca/mimtcaapp/actions/runs/38613261711) a terminé `success` mais a **omis FTP et contrôle HTTP** parce que sa révision n'était plus la tête de `main` : protection anti-retour arrière effectivement constatée. Il ne prouve PAS une nouvelle publication.
- L'outil Web n'a pas pu ouvrir directement `api.mimt.ca/readyz`, `api.mimt.ca/healthz` ou `app.mimt.ca` dans cette session; **indisponible depuis l'outil n'est pas synonyme d'une panne réelle**.
- Aucune commande télécom, aucun changement de secret Coolify/Twilio/Stripe, aucun appel réel 9-1-1 et aucune migration de base n'ont été exécutés dans cette reprise.

## Erreurs connues et état réel du déploiement

| Cible | Dernière preuve certaine | Condition restante |
| --- | --- | --- |
| `mimt.ca` | site vitrine auto-publié le 2026-10-14 sur l'ancien SHA `3fdcc676`; CI réussie | démontrer désormais le manifeste du **nouveau** SHA après le dernier cycle |
| `app.mimt.ca` | ancien site HTML et assets consultés par actions historiques; dernière mise à jour FTP `38116824409` échoue (`ENOTFOUND`) | valeur FTPS valide + racine dédiée + relance et vérification de liens profonds |
| `api.mimt.ca` | `/readyz` avec `db:up` au 2026-10-11 (issue #5) | vérification externe actuelle et flux Twilio/Stripe/9-1-1 |
| PostgreSQL MIMT | privée Coolify rétablie et migration testée | sauvegarde hors hôte et restauration contrôlée |
| iOS/Android | code Expo et tests CI | appareils réels, notifications, approbations stores et télécom |

Le lancement public de voix, SMS, numéro, paiement et 9-1-1 n'est pas approuvé. Les services purement marketing peuvent être publiés de façon séparée.

## Accès nécessaires (noms uniquement)

`MOCHAHOST_FTP_SERVER`, `MOCHAHOST_FTP_USERNAME`, `MOCHAHOST_FTP_PASSWORD`; `MOCHAHOST_APP_FTP_SERVER`, `MOCHAHOST_APP_FTP_USERNAME`, `MOCHAHOST_APP_FTP_PASSWORD`; `COOLIFY_URL`, `COOLIFY_TOKEN`, `COOLIFY_API_UUID`. Accès opérateur Twilio/9-1-1, Stripe, comptes Apple/Google, revue légale et sauvegarde PostgreSQL pour les tâches correspondantes. **Ne pas publier leurs valeurs.**

## Prochaines actions exactes

1. GitHub → Actions : ouvrir la dernière CI de `main` et le run `Auto deploy MIMT website` déclenché par cette CI; lire le résultat `Verify release commit still matches remote main`, le transfert FTPS et la vérification du manifeste.
2. Lire le contenu public `https://mimt.ca/mimt-release.json` et confirmer que `commit` correspond au SHA de publication attendu; ne pas se fier seulement à un titre HTML.
3. Si tout passe, mettre à jour `WORKLOG.md` et ce fichier avec les IDs de runs et le résultat. En cas d'échec, corriger la cause technique et recompiler sans désactiver les tests.
4. Pour le portail : une fois `MOCHAHOST_APP_FTP_SERVER` rectifié, lancer `Deploy` portée `webphone`, chemin `./`; vérifier `/connexion` et `/messages`.
5. Poursuivre `docs/TASK_QUEUE.md` (sauvegardes/restore, intégrations réelles, conformité), en conservant la séparation TAKATAK et le 9-1-1 non bloquable.

**Règle de fin :** ne jamais conclure « MIMT lancé à 100 % » avant tests réels, conformité, preuve de déploiement et restauration de secours.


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


## 2026-12-08 02:28 EST — handoff from ChatGPT Instant

Resume branch feat/audio-library-main-20261208, PR #147 OPEN/DRAFT, no merge. Code head immediately before docs: dbab44deb7e0a6804c7ab336fae1dafa298e6200; main observed 5e22be45474601a549515d5aee5576343612747e (branch 2 commits behind; main-only outbound caller-ID test copied to branch). Queue feature implemented in code: migration 0037; persisted opt-in ring-group queue; business-private hold music; active app-extension agents dial the group's internal number to dequeue FIFO; signed wait/input/connecting/action callbacks; fresh signed audio URL; DTMF 0 leaves to overflow; bilingual connecting prompt; API/UI FR/EN. Legacy update compatibility preserved. New tests cover API, router, Twilio signed flow, DTMF exit, agent dequeue, audio tenant isolation and Postgres FK behavior.

**Immediate next step:** check workflows on exact code SHA dbab44de: CI 48010562845, PostgreSQL 48010562743, backup drill 48010562679, mobile 48010562647. At last check all queued; no results can be claimed. Read logs and fix failures on this branch; then rerun on final SHA. After test pass, update notes with exact run IDs and current head.

**Not complete / owner blockers:** Branded Calling: Canada Basic public beta but Trust Hub Compliance API for ISV customer onboarding is private beta; request access from Twilio account manager. Requires approved primary Business Profile, Address SID, customer-signed LOA and legal authority for the display name. Real Twilio config and consented call require owner access. API deploy remains deliberately disabled pending O-14 approval + valid Resend key. Real backup restore, legal review FR/EN/ES, three live domain release SHA checks, physical-device calls/push and store publication remain. Never test 9-1-1. No merge without Matt; do not send TERMINÉ email until all launch gates are truly verified.


## 2026-12-08 02:33 EST — AUTH-01 handoff

PR #151 (draft), branch fix/auth-pending-deletion-isolation-20261208, head 8617b20ac416f926803ff8f4045a0419a6bc4974. The TAKATAK + Google exchange routes now reject pending_deletion accounts before issuing sessions. Tests cover OIDC nonce, jti replay, TAKATAK redirect allowlist, no overwrite of existing tenant/workspace binding, pending-deletion login for both IdPs, and server-to-server handoff audience/TTL/one-time jti. Exact-head CI 48011460474 + PostgreSQL 48011460478 are QUEUED, not certified. Keep PR #151 draft and do not merge. Real IdP/consent/entitlements validation still requires production-safe owner access and configured TAKATAK provider.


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

2026-12-11 — Correctif mobile autonome sur branche fix/native-token-cleanup-20261211. Audit a révélé que getNonGoogleToken() n'encadrait pas lookup(native module) par try/catch : un bridge HMS/ADM absent ou qui lève une exception pouvait échapper au fallback null et perturber le flux d'authentification. Ajout de la protection, nettoyage du timer dans finally pour éviter les temporisateurs orphelins, tests pour lookup qui lève et nettoyage timer succès/erreur. Commits f84c8506 et 268ee99d. Aucun SDK natif HMS/ADM ajouté; réception d'appel réelle non résolue. CI à exécuter. Pas de merge, secret, achat, signature, publication ni appel réel.
PR https://github.com/takatakca/mimtcaapp/pull/189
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
## MIMT — précision sur les journaux Coolify et permissions — 14 décembre 2026, ~18 h 06 UTC
La classification Coolify indique `log_size=empty`, mais cette donnée décrit uniquement le champ `logs` exposé à l'intégration actuelle. La documentation officielle Coolify précise que `read` masque les valeurs sensibles et que les logs API nécessitent `read:sensitive` ou `root`; les jetons limités doivent conserver le moindre privilège. Il ne faut donc pas affirmer que le journal de build est réellement vide : il peut être absent/expurgé pour le jeton actuel.
Prochaine preuve sûre : consultation par un administrateur dans la page Deployment Logs de Coolify, ou par une intégration administrateur explicitement autorisée, avec permission `read:sensitive` et accès limité au projet MIMT. Ne pas modifier/élargir le jeton existant depuis cette session, ne jamais publier de ligne brute ni de valeur sensible. La cause/acteur des annulations API reste inconnue.
Coolify vérifié 4.7.10; metrics endpoint GET retourne HTTP 404; VPS1 rôle both, donc aucun CPU/RAM/disque mesuré. Le dernier /readyz API passe mais le SHA build reste d9d078014527, et site/app/API restent 0/3 exact-main. Verdict NO-GO inchangé.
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
## MIMT — relève de finalisation — 14 décembre 2026, 00 h 25 HNE
Périmètre : MIMT uniquement. Cette relève remplace le snapshot du 13 décembre; elle ne déclenche aucune opération de production.
- Dépôt : `takatakca/mimtcaapp`; `main=1cbdef3902c1a21004d92962f4171579007b37c4`. CI push #49197169785 SUCCESS.
- PR #204 reste OPEN/DRAFT/mergeable, base main, HEAD `03ebdeb6e95bed16164a57c27dd02bcf6c229df1`. CI #49212846529 SUCCESS 2/2 (check + e2e; Chromium installé en isolant le flux apt Microsoft). Mobile #49212846538 : 15 jobs SUCCESS (7 APK de test debug, iOS Simulator, 7 lancements Android); `publish-android-test` SKIPPED. Aucun binaire signé ni soumission magasin. Les recherches invité 514/438 ne prouvent pas d'inventaire.
- Publication : Auto deploy website #49197494719 FAILURE, les sondes ont servi l'ancien SHA `685b527c` au lieu de main `1cbdef39`; suivi #49213223102 SKIPPED. Aucun PASS 3/3 récent.
- Disponibilité : dernier Uptime #49214880197 (04:48:39 UTC) : mimt.ca et app.mimt.ca UP; api.mimt.ca a répondu HTTP 503 trois fois puis DOWN. Incident #205 OPEN. Aucun run Uptime plus récent retrouvé au contrôle de 05:25 UTC.
- GET directs no-cache : manifestes, /healthz, /readyz et recherche publique 514/438 n'ont fourni aucun HTTP exploitable (HTTP 000 : DNS/timeout). Le lecteur Web peut afficher le HTML de https://mimt.ca/; app.mimt.ca et les endpoints JSON ne sont pas accessibles. Aucun SHA runtime actuel n'est certifié (0/3).
- Cause API non déterminée : le libellé « base de données en ligne » de l'incident est statique, non une mesure. Le moniteur combine /healthz et /readyz; le log ne permet pas d'identifier la route fautive. État DB, proxy et cause 503 NON VÉRIFIÉS.
- Blocage exact : aucun accès opérateur Coolify en lecture seule dans le contexte navigateur d'origine; aucune session admin MIMT/Twilio. Les ressources mimt-web/app/api, logs/queues, proxy/TLS, images/digests, VPS1, DB et sauvegardes ne sont pas inspectés.
Prochaine action : l'opérateur habilité ouvre Coolify MIMT dans le contexte navigateur d'origine, en lecture seule, et relève mimt-api + mimt-web/app, logs/queues, proxy/TLS, images/digests, VPS1, DB/schema et sauvegarde/rollback. Ensuite seulement, obtenir des GET distincts /healthz et /readyz; utiliser les workflows existants `.github/workflows/mimt-host-status.yml` et `.github/workflows/verify-live-shas.yml` (aucune action dispatch disponible dans le connecteur actuel), puis vérifier le SHA main 3/3 à T0/T+5/T+15. Garder #128/#205 ouverts. Ne pas créer de vérificateur ou de correctif de surveillance concurrent : les candidats 9/9 et 5/5 sont déjà documentés et attendent revue/coordination.
Gates propriétaire encore ouverts : O-14/publication API et SMTP privé; diagnostic Twilio authentifié, Verify Canada/Voice et six preuves d'un appel non urgent explicitement autorisé; restauration réelle hors hôte; signature et QA sur appareils physiques, push et magasins; Loi 25/ÉFVP, CRTC et 9-1-1.
Aucun courriel, SMS/OTP, appel, achat, paiement, reset, déconnexion, secret, approbation, fusion, fermeture d'incident, rerun, déploiement, soumission magasin ou modification de production. inntime.ca et Délices d'Aden exclus. Verdict : NON TERMINÉ À 100 % LIVE.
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
## MIMT — reprise successor et état final vérifié — 14 décembre 2026
**Main de référence :** `1cbdef3902c1a21004d92962f4171579007b37c4`.
### Production / convergence
- Verify #49304272027, attempt 15, job 151813549800, preuve 2026-12-14T16:26:54.640Z : mimt.ca HTTP 200 mais SHA `685b527c2862afc380aedd8150d92b33f2a5b00a`; app.mimt.ca HTTP 200 mais SHA `d9d078014527aa9c1ac0c159c63fc2882ea6e62c`; api.mimt.ca HTTP 200 mais SHA `d9d078014527`; les trois sont antérieurs au main. /healthz HTTP 200 ok. Résultat **0/3 SHA exacts**.
- Host-status #49304278431, attempt 11, job 151813885908, 2026-12-14T16:27:31Z : web current=unknown avec deux échecs historiques; app un failed et deux finished; API un failed/unspecified, un failed/other, un finished/other. Le succès du diagnostic GET-only ne donne pas la cause.
- Le classificateur #215 (#49318670045 attempt 3) ne reçoit pas de journaux exploitables : zéro catégorie. Cause Coolify non établie. Les derniers auto-deploys #49329093742 et #49328531679 sont SKIPPED. Aucun nouveau déploiement.
- Pas d'accès Coolify/VPS privé ou de contexte navigateur d'origine disponible; aucun connecteur Coolify. Ne pas interpréter une sonde DNS locale échouée comme panne distante.
### PR / code — têtes exactes vérifiées
- #204 `03ebdeb6e95bed16164a57c27dd02bcf6c229df1` : CI #49212846529 SUCCESS; Mobile #49212846538 SUCCESS 15/15; publication Android SKIPPED. Correction du smoke natif; PR OPEN/DRAFT, aucun merge.
- #213 `c80ba9ad0d9aefdabf47e2f081dcc267323fd3bd` : CI #49313836384 SUCCESS; Mobile #49313836632 FAILURE 13/15, 8/8 builds et 5/7 launches; APKPure/Uptodown en échec sur l'ancien smoke. Le correctif est déjà prouvé sur #204; #213 est empilée sur #206 et ne doit pas recevoir un correctif dupliqué.
- #215 `746e18e3d76a57fb5fec4c61d22b9c281b332a7e` : CI #49318765122 SUCCESS; diagnostic GET-only/non-divulgation réussi, mais logs Coolify vides.
- #216 documentation : CI #49328458594 SUCCESS sur la tête antérieure `58685015e1eaf15bcba19f03cf9bcd8ec9af8611`; cette relève ajoute le benchmark Fongo et l'état actuel, donc une nouvelle CI sera exigée sur la tête mise à jour.
- #208 : CI #49223579221 et PostgreSQL #49223579318 SUCCESS sur la tête PR, pas sur main exact.
- #209 : CI #49250341366 SUCCESS. #211 : CI #49287579376 SUCCESS.
- #212 : CI #49302898141 et PostgreSQL #49302898125 SUCCESS; PR non-DRAFT, mais jumelée à la PR #3 de `takatakca/mimt`. Ne pas fusionner/déployer seule : issuer/JWKS fusionné, KIDs, client IDs, redirects, nonce et politique de portée téléphonique restent à confirmer.
- #206/#207/#210 restent des branches de contenu/documentation actives; ne pas écraser leurs changements.
- Rectification : les anciennes PR #189 et #190 sont CLOSED/MERGED depuis le 12 décembre; elles ne sont plus des holds ouverts.
### Portes non fermées
- API : auto-déploiement volontairement désactivé (O-14). Publication manuelle et configuration SMTP privée restent réservées au propriétaire. Aucun courriel ne sera envoyé.
- Coolify : inspection privée des logs expurgés, queue, SHA source, digest/image, runtime, proxy/TLS et ressources avant récupération.
- Backup : vraie restauration hors hôte encore non démontrée; un drill synthétique n'est pas une restauration réelle.
- Téléphonie : console Twilio, diagnostic authentifié, Verify Canada/Voice et six preuves corrélées d'un appel non urgent autorisé; aucun appel/SMS/OTP exécuté.
- Stores : artefacts #204 debug/test, pas de packages magasin signés; appareils Huawei/Fire physiques, signatures, consoles et push ADM/HMS non certifiés.
- ADM/HMS : SDK/JAR, clés/configs fournisseurs, callback/bridge JS et essais physiques manquants.
- Conformité : Loi 25/ÉFVP, CRTC et 9-1-1 à valider.
### Concurrent direct et cohérence commerciale
Fongo Mobile et Fongo Works ont été revalidés sur les pages officielles. Fongo est plus fort sur le prix d'entrée personnel et sur le prix affiché par compte pour les PME. Les extensions Fongo ne sont toutefois pas équivalentes à des lignes MIMT indépendantes. La page MIMT Affaires juxtapose « standard en 5 minutes / en ligne » et « demander une démo dès qu'il sera prêt »; elle présente les prix comme proposés pour le lancement. Aligner la promesse publique et l'état réel avant toute certification commerciale. Aucun prix MIMT modifié.
### Décision et prochaine action
Aucune fusion, aucun deploy, restart, rollback, upload store ou modification Coolify n'a été fait. Le mandat global de finalisation ne remplace pas les validations et holds spécifiques consignés pour les PR DRAFT, l'API, les secrets et les tests télécom. Prochain pas : opérateur inspecte Coolify en lecture seule; après correction autorisée, déployer selon le plan (site/app automatiques, API manuelle après O-14), puis prouver 3/3 SHA exacts et health/readiness à T0/T+5/T+15. Réexaminer les PR vertes sur leur tête exacte et obtenir l'accord de fusion individuel avant toute mutation de main.
Aucun courriel, achat/paiement, reset, logout, secret/code, appel/SMS/OTP, publication magasin ou action externe.
## MIMT — relève successor — 14 décembre 2026, 10:52 HNE
- Main exact : 1cbdef3902c1a21004d92962f4171579007b37c4.
- Travail indépendant terminé : matrice mobile complète sur PR #204 exact HEAD 03ebdeb6e95bed16164a57c27dd02bcf6c229df1. CI #49212846529 SUCCESS; Mobile #49212846538 SUCCESS, 15/15 build/launch jobs (Android, iOS Simulator, six cibles compagnons, sept lancements Android).
- Huawei test APK #16717753147 SHA-256 f9913d4516e617a1fe19dab5a13611e2cf8d360f5c11e3b7eac74297410a584d; Amazon #16717999657 SHA-256 702eb019c9cf801be2257ba642a768b9b54d3bc89c4cd7f82877b120c758ba3d. Vérification ZIP/SHA locale, apksigner/aapt/Expo config, install et cold-launch AOSP Android 35 PASS. Debug/test seulement; aucun package store signé.
- PR #213 mobile #49313836632 FAILURE sur HEAD c80ba9ad0d9aefdabf47e2f081dcc267323fd3bd : 8/8 builds PASS; 5/7 launches PASS; APKPure et Uptodown échouent uniquement sur l'ancienne découverte du champ natif. La correction est déjà présente et prouvée sur PR #204; pas de correctif dupliqué. PR #204 reste DRAFT/non fusionnée.
- Pas de push natif Huawei/Amazon certifié : androidPush=false/FCM=false; plugin native push staged/non câblé; ADM JAR/api_key/callback et HMS AGConnect/AGCP/pont JS + appareils réels manquants.
- Analyse Fongo Mobile + Fongo Works actualisée dans docs/MIMT-COMPETITOR-FONGO-2026-12-10.md. Fongo gagne le prix d'entrée (numéro/appels Canada gratuits) et le prix PME (Works Pro 10 $/compte/15 extensions); MIMT doit défendre ses workflows bilingues Québec, messages d'affaires, transcription/IA et unité multi-entreprises, sans les présenter comme LIVE tant que non prouvés.
- Production reste NO-GO. Verify #49304272027 attempt 11, job 151786252786, evidence 15:52:02.613Z : mimt.ca HTTP 200 SHA 685b527c... stale; app.mimt.ca HTTP 200 SHA d9d07801... stale; api.mimt.ca HTTP 200 SHA d9d07801... stale; /healthz HTTP 200. 0/3 exact main.
- Host-status #49304278431 attempt 7 : applications running; web has a current deployment in_progress and two failed; app one failed/two finished; API one failed/one failed/one finished. Classifier #49318670045 attempt 3 SUCCESS, tests 2/2, but logs for failed deployments empty and 0 categories matched. Operator must inspect private Coolify build logs/queue/image/runtime. No blind redeploy/restart/rollback.
- Aucun merge, deploy, restart, rollback, courriel, achat, paiement, reset/logout, secret, publication magasin, action BesoinAvocat ou soumission Revenu Québec.
Prochain pas indépendant : laisser PR #204 DRAFT jusqu'à décision de fusion; côté serveur, demander à l'opérateur Coolify les logs privés/build/digest et la raison des échecs; ensuite refaire Verify exact-main 3/3 et health/readiness. Voir PR documentaire #216 pour la preuve et l'analyse Fongo.
