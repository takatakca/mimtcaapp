# MIMT Google Play — préparation hors Console (2026-12-16 ~07:43 EST) — Taktak

Garde : mimt-play-0743-2026-12-16. Aucun navigateur, aucun courriel/paiement/reset/
déconnexion, prix intacts, aucun secret en clair (chat/notes/Git/Drive).

## Verdict
- **Production : NON, pas prêt à soumettre.** Fonctions essentielles non prouvées
  sur appareil réel + FCM/AdMob/OIDC non branchés + captures/compte examen absents.
- **Test interne : OUI dès que** les 4 secrets de signature sont posés dans GitHub
  et le workflow « Mobile Android (Google Play) » lancé (AAB signé automatique),
  puis premier téléversement manuel par le parent dans la Console.
- **Test fermé** : seulement si compte développeur personnel post-nov. 2023
  (12 testeurs × 14 jours avant production); compte organisation = exempté.
  À confirmer dans la Console (parent, lecture seule en cours).

## État vérifié
- Main `1410b070a53d` (15 déc.), 3 surfaces live selon note 23:35 du 15 déc.;
  mimt.ca relu live 2026-12-16 : prix 12,99/29,99/34,99/44,99, Gratuit 0 $,
  transfert « pas encore ouvert », réunions vidéo « en préparation ».
- Confidentialité + conditions live (voir 02-FORMULAIRES), suppression compte incluse.
- Login mobile : OTP texto fonctionnel côté code/API; TAKATAK OIDC conditionnel
  (variables absentes = bouton désactivé proprement, PR #220 owner-gated, CI verte).
- Numéros : 438 = 12 dispos, 514/418 = 0 (note 15 déc., lecture seule); choix par
  indicatif + réserve 10 min dans l'onboarding. Catalogue revente vide (503), hors app.
- Appels/textos : code Twilio complet, mais aucun appel/texto/login positif prouvé
  sur appareil; sans `google-services.json` (FCM), appels entrants/notifications
  ne sonnent pas — bloquant production, acceptable test interne encadré.
- AdMob : IDs de TEST Google seulement (aucun revenu, interdit en production),
  app-ads.txt absent de mimt.ca.
- PR #218 (deps/sécurité, CI verte, non-draft, tête 82063bca) prête mais non
  fusionnée : fusion = redéploiement à reprouver, décision parent/Matt, pas
  requise pour le test interne. #219/#220 draft owner-gated, ne pas fusionner.
- QA : tests mobiles CI verts sur #218 (275 tests, 7 cibles Android, émulateur
  514 vide/438 visible selon PR); ici aucun émulateur (pas de KVM), aucun JDK/
  SDK Android — AAB local non construit, route prévue = GitHub Actions.

## Keystore d'upload CRÉÉ (2026-12-16)
- RSA 4096, alias `mimt-upload`, valide jusqu'au 2056-12-08, PKCS12.
- Empreinte SHA-256 certificat : `9B:75:61:A4:6C:8D:57:AB:7B:91:44:E1:C4:44:2F:BB:8F:6F:A7:75:67:C6:F3:BD:6B:7D:0A:4B:98:90:E9:39`
- Fichiers 600 hors repo : `~/.mimt-play-keys/mimt-upload.jks` (4 426 o,
  sha256 fichier f7b93e3d…a291f), `mimt-upload.password.txt`,
  `mimt-upload.jks.base64.txt`, `backup-passphrase.txt` (dossier 700).
- Sauvegarde chiffrée AES-256 (PBKDF2 600k, roundtrip vérifié) :
  `mimt-upload-keystore-backup-2026-12-16.tar.gz.enc` (9 776 o,
  sha256 7d733a4a…4fbf5) → Drive dossier MIMT. Passphrase seulement locale 600 :
  **Matt doit copier mot de passe + passphrase dans son gestionnaire** (geste),
  sinon la sauvegarde Drive est irrécupérable si la VM meurt. Clé d'upload
  perdue = réinitialisable dans Play Console (Play App Signing), pas fatal.

## Procédure exacte AAB (parent/Matt, ~10 min)
1. GitHub takatakca/mimtcaapp › Settings › Secrets and variables › Actions :
   `ANDROID_UPLOAD_KEYSTORE_BASE64` = contenu de mimt-upload.jks.base64.txt;
   `ANDROID_UPLOAD_KEYSTORE_PASSWORD` = contenu password.txt;
   `ANDROID_UPLOAD_KEY_ALIAS` = mimt-upload;
   `ANDROID_UPLOAD_KEY_PASSWORD` = même mot de passe.
   (Aucun outil connecteur ne pose les secrets GitHub : geste navigateur.)
2. Optionnel mais requis avant production : `GOOGLE_SERVICES_JSON_BASE64`
   (Firebase, app ca.mimt.app), variables TAKATAK_ISSUER/TAKATAK_MOBILE_CLIENT_ID,
   ADMOB_ANDROID_* réels.
3. Actions › Mobile Android (Google Play) › Run workflow (main) → artefact
   `mimt-0.1.0-<run>.aab` signé upload-key (workflow vérifie l'empreinte).
4. Console › Tests internes › Créer une version › accepter Play App Signing ›
   téléverser l'AAB (premier envoi manuel obligatoire) › testeurs › déployer.
5. Installer sur Android réel : QA login OTP, choix numéro 438, appel sortant/
   entrant, texto/MMS, messagerie vocale, 9-1-1 avis (sans appeler), achat test
   Play Billing, suppression compte; captures fiche; vidéo FGS microphone.

## Blocages Matt / parent seulement
1. Poser les 4 secrets GitHub (ci-dessus) + lancer workflow + 1er upload Console.
2. Firebase google-services.json (FCM) et AdMob réel + app-ads.txt avant production.
3. Valeurs OIDC TAKATAK (7 items note 15 déc.) avant d'annoncer connexion TAKATAK.
4. Compte d'examen Google + captures Android réelles + vidéo FGS.
5. Créer les 6 abonnements Play Billing (02-FORMULAIRES) + RTDN.
6. Confirmer type de compte développeur (personnel → test fermé 12×14 j).
7. Copier mot de passe keystore + passphrase sauvegarde dans son gestionnaire.
8. Relecture juridique confidentialité/9-1-1 + aligner politique (ca-central-1).
— Taktak

---

# MIMT — Fiche Google Play FR/EN corrigée (2026-12-16) — Taktak

Package `ca.mimt.app` · version 0.1.0 · catégorie Communication · gratuite avec achats intégrés.
Corrections vs `docs/store/google-play.md` (13 déc.) : retrait du transfert de numéro
(pas encore ouvert, confirmé mimt.ca live 2026-12-16) et des réunions vidéo
(« en préparation »; l'app liste les réunions et ouvre app.mimt.ca). Rien promis
au-delà du code de main `1410b070`.

## fr-CA (défaut)
- Titre (22/30) : `MIMT : numéro canadien`
- Courte (70/80) : `Un numéro canadien dans une app : appels, textos et messagerie vocale.`
- Complète :
```
MIMT met un numéro de téléphone canadien dans votre téléphone. Vous appelez et textez par Wi-Fi ou données cellulaires, sans changer de forfait mobile.

• Un numéro canadien, choisi par indicatif régional (forfaits payants, selon disponibilité).
• Appels et textos au Canada et aux États-Unis, selon votre forfait.
• Messagerie vocale; transcription en français sur certains forfaits.
• Sans numéro : textez gratuitement les autres utilisateurs MIMT avec leur @nom et appelez-les d'application à application (120 minutes par mois sur le forfait Gratuit).
• Blocage de numéros, ne pas déranger, renvoi d'appel selon le forfait.
• Fonctions d'IA facultatives (résumés de messages vocaux, suggestions de réponse), seulement si vous les activez.

9-1-1 : MIMT n'est pas un service téléphonique traditionnel. Les appels au 9-1-1 par Internet ont des limites (panne d'Internet ou de courant, adresse à tenir à jour). Vous les lisez et les acceptez dans l'app avant votre premier appel. Gardez un autre moyen d'appeler les secours.

Les forfaits Gratuit et Essentiel peuvent afficher des annonces, sauf avec l'option Sans pub. Les achats intégrés admissibles passent par Google Play.
Fait au Québec par GROUPE TAKATAK.
Confidentialité : https://mimt.ca/confidentialite/
```

## en-CA
- Title (27/30): `MIMT: Canadian phone number`
- Short (63/80): `A Canadian phone number in an app: calls, texts and voicemail.`
- Full:
```
MIMT puts a Canadian phone number on your phone. Call and text over Wi-Fi or mobile data, without changing your mobile plan.

• A Canadian number, picked by area code (paid plans, subject to availability).
• Calls and texts in Canada and the US, depending on your plan.
• Voicemail; French transcription on some plans.
• Without a number: text other MIMT users for free with their @name and call them app to app (120 minutes a month on the Free plan).
• Number blocking, do not disturb and call forwarding depending on your plan.
• Optional AI features (voicemail summaries, reply suggestions), only if you turn them on.

9-1-1: MIMT is not a traditional phone service. Internet 9-1-1 calls have limits (Internet or power outage, address to keep up to date). You read and accept them in the app before your first call. Keep another way to reach emergency services.

Free and Essential plans may show ads unless the ad-free option is active. Eligible in-app purchases use Google Play.
Made in Québec by GROUPE TAKATAK.
Privacy: https://mimt.ca/en/privacy/
```

## Coordonnées / visuels
- Courriel `info@mimt.ca`, site `https://mimt.ca`, confidentialité FR ci-dessus.
- Icône 512 : `apps/mobile/assets/brand/play-icon-512.png` (512×512, 133 167 o, vérifié).
- Feature graphic : `apps/mobile/assets/brand/play-feature-graphic.png` (1024×500, vérifié).
- Captures téléphone : MANQUANTES — doivent montrer l'app Android réelle signée
  (test interne installé), compte démo sans vrai numéro/conversation. Écrans :
  clavier d'appel, conversation, messagerie vocale, choix du numéro, contacts, compte/forfaits.
  Ne pas utiliser `apps/web/public/screens` (app Web, pas Android).
- Notes de version 0.1.0 FR : « Première version : appels, textos et messagerie vocale avec votre numéro canadien MIMT. Le 9-1-1 par Internet a des limites : lisez l'avis dans l'app. »
  EN : "First release: calls, texts and voicemail with your Canadian MIMT number. Internet 9-1-1 has limits: read the notice in the app."
— Taktak

---

# MIMT — Formulaires Play Console + Data Safety (2026-12-16) — Taktak

Source : code main `1410b070` (app.config.ts, packages, SDK), politique live
https://mimt.ca/confidentialite/ (MAJ 13 déc. 2026, vérifiée 2026-12-16),
conditions https://mimt.ca/conditions/ live. À revalider sur le binaire final.

## Contenu de l'application
- Confidentialité : https://mimt.ca/confidentialite/ (EN /en/privacy/)
- Publicités : OUI (AdMob, Gratuit+Essentiel sauf Sans pub; personnalisation off par défaut)
- Accès app : connexion requise → compte d'examen À CRÉER (numéro test + code fixe
  ou compte TAKATAK test, adresse 9-1-1 fictive acceptée). Texte : « Connexion par
  texto au numéro X, code Y. Ne pas appeler le 9-1-1. » Aucun compte test dans le dépôt.
- Classification IARC : Utilitaires/communication; violence/sexe/langage/substances/
  jeux = Non; interaction utilisateurs = Oui; partage position = Non; achats
  numériques = Oui; navigation Web libre = Non. Attendu : tout public + interactions + achats.
- Public cible : 18+ seulement, pas pour enfants, pas Familles.
- Actualités/santé/prêts/gouvernement : Non partout.
- Suppression compte : dans l'app (Compte › Supprimer, DELETE /v1/me) + lien
  https://mimt.ca/confidentialite/#suppression (section live vérifiée; fermeture
  immédiate, suppression perso 30 j, registres légaux gardés).
- ID publicitaire : Oui, publicité (AdMob).
- Service premier plan microphone : Oui, cas « Appel VoIP en cours » + VIDÉO
  (appel puis écran d'accueil, appel continue) — à filmer sur appareil réel.
- Intent plein écran : Oui, « Passer et recevoir des appels ».
- Aucun formulaire SMS/call-log (aucune permission READ_SMS/READ_CALL_LOG).

## Permissions (manifeste attendu)
RECORD_AUDIO, READ_CONTACTS (appareil seulement, jamais envoyé), POST_NOTIFICATIONS,
MODIFY_AUDIO_SETTINGS + SDK Twilio (FOREGROUND_SERVICE[_MICROPHONE],
USE_FULL_SCREEN_INTENT, WAKE_LOCK, BLUETOOTH_CONNECT) + AdMob AD_ID.
Bloquées : caméra, stockage/médias, WRITE_CONTACTS, SYSTEM_ALERT_WINDOW.
Cible API 36 (Expo SDK 57 / RN 0.86), minSdk 24.

## Data Safety — général
Collecte/partage : Oui. Chiffré en transit : Oui (TLS api.mimt.ca/Twilio/Google).
Suppression demandable : Oui. Processeurs (Twilio, Anthropic consentement,
Stripe/Google paiement) = collecte; partage = Google AdMob seulement.

| Type | Collecté | Partagé | Requis? | Finalité |
|---|---|---|---|---|
| Nom | Oui | Non | Requis | Fonctionnalité, compte |
| Courriel | Oui | Non | Requis | Compte, communications |
| Numéro de téléphone | Oui | Non | Requis | Fonctionnalité, sécurité |
| Adresse (9-1-1) | Oui | Non | Requis pour appeler | Fonctionnalité |
| Historique d'achats | Oui | Non | Facultatif | Fonctionnalité, compte |
| SMS/MMS | Oui | Non | Requis | Fonctionnalité |
| Autres messages in-app (@nom) | Oui | Non | Facultatif | Fonctionnalité |
| Photos (MMS choisis) | Oui | Non | Facultatif | Fonctionnalité |
| Audio (messages vocaux) | Oui | Non | Requis messagerie | Fonctionnalité |
| Autres actions (historique appels) | Oui | Non | Requis | Fonctionnalité, facturation, fraude |
| Autre contenu généré (IA, consentement) | Oui | Non | Facultatif | Fonctionnalité |
| Diagnostics | Oui | Oui AdMob | Facultatif | Publicité, fraude |
| ID appareil/autres (pub + push) | Oui | Oui AdMob | Facultatif | Publicité, fonctionnalité |
| Position approximative (IP, AdMob) | Oui | Oui AdMob | Facultatif | Publicité |
| Interactions app | Oui | Oui AdMob | Facultatif | Publicité |

Non collecté : contacts, position précise, agenda, santé, fichiers, historique Web,
plantages (aucun crash SDK). Écarts à corriger avant production : politique dit
base « prévue ca-central-1 / Supabase visée » alors que prod = Coolify/PostgreSQL —
aligner texte et réalité; conditions §8 « numéro du forfait Gratuit récupéré »
alors que Gratuit n'a pas de numéro.

## Produits Play Billing à créer (prix intacts, CAD avant taxes)
- ca.mimt.app.lock.monthly 12,99 $/mois · .lock.yearly 142,89 $/an (Essentiel)
- ca.mimt.app.premium.monthly 29,99 $ · .premium.yearly 329,89 $
- ca.mimt.app.noads.monthly 3,99 $ · .noads.yearly 29,99 $ (Sans pub)
Affaires/Business Pro et Google Agenda : non vendus dans l'app.
RTDN + compte de service Play à brancher côté API avant vente réelle.
— Taktak

---

