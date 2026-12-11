## Reprise MIMT — recontrôle du 11 décembre 2026 ~18:24 UTC

**Verdict : NON FINALISÉ à 100 %.** Aucun changement de production, d'API, de base, de secrets ou de configuration n'a été fait.

### État vérifié
- `main` = `399ba960709a3f8726832aeac46a4b8e676fe619`; comparaison avec `d55a45b9c839444215caf0e8df6fa62d918d4e0e` : exactement 1 commit en avance / 0 derrière, un seul fichier `docs/AGENT_HANDOFF.md`, +3 lignes / 0 suppression. Aucun changement de code applicatif ou migration.
- CI main [run #48846201005](https://github.com/takatakca/mimtcaapp/actions/runs/48846201005) = **SUCCESS** sur le SHA exact `399ba960709a3f8726832aeac46a4b8e676fe619`; jobs `check` et `e2e` SUCCESS (typecheck, tests, builds Web/Webphone, contrôles de sécurité et scénarios E2E).
- Auto deploy website [run #48846679836](https://github.com/takatakca/mimtcaapp/actions/runs/48846679836) : **IN_PROGRESS** après mise en file, SHA `399ba960709a3f8726832aeac46a4b8e676fe619`; pas encore de réussite de publication constatée.
- Dernière vérification complète trois surfaces [run #48822480361](https://github.com/takatakca/mimtcaapp/actions/runs/48822480361) : PASS 3/3 sur `db71336b803236ad261bd8c1c404d99d56f6de66`, antérieure à `main` actuel. Elle avait prouvé les deux manifestes web et `api.mimt.ca/readyz` ainsi que `/healthz`, mais ne certifie pas le SHA `399ba960709a3f8726832aeac46a4b8e676fe619`.
- Aucun nouveau run « Verify MIMT live release SHAs » depuis #74. Les ouvertures directes des 4 URL publiques (`mimt.ca/mimt-release.json`, `app.mimt.ca/mimt-release.json`, `api.mimt.ca/readyz`, `api.mimt.ca/healthz`) sont « non accessibles » dans le lecteur Web de cette session; cela ne permet pas de conclure à une panne publique.
- PR #189 reste OPEN/DRAFT, tête `268ee99d427fceaa68837ceb62a8d0b766c6c98f`, base `d55a45b9...`; CI #718 / [48838895028](https://github.com/takatakca/mimtcaapp/actions/runs/48838895028) SUCCESS et builds mobiles #202 / [48838895852](https://github.com/takatakca/mimtcaapp/actions/runs/48838895852) SUCCESS 4/4 (Android, iOS Simulator, Amazon, Huawei), mais builds test/debug seulement — pas de signing/store ni QA physique.
- PR documentaire #190 reste OPEN/DRAFT; base retargetée sur `399ba960709a3f8726832aeac46a4b8e676fe619`. Sa CI antérieure #720 / [48843274004](https://github.com/takatakca/mimtcaapp/actions/runs/48843274004) SUCCESS; après résolution du chevauchement documentaire, nouvelle CI exacte requise.
- Issue #128 reste OPEN. Elle conserve le blocage historique HTTP 401 comme élément historique, mais le dernier déploiement du site et les preuves récentes doivent être distingués de ce constat ancien.

### Google Drive
Recherche actuelle du connecteur : `DISABLED_BY_ADMIN`, politique `NOT_AVAILABLE`, `installed=false`. Aucun outil d'écriture Drive accessible. **Aucune note Drive modifiée, aucune synchronisation effectuée ou revendiquée.**

### Prochaine action propriétaire / opérateur
1. Lire le résultat et le log du déploiement automatique déjà en cours #48846679836; ne pas lancer de deuxième déploiement depuis cette reprise.
2. Lancer manuellement dans GitHub Actions le workflow GET-only **Verify MIMT live release SHAs** sur le `main` exact `399ba960709a3f8726832aeac46a4b8e676fe619`; il vérifie les manifestes web/app, `/readyz` et `/healthz`. Cette session ne possède pas d'action de dispatch GitHub et le lecteur Web ne peut pas ouvrir ces routes.
3. Si un SHA diffère, inspecter la ressource Coolify existante **en lecture seule** : webhook GitHub, file/queue et logs de build, `SOURCE_COMMIT`, digest de l'image active, healthcheck et proxy. Diagnostiquer avant toute mutation.
4. Dans Coolify, contrôler en privé `EMAIL_PROVIDER=smtp` et la présence de `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`; ne jamais partager les valeurs. Aucun courriel de test/envoi.
5. Les autres gates restent propriétaire/opérateur : Twilio callbacks/Verify/diagnostic admin, liaison BesoinAvocat, un appel non urgent seulement après autorisation explicite et six preuves corrélées, jeton sous-compte/cadence/marge, Firebase/APNs/HMS/ADM, QA appareils réels, signatures et comptes stores, restauration d'une vraie sauvegarde hors-hôte, revue FR/EN/ES, Loi 25/ÉFVP, CRTC et intégrité 9-1-1.

### Actions de cette reprise
Notes GitHub réconciliées sur une branche documentaire/PR DRAFT; pas de merge, pas de dispatch d'action, pas de déploiement, pas de secret, pas d'appel, pas de paiement, pas d'email, pas d'approbation ou partage de données personnelles.

---

## Correction de relève — 11 décembre 2026 (plus récent que la fiche historique ci-dessous)

La phrase historique « api.mimt.ca — auto-deploy off on purpose (O-14/C-11) » n'est **pas une preuve du comportement actuel** : la vérification officielle #74 a observé l'API en ligne et à jour avec le main d'alors `db71336b...` (3/3 avec les deux sites). Le main courant `d55a45b9...` n'ajoute que des lignes de documentation à WORKLOG et AGENT_HANDOFF. Le déploiement #677 confirme ensuite `mimt.ca` sur `d55a45b9...`; la dernière preuve postérieure à ce SHA pour `app.mimt.ca` et `api.mimt.ca` manque. Ne pas réaffirmer « auto-deploy off » sans inspecter la configuration Coolify actuelle. Action opérateur : lancer le contrôle GET-only Verify MIMT live release SHAs sur le main exact; en cas d'écart, lire webhook/queue/build/SOURCE_COMMIT/digest/healthcheck/proxy avant toute mutation.

PR #187 et #188 sont déjà dans l'historique de main; la règle courante est SMTP uniquement, jamais Resend. O-14 doit désormais être lu comme contrôle propriétaire de configuration SMTP/API et d'autorisation pour toute future action de publication distincte, et non comme condition de merge de #187 déjà fusionnée. Vérifier seulement la présence de `EMAIL_PROVIDER=smtp` et des noms `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`, sans révéler les valeurs. **Aucun courriel de test, aucun envoi**, conformément à l'ordre du propriétaire.

Google Drive : état revérifié `DISABLED_BY_ADMIN`, installation `NOT_AVAILABLE`, `installed=false`; pas de synchronisation possible ni revendiquée.

---

# Reprise MIMT — état vérifié le 11 décembre 2026 (ChatGPT, reprise Chat)

**Verdict : NON FINALISÉ à 100 % — aucun changement de production effectué.** Cette note remplace les états antérieurs plus anciens lorsqu'ils contredisent les faits horodatés ci-dessous. Les changements de cette branche sont documentaires uniquement; aucune modification de `apps/`, migration, configuration Coolify, service public ou intégration fournisseur.

## Références vérifiées
- Dépôt : `takatakca/mimtcaapp`; `main` = `d55a45b9c839444215caf0e8df6fa62d918d4e0e`, parent `db71336b803236ad261bd8c1c404d99d56f6de66`.
- Compare GitHub `db71336b...d55a45b9` : 1 commit en avance / 0 derrière, exactement deux fichiers modifiés (`WORKLOG.md`, `docs/AGENT_HANDOFF.md`), 2 lignes ajoutées chacun, **aucun code applicatif ni migration**.
- CI main #717 / [run 48822802821](https://github.com/takatakca/mimtcaapp/actions/runs/48822802821) : SUCCESS, jobs `check` et `e2e` verts sur `d55a45b9c839444215caf0e8df6fa62d918d4e0e`.
- CI PostgreSQL #385 / [run 48815204330](https://github.com/takatakca/mimtcaapp/actions/runs/48815204330) : SUCCESS sur `db71336b...`; le main suivant est documentaire seulement.
- Uptime #205 / [run 48831368575](https://github.com/takatakca/mimtcaapp/actions/runs/48831368575) : SUCCESS sur `d55a45b9c839444215caf0e8df6fa62d918d4e0e`. C'est un contrôle disponibilité, **pas** une preuve de SHA publié.
- Déploiement du site #677 / [run 48823333033](https://github.com/takatakca/mimtcaapp/actions/runs/48823333033) : SUCCESS. Le log de `confirm-website` rapporte que `mimt.ca` servait encore `db71336b...` jusqu'à la tentative 104, puis `d55a45b9c839444215caf0e8df6fa62d918d4e0e` à la tentative 105; publication française confirmée à 16:47:22Z.
- Vérification complète des trois surfaces #74 / [run 48822480361](https://github.com/takatakca/mimtcaapp/actions/runs/48822480361) : PASS 3/3 sur `db71336b...` à 16:13:39Z; logs explicites : `mimt.ca` et `app.mimt.ca` = SHA complet `db71336b...`, `api.mimt.ca/readyz` = `db71336b8032`, `api.mimt.ca/healthz` = `ok`. Cette preuve est antérieure à `d55a45b9c839444215caf0e8df6fa62d918d4e0e`.
- PR #189 [fix(mobile): contain native push bridge failures](https://github.com/takatakca/mimtcaapp/pull/189) : OPEN / DRAFT, non fusionnée, tête `268ee99d427fceaa68837ceb62a8d0b766c6c98f`. CI #718 / [run 48838895028](https://github.com/takatakca/mimtcaapp/actions/runs/48838895028) SUCCESS; Mobile test builds #202 / [run 48838895852](https://github.com/takatakca/mimtcaapp/actions/runs/48838895852) SUCCESS : Android, iOS Simulator, Amazon et Huawei. Artéfacts de test/debug; aucun binaire signé/store ni QA sur appareils physiques prouvé. Laisser #189 en DRAFT jusqu'à revue/accord de l'auteur-propriétaire.
- PR ouverte au dernier relevé : #189 seulement. Ne pas fusionner, approuver, publier ou pousser sur `main` depuis cette reprise.

## Écart LIVE restant
La preuve #74 établit les trois surfaces sur `db71336b...`; le déploiement #677 établit ensuite **seulement le site `mimt.ca`** sur `d55a45b9c839444215caf0e8df6fa62d918d4e0e`. Il n'existe pas ici de preuve après ce commit pour les SHA de `app.mimt.ca` et `api.mimt.ca`. La réussite Uptime #205 ne remplace pas cette preuve de version. Le contrôle officiel `.github/workflows/verify-live-shas.yml` est `workflow_dispatch` uniquement, impose le SHA courant de `main`, et exécute des requêtes GET (manifestes des deux sites, `/readyz`, `/healthz`). Aucun outil disponible dans cette session ne permet de déclencher ce workflow; les requêtes directes depuis cet environnement échouent par résolution DNS, ce qui ne prouve pas une panne publique.

**Prochaine action exacte propriétaire/opérateur :** depuis GitHub Actions, lancer manuellement **Verify MIMT live release SHAs** sur `main` (SHA `d55a45b9c839444215caf0e8df6fa62d918d4e0e`) et consigner le journal des quatre GET. Si le contrôle échoue pour `app.mimt.ca` ou `api.mimt.ca`, ouvrir la ressource Coolify existante en lecture seule : webhook GitHub, queue/build, `SOURCE_COMMIT`, digest de l'image active, healthcheck et proxy. Diagnostiquer avant toute mutation; ne pas réutiliser un ancien jeton 401. Ne pas lancer de déploiement/réparation automatique depuis cette reprise.

## Bloqueurs propriétaires/opérateur — gestes précis
1. **Coolify / SMTP / O-14 :** sur l'app API MIMT, lire sans révéler de valeur si `EMAIL_PROVIDER=smtp` et si `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM` sont présents et valides. Si une valeur manque, le propriétaire l'ajoute via le coffre/console privé; ne jamais copier les valeurs dans GitHub ou le chat. La fusion #187/#188 est déjà constatée dans l'historique main; aucun courriel de test ne doit être envoyé sous l'ordre actuel « aucun email ». Faire trancher par Matt toute décision de publication/API future distincte.
2. **Twilio / ligne partenaire :** Matt/opérateur autorisé vérifie dans la console sécurisée les callbacks Voice et Status du numéro MIMT, l'état Verify et le diagnostic admin authentifié (`issues: []`). Ensuite seulement, obtenir une autorisation explicite pour un unique appel non urgent et consigner les six preuves corrélées du même appel (événements signés, réponses du portail, état final et débit). Aucun appel réel n'a été effectué ici; ne jamais composer 9-1-1.
3. **BesoinAvocat :** propriétaire configure/valide l'appartenance `BESOINAVOCAT_TEAM_MEMBERS`, le lien du membre et la synchronisation du groupe jusqu'à `publicLine: true`; l'état actuel doit être relu dans Coolify/console sécurisée.
4. **Modèle A et push :** propriétaire configure le jeton du sous-compte Twilio et décide cadence/marge; configure Firebase/FCM, APNs, HMS/ADM et modules natifs requis, puis vérifie la réception sur appareils réels. Builds debug CI ne valent pas QA physique.
5. **Stores :** propriétaire fournit/valide comptes, clés de signature et secrets dans les consoles dédiées, builds Android/iOS signés, comptes Amazon/Huawei et fiches/approbations; aucune soumission ni publication n'est faite.
6. **Résilience et conformité :** opérateur réalise une vraie restauration d'une sauvegarde de production hors hôte; responsable compétent révise les textes et processus FR/EN/ES, Loi 25/ÉFVP, CRTC, gestion des consentements et intégrité du 9-1-1. O-16 Branded Calling demeure conditionné au Trust Hub/Voice Integrity, au support fournisseur et aux autorisations/LOA requises.

## Google Drive
Recherche du connecteur le 11 décembre : `status=DISABLED_BY_ADMIN`, `installation_policy=NOT_AVAILABLE`, `installed=false`. Aucun outil Drive n'est disponible dans cette session. **Aucune note Drive modifiée ni synchronisation effectuée ou revendiquée.** L'administrateur de l'espace doit réactiver l'intégration avant qu'une écriture Drive soit possible.

## Actions de cette reprise
Lecture GitHub/CI/workflows et preuve LIVE uniquement; notes rédigées sur une branche documentaire et PR DRAFT. Aucun email, brouillon, appel, paiement, achat, changement de secret, de console, de service, de données, de config, de compte ou de permissions; aucun merge, approve, déploiement, redémarrage, publication magasin ou partage de données personnelles.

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

### O-14 · 🔧 OWNER · ⬜ TO DO — api.mimt.ca: verify SMTP config and production publication behavior
- SMTP-only code from PR #187 and RFC 2047 follow-up #188 are merged. In Coolify, verify privately that EMAIL_PROVIDER=smtp and SMTP_HOST/SMTP_PORT/SMTP_SECURE/SMTP_USER/SMTP_PASSWORD/EMAIL_FROM are present; never copy values into GitHub or chat.
- Do not configure Resend. SMTP credentials stay private.
- Do not rely on this older checklist's former “API auto-deploy off” assumption: recent release evidence showed the API following main. Verify the actual Coolify webhook/deploy setting read-only before any future production-changing merge or deploy.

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
