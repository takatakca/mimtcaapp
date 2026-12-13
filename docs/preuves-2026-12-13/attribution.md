# Première ligne dans le portail · six états du parcours

[Sommaire](README.md) · [Huit captures locales et trace](https://github.com/takatakca/mimtcaapp/tree/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13)

L’entrée 1 précise la recherche existante. Les entrées 2 à 6 s’ajoutent au bilan des 773 entrées d’origine. Total étendu de 778. La présence d’un état dans le code et la simulation du service ne démontrent pas l’attribution effective.

## ATTR1 · Disponibilité par indicatif

Portail web · /compte · **Implémenté, non prouvé en production**

- **Parcours** — Saisir ou choisir un indicatif canadien pris en charge de trois chiffres puis lancer explicitement la recherche. Éditer annule le résultat précédent. Aucun choix de ville.
- **Admissibilité** — Compte connecté.
- **Chargement** — Statut annoncé et bouton désactivé.
- **Vide** — Nombre nul signalé pour le code demandé.
- **Erreur** — Saisie invalide, réponse incohérente, expiration ou erreur API signalées. Ancienne réponse ignorée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Compteur, copie des numéros +1 concordants dédoublonnés et examen individuel si admissible.
- **Limites** — La recherche ne réserve aucun numéro. Les résultats expirent 60 secondes après le début de la demande. Attribution distincte pour une première ligne admissible.
- **Fichiers** — `apps/webphone/src/pages/Account.tsx`, `apps/webphone/src/components/NumberLookup.tsx`, `apps/webphone/src/lib/numberArea.ts`, `packages/shared/src/numberSearch.ts`

## ATTR2 · Admissibilité de la première ligne

Portail web · /compte · **Implémenté, non prouvé en production**

- **Parcours** — Depuis /compte#numero, vérifier le profil connecté avant de proposer l’examen d’un numéro. Accéder à #e911 si une condition manque.
- **Admissibilité** — Compte actif, forfait comprenant une ligne, aucune ligne détenue, adresse 9-1-1 enregistrée et avis en vigueur accepté.
- **Chargement** — Lecture du profil de session déjà chargé.
- **Vide** — Aucune commande si la liste des numéros disponibles est vide.
- **Erreur** — Motif indiqué si le compte, le forfait, les lignes détenues ou les exigences du 9-1-1 empêchent la demande.
- **Hors ligne** — Vérification locale initiale uniquement. La disponibilité exige une connexion.
- **Succès** — Bouton d’examen sur chaque numéro admissible.
- **Limites** — Le nombre de lignes supplémentaires autorisées n’est pas exposé par le profil. La commande d’une ligne supplémentaire reste exclue.
- **Fichiers** — `apps/webphone/src/components/NumberLookup.tsx`, `apps/webphone/src/lib/numberAssignment.ts`, `apps/webphone/src/components/NumberAssignment.test.tsx`, `apps/webphone/src/pages/Account.tsx`, `apps/mobile/src/lib/onboarding.ts`, `packages/shared/src/plans.ts`

## ATTR3 · Examen du numéro et autorisation de commande

Portail web · /compte · **Implémenté, non prouvé en production**

- **Parcours** — Choisir Examiner sur un numéro, lire le forfait et l’avertissement de frais possibles, cocher l’autorisation nominative puis confirmer ce même numéro. Annuler ou appuyer sur Échap pour revenir à la recherche.
- **Admissibilité** — Profil admissible et sélection non expirée. L’examen seul ne commande rien.
- **Chargement** — Affichage local avec mise au point sur le titre.
- **Vide** — Confirmation désactivée tant que la case reste décochée.
- **Erreur** — Un changement d’indicatif ou l’expiration annule la sélection et son autorisation.
- **Hors ligne** — La fiche déjà affichée reste lisible jusqu’à expiration. Aucune mise en attente pour envoi ultérieur.
- **Succès** — La confirmation explicite ouvre les contrôles préalables. Le forfait reste inchangé.
- **Limites** — La confirmation peut déclencher une véritable commande facturable chez le fournisseur. Tests locaux simulés uniquement.
- **Fichiers** — `apps/webphone/src/components/NumberLookup.tsx`, `apps/webphone/src/lib/numberAssignment.ts`, `apps/webphone/src/components/NumberAssignment.test.tsx`, `apps/webphone/src/components/NumberReview.tsx`, `apps/webphone/src/i18n/fr.ts`, `apps/webphone/src/i18n/en.ts`

## ATTR4 · Contrôles juste avant l’attribution

Portail web · /compte · **Implémenté, non prouvé en production**

- **Parcours** — Contrôler la réservation locale connue, relire le profil et la sécurité, comparer titulaire, compte, forfait et avis puis demander de nouveau les numéros du même indicatif canadien.
- **Admissibilité** — Confirmation explicite pour un résultat exact, profil toujours admissible et téléphone vérifié identifiable.
- **Chargement** — Formulaire désactivé pendant les contrôles, au maximum 15 secondes ou jusqu’à l’expiration si elle survient avant.
- **Vide** — Si le numéro n’est plus proposé, la demande s’arrête et une nouvelle recherche est nécessaire.
- **Erreur** — Réservation en cours, téléphone non confirmé, profil modifié, disponibilité incohérente ou périmée et incident fournisseur bloquent la commande.
- **Hors ligne** — En cas d’échec du contrôle, aucune requête d’attribution.
- **Succès** — L’attribution ne peut commencer que si le numéro choisi est encore présent dans les résultats exacts.
- **Limites** — Le seul signal positif disponible est le téléphone masqué de sécurité. Un appareil seul ou un service de vérification non configuré ne suffit pas ici. Seules les réservations connues de cet onglet sont consultables.
- **Fichiers** — `apps/webphone/src/components/NumberLookup.tsx`, `apps/webphone/src/lib/numberAssignment.ts`, `apps/webphone/src/components/NumberAssignment.test.tsx`, `apps/webphone/src/lib/numberHold.ts`, `apps/webphone/src/lib/numberArea.ts`, `apps/api/src/routes/security.ts`, `apps/api/src/routes/numbers.ts`

## ATTR5 · Attribution du numéro et preuve d’activation

Portail web · /compte · **Implémenté, non prouvé en production**

- **Parcours** — Envoyer une fois le numéro exact au service authentifié POST /v1/numbers/claim puis actualiser le profil de session en lecture seule.
- **Admissibilité** — Autorisation nominative et contrôles préalables réussis. Le serveur tranche les droits et la capacité.
- **Chargement** — Commande en cours, puis vérification du compte. Le bouton de nouvelle recherche est désactivé.
- **Vide** — Aucune preuve si le numéro est absent du profil actualisé.
- **Erreur** — Les refus explicites de capacité, forfait, vérification, adresse, consentement ou numéro déjà pris imposent une nouvelle recherche.
- **Hors ligne** — Une coupure après envoi laisse le résultat à confirmer. Aucun nouvel envoi automatique après une erreur, un refus 401 ou une redirection.
- **Succès** — La confirmation normale exige le même numéro, le même identifiant et l’état actif dans la réponse et dans le profil actualisé.
- **Limites** — Contrôle local contre les doubles clics. Le serveur ne garantit pas de verrou atomique entre disponibilité et achat, ni d’idempotence entre onglets. Aucun achat réel effectué.
- **Fichiers** — `apps/webphone/src/components/NumberLookup.tsx`, `apps/webphone/src/lib/numberAssignment.ts`, `apps/webphone/src/components/NumberAssignment.test.tsx`, `apps/webphone/src/api/core.ts`, `apps/webphone/src/api/http.ts`, `apps/webphone/src/auth/SessionProvider.tsx`, `apps/api/src/routes/numbers.ts`

## ATTR6 · Vérification d’une attribution incertaine

Portail web · /compte · **Implémenté, non prouvé en production**

- **Parcours** — Si la commande dépasse 30 secondes ou que son résultat ne peut être confirmé, afficher une alerte et proposer uniquement de vérifier le compte sans commander.
- **Admissibilité** — Sélection dont la commande a pu partir sans preuve finale.
- **Chargement** — Relecture du profil, 15 secondes au maximum par vérification.
- **Vide** — Une ligne absente ou inactive laisse le dossier à confirmer.
- **Erreur** — Échec réseau, réponse ambiguë, mauvais numéro ou identifiant différent empêchent d’annoncer une activation.
- **Hors ligne** — Conserver le résultat incertain, sans reprise automatique.
- **Succès** — Une vérification manuelle peut constater la présence du numéro exact actif et, si connu, de son identifiant attendu.
- **Limites** — Le blocage des nouvelles commandes subsiste pendant la navigation au sein de l’application, uniquement en mémoire dans cet onglet. Il disparaît au rechargement complet. La vérification ne prouve pas la facturation.
- **Fichiers** — `apps/webphone/src/components/NumberLookup.tsx`, `apps/webphone/src/lib/numberAssignment.ts`, `apps/webphone/src/components/NumberAssignment.test.tsx`, `apps/webphone/src/auth/SessionProvider.tsx`, `apps/webphone/src/api/http.ts`

Signé par **OpenAI Codex** · 13 décembre 2026 UTC.
