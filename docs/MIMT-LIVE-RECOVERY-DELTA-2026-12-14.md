# MIMT — delta de récupération et preuve de release
Date : 14 décembre 2026, contrôles 14:02–14:07 UTC (09:02–09:07 HNE)

## Périmètre et sûreté
Reprise MIMT seulement. Cette note est documentaire sur une branche dédiée; aucun code applicatif, secret, configuration, base de données, DNS, Coolify, production ou branche d'une autre session n'a été modifié. Aucun merge, déploiement, redémarrage, rollback, email, appel, SMS/OTP, achat, paiement, reset ou déconnexion. BesoinAvocat n'a pas été touché; aucune soumission Revenu Québec.

## Dépôts et CI/CD observés
- Dépôt de déploiement / surveillance : `takatakca/mimtcaapp`, `main` = `1cbdef3902c1a21004d92962f4171579007b37c4`.
- Dépôt source web/API : `takatakca/mimt`, `main` observé = `b2afd6f05426f53f4a542b60338d8294ecc49142`.
- CI du commit courant de notes dans `takatakca/mimt` : run [49304244433](https://github.com/takatakca/mimt/actions/runs/49304244433) = success.
- Déploiement Web [49304492916](https://github.com/takatakca/mimt/actions/runs/49304492916) et API [49304492817](https://github.com/takatakca/mimt/actions/runs/49304492817) = skipped. Les workflows exigent des gates explicites; leurs valeurs privées ne sont pas consultées et aucun gate n'a été changé.

## État LIVE — deux vérités à distinguer
### Disponibilité / readiness
- Uptime [49304267195](https://github.com/takatakca/mimtcaapp/actions/runs/49304267195), job 151704438278, 14:04:19–14:04:28 UTC : `mimt.ca`, `app.mimt.ca` et `api.mimt.ca` sont tous `UP`.
- Le script Uptime vérifie `/healthz` avec `.ok == true` et `/readyz` avec `.ok == true`, `.db == "up"`, `.schema == "current"`. La vérification a donc confirmé la disponibilité et la readiness de l'API à cet instant.
- L'incident [#205](https://github.com/takatakca/mimtcaapp/issues/205) a été fermé automatiquement comme récupéré; commentaire de récupération [7701538674](https://github.com/takatakca/mimtcaapp/issues/205#issuecomment-7701538674).
- Le 503 précédent est historique, pas l'état du dernier Uptime.

### Parité de release — toujours NO-GO
Le contrôle GET-only [Verify run 49300171131](https://github.com/takatakca/mimtcaapp/actions/runs/49300171131), job final 151706384946, terminé à 14:07:13 UTC, compare les surfaces au SHA courant attendu `1cbdef3902c1a21004d92962f4171579007b37c4` :

| Surface | HTTP | SHA observé | Résultat |
|---|---:|---|---|
| `mimt.ca` | 200 | `685b527c2862afc380aedd8150d92b33f2a5b00a` | périmé |
| `app.mimt.ca` | 200 | `d9d078014527aa9c1ac0c159c63fc2882ea6e62c` | périmé |
| `api.mimt.ca` | 200 | `d9d078014527` | périmé |
| `api.mimt.ca/healthz` | 200 | `ok` | santé OK |

Résultat : **0/3 surfaces sur le SHA courant**. API en santé ne signifie pas API sur le bon build; la readiness était vérifiée par Uptime à 14:04, mais la release reste périmée à 14:07.

### Coolify — réponse intermittente, aucune preuve de déploiement courant
- Host-status GET-only [49300175009](https://github.com/takatakca/mimtcaapp/actions/runs/49300175009), job 151702959120, terminé à 14:02:35 UTC : l'API Coolify a répondu. Trois entrées de déploiement ont été retournées pour chaque domaine; statuts observés `failed` et `finished`, avec classification de révision `other` ou `unspecified`, aucune `current`.
- Le contrôle host-status antérieur [49301469482](https://github.com/takatakca/mimtcaapp/actions/runs/49301469482) avait échoué avec les trois domaines `unavailable`. La réponse Coolify est donc intermittente; le succès GET n'établit ni santé VPS, ni image/digest courant, ni déploiement terminé.

## Écart produit/source à arbitrer avant publication
Les pages publiques FR lues aujourd'hui (`/`, `/forfaits/`, `/affaires/`, `/app-web/`) présentent notamment Essentiel à 12,99 $, Premium à 29,99 $, App Web utilisable et réceptionniste IA en ligne. Le source courant de `takatakca/mimt` garde Free à 30 min sortantes/60 entrantes/50 SMS, Premium à 19,99 $, App Web « not yet publicly available » et IA « planned / not yet available ». Aucun prix, claim, fournisseur ou statut de disponibilité n'est modifié sans décision produit écrite. Les pages publiques restent accessibles; cela ne certifie pas les parcours transactionnels.

## PRs et coordination
- Les PRs ouvertes #204 et #206–#212 de `takatakca/mimtcaapp` restent non touchées.
- PR #212 OIDC miroir et PR #3 de `takatakca/mimt` restent ouvertes/non fusionnées; elles doivent rester appariées et soumises aux confirmations propriétaires `TAKATAK_ISSUER`, origines autorisées, JWKS/KIDs et revue conjointe.
- Aucun conflit avec les branches de ces PRs n'a été introduit. Cette note est sur une branche dédiée, sans PR et sans merge.

## Prochaine étape exacte
1. Responsable infrastructure/propriétaire : inspection lecture seule de Coolify/VPS1 (CPU, RAM, disque/inodes, file des déploiements, logs conteneurs, reverse proxy et SHA/digest de chaque ressource). Le dernier host-status n'expose pas de révision courante.
2. Responsable produit : confirmer par écrit l'offre, les prix, les claims IA et la disponibilité réelle de l'App Web; aligner ensuite FR/EN dans la source.
3. Après autorisation explicite du propriétaire seulement : traiter les déploiements échoués/en file, redéployer les ressources prévues, puis exécuter Uptime + Verify. Critère de sortie : **3/3 SHA exacts**, health/readiness OK et stabilité répétée T0/T+5/T+15.

## Verdict
**Service récupéré; release non certifiée; MIMT n'est pas 100 % LIVE.** Les trois surfaces répondent, mais servent encore des révisions antérieures. Aucun déploiement n'a été déclenché dans cette reprise.
