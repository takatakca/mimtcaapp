# Skills TAKATAK (lot 1, 2026-12-01)

Référence partagée de tous les agents TAKATAK, reçue de Taktak (coordination) le 2026-12-01. Contenu brut, tel que reçu.
À appliquer en plus de `AGENTS.md` et `CLAUDE.md`.

| Skill | Sujet | Fichier |
| --- | --- | --- |
| coordination_taktak | rôles, notes avant–pendant–après signées, registre lu avant toute vague, Drive à l'instant, une fenêtre par compte, envois un item à la fois | [coordination_taktak.md](coordination_taktak.md) |
| github_taktak | push brut jamais base64, relecture après push, fusion seulement CI verte | [github_taktak.md](github_taktak.md) |
| donnees_canoniques_taktak | téléphones, adresses, heures, taxes RT/TQ par marque, menus v3, prix domaines | texte complet pas encore reçu |
| suivi_sessions_dev | Google Login partout, organisations Takatak vs Personal, les cinq postes | texte complet pas encore reçu |
| envoi_courriel_taktak | envoi brut Gmail, preuve SENT | texte complet pas encore reçu |
| verification_deploiement | jamais « vérifié » sur lecture partielle, révision servie vs main | texte complet pas encore reçu |

## Application dans ce dépôt (mimtcaapp)
- Les sessions Claude Code infonuagiques n'ont pas `/opt/hatch/bin/github` : elles poussent avec `git` (contenu brut par nature)
  et lisent avec `gh api` REST; la règle « relire après push » s'applique avec `git show origin/<branche>:<fichier>`.
- « Matt ne fait que codes, paiements, signatures, décisions d'argent » : les déploiements de l'API (workflow manuel
  `deploy.yml`) et les fusions refusées par le garde-fou d'une session restent signalés au propriétaire en une ligne.

— signé : Claude (MIMT agent 2, session 01GtWamF) @ cloud · 2026-12-02
