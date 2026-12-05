# MIMT Connect / BesoinAvocat — vérification de production (non simulée)

Révision du 5 décembre 2026. Source : `docs/MIMT-CONNECT.md`, `docs/MIMT-TWILIO-ADMIN.md`, `apps/api/src/pbx/engine.ts`, `apps/api/src/routes/twilioVoice.ts`, `apps/api/src/services/partners.ts`.

Cette liste sépare l'existence du code de la preuve d'un appel réellement acheminé. Ne jamais remplir les cases par déduction à partir d'une CI, d'une page web ou d'un simple healthcheck.

## Conditions préalables

1. **Ressources** : vps1 possède de l'espace libre et une charge acceptable, Coolify répond, l'API tourne sur le SHA de `main` validé en CI (`GET https://api.mimt.ca/readyz`, `build.commit`, `db=up`, `schema=current`). État au 5 décembre : **non prouvé sur le SHA `8ce99ad1`**; HTTP 500/401 durant les deux essais de déploiement. Ne rien effacer d'irréversible pour réparer l'espace disque.
2. **Twilio** : l'équipe MIMT authentifiée lit `GET /v1/admin/twilio/diagnostics` (droits administrateur), vérifie l'identité du sous-compte et les URL exactes du numéro `+18553286228`. Voice POST `https://api.mimt.ca/webhooks/twilio/voice/inbound`, status callback `/webhooks/twilio/voice/status`; numéro réellement présent dans le compte qui signe les callbacks. **Ne pas toucher aux numéros Twilio créés avant le 23 octobre 2026.**
3. **Entreprise / propriété du numéro** : compte BesoinAvocat Affaires Pro actif, entreprise et partenaire MIMT Connect valides; DID 855 affecté au compte entreprise sans double propriété et groupé par `PUT /v1/partner/hunt-groups/trouver-un-avocat`. Vérifier la table de routage et les membres actifs, et que les avocats ont donné les consentements applicables (DPA/conditions signées, chacun des accès). Ne pas fabriquer d'acceptation ou de crédit.
4. **Récepteur BesoinAvocat** : cible documentée `https://portail.besoinavocat.ca/api/mimt/webhook` (voir `takatakca/BESOINAVOCAT.CA/docs/MIMT-ACTIVATION-2026-11-07.md`). Le dépôt BesoinAvocat à `1c7cdb15ab7c1acfe8250ebf55bbb3f8d64adc27` contient déjà le récepteur dans `platform/server.mjs`, signature HMAC sur corps brut et déduplication dans `platform/lib/telephony.mjs`, ainsi que `platform/test/live.test.mjs`; **ne pas le réécrire ni affirmer sa publication live**. La dernière action [#47490097071](https://github.com/takatakca/BESOINAVOCAT.CA/actions/runs/47490097071) a terminé `success`, mais le job `deploy` était **skipped**, car `COOLIFY_BESOINAVOCAT_PORTAL_AUTODEPLOY_ENABLED` est désactivé. Le jeton et `BESOINAVOCAT_MIMT_WEBHOOK_SECRET` doivent rester en variables privées; le récepteur doit dédupliquer `X-MIMT-Delivery` et retourner 2xx uniquement après traitement fiable.

## Lecture unique de l'état du 855 (admin, lecture seule) — ajoutée le 5 décembre 2026

Une fois cette version de l'API en ligne : `GET https://api.mimt.ca/v1/admin/twilio/diagnostics` avec une session d'un compte de `CATALOG_ADMIN_USER_IDS`. Dans `numbers`, la ligne `+18553286228` doit avoir `issues: []` et `mimt` = `kind: "toll_free"`, `state: "active"`, le `businessId` de besoinavocat, `partner.status: "active"`, `partner.webhookConfigured: true`, `route: "ring_group"`. Rien n'est modifié chez Twilio.

| `issues` | Sens | Correction |
| --- | --- | --- |
| `not_in_mimt` | numéro absent de MIMT | étape 4 du runbook (`POST /v1/admin/numbers/import` avec `businessId`) |
| `not_routed_yet` | aucune route DID | `PUT /v1/partner/hunt-groups/trouver-un-avocat` avec `did` |
| `voice_url_differs`, `voice_uses_twiml_app`, `voice_method_not_post` | les appels n'arrivent pas au moteur MIMT | console Twilio : « A call comes in » = Webhook, `https://api.mimt.ca/webhooks/twilio/voice/inbound`, HTTP POST |
| `status_callback_differs`, `status_callback_method_not_post` | **l'appel ne se clôt jamais** : pas de débit de crédits, pas de `call.completed` au portail | console Twilio : « Call status changes » = `https://api.mimt.ca/webhooks/twilio/voice/status`, POST |
| `sms_url_differs` | textos hors MIMT (sans effet sur les appels partenaires) | URL SMS `…/webhooks/twilio/sms/inbound` |
| `not_active`, `partner_suspended` | numéro ou partenaire inactif | admin MIMT |

**Contrat du webhook partenaire vérifié dans le code des deux dépôts (5 décembre 2026, lecture seule)** : MIMT `apps/api/src/services/partners.ts` + `lib/crypto.ts` (`signWebhook`) et BesoinAvocat `platform/lib/telephony.mjs` @ `d50529a0` concordent : en-tête `X-MIMT-Signature: t=<s>,v1=<hex>`, HMAC-SHA256 de `"<t>.<corps brut>"`, tolérance 300 s (MIMT signe à chaque tentative), identifiant d'événement UUID accepté par `MIMT_ID`, déduplication sur `id`, champs `call_id`, `direction`, `from`, `hunt_group`, `started_at`, `member_external_id`, `answered_at`, `ended_at`, `duration_s`, `credits`, `billing`, `unbilled_credits`. Non vérifié : le portail en ligne (déploiement ignoré, auto-déploiement désactivé) et l'égalité des deux secrets.

## Vérifications non destructives après mise en ligne

- `/healthz` répond OK; `/readyz` répond avec SHA identique au `main` en production, `db=up`, `schema=current`, `twilio=true`, `stripe=true`.
- Un POST vide **sans** `X-Twilio-Signature` sur `/webhooks/twilio/voice/inbound` retourne 403. **Ne donne aucune preuve d'appel réel.**
- `GET /v1/partner/members` sans clé retourne 401 (partenaires activés, accès refusé). **Ne donne aucune preuve de configuration spécifique de BesoinAvocat.**

## Un seul appel réel de validation, autorisé et non urgent

Depuis un téléphone du propriétaire ou un numéro de test expressément autorisé, composer le **numéro officiellement contrôlé par BesoinAvocat** `+18553286228` après vérification de la propriété Twilio, du consentement, du DID et des conditions signées. Ne jamais composer 9-1-1 pour vérifier l'acheminement; ne pas appeler un avocat à son insu.

Sur le même `CallSid`, enregistrer **uniquement des métadonnées minimales**, sans nom d'appelant, numéro personnel complet, jeton, ou enregistrement :
1. Horodatage et SHA API, SID Twilio masqué, route DID et groupe de chasse `trouver-un-avocat`.
2. Signature Twilio validée côté serveur, TwiML de routage conforme (sans afficher le token).
3. `call.ringing` envoyé au récepteur partenaire et accusé 2xx.
4. Un membre autorisé répond, en appuyant sur 1 si le renvoi cellulaire s'applique; `call.answered` associe le bon `externalId`.
5. Fin d'appel : `call.completed` unique (l'ID d'événement reste stable pour déduplication), durée correctement attribuée, ledger crédits idempotent et solde jamais négatif.
6. Le récepteur BesoinAvocat confirme la réception/signature/déduplication et l'association au bon avocat, seulement dans ses dossiers autorisés.

**État actuel :** aucune de ces six preuves de bout en bout n'a été recueillie dans cette session. La CI déjà verte des tests intégrés ne les remplace pas.

## Suivi opérationnel

GitHub main au départ `8ce99ad1bd7079757dc815c01cec5352e8ee745b`. PR #120 déclare vps1 saturé; Actions #47489567664 (500), #47489644938 (401); issue #119 signale une interruption antérieure. La branche de garde est `fix/mimt-api-live-release-proof-20261205`. Conserver les comptes/numéros, sauvegardes et accords réels. Ne jamais afficher `LIVE VALIDÉ` sans la preuve du SHA et les événements de l'appel.
