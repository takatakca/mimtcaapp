# MIMT — File des tâches exécutables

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
| ACT-STORE | blocked: comptes/secrets; Android run 40080169700 | Quatre secrets de signature + comptes Apple/Expo/Play, produits et tests réels; inventaire dans MIMT-ACTIVATION.md |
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
| AUTH-01 | P0 | pending | Vérifier end-to-end l'OIDC TAKATAK (PKCE, JWKS, consentement et entitlements), la sécurité multi-locataires et la révocation. |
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
