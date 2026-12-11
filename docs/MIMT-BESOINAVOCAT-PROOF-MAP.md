# MIMT Connect / BesoinAvocat — carte des preuves : simulé (CI) et réel (propriétaire)

Révision du 10 décembre 2026. Complète `docs/MIMT-BESOINAVOCAT-LIVE-VERIFICATION.md` sans le remplacer : cette carte dit, pour chacune des six preuves de l'appel réel, **ce que la suite de tests prouve déjà en simulation** et **ce qu'il reste à constater en vrai**. Une colonne « simulé » verte ne remplit jamais une case « réel » : aucun appel réel, aucun envoi réel, aucun secret n'intervient dans ces tests (Twilio et le portail sont des doubles ; PostgreSQL est une base jetable).

| # | Preuve de l'appel réel | Prouvé en simulation (fichier de `apps/api/test/`) | Reste à constater en vrai (geste du propriétaire) |
| --- | --- | --- | --- |
| 1 | SHA API, route DID, groupe `trouver-un-avocat` | `partnerRoutingRehearsal.test.ts`, `partnerHuntCheck.test.ts`, `partnerDocsContract.test.ts` (route et diagnostics conformes au document) | `GET /readyz` : SHA = `main`, `db=up`, `schema=current` ; `GET /v1/admin/twilio/diagnostics` : `issues: []` sur `+18553286228` |
| 2 | Signature Twilio validée, TwiML conforme | `twilioSignatureAllRoutes.test.ts` (403 sans/avec mauvaise signature sur CHAQUE route, aucun effet), `partnerRehearsal.test.ts` (TwiML du groupe) | Vrai jeton et vraies URL du numéro (console Twilio / diagnostics) |
| 3 | `call.ringing` envoyé et accusé 2xx | `partnerPostgresRehearsal.test.ts` (même appel ×5 → un seul `call.ringing`), `partnerDeliveryRehearsal.test.ts` (POST signé, borné, sans redirection), `partnerDeliveryOverlap.test.ts` (un POST par événement même si deux livraisons se chevauchent), `partnerWebhookChange.test.ts` (nouvelle URL/nouveau secret) | Le portail en ligne répond 2xx (déploiement BesoinAvocat désactivé à la rédaction) |
| 4 | Un avocat répond ; `call.answered` avec le bon `externalId` | `partnerRehearsal.test.ts`, `partnerBillingOnce.test.ts` (deux avocats appuient sur 1 ensemble → un seul `call.answered`), `partnerLinkApproveOnce.test.ts` (liaison avocat ↔ portail) | Un vrai membre consentant répond sur son vrai téléphone |
| 5 | `call.completed` unique, durée, crédits idempotents, solde jamais négatif | `partnerBillingOnce.test.ts`, `partnerPostgresConcurrency.test.ts`, `partnerTopupOnce.test.ts`, `partnerClickToCallBalance.test.ts`, `partnerRehearsal.test.ts` (2 crédits par minute entamée, bornes exactes) | Lire le grand livre et le solde après l'appel réel |
| 6 | Le portail confirme réception, signature, déduplication, bon avocat | `partnerDocsContract.test.ts` (le vérificateur Node du document accepte ce que MIMT signe et refuse la falsification), `partnerRehearsal.test.ts` (corps modifié, mauvais secret, en-tête mal formé, au-delà de 300 s) | Le récepteur BesoinAvocat réel et l'égalité des deux secrets (`BESOINAVOCAT_MIMT_WEBHOOK_SECRET`) |

## Garde-fous prouvés, sans lien direct avec les six preuves

- 9-1-1 n'est jamais bloqué, partenaire suspendu, crédits à zéro, entreprise suspendue ou NPD actif (`partnerRehearsal.test.ts`).
- Rappels Twilio répétés ou simultanés : un seul enregistrement annoncé, un seul courriel de message vocal, une seule alerte de crédits épuisés (`partnerRecordingCallbacks.test.ts`, `voicemailCallbackRetry.test.ts`, `partnerPostgresConcurrency.test.ts`).
- Clic-pour-appeler depuis le portail : un double clic ne place qu'un appel (`partnerClickToCallDoubleClick.test.ts`).

## Limite de conception connue

Deux membres d'un même partenaire qui appellent en même temps sur un petit solde reçoivent chacun une limite calculée sur le solde complet (4 crédits financent 120 s ; chaque appel reçoit 120 s). Le solde ne devient jamais négatif et une seule alerte part (`partnerClickToCallBalance.test.ts`), mais la perte non facturée est bornée, pas nulle. Décision du propriétaire : l'accepter, ou réserver le solde par appel ouvert.

## À ne pas déduire de cette carte

Aucun appel réel n'a eu lieu. Ne jamais afficher `LIVE VALIDÉ` sans la preuve du SHA et les événements de l'appel réel (voir le document de vérification).
