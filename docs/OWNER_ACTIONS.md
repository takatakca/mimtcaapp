# MIMT — approbations et inspection opérateur — 14 décembre 2026

- PR #210 : approuver ou refuser HEAD d855771ffb48b663700c4ef73db0f9f89e88b46a; CI #49236108071 2/2. Copie FR/EN conditionnelle et SEO Montréal. Fusion sur main déclenche CI puis le workflow auto-deploy-website.yml qui peut récupérer/publier mimt-web.
- PR #211 : approuver ou refuser HEAD 0c0a9364bd494893f25a384d5f1c50634ee63b3c; CI #49232319733 2/2. Verifier strict HTTP 200 GET-only. La fusion peut aussi déclencher le workflow web via le CI push.
- Aucune revue enregistrée pour #210/#211; ils restent DRAFT. Aucune autorisation de merge ou deploy donnée.
- PR #207 : HEAD 3635d2a909f9448f409872625773294b33f56681, run exact-head #49241707903 pending. Empilée sur #206 (base SHA 5ddbb620); ne pas merger avant #206 et retarget/rebase.
- Coolify : workflow MIMT hosting status (read only), manuel sur main. Confirmer env/UUIDs en privé, cible exacte, trois derniers déploiements, source SHA, image digest actif, queue, logs expurgés, proxy/TLS, VPS1, DB/schema, backup off-host. Le workflow ne fournit que status/revision/source labels; pas de logs ni digest. Pas de restart/deploy/rollback.
- Production public : site 685b527c stale, app d9d07801 stale, API 503; auto-deploy #49197494719 failure après 120 essais et timeout Coolify; #49232821540 skipped.
- Benchmark : voir doc de paquet propriétaire. Aucun changement prix/catalogue.
- inntime.ca explicitement hors périmètre et non touché.

## MIMT — fleet pass demandé 14 décembre 2026, 02:25 HNE; preuves jusqu'à 08:10 UTC / 03:10 HNE

VERDICT : NON TERMINÉ / NO-GO 100 % LIVE. Main reste 1cbdef3902c1a21004d92962f4171579007b37c4; CI push #49197169785 SUCCESS 2/2.

PUBLIC EXACT-SHA (GET, cache-busting) : mimt.ca manifest = 685b527c2862afc380aedd8150d92b33f2a5b00a (stale); app.mimt.ca manifest = d9d078014527aa9c1ac0c159c63fc2882ea6e62c (stale); api.mimt.ca/healthz et /readyz = HTTP 503. 0/3 surfaces certifiées. Auto deploy #49197494719 : candidate PASS, confirmation website FAIL après 120 tentatives; recovery Coolify API timeout 18 s, COOLIFY_WEB_UUID vide dans ce job, aucun code HTTP reçu. #49232821540 SKIPPED. Uptime workflow active */10; dernier run visible #49214880197 (site/app UP, API 3×503), aucun schedule plus récent visible; cause inconnue.

PR #207 — contrôles négatifs accessibilité renforcés dans la branche existante fix/mimt-city-activation-seo-a11y-20261214. HEAD actuel 3635d2a909f9448f409872625773294b33f56681; base docs/mimt-p0-live-handoff-20261214-gpt62, base SHA 5ddbb620. PR OPEN/DRAFT et empilée sur #206; pas de merge. Helper apps/web/scripts/accessibility-contract.mjs + déclaration .d.mts; tests apps/web/test/accessibility-contract.test.ts; verify-out.mjs consomme le helper. Contrôles négatifs : faux skip-link séparé de l'ancre, id main et tabindex répartis sur deux éléments, id dupliqué, focus uniquement sur composant, outline none, reduced-motion limité à un composant ou transition absente, focus uniquement dans un media conditionnel. Fixture minifiée accepte *, ::before et ::after équivalents.

Historique CI PR #207 : #49240154833 typecheck échoué (déclaration .d.mts absente, puis corrigée); #49240313161 test module syntax failure, corrigé; #49240592029 parser reduced-motion positif échoué, corrigé; #49241127279 build échoué parce que le minifier normalise les sélecteurs pseudo-éléments, corrigé dans le HEAD 3635d2. Run exact-head courant #49241707903 PENDING au dernier readback. Aucun PASS n'est revendiqué pour ce HEAD; attendre CI final.

Exact-head CI PRs : #204 HEAD 03ebdeb6 CI #49212846529 SUCCESS 2/2; mobile #49212846538 SUCCESS 15 jobs, publication Android test SKIPPED; #206 HEAD 5ddbb620 CI #49221791880 SUCCESS 2/2; #208 HEAD ee8afcab CI #49223579221 SUCCESS 2/2 + PostgreSQL #49223579318 SUCCESS 2/2; #209 HEAD 4d522e00 CI #49225234969 SUCCESS 2/2; #210 HEAD d855771f CI #49236108071 SUCCESS 2/2; #211 HEAD 0c0a9364 CI #49232319733 SUCCESS 2/2. Tous OPEN/DRAFT. #204 : les 14 recherches invitées 514/438 étaient unavailable, pas preuve de stock vide ni d'inventaire live.

PAQUETS PROPRIÉTAIRE : #210 (d855771ffb48b663700c4ef73db0f9f89e88b46a) copie FR/EN de maintien conditionnel et metadata Montréal, CI 2/2; #211 (0c0a9364bd494893f25a384d5f1c50634ee63b3c) exige HTTP 200 exact sur les 4 sondes, CI 2/2. Aucune revue enregistrée. La fusion de l'un ou l'autre sur main déclenche le CI push; si succès, auto-deploy-website.yml s'exécute et peut tenter une récupération/build Coolify mimt-web. L'approbation doit couvrir explicitement cet effet potentiel. Aucun merge/déploiement demandé ou effectué.

COOLIFY READ-ONLY : workflow actif .github/workflows/mimt-host-status.yml, workflow_dispatch main seulement; script host-status.mjs effectue uniquement GET, redirect:error, timeout 18 s et retourne seulement états/revision labels/source push-api pour les trois derniers déploiements. Il ne donne pas le digest actif, les logs, le proxy, la DB ou les backups. Checklist détaillée créée : docs/MIMT-FLEET-APPROVAL-COOLIFY-COMPETITOR-2026-12-14.md. Opérateur autorisé doit confirmer mimt-web/app/api, dépôt/branche/domaine exacts, VPS1, SHA build/image digest, 3 derniers déploiements/queue, erreurs expurgées, proxy/TLS, VPS, DB/schema et backup off-host. Aucun dispatch effectué.

CONCURRENTIEL (14-12-2026, pages officielles) : Fongo Works Free $0 / Pro $10 par compte, jusqu'à 6 membres Free et 15 Pro; Ooma CDN$24.95/29.95/34.95 par utilisateur; TELUS $25/$30/$35 bundle 3+ sièges sur 3 ans (tarifs affichés standards $30/$35/$40); RingCentral $30 annuel / $40 mensuel sur page Canada. MIMT Affaires $34.99 par ligne, 300 sortantes/400 entrantes/300 textos; Pro $44.99, 350/450/400 et enregistrement. Les minutes sortantes plafonnées sont un désavantage vs appels illimités concurrents; 300 textos, français/Québec, fériés et absence de matériel différencient. Aucun changement de prix/catalogue/copie n'a été fait.

Notes GitHub et Drive mises à jour; le dossier d'approbation et checklist est lié dans la branche documentaire docs/mimt-successor-audit-20261214-0119. inntime.ca non touché. Aucun email/message externe, achat, paiement, reset, déconnexion, appel, SMS/OTP, secret, merge, deploy, restart, rollback, workflow dispatch ou mutation de production.

# MIMT — gestes opérateur requis — 14 décembre 2026, ~02:36 HNE

- Accès Coolify authentifié requis pour le workflow manuel MIMT hosting status (read only) sur main. Aucun run de ce workflow et aucune session privée disponibles dans cette passe.
- Relever mimt-web, mimt-app, mimt-api : dépôt/branche/domaine, SHA source, image/digest actif, trois déploiements et file, erreurs build/start, proxy/TLS, VPS1, DB/schema, backup/rollback. Aucun secret ni log client dans les notes.
- L'auto-récupération web #49197494719 a expiré sur l'appel API Coolify; l'UUID web n'était pas configuré dans l'environnement du job. Ne pas répéter aveuglément; utiliser le statut lecture seule d'abord.
- Après diagnostic, récupérer uniquement sur autorisation distincte, puis revalider les manifestes site/app et /healthz + /readyz, 200 exact et 3/3 SHA T0/T+5/T+15.
- O-14 : configuration SMTP privée uniquement, aucun email dans ce mandat. Twilio/Verify/Voice et appels non urgents uniquement avec consentement explicite; jamais de test 9-1-1. Restauration hors hôte, signatures/stores/appareils, push et conformité restent ouverts.
- Confirmer si l'espagnol fait partie du périmètre produit; le site et webphone sont actuellement FR/EN seulement.
- Aucun Mailjet, WordPress, action Stripe, achat, reset, déconnexion, email ou message externe effectué.

## MIMT — continuation audit 14 décembre 2026, ~02:36 HNE / 07:36 UTC

VERDICT : NON TERMINÉ / NO-GO 100 % LIVE. Main reste 1cbdef3902c1a21004d92962f4171579007b37c4; CI push #49197169785 SUCCESS 2/2. Aucun merge ni déploiement.

PUBLIC RELEASE PROBES (GET only, cache-busted avec release=1cbdef3902c1a21004d92962f4171579007b37c4)
- https://mimt.ca/mimt-release.json renvoie commit 685b527c2862afc380aedd8150d92b33f2a5b00a, pas main.
- https://app.mimt.ca/mimt-release.json renvoie commit d9d078014527aa9c1ac0c159c63fc2882ea6e62c, pas main.
- api.mimt.ca/mimt-release.json, /readyz, /healthz : HTTP 503.
- Conclusion : 0/3 surfaces SHA certifiées; API readiness et liveness non saines à ce contrôle.
- Uptime #49214880197, job 151402886573 : mimt.ca UP, app.mimt.ca UP, trois 503 sur le contrôle API. Le texte « base de données en ligne » est une description statique du script, pas une mesure DB. /healthz et /readyz sont appelés ensemble; le log ne distingue pas quelle route a rendu 503.

MAIN / COOLIFY
- Auto deploy #49197494719 : release-candidate SUCCESS, confirm-website FAILURE après 120/120 tentatives. Le manifeste public est resté à 685b527c alors que 1cbdef39 était attendu.
- Récupération Coolify par recover-mimt-web.mjs : « The operation was aborted due to timeout » après le délai API 18 s. COOLIFY_WEB_UUID était vide; le script tentait l'index de ressources en secours. Aucun code HTTP Coolify n'a été obtenu; ne pas conclure 401/403.
- Auto deploy #49232821540 : SKIPPED. Uptime workflow est ACTIVE et déclare */10 * * * *, mais aucun run planifié plus récent que #49214880197 (04:48:39 UTC) n'apparaît dans l'historique consulté; cause non déterminée.
- mimt-host-status.yml et verify-live-shas.yml sont ACTIVE, manuels workflow_dispatch; aucun run récent. Aucun outil de dispatch ni session navigateur/Coolify authentifiée disponible ici. Pas d'inspection privée des trois ressources; pas de restart/deploy/rollback/secret.
- #128 et #205 restent OPEN.

CANONICAL / FR-EN-ES
- http://mimt.ca/, http://www.mimt.ca/, https://www.mimt.ca/ et https://www.mimt.ca/en/ aboutissent au canonical apex HTTPS mimt.ca; la règle source .htaccess indique 301.
- FR : https://mimt.ca/, canonical exact, html/lang fr, og:locale fr_CA.
- EN : https://mimt.ca/en/, canonical exact, html/lang en, og:locale en_CA.
- /fr/ 404 car FR est la route par défaut à /; /es/ 404. Sitemap public contient les paires FR/EN et aucun ES; robots.txt autorise / et pointe vers le sitemap.
- App : app.mimt.ca/ et /es/ redirigent vers /connexion, noindex/nofollow. Source webphone déclare Lang fr|en et un sélecteur FR/EN seulement; pas de support ES. À confirmer par le propriétaire si ES est requis.
- FR/EN Affaires et FAQ sont désormais cohérents publiquement : 34,99 $/ligne/mois, 300 min sortantes, 400 min entrantes, 300 textos. La précédente divergence 1 000 vs 300 n'est plus observée.
- La promesse de maintien 10 min demeure sur le site live jusqu'à intégration de #210.

P0/P1 INDÉPENDANTS / CI EXACTE
- #211 DRAFT, HEAD 0c0a9364, CI #49232319733 SUCCESS 2/2. Correctif exact HTTP 200 (main utilise encore response.ok, donc peut accepter 201/202/206 tant que #211 n'est pas intégré).
- #210 DRAFT, correctif anglais appliqué sur la branche existante : commit d855771ffb48b663700c4ef73db0f9f89e88b46a, copy conditionnelle FR/EN, CI #49236108071 SUCCESS 2/2. Pas fusionné; pas LIVE.
- #207 CI #49223900196 SUCCESS 2/2; #208 CI #49223579221 SUCCESS 2/2 et PostgreSQL #49223579318 SUCCESS 2/2; #209 CI #49225234969 SUCCESS 2/2; #206 CI #49221791880 SUCCESS 2/2; #204 Mobile #49212846538 SUCCESS. Toutes les PR restent OPEN/DRAFT.
- Revue #207 à préserver : les assertions a11y actuelles peuvent être satisfaites par attributs/CSS dispersés au mauvais élément/bloc; renforcer les tests négatifs et QA VoiceOver/TalkBack dans la branche propriétaire. Ne pas modifier les branches actives d'autres sessions.
- verify-out.mjs main vérifie déjà la règle www→apex, canonical par page, sitemap et alternates fr-CA/en-CA. Les checks publics FR/EN passent; ES est absent du produit.

ACTIONS SUIVANTES
1. Opérateur autorisé : lancer le workflow MIMT hosting status (read only) sur main; inspecter mimt-web/app/api, VPS1, image/digest, queues, proxy/TLS, logs expurgés, DB/schema, backups/rollback. Ne pas muter.
2. Après diagnostic et autorisation de récupération séparée : vérifier les deux manifestes + API /healthz et /readyz distincts, HTTP 200 et SHA 3/3 à T0/T+5/T+15.
3. Garder #210/#211 DRAFT jusqu'à revue/approbation explicite; ne pas fusionner ni publier.
4. Confirmer si l'espagnol est dans le périmètre MIMT; s'il l'est, définir les routes/dictionnaires/hreflang/sitemap et QA avant toute déclaration ES.
5. Renforcer la revue a11y #207; maintenir #128/#205 ouverts.
6. Restent owner-gated : SMTP privé sans envoi, Twilio Verify/Voice et appel non urgent expressément consenti (jamais 9-1-1), restauration hors hôte réelle, signatures/appareils/push/stores, Loi 25/ÉFVP/CRTC/9-1-1.

Aucun email/message externe, Mailjet, WordPress, action Stripe, achat/paiement, appel/SMS/OTP, reset, déconnexion, secret, merge, deploy, rollback, restart, rerun ou soumission store effectué. Aucun changement de main.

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

### Gestes réservés à l'opérateur / propriétaire
1. Coolify: vérifier en lecture seule mimt-web/app/api, domaine, dépôt, branche, SHA source, digest/image active, files, logs et proxy/TLS/503; aucune action serveur sans accès autorisé.
2. O-14: décider et exécuter la publication API manuelle; poser la configuration SMTP privée dans le coffre Coolify. Ne jamais inscrire les valeurs dans GitHub/Drive/chat. Aucun email ne sera envoyé dans cette tâche.
3. Twilio: vérifier console Voice/Status, Verify Canada/Voice et diagnostic authentifié; aucun appel réel sans consentement explicite par appel; jamais 9-1-1.
4. Backup: restaurer une sauvegarde réelle hors hôte sur environnement isolé et vérifier les migrations; drill synthétique ≠ preuve.
5. Stores: comptes, identité, signature, fiches et QA appareils réels; aucun upload/soumission sans autorisation.
6. Juridique: Loi 25/ÉFVP, CRTC et limites 9-1-1 avant lancement.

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
