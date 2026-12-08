# MIMT — Déploiement et preuve de publication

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
