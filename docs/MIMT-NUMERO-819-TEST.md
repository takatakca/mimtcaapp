# MIMT : installer le (819) 803-3772 (Drummondville) pour l'appel test

Ordre de Matt (seq 822330, 7 décembre 2026) : le numéro est déjà acheté dans le compte Twilio MIMT (`+18198033772`, `voice_url`
pas encore configuré). Il sert à l'appel test, avec la boîte vocale de Lia ; la facture est celle de Matt. Remplace le (855)
pour ce test ; le (855) de BesoinAvocat suit le même chemin ensuite (`docs/MIMT-TWILIO-ADMIN.md`).

**Ce que Claude (agent) ne fait pas :** aucune session administrateur, aucun accès à la console Twilio ni à Coolify, aucun
appel. Tout ce qui suit est un geste du personnel MIMT (session de `CATALOG_ADMIN_USER_IDS` avec confirmation récente), sauf
le code, livré en PR.

## Avant de commencer
1. La PR « configure-urls » (cette PR) est fusionnée et l'API déployée : `/readyz` montre le SHA de `main`. Sans elle, régler
   les trois URL à la main dans la console Twilio (étape 2 bis).
2. L'entreprise BesoinAvocat existe dans MIMT, au forfait **MIMT Affaires** payant (un numéro local d'un forfait gratuit peut
   être recyclé : avertissement `recycled_if_idle_on_this_plan`).
3. **Lia est un poste** (extension) de cette entreprise avec sa boîte vocale activée. *À confirmer par Matt :* rien dans le
   dépôt ne nomme « Lia » ; si elle n'a pas de poste, le créer d'abord (Entreprise › Postes), puis enregistrer son accueil.

## Pas à pas
1. **Importer** : `POST /v1/admin/numbers/import {"e164":"+18198033772","businessId":"<id entreprise>"}` → `kind: "local"`,
   avertissements attendus : `voice_url_differs`, `status_callback_differs`, `sms_url_differs`, `not_routed_yet`.
   `409 not_in_mimt_twilio_account` = le numéro n'est pas dans le compte Twilio de l'API (le transférer d'abord).
2. **Configurer les URL** (une seule écriture chez Twilio, journalisée) : `POST /v1/admin/numbers/configure-urls {"e164":"+18198033772"}`
   → `changed: true`. Elle règle seulement voix, SMS et statut (POST) ; refusée si le numéro utilise une App TwiML.
   2 bis. (sans cette PR) console Twilio, numéro : Voice `POST https://api.mimt.ca/webhooks/twilio/voice/inbound`, statut
   `POST https://api.mimt.ca/webhooks/twilio/voice/status`, SMS `POST https://api.mimt.ca/webhooks/twilio/sms/inbound`.
3. **Router vers la boîte vocale de Lia** : `PUT /v1/business/<id>/dids {"e164":"+18198033772","target":{"type":"voicemail","extensionId":"<poste de Lia>"}}`.
4. **Contrôler (lecture seule)** : `GET /v1/admin/twilio/diagnostics` : la ligne `+18198033772` doit avoir `issues: []`.
5. **Appel test (Matt)** : composer le (819) 803-3772 depuis un cellulaire. Attendu : l'accueil de la boîte vocale de Lia, un
   message enregistré, visible dans l'app (Messagerie vocale) ; l'appel apparaît dans l'historique avec le numéro. Ne noter que
   des métadonnées (heure, SHA API, route), pas de numéro personnel complet.
6. **Ensuite, flux partenaire** : remplacer la route par le groupe de chasse (`PUT /v1/partner/hunt-groups/trouver-un-avocat`
   avec `"did":"+18198033772"`) puis les appels A/B/C de `docs/MIMT-REDEPLOY-BESOINAVOCAT.md`.

## Pourquoi ces garde-fous
- `configure-urls` ne touche ni aux URL de secours, ni à l'adresse 9-1-1, ni à une App TwiML ; le 9-1-1 n'est jamais bloqué.
- Twilio signe chaque webhook avec le jeton du compte propriétaire du numéro : un numéro d'un autre compte serait refusé.
- Un numéro local acheté après `NUMBER_LIFECYCLE_FROM` sur un forfait qui récupère les lignes inactives peut être libéré :
  d'où le forfait payant avant l'import.
