# Modèle A — un sous-compte Twilio par client (MIMT)

Décision du propriétaire : chaque client (ex. **Ocarina**) a son propre sous-compte Twilio ; MIMT facture le client à partir de l'usage de ce sous-compte.

## Ce que le code fait (PR modèle A)

- **Signature des webhooks** : Twilio signe chaque appel avec le jeton d'authentification du compte qui possède le numéro (paramètre signé `AccountSid`). `twilioAuthTokenFor` (gateways/twilio.ts) choisit : compte principal (ou sans `AccountSid`) → `TWILIO_AUTH_TOKEN` ; sous-compte → son entrée dans `TWILIO_SUBACCOUNT_TOKENS` ; tout autre compte → **refus 403**. Aucune validation n'est affaiblie ; un compte non enregistré ne passe jamais.
- `TWILIO_SUBACCOUNT_TOKENS` : objet JSON `{"AC…sous-compte":"jeton"}`, **secret** (Coolify, jamais dans le code, les journaux ou le chat).
- Routes admin (CATALOG_ADMIN_USER_IDS + authentification récente) :
  - `POST /v1/admin/twilio/subaccounts {name}` : crée le sous-compte. Le jeton n'est **pas** renvoyé ni stocké.
  - `POST /v1/admin/numbers/transfer-to-subaccount {e164, subaccountSid}` : déplace le numéro **seulement si** le jeton du sous-compte est déjà enregistré (sinon 409 `subaccount_token_missing`, rien n'est déplacé), si le numéro est actif dans MIMT et que le SID Twilio correspond. Audit `number.moved_to_subaccount`.
  - `GET /v1/admin/twilio/subaccounts/:sid/usage?from=&to=` : coût par catégorie en USD et CAD (taux `USD_TO_CAD`), 93 jours max. C'est la **base de coût** de la facture du client.

## Gestes du propriétaire / admin (je n'ai aucun accès Twilio)

1. Déployer l'API avec cette PR.
2. Créer le sous-compte « Ocarina » (appel admin ci-dessus ou console Twilio) et lire son jeton dans la console.
3. Ajouter `TWILIO_SUBACCOUNT_TOKENS={"AC…":"jeton"}` dans Coolify, redéployer l'API.
4. Importer le 819-803-3772 (voir `docs/MIMT-NUMERO-819-TEST.md` si la PR #140 est fusionnée) et configurer ses URL **avant** le transfert.
5. `transfer-to-subaccount {e164:"+18198033772", subaccountSid:"AC…"}`.
6. Appel test de Matt, puis vérifier que le statut d'appel arrive (journal de l'appel terminé).

## Limites connues (honnêtes)

- Après le transfert, le numéro n'apparaît plus dans les diagnostics du compte principal : la revérification des webhooks se fait par l'appel test (signature acceptée, appel enregistré), pas par `GET /v1/admin/twilio/diagnostics`.
- ~~Le lien client ↔ sous-compte n'est pas encore stocké en base~~ **Fait (2026-12-08)** : le lien utilise la colonne existante `telecom_accounts.twilio_subaccount_sid` (migration 0001, enfin écrite) — aucun nouveau schéma.
  - `POST /v1/admin/twilio/subaccounts/:sid/link {accountId}` : lie le sous-compte au compte client (un seul lien de chaque côté ; 409 sinon) ; audit `twilio.subaccount_linked`.
  - `GET /v1/admin/twilio/subaccounts` : liste des liens (SID, compte, présence d'un client Stripe).
  - `POST /v1/admin/twilio/subaccounts/:sid/rebill {from,to,marginPercent}` : lit l'usage Twilio du sous-compte, le convertit en CAD (`USD_TO_CAD`), applique la marge MIMT, et ajoute **une ligne sur la prochaine facture Stripe MIMT du client** (`invoiceItems.create`, clé d'idempotence `subaccount-rebill:<sid>:<from>:<to>` : jamais de double facturation du même créneau) ; audit `twilio.subaccount_rebilled`. Usage nul → aucune ligne (`skipped: no_usage`).
  - Reste un choix propriétaire : la cadence (mensuelle manuelle ou tâche planifiée) et le `marginPercent` standard.
- `TODO(twilio)` : à confirmer — la clé API de MIMT peut-elle créer des sous-comptes et transférer un numéro canadien avec son adresse 9-1-1 en un seul appel ? Sinon : gestes console, le reste du code reste valide.
- 9-1-1 inchangé : jamais bloqué ; adresse d'urgence à vérifier sur le numéro après transfert.
