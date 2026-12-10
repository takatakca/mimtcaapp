# MIMT — plan de fusion PR par PR (état du 10 décembre 2026)

Établi en lecture seule depuis l'API GitHub : `main` = `614870c0` (inchangé), aucune PR fusionnée, aucun commentaire ni revue. **Rien n'est fusionné sans le « oui » de Matt, une PR à la fois.** Ce document ne remplace pas ce « oui » ; il le prépare.

## Deux piles indépendantes

- **Pile push natif** : #155 (base `main`) → #156 → #157.
- **Pile flux vocal BesoinAvocat** : #158 (base `main`) → #159 → … → #177, chaque PR empilée sur la précédente.

Ordre demandé par le propriétaire : #155, #158, #156, #157, puis #159 à #177.

## Pile push natif

| PR | tête | état | portée | sujet |
| --- | --- | --- | --- | --- |
| #155 | `8cd61323` | prête | API + déploiement ; migration 0039_push_token_provider.sql ; mobile | feat(push): push natif Huawei HMS et Amazon ADM (fournisseur sur le jeton) |
| #156 | `ce9eff3f` | brouillon | API + déploiement | feat(push): émetteurs serveur FCM et APNs |
| #157 | `3eaccd37` | brouillon | application mobile seulement, sans déploiement API | fix(mobile): le toucher d'une notification native ouvre la conversation |

## Pile flux vocal

| PR | tête | état | portée | sujet |
| --- | --- | --- | --- | --- |
| #158 | `e8e9f16d` | brouillon | API + déploiement | test+fix(voice): répétition des six preuves BesoinAvocat; un statut Twilio tardif ne rouvre plus un appel terminé |
| #159 | `ae711ae4` | brouillon | tests/docs seulement | test(api): couche 2 de répétition du flux vocal BesoinAvocat |
| #160 | `bd1c33cb` | brouillon | tests/docs seulement | test(api): couche 3 contrat docs ↔ code du flux vocal BesoinAvocat |
| #161 | `631d9f51` | brouillon | tests/docs seulement | test(api): couche 4 routage du groupe de chasse BesoinAvocat |
| #162 | `214aeb87` | brouillon | tests/docs seulement | test(api): couche 5 côté appelant de la ligne BesoinAvocat |
| #163 | `0c2f177e` | brouillon | tests/docs seulement | test(api): couche 6 livraison au portail BesoinAvocat |
| #164 | `cbd712e7` | brouillon | API + déploiement | Couche 7 : flux vocal BesoinAvocat sur PostgreSQL réel + correctif doublons call.ringing |
| #165 | `672606cc` | brouillon | API + déploiement | Couche 8 : concurrence du flux vocal sur PostgreSQL + alerte de solde vide atomique |
| #166 | `840d9b32` | brouillon | API + déploiement | Couche 9 : rappel d'enregistrement Twilio repris, un seul recording.ready |
| #167 | `6945f20a` | brouillon | API + déploiement | Couche 10 : rappel de messagerie vocale repris, un seul courriel |
| #168 | `9df014d8` | brouillon | API + déploiement | Couche 11 : livraisons au portail qui se chevauchent, un seul envoi par événement |
| #169 | `75748ba6` | brouillon | API + déploiement | Couche 12 : double clic clic-pour-appeler |
| #170 | `edf177d1` | brouillon | tests/docs seulement | Couche 13 : facturation et réponse une seule fois |
| #171 | `714ee96a` | brouillon | tests/docs seulement | Couche 14 : code de liaison approuvé en double |
| #172 | `47d51172` | brouillon | tests/docs seulement | Couche 15 : recharge de crédits idempotente |
| #173 | `d7f6c3f9` | brouillon | tests/docs seulement | Couche 16 : signature Twilio sur tous les webhooks |
| #174 | `67769abb` | brouillon | tests/docs seulement | Couche 17 : changement de webhook pendant l'attente |
| #175 | `c4c2cf25` | brouillon | tests/docs seulement | Couche 18 : clic-pour-appeler, deux membres sur petit solde |
| #176 | `d3f5eef7` | brouillon | tests/docs seulement | Couche 19 : stabiliser le test fortuit du NIP |
| #177 | `92da3692` | brouillon | tests/docs seulement | Couche 20 : carte des preuves simulé / réel |

## Ce que chaque fusion déclenche

- **Déploiement API** (modifie `apps/api/src/`) : #155, #156, #158, #164, #165, #166, #167, #168, #169. Après chacune : lancer « Verify MIMT live release SHAs » (workflow 443004393, sur `main`) et exiger trois SHA identiques (mimt.ca, app.mimt.ca, api.mimt.ca). Un déploiement n'est pas prouvé avant cela.
- **Aucun déploiement API** (tests, docs ou application mobile seulement) : #157, #159, #160, #161, #162, #163, #170, #171, #172, #173, #174, #175, #176, #177.
- **Migration** : #155 ajoute `0039_push_token_provider.sql` ; le job `postgres-schema` de la CI l'applique sur une base vierge, mais la migration de production est un geste distinct, à constater avec `/readyz` (`schema=current`).

## Avant chaque fusion

1. Relire la CI sur la tête EXACTE de la PR (4 jobs pour les PR `apps/api` : `check`, `e2e`, `postgres-schema`, `repo-contract-tests`).
2. Vérifier que `main` n'a pas bougé (sinon, re-lire la CI après mise à jour de la base).
3. Pour une PR empilée : une fois sa base fusionnée, changer sa base vers `main` et relire la CI complète avant de fusionner ; ne jamais fusionner une PR empilée dans la branche de sa voisine en croyant fusionner dans `main`.
4. Fusion seulement sur le « oui » de Matt pour CETTE PR.

## Option de réduction du risque, à la discrétion de Matt

Chaque fusion d'une PR qui touche `apps/api/src/` redéploie l'API (neuf PR dans les deux piles). Fusionner la pointe de la pile vocale en une seule fois ne déclencherait qu'un déploiement, mais contourne le « une PR à la fois » : seulement sur demande explicite de Matt.

## Hors de ce plan

- La PR #154 (« fix: CRYPT4 public privacy and consent gates », côté TAKATAK) est ouverte et n'appartient pas à ces deux piles ; elle n'est ni analysée ni touchée ici.
- La PR qui porte ce plan est elle-même empilée après #177 (docs seulement, aucun déploiement) et n'est pas dans les tableaux ci-dessus.
- Aucun appel réel, aucun envoi push réel, aucune soumission aux magasins n'a eu lieu : voir `docs/MIMT-BESOINAVOCAT-PROOF-MAP.md` pour les gestes du propriétaire.
