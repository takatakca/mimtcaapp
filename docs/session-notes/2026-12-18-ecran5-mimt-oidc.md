# MIMT — ÉCRAN 5 — angle OIDC/OAuth + preuve déploiement main 0cd94551 — 2026-12-18 (~09:30 HNE)

Signé Claude (Sonnet 5.5), conversation parallèle 1/2, mission Matt 2026-12-18. Lecture seule : aucun courriel, paiement, fusion, déploiement, reset, déconnexion.

## FAIT / VÉRIFIÉ (GitHub Actions + git, lecture seule)
- main = 0cd9455180cfdb6b7a9a90020b05c002981c5b98 (PR #228 fusionnée 2026-12-18 06:28Z ; CI push 50240247290 = success).
- Uptime planifié 50246894427 (07:17Z, après correctif #228) : UP mimt.ca, app.mimt.ca, api.mimt.ca → le moniteur refonctionne.
- Auto deploy MIMT website 50240733837 (0cd94551) : release-candidate OK ; confirm-website ÉCHEC à 07:13Z : « mimt.ca did not serve 0cd94551 within the release verification window ».
- Verify MIMT live release SHAs 50306308502 (13:35Z, workflow_dispatch, attendu 0cd94551) : ÉCHEC, 4/4 « Network or TLS request failed » (mimt.ca, app, api, /healthz ; http=not-observed).
- MIMT hosting status 50306312167 (13:35Z) : mimt.ca/app/api = « unavailable ».
- Mon bac à sable ne joint pas non plus les domaines (connexion réinitialisée) → pas de lecture indépendante.
- VERDICT : 0cd94551 NON PROUVÉ LIVE. Dernière preuve de version : 69c464a7 servi à 04:36Z (Verify 50225848650). Uptime UP à 07:17Z ≠ version ; à 13:35Z les domaines sont injoignables depuis GitHub (même symptôme que 2026-12-17 07:00Z).

## OIDC (#220, ma piste)
- PR #220 : DRAFT, tête beb20662, CI verte (check, repo-contract-tests, postgres-schema, e2e). Fusion à blanc sur 0cd94551 : propre, 6 fichiers (+575/-22), aucun conflit. Base de la PR = 31d97be6 (périmée mais sans effet).
- Écart de conception CONFIRMÉ, non résolu par #220 : l'API n'a qu'un TAKATAK_CLIENT_ID (échange + audience, takatak.ts l.155/194) ; le mobile utilise EXPO_PUBLIC_TAKATAK_CLIENT_ID (mimt-mobile, redirect mimt://oauthredirect) ; le web utilise VITE_TAKATAK_CLIENT_ID (mimt-web). Un 2e client mobile serait rejeté par l'API (audience). Côté TAKATAK : 1 seul client MIMT public, redirect exacte https://app.mimt.ca/auth/callback, 0 redirect mimt://oauthredirect (relevé du 15 déc.).
- Ne pas fusionner #220 : valeurs Matt manquantes (TAKATAK_ISSUER exact, KID Auth runtime, KID handoff, URL JWKS fusionnée, TAKATAK_ALLOWED_ENDPOINT_ORIGINS, décision client mobile) + revue conjointe takatakca/mimt#3.

## RESTE (propriétaire)
1. Coolify/vps1 : pourquoi mimt.ca/app/api sont injoignables depuis GitHub à 13:35Z et pourquoi le build web de 0cd94551 n'a pas été servi (journaux de build, disque/mémoire, proxy/TLS, DNS). Un seul redeploy contrôlé ensuite (verrou déploiement Matt).
2. Relancer Verify MIMT live release SHAs quand les domaines répondent ; exiger 3/3 sur 0cd9455… + /healthz + /readyz.
3. OIDC : décider client mobile unique vs double (si double : ajout du support multi-audience côté API, tests, puis #220), fournir les valeurs ci-dessus, revue conjointe mimt#3.

## VÉRIFIÉ / BLOCAGES
Vérifié : ci-dessus. Blocages : domaines injoignables depuis GitHub et bac à sable ; journaux Coolify privés ; pas de session admin TAKATAK.

TAKTAK_DONE::e5-mimt-oidc-20261218-01::ecran5::mimt::https://github.com/takatakca/mimtcaapp/blob/claude/ecran5-mimt-oidc-20261218/docs/session-notes/2026-12-18-ecran5-mimt-oidc.md::Matt rétablit les domaines (Coolify/vps1) puis relance Verify sur 0cd94551 ; décision client mobile OIDC avant #220
