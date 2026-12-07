# MIMT — Plans de build des trois specs déposées (6 décembre 2026)

**Statut : l'étape 1 backend/partenaire est AUTORISÉE par ordre direct de Matt (relayé par Taktak, 6 décembre 2026) : vérification de la synchro du groupe + appel test (855) par l'API (PR #131). La règle « étape 1 non autorisée » ajoutée plus tôt est annulée; la suite du build se choisit selon cet ordre.** Le propriétaire choisit la spec (ou l'ordre) ; ne pas en choisir une par défaut.
Base vérifiée : `main` `8c48b248`. Lecture des trois specs à cette tête ; ce qui est « en place » vient du code (routes, migrations 0001–0030) ou est attribué à la spec quand je ne l'ai pas revérifié.

**Hors périmètre de MIMT :** `knowledgeAI/` (dossier de marque, voir `docs/BRAND.md`) est tenu par KNODLEDGE, pas par l'agent MIMT. Ne rien y écrire ni demander d'y écrire sans passer par KNODLEDGE.
**Ne pas toucher :** les `TODO(launch)` AdMob (`apps/mobile/src/services/ads.ts`). 9-1-1 n'est jamais bloqué.

## Écarts à corriger dans les specs avant de bâtir

| Spec | Passage périmé | Réalité sur `main` |
| --- | --- | --- |
| `MIMT-CLONE-SPEC.md` §7–8 | « PR #102 non fusionnée », consentements « fait, PR #102 » | migration `0029_partner_consent.sql` et `test/partnerConsent.test.ts` présents sur `main` |
| `MIMT-CLONE-SPEC.md` §4, §7 | consultations vidéo « en cours, branche `claude/connect-video` » | migration `0030_partner_consultations.sql` et `test/partnerConsultations.test.ts` sur `main` |
| `MIMT-DASHBOARD-SPEC.md` en-tête | « gel du VPS : aucune fusion ni déploiement » | gel levé de fait : #118 à #129 fusionnées, trois surfaces servies à `8c48b248` (run 47689185048) |
| `MOBILE-APP-SPEC.md` §1.3 | redéploiement API « à confirmer » | confirmé pour `8c48b248` ; les points appareils réels et magasins restent non prouvés |

## Plan A — `MOBILE-APP-SPEC.md` (application native, Expo / React Native)

- **Périmètre :** livrer sur appareils réels l'app `apps/mobile` (appels CallKit/ConnectionService, SMS/MMS, messagerie vocale, TAK Auth, push, 9-1-1, paliers et IAP, pubs récompensées).
- **Déjà en place (selon la spec, audit du 4 décembre) :** application Expo SDK 57 complète, tous les endpoints consommés ont leur route côté API, `TODO(device)` FCM et `TODO(brand)` CallKit résolus (#118).
- **Reste, par la spec :** `EAS_PROJECT_ID`, `google-services.json`, clé de compte de service Play, certificats push Twilio (APNs VoIP + FCM) ; tests sur appareils réels ; builds EAS ; nouveaux `kind` de récompenses (`TODO-API`) ; carnet serveur optionnel.
- **Dépendances propriétaire :** comptes Apple/Google, certificats, Firebase, clé Play, ÉFVP Google (Loi 25) avant les vrais identifiants AdMob. Aucune de ces valeurs ne va dans le dépôt, le journal ou une URL.
- **Étapes proposées :** (1) inventaire des variables EAS manquantes, sans valeurs ; (2) build `development` Android puis iOS ; (3) test appel entrant/sortant réel, 9-1-1 inclus, sur le numéro de test autorisé ; (4) `preview` interne ; (5) soumission piste interne.
- **Risque :** aucune preuve d'appel natif réel dans le dépôt ; ne jamais écrire « vérifié » avant un appel sur appareil.

## Plan B — `MIMT-DASHBOARD-SPEC.md` (tableau de bord « Téléphonie d'affaires », `apps/dashboard`)

- **Périmètre :** module « Téléphonie d'affaires » : aperçu, bibliothèque d'heures et de fériés, groupes de recherche (assistant en 4 étapes), réceptionniste automatique multi-niveaux, bibliothèque d'accueils et musique d'attente, afficheur et réglages par utilisateur. Section « Sans-fil » seulement après la décision 11.1.
- **Déjà en place :** données du standard (membres, postes, groupes, menu vocal, heures) dans `pbx/engine.ts` et `pbx/router.ts`, routes `business`, `twilioPbx`, `twilioGreeting`, `voicemails`; groupes simultanés/séquentiels, délai, repli messagerie, filtres disponible et consentant.
- **À faire (ordre de la spec §12) :** 2 heures/fériés nommés réutilisables → 3 groupes (numéro externe, horaire propre) → 4 réceptionniste (périodes, sous-menus, composer par nom, éditeur d'arbre) → 5 accueils et musique (ffmpeg, voix IA) → 6 afficheur/double identité → 7 aperçu.
- **Dépendances :** décisions de Matt §11 (sans-fil, migration des menus, fichiers `.wav`) ; CNAM canadien à vérifier ; migrations nouvelles (≥ 0031) avec contrat Postgres en CI.
- **Étape 1 proposée :** bibliothèque d'horaires (base des étapes 3 et 4), un chantier, une PR, tests mémoire + Postgres.
- **Contrainte :** logique reproduite, pas la marque ni les textes d'un tiers ; français d'abord ; charte `docs/BRAND.md`.

## Plan C — `MIMT-CLONE-SPEC.md` (fonctions backend + API partenaire BesoinAvocat)

- **Périmètre :** fonctions PBX, IA, messagerie et API partenaire (consentement bilatéral granulaire, `partner_origin` partout, webhooks signés).
- **Déjà en place :** consentements (0029), consultations vidéo (0030), statut forfait et portabilité (#100), groupes simultanés/séquentiels, boîte vocale, journal d'appels, reprise atomique des appels (#122/#125/#126), diagnostic admin du 855 (#124).
- **Reste, par priorité de la spec :** P1 journal d'appels filtré `partner_origin`, présence dérivée des statuts d'appel, bouton Équipe avec journal des tentatives, avis SMS/courriel de message vocal, interrupteur IA d'organisation ; puis P2 rapports, blocage et filtrage, menu vocal et départements, SMS bidirectionnel groupes/rappels/ARRÊT, rendez-vous.
- **Dépendances :** les 12 questions ouvertes de la spec §9 (portabilité, données au Canada, enregistrement, contenu des messages vocaux, règle d'équipe, qui paie l'usage…). Plusieurs bloquent le code (ex. rétention, contenu vocal).
- **Étape 1 proposée :** journal d'appels partenaire filtré par `partner_origin` (P1, indépendant des décisions ouvertes).

## Recommandation

Le 855 d'abord : les étapes propriétaire de `docs/MIMT-REDEPLOY-BESOINAVOCAT.md` (diagnostic admin, appels A/B/C) conditionnent tout. Ensuite le **plan C, étape 1** (P1 BesoinAvocat, pas de décision externe) ; le plan A dépend de comptes et certificats du propriétaire ; le plan B attend les décisions §11.
