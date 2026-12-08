# MIMT Mobile — état de finalisation au 8 décembre 2026, 16:46 HNE

## Verdict
**NON TERMINÉ — lancement mobile bloqué par les prérequis propriétaire et la validation réelle.** Le code mobile et les profils de build sont intégrés à `main`; les tests automatisés sont verts sur la tête mobile fusionnée. Cela ne certifie ni une publication App Store/Google Play, ni une installation sur appareil réel, ni les appels/push en réseau opérateur.

## État GitHub vérifié
- Dépôt canonique : `takatakca/mimtcaapp`, branche `main`.
- Tête au début de cette passe : `818bea535d28f70cd978c82bf7bd52c9421a45c4` (merge #153).
- CI exacte sur cette tête : run `48163631125`, SUCCESS (jobs `check` et `e2e`).
- PostgreSQL sur cette tête : run `48163631086`, SUCCESS (jobs `repo-contract-tests` et `postgres-schema`).
- Build mobile : run `48136686463`, SUCCESS sur le SHA mobile fusionné `13f2ba33be46eb6686a903f1c21a655fc60ca5d7`; quatre jobs SUCCESS : Android, iOS Simulator, Huawei companion smoke APK, Amazon companion smoke APK. Ces artefacts sont des tests/debug, pas des binaires signés de magasin.
- PRs vérifiées fusionnées : #145 (OTP vocal côté API), #146 (bouton mobile « Recevoir le code par appel vocal », FR/EN), #147 (bibliothèque audio et file d'attente PBX), #149 (cibles de build Amazon/Huawei et script de clé), #150 (identité d'appel), #151 (sécurité Auth), #152 (conception TTS). #153 a ensuite été fusionnée; main = 818bea53.
- Aucun run Mobile test builds n'a été trouvé sur la tête main 818bea53 exacte. La certification mobile citée est celle du SHA 13f2ba33, avant les merges backend/docs ultérieurs. Le statut combiné GitHub de 818bea53 ne publie aucun status externe.

## Application et concurrence
- L'application native Expo/React Native, son parcours d'inscription, OTP SMS et appel vocal, appels Twilio, SMS/MMS, messagerie vocale, push, paramètres, sécurité 9-1-1 et modes de magasin sont dans le dépôt.
- Comparatif mobile direct : Fongo Works. MIMT se différencie par les conversations SMS/MMS natives, l'IA, le masquage du numéro, l'identité multi-entreprises TAK Auth et les récompenses/minutes; Fongo Works garde l'avantage d'un prix Pro très agressif et d'une présence mobile établie. RingCentral RingEX reste le benchmark PBX/affaires pour files, audio et supervision (rapport `docs/MIMT-COMPETITOR-RINGCENTRAL.md`).
- La page publique `https://mimt.ca/` consultée le 8 décembre indique encore « Apps iPhone et Android : soyez avisé à leur sortie » et ne présente pas de lien de magasin. Les ouvertures directes de `app.mimt.ca` et `api.mimt.ca/readyz` n'ont pas été accessibles dans cet environnement. Aucune preuve LIVE actuelle de l'API ou de l'app mobile n'est donc revendiquée.

## Bloqueurs avant 100 %
1. **Google Play** : compte développeur organisation, fiche `ca.mimt.app`, clé de signature générée localement par Matt, secrets `ANDROID_UPLOAD_*`, Firebase `GOOGLE_SERVICES_JSON_BASE64`, build AAB signé et test d'installation sur appareil réel, captures, déclarations Play et revue juridique. Le dernier état documenté est 404 pour la fiche publique et aucun AAB signé.
2. **Apple App Store** : compte App Store Connect, certificats/provisionnement et identifiants EAS, push APNs VoIP, build archive signé, TestFlight, QA sur iPhone réel et soumission. Le build iOS vert cité est un simulateur, pas une archive App Store.
3. **Notifications/appels** : configuration réelle des certificats Twilio Voice APNs/FCM et Firebase, test d'appel non urgent autorisé, tests entrants app fermée et push sur appareils physiques. Aucun appel réel ni test 9-1-1 effectué.
4. **Amazon/Huawei** : seuls les builds smoke/debug companion passent; aucune fiche publiée, compte magasin, test sur tablette Fire/appareil Huawei ou capacité d'appel entrant app fermée. Amazon vise les tablettes Fire uniquement; Huawei nécessite un chantier HMS Push Kit/Twilio distinct.
5. **Production API** : pas de preuve fraîche que `api.mimt.ca` sert le SHA attendu et `/readyz` confirme DB/schema/Twilio. Le déploiement API est volontairement gated par O-14, accès Coolify, remplacement privé de `COOLIFY_TOKEN` et `EMAIL_API_KEY`; ne pas contourner.
6. **Loi 25 et conformité** : compléter l'ÉFVP/PIA AdMob, consentements, déclarations magasins, avis 9-1-1 et revue juridique/télécom avant soumission.

## Prochaines actions
- Matt : compléter les comptes/identités magasins et secrets de signature/push dans les consoles sécurisées; ne jamais transmettre les secrets dans le dépôt ou le chat.
- Matt : décider si Amazon Fire et Huawei AppGallery font partie du lancement initial; ne pas présenter ces cibles comme disponibles sur téléphone.
- Opérateur autorisé : fournir un iPhone et un Android réels, installer les builds signés, tester inscription, OTP SMS/voix, appel entrant/sortant, audio arrière-plan, SMS/MMS, push app fermée, consentements, suppression/export et parcours 9-1-1 sans jamais appeler les services d'urgence en test.
- Après les gestes et autorisations : produire les binaires signés, vérifier les stores, relancer le build mobile sur la tête main courante, certifier API/readyz et publication, puis mettre à jour ce rapport.
- Aucun paiement, changement de console, secret, appel réel, publication, soumission magasin ou courriel de clôture effectué par cette passe.

## Sources internes
- `docs/MOBILE-APP-SPEC.md`
- `docs/store/ETAT-MAGASINS-2026-12-08.md`
- `docs/store/AMAZON-HUAWEI.md`
- `docs/MIMT-COMPETITOR-RINGCENTRAL.md`
- GitHub Actions runs 48163631125, 48163631086, 48136686463.
