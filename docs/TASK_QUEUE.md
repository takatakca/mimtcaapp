# MIMT — file P0/P1 au fleet pass 14 décembre 2026, 02:25 HNE

P0 — opérateur autorisé : exécuter l'inspection Coolify strictement lecture seule; checklist docs/MIMT-FLEET-APPROVAL-COOLIFY-COMPETITOR-2026-12-14.md. Confirmer trois ressources, SHA build/image, deployments/queue, proxy/TLS, VPS1, DB/schema et backup hors hôte. Aucun changement.

P0 — exact-SHA public : manifests site/app et API /healthz-/readyz; actuellement stale/stale/503/503. Après diagnostic et approbation de récupération distincte, HTTP 200 et SHA 3/3 à T0/T+5/T+15.

P1 — PR #207 : négatifs a11y ajoutés; HEAD 3635d2a, CI #49241707903 pending au dernier contrôle. Corriger toute nouvelle failure, puis revérifier exact-head. PR reste DRAFT empilée sur #206.

P1 — approbation propriétaire #210/#211 : paquets détaillés dans docs/MIMT-FLEET-APPROVAL-COOLIFY-COMPETITOR-2026-12-14.md. Les merges déclenchent le CI push main et peuvent déclencher auto-deploy-website.yml pour mimt-web; approbation doit couvrir l'effet potentiel.

P1 — #204/#206/#208/#209/#210/#211 exact-head CI : tous PASS (2/2; #204 mobile 15 jobs, publish test skipped; #208 PG 2/2). Aucun merge.

P1 — benchmark : Fongo $0/$10 par compte; Ooma CDN$24.95–34.95/user; TELUS $25–35 bundled / $30–40 standard; RingCentral $30 annual/$40 monthly. MIMT 34.99/line 300 outgoing cap, 300 texts. Aucune décision tarifaire prise.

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

# MIMT — prochaine file d'exécution P0/P1 — 14 décembre 2026, ~02:36 HNE

P0 — preuve et rétablissement de production (opérateur seulement) : Coolify read-only status, diagnostics séparés /healthz et /readyz, manifests 3/3 SHA, backup off-host réel. Pas de restart/deploy/rollback avant approbation.

P0 — release verifier : #211 exact HTTP 200, CI 2/2, DRAFT. Main garde response.ok jusqu'à approbation et intégration.

P1 — copy / SEO : #210 anglais corrigé (avec FR conditionnel), CI 2/2 sur d855771, DRAFT. Le site public n'est pas corrigé tant que non intégré/déployé.

P1 — SEO/a11y : #207 CI 2/2, mais tests focus/reduced-motion nécessitent assertions DOM/CSS plus précises et QA physique.

P1 — monitoring : #208 CI + PostgreSQL 2/2; #209 CI 2/2. Uptime workflow actif, cron */10, mais aucun schedule plus récent que #49214880197 visible; cause inconnue.

P1 — langues : canonique www/http → https apex et FR/EN vérifiés; /es 404 et app sans ES. Propriétaire confirme si ES est requis avant de l'ajouter.

P1 — contenu Affaires : pages FR/EN concordent à 34,99 $/ligne, 300 sortantes, 400 entrantes, 300 textos. La divergence 1 000 vs 300 précédemment notée n'est plus observée.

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

## Priorités de reprise après l'audit indépendant — 14 décembre 2026, 01:19 HNE

1. **Main exact / PostgreSQL** — un opérateur autorisé doit lancer `verify-standalone-postgres.yml` sur `1cbdef3902c1a21004d92962f4171579007b37c4`, PostgreSQL 17 jetable, 2/2, zéro skip. Aucun workflow_dispatch n'est exposé par le connecteur GitHub; ne pas inventer une action ni déclencher de rerun.
2. **Coolify en lecture seule** — opérateur habilité : inspecter `mimt-web`, `mimt-app`, `mimt-api`, image/digest, queues/build, proxy/TLS, VPS1, logs expurgés, DB/schema, backups/rollback. Pas de restart, deploy ou rollback sans autorisation distincte. Ne pas boucler sur le 503.
3. **Preuve LIVE** — après diagnostic et récupération expressément autorisée : vérifier les deux manifestes et les trois SHA exacts du main courant, `/readyz` et `/healthz` séparément, HTTP 200, puis T0/T+5/T+15. À ce jour 0/3 SHA certifiés.
4. **PR #210** — propriétaire de la branche : corriger le texte anglais qui conserve la promesse non conditionnelle, faire correspondre le test FR/EN, relire les logs du `pnpm test` en échec puis recertifier HEAD. Ne pas modifier cette PR dans cette passe.
5. **PR #209** — conserver DRAFT. CI #49225234969 2/2; faire revue sécurité/produit, valider fraîcheur recalculée à l'affichage, accessibilité FR/EN, infrastructure indépendante de l'API et source d'incidents publique avant toute page ou publication. Pas de workflow public ajouté.
6. **MIMT Affaires** — faire confirmer par le propriétaire les quotas (1 000 vs 300 minutes sortantes) puis aligner /affaires et /aide. Le service et les prix restent proposés, non offerts.
7. **Téléphonie/stores/conformité** — O-14/API + SMTP privé sans envoi; Twilio Verify/Voice/855 et six preuves d'appel non urgent avec consentement explicite (jamais 9-1-1); restauration hors hôte réelle; signature et QA appareils, push natif, comptes et soumissions stores; Loi 25/ÉFVP, CRTC et divulgations 9-1-1.
8. **Suivi** — garder #128 et #205 ouverts jusqu'aux preuves réelles. Ne pas modifier les branches #204/#206/#207/#208/#209/#210 suivies dans d'autres sessions.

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

File priorisée : (1) récupérer la conclusion finale de #49196253547 et noter la version web observée; (2) attendre la CI sur le HEAD final de #203 puis fusionner le runbook si verte; (3) vérifier les trois SHA et readiness avec un canal réseau autorisé; (4) laisser #128 ouvert jusqu'aux gestes opérateur et validations réelles. Ne pas faire de test téléphonique ni d'envoi d'email sans mandat individuel.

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

## File de tâches — 2026-12-12 ~08:5x EST — PR #190 DRAFT

> Note historique de la PR #190. Les PR #189 et #190 ont depuis été fusionnées. Les résultats ci-dessous datés de 20 h 46 HNE ou après remplacent les consignes de mise en attente de ces deux PR.

## Prochaine preuve de sauvegarde — 12 décembre 2026, Écran 6

Les deux rejets attendus et le retour du témoin sur PostgreSQL 17 sont vérifiés dans le [job de la PR #193](https://github.com/takatakca/mimtcaapp/actions/runs/49053209048/job/150886895597). Garder le suivi #128 ouvert jusqu’à la restauration indépendante d’une archive récente hors hôte et au contrôle des alertes. [Procédure](MIMT-BACKUPS.md) · [Suivi et résultats actualisés](https://github.com/takatakca/mimtcaapp/issues/128).

### Historique avant les fusions du 12 décembre

- `main` = `7c1ab8253e791868e569edc2036def81c05992f7`; CI main run 48897822304 SUCCESS.
- Verify MIMT live release SHAs #78 / run 48911104476 = SUCCESS : mimt.ca + app.mimt.ca sur le SHA complet, api.mimt.ca sur le préfixe `7c1ab8253e79`, /healthz ok; preuve 3/3 datée, aucun appel.
- Uptime #207 / run 48953687615 = SUCCESS : mimt.ca, app.mimt.ca, api.mimt.ca UP; services down = 0. Aucun nouveau Deploy observé lors de la revalidation 2026-12-12 ~08:41 EST.
- PR #189 = OPEN/DRAFT/mergeable, HEAD `8e1370948c9e39d24a2c6498f1c19c13b10db045`; CI #770 / 48958812485 SUCCESS (check+e2e, Huawei 5/5) et Mobile #246 / 48958812569 SUCCESS (Android, iOS Simulator, Amazon, Huawei). Builds test/debug seulement : aucune signature/store, QA physique ou push opérateur certifiés.
- PR #190 reste une branche documentaire DRAFT isolée; aucune fusion/rebase/déploiement autorisés implicitement par cette mise à jour.
- Issue #128 reste OPEN : les gates Matt/propriétaire (Twilio console/diagnostic `issues: []`, appel réel non urgent explicitement autorisé + six preuves, SMTP/Coolify privé, restauration hors-hôte, appareils/stores, Loi 25/CRTC/9-1-1) restent ouverts.
- Google Drive est de nouveau accessible dans cette session sans reconnexion; fiche maîtresse et journal MIMT ont été relus.

### File actuelle
- AUTONOME : réconcilier les documents #190 avec `main` courant, laisser la CI automatique s'exécuter, relire le résultat — en cours dans cette tranche.
- MATT/TAKATAK : décider #189 et #190; aucune fusion implicite.
- PROPRIÉTAIRE/OPÉRATEUR : Twilio/855 + diagnostic admin + appel réel autorisé; SMTP/Coolify privé; restauration réelle; QA appareils/push/stores; conformité.
- APRÈS tout nouveau `main` : recertifier les trois surfaces sur le SHA exact.

---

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

**10 décembre 2026, 17 h 45 HNE.** Relire les compilations mobiles de #155 et les contrôles CI et PostgreSQL de #158 et #168. Pour #155, obtenir l’accord individuel, préparer la pause des inscriptions et contrôler les deux migrations selon le [plan](MIMT-MERGE-PLAN-20261210.md). #179 attend son propre accord. Garder la ligne partenaire, la recette sur appareils, la restauration réelle et la revue juridique ouvertes.

**10 décembre 2026, 17 h 13 HNE.** La première décision en attente est la fusion de la nº 155. Après accord, vérifier la tête et la CI, puis suivre le [plan de publication](MIMT-MERGE-PLAN-20261210.md). La preuve de production la plus récente concerne le main 614870c0. [Vérification de production du 10 décembre à 17 h 13 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48529510562/job/149557921854).
## 10 décembre 2026, 18 h 32 HNE — Vitrine et formulaires, PR nº 179

Base vérifiée `2cb22599`. Vérifier le résultat des tests Chromium avec réponses simulées, obtenir l’accord de Matt et reprendre les parcours FR/EN sur les domaines publiés.
## 10 décembre 2026, 18 h 32 HNE — Disponibilité et recherche de numéros, suivi nº 128

Base vérifiée `614870c0`. Corréler les 503 du 10 décembre entre 23 h 02 et 23 h 08 UTC avec les événements du proxy, la santé des conteneurs et la capacité Coolify. Contrôler la CI et obtenir les accords individuels et O-14 avant déploiement API. Refaire les mesures après publication.
## 10 décembre 2026 — Nº 157, notifications mobiles

La branche de revue repose maintenant sur #156 à `5be8dfe1`, qui inclut #155 à `b7e087d3`. Les trois fichiers mobiles de #157 sont conservés à l’identique. Vérifier le routage au toucher en CI puis sur appareils avec les fournisseurs configurés. La validation de la base et l’accord individuel restent nécessaires après les fusions précédentes. Aucune notification réelle.

## 10 décembre 2026 — Nº 156 en revue

Confirmer la CI sur le code issu de #155, dont 0040 et deletePushTokenIfCurrent. Vérifier que NOT_FOUND sans détail de désinscription ne supprime rien. La configuration APNs doit correspondre à l’environnement du jeton avant les essais autorisés.

## 2026-12-10 18:42 EST — rotation screen 8 : preuve LIVE + amélioration Fongo

- Main vérifié : `614870c04ee4bd4887f4b870e7f4f436004bcc2b`.
- GitHub Actions `Verify MIMT live release SHAs` run 48668490554 : **SUCCESS** le 2026-12-10 23:32 UTC. Logs : `mimt.ca` et `app.mimt.ca` servent le SHA complet 614870c04ee4bd4887f4b870e7f4f436004bcc2b; `api.mimt.ca` sert `614870c04ee4`; PASS 3/3; aucun appel placé.
- Concurrent direct relu sur sources officielles Fongo Works/Fongo Mobile. Écart autonome choisi : partage de messagerie vocale visuelle.
- Branche `agent/fongo-voicemail-share-20261210` : ajout d'un bouton natif Partager/Share au message vocal, utilisant le lien audio privé temporaire déjà signé par l'API; FR/EN; aucun WebView, secret, achat, appel, changement Twilio/Stripe/9-1-1.
- Rapport : `docs/MIMT-COMPETITOR-FONGO-2026-12-10.md`.
- Ce changement n'est pas encore sur `main` à cette entrée : PR/CI/fusion et nouvelle preuve LIVE requises.
- Restent propriétaire/réglementaire : tests appareils physiques + builds/signatures/comptes stores; essai Twilio/Verify non urgent explicitement autorisé; revue Loi 25/ÉFVP/9-1-1; restauration d'une vraie sauvegarde production. Aucun de ces gates n'est déduit d'un healthcheck.
## 10 décembre 2026 — Nº 155 en revue

Vérifier la conservation d’une inscription ADM en cas d’erreur générique et le texte d’ouverture de MIMT sur appareils. Répercuter la protection des inscriptions sur les nº 156 et 157. Voir [la relève](AGENT_HANDOFF.md).

## 10 décembre 2026, 18 h 32 HNE — Notifications natives, PR nº 155

Base vérifiée `a52796cb`. Contrôler la CI PostgreSQL et mobile, puis obtenir le oui de Matt pour la nº 155. Maintenir la pause des inscriptions pendant 0039 et 0040. Pour la nº 156, conserver le routage par fournisseur et deletePushTokenIfCurrent(t).

Le [contrôle des trois versions à 18 h 28 HNE](https://github.com/takatakca/mimtcaapp/actions/runs/48668490554/job/149602656957) confirme `614870c0` en production. Les ajouts de cette branche ne sont pas déployés. Aucun appel, envoi externe ou paiement. Voir [le suivi nº 128](https://github.com/takatakca/mimtcaapp/issues/128).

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

Contrôler le build public, les ancres et les formulaires dans la CI. Vérifier ensuite la révision de chaque domaine. Pour la [PR 155](https://github.com/takatakca/mimtcaapp/pull/155), relire les contrôles du correctif a52796cb et obtenir la décision individuelle de Matt. Les validations des notifications sur appareils, du parcours téléphonique partenaire et des magasins restent ouvertes.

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


# MIMT — File des tâches exécutables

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
| ACT-STORE | blocked: comptes/secrets; Android run 40080169700 | Quatre secrets de signature + comptes Apple/Expo/Play, produits et tests réels; inventaire dans MIMT-ACTIVATION.md. État des magasins (8 déc.) et listes propriétaire/Claude : `docs/store/ETAT-MAGASINS-2026-12-08.md` (branche `claude/mobile-stores-20261208`, non fusionnée : `STORE_TARGET` Amazon/Huawei, script de clé Android, fiches) |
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
| AUTH-01 | P0 | code/tests partiellement renforcés sur PR #151; CI pending; live IdP validation blocked | PKCE/JWKS/nonce/replay/redirect allowlist + workspace binding tests; pending-deletion session issue fixed for TAKATAK/Google. Still verify real TAKATAK provider, consent + entitlements contract, cross-tenant API isolation and revocation end-to-end. |

| AUTH-02 | P0 | code fix + tests on draft PR #151; exact-head CI pending | Reject new TAKATAK/Google sessions for pending_deletion users; test nonce mismatch, one-time jti replay, redirect allowlist, tenant binding immutability and one-time short-lived handoff tokens. No merge until exact SHA CI is green. |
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


## 2026-12-08 02:28 EST — queue feature and new owner gate

| ID | Priority | Status | Scope / proof |
| --- | --- | --- | --- |
| PBX-02 | P1 | code implemented on draft PR #147; exact-head CI pending | Opt-in FIFO ring-group queue, business-private hold music, agent dequeue by active MIMT extension, signed wait/input/connecting/action callbacks, DTMF 0 exit to overflow, bilingual connecting prompt. Migration 0037. Tests in pbx.router.test.ts, pbx.queue.test.ts, business.routes.test.ts, audio.repo.contract.test.ts. Next: certify exact SHA workflows; real call test requires owner/Twilio access. Wait threshold is checked on callbacks; current audio track may finish first. |
| BRAND-01 | P1 | blocked: Twilio ISV private-beta access + owner/customer authorization | Canada Basic Branded Calling is public beta, but Trust Hub Compliance API for ISV customer onboarding is private beta. Owner must request API access via account manager; approved primary Business Profile, approved Voice Integrity, Address SID, signed customer LOA and legal authority for each display name required. No submission until explicit customer consent. See docs/MIMT-BRANDED-CALLING.md. |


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
