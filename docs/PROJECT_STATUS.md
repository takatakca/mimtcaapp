# MIMT — État vérifié du projet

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

## 5 décembre 2026, 20 h 27 HNE — P0 production bloquée; contrôle reproductible des versions

**Source vérifiée :** `takatakca/mimtcaapp`, `main` **`8481cacc2773f5833d19b232280d5d4c5addf1a4`**, PR #127 fusionnée (test chiffré affilié non probabiliste), PR #126 fusionnée (finalisation financière atomique). Actions [CI #47576048856](https://github.com/takatakca/mimtcaapp/actions/runs/47576048856) et [PostgreSQL #47576048857](https://github.com/takatakca/mimtcaapp/actions/runs/47576048857) `completed/success`. Aucune PR ouverte au début de cette reprise.

**Déploiement refusé/non confirmé :** [API Deploy #47590858954](https://github.com/takatakca/mimtcaapp/actions/runs/47590858954) : POST Coolify `/api/v1/deploy` → **HTTP 401**, donc aucune publication certifiée. [Web Auto deploy #47576235562](https://github.com/takatakca/mimtcaapp/actions/runs/47576235562) : **120/120 manifestes** ont indiqué `6aa4cc758591627e54deb42244b792a7663bc0ac`, pas le `8481cacc` attendu. Les trois URL ne sont pas résolues depuis le runtime ChatGPT de cette session (résolution DNS locale), sans que cela signifie une panne extérieure. Un `/readyz` sain avec un vieux SHA ne prouve pas un déploiement.

**Dépendance administrative tracée :** [issue #128](https://github.com/takatakca/mimtcaapp/issues/128). Propriétaire/administrateur Coolify : vérifier la capacité du VPS et les ressources MIMT; créer/autoriser un nouveau jeton API Coolify (lecture + déploiement); remplacer uniquement le secret privé GitHub Actions **`COOLIFY_TOKEN`**. Le jeton ne doit pas être exposé. Ne pas supprimer de volumes, de données ni de sauvegardes; ne pas réessayer le même jeton 401 en boucle.

**Tâche de code distincte en branche :** `agent/verify-live-surface-shas-20261205`, non fusionnée. `scripts/deploy/verify-live-surfaces.mjs` compare les manifestes complets de `mimt.ca` et `app.mimt.ca`, puis le préfixe SHA de `api.mimt.ca/readyz` avec `main`, et exige base, schéma, Twilio, Stripe prêts. Trois GET non mutateurs, pas de client ni fournisseur contacté pour une action réelle; aucune donnée sensible affichée. `scripts/deploy/verify-live-surfaces.test.mjs` : **8 tests hermétiques** (8/8 exécutés localement sur Node, CI exacte à vérifier). `.github/workflows/verify-live-shas.yml` : contrôle manuel `main` courant uniquement, sans secret ni déploiement. `.github/workflows/ci.yml` exécute les tests. WORKLOG et les cinq documents de relève sont actualisés. **Commits poussés branche** : `49b5e1a0df4d38403d1057f58cce29c4809457af` (claim), `bc9dc965d5b310e5866909707fc3783cf6b12f7a` (script), `7bd82945da71c7ccf40c1ce438f3250d3fb1af8d` (tests), `c3b5392ce7f0f5a4a8e229ef1012a18ffe6d2fbb` (CI/workflow). Lire la PR et son dernier SHA après documentation.

**Prochaine action exacte :** vérifier CI de la PR, la laisser non fusionnée tant que `main` est derrière en production; réparer `COOLIFY_TOKEN` par le propriétaire, déployer `main` vert, comparer les 3 SHA publics puis diagnostiquer `+18553286228` avec session admin (issues vides), contrat/consentement BesoinAvocat, **un appel consenti non urgent** et réception signée des événements `call.ringing`, `call.answered`, `call.completed` avec rapprochement du débit. Pas de test 9-1-1, de secret, de changement AdMob TODO(launch) ni de PR #77/#81.


---


## 5 décembre 2026, 22:12 UTC — Code intégré, publication à vérifier

La finalisation atomique et la reprise équitable des appels sont dans `main` **d7fed35d** (#126 après #125), arbre identique au candidat validé par 956 tests PostgreSQL réels. Le push PG initial (run 47574938731) a955 réussites / 1 échec : faux positif du test affilié interdisant `555` dans un ciphertext aléatoire. Sa relance et la correction isolée `fix/affiliate-cipher-assertion-20261205` sont suivies séparément; l'échec initial n'est pas effacé.

Le test corrigé vérifie l'enveloppe chiffrée, les valeurs complètes absentes en clair et les six champs exacts après déchiffrement authentifié; les tests existants des nonces et de l'authenticité restent actifs. Aucun comportement métier changé. Production lue à 22:09 UTC : site/app/API **6aa4cc75**, donc d7 non encore attesté live. La réception d'un appel réel et le rapprochement des crédits restent à vérifier.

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
