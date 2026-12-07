# Redéployer l'API MIMT et faire l'appel test BesoinAvocat

Écrit le 5 décembre 2026 (Claude, session 01Hdrs2Z), après la panne de `api.mimt.ca` du même jour
([issue #119](https://github.com/takatakca/mimtcaapp/issues/119)). Base vérifiée : `main` = `8ce99ad1`
(fusion de la PR #118), CI réussie.

Cette liste sert au redéploiement de l'API et à l'appel test du parcours partenaire BesoinAvocat :
partenaire `b793ee99…`, **2 crédits par minute commencée**. Le contrat complet est dans
[MIMT-CONNECT.md](MIMT-CONNECT.md), les outils Twilio dans [MIMT-TWILIO-ADMIN.md](MIMT-TWILIO-ADMIN.md).

**Aucun secret ici.** Les clés se lisent dans Coolify ou dans le fichier privé du propriétaire, jamais dans le
clavardage, un commit ou une adresse. **Ne jamais composer le 9-1-1 pour tester.** Un `/readyz` vert ne prouve ni les
appels, ni la facturation, ni le 9-1-1.

## Ce que l'audit du code a trouvé (main `8ce99ad1`)

| Élément | État | Où |
| --- | --- | --- |
| Webhook voix Twilio : signature `X-Twilio-Signature` vérifiée avant tout traitement | complet | `routes/twilioWebhooks.ts` |
| 9-1-1 traité avant tout refus (plafonds, crédits, statut du compte) | complet, tests inchangés | `routes/twilioVoice.ts`, `test/e911.test.ts` |
| Appel entrant sur le numéro public → groupe de chasse, « appuyez sur 1 » sur le cellulaire | complet | `pbx/engine.ts`, `pbx/router.ts` |
| Avis `call.ringing`, `call.answered`, `call.completed`, `recording.ready`, signés | complet | `services/partners.ts` |
| Débit : `ceil(secondes de conversation / 60) × tarif`, une seule fois, jamais sous zéro | complet | `partnerCallEnded`, registre en ajout seulement |
| Tarif du partenaire (2) qui remplace `PARTNER_CREDIT_PER_MINUTE` | complet | `creditRate` |
| Appel lancé au nom d'un avocat (click-to-call), refusé sans crédit | complet | `services/partnerLinks.ts` |
| **Appel dont le statut final Twilio est perdu** (redémarrage ou panne de l'API pendant l'appel) | **manquait : corrigé dans cette PR** | `reconcilePartnerCalls` |
| Codes d'appel (code à 6 chiffres qui prouve qui appelle) | fait par le portail BesoinAvocat seul : MIMT n'a rien à fournir | dépôt `BESOINAVOCAT.CA`, `platform/lib/call-verification.mjs` |

Le manque corrigé : la fin d'un appel partenaire dépendait d'un seul message de Twilio (`/webhooks/twilio/voice/status`
ou `c2c-status`). S'il n'arrivait pas, l'appel n'était jamais fermé : aucun débit, aucun `call.completed` vers le
portail, et pour un appel lancé du portail, l'avocat restait bloqué en `409 call_in_progress` pendant 4 heures.
Maintenant, chaque minute, l'API lit chez Twilio (lecture seule) les appels partenaires encore ouverts depuis plus de
5 minutes. Un appel terminé chez Twilio est fermé avec l'heure de fin de Twilio, par la même fonction que d'habitude
(un seul débit). Un statut Twilio encore vivant prime toujours sur l’âge local. Si Twilio ne répond pas, la clôture sans durée
mesurée attend 24 h 15 (Twilio autorise des appels de 24 h); aucune durée non mesurée n’est facturée.
Les pages tournent par curseur pour visiter aussi les dossiers au-delà des 50 plus anciens. La clôture, le débit
idempotent et l’événement durable partagent une seule transaction; une erreur annule les trois et laisse la reprise possible. Chaque fermeture de ce type écrit l'avertissement `partner call closed by reconciliation` dans le journal.

## 1. Avant de redéployer

- [ ] `main` est à la révision voulue et sa CI est verte (GitHub › Actions › **CI**). Noter le SHA complet.
- [ ] Le contrôle **Verify MIMT standalone PostgreSQL migrations** de cette révision est vert.
- [ ] Coolify › application API › Build : « Include Source Commit in Build » est coché (sinon `build.commit` reste `null`).
- [ ] Choisir une fenêtre sans appel en cours et préserver les appels actifs lors du redéploiement; le rapprochement des données après panne ne garantit pas la continuité audio.
- [ ] Dernière migration attendue : `0034_business_hours_holiday_target` (additive : `business_hours.holiday_target`, null = les fériés suivent « Fermé »). Avant elle : `0033_ivr_menu_schedule` (additive : `ivr_menus.schedule_id` + `closed_target`, sans effet sans horaire associé). Avant elle : `0032_ring_group_schedule` (additive : une colonne nullable `ring_groups.schedule_id`, `ON DELETE SET NULL`). Sans horaire associé, le routage est identique ; un groupe avec horaire ne sonne qu'à l'intérieur de celui-ci (sinon repli). Avant elle : `0031_business_schedules`, puis `0030_partner_consultations`.

## 2. Redéployer

L'API ne se déploie jamais seule. Deux façons :

- GitHub › Actions › **Deploy** › Run workflow › branche `main`, portée `api`.
  Secrets requis (noms) : `COOLIFY_URL`, `COOLIFY_TOKEN`, `COOLIFY_API_UUID`.
- Ou Coolify › application API › **Redeploy** (si les secrets GitHub sont périmés).

Preuve du redéploiement (les deux lectures sont publiques et en lecture seule) :

```bash
curl -fsS https://api.mimt.ca/healthz
```

```bash
curl -fsS https://api.mimt.ca/readyz
```

- [ ] `healthz` : `{"ok":true}`.
- [ ] `readyz` : `ok:true`, `db:"up"`, `schema:"current"`, `twilio:true`, `stripe:true`.
- [ ] `readyz` : `build.commit` = les 12 premiers caractères du SHA noté à l’étape 1. Si cette valeur est absente,
  arrêter la recette : une nouvelle date `build.startedAt` seule ne prouve pas la révision publiée.
- [ ] `readyz` : `build.latestMigration` = `0034_business_hours_holiday_target` (`0033_ivr_menu_schedule` avant cette migration, `0032_ring_group_schedule` avant la fusion de l'horaire propre au menu vocal).

## 3. Vérifier la configuration avant l'appel

Variables de l'API dans Coolify (noms seulement) : `PARTNERS=on`, `PUBLIC_BASE_URL=https://api.mimt.ca`,
`CATALOG_ADMIN_USER_IDS` (contient l'identifiant MIMT du propriétaire), `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`,
`TWILIO_API_KEY_SID`, `TWILIO_API_KEY_SECRET`, `TWILIO_TWIML_APP_SID`. `PARTNERS` se pose aussi par le workflow
**API env (Coolify)**.

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://api.mimt.ca/v1/partner/members
```

- [ ] Réponse **401** (`invalid_api_key`). Un **404** veut dire `PARTNERS=off` : corriger avant d'aller plus loin.

Dans app.mimt.ca, Compte › Administration MIMT (ou les routes `/v1/admin/*` avec la session d'un administrateur) :

- [ ] `GET /v1/admin/twilio/diagnostics` : l'App TwiML pointe vers `https://api.mimt.ca/webhooks/twilio/voice/outbound`,
  et le numéro public de BesoinAvocat est dans la liste des numéros du compte.
- [ ] Numéro (855) arrivé dans le compte Twilio de l'API : `POST /v1/admin/numbers/import {e164, businessId}` (admin + confirmation récente), puis `POST /v1/admin/numbers/configure-urls {e164}` règle voix, SMS et statut en POST sans passer par la console (PR #140, déployée), puis `PUT /v1/partner/hunt-groups/trouver-un-avocat` avec `did`. Relire ensuite `GET /v1/admin/twilio/diagnostics` : la ligne du numéro doit avoir `issues: []`.
- [ ] Si le (855) est placé dans un sous-compte Twilio (modèle A, PR #141) : son jeton doit être dans `TWILIO_SUBACCOUNT_TOKENS` avant tout appel, sinon la signature est refusée (403) ; voir [MIMT-SOUS-COMPTES-TWILIO.md](MIMT-SOUS-COMPTES-TWILIO.md). Le numéro n'apparaît plus alors dans les diagnostics du compte principal.
- [ ] Dans Twilio, sur le numéro public : Voice `POST https://api.mimt.ca/webhooks/twilio/voice/inbound`, statut
  `POST https://api.mimt.ca/webhooks/twilio/voice/status`. **Le statut est ce qui ferme et facture l'appel.**
- [ ] `GET /v1/admin/partners/b793ee99…` (identifiant complet dans `GET /v1/admin/partners`) :
  `status: "active"`, **`creditPerMinute: 2`**, `balance` supérieur à 0, `webhookUrl` =
  `https://portail.besoinavocat.ca/api/mimt/webhook`, une clé active, `terms.current: true`.
  Si le tarif n'est pas 2 : `PATCH /v1/admin/partners/:id {"creditPerMinute":2}`.
  Si le solde est vide : `POST /v1/admin/partners/:id/credits {"credits":…,"idempotencyKey":"…"}`.
- [ ] Entreprise BesoinAvocat au forfait **MIMT Affaires Pro** (sinon `403 plan_required` sur le groupe de chasse).

Avec la clé du partenaire (`mimt_pk_…`, lue dans le fichier privé, mise dans la variable `MIMT_PK` du terminal) :

```bash
curl -s https://api.mimt.ca/v1/partner/hunt-groups -H "Authorization: Bearer $MIMT_PK"
```

```bash
curl -s https://api.mimt.ca/v1/partner/credits -H "Authorization: Bearer $MIMT_PK"
```

- [ ] Le groupe `trouver-un-avocat` existe, `did` = le numéro public, `members` contient au moins un avocat joignable
  (cellulaire inscrit, ou compte MIMT relié), et cet avocat est « disponible ».
- [ ] `creditPerMinute: 2`. Noter `balance` : c'est le solde **avant** l'appel.

Côté portail (dépôt `BESOINAVOCAT.CA`, variables dans son Coolify, noms seulement) : `BESOINAVOCAT_MIMT_API_KEY`,
`BESOINAVOCAT_MIMT_WEBHOOK_SECRET`, `BESOINAVOCAT_MIMT_PUBLIC_NUMBER`, `BESOINAVOCAT_TEAM_MEMBERS`. La page
Intégrations du portail doit montrer MIMT comme raccordé.

## 3 bis. Vérifier le groupe et lancer l'appel test par l'API (admin)

Deux routes réservées aux administrateurs MIMT (`CATALOG_ADMIN_USER_IDS`), ajoutées le 6 décembre 2026 :

1. `GET /v1/admin/partners/<partnerId>/hunt-groups/trouver-un-avocat/readiness` : lecture seule. Réponse `ready: true` et `issues: []` quand le partenaire est actif, le groupe existe, le DID est tenu par l'entreprise et au moins un membre actif et joignable est disponible. Codes : `partners_off`, `partner_not_active`, `hunt_group_missing`, `did_missing`, `did_not_held`, `no_active_members`, `no_reachable_members`, `all_members_away`. Aucun numéro de téléphone de membre n'est renvoyé. La réponse contient aussi `twilio` : le DID lu chez Twilio (URL voix et statut en POST vers nos webhooks, pas d'application TwiML); les écarts apparaissent dans `issues` sous la forme `twilio:voice_url_differs`, `twilio:status_callback_differs`, `twilio:not_found`, etc. (`checked: false` si Twilio est illisible : rien n'est alors reproché). Un statut mal réglé bloque le test d'appel, car l'appel ne se fermerait jamais (aucun débit, aucun `call.completed`).
2. `POST /v1/admin/partners/<partnerId>/hunt-groups/trouver-un-avocat/test-call` avec `{"confirm": true}` : confirmation récente (passkey ou SMS), 3 appels par heure par partenaire, journal `partner.test_call`. Refusé (409) tant que le groupe n'est pas prêt. Elle appelle le DID du groupe depuis `PARTNER_TEST_CALL_FROM` par le chemin réel (webhook signé, PBX, groupe de chasse) : **les avocats disponibles et consentants sonnent vraiment.** La jambe appelante dit « appel de test », attend 20 s puis raccroche; un test répondu coûte donc au plus 1 minute, soit **2 crédits** au tarif du partenaire.

Configuration : `PARTNER_TEST_CALL_FROM` = une ligne E.164 du compte Twilio de l'API, différente du DID (valeur non secrète, à poser dans l'environnement Coolify). Sans elle, la route répond 503.

Cette route ne remplace pas les appels A, B et C : elle prouve le trajet, pas l'audio ni l'expérience de l'avocat.

## 4. Appel test A : numéro public (groupe de chasse)

1. D'un cellulaire **qui n'est pas** celui d'un avocat du groupe, appeler le numéro public. Noter l'heure.
2. L'avocat disponible sonne. Sur un cellulaire, il entend « Appel MIMT Affaires, appuyez sur 1 » et appuie sur 1.
3. Parler **entre 61 et 119 secondes** (2 minutes commencées), puis raccrocher. Noter la durée.
4. Si le dossier a un code d'appel dans le portail, l'avocat le lit et l'appelant le compare : c'est la vérification
   du portail, MIMT n'y participe pas.

Dans la minute qui suit :

```bash
curl -s "https://api.mimt.ca/v1/partner/calls?limit=5" -H "Authorization: Bearer $MIMT_PK"
```

```bash
curl -s https://api.mimt.ca/v1/partner/credits -H "Authorization: Bearer $MIMT_PK"
```

- [ ] L'appel est dans la liste : `direction: "inbound"`, `huntGroup: "trouver-un-avocat"`, `externalId` = l'avocat qui a
  répondu, `durationS` proche de la durée notée, `billing: "billed"`.
- [ ] `credits` = `ceil(durationS / 60) × 2`. Pour 61 à 119 secondes : **4 crédits**.
- [ ] Le solde a baissé de ce montant exact, et le registre montre une seule ligne `call` pour cet appel.
- [ ] Console Équipe du portail : l'appel paraît avec l'avocat, la durée et les crédits (les avis `call.ringing`,
  `call.answered` et `call.completed` sont arrivés, signature acceptée).
- [ ] Si l'enregistrement est activé : l'appelant a entendu l'avis avant la sonnerie, et `recording.ready` est arrivé.

## 5. Appel test B : personne ne répond

1. Appeler le numéro public; aucun avocat n'appuie sur 1. Laisser sonner jusqu'à la messagerie, puis raccrocher.

- [ ] L'appel est dans `GET /v1/partner/calls` avec `externalId: null`, `credits: 0`, `billing: "free"`.
- [ ] Le solde n'a pas bougé.

## 6. Appel test C : appel lancé du portail (click-to-call)

Il faut un avocat relié à son compte MIMT, avec l'accès `calls.place` et une ligne choisie.

1. Dans le portail, sur un dossier dont le client a donné son numéro (le cellulaire de test), cliquer « Appeler ».
2. L'application MIMT de l'avocat sonne (ou son cellulaire, avec « appuyez sur 1 »). Il répond.
3. Le cellulaire de test sonne. **L'afficheur doit être la ligne MIMT de l'avocat.** Répondre, parler 30 secondes,
   raccrocher.

- [ ] `GET /v1/partner/calls` : `direction: "outbound"`, `reference` = l'identifiant du portail, 30 s → **2 crédits**.
- [ ] Un deuxième clic tout de suite après la fin fonctionne (pas de `409 call_in_progress`).

## 7. Contrôle du rattrapage (facultatif, 10 minutes)

À faire seulement si un redéploiement est prévu de toute façon.

1. Lancer l'appel test A, puis lancer le redéploiement pendant que l'appel est répondu. Raccrocher pendant le
   redémarrage.
2. Attendre 6 à 7 minutes après le retour de `/readyz`.

- [ ] L'appel paraît fermé dans `GET /v1/partner/calls`, avec un débit unique.
- [ ] Le journal de l'API contient `partner call closed by reconciliation`.

## 8. Si quelque chose ne va pas

| Symptôme | Cause probable | Geste |
| --- | --- | --- |
| L'appelant entend « ce numéro n'est pas en service » | numéro non importé, entreprise suspendue ou forfait inactif | `POST /v1/admin/numbers/import` avec `businessId`, vérifier le forfait |
| Twilio annonce une erreur d'application; journal `rejected Twilio webhook with bad signature` | numéro dans un autre compte Twilio, ou `PUBLIC_BASE_URL` différent de l'adresse configurée chez Twilio | diagnostics, corriger l'adresse ou transférer le numéro |
| Les applications du propriétaire sonnent, pas les avocats | numéro sans route (`not_routed_yet`) | `PUT /v1/partner/hunt-groups/trouver-un-avocat` avec `did` |
| Aucun avocat ne sonne | avocats indisponibles, désactivés ou sans cellulaire ni lien | disponibilité et membres du groupe |
| L'appel reste ouvert plus de 7 minutes, aucun débit | statut du numéro mal réglé chez Twilio **et** lecture Twilio refusée | corriger l'adresse de statut; lire le journal `partner call reconciliation: Twilio lookup failed` |
| `billing: "unbilled"` ou `"partial"` | solde vide (l'appelant a sonné quand même, c'est voulu) | recharger; l'alerte `partner credits exhausted` est au journal |
| Le portail ne montre rien, l'API oui | webhook refusé par le portail (secret, adresse) | `GET /v1/admin/partners/:id`, rotation du secret au besoin, puis le coller dans le Coolify du portail |
| `/v1/partner/*` répond 404 | `PARTNERS=off` | workflow **API env (Coolify)**, `PARTNERS=on`, redéploiement |

Retour en arrière : Coolify › application API › déploiements › redéployer la révision précédente. `PARTNERS=off`
coupe tout le parcours partenaire sans toucher aux appels ordinaires ni au 9-1-1; les données restent.

## 9. Après l'appel

- [ ] Consigner dans `WORKLOG.md` et `docs/AGENT_HANDOFF.md` : SHA servi (`build.commit`), heure, les trois appels,
  durées, crédits, solde avant et après. Sans numéro de téléphone de client ni clé.
- [ ] Ne pas écrire « prêt pour la production » : la conformité, le 9-1-1 réel et la facturation restent des portes
  de lancement du propriétaire.

## English summary

Checklist for redeploying `api.mimt.ca` and placing the BesoinAvocat test calls (partner `b793ee99…`, 2 credits per
started minute). Code audit on `main` `8ce99ad1`: the Twilio voice webhook and the partner flow are complete; the one
gap, fixed in this PR, was a partner call whose final Twilio status callback is lost (API restart or outage): it was
never closed, debited or reported. `reconcilePartnerCalls` now reads such calls at Twilio every minute and closes them
once, with Twilio's end time, and never bills an unmeasured duration. Call codes are a portal-side feature
(`BESOINAVOCAT.CA`, `call-verification.mjs`); MIMT provides nothing for them. Proof of a redeploy is
`build.commit` on `/readyz`; expected debit is `ceil(talk seconds / 60) × 2`.
