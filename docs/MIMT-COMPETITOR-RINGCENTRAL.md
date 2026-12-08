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

## Écarts à combler
1. **File d'attente réelle** : MIMT n'a pas encore de modèle de queue et de cycle Enqueue/Dequeue, gestion des agents, abandon, débordement et reprise. La présence d'un fichier hold_music dans la bibliothèque ne signifie pas qu'il est joué sur un appel en attente.
2. **Hold music** : relier le fichier à un flux waitUrl sécurisé et tester l'expérience complète avec appels simulés.
3. **Connecting audio et interrupt prompts** : fonctionnalités séparées à modéliser et localiser.
4. **Horaires** : permettre des assets différents pour heures ouvrables, après-heures et jours fériés.
5. **Création audio** : enregistrement par navigateur/téléphone et normalisation/conversion média pourraient réduire la friction.

## Identité de l'appelant
MIMT dispose déjà de la sélection d'un numéro d'entreprise détenu/autorisé pour le caller ID numérique. Ne pas confondre ce numéro avec le nom affiché.
Twilio indique que CNAM est principalement US et non garanti pour le Canada; Caller Name Lookup est US-only. Twilio liste séparément Branded Calling comme produit Trust Hub disponible au Canada, mais l'activation exige profil/enregistrement d'entreprise et l'affichage dépend des opérateurs. Ne pas coder un faux support CNAM canadien.
Sources officielles :
- https://help.twilio.com/hc/en-us/articles/223180148-How-Caller-ID-and-CNAM-work-for-Outbound-and-Inbound-Calls
- https://www.twilio.com/docs/lookup/v2-api/caller-name
- https://www.twilio.com/docs/trust-hub/registrations

## Priorités recommandées
P0 : concevoir et tester une vraie file MIMT, puis hold music signée et routée.
P1 : connecting audio, interrupt prompts, audio par horaire.
P2 : Branded Calling Trust Hub, après autorisation du propriétaire et vérification du profil Twilio.
Aucune comparaison de prix n'est faite : les sources utilisées décrivent des fonctionnalités et non des offres équivalentes chiffrées.


## Mise à jour — 8 décembre 2026, 02:54 EST (PR #147)

Le flux de file d'attente n'est plus un écart de code : sur la branche PR #147 il est implémenté et les tests CI/API/PostgreSQL sont verts sur SHA 4bad423e. MIMT a maintenant une file FIFO opt-in par groupe, musique d'attente privée par entreprise avec capability URL signée renouvelée, sonnerie initiale puis mise en file, admission d'un agent MIMT membre actif via le numéro du groupe, message bilingue de connexion, DTMF 0 pour quitter et suivre le débordement, callbacks Twilio signés et durée d'attente cible. Fonctionnalité non fusionnée/non publiée et aucun appel réel n'a été réalisé.

**Parité et écarts restants face à RingCentral RingEX :**
- MIMT couvre maintenant le socle queue/hold music/connecting prompt/interrupt-to-overflow en code; il manque encore la configuration d'assets par plages horaires (ouvrable, fermeture, fériés), réglages d'overflow plus fins, outils de supervision en direct, métriques de file et test de charge avec plusieurs agents.
- La file Twilio vérifiée par CI n'est pas une certification opérateur/live : appels simultanés, abandon réel, latence audio et comportement exact du fournisseur doivent être validés sur un appel non urgent autorisé.
- RingCentral reste plus mature pour l'administration et la supervision UCaaS, l'écosystème d'entreprise et les workflows de routage avancés. MIMT conserve une architecture multi-tenant intégrée à son identité et son portail, mais la parité opérationnelle n'est pas prouvée.
- RingCentral public features refs: https://www.ringcentral.com/ca/en/office/phone-system-features.html ; https://developers-cf.ringcentral.com/guide/voice/call-routing/manual/callqueue-answering-rules ; guides PDF listés plus haut. Aucune comparaison de prix chiffrée.
