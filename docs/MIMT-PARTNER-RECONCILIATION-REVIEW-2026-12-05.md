# MIMT — Revue indépendante de la reprise des appels partenaires

5 décembre 2026, Taktak / Codex. Base de revue : PR #122, `a2f677a6a21e133d1f484ccc03a10406759d3d31`.
Arbre source reconstruit et vérifié : `95badc15ba5b3a916d1af132f5844f26ada79bc1`.
Branche corrective : `fix/partner-call-atomic-reconcile-20261205`, empilée sur la branche de #122.

## Défauts reproduits

Trois nouveaux tests ont échoué sur le candidat original, tandis que 68 contrôles existants passaient.
Un appel `in-progress` de plus de 4 h 15 était clôturé à zéro seconde; un appel terminé après une page pleine
d'appels vivants n'était jamais visité; une erreur de base après `claimFinalize` supprimait définitivement
la reprise du débit et de `call.completed` (solde 100 au lieu de 94, aucun événement).

La documentation [Twilio Dial](https://www.twilio.com/docs/voice/twiml/dial) autorise un maximum de compte
de 24 heures. Le `MAX_CALL_S` des routes sortantes ne constitue pas une preuve de fin d'un appel PBX entrant.

## Correction

- `finalizeCall` verrouille l'appel puis le partenaire dans une transaction PostgreSQL. Débit avec la clé
  `call:<CallSid>`, montant de l'appel, indicateur de finalisation et outbox autorisée sont validés ensemble.
  Une panne avant COMMIT annule les quatre; une réponse COMMIT perdue ne cause pas un second débit.
- La version mémoire exécute la même opération sans interruption asynchrone, avec restauration complète
  des écritures locales si l'ajout de l'événement échoue. Le calcul de durée/tarif et le payload sont communs.
- Les mises à jour de durée de jambe et la première réponse vérifient `finalized_at` dans l'écriture elle-même;
  un callback retardé ne peut plus changer la durée d'un appel déjà facturé.
- Chaque passage traite au plus 50 dossiers, avec un curseur `(started_at, id)` qui avance puis repart du début.
  Le curseur est une optimisation en mémoire : un redémarrage recommence la tournée; la correction financière
  ne dépend pas de lui. Deux déclenchements simultanés dans une instance partagent le même passage.
  Plusieurs instances peuvent lire Twilio, mais la transaction garantit une seule finalisation.
- Un appel déclaré vivant par Twilio reste ouvert quel que soit son âge. Un résultat `completed` sans heure
  de fin attend cette mesure si la durée de la jambe est inconnue. L'abandon d'un appel inconnu attend 24 h 15;
  la durée inconnue ne crée aucun coût inventé. Le compteur `closed` compte uniquement les clôtures réussies.

## Vérification

**PostgreSQL 17.11 réel, base locale jetable : 956 tests réussis, zéro échec, zéro ignoré, 73 fichiers.**
Passage du 5 décembre 2026, début 21:54:42 UTC, durée 143 secondes. Les 31 migrations du migrateur
de production ont été appliquées puis revérifiées une seconde fois sans modification de leur contenu.
TypeScript et compilation API réussis. La suite préliminaire en mémoire était verte; la suite PostgreSQL
ci-dessus inclut tous les contrats et les dernières gardes de concurrence. Le cluster local a été arrêté.

Les contrats ajoutés vérifient l'échec d'outbox après débit, l'annulation du registre et du dossier,
la reprise sur une nouvelle connexion, huit clôtures concurrentes, la réponse de COMMIT perdue,
le curseur avec dates identiques et les callbacks de jambe tardifs. Les tests de service couvrent l'appel
vivant au-delà du seuil, le statut inconnu, la fin sans horodatage, la famine de page et les timers concurrents.
Aucune signature, donnée ou transaction fournisseur réelle n'est utilisée par ces scénarios.

## Production observée, distincte du correctif

À 21:43 UTC, `mimt.ca/mimt-release.json` et `app.mimt.ca/mimt-release.json` servent
`6aa4cc758591627e54deb42244b792a7663bc0ac`. L'API `/readyz` sert `build.commit:6aa4cc758591`,
`db:up`, `schema:current`, Twilio/Stripe présents, dernière migration `0030_partner_consultations.sql`.
`/healthz` répond 200, `/v1/partner/members` sans clé 401. À 21:55 UTC, le POST vide sans signature à
`/webhooks/twilio/voice/inbound` répond 403 `invalid_signature`; aucun CallSid ni numéro n'est fourni.

Le portail BesoinAvocat sert `/aide?app=amazon` avec `/app-mode.js`; le fichier correspond exactement au
blob GitHub `f98e56a090933c78fb69c674f7f86c14502d4346` de `d50529a05f35751152a2ecf32ef23895bdd6a3c1`.
Son healthcheck reste `identityConfigured:false`, `apiKeysConfigured:false`, `assistantConfigured:false`
et `docusign:false`. La publication du fichier Amazon ne prouve pas la signature ou la distribution de l'APK.

## Relève

Revoir la correction et sa CI, l'intégrer dans #122 puis revoir le candidat complet avant `main`.
Après publication, comparer le nouveau SHA de `/readyz` et réaliser les appels consentis A/B/C du guide,
avec réception du webhook et rapprochement des crédits. Aucun appel réel n'a été effectué par cette revue.

Aucune migration de schéma n'est ajoutée. Les dossiers historiques dont `finalized_at` était déjà écrit
avant une ancienne panne ne sont pas automatiquement débités à nouveau : examiner leur registre et
leur outbox avant toute réparation de données. Une reprise de données ne garantit pas la continuité audio.
Les alertes de solde externes sont effectuées après COMMIT et ne doivent pas invalider une clôture réussie.
