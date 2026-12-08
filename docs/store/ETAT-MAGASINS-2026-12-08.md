# MIMT mobile : présence dans les magasins (état du 8 décembre 2026)

App : **MIMT**, paquet `ca.mimt.app` (`apps/mobile`, Expo). Constat fondé sur des preuves seulement; « non vérifié » veut dire que le conteneur n'a pas pu l'atteindre, pas que c'est faux. Textes de fiche Google Play : `google-play.md`. Amazon et Huawei : `AMAZON-HUAWEI.md`. Plan général : `APPS-PARTOUT.md`.

English summary at the end.

## 1. Où en est chaque magasin (preuves)

| Magasin | Statut | Preuve (8 décembre 2026) |
|---|---|---|
| **Google Play** | **Pas de fiche publique** (rien n'indique un compte ni une app créés) | `https://play.google.com/store/apps/details?id=ca.mimt.app` répond **404** (« Introuvable »), lecture en direct (`maxAge: 0`). Un 404 prouve seulement qu'il n'y a pas de fiche **publique** : une app en test interne ou fermé n'en a pas non plus, et la Play Console n'est pas visible d'ici (non vérifié). Le workflow `Mobile Android (Google Play)` n'a **jamais produit de .aab** : un seul run, [40080169700](https://github.com/takatakca/mimtcaapp/actions/runs/40080169700) (24 octobre, `workflow_dispatch`, branche `main`), échoué à l'étape « Check signing secrets », avant tout build. Les secrets du dépôt ne sont pas lisibles d'ici (l'API Actions est refusée par le proxy) : on ignore s'ils ont été ajoutés depuis; **aucun nouveau run depuis le 24 octobre**. |
| **Apple App Store** (hors demande, pour mémoire) | Aucun build | `Mobile iOS (App Store)` : **0 run** (`gh api .../workflows/mobile-ios.yml/runs`). |
| **Test sans compte** | Existe, **pas un magasin** | `Mobile test builds` : dernier run [47987006196](https://github.com/takatakca/mimtcaapp/actions/runs/47987006196) sur `main` f906bc80, **success** (Android + iOS simulateur, 8 décembre 04:29 UTC). Pré-publication GitHub `mobile-test` avec `MIMT-test.apk` (119 789 568 octets, mis à jour le 8 décembre 04:46 UTC), signé avec la clé de débogage : pour essayer l'app à la main, interdit sur Play. |
| **Huawei AppGallery** | **Non vérifié** (aucune trace trouvée) | Recherche web limitée à `appgallery.huawei.com` : 0 résultat. La fiche AppGallery est rendue par JavaScript et l'identifiant d'app Huawei ne se déduit pas du nom de paquet : impossible de la lire d'ici. Aucun fichier du dépôt, aucune ligne de `docs/` ni lien de mimt.ca ne mentionne une fiche, un compte AppGallery Connect ou un build Huawei. `APPS-PARTOUT.md` ligne 9 : « Non pour l'instant ». |
| **Amazon Appstore** | **Non vérifié** (aucune trace trouvée) | Recherche web limitée à `amazon.com`/`amazon.ca` : aucun résultat MIMT. La page `amazon.com/gp/mas/dl/android?p=ca.mimt.app` a été redirigée vers la page générale « Apps & Games » (aucune fiche affichée), ce qui ne suffit pas à conclure. Aucun compte ni build Amazon dans le dépôt. `APPS-PARTOUT.md` ligne 8 : « Non pour l'instant ». |
| **Site mimt.ca** | Aucun lien vers un magasin | Liens de la page d'accueil (lecture en direct) : app.mimt.ca, /app-web/, /forfaits/, /aide/, etc. Aucun lien Google Play, App Store, Amazon ou Huawei. |

Conclusion : **MIMT n'est visible dans aucun magasin d'applications aujourd'hui, pour autant que les preuves publiques le montrent.** Sur Android, seuls l'APK de test GitHub et l'app Web installable (app.mimt.ca) existent. Ne pas écrire « publié » nulle part.

## 2. Ce qui manque, par magasin

Légende : **P** = geste du propriétaire (compte, identité, paiement, secret, signature légale) ; **C** = Claude peut le faire (fait dans cette branche, ou faisable sans le propriétaire).

### Google Play (le plus avancé)

| # | Élément | Qui | État |
|---|---|---|---|
| 1 | Compte développeur **organisation** GROUPE TAKATAK (25 $ US, D-U-N-S existant Quadro Holdings Ltée) | **P** | à faire (https://play.google.com/console/signup) |
| 2 | Créer l'app `ca.mimt.app` dans la Play Console | **P** | à faire |
| 3 | Clé de téléversement : `bash apps/mobile/scripts/android/create-upload-keystore.sh` sur son ordinateur; 4 secrets `ANDROID_UPLOAD_*` | **P** | **le script était cité par le workflow et le guide mais absent du dépôt (la règle `android/` de `apps/mobile/.gitignore` l'excluait de git) : ajouté ici avec une exception (C)**; le propriétaire le lance et saisit le mot de passe |
| 4 | Projet Firebase + `google-services.json` (secret `GOOGLE_SERVICES_JSON_BASE64`) : sans lui l'app ne sonne pas fermée | **P** | à faire |
| 5 | Compte de service Play (secret `PLAY_SERVICE_ACCOUNT_JSON`) : envoi automatique au test interne (facultatif) | **P** | à faire |
| 6 | Lancer « Mobile Android (Google Play) » (.aab signé, `targetSdk` 36 déjà vérifié dans `google-play.md` § 4) | **P** puis **C** | **C** relit le run et corrige |
| 7 | Fiche FR/EN, catégorie, coordonnées, politique de confidentialité (`https://mimt.ca/confidentialite/`), formulaire Sécurité des données, classification IARC, public cible 18+, suppression de compte (`https://mimt.ca/confidentialite/#suppression`), déclarations d'autorisations | **C** (déjà rédigés dans `google-play.md`) | **P** les saisit dans la console |
| 8 | Icône 512 et image de présentation 1024 × 500 | **C** | faits (`apps/mobile/assets/brand/`) |
| 9 | Captures d'écran de l'**app Android réelle** (2 à 8) | **P** | impossible d'ici (pas d'émulateur ni de téléphone) : voir `google-play.md` § Visuels |
| 10 | Compte d'examen Google (numéro de test + code fixe, adresse 9-1-1 fictive) | **P** | à créer |
| 11 | Vidéo des services de premier plan (microphone) et de l'intent plein écran | **P** | à filmer sur un téléphone |
| 12 | 6 abonnements Play Billing + notifications RTDN (`GOOGLE_PLAY_RTDN_TOKEN`) | **P** | voir `app-store.md` § 9 |
| 13 | Identifiants AdMob réels + variables TAKATAK | **P** | l'app utilise les blocs de test de Google tant qu'ils manquent |
| 14 | Test fermé 14 jours / 12 testeurs | — | **seulement si** le compte est personnel (règle Google) : l'organisation en est exemptée |
| 15 | Relecture juridique (confidentialité, 9-1-1, Data safety), prix à ≥ 13,99 / 32,99 $ ou vente Web seule (`AGENT_HANDOFF.md`) | **P** | à faire |
| 16 | Niveau d'API cible | **C** | rien à faire : API 36 (exigence Google du 31 août 2026, citée dans `google-play.md`) |

### Amazon Appstore (Fire OS) : réaliste pour les **tablettes Fire** seulement

Faits publics (developer.amazon.com, lus le 8 décembre 2026) : l'Appstore **n'accepte plus de nouvelles apps pour les téléphones Android depuis le 20 février 2025** et son support sur appareils Android était annoncé pour finir le 20 août 2025 (fin effective non revérifiée); il reste pris en charge sur **tablettes Fire et Fire TV**. Fire OS accepte un **APK ou un AAB**; `targetSdkVersion` minimal par version de Fire OS : 6 → 25, 7 → 28, 8 → 30, 14 → 34, 16 → 36 (MIMT cible 36, `minSdk` 24). Le SDK de compatibilité de facturation de l'Appstore n'est plus pris en charge à partir du 15 septembre 2026 (extrait de la page devDay 2023).

| # | Élément | Qui | État |
|---|---|---|---|
| 1 | Compte Amazon Developer (gratuit; identité de l'entreprise, fiscalité, paiements) | **P** | à faire (https://developer.amazon.com/apps-and-games/console) |
| 2 | Build sans services Google : `STORE_TARGET=amazon` (mode « compagnon », pas de FCM, pas d'AdMob) + profil EAS `amazon` en APK | **C** | **fait ici** (`app.config.ts`, `eas.json`, 5 tests) |
| 3 | Fiche FR/EN, capture et icône, notes d'examen | **C** | **textes faits** (`AMAZON-HUAWEI.md`); captures **P** (tablette Fire réelle) |
| 4 | Politique de confidentialité (URL), classification de contenu, déclaration du contenu 9-1-1 | **C** textes / **P** saisie | URL prête; formulaire à saisir |
| 5 | Appels entrants quand l'app est fermée : **impossible sans FCM** (Fire OS n'a pas les services Google; Twilio Voice Android ne livre l'appel qu'avec Firebase, d'après ce que le dépôt documente dans `withUnifiedFirebaseMessaging.js`; aucune alternative ADM trouvée dans la documentation lue) | **C** pour dire la limite; décision **P** | le build Amazon sonne **app ouverte** seulement : à dire dans la fiche |
| 6 | Achats : Amazon offre son propre système d'achats intégrés (Amazon IAP; l'obligation de l'utiliser est à confirmer dans sa politique, non vérifiée ici); le mode compagnon n'en vend aucun | **P** (décision) | décision d'affaires : tant qu'on ne vend rien dans l'app Fire, rien à intégrer |
| 7 | Test sur une vraie tablette Fire (micro, audio, `FOREGROUND_SERVICE_MICROPHONE`, mise en page portrait) | **P** | jamais fait; sans lui, ne pas soumettre |
| 8 | Phones Android : **fermé** à toute nouvelle app | — | ne pas viser Amazon pour les téléphones |

### Huawei AppGallery (HMS, sans services Google)

Faits publics (developer.huawei.com, lus le 8 décembre 2026) : la mise en ligne se fait dans **AppGallery Connect** (« Releasing an App (APK) ») : le **nom de paquet** doit être le même dans chaque paquet téléversé et ne doit pas déjà exister sur AppGallery; un **énoncé de confidentialité (URL)** est exigé pour l'examen; les « étiquettes de confidentialité » sont facultatives. Un APK est le chemin documenté; AAB : non vérifié ici.

| # | Élément | Qui | État |
|---|---|---|---|
| 1 | Compte développeur Huawei **entreprise** (vérification d'identité et pièces de l'entreprise; disponibilité pour une entreprise canadienne non vérifiée) | **P** | à faire (https://developer.huawei.com/consumer/en/appgallery) |
| 2 | Créer l'app dans AppGallery Connect avec le paquet `ca.mimt.app` | **P** | à faire |
| 3 | Build sans services Google : `STORE_TARGET=huawei` + profil EAS `huawei` en APK | **C** | **fait ici** |
| 4 | Fiche FR/EN, politique de confidentialité, étiquettes, âge | **C** textes / **P** saisie | **textes faits** |
| 5 | Notifications d'appel : il faudrait **HMS Push Kit** (jeton Huawei, projet AppGallery Connect) **et** un pont vers Twilio, qui n'offre que FCM/APNs pour Voice : **chantier réel, pas une configuration**. Tant qu'il n'est pas fait, le build Huawei sonne **app ouverte** seulement. | **P** décision, **C** étude à part | non prévu |
| 6 | Paiement : Huawei **IAP Kit** à la place de Play Billing; mode compagnon d'ici là | **P** décision | non prévu |
| 7 | Test sur appareil Huawei (sans services Google) | **P** | jamais fait |

### Ce qui est commun et déjà fait (C)

Politique de confidentialité en ligne, page de suppression de compte, avis 9-1-1, icônes et visuels de marque (électrique sur marine), textes FR/EN, tests (111 tests mobiles verts), build de test gratuit.

## 3. Ce que cette branche change

- `apps/mobile/app.config.ts` : variable de build `STORE_TARGET` (`play` par défaut, `amazon`, `huawei`). Pour Amazon et Huawei : mode compagnon forcé (aucun achat), `google-services.json` ignoré, `androidPush` faux, `adsEnabled` faux. **Le build Google Play ne change pas** (test dédié).
- `apps/mobile/src/lib/storeMode.ts` + `src/services/ads.ts` : le SDK Google Mobile Ads n'est pas chargé quand `adsEnabled` est faux.
- `apps/mobile/eas.json` : profils `amazon` et `huawei` (APK, `autoIncrement`); le profil `production` (AAB Play) est inchangé.
- `apps/mobile/.gitignore` + `apps/mobile/scripts/android/create-upload-keystore.sh` : le script manquant (exception `!/scripts/android/`) (clé de téléversement; refuse un dossier dans un dépôt git, ne montre jamais le mot de passe).
- `apps/mobile/src/build/storeTarget.test.ts` : 6 tests. Aucun test existant modifié ni affaibli; le 9-1-1 n'est pas touché.
- Textes et listes : ce document et `AMAZON-HUAWEI.md`.

Rien n'a été soumis à un magasin, aucun secret lu ou écrit, aucune PR ouverte.

## 4. Prochaine action exacte

Propriétaire : (1) créer le compte Play organisation; (2) lancer le script de clé sur son ordinateur et ajouter les 4 secrets `ANDROID_UPLOAD_*`; (3) ajouter `GOOGLE_SERVICES_JSON_BASE64`; (4) lancer « Mobile Android (Google Play) » et dire à Claude le numéro du run. Amazon et Huawei : décider si on veut vraiment une app « ouverte seulement » sans appels entrants fermée, avant d'ouvrir les comptes.

## English summary

As of 8 Dec 2026 MIMT (`ca.mimt.app`) shows no public listing in any store. Google Play: the public details URL returns 404 (a private test track would also 404; the console is not visible from here); the Android workflow ran once (24 Oct, run 40080169700) and failed at the signing-secrets check, so no .aab was ever built; no new run since. App Store: the iOS workflow never ran. Huawei AppGallery and Amazon Appstore: unverified (the listing pages cannot be read from here; no trace in repo, docs or the mimt.ca links). Public facts: Amazon stopped accepting new apps for Android phones on 20 Feb 2025, so only Fire tablets are realistic, with APK or AAB, targetSdk 36 on Fire OS 16, and Amazon's own IAP; Huawei needs an AppGallery Connect enterprise account, a unique package name and a privacy URL. Neither store has Google services, so the app cannot ring when closed (FCM, and Twilio Voice offers no HMS or ADM bridge as far as the repo documents) and Play Billing is unavailable. This branch adds a `STORE_TARGET` build switch (amazon/huawei: companion mode, no Firebase, no ads), APK EAS profiles, the missing upload-keystore script, tests, and the listing texts. Owner gestures: developer accounts and identity, signing key and secrets, Firebase, real-device screenshots and tests, review account, store forms, legal review, decisions on Amazon IAP and Huawei IAP/Push.


## 5. Validation CI — 8 décembre 2026, 03:32 EST (état vérifié)

La tête de PR #149 b64e7df4594df3ed87b78afb23607667b24d9201 a terminé le workflow « Mobile test builds (free, no secret) » run 48017763441 avec les quatre jobs réussis :
- Android test APK : PASS.
- Amazon companion smoke APK : PASS.
- Huawei companion smoke APK : PASS.
- iOS Simulator : PASS.

Artefacts de test (GitHub Actions, expiration prévue 7 janvier 2027) :
| Artefact | ID | SHA-256 | Interprétation |
|---|---:|---|---|
| mimt-android-test-apk | 16148263716 | 10fd825a5d1c26f2d3f8e1efdeb111e63eb2e1be8df13e29d67efab072a6ece7 | APK de test Android |
| mimt-amazon-debug-smoke | 16148792658 | b142a9d6d361b7c32168a07ec4e3f4022fd15906afe6f881c1c9711e14945829 | APK debug sans Google, cible Amazon |
| mimt-huawei-debug-smoke | 16148837236 | 3c83de8bd38f91b4f9d88d70f9d85ff17fdb6c5aabccc68032d4ed97fc01ba8c | APK debug sans Google, cible Huawei |
| mimt-ios-simulator | 16150185571 | a52e431b5458c67649b483d6dc1099ea215dfc3b1409407e04242782e2e152b8 | App iOS pour simulateur, pas archive App Store |

Les jobs Amazon/Huawei ont passé installation pnpm, build shared, typecheck, tests, Expo prebuild sans Google, Gradle assembleDebug et vérification de configuration (companion mode, push/ads désactivés, aucun fichier Google Services). Cela certifie la configuration et la compilation de fumée uniquement.

Ne pas présenter ces fichiers comme des builds magasin : ils sont debug/test, non signés avec une clé upload de magasin. Pas de build Google Play AAB signé, pas de compte Play/Amazon/Huawei validé, pas d'essai sur appareil physique, pas de fiche soumise, aucune publication. L'app Amazon/Huawei sonne seulement lorsque l'app est ouverte; l'appel entrant en arrière-plan nécessite une intégration push native encore absente.

La mention antérieure « aucun build de test construit » est remplacée par ce résultat CI. Les limites magasin et les gestes propriétaire restent inchangés.
