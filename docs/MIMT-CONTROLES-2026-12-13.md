# Parcours clients · 13 décembre 2026 UTC

Travail complémentaire sur la PR 194. Dernier code distant examiné [f94e83a](https://github.com/takatakca/mimtcaapp/commit/f94e83a4c02937fd5b040a648827e5603191db9f), après [la fusion 191](https://github.com/takatakca/mimtcaapp/pull/191). Évaluation du résultat de cette mise à jour à faire sur son propre SHA.

## Correctifs

- La carte du forfait conserve Essentiel, Premium, Affaires ou Affaires Pro dans la recherche et la réservation. Paramètre de forfait distinct de l’indicatif. Aucun sélecteur de ville. Vitrine et portail, composants NumberPicker, PlanCard, NumberCheckout et numberHold.
- BillingResult demande la conversion de la réservation de cet onglet et la même ligne active ou verrouillée dans le profil actualisé. Une autre ligne du compte ou l’URL de retour ne suffit pas. Nouvelle vérification en lecture seule. Un paiement suivi d’une vérification incomplète exige toujours une reprise explicite de l’attribution dans un parcours autorisé.
- Voicemail conserve le message après un refus ou un échec de suppression et permet une nouvelle tentative. Aucun message réel supprimé.
- Affaires protège l’accès aux statistiques et à la réceptionniste IA selon le rôle, y compris par lien direct. Le temps de sonnerie accepte 5 à 120 secondes. La mise en attente de la file garde sa limite distincte.
- L’application mobile autorise les postes et groupes de trois ou quatre chiffres dans la fiche de l’entreprise. Le service vérifie l’appartenance et ne recherche jamais un poste identique dans une autre entreprise. Les destinations réservées et les urgences conservent leur parcours propre. L’ancien service refuse le marqueur du nouveau raccourci. Publier et vérifier l’API avant la livraison mobile.
- Le premier lancement de Pixel Launcher a interrompu le [contrôle Android 256](https://github.com/takatakca/mimtcaapp/actions/runs/49057673687/job/150905083517) après les écrans anglais et français. Le démarrage initial de l’émulateur dispose de plus de temps. Les assertions et conditions de réussite sont inchangées.

## Preuves et limites

Tests locaux avec données isolées. 231 tests mobiles, 101 tests API ciblés, 231 tests portail sur 53 fichiers, 82 tests vitrine et 10 parcours Chromium des cartes et des erreurs de réservation réussis. Contrôles TypeScript mobile, partagé, API, portail, vitrine et navigateur. Ne pas déduire une activation réelle de ces essais. Vérifier les suites complètes et les artefacts sur la dernière révision.

Entre 02 h 43 et 03 h 05 UTC, réponses HTTP 503 et expirations répétées sur les trois services avec une reprise à 02 h 47 UTC. [Contrôle distant à 03 h 00](https://github.com/takatakca/mimtcaapp/actions/runs/49059237562). Cause inconnue. Vérifier l’hébergement MIMT et les trois manifestes en lecture seule avant de déclarer une reprise. Aucun redémarrage.

[Signature Android](https://github.com/takatakca/mimtcaapp/actions/runs/49057697629/job/150901678752) bloquée avant la compilation de publication. Paramètres attendus dans le dépôt, via le propriétaire uniquement, ANDROID_UPLOAD_KEYSTORE_BASE64, ANDROID_UPLOAD_KEYSTORE_PASSWORD, ANDROID_UPLOAD_KEY_ALIAS et ANDROID_UPLOAD_KEY_PASSWORD. Aucun AAB signé, aucun test réel de numéro, d’appel, de texto, de publicité ou de distribution en boutique ne peut être déduit des tests.

Signé par **OpenAI Codex** · 13 décembre 2026 UTC.
