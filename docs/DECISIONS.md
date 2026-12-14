## MIMT — décisions du fleet pass 14 décembre 2026, 02:25 HNE

- Pas de déclaration LIVE : main 1cbdef39; public site 685b527c stale, app d9d07801 stale, API /healthz-/readyz 503.
- #210 et #211 restent DRAFT malgré CI exact-head 2/2; merger l'un ou l'autre peut déclencher auto-deploy-website.yml par workflow_run de CI push main. Une approbation doit explicitement autoriser cet effet potentiel; aucune action effectuée.
- #207 negative controls renforcés sur head 3635d2; run exact-head #49241707903 pending. #207 stacked sur #206; aucun merge.
- Benchmark officiel : Fongo free / $10 per account, Ooma CDN$24.95–34.95/user, TELUS $25–35 bundle 3yr (30–40 regular), RingCentral $30 annual / $40 monthly. MIMT 34.99/line avec 300 outbound minutes et 300 SMS. Le plafond sortant est un désavantage vs appels illimités; pas de décision tarifaire.
- Checklist Coolify lecture seule et paquets d'approbation enregistrés dans docs/MIMT-FLEET-APPROVAL-COOLIFY-COMPETITOR-2026-12-14.md.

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

## MIMT — décisions et preuves publiques — 14 décembre 2026, ~02:36 HNE

- Le domaine canonique public observé est https://mimt.ca; www et HTTP aboutissent à l'apex HTTPS. Les canoniques FR/EN sont / et /en/.
- La vitrine actuelle est FR/EN seulement; /es/ renvoie 404 et aucune alternance ES n'est publiée. L'app webphone supporte uniquement fr et en. Ne pas annoncer ES avant confirmation du périmètre et livraison des traductions.
- Les quotas MIMT Affaires publics FR/EN sont cohérents : 300 minutes sortantes, 400 entrantes, 300 textos par ligne. Les prix restent proposés avant lancement.
- Le manifeste site/app et les sondes API ne certifient pas main : site 685b527c, app d9d07801, API 503; main 1cbdef39. No-go LIVE.
- PR #211 corrige le faux PASS 2xx→HTTP 200, CI 2/2; #210 corrige le texte de maintien 10 minutes FR/EN, CI 2/2. Les deux restent DRAFT et non LIVE.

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

## Décisions de relève — 2026-12-12 ~08:5x EST — PR #190 DRAFT

- `main` = `7c1ab8253e791868e569edc2036def81c05992f7`; CI main run 48897822304 SUCCESS.
- Verify MIMT live release SHAs #78 / run 48911104476 = SUCCESS : mimt.ca + app.mimt.ca sur le SHA complet, api.mimt.ca sur le préfixe `7c1ab8253e79`, /healthz ok; preuve 3/3 datée, aucun appel.
- Uptime #207 / run 48953687615 = SUCCESS : mimt.ca, app.mimt.ca, api.mimt.ca UP; services down = 0. Aucun nouveau Deploy observé lors de la revalidation 2026-12-12 ~08:41 EST.
- PR #189 = OPEN/DRAFT/mergeable, HEAD `8e1370948c9e39d24a2c6498f1c19c13b10db045`; CI #770 / 48958812485 SUCCESS (check+e2e, Huawei 5/5) et Mobile #246 / 48958812569 SUCCESS (Android, iOS Simulator, Amazon, Huawei). Builds test/debug seulement : aucune signature/store, QA physique ou push opérateur certifiés.
- PR #190 reste une branche documentaire DRAFT isolée; aucune fusion/rebase/déploiement autorisés implicitement par cette mise à jour.
- Issue #128 reste OPEN : les gates Matt/propriétaire (Twilio console/diagnostic `issues: []`, appel réel non urgent explicitement autorisé + six preuves, SMTP/Coolify privé, restauration hors-hôte, appareils/stores, Loi 25/CRTC/9-1-1) restent ouverts.
- Google Drive est de nouveau accessible dans cette session sans reconnexion; fiche maîtresse et journal MIMT ont été relus.

### Décisions actives
1. #190 : conserver DRAFT; cette mise à jour documentaire n'autorise ni fusion ni rebase.
2. #189 : techniquement verte sur sa tête exacte, mais décision de fusion réservée à Matt/TAKATAK; builds mobiles ≠ QA physique/store.
3. Production : le SHA courant reste certifié par Verify #78 et Uptime #207; ne pas confondre ces snapshots avec une validation télécom complète.
4. Les gates #128 restent propriétaire/opérateur; aucun contournement autonome.

---

## 2026-12-11 — Courriel MIMT : SMTP uniquement, Resend retiré

**Décision appliquée par l'ordre de finalisation :** MIMT n'utilise plus Resend. Le seul fournisseur d'envoi applicatif autorisé est SMTP (`EMAIL_PROVIDER=smtp`) ; `log` reste le mode fail-closed par défaut qui laisse la file en pause. Les secrets restent uniquement dans Coolify : `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`.

**Sécurité :** TLS implicite ou STARTTLS obligatoire avant authentification ; certificat TLS vérifié par Node ; AUTH PLAIN/LOGIN seulement après chiffrement ; aucune journalisation du mot de passe, du corps, du destinataire complet ou des liens de messagerie vocale. Resend/EMAIL_API_KEY n'est plus un chemin runtime dans PR #187.

**Gate de production :** ne pas fusionner #187 avant configuration SMTP privée côté propriétaire, car les dernières observations montrent que l'API peut suivre `main` automatiquement. Après configuration et fusion autorisée : certifier CI, SHA LIVE, /readyz, puis faire un envoi fonctionnel autorisé vers une adresse de test contrôlée sans exposer le contenu.

## 2026-12-10 — Push natif serveur FCM + APNs : pas d'alerte « Appel entrant » en double (branche empilée sur PR #155)

**Décision :** `FcmPushSender` et `ApnsPushSender` (`apps/api/src/services/fcmApnsPush.ts`) envoient les notifications de **texto, message vocal, réceptionniste IA et numéro** (mêmes textes d'écran verrouillé que Web Push, aucun corps de message), mais **jamais `incoming_call`**. Chaque envoyeur déclare `incomingCall: "skip"`; `NativePushNotifier` filtre les jetons en conséquence. HMS et ADM gardent `incomingCall: "alert"` (Twilio ne peut pas les joindre, PR #155).

**Pourquoi :** Twilio Voice livre déjà l'invitation d'appel sur ces appareils avec ses propres identifiants push (PushKit VoIP sur iOS, FCM sur Android; `TWILIO_PUSH_CREDENTIAL_SID_IOS/ANDROID`). Une alerte serveur en plus ferait sonner deux fois (deux bannières ou une bannière par-dessus l'écran d'appel natif), et sur iOS une alerte ordinaire ne peut de toute façon pas afficher l'écran d'appel CallKit. Une alerte « informative sans sonnerie » a été écartée : elle serait redondante pendant l'appel et un appel manqué est déjà couvert par les messages vocaux et l'historique. Les envoyeurs savent quand même envoyer une priorité haute (FCM `HIGH`, APNs `10`) si `urgent` est vrai, pour rester corrects si la politique change; elle n'est simplement jamais déclenchée pour un appel. Test : `fcmApnsPush.test.ts` « INCOMING CALL POLICY ».

**Garde-fous :** variables d'environnement par nom seulement (`FCM_PROJECT_ID`, `FCM_SERVICE_ACCOUNT_JSON_BASE64`, `APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_PRIVATE_KEY_BASE64`, `APNS_BUNDLE_ID`, `APNS_ENVIRONMENT`); absentes ou malformées = fournisseur ignoré en silence. Jetons OAuth (FCM) et JWT (APNs, ES256, ~50 min) en cache; délai 5 s; jeton avec le détail `UNREGISTERED` sur HTTP 400 ou 404 (FCM) ou 410/`Unregistered`/`BadDeviceToken` (APNs) supprimé. Journaux : comptes seulement. 9-1-1 non touché. **Non vérifié :** aucun appel réel vers FCM ni APNs (formats d'après la documentation fournisseur); un `BadDeviceToken` causé par un mauvais `APNS_ENVIRONMENT` supprimerait des jetons valides, donc régler cette variable avec soin.
## 2026-12-10 18:42 EST — rotation screen 8 : preuve LIVE + amélioration Fongo

- Main vérifié : `614870c04ee4bd4887f4b870e7f4f436004bcc2b`.
- GitHub Actions `Verify MIMT live release SHAs` run 48668490554 : **SUCCESS** le 2026-12-10 23:32 UTC. Logs : `mimt.ca` et `app.mimt.ca` servent le SHA complet 614870c04ee4bd4887f4b870e7f4f436004bcc2b; `api.mimt.ca` sert `614870c04ee4`; PASS 3/3; aucun appel placé.
- Concurrent direct relu sur sources officielles Fongo Works/Fongo Mobile. Écart autonome choisi : partage de messagerie vocale visuelle.
- Branche `agent/fongo-voicemail-share-20261210` : ajout d'un bouton natif Partager/Share au message vocal, utilisant le lien audio privé temporaire déjà signé par l'API; FR/EN; aucun WebView, secret, achat, appel, changement Twilio/Stripe/9-1-1.
- Rapport : `docs/MIMT-COMPETITOR-FONGO-2026-12-10.md`.
- Ce changement n'est pas encore sur `main` à cette entrée : PR/CI/fusion et nouvelle preuve LIVE requises.
- Restent propriétaire/réglementaire : tests appareils physiques + builds/signatures/comptes stores; essai Twilio/Verify non urgent explicitement autorisé; revue Loi 25/ÉFVP/9-1-1; restauration d'une vraie sauvegarde production. Aucun de ces gates n'est déduit d'un healthcheck.

## 2026-12-08 02:03 EST — reprise et certification CI de la tête actuelle

- PR #147 confirmée OPEN + DRAFT, base main f906bc8022c4724d6b4792578f11a6c675c7f3c6. Tête vérifiée au début de cette rotation : b06a867c18de0570fc2f0cbbe4f5edd13f6ac099. Aucun merge ni déploiement.
- Workflows GitHub Actions associés à la tête b06a867c : CI 48001968235 SUCCESS; Verify MIMT standalone PostgreSQL migrations 48001968231 SUCCESS; Backup restore drill 48001968245 SUCCESS; Mobile test builds (free, no secret) 48001968229 SUCCESS. Cela ne prouve pas une restauration d'une sauvegarde réelle ni un appel réel.
- Primitives PBX ajoutées dans apps/api/src/pbx/queue.ts et tests apps/api/test/pbx.queue.test.ts : identité de file limitée à 64 caractères dérivée des UUID entreprise+groupe, TwiML Enqueue, Dial Queue, Leave, boucle d'attente bornée. La file n'est PAS encore branchée au routage PBX réel; aucun callback wait/action de file, admission d'agent, état/timeout persistant, overflow ou abandon complet. Ne pas annoncer musique d'attente LIVE.
- Concurrent direct RingCentral RingEX déjà documenté et commenté sur PR #147; lacunes restantes comparées : file réelle, hold music, connecting audio, interrupt prompts et horaires.
- Restant bloquant : intégrer le flux de file au PBX et PostgreSQL avec validation de signature Twilio, tests d'intégration et contrôles de sécurité; terminer connecting audio/interrupt prompts; Branded Calling/Trust Hub exige accès et approbation du propriétaire et support opérateur; config Twilio réelle et test d'appel autorisé; revue légale FR/EN/ES; restauration réelle; preuves LIVE mimt.ca/app.mimt.ca/api.mimt.ca après autorisation de fusion. Aucun secret, transfert de numéro, appel réel, test 9-1-1, merge ou déploiement n'a été effectué.
- Prochaine étape : examiner les détails de jobs/logs du CI sur b06a867c, puis concevoir et implémenter la configuration persistante de file et ses callbacks tenant-scoped en s'appuyant sur les schémas/repositories existants. Maintenir PR #147 en draft et ne jamais fusionner sans Matt.
- Statut global : NOT FINISHED. Ne pas envoyer « TERMINÉ — MIMT ».

# MIMT — Décisions approuvées et contraintes

## 10 décembre 2026 · Vitrine FR et EN

Le sélecteur de numéros ne sert pas de contrôle d’admissibilité au transfert. La vitrine dirige vers les étapes préparatoires et le formulaire de contact. La disponibilité du transfert, de la messagerie par courriel, des réunions vidéo et de la synchronisation du calendrier doit être vérifiée avant leur affichage comme fonctions incluses. Les prix et les droits des forfaits restent inchangés. Un courriel préparé par le navigateur ne vaut pas confirmation de réception.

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


## 5 décembre 2026, 20 h 27 HNE — P0 production bloquée; contrôle reproductible des versions

**Source vérifiée :** `takatakca/mimtcaapp`, `main` **`8481cacc2773f5833d19b232280d5d4c5addf1a4`**, PR #127 fusionnée (test chiffré affilié non probabiliste), PR #126 fusionnée (finalisation financière atomique). Actions [CI #47576048856](https://github.com/takatakca/mimtcaapp/actions/runs/47576048856) et [PostgreSQL #47576048857](https://github.com/takatakca/mimtcaapp/actions/runs/47576048857) `completed/success`. Aucune PR ouverte au début de cette reprise.

**Déploiement refusé/non confirmé :** [API Deploy #47590858954](https://github.com/takatakca/mimtcaapp/actions/runs/47590858954) : POST Coolify `/api/v1/deploy` → **HTTP 401**, donc aucune publication certifiée. [Web Auto deploy #47576235562](https://github.com/takatakca/mimtcaapp/actions/runs/47576235562) : **120/120 manifestes** ont indiqué `6aa4cc758591627e54deb42244b792a7663bc0ac`, pas le `8481cacc` attendu. Les trois URL ne sont pas résolues depuis le runtime ChatGPT de cette session (résolution DNS locale), sans que cela signifie une panne extérieure. Un `/readyz` sain avec un vieux SHA ne prouve pas un déploiement.

**Dépendance administrative tracée :** [issue #128](https://github.com/takatakca/mimtcaapp/issues/128). Propriétaire/administrateur Coolify : vérifier la capacité du VPS et les ressources MIMT; créer/autoriser un nouveau jeton API Coolify (lecture + déploiement); remplacer uniquement le secret privé GitHub Actions **`COOLIFY_TOKEN`**. Le jeton ne doit pas être exposé. Ne pas supprimer de volumes, de données ni de sauvegardes; ne pas réessayer le même jeton 401 en boucle.

**Tâche de code distincte en branche :** `agent/verify-live-surface-shas-20261205`, non fusionnée. `scripts/deploy/verify-live-surfaces.mjs` compare les manifestes complets de `mimt.ca` et `app.mimt.ca`, puis le préfixe SHA de `api.mimt.ca/readyz` avec `main`, et exige base, schéma, Twilio, Stripe prêts. Trois GET non mutateurs, pas de client ni fournisseur contacté pour une action réelle; aucune donnée sensible affichée. `scripts/deploy/verify-live-surfaces.test.mjs` : **8 tests hermétiques** (8/8 exécutés localement sur Node, CI exacte à vérifier). `.github/workflows/verify-live-shas.yml` : contrôle manuel `main` courant uniquement, sans secret ni déploiement. `.github/workflows/ci.yml` exécute les tests. WORKLOG et les cinq documents de relève sont actualisés. **Commits poussés branche** : `49b5e1a0df4d38403d1057f58cce29c4809457af` (claim), `bc9dc965d5b310e5866909707fc3783cf6b12f7a` (script), `7bd82945da71c7ccf40c1ce438f3250d3fb1af8d` (tests), `c3b5392ce7f0f5a4a8e229ef1012a18ffe6d2fbb` (CI/workflow). Lire la PR et son dernier SHA après documentation.

**Prochaine action exacte :** vérifier CI de la PR, la laisser non fusionnée tant que `main` est derrière en production; réparer `COOLIFY_TOKEN` par le propriétaire, déployer `main` vert, comparer les 3 SHA publics puis diagnostiquer `+18553286228` avec session admin (issues vides), contrat/consentement BesoinAvocat, **un appel consenti non urgent** et réception signée des événements `call.ringing`, `call.answered`, `call.completed` avec rapprochement du débit. Pas de test 9-1-1, de secret, de changement AdMob TODO(launch) ni de PR #77/#81.


---


## D-CRYPTO-ASSERT-2026-12-05 — Confidentialité vérifiée par le format et l'authentification

Un ciphertext AES-GCM encodé en base64url peut contenir fortuitement `555`, `julie` ou d'autres fragments alphanumériques. Leur absence n'est pas une propriété de sécurité et provoquait un échec aléatoire de la CI main d7fed35d. Le test affilié exige l'enveloppe versionnée chiffrée, l'absence des valeurs personnelles complètes (nom avec espace, courriel, téléphone normalisé) et la restitution exacte des six champs par le vrai déchiffrement authentifié. Les tests crypto existants vérifient nonce distinct, altération et mauvaise clé. Aucune primitive de chiffrement, clé, donnée de production ou test financier n'est modifié.

## 5 décembre 2026 — Revue de reprise des appels et réception réelle

La lecture publique du 5 décembre à 21:43 UTC confirme `main` **6aa4cc758591627e54deb42244b792a7663bc0ac** sur les manifestes du site et de l'app; `/readyz.build.commit` = `6aa4cc758591`, base disponible et schéma courant. Le POST Twilio vide sans signature a répondu **403** à 21:55 UTC; l'API partenaire sans clé répond **401**. Les anciens blocages de SHA des notes ci-dessous sont historiques. Ces lectures ne prouvent aucun appel réel. Le portail BesoinAvocat sert maintenant `app-mode.js` identique au blob GitHub `f98e56a0` de son `main` `d50529a0`.

La revue indépendante de la PR #122 (`a2f677a6`) a reproduit trois défauts : clôture d'un appel encore vivant par son âge, famine derrière les 50 premières lignes et perte définitive du débit/outbox après une panne. La branche **fix/partner-call-atomic-reconcile-20261205**, issue de #122, corrige ces points avec transaction atomique, rotation keyset et exclusion des passages concurrents. Les callbacks tardifs de jambe ne réécrivent plus un appel finalisé. Aucune migration ajoutée, aucun appel réel, aucun déploiement déclenché. Preuves, limites et prochaines actions : [revue détaillée](MIMT-PARTNER-RECONCILIATION-REVIEW-2026-12-05.md).

**Validation locale :** 956/956 tests API sur PostgreSQL 17.11 réel, zéro ignoré; 31 migrations vérifiées deux fois, TypeScript et compilation réussis.

**Suite :** revue/CI distante de cette correction, intégration dans #122 puis revue du candidat complet avant `main`; ensuite vérifier le nouveau SHA en production et effectuer les appels autorisés A/B/C. Ne pas réactiver automatiquement les anciens dossiers partiellement finalisés : leur registre doit d'abord être rapproché.


## D-WEB-DEPLOY-WAIT-2026-12-05 — Une relance Coolify échouée n'abrège pas la vérification

Coolify construit mimt-web à chaque poussée sur `main`, sans passer par GitHub. La relance par l'API Coolify n'est qu'un secours : son échec (jeton refusé, 500) ne réduit pas l'attente de `auto-deploy-website.yml` (30 minutes, interrompue seulement par une poussée plus récente). Le manifeste `mimt-release.json` au SHA exact reste la seule preuve de publication. La CI refuse un retour à une attente conditionnée par cette relance.

## D-API-RELEASE-2026-12-05 — Un 200 n'est pas une preuve de mise en ligne

Un déploiement API n'est déclaré réussi que si le SHA servi par `readyz.build.commit` correspond au SHA GitHub dont la CI a réussi, que le schéma est à jour, Twilio/Stripe présents et les routes sensibles refusent les appels non signés et les accès partenaire sans clé. Ce contrôle ne remplace pas les tests de voix réels, les contrats DPA ni l'homologation 9-1-1. En cas de disque VPS plein ou d'erreurs 500/401 Coolify, **ne pas déclencher de déploiements répétés** ni supprimer des volumes/bases/backups; résoudre l'infrastructure d'abord. Pas d'accès aux secrets, aucun numéro Twilio historique modifié, TODO(launch) AdMob préservé.

## D-OPS-MON — Politique de surveillance fiable (29 octobre 2026, PR #85 fusionnée, CI verte)

Conserver le fonctionnement choisi du moniteur : une panne de service correctement signalée par une issue GitHub ne fait pas automatiquement échouer chaque exécution de cron. **Exception indispensable** : lorsqu'une issue d'incident ne peut être recherchée, ouverte, commentée ou fermée, l'exécution doit échouer et rendre l'échec visible. Exiger aussi `readyz.ok=true`, `db=up` et `schema=current`. Régression hermétique sur branche `agent/uptime-alert-delivery-20261029`, sans accès réel aux services. Ne jamais confondre un job UP avec une téléphonie conforme et certifiée.

## Activation autorisée de la clé IA — 25 octobre 2026

Le propriétaire a confirmé l'enregistrement de la clé Anthropic après les instructions de saisie privée. Redéploiement de l'API MIMT depuis le `main` approuvé c27010b, puis essais courts avec données entièrement fictives : trois scénarios publics répondent en français, commande restaurant visible dans le site. Consentements, budgets et forfaits existants conservés. Les fonctions privées et les flux télécom restent soumis à leurs preuves propres; aucune nouvelle approbation de lancement commercial ou réglementaire déduite de la réponse IA.

## Exécution autorisée du 25 octobre 2026

La demande de poursuivre les six actions a été appliquée aux sauvegardes : base MIMT uniquement, quotidien 07:00 UTC, rétention locale 3, exercice de restauration dans un conteneur temporaire sans réseau, aucun changement dans la production TAKATAK. Aucun nouveau coût récurrent, contrat, tarif ni accès de tiers créé. Le seuil d'alerte est 2 jours, mais un canal reste requis; les copies R2 et leur rétention 14 restent à réaliser avec les accès du propriétaire.


## Demande d'exécution du 24 octobre 2026

Le propriétaire a demandé de réaliser les six actions d'activation (IA, téléphone réel, magasins, CRTC, mesure/pub, sauvegardes) et d'indiquer les accès manquants. Cette demande autorise le travail de préparation et de configuration correspondant; elle ne constitue pas une preuve de conformité, de livraison des tests ou d'approbation des magasins. Les tests d'urgence suivent leur protocole et la lettre CRTC reste soumise aux faits vérifiés et à la revue du juriste. Aucun changement de prix, fournisseur ou règle de coûts n'a été décidé lors de cette intervention. Dossier de suivi : `MIMT-ACTIVATION.md`.


Dernière consolidation : 2026-10-14. Une proposition non validée n'est pas une décision. Ne pas modifier prix, coûts récurrents, opérateurs ou garanties réglementaires sans approbation explicite.

| Date | Décision | Raison / conséquence |
| --- | --- | --- |
| 2026-10 | **TAKATAK** reste la source maîtresse d'identité, des espaces de travail et des habilitations; **MIMT** reste une application autonome avec comptes et données télécom privés. | Utiliser le lien OAuth2/OIDC PKCE et JWT serveur; pas de CRM maître parallèle ni de mélange multi-entreprises. |
| 2026-10-10 | **Pas de nouveau projet Supabase payant.** PostgreSQL privée `mimt-prod-postgres` sur l'environnement Coolify déjà utilisé. | Ne pas recréer un projet Supabase facturable ni connecter les tables du tableau de bord TAKATAK à l'API télécom. Assurer backups et capacité serveur. |
| 2026-10-20 | **Règle du propriétaire : jamais de perte par client.** Coût Twilio au pire cas ≤ 70 % du prix après frais Stripe. Gamme de lancement : Gratuit sans numéro (entre applications, pub), **Essentiel 12,99 $** (code interne `lock`, numéro compris), Premium 29,99 $ (200/300 min), Affaires 34,99 $/ligne (300/400 min), Affaires Pro 44,99 $/ligne. Vrai numéro payé d'avance; essai de 7 jours facultatif, carte exigée. | `docs/MIMT-UNIT-ECONOMICS.md`. Le code `lock` reste dans la base, Stripe et les SKU des magasins; seul le nom affiché change. Un forfait qui casse la règle fait échouer la CI et refuse le démarrage de l'API. Remplace les deux lignes du 2026-10-10 ci-dessous. |
| 2026-10-27 | **Annuel : 12 mois pour le prix de 11** (« un mois gratuit si t'achètes pour un an ») pour Essentiel, Premium, Affaires et Affaires Pro. Plafond annuel distinct `MAX_COST_SHARE_YEARLY = 0,80`, jamais au-delà de 100 % (perte); la règle mensuelle de 70 % reste inchangée. **Missions MIMT** : minutes en prime vérifiées par le serveur, une fois par compte, 150 min au plus, coupe-circuit `MISSIONS`. | Coût du mois gratuit au pire cas : Essentiel 70,6 %, Premium 75,4 %, Affaires 74,6 %, Affaires Pro 72,8 % (`MIMT-UNIT-ECONOMICS.md`). Règles et limites juridiques des missions : `MIMT-MISSIONS.md` (aucune récompense d'avis, de « j'aime » ou de partage social, aucun hasard). Branche `claude/missions`. |
| 2026-10-10 | ~~Maintenir les tarifs approuvés calculés selon les coûts : Premium 19,99 $/mois, Affaires 34,99 $/ligne/mois, Affaires Pro 44,99 $/ligne/mois.~~ Remplacé le 2026-10-20. | Ne pas appliquer les réductions de prix proposées dans `MIMT-PARITY.md` sans nouvelle décision. |
| 2026-10-10 | ~~Forfait gratuit limité à 30 minutes sortantes mensuelles~~ (remplacé le 2026-10-20 : Gratuit sans numéro); publicité récompensée pour du temps additionnel. | Ne pas annoncer un illimité gratuit; préserver les contrôles antifraude et la priorité 9-1-1. |
| 2026-10 | Français d'abord; identité visuelle MIMT bleu électrique sur marine profond, vert réservé à l'état. | Respecter `docs/BRAND.md` pour Web, mobile et business. |
| 2026-10 | Publication automatique du **site vitrine seulement** après CI réussie sur `main`; webphone et API restent manuels jusqu'à la levée des blocages. | Bloquer le rollback par ancienne CI, attester le commit par un manifeste public; ne pas confondre publication du marketing avec lancement télécom. |
| 2026-10 | **9-1-1 n'est jamais bloqué par les limites de forfait, solde ou suspension.** | Les avis, adresses, partenaires d'urgence et tests réels suivent leur procédure et autorisations; jamais de faux appel d'urgence. |
| 2026-10 | Twilio pour Voice/SMS et intégration TAKATAK; Stripe pour la facturation selon le périmètre défini dans le code. | Activer en production seulement lorsque clés, webhooks, responsabilités contractuelles et conformité sont prouvés. |
| 2026-10 | Vidéotron ou autre revendeur nécessite un accord et une API officielle. | Conserver l'adaptateur sandbox inactif côté production jusqu'à entente et validation. |
| 2026-10-22 | **Écran verrouillé d'un appel entrant :** titre « Appel entrant » / « Incoming call », corps limité à un @nom ou un numéro E.164, ouverture de `/appels`, expiration 60 secondes. Pas de notification si l'appel est refusé, bloqué, renvoyé ou envoyé en messagerie. Le héros de mimt.ca dit les textos gratuits avec @nom et le plafond d'appels entre applications du forfait Gratuit (`PLANS.free.caps.onNetMinutes`, 120), sans appeler ces appels illimités. | Un écran verrouillé n'est pas un lieu privé (Loi 25). Le plafond vient du forfait, pas d'une phrase marketing. |

## Décisions non prises ou restant à documenter

- Responsable des renseignements personnels, raison sociale finale, rétention des enregistrements, établissement des avis 9-1-1, ententes de transfert IA/Loi 25.
- Coûts et tarification finale des numéros additionnels, options interurbaines/internationales et offres de revente, lorsque marquées provisoires.
- Modalités de sauvegarde, espace libre sur Coolify et preuve de restauration; contrat et configuration du fournisseur de secours.
- Activation commerciale effective des appels, textos, paiements, stores et revente : **pas encore approuvée**.

Toute décision future doit citer le dossier/issue/PR où elle a été acceptée, et mettre à jour cette page et la file des tâches.


## Reprise MIMT mobile — 2026-12-08 16:46 HNE
- **Verdict : NON TERMINÉ / lancement bloqué propriétaire.** Main au début de la passe : 818bea535d28f70cd978c82bf7bd52c9421a45c4. CI exacte 48163631125 SUCCESS (check, e2e); PostgreSQL 48163631086 SUCCESS (repo-contract-tests, postgres-schema). Build mobile 48136686463 SUCCESS sur SHA mobile fusionné 13f2ba33be46eb6686a903f1c21a655fc60ca5d7 : Android, iOS Simulator, Huawei companion et Amazon companion tous SUCCESS; debug/test uniquement, pas de binaire signé ni QA appareil réel. PR #145, #146, #147, #149, #150, #151, #152 et #153 fusionnées. Aucun Mobile test build sur SHA main 818bea53 exact.
- Page publique mimt.ca indique toujours « Apps iPhone et Android : soyez avisé à leur sortie »; aucune fiche magasin publique. app.mimt.ca et api.mimt.ca/readyz non accessibles depuis l'environnement; pas de preuve fraîche de publication API/app. Ne pas déclarer LIVE.
- Bloqueurs : comptes/fiche Play et App Store Connect, signatures EAS, Firebase/FCM et APNs VoIP, secrets de build uniquement dans consoles sécurisées, AAB/IPA signés, QA iPhone/Android réels, push et appels non urgents autorisés, Amazon/Huawei comptes/appareils et limite push, revue Loi 25/ÉFVP/9-1-1. API production reste gated O-14/Coolify/COOLIFY_TOKEN/EMAIL_API_KEY; pas de contournement.
- Benchmark mobile Fongo Works : avantage MIMT = SMS/MMS natifs, IA, masquage, TAK Auth multi-entreprises; Fongo garde un prix Pro agressif et une app déjà établie. RingCentral RingEX est le benchmark PBX; rapport conservé.
- Cette passe n'a effectué aucun paiement, changement de secret/console, appel réel, test 9-1-1, déploiement, publication ou soumission magasin. Rapport complet : docs/MIMT-MOBILE-FINALIZATION-2026-12-08.md.
