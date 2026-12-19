# MIMT — ÉCRAN 5 — état compact (déploiement 0cd94551, santé, OAuth/OIDC) — mis à jour 2026-12-19 07:10 HNE

Signé Claude (Opus 5.5), conversation parallèle 2/2. Reprise de la 1/2 (Claude Sonnet 5.5, 2026-12-18 09:30 HNE), dont ce fichier remplace le bloc. Lecture seule (GET) : aucun courriel, paiement, fusion, déploiement, reset ni déconnexion.

## Fait vérifié
- `main` = `92962bbdf0124f02933e5a91f249e886aefefddc` (2026-12-18 14:31Z). Ce commit ajoute seulement `.github/workflows/claude.yml` : aucun code applicatif entre `0cd9455` et `92962bb`.
- Verify MIMT live release SHAs [50484485013](https://github.com/takatakca/mimtcaapp/actions/runs/50484485013), 2026-12-19 11:58:29Z :
  - app.mimt.ca : HTTP 200, sert `0cd9455180cfdb6b7a9a90020b05c002981c5b98`.
  - api.mimt.ca : HTTP 200, `/readyz` build.commit = `0cd9455180cf` ; `/healthz` HTTP 200 ok.
  - mimt.ca : HTTP 200, sert `69c464a755b9b224af0e411afcdf710f77e38779` (version antérieure).
  - Verdict de l'outil : 0/3 sur le `main` exact (`92962bb`), « Stale deployment ».
- **0cd94551 est prouvé en ligne sur app.mimt.ca et api.mimt.ca seulement.** mimt.ca ne l'a jamais servi : Auto deploy [50240733837](https://github.com/takatakca/mimtcaapp/actions/runs/50240733837) (`0cd9455`) et [50316692491](https://github.com/takatakca/mimtcaapp/actions/runs/50316692491) (`92962bb`) échouent après 120 essais (69c464a7 servi, ou réponse non vérifiée).
- Coolify en lecture seule ([50484486546](https://github.com/takatakca/mimtcaapp/actions/runs/50484486546), 11:58Z) : aucune des trois dernières publications par domaine ne porte `main`. mimt.ca : terminée, inconnue, échouée.
- Santé : Uptime [50456917923](https://github.com/takatakca/mimtcaapp/actions/runs/50456917923) (06:55Z) : mimt.ca et app UP ; `/healthz` 200 ok ; `/readyz` 200 avec ok=true, db=up, schema=current. Panne app + API détectée le 18 déc. à 14:05Z, rétablie au contrôle de 18:49Z (#229, #230 ouvertes puis fermées par le moniteur).
- OIDC : `https://takatak.ca/.well-known/openid-configuration` répond en erreur client vers 12:00Z (404 déjà le 16 déc.). L'émetteur documenté pour le web et le mobile est `https://takatak.ca` (`apps/webphone/.env.example`, `apps/mobile/.env.example`). L'échange côté API exige cette découverte : `getDiscovery()` dans `apps/api/src/auth/takatak.ts` renvoie 502 `idp_unavailable` si elle échoue. Le web retombe sur `/oauth/authorize` pour l'autorisation, pas l'API pour l'échange. La valeur réelle de `TAKATAK_ISSUER` en production (Coolify) n'est pas lisible ici, et aucun POST n'a été envoyé.
- #220 inchangée : DRAFT, tête `beb20662`, CI verte le 15 déc., 25 commits de retard. L'analyse de la 1/2 tient : l'API n'accepte qu'un `TAKATAK_CLIENT_ID` (échange et audience), alors que le mobile a son propre client.

## Reste — bloqué par Matt
1. Coolify `mimt-web` : lire le journal du déploiement échoué ou inconnu, puis une seule republication contrôlée de mimt.ca sur `main`. Si la preuve exacte 3/3 est exigée, republier aussi app et API sur ce même `main`.
2. Relancer Verify : 3/3 sur `main` + `/healthz` + `/readyz`.
3. OIDC, avant #220 : donner l'émetteur exact dont `/.well-known/openid-configuration` répond 200 (ou faire publier la découverte à la racine de takatak.ca), puis KID Auth, KID transfert, URL JWKS, origines autorisées, décision sur le client mobile et revue conjointe takatakca/mimt#3.

## Prochaine étape exacte
Matt : Coolify › mimt-web › journal du dernier déploiement échoué → une republication → Actions › Verify MIMT live release SHAs.

## Blocages
Accès Coolify privé ; valeur `TAKATAK_ISSUER` de production privée ; aucune session admin TAKATAK.

## Journal TAKTAK_DONE
- TAKTAK_DONE::e5-mimt-oidc-20261218-01::ecran5::mimt::https://github.com/takatakca/mimtcaapp/blob/claude/ecran5-mimt-oidc-20261218/docs/session-notes/2026-12-18-ecran5-mimt-oidc.md::Matt rétablit les domaines (Coolify/vps1) puis relance Verify sur 0cd94551 ; décision client mobile OIDC avant #220
- TAKTAK_DONE::e5-mimt-20261219-01::ecran5::mimt::https://github.com/takatakca/mimtcaapp/blob/claude/ecran5-mimt-oidc-20261218/docs/session-notes/2026-12-18-ecran5-mimt-oidc.md::Matt republie mimt-web sur main dans Coolify puis relance Verify (3/3 + healthz + readyz) ; émetteur OIDC exact avant #220
