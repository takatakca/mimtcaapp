# MIMT · Recherche d’un numéro pendant la transition d’API

**Ne pas soumettre le brouillon Play.** La disponibilité publique et l’attribution à un utilisateur sont deux contrôles distincts. Les sept [conditions de publication](../validation-2026-12-13/README.md) demeurent ouvertes.

## Constats de production et de laboratoire

Le 13 décembre à 04 h 36 UTC, [GitHub](https://github.com/takatakca/mimtcaapp/actions/runs/49067445361) a retrouvé la version 685b527c2862 sur le site et d9d078014527 sur le portail et l’API. Le [contrôle après déploiement](https://github.com/takatakca/mimtcaapp/actions/runs/49066464472) a épuisé les quarante essais sans confirmer 39995e26fd8e. L’API répondait correctement au contrôle de santé. En production les requêtes publiques areaCode=514 et areaCode=438 ont renvoyé HTTP 400. La lecture q=438 a retourné douze numéros en 438. Pour q=514, le service indiquait un épuisement du 514 et proposait douze 438. Ces derniers sont exclus de la réponse visible.

Sur le même APK de test 262, la saisie de « 51 » ne conservait que « 1 ». [Frappe rapide](rapide-262.png) et [frappe contrôlée](pause-262.png) proviennent de deux appareils Android 35 vierges. [Essai 1](https://github.com/takatakca/mimtcaapp/actions/runs/49067380408) et [essai 2](https://github.com/takatakca/mimtcaapp/actions/runs/49067683014). Empreinte SHA-256 de l’APK téléchargé et lancé sur émulateur, identique à la publication GitHub de test au moment du relevé, `fd0d97f3a9d0de9474560f25ce75d74fa971e08c5435d10d782e714b4976e2e5`.

## Corrections

1. Android garde le contrôle « Changer d’indicatif » et désactive la sélection automatique du texte à la prise de focus dans ce seul champ. Le test vérifie chaque chiffre, la réponse à 51, 999, la recherche saisie de 438 et le raccourci 514. L’absence de stock et la panne du service restent des résultats différents.
2. Les clients utilisent [le lecteur public partagé](../../packages/shared/src/publicInventory.ts). Il exige trois chiffres canadiens et demande d’abord areaCode. Uniquement si le serveur refuse ce contrat avec 400 et invalid_request, un deuxième GET anonyme transmet ces mêmes chiffres au paramètre q. Aucune ville n’est présentée. Une réponse contradictoire ou ambiguë n’est jamais annoncée comme un stock épuisé. Seul le modèle bilingue exact d’épuisement avec substitution cohérente donne un résultat vide pour le code demandé. Les numéros de substitution ne sont jamais proposés. Aucune reprise des appels authentifiés, des réservations ni des achats.
3. Cinq variantes sans annonces retirent les déclarations AdServices de leur manifeste. La configuration Play reste distincte. Un contrôle du paquet final doit encore le confirmer. La compilation augmente la mémoire disponible pour le traitement D8 suite à l’échec de la variante APKPure 262.
4. Contrôles locaux réussis sur le code proposé, 289 tests partagés, 273 tests natifs, 88 tests du site, quatre parcours de navigateur avec API simulée, 88 pages et 482 liens internes, douze tests du portail sur le choix du numéro, six tests du lecteur d’écran Android. Les résultats sur le paquet suivant doivent être consignés séparément.

Aucun code réel demandé, aucun numéro réservé ou commandé, aucune soumission, aucune déconnexion, opération payante, réinitialisation ou communication par courriel. La preuve de réception des événements d’analytique et des appels réels demeure ouverte.

Signé par **OpenAI Codex** · 13 décembre 2026 UTC
