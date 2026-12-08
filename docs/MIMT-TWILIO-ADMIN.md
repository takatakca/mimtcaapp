# MIMT : outils Twilio pour le personnel (import d'un numéro, diagnostics)

Ajouté le 2026-10-29 par Claude (agent MIMT nº 2, session 01GtWamF). Accès : `CATALOG_ADMIN_USER_IDS` seulement.
Dans l'app : Compte › Administration MIMT (`/compte/admin`). API : `apps/api/src/routes/adminTwilio.ts`.

## Diagnostics (lecture seule) — `GET /v1/admin/twilio/diagnostics`
Rien n'est modifié chez Twilio. Le rapport indique :
- le compte Twilio de l'API (nom, 4 derniers caractères du SID, statut, type) et son solde ;
- l'App TwiML des appels sortants (doit pointer vers `/webhooks/twilio/voice/outbound`) ;
- les pays permis en voix (attendu : CA et US seulement) ;
- les alertes de dépenses (usage triggers) ;
- les numéros du compte et s'ils pointent vers MIMT.

## Import d'un numéro existant — `POST /v1/admin/numbers/import { e164, ownerUserId? | businessId? }`
- Exige une confirmation récente (clé d'accès ou code texto de moins de 10 minutes).
- Le numéro doit être **dans le compte Twilio utilisé par l'API**. Sinon : `409 not_in_mimt_twilio_account`. Twilio
  signe chaque webhook avec le jeton du compte propriétaire du numéro, alors un numéro d'un autre compte serait refusé
  par notre vérification de signature : il faut d'abord le transférer dans le compte de l'API.
- Écrit seulement notre base de données. Rien n'est acheté, modifié ni libéré chez Twilio.
- **Règle du propriétaire (numéros d'avant le 2026-10-23)** : la ligne garde la date de création de Twilio, donc la tâche
  de cycle de vie et le rattrapage des URL de secours l'ignorent. De plus, la tâche de cycle de vie vérifie maintenant
  la date de création chez Twilio avant toute libération.
- La réponse liste les écarts avec la configuration MIMT (adresse voix, SMS, statut) et prévient si le forfait du compte
  envoie les appels directement à la messagerie (aucune minute entrante).
- `businessId` (au lieu de `ownerUserId`) : le numéro va au compte de l'entreprise MIMT Affaires (par exemple un
  partenaire MIMT Connect), pour que son groupe de chasse (`did`) ou une route de numéro puisse l'utiliser. Avertissement
  `not_routed_yet` tant qu'aucune route ne l'utilise (les appels sonneraient seulement les applications du propriétaire).
- Le type est déduit du numéro : indicatif 800, 833, 844, 855, 866, 877 ou 888 → `toll_free`, sinon `local`.
  **Un numéro sans frais n'est jamais recyclé** par la tâche de cycle de vie (il est toujours payé ou transféré par son
  propriétaire) et **n'est jamais l'afficheur d'un appel 9-1-1** (pas d'adresse 9-1-1 possible sur un sans-frais : le
  9-1-1 montre une ligne locale du compte, ou le numéro de secours). Avertissement `recycled_if_idle_on_this_plan` pour
  une ligne locale récente sur un forfait qui récupère les lignes inactives (forfait gratuit : 30 jours).
- Le portage par l'app (`porting/service.ts`) enregistre aussi `toll_free` pour un 8XX.

## 2 décembre 2026, 11 h 30 – 13 h (heure de l'Est) : (855) 328-6228 pour besoinavocat
Le numéro arrive par portage chez Twilio. À faire, dans l'ordre (personnel MIMT, avec une confirmation récente) :
1. **Avant** : cette branche (`claude/tollfree-855`) fusionnée et l'API redéployée; `PARTNERS=on` sur l'API;
   l'entreprise de besoinavocat au forfait MIMT Affaires Pro, partenaire créé, conditions acceptées, crédits rechargés
   (`docs/MIMT-CONNECT.md`, « Mise en place »).
2. **Le portage doit arriver dans le compte Twilio de l'API** (`GET /v1/admin/twilio/diagnostics` montre la fin du SID).
   Sinon chaque appel serait refusé (signature) : transférer le numéro dans ce compte.
3. Dans Twilio, sur le numéro : Voice `POST https://api.mimt.ca/webhooks/twilio/voice/inbound`, statut
   `https://api.mimt.ca/webhooks/twilio/voice/status`, SMS `https://api.mimt.ca/webhooks/twilio/sms/inbound`
   (l'import signale chaque écart sans rien changer chez Twilio).
4. `POST /v1/admin/numbers/import {"e164":"+18553286228","businessId":"<id de l'entreprise besoinavocat>"}` → attendre
   `kind: "toll_free"`, `warnings: ["not_routed_yet"]` (plus `sms_url_differs` etc. si l'étape 3 n'est pas faite).
5. besoinavocat (ou nous avec sa clé) : `PUT /v1/partner/hunt-groups/trouver-un-avocat` avec `"did":"+18553286228"`.
6. Appel test depuis un cellulaire : les avocats du groupe sonnent (« appuyez sur 1 »), le webhook `call.ringing` part
   vers le portail avec `to` = le 855.
7. Textos : un numéro sans frais doit être **vérifié chez Twilio (toll-free verification)** avant d'envoyer des textos.
   Les appels n'en dépendent pas.

**Si cette branche n'est pas déployée à temps** : l'import actuel marche avec `ownerUserId` = l'utilisateur propriétaire
de l'entreprise besoinavocat (même compte que l'entreprise), puis l'étape 5. Le numéro serait noté `local` : sans
danger tant que le compte reste à un forfait payant (aucun recyclage), et le 9-1-1 garde la ligne demandée par l'app.
Corriger après le déploiement (réimporter n'est pas possible : `number_exists`; le type se corrige en base).

## Ce soir (2026-10-29) : la ligne de test de Matt, +1 579 999 6789
1. Matt se connecte à app.mimt.ca, puis va dans Compte › Administration MIMT et importe `+15799996789`.
2. Si la réponse est `not_in_mimt_twilio_account` : le numéro est dans un autre compte Twilio que celui de l'API.
   Il faut le transférer dans le compte de l'API (Twilio : « transfer number between accounts ») ou faire pointer l'API
   vers ce compte. Ne pas changer les clés soi-même : elles se collent dans Coolify par Matt seulement.
3. Appeler le numéro : l'app MIMT sonne pendant 25 s, puis la messagerie vocale prend l'appel.
4. Textos : tant que le numéro reste dans le Messaging Service « Takatak Verification », les textos reçus suivent la
   configuration du service. Recommandation : le laisser tel quel ce soir (le service sert aux codes de connexion) et
   tester la voix d'abord.

## Vérification vocale OTP (mise à jour 8 décembre 2026)

Le code MIMT utilise Twilio Verify avec channel="call" (la valeur "voice" n'est pas valide). Référence : https://www.twilio.com/docs/verify/authentication-channels . Twilio indique que le canal vocal est une solution de repli à SMS et peut demander à l'utilisateur de saisir un chiffre au clavier avant de lire le code, afin d'éviter qu'une boîte vocale ne reçoive le code.

**Geste propriétaire avant le test réel :** Twilio Console → Verify → Settings → Geo permissions. Vérifier Canada pour le canal Voice en état Allow. Attention : les Verify Geo Permissions sont distinctes des Programmable Voice Geo Permissions. Documentation officielle : https://www.twilio.com/docs/verify/preventing-toll-fraud/verify-geo-permissions .

Après vérification, Matt peut autoriser un seul appel de test non urgent vers le numéro MIMT de test +18198033772, répondre au challenge clavier, saisir le code reçu dans MIMT et confirmer l'ouverture de session. Ne jamais utiliser 9-1-1. Aucun appel réel ni changement de réglage Twilio n'a été effectué par l'agent.
