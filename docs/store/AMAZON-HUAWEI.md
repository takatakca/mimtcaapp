# MIMT sur Amazon Appstore (tablettes Fire) et Huawei AppGallery

État et preuves : `ETAT-MAGASINS-2026-12-08.md`. Ces deux magasins n'ont **pas les services Google**. Rien n'est soumis; ce fichier prépare le build, la fiche et la liste à cocher pour le jour où le propriétaire ouvre les comptes.

English summary at the end.

## 1. Ce que fait le build sans services Google

Variable de build `STORE_TARGET` (lue par `apps/mobile/app.config.ts`) : `play` (défaut), `amazon` ou `huawei`.

| | Google Play | Amazon / Huawei |
|---|---|---|
| Paquet | `ca.mimt.app` | `ca.mimt.app` (Huawei : ne doit pas déjà exister sur AppGallery) |
| Fichier | `.aab` signé (workflow `Mobile Android (Google Play)`) | `.apk` (profil EAS `amazon` ou `huawei`) |
| Achats | Google Play Billing (`iap`) | **aucun** : mode « compagnon » (`STORE_PURCHASES` ignoré) ; un forfait acheté sur mimt.ca s'affiche comme actif |
| Firebase / FCM | oui si `GOOGLE_SERVICES_JSON` | **non** (fichier ignoré, `androidPush` faux : l'app n'enregistre pas de push) |
| Appel entrant app fermée | oui | **non** : l'app sonne **ouverte** seulement |
| Publicités (AdMob) | forfait Gratuit | **aucune** (le SDK n'est pas chargé) |
| 9-1-1 | jamais bloqué | jamais bloqué (même code) |

Raison : sans services Google il n'y a ni FCM (donc pas de réveil de l'app pour un appel), ni Play Billing, ni AdMob. Ces limites doivent être **écrites dans la fiche** (voir § 3). Rien dans ces builds n'a été essayé sur une tablette Fire ni sur un Huawei : non vérifié sur appareil.

### Fabriquer l'APK

Avec un compte Expo (propriétaire) :

```sh
pnpm --filter @mimt/shared build
cd apps/mobile
npx eas-cli build --platform android --profile amazon     # ou --profile huawei
```

Sans compte Expo, sur un ordinateur avec Android SDK et JDK 17 (même chaîne que `mobile-android.yml`) :

```sh
pnpm install --frozen-lockfile && pnpm --filter @mimt/shared build
cd apps/mobile
STORE_TARGET=amazon APS_ENVIRONMENT=production NODE_ENV=production npx expo prebuild --platform android --clean --no-install
cd android && ./gradlew :app:assembleRelease      # signature : mêmes variables ORG_GRADLE_PROJECT_MIMT_UPLOAD_* que le workflow
```

Contrôle sans rien construire : `STORE_TARGET=amazon npx expo config --type public --json` doit montrer `"storeTarget":"amazon"`, `"storePurchases":"companion"`, `"androidPush":false`, `"adsEnabled":false` (c'est ce que vérifie `src/build/storeTarget.test.ts`).

Signature : Amazon et Huawei acceptent une clé de signature propre à MIMT. Utiliser la clé de téléversement créée par `scripts/android/create-upload-keystore.sh` est possible, mais mieux vaut une clé **distincte** par magasin (une clé perdue ou refusée ne bloque pas les autres). Détail des règles de re-signature d'Amazon et de Huawei : non vérifié.

## 2. À cocher avant de soumettre

### Amazon Appstore (tablettes Fire)
- [ ] **P** Compte Amazon Developer de GROUPE TAKATAK (identité, fiscalité, paiements).
- [ ] **P** Décision : une app qui sonne seulement ouverte, sans achats, vaut-elle la peine sur Fire ? (Les téléphones Android sont fermés aux nouvelles apps depuis le 20 février 2025.)
- [ ] **C** APK `amazon` construit; `targetSdk` 36 ≥ minimum de chaque Fire OS (6 : 25, 7 : 28, 8 : 30, 14 : 34, 16 : 36); `minSdk` 24.
- [ ] **P** Essai sur une vraie tablette Fire : connexion, appel sortant, micro, haut-parleur, message vocal, texto, mise en page portrait, aucun plantage sans Google (jamais fait).
- [ ] **P** Captures de la tablette (tailles exactes à lire dans la console : non vérifié ici), icône (partir de `apps/mobile/assets/icon.png`).
- [ ] **P** Saisir la fiche (§ 3), l'URL de confidentialité `https://mimt.ca/confidentialite/`, la classification de contenu (mêmes réponses que `google-play.md` § 3 : 18 ans et plus, interactions entre utilisateurs, aucun achat intégré dans ce build).
- [ ] **P** Notes pour l'examen : compte d'examen (numéro de test + code fixe), « ne pas appeler le 9-1-1 », limites sans Google.

### Huawei AppGallery
- [ ] **P** Compte développeur Huawei **entreprise** vérifié (pièces de l'entreprise).
- [ ] **P** App créée dans AppGallery Connect, paquet `ca.mimt.app` (vérifier qu'il n'existe pas déjà).
- [ ] **C** APK `huawei` construit.
- [ ] **P** Essai sur un appareil Huawei sans services Google (jamais fait).
- [ ] **P** URL de confidentialité `https://mimt.ca/confidentialite/` (exigée pour l'examen), étiquettes de confidentialité (facultatives; ne pas cocher « Publicité et marketing » : ce build n'en a pas), classification d'âge.
- [ ] **P** Décisions à part : **HMS Push Kit** pour faire sonner l'app fermée (chantier : Twilio ne fournit que FCM et APNs pour Voice, un pont serveur est à étudier), **IAP Kit** pour vendre des forfaits dans l'app.

## 3. Textes de fiche (français d'abord)

Vérifier chaque ligne avant l'envoi : retirer une ligne plutôt que promettre. Pas de nom de concurrent.

### Français (fr-CA)

- **Titre :** `MIMT : numéro canadien`
- **Description courte :** `Un numéro canadien dans une app : appels, textos et messagerie vocale.`
- **Description :**

```
MIMT met un numéro de téléphone canadien dans votre appareil. Vous appelez et textez par Wi-Fi ou données mobiles, sans changer de forfait.

• Appels et textos au Canada et aux États-Unis, selon votre forfait.
• Messagerie vocale, avec transcription en français sur certains forfaits.
• Sans numéro : textez les autres utilisateurs MIMT avec leur @nom.
• Blocage de numéros, ne pas déranger, renvoi d'appel.
• Réunions vidéo, et outils pour les entreprises (postes, groupes, accueil téléphonique).
• Fonctions d'IA facultatives (résumés de messages vocaux, suggestions de réponse), seulement si vous les activez.

Sur cet appareil : l'app sonne pour un appel entrant lorsqu'elle est ouverte. Les notifications d'appel app fermée ne sont pas offertes sur cet appareil. Un forfait acheté sur mimt.ca est reconnu dans l'app; aucun achat n'est offert dans l'app.

9-1-1 : MIMT n'est pas un service téléphonique traditionnel. Les appels au 9-1-1 ont des limites (panne d'Internet ou de courant, adresse à tenir à jour). Vous les lisez et les acceptez dans l'app avant votre premier appel. Gardez un autre moyen d'appeler les secours.

Fait au Québec par GROUPE TAKATAK.
Confidentialité : https://mimt.ca/confidentialite/
```

- **Nouveautés (première version) :** `Première version de MIMT pour cet appareil. Rappel : le 9-1-1 a des limites, voir l'avis dans l'app.`
- **Catégorie :** Communication. **Site :** https://mimt.ca. **Soutien :** https://mimt.ca/aide/ et info@mimt.ca.

### English (en-CA)

- **Title:** `MIMT: Canadian phone number`
- **Short description:** `A Canadian phone number in an app: calls, texts and voicemail.`
- **Description:**

```
MIMT puts a Canadian phone number on your device. Call and text over Wi-Fi or mobile data, without changing your plan.

• Calls and texts in Canada and the US, depending on your plan.
• Voicemail, with French transcription on some plans.
• Without a number: text other MIMT users with their @name.
• Number blocking, do not disturb, call forwarding.
• Video meetings, and tools for businesses (extensions, ring groups, phone greeting menu).
• Optional AI features (voicemail summaries, reply suggestions), only if you turn them on.

On this device: the app rings for an incoming call while it is open. Incoming-call notifications with the app closed are not available on this device. A plan bought on mimt.ca is recognized in the app; no purchase is offered in the app.

9-1-1: MIMT is not a traditional phone service. 9-1-1 calls have limits (Internet or power outage, address to keep up to date). You read and accept them in the app before your first call. Keep another way to reach emergency services.

Made in Québec by GROUPE TAKATAK.
Privacy: https://mimt.ca/en/privacy/
```

- **What's new:** `First MIMT release for this device. Reminder: 9-1-1 has limits, see the notice in the app.`

### Visuels

Marque : bleu électrique sur marine profond, le vert seulement pour les états (`docs/BRAND.md`). Déjà disponibles : icône (`apps/mobile/assets/icon.png`, 512 : `assets/brand/play-icon-512.png`) et image de présentation (`assets/brand/play-feature-graphic.png`, 1024 × 500). Les captures doivent venir de l'appareil réel (tablette Fire, Huawei) avec un compte de démonstration, jamais de vrai numéro de client.

## English summary

Amazon (Fire tablets only: Amazon stopped taking new apps for Android phones on 20 Feb 2025) and Huawei AppGallery have no Google services, so the MIMT build for them (`STORE_TARGET=amazon|huawei`, APK profiles in `eas.json`) runs in companion mode with no Firebase, no push, no ads: calls ring only while the app is open, and nothing is sold in the app. Both listing texts above say so. Owner gestures: developer accounts and identity, signing keys, real-device tests and screenshots, store forms, and the decisions on Huawei Push Kit / IAP Kit and Amazon IAP. Nothing was submitted or tested on a device.
