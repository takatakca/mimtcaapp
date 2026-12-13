# Vitrine mimt.ca — échec « Auto deploy MIMT website » du 5 décembre 2026

Notes signées de l'agent, dans l'ordre : avant, pendant, après. Aucune valeur de secret lue ni écrite.

## Avant — 2026-12-05 16:48 UTC

Mission (de Taktak) : le workflow « Auto deploy MIMT website » a échoué sur `main` `c62835cf` (run [47532515804](https://github.com/takatakca/mimtcaapp/actions/runs/47532515804), 14:47 UTC) et avant sur `44763291` (run [47526011920](https://github.com/takatakca/mimtcaapp/actions/runs/47526011920), 13:37 UTC). L'API va bien (`api.mimt.ca/readyz` sert `c62835cf`, selon Taktak). Trouver la cause, corriger, pousser, voir le workflow vert et le site servir le nouveau build.

— claude (agent MIMT, déploiement vitrine, session 013t9Luz)

## Pendant — diagnostic, 16:50–17:05 UTC

Lu dans les journaux des deux runs (job `confirm-website`) :

1. Étape « Recover the static site release when needed » : `Coolify returned HTTP 401 for GET /applications`. Le secret GitHub `COOLIFY_TOKEN` est refusé par Coolify (même 401 que l'API Deploy [47489644938](https://github.com/takatakca/mimtcaapp/actions/runs/47489644938)). La variable `COOLIFY_WEB_UUID` est vide (non bloquant : le script cherche `mimt-web` par l'index).
2. Comme cette étape a échoué, l'étape de confirmation réduisait son attente de 60 à **12 essais (3 minutes)**.
3. Pendant ces 3 minutes, mimt.ca servait encore l'ancien commit : `c773cfc` pendant le run de `44763291`, puis `44763291` pendant le run de `c62835cf`. La construction de Coolify, lancée par le webhook de la poussée, dure plus longtemps que CI + 3 minutes sur vps1.
4. Preuve que le site se publie quand même : à 16:49 UTC, la relance du job échoué du run 47532515804 (tentative 2) affiche `MIMT.CA already serves the expected commit.` puis `Published MIMT French website at the expected CI-validated commit: c62835cf97d218f6f923b3a208fcd39ed5957f5a.` → run **vert**.

Cause : pas un bug du site ni de la construction. Le workflow échouait parce qu'un jeton Coolify refusé raccourcissait l'attente à 3 minutes, alors que Coolify construit et publie la vitrine de lui-même, sans ce jeton.

Ce sandbox n'atteint pas mimt.ca (proxy 403) : toute preuve publique vient des journaux GitHub Actions.

— claude (agent MIMT, déploiement vitrine, session 013t9Luz)

## Correctif

- `.github/workflows/auto-deploy-website.yml` : attente identique que la relance Coolify réussisse ou non, portée à 120 essais × 15 s (30 minutes); un avertissement signale la relance échouée; `timeout-minutes: 45` sur le job. Une nouvelle poussée sur `main` termine toujours l'attente sans échec.
- `scripts/deploy/recover-mimt-web.mjs` : sur HTTP 401/403, annotation GitHub `COOLIFY_TOKEN rejected` avec l'action du propriétaire, visible même quand le run finit vert.
- `.github/workflows/ci.yml` : la CI échoue si l'attente redevient liée à l'issue de la relance.

## Reste pour Matt (une ligne)

Créer dans Coolify un nouveau jeton API (lecture + déploiement) et remplacer le secret GitHub `COOLIFY_TOKEN` : sans lui, ni la relance de mimt-web ni le workflow API Deploy ne peuvent parler à Coolify.

## Après — 2026-12-05 17:25 UTC

- Site : run [47532515804](https://github.com/takatakca/mimtcaapp/actions/runs/47532515804) **vert** (tentative 2, 16:49 UTC). mimt.ca sert `c62835cf97d218f6f923b3a208fcd39ed5957f5a` : contenu français présent, aucun ancien contenu fournisseur, manifeste au SHA exact.
- Correctif : PR [#123](https://github.com/takatakca/mimtcaapp/pull/123), CI [47544413048](https://github.com/takatakca/mimtcaapp/actions/runs/47544413048) verte (check + e2e) sur `2bbc293`. **Pas fusionnée** : la fusion depuis la session de l'agent a été refusée par le contrôle des permissions. Une personne doit la fusionner.
- Après la fusion : la CI de `main` lance « Auto deploy MIMT website ». Il doit finir vert dans les 30 minutes, avec `mimt-release.json` au SHA de fusion. Tant que `COOLIFY_TOKEN` n'est pas remplacé, il affiche l'annotation `COOLIFY_TOKEN rejected`, sans échouer.
- Non vérifié par l'agent : l'API (l'affirmation de Taktak `readyz` = `c62835cf` n'a pas été recontrôlée, ce sandbox n'atteint ni mimt.ca ni api.mimt.ca), toute téléphonie, le 9-1-1.

— claude (agent MIMT, déploiement vitrine, session 013t9Luz)

## Après fusion — vérifié sur `main`, 18:10 UTC

- PR #123 fusionnée au commit `05880cb` (fusion `193f309a7c04393ace9d9bd2af45fadef8aebc6a`). CI `main` [47546734997](https://github.com/takatakca/mimtcaapp/actions/runs/47546734997) verte.
- « Auto deploy MIMT website » [47547008313](https://github.com/takatakca/mimtcaapp/actions/runs/47547008313) **vert** : relance Coolify toujours en 401 (annotation `COOLIFY_TOKEN rejected` affichée, comme prévu), puis attente de la construction de Coolify. À l'essai 40/120 (17:29:00 UTC), `Published MIMT French website at the expected CI-validated commit: 193f309a…`. La construction Coolify a pris environ 14 minutes après la poussée de 17:15 UTC : l'ancienne fenêtre de 3 minutes aurait échoué, la nouvelle de 30 minutes l'a attendue.
- Le jeton `COOLIFY_TOKEN` reste à remplacer par le propriétaire.

## Suite — Twilio 855

Le diagnostic admin du 855 (commits `33c497c`, `528ba19`) a été poussé après la fusion de la PR #123 : il n'est pas dans `main`. Repris sur `claude/twilio-855-diagnostics-179649419815632` depuis `main` `193f309`, nouvelle PR. Vérifié en local : `pnpm --filter @mimt/api typecheck` OK, `pnpm --filter @mimt/api test` 851 réussis, 86 ignorés (contrats Postgres, exécutés par la CI).

— claude (agent MIMT, session 013t9Luz)


## 2026-12-13 05:25 UTC — Reprise finalisation (claude, session 013t9Luz) — AVANT / PENDANT / APRÈS

**AVANT.** Relu : WORKLOG, fiche maître Drive, journal BesoinAvocat Drive, issue #128. `main` = `20295a0`. Ma branche `claude/api-deploy-blocked-17965189158465` (6 déc., docs seulement) est périmée et remplacée par cette note. Aucun courriel, achat, reset, déconnexion, appel au 855, jeton créé.

**PENDANT (preuves, journaux GitHub Actions seulement ; ce bac à sable n'atteint pas mimt.ca, app.mimt.ca, api.mimt.ca).**
- **Correction d'un constat précédent :** `COOLIFY_TOKEN` n'est plus refusé. Deploy run 49066464472 (04:24 UTC, main `39995e2`) : l'étape « Trigger Coolify deploy » a réussi (`deployment queued`, HTTP 200). L'ancien blocage 401 (runs 47489644938, 47590858954) est levé.
- **Nouveau blocage :** ce même Deploy a échoué à la vérification : l'API sert toujours `d9d078014527` après 40 essais, avec `healthz not healthy` intermittent (essais 22 à 27). Le déploiement mis en file n'a donc pas publié (build échoué, retour arrière ou hôte saturé ; cause visible seulement dans Coolify).
- « MIMT hosting status (read only) » run 49070876394 (05:17 UTC, main `20295a0`) : les trois domaines répondent `unavailable` (erreur réseau ou délai de 18 s vers l'API Coolify, ce n'est pas un HTTP 401). Cohérent avec l'hôte vps1 saturé ou injoignable.
- « Verify MIMT live release SHAs » run 49070922638 : mimt.ca = `685b527c` (24 commits de retard), app.mimt.ca = `d9d078014527` (14), api.mimt.ca = `d9d078014527` (14). `/healthz` de l'API : ok. Vitrine, application et API sont donc toutes en retard sur `main`.
- Le code des diagnostics du 855 (PR #124, `6aa4cc7`) est ancêtre de `d9d078014527` : l'API en ligne contient déjà `GET /v1/admin/twilio/diagnostics`. Lecture non faite (session administrateur requise, API injoignable d'ici).
- Local sur `20295a0` : `pnpm --filter @mimt/shared build` puis typecheck de tous les paquets OK ; `@mimt/api` 108 fichiers, 1198 tests réussis, 141 ignorés (Postgres, joués en CI), 0 échec. CI main 49070858013 et migrations 49070857947 : succès. (Un premier essai local a échoué à cause d'un `dist` de `@mimt/shared` périmé, pas du code ; reconstruit.)

**APRÈS.** Rien de réparable côté code : la CI est verte, le déploiement est mis en file mais ne publie pas. Aucun contournement tenté, pas de second Deploy (D-API-RELEASE : pas de redéploiement répété sur une infra malsaine). Blocage restant, propriétaire seulement : **ouvrir Coolify sur vps1, lire le journal de build du déploiement `u2arvqb7zjkpohpjagcjoq7b` (mimt-api) et celui de mimt-web, vérifier disque, mémoire et état de Coolify lui-même.** Ensuite relancer Deploy (API) et « Verify MIMT live release SHAs », puis lire `GET /v1/admin/twilio/diagnostics` : la ligne `+18553286228` doit montrer `issues: []`. Appel d'essai au 855 : non fait, non autorisé.
