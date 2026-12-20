# MIMT — Tableau de bord « expérience »

Internal admin dashboard (French-first) for MIMT staff. Server-rendered Next.js
app that reads the read-only `/v1/admin/*` endpoints of `@mimt/api`.

## Pages

- `/` — Vue d'ensemble (KPIs: inscriptions, utilisateurs actifs, MRR, volumes)
- `/utilisateurs` — recherche par courriel / téléphone / nom, forfait et numéros
- `/utilisation` — minutes/SMS par compte vs plafonds, top parleurs, écarts 9-1-1, inventaire par indicatif
- `/revenus` — abonnements par forfait × canal, essais, recouvrement, affiliés, points
- `/sante` — état API (`/readyz`) + événements antifraude récents
- `/soutien` — file de soutien : utilisateurs non vérifiés, écarts 9-1-1, journal d'audit

## Authentification (v1)

There is no service credential yet: on `/connexion`, paste the bearer token of an
admin session (a user id listed in the API's `CATALOG_ADMIN_USER_IDS`). The token
is validated against `GET /v1/admin/overview`, then stored in an httpOnly cookie
(`mimt_admin_token`, 24 h). Every page redirects to `/connexion` when the token
is missing, expired or rejected (401/403).

Follow-up before any exposure beyond staff: replace the pasted token with a
proper service credential / SSO.

## Développement

```bash
cp .env.example .env.local   # MIMT_API_URL=https://api.mimt.ca
pnpm --filter @mimt/dashboard dev
```

## Déploiement

Any Node host (Coolify, Vercel…). Set `MIMT_API_URL`. `next build` / `next start`.
Keep it behind staff-only access: the app is only as safe as the token in the cookie.

## Interpréter et tester la page Santé

L’accès à `/v1/admin/fraud` doit être confirmé avant la lecture publique et sans jeton de `/readyz`. « EN LIGNE » exige une réponse JSON directe HTTP 200, `ok: true`, `db: "up"`, `schema: "current"`, sans erreur ni migrations signalées. Un refus explicite du service donne « INDISPONIBLE ». Tout résultat ambigu donne « NON VÉRIFIÉ ». Le texte brut des diagnostics ne doit pas apparaître à l’écran. Une panne de la route antifraude peut empêcher le rendu de la page entière. Surveiller aussi les services depuis un réseau indépendant.

Cet indicateur ne valide pas la version publiée, les fournisseurs, les appels, les SMS ni la facturation.

Depuis la racine, avec Node 22 à jour et les dépendances du verrou, exécuter les essais de contrat et le parcours HTTP sur deux serveurs locaux. Aucune session réelle ni aucun secret ne sont requis.

```bash
pnpm --filter @mimt/dashboard test
pnpm --filter @mimt/dashboard build
pnpm --filter @mimt/dashboard test:smoke
```

La CI vérifie les six pages protégées sans session, les refus 401 et 403 et sept réponses de disponibilité. Conserver le tableau de bord dans un réseau réservé au personnel et prévoir le remplacement de la saisie manuelle du jeton par le SSO.
