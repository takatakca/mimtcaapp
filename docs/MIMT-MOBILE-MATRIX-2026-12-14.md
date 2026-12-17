# MIMT — Matrice mobile et preuves Huawei/Amazon — 14 décembre 2026

## Résultat vérifié

La matrice mobile complète est réussie sur la branche candidate de correction du smoke Android, pas sur main :

- PR #204, branche fix/mimt-android-area-smoke-20261213, HEAD 03ebdeb6e95bed16164a57c27dd02bcf6c229df1, base main 1cbdef3902c1a21004d92962f4171579007b37c4.
- CI #49212846529 : SUCCESS.
- Mobile #49212846538 : SUCCESS, 15/15 jobs de build et lancement :
  - 8 builds : Android, iOS Simulator, Amazon, Huawei, Samsung, APKPure, Aptoide, Uptodown.
  - 7 lancements sur émulateurs : Android + les six canaux compagnons.
  - publish-android-test SKIPPED, attendu sur pull_request. Aucun APK public n'a été publié.
- PR #204 reste OPEN/DRAFT et non fusionnée. Cette preuve qualifie son HEAD exact seulement; elle ne signifie pas que le correctif est sur main ou en production.

## Vérification des APK Huawei et Amazon

Les artefacts ont été téléchargés depuis GitHub Actions, leurs SHA-256 internes vérifiés localement avec sha256sum -c, puis leurs journaux de validation et de lancement relus.

| Cible | Artifact | APK SHA-256 | Résultat |
|---|---:|---|---|
| Huawei | 16717753147 | f9913d4516e617a1fe19dab5a13611e2cf8d360f5c11e3b7eac74297410a584d | Build, signature test, config, install et lancement PASS |
| Amazon | 16717999657 | 702eb019c9cf801be2257ba642a768b9b54d3bc89c4cd7f82877b120c758ba3d | Build, signature test, config, install et lancement PASS |

- Version 0.1.0, versionCode 274, minSdk 24, targetSdk 36, package ca.mimt.app.
- Le script android-package.sh a exécuté apksigner verify et aapt dump badging, puis vérifié le package, MainActivity, RECORD_AUDIO, absence des permissions Play Billing/AD_ID/AdServices sur les cibles compagnons et le bundle JS.
- La configuration Expo embarquée confirme distributionChannel/storeTarget correspondant à Huawei ou Amazon, storePurchases=companion, ads=false et androidPush=false/FCM=false.
- Les deux APK ont été installés et lancés à froid sur Android 35 AOSP générique (tag default, sans Google Play services), avec capture FR/EN, Premium, indicatifs 514/51/999/438, état du téléphone, connexion et formulaire d'inscription vide. Les artefacts de captures ont leurs propres SHA256SUMS vérifiés.
- Le parcours 438 a affiché « Impossible de vérifier les disponibilités. Réessayez dans un instant. » : le smoke valide l'état d'indisponibilité et non l'inventaire réel de numéros.
- Le test n'a pas saisi de numéro, demandé de code OTP, envoyé de texto, placé d'appel ou testé le 9-1-1.

Liens :
- Mobile #49212846538 : https://github.com/takatakca/mimtcaapp/actions/runs/49212846538
- CI #49212846529 : https://github.com/takatakca/mimtcaapp/actions/runs/49212846529
- Huawei APK : https://github.com/takatakca/mimtcaapp/actions/runs/49212846538/artifacts/16717753147
- Amazon APK : https://github.com/takatakca/mimtcaapp/actions/runs/49212846538/artifacts/16717999657
- Huawei captures : https://github.com/takatakca/mimtcaapp/actions/runs/49212846538/artifacts/16718182634
- Amazon captures : https://github.com/takatakca/mimtcaapp/actions/runs/49212846538/artifacts/16719045377

## Pourquoi l'autre matrice PR #213 était en échec

Le run #49313836632 sur HEAD c80ba9ad0d9aefdabf47e2f081dcc267323fd3bd a terminé FAILURE :
- Les 8 builds Android/iOS/6 cibles compagnons ont tous réussi.
- Android main + 4/6 lancements compagnons ont réussi, dont Huawei et Amazon.
- Seuls APKPure et Uptodown ont échoué dans l'automatisation UI, à l'étape de découverte du champ : « Expected one native area code input ». Le binaire s'installait et MainActivity démarrait.
- La branche PR #204 contient déjà le diagnostic/découverte UI bornée, les assertions de focus/chiffres conservées et 8 tests hermétiques. Sur son HEAD exact, APKPure et Uptodown passent. Ne pas dupliquer le correctif ni affaiblir les assertions.

## Limites restantes — pas des builds store

- Les APK sont des binaires de test debug-signed, pas des packages signés pour publication.
- L'émulateur est Android AOSP générique, pas un téléphone/tablette Huawei ni Fire/Amazon physique.
- L'APK Huawei/Amazon n'active pas la réception push fournisseur : app.config embarque androidPush=false, FCM=false; withNativePushPreparation est staged mais non référencé dans app.config.ts. ADM requiert encore JAR officiel sous licence, api_key.txt et service callback; HMS requiert agconnect-services.json, AGCP et pont JS de réception. Aucun secret ne doit être commité ou copié dans Drive.
- Aucune connexion de console magasin, signature officielle, soumission, QA physique, réception de push ou test d'appel réel n'a été effectuée.
- Les builds restent sur PR #204 DRAFT. Toute fusion/retargeting attend une décision propriétaire explicite.

