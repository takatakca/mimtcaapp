# MIMT · Premier compte, activation et réception

Les essais décrits ici sont isolés. Le serveur de test utilise le code de l’API, un dépôt en mémoire et la passerelle Twilio fictive du projet. Les numéros et codes sont fictifs. Aucune livraison à un client réel, aucun achat, aucun courriel, aucune déconnexion de compte et aucune intervention sur des données existantes.

## Inscription sans profil préparé

Le 13 décembre 2026 de 03 h 43 min 58 à 03 h 44 min 02 UTC, Chromium à 390 × 880 a exécuté le portail compilé, sans mode démo. Le serveur de test a démarré avec un répertoire vide. Une observation après chaque réponse a vérifié la présence du profil, le rattachement au titulaire et l’identité du compte sans enregistrer d’identifiants. Le second navigateur a utilisé le même numéro fictif sans fermer la première session.

| Étape | Résultat | Capture |
|---|---|---|
| Saisie trop courte | Aucune vérification envoyée | [Erreur locale](inscription/01-invalide.png) |
| Demande par texto | HTTP 202, toujours aucun utilisateur | [Saisie du code](inscription/02-verification.png) |
| Code refusé | HTTP 401, ni utilisateur ni compte | [Refus](inscription/03-refus.png) |
| Code approuvé | HTTP 200, premier compte ACTIVE_INDEPENDENT et téléphone vérifié | [Accueil](inscription/04-creation.png) |
| Rechargement | Même propriétaire et profil, GET /v1/me 200 | [Session conservée](inscription/05-rechargement.png) |
| Nouvel accès par voix | HTTP 202, aucun appel réel | [Canal vocal](inscription/06-voix.png) |
| Code approuvé en deuxième session | HTTP 200, même compte, profil en 200 | [Retour](inscription/07-reprise.png) |

[Huit observations filtrées du serveur](inscription/creation.json). L’alerte erronée sur le statut actif a été retirée. L’accueil gratuit présente le lien vers l’identifiant MIMT, le coût d’accès au réseau et la commande de choix de numéro au-dessus de la notification de points. Le contrôle de disponibilité indique qu’il n’active aucune ligne. Les boutons de composition et de message restent disponibles. Le délai de présence de la notification est de sept secondes par navigateur.

## Ligne et service

- [Simulation du client et de l’API](simulation/note.md) · 17 contrôles et 29 réponses sur une ligne fictive. Révision 947474b. L’essai s’appuie sur les fonctions du client mobile et les routes en mémoire. Il ne mesure ni la qualité audio ni le transport.
- [Suivi de l’activation](resume-note.md) · 45 essais locaux de portail. La vérification consulte les états. Elle ne relance ni un paiement ni une attribution. La reprise complète reste bloquée faute de preuve d’un paiement associé à cette réservation et d’un parcours de vérification propre au même compte.
- [Répondeur](voicemail.md) · [Résultats du serveur](voicemail-tests.json). L’application dirige un appui reçu par son écouteur actif vers la boîte vocale du compte connecté. La navigation n’interrompt pas un appel. Quatre tests de routage ajoutés, 257 tests mobiles et contrôle TypeScript réussis. L’ouverture à froid, les autorisations de l’appareil et la réception d’une vraie notification restent à vérifier.
- [Contrôles précédents sur la base 947474b](https://github.com/takatakca/mimtcaapp/actions/runs/49062020478) et [suite PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/49062020490). Le test de l’aide a dépassé son délai sur la première passe locale après les changements. Il attend désormais la présence des vrais contrôles avant de continuer. La seconde passe a validé 274 tests de portail sur 55 fichiers.

Le dernier état public lu avant ce lot donnait la révision d9d0780 sur le portail et l’API, et 685b527c sur la vitrine. Vérifier chaque origine à la révision fusionnée. La signature Play exige les quatre paramètres du compte de publication. Aucun secret dans ce dossier.

Signé par OpenAI Codex · 13 décembre 2026 UTC.
