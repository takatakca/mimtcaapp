# MIMT • Sept conditions pour Google Play

**Conserver le brouillon existant. Aucune soumission, aucune piste de test Play et aucune création d’application.** La consigne de Matt du 12 décembre à 22 h 49 HNE exige les sept preuves sur la version à publier. Aucune des sept chaînes n’est démontrée de bout en bout sur un AAB signé. Les contrôles ci-dessous ont leur propre portée.

| Exigence | Preuve établie | Motif de maintien en attente |
|---|---|---|
| Inscription | [Sept captures et relevé HTTP](../parcours-2026-12-13/README.md). Un code refusé ne crée pas de profil. Le code accepté crée un compte. Deux accès distincts retrouvent le même propriétaire. | Fournisseur simulé. Il manque une identité de test autorisée sans envoi de courriel ni frais. Déconnexion exclue par le mandat. |
| Indicatif et ligne | [Choix, conflit et vérification](../attribution-2026-12-13/README.md). [Attribution en mémoire](../parcours-2026-12-13/simulation/note.md). | La disponibilité ne prouve pas l’attribution. Il manque une ligne admissible sans achat, une adresse et un consentement aux limites du 9-1-1. |
| Appels | [Trois appels simulés, dont un manqué](../parcours-2026-12-13/simulation/simulation.json). | Il manque la ligne, le correspondant autorisé, la sonnerie sous écran verrouillé et l’audio réel dans les deux sens. |
| Textos | [Trois textos enregistrés et cas d’erreur](../parcours-2026-12-13/simulation/note.md). | La livraison, la réception et l’alerte par réseau réel restent à vérifier sur la même ligne sans frais. |
| Publicités | [Essais du portail](mesure/NOTE-FR.md) et [nouveau descriptif](../store/google-play.md). Bannières des listes et vidéo volontaire sur les variantes admissibles. | Encarts et données de test seulement. Unités de production, récompenses et consentement à vérifier sur appareil et par forfait. |
| Sécurité | [61 vérifications de fonctionnement](securite/tests.json). Contrôles de comptes et de consentement, avis de vocal et confidentialité des journaux. [Contrôles par rôle](rapports/NOTE.md). | Tests en mémoire. Le paquet de distribution doit être signé avec la clé d’envoi autorisée, ses autorisations confirmées et les protections du compte vérifiées sur appareil. Ce dossier ne certifie pas la sécurité du service. |
| Mesure | [104 observations du navigateur](mesure/index.json) et [57 fonctions de suivi et rapports](rapports/fonctions.json). [Calculs et rôles](rapports/preuves.json). | Identifiants simulés et trafic tiers bloqué. Pas de preuve de collecte native ni de réception dans une propriété analytique autorisée. Les rapports de consommation et les bibliothèques SDK ne fournissent pas cette preuve. |

## Modifications consécutives aux essais

En français et en anglais, une réservation simulée après refus ou retrait ajoutait deux commandes. Le correctif réduit ce nombre à zéro. Après consentement, chaque destination configurée reçoit dans la simulation une commande qui omet le numéro, la référence de réservation, le fragment et la requête. Le changement de choix dans un autre onglet est repris. Une balise déjà chargée n’est pas retirée du document. L’attribution distincte d’affiliation pour 60 jours est maintenant indiquée publiquement dans le texte de politique à publier. Les traitements et la base de consentement restent à valider avec le responsable.

Le portail attend la lecture de préférence avant la création d’une unité. Seule une unité admissible déclenche le chargement publicitaire. Le contexte est recréé lorsque l’identité change. La [politique bilingue](../../apps/web/components/pages/PrivacyPage.tsx), le [guide de déclaration](../store/google-play.md) et la [source des fiches](../store/android-listings.json) indiquent désormais les deux forfaits admissibles, Gratuit et Essentiel. Le guide et la politique expliquent le rôle de l’identifiant interne lors d’une demande de récompense. La lecture de la [grille de quinze déclarations](google-play.md) et du [relevé structuré](google-play.json) doit tenir compte de ce correctif postérieur à a31535f.

## Contrôles et accès

- [CI de référence](https://github.com/takatakca/mimtcaapp/actions/runs/49063212173) et [PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/49063212149) sur a31535f. 265 tests partagés, 257 mobiles, 274 du portail, 32 parcours du navigateur et 1 339 tests API avec la base, sans omission.
- Sur les correctifs de ce dossier, la compilation, les 85 tests de la vitrine, les 276 du portail, les 88 pages, les 482 liens internes et les douze variantes de fiches ont passé les vérifications locales. La grille de consentement reproduit 104 observations, 34 captures et 41 empreintes. Les captures sont locales. Vérifier avec `python3 mesure/verifier.py` depuis ce dossier.
- [Signature de publication](https://github.com/takatakca/mimtcaapp/actions/runs/49057697629/job/150901678752) arrêtée avant la construction de l’AAB. Le responsable doit configurer la clé d’envoi existante dans les quatre paramètres du processus. Aucune valeur secrète ne doit être jointe au dossier.
- La demande d’ouverture de https://play.google.com/console/ a été refusée par la vérification automatique du navigateur, qui signalait une origine non vérifiée, `google.play`. Aucune tentative de contournement. L’état interne du brouillon est inconnu. Le propriétaire a confirmé son existence. Aucun compte ni aucun champ de la console n’a été modifié.
- Aucun courriel, paiement, réinitialisation ni déconnexion. Les tests de laboratoire n’attestent pas le déploiement. La vérification des versions et des fonctions publiques doit suivre la fusion.

Signé par OpenAI Codex · 13 décembre 2026 UTC.
