# MIMT sur Amazon Appstore (tablettes Fire) et Huawei AppGallery

> Mise à jour du 13 décembre 2026. Utiliser les [fiches et contrôles de publication actuels](ANDROID-2026-12-13.md). Les procédures ci-dessous documentent les préparatifs antérieurs.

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
| Réception d’appels | À vérifier avec Firebase sur appareil | Non certifiée, même application ouverte |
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

Sans compte Expo, dans une copie de travail neuve et isolée sur un ordinateur avec Android SDK et JDK 17 (même chaîne que `mobile-android.yml`) :

```sh
pnpm install --frozen-lockfile && pnpm --filter @mimt/shared build
cd apps/mobile
export STORE_TARGET=amazon APS_ENVIRONMENT=production NODE_ENV=production
npx expo prebuild --platform android --no-install
cd android && ./gradlew :app:assembleRelease      # signature : mêmes variables ORG_GRADLE_PROJECT_MIMT_UPLOAD_* que le workflow
```

Contrôle sans rien construire : `STORE_TARGET=amazon npx expo config --type public --json` doit montrer `"storeTarget":"amazon"`, `"storePurchases":"companion"`, `"androidPush":false`, `"adsEnabled":false` (c'est ce que vérifie `src/build/storeTarget.test.ts`).

Vérifier la compatibilité du certificat avec la version installée avant chaque mise à jour. Une clé de téléversement Play et la clé de signature finale peuvent différer. Ne pas changer de clé ni désinstaller l’application pour contourner un conflit.

### Notifications natives (HMS Push Kit, Amazon ADM) — audit du 14 décembre 2026

**Statut : sources natives préparées, mais aucune intégration fournisseur active, aucun build SDK certifié, aucun essai physique et aucune publication magasin.** PR #155 (contrat fournisseur API + émetteurs serveur) et PR #189 (adaptateurs Kotlin, plugin Expo de préparation et tests) sont maintenant fusionnées. Leur fusion ne signifie pas que le push HMS/ADM fonctionne en production.

Ce qui est présent dans le dépôt :

- **API** : `POST /v1/push/register` accepte `provider` (`fcm`, `apns`, `hms`, `adm`); migration `0039_push_token_provider.sql` et compatibilité `0040_push_token_legacy_defaults.sql`.
- **Serveur** (`apps/api/src/services/nativePush.ts`) : émetteurs Huawei et Amazon, activés seulement si les variables `HMS_PUSH_APP_ID` + `HMS_PUSH_APP_SECRET` ou `ADM_CLIENT_ID` + `ADM_CLIENT_SECRET` sont présentes. Les valeurs n'ont pas été lues. Leur présence dans Coolify n'est pas vérifiée.
- **Sources Android** : `apps/mobile/native-push/common/NativePushToken.kt`; Amazon `MimtAdmPush.kt` et `MimtAdmPushPackage.kt`; Huawei `MimtHmsPush.kt`, `MimtHmsPushPackage.kt` et `MimtHmsMessageService.kt`. Le plugin `apps/mobile/plugins/withNativePushPreparation.js` et ses tests Node existent.
- **Routage JS** : `STORE_TARGET=amazon` choisit ADM et `huawei` choisit HMS. L'API de jeton attend le module natif correspondant.

**Blocage d'intégration vérifié :** `apps/mobile/app.config.ts` ne référence pas `withNativePushPreparation.js`. Les modules Kotlin ne sont donc pas copiés/enregistrés dans le prebuild courant; le chemin `NativeModules.MimtAdmPush/MimtHmsPush` ne dispose pas d'un module installé et `getNonGoogleToken` reste un no-op (`null`). Les tests Node du plugin vérifient des transformations isolées; ils ne prouvent ni le prebuild Expo réel ni une compilation des SDK fournisseurs.

Limites par fournisseur :

- **Amazon ADM** : `MimtAdmPush.getToken()` lit `registrationId` et lance `startRegister()` si le jeton manque. Le commentaire Kotlin indique qu'un service de callback reste requis; aucun `ADMMessageHandlerBase`/service de réception n'est présent dans les sources Amazon. Le JAR ADM sous licence et `api_key.txt` ne sont pas dans le dépôt. Le plugin ne peut pas produire un build ADM certifié sans ces éléments.
- **Huawei HMS** : `MimtHmsPush` contient `getToken()`, `getStoredToken()` et `drainMessages()`; `MimtHmsMessageService` stocke le jeton et les données reçues dans les préférences locales. Toutefois, le contrat JS courant n'appelle que `getToken()`; aucun pont ne vide la file ou n'affiche les notifications dans l'interface. Le rafraîchissement du jeton n'est pas réinscrit côté API. Le plugin ajoute le dépôt Maven et le SDK Push Kit, mais aucun `agconnect-services.json` ni plugin Gradle AGConnect (`agcp`) n'est fourni/configuré dans cette branche.
- **Appels** : Twilio Voice livre ses invitations natives par FCM/APNs, pas par HMS/ADM. Une alerte de données HMS/ADM ne constitue pas une invitation Voice et ne prouve pas qu'un appel reste répondable après réveil de l'application.

Étapes restantes, sans contournement des accès propriétaire :

1. **Huawei** — le propriétaire crée/active l'application AppGallery Connect et Push Kit, fournit `agconnect-services.json` comme fichier secret hors Git et approuve/configure la version du plugin AGConnect. Ensuite seulement, câbler le plugin opt-in, la rotation du jeton, le traitement des messages et les notifications.
2. **Amazon** — le propriétaire crée l'application ADM et fournit le JAR officiel sous licence ainsi que `api_key.txt` comme secrets de build hors Git. Ensuite seulement, ajouter le service de callback ADM, l'enregistrement du jeton et le traitement des messages.
3. **Serveur** — l'opérateur configure, si autorisé, les variables HMS/ADM dans Coolify; aucune valeur secrète ne doit être copiée dans Git ou dans les notes.
4. **Vérification** — compiler chaque cible par un vrai prebuild/Gradle avec les dépendances officielles, puis tester sur une vraie tablette Fire et un vrai appareil Huawei (application ouverte, arrière-plan et fermée; renouvellement/révocation du jeton; notification et parcours d'appel).
5. Ne jamais annoncer le push ou la réception d'appels comme fonctionnels et ne soumettre aucun magasin avant les essais physiques, la signature et une autorisation distincte.


## 2. À cocher avant de soumettre

### Amazon Appstore (tablettes Fire)
- [ ] **P** Compte Amazon Developer de GROUPE TAKATAK (identité, fiscalité, paiements).
- [ ] **P** Décision : une app sans réception d’appels certifiée ni achats intégrés convient-elle sur Fire ? (Les téléphones Android sont fermés aux nouvelles apps depuis le 20 février 2025.)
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

Sur cet appareil : la réception des appels entrants et des notifications n'est pas encore certifiée, même lorsque l'application est ouverte. Un forfait acheté sur mimt.ca est reconnu dans l'app; aucun achat n'est offert dans l'app.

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

On this device: incoming calls and notifications have not yet been certified, even while the app is open. A plan bought on mimt.ca is recognized in the app; no purchase is offered in the app.

9-1-1: MIMT is not a traditional phone service. 9-1-1 calls have limits (Internet or power outage, address to keep up to date). You read and accept them in the app before your first call. Keep another way to reach emergency services.

Made in Québec by GROUPE TAKATAK.
Privacy: https://mimt.ca/en/privacy/
```

- **What's new:** `First MIMT release for this device. Reminder: 9-1-1 has limits, see the notice in the app.`

### Visuels

Marque : bleu électrique sur marine profond, le vert seulement pour les états (`docs/BRAND.md`). Déjà disponibles : icône (`apps/mobile/assets/icon.png`, 512 : `assets/brand/play-icon-512.png`) et image de présentation (`assets/brand/play-feature-graphic.png`, 1024 × 500). Les captures doivent venir de l'appareil réel (tablette Fire, Huawei) avec un compte de démonstration, jamais de vrai numéro de client.

## English summary

Amazon (Fire tablets only: Amazon stopped taking new apps for Android phones on 20 Feb 2025) and Huawei AppGallery have no Google services, so the MIMT build for them (`STORE_TARGET=amazon|huawei`, APK profiles in `eas.json`) runs in companion mode with no Firebase, no push, no ads: incoming call delivery has not yet been certified, even while the app is open, and nothing is sold in the app. Both listing texts above say so. Owner gestures: developer accounts and identity, signing keys, real-device tests and screenshots, store forms, and the decisions on Huawei Push Kit / IAP Kit and Amazon IAP. Nothing was submitted or tested on a device.
