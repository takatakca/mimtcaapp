# Vérifier la publication et diagnostiquer la reprise de mimt.ca

Le second relevé, à 05 h 19 min 08 s, 05 h 24 min 09 s et 05 h 34 min 08 s UTC, donne quatre réponses HTTP 200 aux trois instants et les révisions de `31d97be6`. Le contrôle sur un autre réseau et la corrélation avec les métriques d’hébergement restent nécessaires.

## Incident #128, 15 décembre 2026 UTC

La version attendue est le commit [31d97be625747a37a0e8b5f159f791a1f22f57d9](https://github.com/takatakca/mimtcaapp/commit/31d97be625747a37a0e8b5f159f791a1f22f57d9). Le correctif de cette branche reste à intégrer et n’a provoqué aucune publication.

| Heure UTC | Preuve | Conclusion |
|---|---|---|
| 00 h 18 min 30 s | [Confirmation GitHub, job 152144657264](https://github.com/takatakca/mimtcaapp/actions/runs/49427777596/job/152144657264) | L’ancienne reprise signale une tâche active sans vérifier sa révision. |
| 00 h 18 min 31 s à 00 h 50 min 02 s | Les 120 lectures du manifeste indiquent `3491cc368719672755503df1f754fa59def4d600`. | Expiration de la fenêtre. La [CI](https://github.com/takatakca/mimtcaapp/actions/runs/49427347247) seule ne confirme rien en ligne. |
| 00 h 15 min 27 s à 00 h 54 min 09 s | Historique Coolify de la vitrine, entrée du push de `31d97be6`, état terminé. Portail terminé à 00 h 49 min 02 s. | Fin du build de la vitrine 4 min 07 s après la dernière sonde. L’heure exacte de basculement public reste inconnue. |
| 05 h 11 min 30 s | Deux manifestes HTTP 200 au SHA complet, santé et disponibilité HTTP 200, API `31d97be62574`, base en ligne, schéma courant, migration 0040. | Les trois surfaces concordent à cet instant. |
| 05 h 16 min 30 s à 05 h 17 min 12 s | Délais expirés sans réponse HTTP depuis le poste de contrôle. | Stabilité non démontrée. Aucune cause établie. |
| 05 h 19 min 09 s | Nouvelle lecture positive des deux manifestes, de la santé et de la disponibilité sur la même révision. | Reprendre le suivi de stabilité. [Incident ouvert](https://github.com/takatakca/mimtcaapp/issues/128). |

Le contrôle de 05 h 26 min 30 s a de nouveau confirmé les trois versions et les deux réponses API sur le même commit. L’échec intermédiaire de 05 h 16 reste enregistré. Les 88 pages du sitemap ont répondu 200 avec titre, H1, zone principale, URL canonique et variantes de langue après deux reprises liées à des délais. Les 18 ressources JS/CSS directement référencées ont répondu 200. Ces lectures réparties dans le temps ne garantissent aucune disponibilité continue.

## Contrôle en lecture seule

1. Comparer `git ls-remote origin refs/heads/main` à la révision de la CI réussie. Arrêter la vérification d’une révision dépassée.
2. Exécuter **Verify MIMT live release SHAs** sur le dernier `main`, ou la commande suivante depuis une copie de confiance. Si le réseau nécessite un proxy, utiliser le réglage de proxy du client Node compatible.
   ```sh
   MIMT_EXPECTED_SHA="$(git ls-remote --exit-code origin refs/heads/main | cut -f1)" node scripts/deploy/verify-live-surfaces.mjs
   ```
3. Exiger HTTP 200 sans redirection pour `/mimt-release.json` sur mimt.ca et app.mimt.ca, pour `/healthz` et `/readyz` sur api.mimt.ca. Vérifier le SHA complet sur les sites et ses 12 premiers chiffres hexadécimaux sur l’API. Confirmer `ok=true`, `db=up`, `schema=current`, `twilio=true` et `stripe=true`. Ces indicateurs ne prouvent aucune transaction.
4. Confirmer la page française, les routes du portail et les ressources CSS/JS. Consigner les heures UTC, HTTP et SHA à T, T+5 et T+15 minutes. Recommencer si la cible change. Vérifier depuis un autre réseau en cas de délai. Un délai ne fournit aucun code HTTP.
5. Pour isoler la file, utiliser **MIMT hosting status (read only)**. Corréler avec le proxy, le disque, la mémoire et les heures des builds. Garder les journaux privés chez l’hébergeur. Aucun redémarrage, nettoyage, envoi ou appel réel dans ce diagnostic.

## Reprise de la vitrine après CI

Les workflows de confirmation peuvent déclencher une construction. Pour une simple mesure, utiliser uniquement les contrôles ci-dessus. La reprise utilise `COOLIFY_URL`, `COOLIFY_TOKEN` et éventuellement `COOLIFY_WEB_UUID`. L’API manuelle utilise aussi `COOLIFY_API_UUID`. Ne jamais joindre leurs valeurs aux preuves.

| État | Interprétation et suite |
|---|---|
| `ALREADY_PUBLISHED` | Le manifeste répond 200 avec le SHA complet. Vérifier aussi le contenu public. |
| `ALREADY_DEPLOYING_CURRENT_SHA` | Chaque tâche de la cible porte le SHA complet attendu. Attendre sans doubler la demande. |
| `RECOVERY_QUEUED` | Une demande `force=false` est reconnue pour la bonne application. Attendre la preuve publique. |
| `SUPERSEDED` | La branche a avancé. Suivre la nouvelle CI. |
| `UNVERIFIED` | Donnée ambiguë, accès indisponible, erreur ou accusé manquant. Vérifier la file avant toute nouvelle demande. Une perte de réponse après envoi peut masquer une tâche déjà créée. |

Le 15 décembre à 05 h 25 UTC, les deux réponses des applications Coolify omettaient `id`. Le relevé en lecture seule a établi que la ressource de même UUID, type, nom et domaine possédait un identifiant numérique concordant avec `application_id` pour les trois entrées récentes de l’historique de cette application. La reprise peut donc établir cette correspondance en lecture seule. Sans correspondance unique et historique cohérent, elle s’arrête avant la demande. L’historique sert uniquement à confirmer l’identité. Seul `/deployments` indique les travaux actifs.

La lecture des trois historiques à 05 h 24 UTC donne aussi une publication de l’API déclenchée par un push, terminée à 00 h 45 min 36 s sur `31d97be6`. Contrôler l’automatisation de l’hébergeur avant toute fusion, même documentaire. Le caractère manuel du workflow GitHub API ne suffit pas à écarter une reconstruction chez l’hébergeur.

Sur cette branche, la confirmation vérifie jusqu’à 120 fois le manifeste avec 20 secondes entre essais, dans la limite de 45 minutes du job. Elle contrôle le contenu français et exclut l’ancien fournisseur. Hors révision dépassée, l’absence de preuve fait échouer le job. Vérifier le dernier `main` avant toute action API séparée. Une fusion ne vaut pas autorisation d’ouverture télécom.

## Reproduire les contrôles locaux

Sous Node 22 avec Bash, Git et jq, sans secret ni réseau pour les tests simulés.

```sh
node --test scripts/deploy/*.test.mjs apps/mobile/scripts/check-android-artifact.node-test.mjs apps/mobile/plugins/withNativePushPreparation.node-test.cjs
bash scripts/db/test-backup-mimt.sh
```

Les cas T01 à T13 couvrent notamment l’identité, les SHA mixtes, la révision dépassée, l’accusé, le chemin sans accès Coolify et la confidentialité. Les essais de confirmation exécutent le shell du workflow avec des substituts locaux. Le retour arrière consiste à révoquer le changement de code par un nouveau commit revu, puis à refaire la CI. Ne jamais republier une ancienne révision.
