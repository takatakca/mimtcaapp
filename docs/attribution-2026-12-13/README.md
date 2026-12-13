# Première ligne du portail client

**Implémenté et vérifié en simulation.** Pas de preuve de commande réelle. Aucun compte, appel, envoi, frais ou changement de données en production. Ce complément au [dossier de la PR 194](https://github.com/takatakca/mimtcaapp/tree/780481a9a5227d46d73e2c2612aa63c71a357698/docs/preuves-2026-12-13) décrit la suite du parcours de recherche.

## Ce qui change

Un client connecté peut demander une première ligne depuis `/compte#numero` si son compte actif dispose déjà d’un forfait qui inclut un numéro. La page publique `/numero` garde la consultation seule. La recherche demande trois chiffres, sans ville. Une recherche, une copie ou un examen n’envoie pas de commande.

L’attribution exige un examen du numéro, un avertissement de coût éventuel, une case de consentement et une confirmation séparée. Le client vérifie alors le compte, le forfait, les lignes existantes, la réservation de l’onglet, l’adresse et la version acceptée de l’avis 9-1-1, l’indication d’un téléphone vérifié et le stock actuel. Un résultat déjà pris ne permet pas de commander.

La commande explicite de ligne n’est jamais rejouée automatiquement sur un code 401. Un délai dépassé, une réponse ambiguë ou une incohérence sur le numéro conserve un état à vérifier. La nouvelle vérification lit le profil sans acheter. Le succès exige le même numéro actif dans le profil actualisé. Pour une réponse qui identifie la ligne, son identifiant doit également correspondre.

## Contrôles du 13 décembre 2026 UTC

- [Journal des trois scénarios](proof.jsonl). Chromium à 390 pixels sur le véritable composant NumberLookup et sa feuille de styles, avec profil et fournisseur simulés en mémoire. Toutes les requêtes de la page sont interceptées localement. Les compteurs représentent des appels à la simulation. Le numéro affiché appartient à la plage fictive.
- 253 tests du portail sur 54 fichiers, dont 22 nouveaux tests, vérification TypeScript et compilation Vite réussies.
- [Contrôles du composant](../../apps/webphone/src/components/NumberAssignment.test.tsx) et [conditions de l’attribution](../../apps/webphone/src/lib/numberAssignment.ts). Base aab8426. Aucun changement d’API ou de tarification.
- Le véritable service de [recherche publique 514](https://api.mimt.ca/v1/public/numbers/search?areaCode=514) a répondu HTTP 503 à 03 h 17 UTC. Ni stock ni attribution prouvés en production.

| Étape | Résultat local |
|---|---|
| [Indicatif non pris en charge](01-refus.png) | Recherche désactivée, aucun appel d’inventaire. |
| [Aucun numéro](02-vide.png) | Réponse vide simulée pour 416. |
| [Choisir parmi les résultats](03-choix.png) | Un seul numéro de démonstration en 514. |
| [Confirmation](04-consentement.png) | Le bouton reste désactivé sans consentement. |
| [Numéro devenu indisponible](05-pris.png) | Le second contrôle de stock n’a trouvé aucune ligne. Zéro commande. |
| [Réponse incertaine](06-inconnu.png) | Une commande simulée et une vérification proposée. |
| [Ligne confirmée](07-actif.png) | Un seul envoi simulé puis confirmation du même numéro dans le profil. |
| [Vérification après incertitude](08-apres-verification.png) | Une seule commande au total, suivie d’une lecture de profil. |

## Limites

Le portail ne déduit pas une capacité de lignes supplémentaires absente du profil. Il exige la présence d’un téléphone vérifié présentée par le service de vérification. Un appareil vérifié seul n’est pas suffisant ici. Le verrou local contre une répétition accidentelle est limité à l’instance courante. Une protection atomique entre onglets, après rechargement ou entre appareils requiert une garantie côté serveur. Une réservation payée qui attend une vérification relève du mécanisme de reprise distinct. La production et les essais avec opérateur demeurent ouverts.

Signé par **OpenAI Codex** · 13 décembre 2026 UTC.
