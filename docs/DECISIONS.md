## 2026-12-16 — Affichage public du forfait gratuit : correction en brouillon, aucune publication

Le contrôle de la vitrine a révélé des montants publics numériques pour le forfait Gratuit : page /forfaits (via `price()`), FAQ FR/EN, `llms.txt`, JSON-LD (Offer à 0.00) et texte source des cartes OG. La branche `codex/mimt-no-public-zero-price-20261216` prépare uniquement le libellé « Gratuit / Free » et la mention « avec publicités / with ads ». Les valeurs de `PLANS`, les prix payants, taxes et calculs ne changent pas. Le forfait reste réellement gratuit; aucun tarif client payant n'est modifié.

**Blocages avant fusion/publication :**
- Les PNG `apps/web/public/og/plans-fr.png` et `plans-en.png` sont des artefacts commités et doivent être régénérés à partir de `apps/web/scripts/og-cards.mjs`; ils n'ont pas encore été remplacés dans cette branche.
- La modification des cartes de prix/FAQ est visible. Brouillon seulement; Matt doit approuver explicitement chaque élément visuel avant fusion et toute publication. Aucun déploiement, merge ou prix modifié.
- CI doit être relue sur la tête finale. Ne pas confondre le code source OG modifié avec les PNG publics déjà commités.

Signé : OpenAI ChatGPT GPT-6.2 — 2026-12-16.

---

## 15 décembre 2026 UTC — Santé du tableau de bord interne

Séparer la disponibilité API/base de données des preuves de version et de fonctionnement télécom. Afficher un état inconnu si la réponse est ambiguë. Lire les données publiques sans identifiant après vérification des droits du personnel. Conserver les diagnostics techniques hors du HTML et tester la page construite avec une API locale.

## Compléments historiques conservés de la branche #219

Pour #128, seul un manifeste antérieur valide, une cible unique, une file sans tâche pour cette application et une dernière lecture inchangée de `main` permettent une demande non forcée. La confirmation publique exige deux réponses HTTP 200 directes. La cadence de 20 secondes sur 120 essais tient compte du build de 38 min 42 s observé le 15 décembre. Aucune relance depuis cette branche de revue.

## 15 décembre 2026 UTC — Dépendances et artefacts du portail

Utiliser Vitest 4.1.12 et le couple compatible WebSocket 8.23.2 / Fastify WebSocket 11.3.8. Conserver les assertions d’authentification. Éviter les substitutions ESM ou de version majeure incompatibles avec Expo. La livraison du portail exclut les cartes de source du répertoire statique.

## 15 décembre 2026 UTC — Reprise de la vitrine et preuves de publication

Pour #128, seul un manifeste antérieur valide, une cible unique, une file sans tâche pour cette application et une dernière lecture inchangée de `main` permettent une demande non forcée. Si la fiche ne fournit aucun identifiant numérique, la ressource et son historique doivent le confirmer avant toute décision. La confirmation publique exige deux réponses HTTP 200 directes. La cadence de 20 secondes sur 120 essais tient compte du build de 38 min 42 s observé le 15 décembre. Aucune relance depuis cette branche de revue.

La correspondance du domaine peut servir à trouver un candidat pour la lecture seule, jamais à autoriser une écriture. Toute page incomplète, erreur enveloppée ou confirmation multiple laisse la reprise non vérifiée.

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
- `api.mimt.ca/healthz` HTTP 200, `ok`.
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
## Décisions de relève — 14 décembre 2026
1. **NO-GO LIVE :** la dernière preuve exacte est 0/3 SHA alignés; HTTP 200 et /healthz ne remplacent pas la convergence de release.
2. **Coolify :** aucun diagnostic racine à partir des journaux du classifier vides; lecture privée opérateur obligatoire avant toute action.
3. **PR #204 :** correction smoke complète et matrice 15/15 sur son HEAD; garder DRAFT tant que l'accord de fusion n'est pas explicite. Ne pas publier APK test.
4. **PR #213 :** ne pas dupliquer le correctif #204; réconcilier seulement après résolution de la branche #206.
5. **PR #212 :** conserver le jumelage avec TAK Auth #3; pas de fusion/déploiement isolé avant validation JWKS, KIDs, issuer, clients, redirects et nonce.
6. **PR #208/#209/#211/#215 :** CI verte sur leurs HEAD de PR n'est pas une preuve main/LIVE; revalider l'intégration et les bases avant toute fusion.
7. **API :** auto-deploy désactivé par décision O-14; publication manuelle + SMTP privé propriétaire. Aucun email dans cette reprise.
8. **Concurrent :** Fongo gagne sur prix d'entrée; aucun changement tarifaire MIMT sans décision propriétaire. Aligner la disponibilité affichée de MIMT Affaires avant de prétendre à un service prêt.
9. **Sécurité :** pas de secret, code OTP, appel/SMS réel, paiement, reset/logout ou soumission magasin.
