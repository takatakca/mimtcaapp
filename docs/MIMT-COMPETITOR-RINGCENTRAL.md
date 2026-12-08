# MIMT — Analyse concurrentielle : RingCentral RingEX
Date de recherche : 8 décembre 2026. Segment : téléphonie cloud/UCaaS pour PME canadiennes.

## Concurrent retenu
RingCentral RingEX est un concurrent direct : PBX cloud, auto-attendant, groupes d'appels et files d'attente pour entreprises.

## Capacités documentées
- Accueils personnalisés par utilisateur, groupe et file.
- Audio pendant la connexion et musique d'attente.
- Files d'attente avec audio d'introduction, connecting audio, hold music, interrupt prompts, indisponibilité et messagerie.
- Paramètres de file distincts pour heures ouvrables et après-heures.
- Import audio WAV/MP3; enregistrement par téléphone ou microphone d'ordinateur; écoute de prévisualisation.

Sources officielles :
- https://www.ringcentral.com/ca/en/office/phone-system-features.html
- https://developers-cf.ringcentral.com/guide/voice/call-routing/manual/callqueue-answering-rules
- https://assets.ringcentral.com/us/guide/ringex_admin_guide.pdf#page=170
- https://assets.ringcentral.com/us/guide/ringex_admin_guide.pdf#page=186

## Position actuelle de MIMT
Déjà implémenté dans PR #147 :
- Bibliothèque audio privée, isolée par entreprise.
- Import MP3/WAV jusqu'à 10 Mio et préécoute webphone.
- URL de lecture signée à durée courte, sans jeton Bearer côté Twilio.
- Affectation d'un accueil privé à un menu IVR; l'API génère une URL signée fraîche à chaque snapshot d'appel.
- FK composite PostgreSQL empêchant une entreprise d'associer un asset audio d'une autre entreprise.
- Interface FR/EN et maintien de l'affectation dans l'assistant réceptionniste.

## Écarts à combler — état actualisé au 8 décembre 2026

Les points 1 et 2 de l'audit initial sont corrigés dans le code de PR #147, mais la fonctionnalité reste non fusionnée et non publiée :
- Ring group opt-in FIFO via Twilio Enqueue / Dial-Queue; groupes existants désactivés par défaut.
- Les membres du groupe sonnent d'abord selon la stratégie existante; quand ils sont indisponibles ou sans réponse, l'appelant entre dans la file.
- Callback queue-wait renouvelle une capability URL privée de 15 minutes pour le hold music de la même entreprise; le token n'est pas un Bearer utilisateur.
- queue-wait-input autorise DTMF 0 pour quitter; queue-action dirige leave/full/error/system-error vers le débordement configuré ou la messagerie vocale.
- queue-connecting diffuse le message FR/EN avant le pont vers l'agent; l'agent autorisé rejoint via le groupe et le routage PBX existant.
- queue_max_wait_s borné 30–1800 secondes; le flux se termine à l'échéance.
- FK composite business_id + queue_audio_asset_id protège l'isolation des assets entre entreprises.

Restent à combler pour rapprocher la parité RingCentral :
1. Capacité maximale configurable de la file et politique explicite « file pleine » (le débordement gère le résultat queue-full, mais aucun seuil de capacité MIMT n'est exposé).
2. Paramètres de file distincts Business Hours / After Hours / jours fériés et règles personnalisées par conditions. MIMT a des horaires d'entreprise et un horaire de groupe, mais pas encore des assets/prompts et règles de queue indépendants par période.
3. Métriques et supervision des files : profondeur/attente en direct, abandons, temps de réponse, SLA, disponibilité agents, export/reporting. Aucun tableau de bord file/SLA n'est certifié dans MIMT.
4. Enregistrement audio dans le navigateur/téléphone et normalisation média; import MP3/WAV est disponible.
5. Test de charge multi-agents et validation opérateur réelle. CI valide les contrats et TwiML, pas la qualité d'appel sur réseau public.

Le code de queue de PR #147 est non LIVE tant que la PR n'est pas intégrée, que la migration n'est pas résolue et que l'environnement Twilio/production n'a pas été approuvé et validé.

## Identité de l'appelant
MIMT dispose déjà de la sélection d'un numéro d'entreprise détenu/autorisé pour le caller ID numérique. Ne pas confondre ce numéro avec le nom affiché.
Twilio indique que CNAM est principalement US et non garanti pour le Canada; Caller Name Lookup est US-only. Twilio liste séparément Branded Calling comme produit Trust Hub disponible au Canada, mais l'activation exige profil/enregistrement d'entreprise et l'affichage dépend des opérateurs. Ne pas coder un faux support CNAM canadien.
Sources officielles :
- https://help.twilio.com/hc/en-us/articles/223180148-How-Caller-ID-and-CNAM-work-for-Outbound-and-Inbound-Calls
- https://www.twilio.com/docs/lookup/v2-api/caller-name
- https://www.twilio.com/docs/trust-hub/registrations

## Priorités recommandées
P0 : finaliser l'intégration de la PR #147 après accord du propriétaire, puis valider la file sur un appel réel autorisé et en environnement de production.
P1 : capacité de file configurable, règles par heures ouvrables/fermeture/jours fériés et prompts distincts par période.
P2 : tableau de bord temps réel des files, métriques d'attente/abandon/SLA et supervision agents. Branded Calling reste un chantier distinct soumis à O-16.
Aucune comparaison de prix n'est faite : les sources utilisées décrivent des fonctionnalités et non des offres équivalentes chiffrées.


## Mise à jour — 8 décembre 2026, 02:54 EST (PR #147)

Le flux de file d'attente n'est plus un écart de code : sur la branche PR #147 il est implémenté et les tests CI/API/PostgreSQL sont verts sur SHA 4bad423e. MIMT a maintenant une file FIFO opt-in par groupe, musique d'attente privée par entreprise avec capability URL signée renouvelée, sonnerie initiale puis mise en file, admission d'un agent MIMT membre actif via le numéro du groupe, message bilingue de connexion, DTMF 0 pour quitter et suivre le débordement, callbacks Twilio signés et durée d'attente cible. Fonctionnalité non fusionnée/non publiée et aucun appel réel n'a été réalisé.

**Parité et écarts restants face à RingCentral RingEX :**
- MIMT couvre maintenant le socle queue/hold music/connecting prompt/interrupt-to-overflow en code; il manque encore la configuration d'assets par plages horaires (ouvrable, fermeture, fériés), réglages d'overflow plus fins, outils de supervision en direct, métriques de file et test de charge avec plusieurs agents.
- La file Twilio vérifiée par CI n'est pas une certification opérateur/live : appels simultanés, abandon réel, latence audio et comportement exact du fournisseur doivent être validés sur un appel non urgent autorisé.
- RingCentral reste plus mature pour l'administration et la supervision UCaaS, l'écosystème d'entreprise et les workflows de routage avancés. MIMT conserve une architecture multi-tenant intégrée à son identité et son portail, mais la parité opérationnelle n'est pas prouvée.
- RingCentral public features refs: https://www.ringcentral.com/ca/en/office/phone-system-features.html ; https://developers-cf.ringcentral.com/guide/voice/call-routing/manual/callqueue-answering-rules ; guides PDF listés plus haut. Aucune comparaison de prix chiffrée.


## Analyse comparative actualisée — sources officielles consultées le 8 décembre 2026

RingCentral RingEX documente les réglages de file séparés pour Business Hours, After Hours et Custom Schedules/Conditions; les règles personnalisées sont évaluées avant les règles standard. L'administration de file expose greeting, audio while connecting, hold music, interrupt audio, wait settings, overflow, custom rules, membres et notifications. Les Business Analytics APIs (offre add-on) fournissent volumes, attente, durée de hold, abandon, handle time et vues timeline.

Sources officielles :
- Call Queue Call Handling, mise à jour 29 juin 2026 : https://developers-cf.ringcentral.com/guide/voice/call-routing/manual/callqueue-answering-rules
- Admin Guide, call queue configuration : https://assets.ringcentral.com/us/guide/ringex_admin_guide.pdf#page=165
- Greeting and hold music : https://assets.ringcentral.com/us/guide/ringex_admin_guide.pdf#page=170
- Business Analytics APIs, plan add-on, régions dont Canada : https://developers.ringcentral.com/analytics-api
- Timeline Analytics : https://developers-cf.ringcentral.com/guide/analytics/timeline

Positionnement commercial : RingCentral a l'avantage sur l'administration, les règles personnalisées et l'observabilité/analytics. MIMT peut se différencier par son modèle multi-tenant et son intégration TAKATAK, ainsi que par une personnalisation audio par entreprise; cet avantage ne devient réel qu'après migration et validation LIVE. Priorités MIMT : P0 rendre #147 intégrable et tester appels réels; P1 capacité de file + règles d'heures/jours fériés; P2 tableau de bord d'attente/abandon/SLA et outils de supervision; P3 enregistrement audio et conversion. Aucun prix n'est comparé faute d'offres et de périmètres équivalents.
