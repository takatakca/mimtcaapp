# MIMT — Relève du développeur principal

## Reprise 14 — 8 décembre 2026, 07:55 HNE

### État GitHub frais avant modification
- Main confirmé: `5e22be45474601a549515d5aee5576343612747e`; production dernier état observé `f906bc80` sur les trois surfaces, sans nouvelle preuve LIVE. Aucun geste de déploiement.
- PR #149 ouverte, branche `claude/mobile-stores-20261208`. Tête finale de cette reprise: `fca6aa49b9b3d3d7ebd2cbe91eba240d757d8108`. Le travail existant a été conservé.
- PR #150 ouverte, branche `claude/call-identity-20261208`. Tête finale: `d845fbd1ba55c87d5c57498f9f33d08b1af020c2`. PR non fusionnable (mergeable=false), dépendance de migration #147 et branche à resynchroniser après #147.
- PR #152 ouverte en brouillon, tête `bf92554cc8d409366af83eab39bf7ff4209eab18`, CI #48039395754 PASS sur cette tête. Document seulement.
- Pas de certifications antérieures rejouées.

### Code livré — PR #149 (Android/Amazon/Huawei/iOS build helper)
- Durcissement de `apps/mobile/scripts/android/create-upload-keystore.sh`: umask privé dès le départ; refuse les chemins de dossier symlinkés, les fichiers JKS/base64 existants et les worktrees Git; dossier existant accepté seulement si ses permissions groupe/autres sont déjà nulles (le script ne modifie plus les permissions d'un dossier existant); dossier nouvellement créé en mode 700; clé et base64 en mode 600; refuse d'écraser une clé; mot de passe non passé dans argv, variables sensibles nettoyées par trap EXIT; nettoie un fichier de clé partiel après échec; base64 GNU/macOS pris en charge.
- Workflow `.github/workflows/mobile-test-builds.yml`: étape `bash -n` ajoutée pour valider la syntaxe du script.
- Tête finale `fca6aa49...`: run #48065647309 est PENDING au dernier contrôle. Ancien run #48065143004 sur tête précédente `2e11ea62` était encore IN_PROGRESS; #48064921671 et #48064914855 ont été CANCELLED. Aucun PASS de la nouvelle tête; ancien succès #48017763441 sur `b64e7df4` ne certifie pas ces modifications. Aucun keystore généré, aucun secret configuré, aucune soumission magasin.

### Code livré — PR #150 (identité d'appel membre)
- `pickBusinessLine` reconnaît désormais tout DID actif détenu par le compte d'entreprise comme sélection possible de la ligne PBX; la préférence enregistrée du membre continue de prévaloir sur le DID envoyé par l'app; un numéro non détenu reste rejeté et retombe dans les règles consommateur.
- Test d'intégration ajouté: DID secondaire détenu mais ni principal ni extension accepté sans préférence; avec préférence enregistrée, celle-ci gagne.
- Correction d'une incohérence bloquante: le migrateur standalone pointait encore vers `0037_member_caller_identity.sql`, alors que le vrai fichier de la PR est `0038_member_caller_identity.sql`. Mise à jour de MIGRATION_ORDER, commentaires et test explicite que l'ancien nom est absent.
- Tête `d845fbd1...`. Aucun run CI/PG/backup visible pour cette nouvelle tête. Seul check GitHub: Cursor Approval Agent `neutral`, agent non démarré faute de solde prépayé. PR reste `mergeable=false`; ordre de migration doit être resynchronisé après #147 (0035/0036/0037 puis 0038). Aucune migration exécutée sur base réelle, aucun appel réel, aucun merge.

### PR #152 — décision de ne pas écrire un fournisseur prématurément
- Head `bf92554c` et CI #48039395754 PASS inchangés. Le design distingue TTS dynamique Twilio <Say>, réceptionniste AI et véritable fichier audio réutilisable.
- Aucun runtime/provider code ajouté: la section 6 du design exige une décision de Matt sur le mode, fournisseur, langue/voix et droits, résidence/consentement, budget. Un adapter fournisseur ou une route de génération avant cette décision pourrait engager coût et transfert de données. Le travail implémentable sans propriétaire est donc actuellement la préparation de contrat/documentation déjà présente; le code d'exécution reste bloqué par décision, pas par manque d'effort.

### Audit des directives transversales MIMT (main)
- Site public est actuellement FR/EN seulement: `Lang = "fr" | "en"`, routes et labels FR/EN; pas de parcours espagnol repéré. Le sélecteur actuel bascule seulement entre deux langues; détection navigateur et mémorisation globale du choix non démontrées.
- `PromoModal` est un « Essayez MIMT » / points / annuel, limité à une apparition par 7 jours; ce n'est pas le popup d'inscription avec rabais nouveau client et n'est pas désactivé après inscription. Aucun montant de rabais nouveau client n'a été trouvé dans les notes de lancement/économie consultées; ne pas inventer de montant. Mécanique demandée reste à concevoir/implémenter.
- `AiLauncher` existe comme bulle flottante d'IA. Son absence de chevauchement avec les CTA sur les vrais mobiles n'a pas été vérifiée.
- `ConsentBanner` gère le consentement Google Ads/mesure uniquement. Le responsable affiché dans `apps/web/lib/site.ts` est encore « le président de GROUPE TAKATAK », pas « Pierre Lévesque ». La conformité complète de la politique bilingue, le consentement témoins réel et les droits d'accès/correction/suppression ne sont pas certifiés par cet audit.
- Ces écarts transversaux ne sont pas inclus dans #149/#150/#152 et nécessitent un chantier web/legal distinct. Aucune modification de main ou publication n'a été faite dans cette reprise.

### Garde-fous et résultat
- Aucun déploiement, merge, changement de secret, génération audio, appel réel, achat fournisseur ou courriel « TERMINÉ — MIMT ».
- Issue #128 et blocage propriétaire Coolify/O-14/COOLIFY_TOKEN/EMAIL_API_KEY inchangés.
- Projet NON TERMINÉ. Prochaine étape: attendre la fin du run #48065647309 sur la tête finale #149; obtenir une CI complète sur #150 après réactivation du routeur CI/approval, puis resynchroniser la migration après #147; obtenir la décision TTS; ouvrir un chantier séparé pour les écarts FR/EN/ES, popup d'inscription, bulle mobile et Loi 25.

## Reprise 13 — 8 décembre 2026, 07:30 HNE

### Vérification incrémentale — aucune certification antérieure rejouée
- Main GitHub confirmé: `5e22be45474601a549515d5aee5576343612747e` (PR #148 fusionnée).
- PR heads relues: #147 `edba1afb15c15e3deb6af243e44aa42607ef4a5d`; #149 `b1dfbce4117483b219d3eba4bd11d3e9cf7e7085`; #150 `6aeaa9d684f5d51da3e20ca35c02d41f2f73c5f8`; #151 `79b2e29585c04d1b7e9a8528e5ad96b0d5177aa8`; #152 `bf92554cc8d409366af83eab39bf7ff4209eab18`. Aucun changement de tête constaté; pas de réexécution des tests déjà certifiés.
- Actions relues à 07:30 HNE: dernier run du dépôt #48039755287 Auto deploy MIMT website (10:26:42 UTC / 05:26 HNE) = `skipped`, jobs confirm-website et release-candidate skipped. #48029451710 (09:26:40 UTC / 04:26 HNE) = skipped. Le run manuel « Verify MIMT live release SHAs » #48035494417 (10:02:11 UTC / 05:02 HNE) reste le seul dispatch observé sur main, conclusion failure. Aucun nouveau dispatch ni nouveau run de vérification LIVE après celui-ci.
- Logs exacts du run #48035494417: main attendu `5e22be45474601a549515d5aee5576343612747e`; `mimt.ca` = `f906bc8022c4724d6b4792578f11a6c675c7f3c6`; `app.mimt.ca` = même SHA; `api.mimt.ca/readyz` build.commit = `f906bc8022c4`. Résultat 3/3 stale au moment du run. Les tentatives de lecture HTTP directes dans les outils de cette session ne sont pas accessibles; ne pas présenter f906bc80 comme observation fraîche à 07:30. État de production actuel: **aucune nouvelle preuve depuis 05:02 HNE; dernier état observé 3/3 stale; état actuel non vérifiable**.
- Jobs auto-deploy #48039755287 et #48029451710: `confirm-website` et `release-candidate` skipped. Aucun nouveau déploiement démontré.
- Issue #128 reste OPEN; derniers commentaires restent ceux déjà lus, aucun retour owner attestant accès Coolify réparé, secret renouvelé ou O-14 accordé.

### Correction de provenance du commit 5bd47fe4
- Commit `5bd47fe4b133a4b963ab2052947a49c8ebfad908` existe bel et bien dans GitHub, mais **n'est pas sur main**. Le ref exact `refs/heads/claude/adoring-faraday-eu7mxd` pointe sur ce SHA, et le commit porte le message « docs: close MIMT reprise 12 as owner blocked ».
- Compare GitHub `main...5bd47fe4`: base main `5e22be45474601a549515d5aee5576343612747e`, branche 25 commits ahead, 0 behind. Le commit est donc dans la branche documentaire/relève `claude/adoring-faraday-eu7mxd`, pas dans l'historique de main. Ne pas présenter les notes de cette branche comme fusionnées à main. Référence vérifiée: https://github.com/takatakca/mimtcaapp/commit/5bd47fe4b133a4b963ab2052947a49c8ebfad908
- Branche courante du commit confirmée via Git ref API: `claude/adoring-faraday-eu7mxd` → `5bd47fe4...`. Il s'agit d'une branche de notes non fusionnée; pas de PR ou merge créé par cette reprise.

### Blocage propriétaire confirmé
- Issue #128 reste ouverte et documente le HTTP 401 Coolify historique; pas de preuve de résolution. La fiche maître d'hébergement Drive maintient O-19 (ancien jeton Coolify invalide, propriétaire doit opérer directement ou fournir un jeton court), O-14 (approbation explicite de publication API + clé Resend `EMAIL_API_KEY` valide) et C-11 (API auto-deploy volontairement OFF).
- Aucun outil de cette session ne permet de réparer l'accès Coolify ou de remplacer GitHub Actions Secret. Ne pas demander ni exposer la valeur du jeton; Matt/admin doit vérifier les ressources `mimt-web`, `mimt-app`, `mimtcaapp`, la capacité vps1, renouveler le jeton, mettre à jour le secret GitHub, et autoriser séparément les publications. L'API reste non déployée sans O-14 et `EMAIL_API_KEY` valide + rollback.
- Aucun déploiement, aucun merge, aucun changement de secret, aucun appel réel. Aucun courriel « TERMINÉ — MIMT ».

### Étapes suivantes, strictement dans l'ordre
1. Matt/admin répare Coolify, vérifie ressources/capacité et remplace le secret `COOLIFY_TOKEN` sans en communiquer la valeur.
2. Matt donne les autorisations explicites de publication; O-14 séparé pour API, `EMAIL_API_KEY` valide et rollback.
3. Après publication approuvée, lancer le workflow manuel Verify MIMT live release SHAs et vérifier les deux manifestes complets + API `/readyz` (SHA 12 caractères, `ok=true, db=up, schema=current, twilio=true, stripe=true`).
4. Ensuite diagnostic administratif DID 855 par Matt; l'appel non urgent réel nécessite autorisation distincte et consentement explicite.
5. Puis décisions Matt sur #149/#150, en respectant l'ordre migrations #147 (0037) puis #150 (0038).
6. Choix Matt pour AI Voice #152: fournisseur, région, voix/licence, stratégie TTS et budget; pas de dépense ou secret avant décision.

### Résultat
- Notes de cette reprise mises à jour dans la branche GitHub documentaire et le document maître Google Drive.
- Projet **NON TERMINÉ — BLOQUÉ PROPRIÉTAIRE**. Aucun courriel de clôture.

## Reprise 12 — 8 décembre 2026, 07:10 HNE

- Relecture GitHub/Drive et décisions O-14/O-19/C-11. Actions récentes : dernier run #48039755287 (05:26 HNE) skipped, #48029451710 skipped. Le seul dispatch retourné sur 5e22be45 reste #48035494417 FAILED. Dernière preuve LIVE f906bc80 sur 3/3, aucune preuve postérieure; état actuel non certifié. Issue #128 ouverte. Têtes #147 edba1afb, #149 b1dfbce4, #150 6aeaa9d6, #151 79b2e295, #152 bf92554c inchangées. Aucun test acquis rejoué.
- BLOQUÉ propriétaire : accès Coolify vps1, remplacement privé COOLIFY_TOKEN, autorisations de publication et O-14 API, EMAIL_API_KEY valide et rollback. Aucun secret communiqué, aucun déploiement, merge ou appel réel. Après publication autorisée, vérifier les trois SHA et readyz, puis diagnostic administratif 855, autorisation distincte d'appel réel non urgent, décisions #149/#150 (ordre migrations #147 puis #150), fournisseur/budget TTS. Analyse RingCentral antérieure conservée, non réactualisée. Projet NON TERMINÉ; aucun courriel de clôture.


## Reprise 11 — 8 décembre 2026, 06:48 EST (11:48 UTC)

### Synchronisation fraîche et état d'avancement
- Main exact confirmé par GitHub : `5e22be45474601a549515d5aee5576343612747e` (merge #148). PR heads exactes : #147 `edba1afb15c15e3deb6af243e44aa42607ef4a5d`; #149 `b1dfbce4117483b219d3eba4bd11d3e9cf7e7085`; #150 `6aeaa9d684f5d51da3e20ca35c02d41f2f73c5f8`; #151 `79b2e29585c04d1b7e9a8528e5ad96b0d5177aa8`; #152 `bf92554cc8d409366af83eab39bf7ff4209eab18`.
- Les heads n'ont pas changé depuis la synchro demandée. Les preuves CI/build déjà acquises sur #147/#149/#151/#152 n'ont pas été rejouées.
- Actions récentes lues (30 derniers runs) : le run le plus récent est Auto deploy MIMT website #48039755287 à 10:26:42Z / 05:26 EST, conclusion `skipped`; ses jobs `confirm-website` et `release-candidate` sont `skipped`. Le run manuel release SHA #48035494417 reste le seul dispatch sur main et a échoué. Aucun run plus récent de vérification SHA n'apparaît dans les résultats Actions.
- Issue #128 reste OPEN. Aucun commentaire ou signal owner après le commentaire de reprise 10 #7515411582 n'a été observé. Le corps de l'issue décrit toujours le Coolify 401 antérieur et les gestes admin.
- PR #129 est bien fusionnée (merge commit `8c48b24810694dbd8ef0e2e9e210f3c39fc18e1b`); elle fournit le vérificateur read-only mais ne donne aucun accès de déploiement.

### Source propriétaire Drive relue
- Document maître d'hébergement « 2026-11-04 — TAKATAK hosting (MochaHost → Coolify) — MAIN FILE — OWNER and CLAUDE actions », modifié le 8 décembre à 07:37 UTC (02:37 EST), relu en entier sur les sections MIMT, O-14, O-17, O-19 et C-11. Pas d'entrée de réalisation récente sur les gestes MIMT.
- Le document confirme: mimt.ca/app.mimt.ca sur Coolify vps1 (mimt-web/mimt-app), API sur vps1 avec auto-deploy OFF intentionnellement; O-14 exige approbation explicite de publication et une clé Resend valide `EMAIL_API_KEY`; C-11 attend O-14.
- O-19 demande que le propriétaire utilise Coolify directement ou fournisse un nouveau jeton API Coolify de courte durée pour les étapes autorisées de l'agent; l'ancien jeton ne fonctionne plus. Le registre recommande de faire tourner le jeton après utilisation.
- Issue #128 donne la séquence détaillée: vérifier ressources `mimtcaapp` et `mimt-web` sur vps1, dépôt/branche main et capacité disque/inodes/CPU; générer un nouveau jeton avec permissions de lecture + déploiement; remplacer le secret GitHub Actions `COOLIFY_TOKEN`; confirmer noms/config `COOLIFY_URL`, `COOLIFY_API_UUID`, `COOLIFY_WEB_UUID` sans révéler leurs valeurs. Ne pas réessayer l'ancien jeton 401 et ne jamais poster un secret.

### Décision de portée — blocage propriétaire non contournable
- La prochaine action prescrite est une action de compte/secret et approbation réservée à Matt/administrateur. Les outils connectés de cette session ne fournissent pas d'action Coolify autorisée pour réparer l'accès ou remplacer GitHub Secrets; l'agent n'a ni preuve d'accès ni mandat pour accomplir une action owner à sa place.
- Aucun nouveau déploiement, aucun appel à Coolify, aucun changement de secret, aucune fusion, aucune modification de ressource ou de volume, aucun appel téléphonique, aucun paiement.
- **Ne pas déployer l'API** tant que Matt n'a pas explicitement donné O-14, confirmé `EMAIL_API_KEY` valide dans Coolify et validé rollback/contrats/CI du SHA courant. Ne pas modifier le secret GitHub soi-même.
- L'API reste auto-deploy OFF (O-14/C-11). La vitrine/app ne sont pas déclarées à jour tant que les manifestes exacts n'ont pas été vérifiés.
- La preuve LIVE précédente reste le run [#48035494417](https://github.com/takatakca/mimtcaapp/actions/runs/48035494417): sur main `5e22be45`, les trois surfaces ont servi le build `f906bc80` (mimt.ca/app.mimt.ca manifestes complets et API readyz préfixe). Aucun run plus récent ne permet d'affirmer que cette situation a changé. Formulation d'état: **dernier SHA observé stale sur 3/3; état postérieur non vérifié**.
- Après le geste owner, relancer « Verify MIMT live release SHAs » sur main courant. Critère: les deux manifestes complets égalent le SHA main; `api.mimt.ca/readyz` a le préfixe des 12 premiers caractères et `ok=true, db=up, schema=current, twilio=true, stripe=true`. Vérifier aussi POST Twilio non signé 403 et MIMT Connect sans clé 401 uniquement après que le run de version et les prérequis soient verts.

### Séquence suivante (ne pas la devancer)
1. Matt/admin: réparer l'accès Coolify, vérifier capacité et ressources, émettre un jeton de courte durée avec lecture + déploiement, remplacer `COOLIFY_TOKEN` dans GitHub Secrets, garder la valeur privée.
2. Matt: autoriser les publications du site/app selon sa décision; autoriser explicitement API O-14 et fournir/configurer `EMAIL_API_KEY` dans Coolify avant toute publication API. Le déploiement de l'API reste manuel.
3. Après publication autorisée: relancer le vérificateur des trois SHA et examiner les diagnostics de santé complets.
4. Ensuite seulement: diagnostic administratif DID 855 par Matt (session admin), sans appel; l'appel non urgent réel requiert une autorisation distincte explicite et consentement documenté; aucun test 9-1-1.
5. Après les contrôles de production et le bon ordre des migrations: décisions de Matt sur merge #149 et #150; #150 ne dispose toujours pas de CI distante exacte et son ordre de migration 0038 dépend de l'intégration autorisée de #147 (0037).
6. AI Voice #152: décision Matt sur TTS dynamique vs assets pré-générés vs hybride, fournisseur/région/licence/voix et budget mensuel/prix unitaire; aucune dépense ni secret fournisseur avant accord.

### Résultat et relève
- Travail de cette reprise: relire notes GitHub + Drive; vérifier main, cinq PR, Actions récentes, issue #128, PR #129, document d'hébergement et décision O-14/O-19/C-11; confirmer qu'aucun geste owner n'est consigné; préparer les étapes exactes et consigner la relève.
- Projet **NOT FINISHED**. Aucun courriel « TERMINÉ — MIMT » envoyé.
- Prochain geste attendu de Matt: confirmer que l'accès Coolify a été réparé et que le secret `COOLIFY_TOKEN` a été remplacé; préciser séparément s'il autorise la publication de l'API (O-14). Ne jamais demander ni afficher la valeur du jeton.


## Reprise 10 — 8 décembre 2026, 06:25 EST (11:25 UTC)

Source de synchro confirmée : main `5e22be45474601a549515d5aee5576343612747e`. PR heads #147/#149/#150/#151/#152 revérifiées : identiques à la synchro Matt. Travaux déjà certifiés #147, #149, #151, #152 non rejoués.

### Preuve LIVE — échec exact des trois surfaces
- Workflow officiel actif `.github/workflows/verify-live-shas.yml` (workflow id 443004393), présent sur main depuis la fusion de #129. Il est manuel `workflow_dispatch`, read-only, sans secret, sans déploiement et sans appel.
- Run GitHub Actions **48035494417**, déclenché le 8 décembre à 10:02:11 UTC (05:02 EST), main exact `5e22be45474601a549515d5aee5576343612747e`, terminé FAILURE. Le job `inspect` a réussi le garde-fou branche main + SHA actuel, puis l'étape de vérification a fait les 3 GET publics.
- Résultats issus des logs du runner GitHub:
  - `mimt.ca/mimt-release.json` = `f906bc8022c4724d6b4792578f11a6c675c7f3c6` — FAIL stale deployment.
  - `app.mimt.ca/mimt-release.json` = `f906bc8022c4724d6b4792578f11a6c675c7f3c6` — FAIL stale deployment.
  - `api.mimt.ca/readyz` build.commit = `f906bc8022c4` — FAIL stale deployment.
- Run [48035494417](https://github.com/takatakca/mimtcaapp/actions/runs/48035494417). Il prouve que les trois surfaces servaient le build f906bc80 au moment de l'exécution. Le vérificateur arrête l'analyse API sur le SHA stale avant d'évaluer la santé DB/schema/Twilio/Stripe; ne pas conclure ces états depuis ce run.
- Runs Auto deploy MIMT website postérieurs sur main 5e22be45: #48039755287 et #48029451710; jobs confirm-website et release-candidate sont `skipped`. Ils ne certifient aucun nouveau manifeste.
- À 06:25 EST, le runtime container et les ouvertures HTTP des 4 URL ont échoué en résolution DNS / URL inaccessible. Aucun nouveau workflow dispatch n'a été lancé depuis cette session : les outils GitHub disponibles sont GET-only et ne proposent pas l'action dispatch. Pas de preuve fraîche après 05:02 EST. État : **3 SHA confirmés stale au dernier run; état actuel à rééchantillonner après geste owner**.
- Issue #128 reste OPEN, mise à jour le 6 décembre seulement; le commentaire 7515411582 ajoute la preuve #480354 et le geste owner. Ne pas toucher à Coolify, secret, volumes ou API.

### Prochaine action production — propriétaire
1. Administrateur confirme ressources Coolify/vps1, capacité et token API neuf avec droits lecture + déploiement; remplace le secret GitHub `COOLIFY_TOKEN` sans révéler la valeur.
2. Matt autorise explicitement les publications. API auto-deploy reste désactivé (O-14/C-11); ne pas publier l'API sans l'autorisation O-14, Resend EMAIL_API_KEY valide et préparation rollback/contrats.
3. Après publication approuvée, lancer manuellement le workflow « Verify MIMT live release SHAs » sur main courant. Critères: les 2 manifestes complets = SHA main; API readyz.build.commit = 12 premiers caractères et `ok=true, db=up, schema=current, twilio=true, stripe=true`.
4. Diagnostic administratif DID 855 via session admin (owner only), `issues: []`; l'appel réel non urgent exige encore autorisation explicite distincte. Aucun test 9-1-1.

### PR #150 — revue statique additionnelle, sans certification CI
- Head exact `6aeaa9d684f5d51da3e20ca35c02d41f2f73c5f8`, OPEN, diverged 3 ahead / 2 behind, mergeable=false. Aucun workflow ni status check distant sur ce SHA.
- Lecture de migration 0038, repo PostgreSQL, service, routes, moteur PBX et tests : les choix restent limités aux numéros détenus; préférence membre prioritaire; fallback principal détenu/null; routes admin protégées; vérification business des numéros et horaires; tests couvrent rôles, cross-business, horaires et invariant détenu/null. Aucun défaut fonctionnel confirmé dans la revue statique.
- Corrections recommandées en commentaire PR #150 (comment id 7515390180): les commentaires de tests citent encore migration 0037 au lieu de 0038; envisager FK composite pour l'appartenance de l'horaire au business en défense en profondeur (la route API valide déjà le périmètre). Ne pas modifier la branche sans coordonner son agent; aucun merge/rebase avant Matt et #147.
- 1058 tests PostgreSQL annoncés dans le corps PR sont locaux, pas une CI distante. La certification reste NOT DONE.

### État des autres PR — reprise sans rejouer les preuves
- #147 edba1afb : 4 workflows PASS (CI, PG, backup synthétique, Android/iOS); #147 autre agent. Restauration réelle SKIPPED.
- #149 b1dfbce4 : tête documentaire; builds 4/4 sur code parent b64e7df4; artefacts debug/test non signés; 5 ahead / 2 behind, mergeable=false. Décision Matt.
- #151 79b2e295 : CI + PostgreSQL PASS sur tête exacte; brouillon.
- #152 bf92554c : CI PASS; un fichier de conception TTS; fournisseur et budget Matt.
- Aucun nouveau run de ces validations déclenché.

### Owner gates / résultat
- Diagnostic administratif 855 : Matt.
- Appel réel : autorisation Matt, non reçue.
- Merge #149/#150 : décision Matt.
- Fournisseur + budget TTS : décision Matt.
- Publication API : O-14, approbation Matt et clé Resend valide.
- Aucun merge, déploiement, appel réel ou courriel « TERMINÉ — MIMT ». Projet **NOT FINISHED**.
- Commentaire ajouté à issue #128 : 7515411582. Commentaire de revue statique #150 : 7515390180.



## Reprise 9 — 8 décembre 2026, 06:05 EST (11:05 UTC)

Source de synchro demandée par Matt: main `5e22be45474601a549515d5aee5576343612747e`.

### PR #147 — audio library / FIFO ring queue
- OPEN/DRAFT, head `edba1afb15c15e3deb6af243e44aa42607ef4a5d`, base main `5e22be45474601a549515d5aee5576343612747e`, mergeable=true. Compare branche contre main: diverged, 140 ahead / 2 behind, merge-base f906bc80. Ne pas modifier, un autre agent est propriétaire de la branche.
- Runs sur la tête exacte: CI `48028906702` PASS (check + e2e); PostgreSQL `48028906242` PASS (postgres-schema + repo-contract-tests); backup drill `48028906256` PASS (synthetic dump, real restore SKIPPED); mobile `48028906457` PASS (Android + iOS Simulator). Artifacts `16153858517` Android et `16154992613` iOS non expirés. Les jobs Android/iOS terminés/success. PR body ancien note les jobs mobiles « en cours »; les jobs sont maintenant PASS.
- Fonctionnalités décrites: bibliothèque audio privée tenant-scoped, upload MP3/WAV, URLs signées, sélection IVR, FIFO Enqueue/Dial Queue, callback, DTMF 0, overflow et prompt bilingue. Limites restantes: vrai restore, live release SHA, appels réels, règles file pleine/horaires analytics, tests de charge et validation opérateur. Aucun merge/deploy.

### PR #149 — Amazon/Huawei
- OPEN, non fusionnée, head documentaire `b1dfbce4117483b219d3eba4bd11d3e9cf7e7085`; base f906bc80 (PR base main), compare contre main diverged 5 ahead / 2 behind, mergeable=false. `b1dfbce4` n'ajoute que la documentation état magasins.
- Le code parent `b64e7df4594df3ed87b78afb23607667b24d9201` est certifié par run `48017763441` 4/4 jobs: Android test APK, iOS Simulator, Amazon companion smoke, Huawei companion smoke. Artefacts non expirés: `16148263716` Android, `16150185571` iOS Simulator, `16148792658` Amazon debug, `16148837236` Huawei debug; tous expirent 7 janvier 2027. Ce sont debug/test, non signés magasin. Aucun build signé, appareil physique, compte dev ou soumission. Aucun run pour la tête documentaire exacte b1dfbce4. Le corps de PR indique encore « aucun APK construit », contredit par la note de documentation et les artefacts; commentaires ajoutés.
- Aucun merge sans Matt. Après autorisation: retarget/synchroniser main 5e22be45, recertifier la tête exacte et vérifier la CI mobile; pas de publication magasin avant les gestes owner.

### PR #150 — identité d'appel par membre
- OPEN, non fusionnée, head `6aeaa9d684f5d51da3e20ca35c02d41f2f73c5f8`, base main `5e22be45`, diverged 3 ahead / 2 behind, mergeable=false, merge-base f906bc80. Migration `0038_member_caller_identity.sql` présente; migration 0037 supprimée de cette branche pour éviter collision avec #147 `0037_ring_group_queue`.
- Aucun workflow PR/push et aucun combined status associé à la tête exacte 6aeaa9d6. 1058 tests PostgreSQL mentionnés sont locaux seulement. Pas d'appel Twilio réel/CNAM ni de vérification second numéro. Ordre final après #147: 0035, 0036, 0037 ring_group_queue, 0038 member_caller_identity. Ne pas merge/rebase avant approbation Matt et intégration #147.

### PR #151 — pending deletion / OIDC
- OPEN/DRAFT, head exact `79b2e29585c04d1b7e9a8528e5ad96b0d5177aa8`, base main `5e22be45`, 5 commits ahead / 0 behind, mergeable=true. 2 fichiers: `apps/api/src/routes/auth.ts`, `apps/api/test/auth.test.ts`.
- CI `48017300459` PASS (check + e2e); PostgreSQL `48017300571` PASS (repo-contract-tests + postgres-schema). Test additions: pending_deletion refus TAKATAK et Google, nonce mismatch, jti replay, redirect allowlist, workspace binding immuable, S2S handoff audience/lifetime/one-time. Aucun IdP live, aucun deploy. Corps PR dit encore CI pending; commentaire correctif ajouté.

### PR #152 — AI Voice TTS
- OPEN/DRAFT, head `bf92554cc8d409366af83eab39bf7ff4209eab18`, base main `5e22be45`, 1 ahead / 0 behind, mergeable=true. Un fichier doc `docs/MIMT-VOICE-TTS-DESIGN.md`, 80 lignes. CI `48039395754` PASS (check + e2e).
- Plan d'implémentation détaillé ajouté en commentaire PR: Phase 0 décisions owner; Phase 1 port `TtsProvider`; Phase 2 génération asynchrone/tenant-scoped, validation et stockage avec idempotence/budget/usage; Phase 3 UI AudioLibrary preview + activation manuelle; Phase 4 tests multi-tenant, quota, consentement, failure modes, CI/PG/E2E/backup. Ne pas créer de provider/secret, générer de l'audio ou engager de coûts sans décision de Matt.
- Choix owner: TTS dynamique vs asset audio stocké vs les deux; fournisseur/région/licence; voix fr-CA et confirmation de la disponibilité en-CA; consentement/résidence/rétention; budget mensuel et prix par génération.

### Production LIVE — recertification non obtenue
- Uptime workflow run `48019507470` sur main `5e22be45` terminé success; log `scripts/monitor/uptime.sh` dit `UP mimt.ca`, `UP app.mimt.ca`, `UP api.mimt.ca`, services down 0 à `2026-12-08T08:26:06–08:26:08Z` (03:26 EST). Ce run est environ 2h39 avant la demande de 06:05 EST et vérifie uniquement la disponibilité, pas les SHA release ni les états /readyz, DB, schéma, Twilio/Stripe.
- Contrôles GET directs tentés depuis web et runtime container: `https://mimt.ca/mimt-release.json`, `https://app.mimt.ca/mimt-release.json`, `https://api.mimt.ca/healthz`, `https://api.mimt.ca/readyz`. Web tool inaccessible et runtime DNS `Temporary failure in name resolution`. Browser connector unavailable without originating browser context. Donc on ne peut pas certifier le SHA live ni même répéter le statut UP à 06:05 EST. Ne pas prétendre panne, mais état LIVE SHA = NOT RECERTIFIED.
- Aucune action de déploiement ni de workflow manuel déclenchée. Prochaine étape: exécuter le contrôle release SHA (`mimt-release.json` sur site/app et `/healthz` + `/readyz` sur API) depuis un environnement DNS/réseau fonctionnel ou par opérateur, comparer au main `5e22be45`, vérifier DB/schema/Twilio/Stripe; n'appeler aucune route qui déclenche une téléphonie.

### Owner gates et état global
- Diagnostic administratif du DID 855: geste Matt seulement; état antérieur issues[] vide ne remplace pas une lecture live actuelle. Appel réel non urgent: aucune autorisation reçue, aucun appel fait.
- Décision Matt requise avant merge #149/#150; #147 est à l'autre agent. Fournisseur + budget TTS = Matt. Publication API O-14/Coolify et Twilio Branded Calling O-16 restent owner gates.
- Aucun merge, déploiement, appel réel ou courriel TERMINÉ. MIMT reste NOT FINISHED.

### Notes de suivi
- Commentaires d'audit indépendants ajoutés sur PR #147, #149, #150, #151, #152 (comment IDs 7514968138, 7514968888, 7514969573, 7514970472, 7514971288).
- Aucun email « TERMINÉ — MIMT » envoyé.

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
