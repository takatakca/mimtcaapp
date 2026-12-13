# Numéro et inscription sur téléphone

Contrôle du 13 décembre 2026 UTC. [Les captures de la version 257](https://github.com/takatakca/mimtcaapp/tree/d201aa784ac2405d9b8191001225228cb86adff6/docs/preuves-2026-12-13/android-257) montrent un titre recouvert par le bouton de retour, un service inaccessible et un indicateur de chargement dans la recherche du 514. Le lancement sur les six émulateurs a réussi, sans résultat de stock confirmé.

## Changements à vérifier sur le paquet suivant

- Le bouton Retour fait désormais partie de la mise en page de l’inscription par texto. Le test d’émulateur vérifie que le bas du bouton reste au-dessus du titre.
- Le sélecteur attend 350 ms après la saisie puis limite les deux lectures de stock à huit secondes. L’état d’attente est visible et accessible. Une panne donne une nouvelle tentative. Aucun élargissement à une autre région.
- La preuve Android distingue inventaire, absence de stock, indisponibilité avec bouton de reprise et chargement. Un indicateur qui tourne sans résultat final ne réussit plus le test. L’indisponibilité ne valide que le rendu du message d’échec.
- La confirmation d’attribution annonce le coût possible. Le client n’envoie une demande que sur action explicite. Une erreur 401 ou une réponse incertaine ne doit pas provoquer de nouvelle commande automatique.
- L’écran final refuse le seul paramètre de navigation comme preuve. Il contrôle l’utilisateur, le compte, le numéro exact, l’état actif et la concordance de l’identifiant retourné si disponible. En cas d’incertitude, la vérification relit uniquement le profil.
- La protection locale persiste pendant la navigation. Un redémarrage complet ou un essai depuis plusieurs appareils nécessitent une garantie du serveur. Aucun de ces cas n’a été provoqué sur un vrai compte.

Les 253 tests mobiles et les 253 tests portail ont réussi localement. Cinq tests isolés vérifient la classification des résultats de l’émulateur. La [PR 195](https://github.com/takatakca/mimtcaapp/pull/195) a aussi passé 32 parcours navigateur et la compilation. Les tests utilisent des données simulées. L’API et le portail public ont répondu sur d9d0780 vers 03 h 31 UTC, la vitrine sur 685b527. La disponibilité des changements dans la version publiée reste à démontrer.

Signé par **OpenAI Codex** · 13 décembre 2026 UTC.
