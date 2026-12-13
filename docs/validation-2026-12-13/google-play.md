# MIMT · Conditions de diffusion et sécurité des données

**Google Play · `ca.mimt.app` · 13 décembre 2026 UTC**
[Révision examinée `a31535f77cd7503c5f789082e3c396bbeec8d5c8`](https://github.com/takatakca/mimtcaapp/tree/a31535f77cd7503c5f789082e3c396bbeec8d5c8)

## Décision · 0 sur 7 contrôles de production validés

**Conserver uniquement le brouillon Google Play existant. Aucune soumission. Aucun téléversement sur une piste, aucune création de fiche ou de compte et aucune diffusion. Les sept contrôles restent bloquants. Cette annexe hors ligne ne confirme ni l’état de la console ni la disponibilité publique.**

Toute pièce doit préciser la révision, le code de version, l’empreinte du fichier, l’appareil, la version Android, l’environnement, la date UTC et le résultat. Les preuves doivent être expurgées. Aucun paiement, courriel, changement de compte, déconnexion ou réinitialisation. Arrêt avant toute étape facturable ou irréversible.

## Sept preuves exigées avant tout dépôt

### G01 · Inscription et retour dans l’application · bloqué

Le portail local sans profil initial valide le refus d’un numéro incomplet, la demande (202), le refus du code (401), la création du compte (200), le rechargement et le retour sur le même compte, avec 8 observations. Dans l’APK 257, la capture atteint le formulaire vide. **Le compte et la livraison du code sont simulés. L’inscription du client Android jusqu’à l’accueil, la conservation de sa session et la récupération par voix restent à prouver sur appareil.**

**Preuve attendue** — Relevé du parcours Android autorisé, avec refus, validation, profil unique, retour à l’accueil après réouverture et continuité du compte. Distinguer les canaux SMS et voix. Masquer le code et le numéro.

P1 · P2 · [sms.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/%28onboarding%29/sms.tsx) · [auth.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/auth.ts) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/auth/session.tsx)

### G02 · Indicatif canadien à trois chiffres et attribution · bloqué

La recherche accepte un indicatif canadien complet. Elle exclut les réponses de repli, les doublons et les numéros hors zone. L’aperçu invité ne réserve rien. La simulation 947474b vérifie un échec de recherche, une seule commande acceptée (201) et la ligne active retrouvée dans le profil. **Les captures 514 attestent l’écran. La disponibilité courante et le rattachement d’une ligne réelle au titulaire ne sont pas établis. Le code vérifie le forfait, le compte actif sans ligne, l’adresse et l’avis 9-1-1.**

**Preuve attendue** — Preuves distinctes de recherche exacte, entrée invalide, absence de résultat, confirmation explicite et reçu concordant avec le profil rechargé. En cas de délai dépassé, observer une relecture sans seconde commande. Si l’attribution engage des frais, arrêt avant l’action.

P1 · P2 · [numberRegion.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/lib/numberRegion.ts) · [numberClaim.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/lib/numberClaim.ts) · [number.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/%28onboarding%29/number.tsx) · [numbers.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/numbers.ts)

### G03 · Voix et réception · bloqué

Le scénario 947474b simule un appel sortant de 61 s, un entrant de 42 s et un manqué orienté vers la boîte vocale. Le rapport de la variante Play 257 indique FCM désactivé. **Aucun audio bidirectionnel réel ni signalisation entrante fiable n’est attesté. La configuration de ce test ne démontre pas la sonnerie, même application ouverte.**

**Preuve attendue** — Trace expurgée et observation sur appareil de la bonne ligne, des deux sens audio, du micro et du haut-parleur, puis de la réception au premier plan, en arrière-plan, à froid et écran verrouillé. Vérifier le refus de permission et le renvoi vocal. Aucun test au 9-1-1.

P1 · P2 · [call.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/call.ts) · [pushConfig.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/lib/pushConfig.ts) · [push.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/push.ts) · [twilioVoice.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/twilioVoice.ts)

### G04 · SMS entrants et sortants · bloqué

La simulation 947474b contrôle le refus d’une ligne non détenue (403), la livraison simulée, la réponse, l’erreur immédiate (502), l’échec différé et la reprise manuelle sans renvoi automatique. **Le transport réel, le bon expéditeur et la réception sur un second appareil ne sont pas confirmés. Une conversation interne MIMT et un code de connexion ne suffisent pas.**

**Preuve attendue** — Deux extrémités de test autorisées, sans frais. Corréler les horodatages de départ et d’arrivée, l’accusé et l’historique de la ligne après réouverture. Conserver uniquement le résultat anonymisé et un cas d’échec sans doublon.

P2 · [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/thread/%5Bid%5D.tsx) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/lib/messaging.ts) · [messages.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/messages.ts) · [twilioSms.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/twilioSms.ts)

### G05 · Publicité et consentement · bloqué

Douze scénarios d’emplacements du portail local ont été consignés. Le client Android contient les règles de placement et de personnalisation. Gratuit et Essentiel sans option Sans pub sont admissibles dans le code examiné. **Les emplacements du portail ne démontrent aucune diffusion native. Le guide Play et la politique décrivent insuffisamment Essentiel. Aucun reçu de récompense ni contrôle de retrait sur appareil n’est établi.**

**Preuve attendue** — Harmoniser règles, politique et fiches. Fournir une matrice sur appareil avec annonces de test, refus, accord et retrait, Gratuit et Essentiel avec et sans option, Premium et Affaires, appel actif et écran en retrait. Vérifier l’unicité du crédit simulé et le comportement en attente, sans clic sur une annonce commerciale.

P1 · P3 · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/components/Ads.tsx) · [ads.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/ads.ts) · [addons.test.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/packages/shared/src/addons.test.ts) · [google-play.md](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/docs/store/google-play.md) · [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/web/components/pages/PrivacyPage.tsx)

### G06 · Sécurité et confidentialité · bloqué

La session utilise SecureStore. L’API mobile cible HTTPS par défaut. Le test simulé vérifie le stockage des messages. Le certificat de l’APK 257 est Android Debug. Le dossier antérieur rapporte une tentative de signature interrompue. **Aucun AAB de diffusion signé et rattaché au brouillon existant, ni validation complète des flux, permissions, consentements et durées de conservation du candidat final.**

**Preuve attendue** — Preuve de propriété et de continuité de signature, version, empreinte AAB, manifeste final, inventaire des SDK et validation de confidentialité par le responsable. Vérifier refus de permissions et observations de transport approuvées, sans donnée client, accès aux secrets ni suppression réelle.

P1 · P2 · P4 · [tokens.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/api/tokens.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/api/client.ts) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app.config.ts) · [accountDeletion.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/jobs/accountDeletion.ts) · [mobile-android.yml](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/.github/workflows/mobile-android.yml)

### G07 · Mesure d’audience et rapports de plantage · bloqué

Aucun suivi produit explicite ni outil dédié de rapport de plantage trouvé dans les sources natives directes examinées. Des dépendances de mesure figurent dans l’APK 257. Le site et l’API ont des dispositifs distincts. **Aucune preuve du comportement d’exécution sur le client final. Le statut des mesures automatiques, les destinataires, l’effet du retrait et la déclaration Sécurité des données restent à confirmer.**

**Preuve attendue** — Documenter le choix approuvé par finalité. Si la mesure est désactivée, fournir sa configuration et des observations de non-émission. Si activée, fournir un dictionnaire d’événements, un relevé sans identifiants avant et après chaque choix, une agrégation concordante et les garanties de minimisation. Vérifier séparément les diagnostics techniques.

P1 · [package.json](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/package.json) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app.config.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/web/lib/tags.ts) · [report.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/monitoring/report.ts)

## Point bloquant sur les annonces

Essentiel (lock) n’inclut pas automatiquement Sans pub. Le guide historique exclut les annonces de tous les forfaits payants, tandis que la fiche et la politique ne citent que Gratuit. La règle commerciale doit être confirmée avant de synchroniser la fiche, les textes de consentement, la politique de confidentialité et le client.

Textes de travail si la règle actuelle du code est confirmée, sans modification de la fiche.

- **Français** — Les forfaits Gratuit et Essentiel peuvent afficher des annonces sans l’option Sans pub. La personnalisation est désactivée par défaut. Vous pouvez modifier vos choix dans Confidentialité.
- **Anglais** — Free and Essential may show ads unless you have the Ad-Free add-on. Personalization is off by default. You can change your choices in Privacy.

## Correspondance avec Sécurité des données

Pour chaque ligne, établir la collecte hors appareil, le partage et ses éventuelles exceptions contractuelles, la finalité, le caractère obligatoire ou facultatif, le traitement éphémère, les destinataires et pays, le chiffrement en transit, la conservation et la suppression. L’analyse locale sert à préparer les réponses. Toute déclaration définitive exige les observations du binaire final et les engagements des prestataires.

### D01 · Compte et identifiants

Nom, adresse électronique, téléphone, identifiant du compte et langue selon le parcours. La demande de code par SMS ou appel passe par Twilio Verify. MIMT traite le profil et la session, SecureStore conserve la session localement.

**À confirmer** — Gestion du compte et authentification. Distinguer les champs de chaque parcours et la nécessité du numéro pour la connexion par code. Documenter les prestataires, durées et autorisations. Exclure codes et identifiants des rapports.

[sms.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/%28onboarding%29/sms.tsx) · [tokens.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/api/tokens.ts) · [auth.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/auth.ts)

### D02 · Choix de confidentialité

Confidentialité lit GET /v1/consents. Chaque modification envoie la décision via POST /v1/consents, version 2026-10, source mobile. ads_personalised et casl_marketing sont indépendants. L’API associe utilisateur, IP et date au reçu. Le client conserve la préférence publicitaire localement.

**À confirmer** — Preuve du choix. Vérifier les valeurs initiales, le refus, la persistance, le retrait et les échecs de synchronisation. Un accord marketing ou publicitaire ne vaut pas accord pour la mesure d’audience.

[privacy.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/settings/privacy.tsx) · [me.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/me.ts) · [api.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/packages/shared/src/api.ts)

### D03 · Consentement Google et personnalisation

Google UMP doit permettre la requête. La personnalisation MIMT est désactivée par défaut. Le réglage delayAppMeasurementInit est demandé par Expo. L’option Google est accessible dans Confidentialité. ATT relève d’iOS.

**À confirmer** — Publicité. Vérifier le manifeste final, l’initialisation et les demandes préchargées après retrait. Distinguer refus de personnalisation et absence de collecte. Ne pas assimiler canRequestAds à un consentement à toutes les finalités.

[app.config.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app.config.ts) · [ads.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/ads.ts) · [ads.test.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/ads.test.ts)

### D04 · Bannières et diagnostics publicitaires

Messages et Appels récents portent les bannières. Le composant les conditionne à l’écran actif et aux états repos, terminé ou échec. Le SDK Google Mobile Ads peut traiter identifiants, IP, localisation approximative dérivée, interactions et diagnostics.

**À confirmer** — Publicité, mesure publicitaire et prévention de la fraude à qualifier. Vérifier chaque flux et destinataire, dont l’ID publicitaire, y compris en mode non personnalisé. Réconcilier Gratuit, Essentiel et Sans pub avec les textes de la fiche.

[messages.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/%28tabs%29/messages.tsx) · [calls.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/%28tabs%29/calls.tsx) · [adPlacement.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/lib/adPlacement.ts) · [addons.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/packages/shared/src/addons.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/packages/shared/src/plans.ts)

### D05 · Récompenses et identifiants utilisateur

Compte prépare l’annonce récompensée avec le même ID utilisateur dans userId et customData dès le chargement. LOADED, EARNED_REWARD, CLOSED et ERROR pilotent l’interface. Le serveur vérifie la transaction, jusqu’à cinq crédits de dix minutes par jour UTC. Une confirmation absente peut produire 409.

**À confirmer** — Attribution de la récompense. Évaluer la transmission avant choix, la nécessité d’un identifiant stable et une référence opaque à usage limité. Vérifier rétention et qualification du partage Google. Ces événements techniques ne prouvent aucune mesure produit.

[account.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/%28tabs%29/account.tsx) · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/components/Ads.tsx) · [ads.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/ads.ts) · [rewards.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/rewards.ts)

### D06 · Interactions et mesure d’audience

Aucun appel explicite à une plateforme de mesure produit identifié dans les sources du client. GA4 et la mesure de conversion Google Ads relèvent du site selon configuration et choix du visiteur. Les bibliothèques de mesure du test Android ne prouvent pas leur activation.

**À confirmer** — Distinguer statistiques d’usage des appels, suivi publicitaire et analyse produit. Définir choix et finalités propres au client. Contrôler l’état sans choix puis le refus, l’accord et le retrait, sur installation isolée, sans altérer de compte.

[package.json](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/package.json) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app.config.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/web/lib/tags.ts) · [consent.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/web/lib/consent.ts)

### D07 · Plantages et performances

Aucun SDK de plantage dédié repéré dans les dépendances directes mobiles. Le composant AdBoundary masque un composant publicitaire en erreur. L’API peut envoyer à Sentry un nom et un message d’exception limités ensemble à 500 caractères si configurée.

**À confirmer** — Diagnostics. Examiner séparément les SDK transitifs, les rapports de la plateforme et le service serveur. Vérifier expurgation, accès et durée. Ne pas déclarer une absence de collecte sur le seul inventaire JavaScript.

[package.json](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/package.json) · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/components/Ads.tsx) · [app.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/app.ts) · [report.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/monitoring/report.ts)

### D08 · Notifications et identifiants d’appareil

Expo Notifications demande l’autorisation sur appareil compatible et transmet le jeton natif, le fournisseur, le type et la plateforme à MIMT. FCM achemine les avis Android. L’invitation vocale utilise le parcours Twilio. FCM est désactivé dans le test 257.

**À confirmer** — Fonctionnalité et livraison. Distinguer jeton de notification et ID publicitaire. Vérifier les métadonnées sur écran verrouillé et les destinataires. La présence de bibliothèques Firebase ne prouve pas Analytics.

[push.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/push.ts) · [withUnifiedFirebaseMessaging.js](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/plugins/withUnifiedFirebaseMessaging.js) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/call.ts) · [push.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/push.ts)

### D09 · Numéro, adresse et localisation

L’aperçu transmet l’indicatif. L’attribution utilise le numéro choisi et les droits du compte. L’adresse civique et l’acceptation de l’avis 9-1-1 suivent un parcours distinct.

**À confirmer** — Service et obligations télécom. Distinguer une adresse fournie, un indicatif recherché, une zone déduite de l’IP et une position GPS. Confirmer les flux MIMT et prestataires, sans test d’urgence.

[client.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/api/client.ts) · [e911.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/e911.ts) · [numbers.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/numbers.ts)

### D10 · Contacts et historique d’appels

Le client lit le répertoire sur l’appareil avec permission. Le destinataire choisi participe à l’action demandée. Les registres MIMT portent notamment sur les parties, les durées et les états des appels.

**À confirmer** — Communication, suivi de consommation et facturation. Distinguer le carnet et le journal Android des registres du service. Vérifier le traitement des destinataires et l’accès sans autorisation.

[contacts.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/%28tabs%29/contacts.tsx) · [calls.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/calls.ts) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app.config.ts)

### D11 · SMS, MMS, photos et autres messages

MIMT traite les destinataires, textes, statuts et échanges internes. Une photo sélectionnée peut être déposée dans le stockage via une URL signée. La signature est locale par compte et expéditeur, puis fait partie du texte si insérée et envoyée.

**À confirmer** — Communication. Distinguer SMS opérateur, messages internes et contenu facultatif. Vérifier fournisseurs, conservation locale et distante, métadonnées des pièces jointes et délais de suppression.

[[id].tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/thread/%5Bid%5D.tsx) · [upload.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/upload.ts) · [signature.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/signature.ts) · [twilioSms.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/twilioSms.ts)

### D12 · Audio et transcriptions

Le client utilise le micro pour la voix. Appels en direct, messages vocaux, annonce d’accueil, transcriptions et enregistrements Affaires peuvent suivre des traitements distincts selon les options.

**À confirmer** — Voix et messagerie. Distinguer audio en transit et audio conservé. Documenter le rôle de Twilio, les avis requis, les droits d’accès, les copies et les durées par fonctionnalité.

[call.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/call.ts) · [voicemails.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/voicemails.ts) · [twilioPbx.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/twilioPbx.ts)

### D13 · Traitement par IA

Le choix ai_processing version 2026-10-ai-1 est indépendant. Selon le forfait et le budget, les échanges ou transcriptions peuvent être traités par Anthropic hors Canada pour les suggestions ou résumés.

**À confirmer** — Fonctionnalité facultative. Vérifier les refus et retraits, la nature des extraits, les durées et les garanties hors Canada. Traiter le réceptionniste d’entreprise séparément.

[ai.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/api/ai.ts) · [ai.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/app/settings/ai.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/ai.ts) · [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/web/components/pages/PrivacyPage.tsx)

### D14 · Achats intégrés

Le parcours Play passe par expo-iap. L’API vérifie la preuve d’achat et rattache les droits au compte. Le paiement Web constitue un autre parcours.

**À confirmer** — Achats et gestion du forfait. Confirmer les champs effectivement reçus, la conservation et la déclaration d’historique d’achat. Aucun achat effectué ni autorisé pour ce contrôle.

[iap.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/services/iap.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/src/api/client.ts)

### D15 · Conservation, export et suppression

Le code prévoit un export et une demande de fermeture suivie d’une purge à 30 jours. Certains registres restent conservés, dont les appels, les abonnements, les avis 9-1-1 et les journaux de sécurité.

**À confirmer** — Valider la politique bilingue, la page publique de suppression et les délais par prestataire sur documents. Aucune fermeture, révocation, suppression ou modification de données à exécuter.

[me.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/routes/me.ts) · [accountDeletion.ts](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/api/src/jobs/accountDeletion.ts) · [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/web/components/pages/PrivacyPage.tsx)

## Bibliothèques et périmètre de vérification

Déclarations du client a31535f dans apps/mobile/package.json, versions et plages prévues. [package.json](https://github.com/takatakca/mimtcaapp/blob/a31535f77cd7503c5f789082e3c396bbeec8d5c8/apps/mobile/package.json).

| Dépendance directe | Version déclarée |
|---|---|
| `expo` | `~57.0.27` |
| `react-native` | `0.86.3` |
| `@twilio/voice-react-native-sdk` | `1.8.0` |
| `react-native-google-mobile-ads` | `17.2.0` |
| `expo-iap` | `6.1.1` |
| `expo-notifications` | `~57.0.22` |
| `expo-secure-store` | `~57.0.4` |
| `expo-contacts` | `~57.0.6` |
| `expo-image-picker` | `~57.0.20` |
| `expo-audio` | `~57.0.5` |
| `expo-tracking-transparency` | `~57.0.2` |

Composants repérés dans les fichiers .properties du seul APK Play de test 257. Cet extrait ne prouve ni initialisation ni émission.

SHA-256 du fichier APK de test vérifié localement
`ebf293103a52afbbf4fd5da668ec8a2dd12e3c7523e059f2248873620ab2c6c5`

| Métadonnée embarquée | Version observée |
|---|---|
| `billing.properties` | 9.1.0 |
| `play-services-ads.properties` | 25.4.0 |
| `play-services-ads-identifier.properties` | 18.0.1 |
| `user-messaging-platform.properties` | 4.0.0 |
| `firebase-measurement-connector.properties` | 19.0.0 |
| `play-services-measurement-base.properties` | 20.1.2 |
| `play-services-measurement-sdk-api.properties` | 20.1.2 |
| `play-services-cloud-messaging.properties` | 17.2.0 |
| `play-services-location.properties` | 19.0.0 |

## Pièces antérieures utilisées

- **P1** · `MIMT-preuves-257.zip` — controles/play-check.txt et android/ · huit captures avant connexion. APK 257 de test signé Android Debug, révision aab8426. Les réglages indiquent achats intégrés et annonces autorisés, FCM désactivé. Cet APK est antérieur au code examiné.
  SHA-256 `0b901b4b7c6eb717ce45aad590e4e3a9bb6a45f972a4e8d5889d325d85b1e31f`
- **P2** · `MIMT-parcours-a31535f.zip` — inscription/creation.json et simulation/simulation.json · parcours du portail et simulation client/API. La simulation sur 947474b compte 17 contrôles, une attribution simulée, trois messages, trois appels et zéro connexion externe.
  SHA-256 `c8808a738b849eb5c35ac03f2e1fa8a2b22b7c51a7679b707151a530c2965f13`
- **P3** · `MIMT-Stores-257.zip` — manifest.json et play/fr-CA/description.txt · brouillon antérieur. Les douze vérifications d’emplacements Web figurent dans P1, controles/ad-proof.log.
  SHA-256 `82f24f5c03ddadcdd84007f4fc3e77b534fbad98c4cddc50293edbe88035fc2e`
- **P4** · `MIMT-preuves-257.zip · notes/play.md` — Historique des conditions de signature. La tentative mentionnée au dossier ne fournit pas d’AAB signé. Le statut actuel des accès n’a pas été interrogé. [Tentative documentée](https://github.com/takatakca/mimtcaapp/actions/runs/49057697629/job/150901678752)

Pages de référence à revalider, sans visite dans le cadre de cette revue. [Politique FR](https://mimt.ca/confidentialite/) · [Politique EN](https://mimt.ca/en/privacy/) · [Suppression FR](https://mimt.ca/confidentialite/#suppression) · [Suppression EN](https://mimt.ca/en/privacy/#delete-account).

Signé par OpenAI Codex · Revue hors ligne du brouillon Google Play MIMT · 13 décembre 2026 UTC.
