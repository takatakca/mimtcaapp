# Écrans et parcours · Mobile

[Sommaire](README.md) · 13 décembre 2026 UTC

Chaque entrée situe une action ou un état. L’état global concerne le parcours complet. Une capture d’écran ou un test automatisé peut confirmer un sous-ensemble. Consulter les [preuves par action](controle.md). Les limites font partie de la décision de mise en service.

Mise à jour du 13 décembre · [Preuves complémentaires](https://github.com/takatakca/mimtcaapp/tree/19d4e5380098875a47d10754329c3e0b61eab670/docs/validation-2026-12-13). Les autres relevés conservent leurs liens de référence.

## MOB001 · Navigation et chargement de la session

Android et iOS · `/` · **Implémenté, non prouvé en production**

- **Parcours** — La pile entoure les écrans de la langue, de la session et des zones sûres. Elle réserve une présentation modale plein écran aux appels.
- **Conditions et autorisations** — Le stockage local peut contenir une session antérieure.
- **Chargement** — La session est relue avant le profil.
- **Vide** — Pas de session, état déconnecté.
- **Erreur** — Un refus d’authentification peut invalider la session. Les autres échecs de lecture du profil laissent les écrans réessayer.
- **Hors ligne** — Une session mémorisée peut rester connectée sans profil disponible.
- **Succès** — Le profil alimente les écrans et la navigation initiale.
- **Limites** — La pile seule ne vérifie pas tous les liens profonds.
- **Sources** — [_layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/_layout.tsx) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/session.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB002 · Enregistrement vocal et ouverture d’appel

Android et iOS · `/` · **Implémenté, non prouvé en production**

- **Parcours** — À la connexion, initialisation du service vocal puis réinscription à chaque retour actif. Une transition vers appel entrant ou connexion ouvre l’écran d’appel.
- **Conditions et autorisations** — Session connectée et SDK natif compatible.
- **Chargement** — Traitement en arrière-plan.
- **Vide** — Sans inscription, le diagnostic peut signaler une attente.
- **Erreur** — Initialisation journalisée, réinscription en échec sans alerte dédiée.
- **Hors ligne** — L’inscription distante peut échouer jusqu’au retour de la connexion.
- **Succès** — Le service expose son état et déclenche la navigation.
- **Limites** — Un enregistrement réussi ne garantit pas que le téléphone sonne.
- **Sources** — [_layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/_layout.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [pushConfig.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/pushConfig.ts)

## MOB003 · Permission d’alertes, ouverture d’un fil et du répondeur

Android et iOS · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Au démarrage connecté, demande la permission si nécessaire, crée le canal Android de haute importance et inscrit le jeton du terminal. Toucher une notification compatible ouvre le fil associé. Un avis générique de nouveau vocal ouvre le répondeur de la session courante.
- **Conditions et autorisations** — Appareil physique. APNs ou FCM selon plateforme, chemins ADM ou HMS dépendants du module natif disponible.
- **Chargement** — Traitement silencieux.
- **Vide** — Sans jeton ou sans module compatible, l’inscription ne se fait pas.
- **Erreur** — Refus ou exception sans message dédié dans la pile.
- **Hors ligne** — Le jeton ne peut pas être enregistré auprès de l’API.
- **Succès** — Un correspondant valide est encodé dans la route du fil. Le parcours /messagerie ouvre /voicemail. Pendant un appel, la navigation reste sur l’appel.
- **Limites** — Vérifier séparément chaque distribution et le démarrage à froid. Aucun nom ni extrait audio dans le nouvel avis de vocal. L’avis est tenté une seule fois.
- **Sources** — [_layout.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/app/_layout.tsx) · [push.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/services/push.ts) · [nativePushProvider.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/nativePushProvider.ts) · [pushTapTarget.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/pushTapTarget.ts) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/app.config.ts) · [voicemailPush.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/services/voicemailPush.ts)

## MOB004 · Choix de l’étape initiale

Android et iOS · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Dirige un visiteur vers l’accueil. Pour un membre, vérifie dans l’ordre adresse, avis, besoin d’un numéro puis messages.
- **Conditions et autorisations** — Le numéro est requis uniquement si le forfait le comprend et que la liste des lignes est vide.
- **Chargement** — Indicateur pendant la restauration de session.
- **Vide** — Une session connectée sans profil dirige vers les messages.
- **Erreur** — Pas de message d’erreur propre à la redirection.
- **Hors ligne** — Décision locale selon le dernier état disponible.
- **Succès** — Remplacement de la route initiale.
- **Limites** — Les droits définitifs restent contrôlés par le serveur.
- **Sources** — [index.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/index.tsx) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/session.tsx) · [onboarding.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/onboarding.ts)

## MOB005 · Lien non reconnu

Android et iOS · `/+not-found` · **Implémenté, non prouvé en production**

- **Parcours** — Toute route inconnue est renvoyée vers la racine.
- **Conditions et autorisations** — Aucune.
- **Chargement** — Sans objet.
- **Vide** — Sans objet.
- **Erreur** — Pas de page d’erreur spécifique.
- **Hors ligne** — Commande disponible localement.
- **Succès** — La racine réévalue la session.
- **Limites** — La destination initiale inconnue n’est pas conservée.
- **Sources** — [+not-found.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%2Bnot-found.tsx)

## MOB006 · Navigation d’inscription

Android et iOS · `/(onboarding)` · **Implémenté, non prouvé en production**

- **Parcours** — Pile à en-tête transparent. L’accueil et la fin masquent l’en-tête. Adresse et avis désactivent retour d’en-tête et geste de retour.
- **Conditions et autorisations** — S’applique à la pile d’inscription.
- **Chargement** — Sans objet.
- **Vide** — Sans objet.
- **Erreur** — Sans objet.
- **Hors ligne** — Commande disponible localement.
- **Succès** — Les écrans s’enchaînent dans la même pile.
- **Limites** — Ne suffit pas à protéger les liens directs ni à tester la touche système Android.
- **Sources** — [_layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/_layout.tsx)

## MOB007 · Accueil et comparaison de forfaits

Android et iOS · `/welcome` · **Implémenté, non prouvé en production**

- **Parcours** — Trois onglets Gratuit, Essentiel et Premium. Le contenu change selon le choix, avec 120 minutes internes sur Gratuit, 60 sortantes, 120 entrantes et 150 segments sur Essentiel, 200, 300 et 400 sur Premium, avec 50 MMS et 20 minutes de transcription.
- **Conditions et autorisations** — Aucun achat, aucun prix sur cette vue. Avertissement VoIP avant l’inscription.
- **Chargement** — Sans objet.
- **Vide** — Gratuit sélectionné initialement.
- **Erreur** — Pas d’appel réseau.
- **Hors ligne** — Commande disponible localement.
- **Succès** — Les actions ouvrent la connexion, la recherche d’un numéro ou le diagnostic.
- **Limites** — Le choix est indicatif et ne souscrit aucun forfait.
- **Sources** — [welcome.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/welcome.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## MOB008 · Choix initial de langue

Android et iOS · `/welcome` · **Implémenté, non prouvé en production**

- **Parcours** — Bouton de changement français ou anglais. La comparaison et l’avertissement sont localisés.
- **Conditions et autorisations** — Choix mémorisé, sinon anglais pour un appareil anglophone et français par défaut.
- **Chargement** — Préférence lue par le fournisseur local.
- **Vide** — Préférence absente, langue de l’appareil.
- **Erreur** — Pas de retour d’erreur propre au bouton.
- **Hors ligne** — Commande disponible localement.
- **Succès** — Le texte actif change.
- **Limites** — Deux langues disponibles.
- **Sources** — [welcome.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/welcome.tsx) · [index.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/i18n/index.tsx) · [core.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/i18n/core.ts)

## MOB009 · Connexion TAKATAK

Android et iOS · `/sign-in` · **Implémenté, non prouvé en production**

- **Parcours** — Le bouton principal ouvre l’autorisation dans le navigateur système. Le code est échangé avec vérification PKCE. L’autre bouton mène au code téléphonique. Une mention des conditions figure sous les commandes.
- **Conditions et autorisations** — Émetteur et identifiant client configurés pour l’autorisation.
- **Chargement** — Si configuré, le bouton attend la requête d’autorisation. Échange occupé.
- **Vide** — Configuration absente signalée au lancement.
- **Erreur** — Annulation, configuration et erreur du service ont des messages dédiés.
- **Hors ligne** — Si la découverte échoue, le bouton configuré peut rester indisponible.
- **Succès** — Session enregistrée, profil actualisé puis retour à la racine.
- **Limites** — Aucune validation effective du fournisseur dans cet inventaire.
- **Sources** — [sign-in.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/sign-in.tsx) · [takatak.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/takatak.ts) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/session.tsx)

## MOB010 · Retour de l’autorisation système

Android et iOS · `/oauthredirect` · **Implémenté, non prouvé en production**

- **Parcours** — La route reçoit le retour du navigateur. La bibliothèque d’authentification traite la réponse et l’écran renvoie à la racine.
- **Conditions et autorisations** — Lien de retour enregistré pour le schéma de l’application.
- **Chargement** — Sans objet.
- **Vide** — Sans objet.
- **Erreur** — L’écran ne traite pas lui-même les erreurs.
- **Hors ligne** — La redirection est locale mais l’échange requiert Internet.
- **Succès** — Retour à la décision de session.
- **Limites** — La présence de cette route ne prouve pas la configuration du fournisseur.
- **Sources** — [oauthredirect.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/oauthredirect.tsx) · [takatak.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/takatak.ts)

## MOB011 · Demande de code par texto

Android et iOS · `/sms` · **Implémenté, non prouvé en production**

- **Parcours** — Saisie téléphonique avec remplissage automatique. Normalise le numéro, refuse les caractères inattendus et le 911, puis demande un code par SMS.
- **Conditions et autorisations** — Numéro admissible et service de vérification disponible.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Champ vide refusé au déclenchement.
- **Erreur** — Numéro invalide signalé localement ou erreur API traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Le numéro formaté est affiché avec le champ de code.
- **Limites** — Une demande réelle enverrait un texto. Aucun envoi effectué pour ce relevé.
- **Sources** — [sms.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/sms.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/dial.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB012 · Code par appel et renvoi

Android et iOS · `/sms` · **Implémenté, non prouvé en production**

- **Parcours** — L’appel peut être choisi dès la saisie ou après une demande SMS. Renvoyer reprend le dernier canal. Modifier efface le code et revient au numéro.
- **Conditions et autorisations** — Numéro saisi et aucune requête en cours.
- **Chargement** — Accès aux autres actions bloqué durant l’envoi.
- **Vide** — Appel désactivé sans numéro.
- **Erreur** — L’erreur traduite reste sur le formulaire.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — À chaque demande réussie, nouveau code vide et consigne adaptée au canal.
- **Limites** — Aucun délai de renvoi visible côté écran. Les limites du serveur continuent de s’appliquer.
- **Sources** — [sms.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/sms.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/dial.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB013 · Vérification du code

Android et iOS · `/sms` · **Implémenté, non prouvé en production**

- **Parcours** — Champ numérique avec remplissage de code à usage unique, filtre les caractères non numériques puis vérifie le code.
- **Conditions et autorisations** — 4 à 10 chiffres et numéro déjà soumis.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Bouton inactif sous quatre chiffres.
- **Erreur** — Une réponse 401 est présentée comme code erroné ou expiré.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Les jetons sont enregistrés puis retour à la racine.
- **Limites** — Aucune vérification réelle dans cet audit.
- **Sources** — [sms.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/sms.tsx) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/session.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB014 · Adresse civique initiale du 9-1-1

Android et iOS · `/address` · **Implémenté, non prouvé en production**

- **Parcours** — Rue et ville obligatoires, unité facultative, province ou territoire parmi 13 choix, code postal canadien de sept caractères au maximum avec espace. Contrôle de la province par la première lettre.
- **Conditions et autorisations** — Première étape requise lorsque l’adresse n’est pas enregistrée.
- **Chargement** — Préremplissage silencieux puis bouton occupé à l’envoi.
- **Vide** — Champs vierges et Québec par défaut.
- **Erreur** — Échec de préremplissage silencieux, erreurs de validation près des champs, erreur API à la soumission.
- **Hors ligne** — Vérifications locales disponibles, enregistrement impossible.
- **Succès** — Actualisation du profil puis passage à l’avis.
- **Limites** — Aucune preuve de validation d’adresse par le fournisseur d’urgence.
- **Sources** — [address.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/address.tsx) · [AddressForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/AddressForm.tsx) · [address.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/address.ts)

## MOB015 · Lecture et acceptation du 9-1-1

Android et iOS · `/notice` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche titre, paragraphes dans la langue choisie et version. Cocher l’acceptation active Continuer puis transmet la version.
- **Conditions et autorisations** — Validation explicite obligatoire en inscription.
- **Chargement** — Indicateur au premier chargement et bouton occupé à l’envoi.
- **Vide** — Sans contenu, avis indisponible et nouvelle tentative.
- **Erreur** — Affiche erreur de lecture ou d’acceptation.
- **Hors ligne** — Le contenu et l’acceptation nécessitent Internet.
- **Succès** — Actualise le profil et renvoie à la racine pour décider du numéro.
- **Limites** — Aucun essai d’appel d’urgence nécessaire pour ce parcours.
- **Sources** — [notice.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/notice.tsx) · [E911NoticeView.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/E911NoticeView.tsx) · [useAsync.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAsync.ts)

## MOB016 · Saisie de l’indicatif

Android et iOS · `/number` · **Implémenté, non prouvé en production**

- **Parcours** — Champ numérique avec exemple 514, effacement, raccourcis 514, 438, 450, 418, 819 et 416 puis suggestions par préfixe.
- **Conditions et autorisations** — Exactement trois chiffres du catalogue canadien. Aucun choix de ville exigé.
- **Chargement** — Pas de recherche avant validation locale.
- **Vide** — Six raccourcis et aucune liste de numéros.
- **Erreur** — Format, code inconnu ou préfixe incomplet distingués. Pas de troncature d’un téléphone collé.
- **Hors ligne** — La validation et les suggestions sont locales.
- **Succès** — L’indicatif valide ouvre son inventaire.
- **Limites** — Les résultats d’un autre indicatif sont exclus.
- **Sources** — [number.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28onboarding%29/number.tsx) · [numberRegion.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/numberRegion.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts)

## MOB017 · Consultation publique ou connectée

Android et iOS · `/number` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les numéros disponibles pour l’indicatif canadien exact. Les visiteurs et comptes inadmissibles peuvent consulter l’inventaire public. Les comptes admissibles interrogent l’inventaire authentifié.
- **Conditions et autorisations** — Un indicatif valide de trois chiffres. Aucune sélection de ville.
- **Chargement** — Après 350 ms de stabilité, indicateur de progression avec libellé visible et accessible. Délai maximal de huit secondes pour chaque recherche.
- **Vide** — Aucun choix disponible et bouton pour relancer la recherche.
- **Erreur** — Erreur de service, indicatif incohérent ou délai dépassé, avec possibilité de relancer la recherche.
- **Hors ligne** — La recherche exige le réseau. Les réponses tardives sont ignorées.
- **Succès** — Liste de numéros uniques correspondant exactement à l’indicatif saisi.
- **Limites** — La disponibilité peut changer avant l’attribution.
- **Sources** — [number.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/app/%28onboarding%29/number.tsx) · [numberRegion.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/numberRegion.ts) · [onboarding.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/onboarding.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/api/client.ts) · [numberClaim.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/numberClaim.ts) · [ui.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/components/ui.tsx)

## MOB018 · Confirmation d’attribution du numéro

Android et iOS · `/number` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un numéro puis confirmer explicitement après lecture de l’avertissement sur les frais possibles. L’application revérifie le profil et l’inventaire avant d’envoyer une demande unique. Le clavier reste disponible.
- **Conditions et autorisations** — Compte admissible à une première ligne, forfait avec numéro, adresse 9-1-1 enregistrée, avis accepté. Contrôles du serveur conservés.
- **Chargement** — Indicateur de progression. Contrôles préalables limités à huit secondes, demande limitée à trente secondes.
- **Vide** — Un visiteur ou un compte Gratuit ne peut pas commander depuis cet écran.
- **Erreur** — Un refus explicite permet une nouvelle sélection. Une issue incertaine mène à la vérification sans rejouer la demande.
- **Hors ligne** — Aucun envoi si les contrôles préalables échouent. Après envoi, une perte de connexion laisse la demande en attente de vérification.
- **Succès** — L’écran de résultat affiche le statut associé au seul compte concerné.
- **Limites** — Le suivi est conservé en mémoire pendant la navigation. Pas de garantie interappareils ou après fermeture complète.
- **Sources** — [number.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/app/%28onboarding%29/number.tsx) · [onboarding.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/onboarding.ts) · [numbers.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/routes/numbers.ts) · [storeMode.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/storeMode.ts) · [numberClaim.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/numberClaim.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/api/client.ts) · [claim.test.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/api/claim.test.ts) · [numberClaim.test.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/numberClaim.test.ts)

## MOB019 · Fin d’inscription

Android et iOS · `/done` · **Implémenté, non prouvé en production**

- **Parcours** — L’écran ignore les paramètres du lien. Il compare le numéro demandé au profil actualisé du même utilisateur et du même compte.
- **Conditions et autorisations** — Une demande en mémoire est requise. Sans demande, retour au parcours normal. Le compte Gratuit conserve son parcours par identifiant.
- **Chargement** — La lecture du profil est limitée à huit secondes.
- **Vide** — Sans ligne active correspondante, aucune confirmation de réussite.
- **Erreur** — L’état incertain permet de consulter à nouveau le profil sans nouvelle commande. Accès au compte et au clavier.
- **Hors ligne** — La vérification reste en attente du réseau.
- **Succès** — Une ligne active correspondante doit avoir un identifiant valide, égal à celui du reçu lorsqu’il est disponible. Accès aux messages.
- **Limites** — Une ligne active au profil ne prouve ni la sonnerie ni la livraison de messages par l’opérateur.
- **Sources** — [done.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/app/%28onboarding%29/done.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/dial.ts) · [numberClaim.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/numberClaim.ts) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/auth/session.tsx) · [numberClaim.test.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/numberClaim.test.ts)

## MOB020 · Diagnostic réseau et inscription vocale

Android et iOS · `/device-check` · **Implémenté, non prouvé en production**

- **Parcours** — Vérifie la réponse publique de santé avec expiration à 5,5 secondes et lit séparément la capacité de notifications voix, la session et l’état du SDK. Mise à jour au retour actif, manuelle ou au premier plan.
- **Conditions et autorisations** — Accessible avant connexion, sans émission d’appel.
- **Chargement** — Les lignes affichent le chargement en parallèle.
- **Vide** — État inconnu, inscription en attente, connexion requise ou distribution non compatible.
- **Erreur** — Réponse de santé négative, mal formée ou expirée signalée hors ligne.
- **Hors ligne** — L’état local du SDK peut rester visible même sans service.
- **Succès** — Affiche indépendamment service accessible et voix inscrite.
- **Limites** — Aucun test de débit, d’audio bidirectionnel ou de sonnerie réelle.
- **Sources** — [device-check.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/device-check.tsx) · [phoneReadiness.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/phoneReadiness.ts) · [pushConfig.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/pushConfig.ts)

## MOB021 · Diagnostic des permissions système

Android et iOS · `/device-check` · **Implémenté, non prouvé en production**

- **Parcours** — Consulte microphone et alertes sans les demander. Boutons pour ouvrir les réglages, actualiser et revenir en arrière ou à la racine.
- **Conditions et autorisations** — Aucun enregistrement du microphone.
- **Chargement** — Même cycle de chargement que le contrôle réseau.
- **Vide** — Distingue permission non demandée et inconnue.
- **Erreur** — Refus signalé, exception de lecture classée inconnue, erreur si ouverture des réglages impossible.
- **Hors ligne** — Lecture locale possible.
- **Succès** — État accordé ou refusé relu au retour.
- **Limites** — La décision de permission relève du système.
- **Sources** — [device-check.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/device-check.tsx) · [phoneReadiness.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/phoneReadiness.ts)

## MOB022 · Navigation des six onglets

Android et iOS · `/(tabs)` · **Implémenté, non prouvé en production**

- **Parcours** — Messages, appels, clavier, messagerie vocale, contacts et compte avec icônes, titres traduits et couleur de sélection.
- **Conditions et autorisations** — Les visiteurs déconnectés sont redirigés vers l’accueil.
- **Chargement** — Pas d’indicateur propre à la barre.
- **Vide** — Sans objet.
- **Erreur** — Sans objet.
- **Hors ligne** — La navigation est locale.
- **Succès** — L’onglet actif est distingué.
- **Limites** — Pas de pastilles individuelles définies sur cette barre.
- **Sources** — [_layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/_layout.tsx)

## MOB023 · Modification de l’adresse de secours

Android et iOS · `/settings/address` · **Implémenté, non prouvé en production**

- **Parcours** — Recharge rue, unité, ville, province et code postal. Modifie et valide avec le même formulaire canadien que l’inscription.
- **Conditions et autorisations** — Compte avec accès à la fiche de secours. Mettre à jour lors d’un changement de lieu.
- **Chargement** — Lecture silencieuse et envoi occupé.
- **Vide** — Sans valeur, province Québec et champs vides.
- **Erreur** — Échec de lecture silencieux. Erreurs locales ou API avant retour.
- **Hors ligne** — La saisie est locale, la mise à jour exige le réseau.
- **Succès** — Le profil est rechargé puis retour à l’écran précédent.
- **Limites** — Un préremplissage absent ne prouve pas que la fiche précédente est vide.
- **Sources** — [address.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/address.tsx) · [AddressForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/AddressForm.tsx) · [address.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/address.ts)

## MOB024 · Consultation de l’avis et renouvellement

Android et iOS · `/settings/notice` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche l’avis localisé et sa version. Si le profil indique une nouvelle acceptation requise, la case et le bouton réapparaissent.
- **Conditions et autorisations** — L’avis déjà accepté est présenté en lecture seule.
- **Chargement** — Indicateur de chargement pendant la requête.
- **Vide** — Sans avis disponible, propose de réessayer.
- **Erreur** — Erreur de lecture ou de confirmation traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Actualisation du profil après acceptation, sur la même page.
- **Limites** — Sans profil chargé, la demande d’acceptation n’est pas présentée.
- **Sources** — [notice.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/notice.tsx) · [E911NoticeView.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/E911NoticeView.tsx)

## MOB025 · Profil, forfait et rétention des lignes

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Recharge le profil à chaque retour. Affiche le forfait actif, les numéros sélectionnables et leur état de conservation, grâce, transfert ou indisponibilité. Raccourcis pour le diagnostic et le choix du numéro.
- **Conditions et autorisations** — Le choix d’un premier numéro apparaît sans ligne et avec un forfait admissible.
- **Chargement** — Actualisation sans indicateur global.
- **Vide** — Sans profil, les cartes de forfait et de consommation sont masquées.
- **Erreur** — Échec d’actualisation non signalé directement ici.
- **Hors ligne** — Un profil précédemment chargé peut rester visible.
- **Succès** — Consultation du statut de chaque numéro et de la version de l’application.
- **Limites** — Aucune opération de portage depuis cette carte.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/session.tsx) · [phoneReadiness.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/phoneReadiness.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## MOB026 · Suivi mensuel des quotas

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Barres des minutes sortantes, entrantes, segments, MMS sortants et minutes entre membres. Retient l’alerte la plus élevée des barres visibles.
- **Conditions et autorisations** — Seuil d’avertissement à 80 %, plafond à 100 %. Limites serveur prioritaires, bonus et barème de secours si absentes.
- **Chargement** — Lecture avec le profil.
- **Vide** — Limites nulles ou non positives et valeurs manquantes omises.
- **Erreur** — Pas d’erreur spécifique à la jauge.
- **Hors ligne** — Dernier profil connu.
- **Succès** — Valeurs utilisées et plafonds localisés, alerte correspondante.
- **Limites** — Les barres ne remplacent pas l’autorisation du serveur.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [usage.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/usage.ts) · [usage.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/usage.ts) · [UsageBar.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/UsageBar.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## MOB027 · Catalogue d’achats intégrés

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche les prix localisés fournis par la boutique, les droits et les périodes mensuelles ou annuelles des forfaits admissibles. Liens vers conditions, confidentialité et avis de renouvellement propre à la plateforme.
- **Conditions et autorisations** — Mode achat intégré uniquement. Exclut Affaires, les forfaits de rang égal ou inférieur et les abonnements gérés par un autre canal pour les montées de gamme.
- **Chargement** — Indicateur pendant l’interrogation du magasin.
- **Vide** — Aucune offre disponible signalée sur Gratuit. En mode compagnon le bloc disparaît.
- **Erreur** — Magasin indisponible signalé si aucune gestion possible.
- **Hors ligne** — Impossible de récupérer les nouvelles offres.
- **Succès** — Les produits effectivement retournés deviennent sélectionnables.
- **Limites** — La configuration du catalogue ne prouve pas sa disponibilité commerciale.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [StorePlans.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/StorePlans.tsx) · [storeMode.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/storeMode.ts) · [purchases.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/purchases.ts) · [iap.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/iap.ts)

## MOB028 · Achat et validation d’abonnement

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — L’action ouvre le magasin natif. Un achat validé est transmis au serveur avant finalisation ou accusé de réception.
- **Conditions et autorisations** — Paiement auprès du magasin et validation de propriété. Un achat en attente ne confère pas de droit.
- **Chargement** — Boutons occupés et avis pendant la vérification.
- **Vide** — Aucun produit si le magasin ne le fournit pas.
- **Erreur** — Achat annulé, déjà détenu, lié ailleurs, indisponible, vérification différée ou échec traités selon le retour.
- **Hors ligne** — Une panne réseau permet une vérification ultérieure sans finalisation prématurée.
- **Succès** — Vérification du droit puis actualisation du profil.
- **Limites** — Aucun paiement ni essai de facturation réalisé.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [StorePlans.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/StorePlans.tsx) · [purchases.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/purchases.ts) · [iap.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/iap.ts)

## MOB029 · Option Sans pub

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Offre facultative distincte et indication de droit actif si l’option figure sur le compte.
- **Conditions et autorisations** — Absente si le forfait est déjà sans annonces, si l’option est détenue ou si le magasin ne la fournit pas.
- **Chargement** — Lecture des produits du magasin.
- **Vide** — Sans offre, aucune commande d’achat.
- **Erreur** — Même traitement que l’abonnement.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Le droit vérifié empêche le chargement d’annonces.
- **Limites** — Le tarif affiché dépend de la boutique.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [addons.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/addons.ts) · [StorePlans.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/StorePlans.tsx) · [purchases.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/purchases.ts)

## MOB030 · Restaurer et gérer les abonnements

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Restaurer interroge les droits détenus et les soumet à vérification. Gérer ouvre le canal de souscription.
- **Conditions et autorisations** — Restauration si boutique disponible. Gestion uniquement si forfait ou option provient de cette plateforme.
- **Chargement** — Vérification et messages de progression.
- **Vide** — Restauration sans droit traitée selon le résultat du magasin.
- **Erreur** — Message traduit du magasin ou de vérification.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Récupération des droits confirmés ou ouverture de la gestion externe.
- **Limites** — La suppression du compte ne constitue pas une résiliation en boutique.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [StorePlans.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/StorePlans.tsx) · [purchases.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/purchases.ts) · [iap.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/iap.ts)

## MOB031 · Récompense de dix minutes

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Bouton vidéo facultatif. Après événement de récompense du SDK, demande une bonification de dix minutes et recharge le profil.
- **Conditions et autorisations** — Écran actif, appel inactif, terminé ou échoué, SDK autorisé et aucun droit sans publicité.
- **Chargement** — Bouton désactivé jusqu’au chargement, occupé pendant le visionnement.
- **Vide** — Sans SDK prêt ou hors conditions, la zone est masquée.
- **Erreur** — Échec signalé ou disponibilité prochaine si réponse 501.
- **Hors ligne** — La validation nécessite le serveur.
- **Succès** — Avis de récompense après confirmation.
- **Limites** — Aucun visionnement, crédit ni revenu vérifié.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/Ads.tsx) · [ads.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/ads.ts) · [adPlacement.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/adPlacement.ts)

## MOB032 · Crédit international

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Montre le solde du compte en dollars canadiens et un texte explicatif.
- **Conditions et autorisations** — Profil chargé, sans recharge de crédit vendue dans cette vue.
- **Chargement** — Avec le profil.
- **Vide** — Crédit absent ramené à zéro.
- **Erreur** — Pas d’erreur propre au solde.
- **Hors ligne** — Dernière valeur connue.
- **Succès** — Solde localisé visible.
- **Limites** — Aucune estimation de coût pour une destination depuis cette carte.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [storeMode.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/storeMode.ts)

## MOB033 · Langue du compte

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Sélecteur français ou anglais, mémorisation locale puis mise à jour de la préférence distante.
- **Conditions et autorisations** — Choix fr-CA ou en-CA.
- **Chargement** — Pas d’indicateur dédié sur les options.
- **Vide** — Pas de troisième langue.
- **Erreur** — Échec de synchronisation du profil ignoré après choix local.
- **Hors ligne** — La préférence locale peut changer même hors ligne.
- **Succès** — Tous les libellés dépendants changent de langue.
- **Limites** — Le profil distant peut conserver l’ancienne valeur.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [index.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/i18n/index.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB034 · Accès aux réglages

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvre renvoi et ne pas déranger avec résumés, blocages, adresse et avis 9-1-1, confidentialité, IA, entreprise, réunions et parrainage.
- **Conditions et autorisations** — Les écrans cibles vérifient les droits séparément.
- **Chargement** — Sans objet.
- **Vide** — Sans objet.
- **Erreur** — Sans objet.
- **Hors ligne** — Navigation locale, données distantes selon la fiche.
- **Succès** — Le réglage choisi est ouvert.
- **Limites** — Le menu n’atteste pas l’admissibilité au service.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts)

## MOB035 · Export personnel

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Demande les données et transmet une sérialisation JSON à la feuille de partage avec titre daté.
- **Conditions et autorisations** — Session authentifiée et décision de partage système.
- **Chargement** — Pas d’indicateur propre à la ligne.
- **Vide** — Pas de résultat vide spécifique.
- **Erreur** — Erreur traduite de l’API ou du partage.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Avis de lancement et feuille de partage.
- **Limites** — L’avis précède le choix du destinataire et ne confirme aucune transmission.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB036 · Soutien et plaintes

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Deux actions ouvrent dans le navigateur le soutien de la langue active et le recours à la CPRST.
- **Conditions et autorisations** — Navigateur système disponible.
- **Chargement** — Ouverture déléguée au système.
- **Vide** — Sans objet.
- **Erreur** — Pas de reprise explicite lors d’un échec d’ouverture.
- **Hors ligne** — Les pages nécessitent le réseau.
- **Succès** — Navigation vers la ressource choisie.
- **Limites** — Aucun dossier de soutien ou de plainte déposé dans ce parcours.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app.config.ts)

## MOB037 · Sortie de session

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — L’action retire l’inscription vocale puis demande la fin de session et le retour à l’accueil.
- **Conditions et autorisations** — Action de compte volontaire.
- **Chargement** — Pas d’indicateur dédié à la ligne.
- **Vide** — Sans objet.
- **Erreur** — Erreur de l’action traduite.
- **Hors ligne** — Le comportement dépend de la disponibilité du service de session.
- **Succès** — Retour à l’accueil si l’action réussit.
- **Limites** — Description du code uniquement. Aucune déconnexion réalisée.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/session.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB038 · Demande de suppression de compte

Android et iOS · `/account` · **Implémenté, non prouvé en production**

- **Parcours** — Une alerte permet d’annuler ou de confirmer. En présence de droits gérés par le magasin, elle signale séparément l’abonnement.
- **Conditions et autorisations** — Après confirmation, demande serveur puis retrait de l’inscription vocale et fin de session.
- **Chargement** — Pas d’indicateur propre à la ligne.
- **Vide** — Annulation sans action.
- **Erreur** — Erreur de l’action traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Retour à l’accueil après le traitement prévu.
- **Limites** — Parcours destructif non exécuté. Aucun compte ni abonnement modifié.
- **Sources** — [account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/account.tsx) · [session.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/auth/session.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [purchases.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/purchases.ts)

## MOB039 · Autorisation du carnet local

Android et iOS · `/contacts` · **Implémenté, non prouvé en production**

- **Parcours** — Lit l’autorisation puis demande l’accès sur action volontaire. Affiche le motif et explique le cas du refus.
- **Conditions et autorisations** — Accès aux contacts du téléphone, sans téléversement du carnet.
- **Chargement** — Lecture initiale de la permission puis indicateur pendant la lecture des fiches.
- **Vide** — Sans permission, seul le parcours d’autorisation est affiché.
- **Erreur** — Refus définitif signalé. Un échec de lecture peut se présenter comme une liste vide.
- **Hors ligne** — Lecture locale disponible.
- **Succès** — Liste triée par prénom, avec nom ou numéro de remplacement.
- **Limites** — L’onglet ne conserve que le premier numéro de chaque contact.
- **Sources** — [contacts.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/contacts.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/dial.ts)

## MOB040 · Rechercher, appeler ou écrire à un contact

Android et iOS · `/contacts` · **Implémenté, non prouvé en production**

- **Parcours** — Filtre local par nom ou numéro. Boutons distincts pour ouvrir le fil du numéro normalisé ou appeler directement.
- **Conditions et autorisations** — Permission accordée. Texto désactivé si le numéro ne se normalise pas.
- **Chargement** — Indicateur avant lecture.
- **Vide** — Aucun contact correspondant annoncé.
- **Erreur** — Échec de lecture assimilé à une liste vide.
- **Hors ligne** — Recherche locale, communication distante impossible.
- **Succès** — Ouverture du fil ou du service vocal.
- **Limites** — Le sélecteur du clavier propose davantage de numéros que cet onglet.
- **Sources** — [contacts.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/contacts.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/dial.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB041 · Historique et filtres d’appels

Android et iOS · `/calls` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvre les récents par défaut. Filtres tous, manqués, entrants ou sortants. Recherche par correspondant, @nom ou numéro de ligne. Affiche sens, heure, durée connue, état et étiquette de pourriel éventuelle.
- **Conditions et autorisations** — Recherche limitée aux pages reçues. Les identités techniques internes sont exclues.
- **Chargement** — Actualisation au retour et par glissement.
- **Vide** — Distingue historique vide et absence de correspondance.
- **Erreur** — Indique l’échec de mise à jour et propose de réessayer.
- **Hors ligne** — Dernières données en mémoire si disponibles.
- **Succès** — Liste filtrée et identité de ligne affichée lorsque fournie.
- **Limites** — L’absence de résultat ne couvre pas les pages non chargées.
- **Sources** — [calls.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/calls.tsx) · [recentCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/recentCalls.ts) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts)

## MOB042 · Pagination des appels

Android et iOS · `/calls` · **Implémenté, non prouvé en production**

- **Parcours** — Charge les appels plus anciens à partir du curseur. Fusionne les identifiants en ignorant les réponses tardives et arrête un curseur répétitif.
- **Conditions et autorisations** — Un curseur doit exister, sans chargement concurrent.
- **Chargement** — Indicateur spécifique aux anciens appels.
- **Vide** — Sans curseur, la commande disparaît.
- **Erreur** — Conserve la liste et le curseur pour réessayer.
- **Hors ligne** — Aucune nouvelle page.
- **Succès** — Historique étendu sans doublons.
- **Limites** — Pas de synchronisation hors ligne persistante démontrée.
- **Sources** — [calls.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/calls.tsx) · [recentCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/recentCalls.ts)

## MOB043 · Rappel, message et blocage depuis l’historique

Android et iOS · `/calls` · **Implémenté, non prouvé en production**

- **Parcours** — Toucher une entrée valide rappelle via la ligne d’origine. La bulle ouvre un fil avec le numéro local. Un appui long ou le menu propose le blocage admissible.
- **Conditions et autorisations** — Évite la substitution d’une ligne retirée. Numéro inconnu et urgence limitent les actions. Blocage conditionné à la liste chargée.
- **Chargement** — Lecture séparée des blocages.
- **Vide** — Aucune commande non applicable affichée.
- **Erreur** — Erreur des blocages et reprise indépendantes du journal.
- **Hors ligne** — Les actions distantes nécessitent Internet.
- **Succès** — Rappel, ouverture du fil ou nouvelle lecture des blocages.
- **Limites** — Pas de rappel automatique des appels manqués.
- **Sources** — [calls.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/calls.tsx) · [recentCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/recentCalls.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [blocks.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/blocks.ts)

## MOB044 · Bascule entre récents et clavier

Android et iOS · `/calls` · **Implémenté, non prouvé en production**

- **Parcours** — Sélecteur des deux vues et accès aux identifiants @nom. Le clavier est identique à celui de l’onglet dédié.
- **Conditions et autorisations** — Bannière uniquement dans les récents si la distribution et le forfait le permettent, écran actif, appel inactif, terminé ou échoué.
- **Chargement** — La bannière attend l’initialisation du SDK.
- **Vide** — Rien si annonce non disponible.
- **Erreur** — L’erreur de publicité est isolée de la navigation.
- **Hors ligne** — Changement de vue local.
- **Succès** — Le clavier remplace le journal et masque la bannière.
- **Limites** — Aucune mesure de diffusion publicitaire dans ce relevé.
- **Sources** — [calls.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/calls.tsx) · [PhoneKeypad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/PhoneKeypad.tsx) · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/Ads.tsx) · [adPlacement.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/adPlacement.ts)

## MOB045 · Composition sur pavé dédié

Android et iOS · `/dialer` · **Implémenté, non prouvé en production**

- **Parcours** — Clavier à 12 touches avec lettres, étoile et dièse. Appui long sur zéro pour +, correction ou effacement prolongé, numéro formaté et bouton d’appel. Le préremplissage est consommé une fois. Accès séparé aux @noms.
- **Conditions et autorisations** — Clavier compact selon les dimensions. Un numéro valide est nécessaire.
- **Chargement** — Saisie locale immédiate.
- **Vide** — Conseil international et appel désactivé.
- **Erreur** — Numéro invalide signalé.
- **Hors ligne** — La saisie reste locale.
- **Succès** — Le numéro peut être composé ou corrigé.
- **Limites** — La saisie seule n’établit jamais d’appel.
- **Sources** — [dialer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/dialer.tsx) · [PhoneKeypad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/PhoneKeypad.tsx) · [DialPad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/DialPad.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/dial.ts)

## MOB046 · Sélection d’un contact à numéros multiples

Android et iOS · `/dialer` · **Implémenté, non prouvé en production**

- **Parcours** — Demande l’accès au carnet, ouvre le sélecteur système puis dédoublonne les numéros utilisables. Préremplit un numéro unique ou offre le choix.
- **Conditions et autorisations** — Permission de contacts. Les demandes devenues obsolètes sont ignorées.
- **Chargement** — Sélecteur système.
- **Vide** — Annulation sans action et message si aucun numéro utilisable.
- **Erreur** — Refus d’accès ou erreur générique.
- **Hors ligne** — Commande disponible localement.
- **Succès** — Le numéro choisi remplit le clavier.
- **Limites** — Le choix du contact ne compose pas automatiquement.
- **Sources** — [dialer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/dialer.tsx) · [PhoneKeypad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/PhoneKeypad.tsx) · [recentCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/recentCalls.ts)

## MOB047 · Ligne sortante et autorisation d’appel

Android et iOS · `/dialer` · **Implémenté, non prouvé en production**

- **Parcours** — Montre la ligne active. Une fenêtre de sélection s’ouvre si plusieurs lignes existent ou si le choix précédent a disparu.
- **Conditions et autorisations** — Adresse et avis de secours pour les appels ordinaires. Les urgences et les @noms n’imposent pas d’identifiant de ligne. Les droits définitifs restent contrôlés par l’API.
- **Chargement** — Affichage d’après le profil actuel.
- **Vide** — Sans ligne, aucune ligne n’est inventée.
- **Erreur** — Alerte de configuration ou de ligne retirée, choix explicite en cas d’ambiguïté.
- **Hors ligne** — Le profil peut être ancien. Aucun appel distant.
- **Succès** — La ligne choisie est transmise au service vocal s’il y a lieu.
- **Limites** — L’identité réellement présentée au réseau doit être contrôlée sur appareil.
- **Sources** — [dialer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/dialer.tsx) · [PhoneKeypad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/PhoneKeypad.tsx) · [recentCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/recentCalls.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts)

## MOB048 · Devis national et international

Android et iOS · `/dialer` · **Implémenté, non prouvé en production**

- **Parcours** — Après 400 ms, demande le tarif de la destination. National, affiche les minutes consommées et le plafond connu. International, pays si connu, prix par minute, crédit et durée disponibles ou raison du blocage.
- **Conditions et autorisations** — Le devis ne concerne que la destination courante, hors urgence. Tarifs internationaux explicitement indicatifs.
- **Chargement** — Texte de chargement puis devis remplacé si la destination change.
- **Vide** — Sans destination reconnue ou limite nationale exploitable, les données absentes sont omises.
- **Erreur** — Avertissement avec reprise possible.
- **Hors ligne** — Impossible d’obtenir un devis récent.
- **Succès** — Le montant est localisé en dollars canadiens.
- **Limites** — Une estimation ne vaut pas garantie de prix ni permission d’appel.
- **Sources** — [dialer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/dialer.tsx) · [PhoneKeypad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/PhoneKeypad.tsx) · [rates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/rates.ts) · [rates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/rates.ts)

## MOB049 · Traitement du 9-1-1 au clavier

Android et iOS · `/dialer` · **Implémenté, non prouvé en production**

- **Parcours** — Reconnaît la destination de secours et affiche un avertissement. Le parcours de composition ne dépend ni du crédit, ni du devis, ni du choix de ligne ou du carnet.
- **Conditions et autorisations** — Service VoIP et accès réseau nécessaires au service de l’application.
- **Chargement** — Pas d’attente de devis.
- **Vide** — Sans objet.
- **Erreur** — Une indisponibilité du service vocal peut empêcher la connexion.
- **Hors ligne** — La reconnaissance locale ne fournit pas de service vocal hors ligne.
- **Succès** — Le code prévoit la transmission sans ligne imposée.
- **Limites** — Aucun appel d’urgence effectué. Routage effectif non attesté.
- **Sources** — [dialer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/dialer.tsx) · [PhoneKeypad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/PhoneKeypad.tsx) · [EmergencyBanner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/EmergencyBanner.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB050 · Réception et choix de répondre

Android et iOS · `/call` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche le correspondant et l’état entrant dans une fenêtre plein écran. Les commandes permettent d’accepter ou de refuser l’invitation.
- **Conditions et autorisations** — Inscription vocale, permissions audio et SDK natif. Interface système possible en complément.
- **Chargement** — État entrant pendant la présentation.
- **Vide** — Sans invitation, aucune acceptation effective.
- **Erreur** — Invitation annulée ou refusée aboutit à une fin d’appel.
- **Hors ligne** — Réception dépendante de la connexion.
- **Succès** — L’appel accepté est lié à la session voix.
- **Limites** — Aucun refus par texto ou rappel différé intégré à cette vue.
- **Sources** — [call.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/call.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app.config.ts)

## MOB051 · Appel sortant et suivi de la ligne

Android et iOS · `/call` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche connexion, sonnerie, communication, reconnexion, échec ou fin, avec durée une fois connecté. Ligne et quota connus uniquement dans les cas admissibles.
- **Conditions et autorisations** — Aucune estimation de ligne pour une invitation ambiguë. Les urgences remplacent ces détails par l’avis de secours.
- **Chargement** — L’état de connexion accompagne la demande du jeton.
- **Vide** — Sans correspondant, zone d’identité vide.
- **Erreur** — État échoué et texte spécifique si SDK absent.
- **Hors ligne** — La tentative peut échouer ou entrer en reconnexion.
- **Succès** — Suivi de l’appel et durée écoulée.
- **Limites** — Le solde connu ne constitue pas un décompte en temps réel.
- **Sources** — [call.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/call.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [callDetail.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callDetail.ts)

## MOB052 · Couper et rétablir le microphone

Android et iOS · `/call` · **Implémenté, non prouvé en production**

- **Parcours** — Active ou désactive le microphone de l’appel actif et met à jour le libellé.
- **Conditions et autorisations** — Communication établie ou en reconnexion, microphone accessible.
- **Chargement** — Pas de progression propre au bouton.
- **Vide** — Aucune action si la session voix manque.
- **Erreur** — Pas de message propre au bouton en cas de refus du SDK.
- **Hors ligne** — Action liée à l’appel en cours.
- **Succès** — L’état muet est reflété après commande.
- **Limites** — Aucun test audio bidirectionnel ici.
- **Sources** — [call.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/call.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB053 · Sortie haut-parleur ou écouteur

Android et iOS · `/call` · **Implémenté, non prouvé en production**

- **Parcours** — Cherche la sortie sonore correspondante. Sous iOS, peut ouvrir le sélecteur système si la sortie voulue manque.
- **Conditions et autorisations** — Session et dispositif audio disponibles.
- **Chargement** — Pas d’indicateur distinct.
- **Vide** — Sans sortie adéquate, aucune sélection forcée.
- **Erreur** — Pas d’erreur détaillée dans l’écran.
- **Hors ligne** — Commande locale du dispositif audio.
- **Succès** — Le contrôle montre le choix effectué.
- **Limites** — Le routage Bluetooth dépend des dispositifs et du système.
- **Sources** — [call.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/call.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB054 · Mise en attente et reprise

Android et iOS · `/call` · **Implémenté, non prouvé en production**

- **Parcours** — Suspend ou reprend la communication existante et inverse l’action proposée.
- **Conditions et autorisations** — Session vocale active.
- **Chargement** — Pas de chargement dédié.
- **Vide** — Sans appel, la commande ne fait rien.
- **Erreur** — Aucune alerte dédiée en cas d’échec du SDK.
- **Hors ligne** — Dépend de la connexion en cours.
- **Succès** — Indication d’attente ou de reprise.
- **Limites** — Pas de fusion de conférence, de bascule entre deux appels ou de transfert manuel ici.
- **Sources** — [call.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/call.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB055 · Tonalités en communication

Android et iOS · `/call` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvre le pavé en communication, affiche la séquence saisie et transmet chiffres, étoile ou dièse. Possibilité de masquer le pavé.
- **Conditions et autorisations** — Appel actif. Le service rejette les caractères hors DTMF.
- **Chargement** — Sans objet.
- **Vide** — Séquence initialement vide.
- **Erreur** — Aucune confirmation du système distant.
- **Hors ligne** — Le pavé local ne garantit pas la réception distante.
- **Succès** — Retour aux commandes après fermeture du pavé.
- **Limites** — Aucun essai réel auprès d’un serveur vocal.
- **Sources** — [call.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/call.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [DialPad.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/DialPad.tsx)

## MOB056 · Raccrocher et fermer

Android et iOS · `/call` · **Implémenté, non prouvé en production**

- **Parcours** — Le bouton termine l’appel ou refuse une invitation restante. En fin ou en échec, il permet de fermer la vue.
- **Conditions et autorisations** — Selon l’état courant du service.
- **Chargement** — Le gestionnaire attend la fin de la commande.
- **Vide** — Retour possible lorsque le service redevient inactif.
- **Erreur** — Une erreur de déconnexion peut être absorbée par le service.
- **Hors ligne** — La libération locale ne prouve pas la clôture côté opérateur.
- **Succès** — Retour à la navigation.
- **Limites** — Aucune communication réelle manipulée.
- **Sources** — [call.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/call.tsx) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB057 · Choix et consultation de l’identifiant permanent

Android et iOS · `/settings/handle` · **Implémenté, non prouvé en production**

- **Parcours** — Le visiteur est renvoyé à l’accueil. Le membre voit son @nom ou peut le choisir après avertissement et confirmation. L’écran affiche des indications de partage.
- **Conditions et autorisations** — De 3 à 20 caractères après @, lettres latines minuscules ou chiffres, points et tirets bas internes sans paire consécutive. Noms réservés exclus.
- **Chargement** — Indicateur de lecture, action bloquée durant attribution.
- **Vide** — Sans identifiant, affiche le formulaire.
- **Erreur** — Nouvel essai pour la lecture, validation locale, erreur serveur et relecture si déjà défini.
- **Hors ligne** — Vérification de format locale, attribution impossible.
- **Succès** — Le @nom retourné remplace le formulaire.
- **Limites** — L’identifiant confirmé n’est pas modifiable dans cette vue.
- **Sources** — [handle.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/handle.tsx) · [handles.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/handles.ts) · [useAsync.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAsync.ts)

## MOB058 · Joindre un membre par @nom

Android et iOS · `/settings/handle` · **Implémenté, non prouvé en production**

- **Parcours** — Normalisation du destinataire puis choix entre appel et nouveau message.
- **Conditions et autorisations** — Identifiant propre déjà défini. Interdit de se choisir soi-même. Destination valide requise.
- **Chargement** — Aucune recherche en arrière-plan du destinataire.
- **Vide** — Champ vide, actions inactives.
- **Erreur** — Erreur locale de format ou d’auto-destination.
- **Hors ligne** — Le fil peut s’ouvrir, aucun acheminement distant.
- **Succès** — Le service vocal ou le fil est ouvert sans numéro téléphonique.
- **Limites** — Une syntaxe valide ne prouve pas l’existence du membre.
- **Sources** — [handle.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/handle.tsx) · [handles.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/handles.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts)

## MOB059 · Répertoire des numéros bloqués

Android et iOS · `/settings/blocked` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche chaque numéro et sa note facultative. Une action individuelle permet de débloquer puis de relire la liste.
- **Conditions et autorisations** — Compte authentifié. Les textos bloqués sont ignorés sans notification.
- **Chargement** — Lecture asynchrone, indicateur sur la ligne retirée.
- **Vide** — Message explicite si liste vide.
- **Erreur** — Erreurs de lecture et d’action distinctes.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Avis de confirmation et liste rechargée.
- **Limites** — Le filtrage réel dépend aussi du serveur.
- **Sources** — [blocked.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/blocked.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts) · [useAsync.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAsync.ts)

## MOB060 · Ajouter un blocage

Android et iOS · `/settings/blocked` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir un numéro et une note de 80 caractères au plus puis choisir Bloquer.
- **Conditions et autorisations** — Numéro pris en charge, hors secours. Pas de blocage d’un @nom depuis ce formulaire.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Action désactivée sans numéro.
- **Erreur** — Erreur spécifique pour urgence, validation ou refus serveur.
- **Hors ligne** — Format local contrôlable. Ajout impossible.
- **Succès** — Champs vidés et liste rechargée.
- **Limites** — Aucun blocage réel exécuté dans ce relevé.
- **Sources** — [blocked.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/blocked.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB061 · Traitement des appels bloqués

Android et iOS · `/settings/blocked` · **Implémenté, non prouvé en production**

- **Parcours** — Choix immédiat entre rejet et acheminement à la boîte vocale.
- **Conditions et autorisations** — Paramètre du compte. L’urgence est exclue.
- **Chargement** — Mise à jour distante puis lecture du profil.
- **Vide** — Valeur de repli en l’absence de réglage.
- **Erreur** — Erreur de l’API traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Le profil restitue le comportement choisi.
- **Limites** — À vérifier avec les priorités de routage.
- **Sources** — [blocked.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/blocked.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB062 · Activation ou arrêt du renvoi

Android et iOS · `/settings/forwarding` · **Implémenté, non prouvé en production**

- **Parcours** — Choix jamais, toujours ou sans réponse. Renseigne la destination pour un mode actif et enregistre.
- **Conditions et autorisations** — Forfait avec droit de renvoi, notamment Premium et Affaires. Désactivation accessible sans droit. Destinations Canada ou États-Unis. Minutes déduites des sortantes.
- **Chargement** — Prérempli par le profil, bouton occupé pendant l’envoi.
- **Vide** — Sans réglage, mode désactivé et destination vide.
- **Erreur** — Validation de destination côté API et texte traduit en cas de rejet.
- **Hors ligne** — Le choix reste local jusqu’à enregistrement en ligne.
- **Succès** — Profil actualisé et avis enregistré.
- **Limites** — Le réglage seul ne démontre pas le renvoi téléphonique réel.
- **Sources** — [forwarding.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/forwarding.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts)

## MOB063 · Délai de renvoi sans réponse

Android et iOS · `/settings/forwarding` · **Implémenté, non prouvé en production**

- **Parcours** — Les boutons moins et plus modifient le délai avant renvoi.
- **Conditions et autorisations** — Mode sans réponse uniquement. Valeur initiale 20 secondes, de 5 à 60 par pas de 5.
- **Chargement** — Changement immédiat puis sauvegarde partagée.
- **Vide** — Valeur par défaut si absente.
- **Erreur** — Les extrêmes sont bornés, erreur API à l’envoi.
- **Hors ligne** — Ajustement local uniquement.
- **Succès** — Le délai est transmis avec la destination.
- **Limites** — Pas de délais différents par jour ou correspondant.
- **Sources** — [forwarding.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/forwarding.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## MOB064 · Ne pas déranger permanent

Android et iOS · `/settings/dnd` · **Implémenté, non prouvé en production**

- **Parcours** — Active ou désactive le mode puis enregistre. Sans horaire, les appels vont directement à la boîte vocale.
- **Conditions et autorisations** — Les appels au 9-1-1 restent disponibles.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Désactivé en l’absence de réglage.
- **Erreur** — Erreur de l’API traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Profil actualisé et avis de sauvegarde.
- **Limites** — La réception réelle en silencieux n’a pas été testée.
- **Sources** — [dnd.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/dnd.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts)

## MOB065 · Plages horaires de silence

Android et iOS · `/settings/dnd` · **Implémenté, non prouvé en production**

- **Parcours** — Choisit le mode planifié, les jours et les heures de début et de fin. Les formats 0730, 7h30 et 07:30 sont normalisés.
- **Conditions et autorisations** — Au départ 22 h à 7 h tous les jours. Au moins un jour, heures valides et distinctes. Sélecteur de planification désactivé si le mode général est éteint.
- **Chargement** — Reprend l’horaire simple du profil puis enregistre sur action.
- **Vide** — Le formulaire utilise ses valeurs par défaut sans horaire simple.
- **Erreur** — Avertit des horaires complexes et refuse les heures invalides.
- **Hors ligne** — Saisie locale, sauvegarde distante.
- **Succès** — Enregistre la même plage pour chaque jour choisi.
- **Limites** — Un horaire complexe ne peut être reproduit intégralement par ce formulaire.
- **Sources** — [dnd.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/dnd.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/callControls.ts)

## MOB066 · Consentement aux annonces personnalisées

Android et iOS · `/settings/privacy` · **Implémenté, non prouvé en production**

- **Parcours** — Charge les choix et synchronise la préférence locale sans provoquer de demande de suivi à l’ouverture. Un changement volontaire est envoyé avec version 2026-10 et source mobile.
- **Conditions et autorisations** — Personnalisation sous consentement distinct et conditions du SDK publicitaire. Sous iOS, permission de suivi supplémentaire.
- **Chargement** — Interrupteur bloqué pendant la lecture initiale.
- **Vide** — Désactivé si choix absent.
- **Erreur** — Une lecture impossible retire localement la personnalisation. Une erreur d’écriture rétablit le choix précédent.
- **Hors ligne** — Personnalisation désactivée en cas de lecture impossible.
- **Succès** — Avis d’enregistrement et synchronisation locale.
- **Limites** — Le consentement seul ne déclenche pas une annonce.
- **Sources** — [privacy.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/privacy.tsx) · [ads.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/ads.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB067 · Consentement aux communications commerciales

Android et iOS · `/settings/privacy` · **Implémenté, non prouvé en production**

- **Parcours** — Interrupteur indépendant pour le marketing, transmis avec version et source.
- **Conditions et autorisations** — Choix volontaire distinct de l’IA et des annonces.
- **Chargement** — Inactif durant la lecture initiale.
- **Vide** — Sans consentement retourné, valeur négative.
- **Erreur** — Annule la bascule locale lors d’un refus serveur.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Confirmation visible.
- **Limites** — Aucun message commercial envoyé pour ce relevé.
- **Sources** — [privacy.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/privacy.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB068 · Choix du fournisseur publicitaire et politique

Android et iOS · `/settings/privacy` · **Implémenté, non prouvé en production**

- **Parcours** — Deux lignes ouvrent les options de confidentialité du SDK ou la politique localisée dans le navigateur système.
- **Conditions et autorisations** — Disponibilité du SDK et de sa feuille de choix.
- **Chargement** — Gestion par le SDK ou le navigateur.
- **Vide** — Sans intégration, aucune garantie d’ouverture du panneau.
- **Erreur** — Pas d’erreur de navigation dédiée sur cette page.
- **Hors ligne** — La consultation distante exige le réseau.
- **Succès** — Accès à la ressource choisie.
- **Limites** — Vérifier sur les variantes sans services Google.
- **Sources** — [privacy.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/privacy.tsx) · [ads.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/ads.ts) · [app.config.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app.config.ts)

## MOB069 · État et budget des fonctions IA

Android et iOS · `/settings/ai` · **Implémenté, non prouvé en production**

- **Parcours** — Actualise le statut et présente résumé vocal, jusqu’à trois suggestions de réponse et détection de textos suspects. Affiche dépense du mois en dollars canadiens, bornée au plafond.
- **Conditions et autorisations** — Service configuré et budget du forfait. Les étiquettes d’appels suspects restent disponibles sans budget IA.
- **Chargement** — Indicateur de chargement pendant la requête.
- **Vide** — Absence de configuration ou de budget annoncée.
- **Erreur** — Budget épuisé signalé. Un statut inaccessible peut apparaître non configuré.
- **Hors ligne** — L’état distant peut devenir inconnu.
- **Succès** — Le solde consommé et le plafond figurent à l’écran.
- **Limites** — La téléphonie de base ne dépend pas du budget IA.
- **Sources** — [ai.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/ai.tsx) · [useAiStatus.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAiStatus.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts)

## MOB070 · Consentement ou retrait de l’IA

Android et iOS · `/settings/ai` · **Implémenté, non prouvé en production**

- **Parcours** — Explique le fournisseur externe, la transmission de transcriptions ou des dix derniers textos pour les fonctions concernées et l’exclusion annoncée des codes de vérification. Interrupteur séparé.
- **Conditions et autorisations** — Choix facultatif lorsque le serveur présente le service.
- **Chargement** — L’interrupteur est bloqué pendant l’envoi.
- **Vide** — Aucun contrôle si non configuré.
- **Erreur** — Message d’erreur IA sans changement local confirmé.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Le statut partagé reflète l’autorisation ou son retrait et affiche une confirmation.
- **Limites** — Le consentement ne garantit ni un budget ni une réponse du fournisseur.
- **Sources** — [ai.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/ai.tsx) · [useAiStatus.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAiStatus.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts)

## MOB071 · Entreprises, rôles et postes

Android et iOS · `/settings/business` · **Implémenté, non prouvé en production**

- **Parcours** — Charge les entreprises et leurs postes. Affiche propriétaire, administrateur ou membre, numéro principal et poste personnel s’ils sont connus.
- **Conditions et autorisations** — Accès limité aux entreprises du compte courant.
- **Chargement** — Chargement asynchrone sans indicateur global dédié.
- **Vide** — Message sans entreprise, mention si aucun poste.
- **Erreur** — Erreur de liste traduite. Une lecture de postes en échec est remplacée par une liste vide.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Une fiche par entreprise accessible.
- **Limites** — Un poste absent peut aussi résulter d’une lecture incomplète.
- **Sources** — [business.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/business.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/business.ts) · [useAsync.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAsync.ts)

## MOB072 · Composer pour une entreprise

Android et iOS · `/settings/business` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir un numéro externe dans la fiche de l’entreprise. Le bouton indique le nom de l’entreprise et l’afficheur suggéré se met à jour selon le numéro direct ou principal disponible. Le 9-1-1 a son propre libellé et ne reçoit jamais d’afficheur professionnel.
- **Conditions et autorisations** — Ligne professionnelle requise pour composer un numéro externe ordinaire. Adresse 9-1-1 et avis accepté requis, sauf urgence.
- **Chargement** — L’appel passe au service vocal.
- **Vide** — Saisie vide, bouton désactivé. Sans numéro professionnel, le champ propose de composer un poste ou un groupe.
- **Erreur** — Numéro non valide, afficheur indisponible ou adresse à confirmer signalés dans la fiche.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Demande d’appel avec identité professionnelle s’il y a lieu.
- **Limites** — L’afficheur réellement reçu reste à contrôler.
- **Sources** — [business.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/business.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/business.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB073 · Rattacher des invitations existantes

Android et iOS · `/settings/business` · **Implémenté, non prouvé en production**

- **Parcours** — Recherche les invitations correspondant au compte et accepte leur rattachement sur action volontaire.
- **Conditions et autorisations** — Invitations existantes admissibles. Cette commande n’envoie pas d’invitation.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Indique qu’aucune invitation n’a été trouvée.
- **Erreur** — Erreur de l’API traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Nombre de rattachements puis relecture des lignes.
- **Limites** — Aucun rattachement de compte réalisé.
- **Sources** — [business.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/business.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/business.ts)

## MOB074 · Portail d’administration des entreprises

Android et iOS · `/settings/business` · **Implémenté, non prouvé en production**

- **Parcours** — Une ligne ouvre le portail Web dans le navigateur.
- **Conditions et autorisations** — Les droits administratifs sont contrôlés par le portail.
- **Chargement** — Ouverture externe.
- **Vide** — Aucune administration native supplémentaire.
- **Erreur** — Pas d’erreur dédiée d’ouverture.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Le navigateur prend en charge la suite.
- **Limites** — La configuration des postes et règles de standard n’est pas native sur cet écran.
- **Sources** — [business.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/business.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/business.ts)

## MOB075 · Réunions disponibles

Android et iOS · `/settings/meetings` · **Implémenté, non prouvé en production**

- **Parcours** — Liste les réunions en cours en premier puis les autres par date. Les réunions terminées sont retirées. Les dates sont localisées.
- **Conditions et autorisations** — Accès selon les droits retournés par l’API. Réunions vidéo dans Premium et Affaires.
- **Chargement** — Aucun indicateur explicite. L’état vide attend la fin du chargement.
- **Vide** — Message si aucune réunion active ou prévue.
- **Erreur** — 503 présenté comme service indisponible, autres erreurs traduites.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Titre, état en direct, date ou absence de date.
- **Limites** — La liste ne lance pas la caméra.
- **Sources** — [meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/meetings.tsx) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/meetings.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## MOB076 · Rejoindre une réunion

Android et iOS · `/settings/meetings` · **Implémenté, non prouvé en production**

- **Parcours** — Le bouton ouvre le lien de la réunion dans le navigateur. Seul le domaine prévu en HTTPS est retenu, sinon le lien canonique est formé à partir de l’identifiant.
- **Conditions et autorisations** — Une réunion sélectionnée et un navigateur disponible.
- **Chargement** — Ouverture externe.
- **Vide** — Aucun bouton de participation sans réunion.
- **Erreur** — Pas d’erreur d’ouverture dédiée.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — La page Web de réunion prend le relais.
- **Limites** — Pas de vidéo native ou d’autorisation de caméra dans cette vue.
- **Sources** — [meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/meetings.tsx) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/meetings.ts)

## MOB077 · Gestion des réunions

Android et iOS · `/settings/meetings` · **Implémenté, non prouvé en production**

- **Parcours** — Un bouton séparé ouvre la page de gestion Web et présente une mention sur l’enregistrement.
- **Conditions et autorisations** — Droits du portail distant.
- **Chargement** — Ouverture système.
- **Vide** — Action présente même sans réunion listée.
- **Erreur** — Pas d’erreur spécifique.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Le navigateur ouvre la gestion.
- **Limites** — Aucun enregistrement ni création depuis cette vue native.
- **Sources** — [meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/meetings.tsx) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/meetings.ts)

## MOB078 · Code de parrainage et partage

Android et iOS · `/settings/referral` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche la récompense retournée, le code sélectionnable et un bouton de partage du code et du lien via la feuille système.
- **Conditions et autorisations** — Profil de parrainage chargé. Récompense pour les deux parties après le premier mois payé selon le texte.
- **Chargement** — Lecture sans indicateur spécifique.
- **Vide** — Sans données, carte non affichée.
- **Erreur** — Erreur de lecture traduite, partage délégué au système.
- **Hors ligne** — Le chargement initial exige le réseau.
- **Succès** — Le système présente le choix de partage.
- **Limites** — Aucun partage envoyé. Le choix d’un contact demeure externe.
- **Sources** — [referral.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/referral.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB079 · Suivi des filleuls

Android et iOS · `/settings/referral` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche une ligne datée pour chaque invitation avec état en attente du premier paiement, récompensé ou non admissible. Statut du parrain éventuel séparé.
- **Conditions et autorisations** — Données de parrainage du compte.
- **Chargement** — Chargé avec le code.
- **Vide** — État explicite sans filleul.
- **Erreur** — Erreur de l’API traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Les dates et états sont localisés.
- **Limites** — Le suivi n’établit pas le paiement effectif.
- **Sources** — [referral.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/referral.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB080 · Enregistrer un code reçu

Android et iOS · `/settings/referral` · **Implémenté, non prouvé en production**

- **Parcours** — Le champ convertit en majuscules. La commande applique le code puis relit les données.
- **Conditions et autorisations** — 6 à 16 caractères dans la vue. Un code par compte, dans les 30 jours de l’inscription et avant le premier forfait payé. Pas de récompense si même appareil ou même carte.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Bouton non disponible sous six caractères. Formulaire remplacé si un parrain existe.
- **Erreur** — Erreur de l’API traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Confirmation puis indication de la condition de paiement.
- **Limites** — L’enregistrement seul ne déclenche pas la récompense.
- **Sources** — [referral.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/referral.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB081 · Boîte de réception

Android et iOS · `/messages` · **Implémenté, non prouvé en production**

- **Parcours** — Recharge les conversations au retour ou par glissement. Chaque ligne contient correspondant, sens, extrait, heure, numéro local et étiquette de pourriel si disponible. Raccourcis pour composer, gérer le @nom et voir l’activité.
- **Conditions et autorisations** — Les réponses tardives d’un écran précédent sont ignorées.
- **Chargement** — Indicateur de rafraîchissement.
- **Vide** — Message spécifique quand il n’existe aucun fil.
- **Erreur** — Texte traduit avec bouton de reprise.
- **Hors ligne** — La dernière liste en mémoire peut rester visible.
- **Succès** — Ouverture du fil avec le correspondant et la ligne qui lui appartient.
- **Limites** — La liste vient du serveur, sans preuve de synchronisation continue.
- **Sources** — [messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/messages.tsx) · [inbox.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inbox.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts)

## MOB082 · Recherche et surbrillance des extraits

Android et iOS · `/messages` · **Implémenté, non prouvé en production**

- **Parcours** — Cherche dans le correspondant, la ligne et le dernier extrait. Ignore la casse, les accents et certains séparateurs de numéro. Met en relief la première occurrence. Une croix efface la recherche.
- **Conditions et autorisations** — Uniquement les aperçus chargés.
- **Chargement** — Filtrage local immédiat.
- **Vide** — Aucun résultat avec commande pour tout réafficher.
- **Erreur** — Pas de requête supplémentaire.
- **Hors ligne** — Utilisable sur les extraits disponibles.
- **Succès** — Affiche les résultats filtrés sans modifier les messages.
- **Limites** — Ce filtre ne cherche pas dans tous les messages historiques.
- **Sources** — [messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/messages.tsx) · [inbox.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inbox.ts)

## MOB083 · Fils à traiter et filtre par ligne

Android et iOS · `/messages` · **Implémenté, non prouvé en production**

- **Parcours** — Choix entre tous et à répondre avec compteurs, puis sélection d’une ligne ou de toutes les lignes. La commande de retour à tout retire aussi les autres filtres.
- **Conditions et autorisations** — Le dernier message reçu classe le fil parmi les réponses possibles.
- **Chargement** — Calcul local.
- **Vide** — Sans correspondance, propose de tout réafficher.
- **Erreur** — Pas d’erreur spécifique.
- **Hors ligne** — Commande disponible localement.
- **Succès** — Les compteurs reflètent les données filtrées.
- **Limites** — Le sens du dernier message ne prouve pas qu’il est non lu.
- **Sources** — [messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/messages.tsx) · [inbox.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inbox.ts)

## MOB084 · Bannière de la boîte de réception

Android et iOS · `/messages` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche une bannière adaptative sous réserve de disponibilité du SDK et des préférences d’annonces.
- **Conditions et autorisations** — Écran actif, statut vocal inactif, terminé ou échoué. Exclut les comptes sans publicité et les distributions qui la désactivent.
- **Chargement** — La zone attend l’initialisation des annonces.
- **Vide** — Aucune bannière si SDK indisponible.
- **Erreur** — Le conteneur d’erreur retire l’annonce en échec.
- **Hors ligne** — La lecture des extraits ne doit pas dépendre du réseau publicitaire.
- **Succès** — Bannière possible sans changer de fil.
- **Limites** — La présence d’une unité de test ne prouve aucun revenu.
- **Sources** — [messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/messages.tsx) · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/Ads.tsx) · [ads.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/ads.ts) · [adPlacement.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/adPlacement.ts)

## MOB085 · Activité regroupée

Android et iOS · `/activity` · **Implémenté, non prouvé en production**

- **Parcours** — Récupère en parallèle les derniers extraits, les appels entrants manqués hors urgence et les messages vocaux. Classe les éléments par date. Actualisation au retour ou par glissement.
- **Conditions et autorisations** — Session requise. Pas de chargement du son pour constituer la vue.
- **Chargement** — Indicateur pendant les trois requêtes.
- **Vide** — Mention explicite si la liste complète est vide.
- **Erreur** — Une source en erreur donne un avis de résultat partiel. Les autres restent affichables.
- **Hors ligne** — En cas d’échec général, vue partielle sans données nouvelles.
- **Succès** — Chaque ligne indique le canal et les informations disponibles.
- **Limites** — Il s’agit seulement des données récentes renvoyées par chaque source.
- **Sources** — [activity.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/activity.tsx) · [activity.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/activity.ts) · [inbox.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inbox.ts)

## MOB086 · Recherche et suivis prioritaires

Android et iOS · `/activity` · **Implémenté, non prouvé en production**

- **Parcours** — Recherche locale dans les données reçues. Une case limite aux conversations dont le dernier message est entrant, aux messages vocaux non écoutés et aux appels manqués sans rappel abouti plus récent sur la même ligne.
- **Conditions et autorisations** — La comparaison d’appels tient compte de la ligne et du correspondant.
- **Chargement** — Local, sans délai distant.
- **Vide** — Aucun élément pour ces critères.
- **Erreur** — La vue reste signalée partielle si une source manque.
- **Hors ligne** — Peut filtrer les données déjà disponibles.
- **Succès** — La case revient à la liste complète quand elle est décochée.
- **Limites** — Aucun état de lecture des textos ni tâche persistante n’est déduit.
- **Sources** — [activity.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/activity.tsx) · [activity.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/activity.ts)

## MOB087 · Agir sur un élément récent

Android et iOS · `/activity` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvre le fil concerné ou le message vocal sélectionné. Pour un appel manqué, propose un message, un rappel ou l’annulation selon les actions disponibles.
- **Conditions et autorisations** — Correspondant valide, ligne encore utilisable et aucune urgence pour le rappel.
- **Chargement** — Action immédiate ou alerte de choix.
- **Vide** — Les commandes non admissibles sont omises.
- **Erreur** — L’action choisie suit les erreurs de sa destination.
- **Hors ligne** — Navigation locale possible, communication distante impossible.
- **Succès** — Ouverture ou appel demandé explicitement.
- **Limites** — Aucun rappel ni message automatique.
- **Sources** — [activity.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/activity.tsx) · [activity.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/activity.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB088 · Historique d’un correspondant sur une ligne

Android et iOS · `/activity` · **Implémenté, non prouvé en production**

- **Parcours** — À partir du fil, combine les messages et appels de la paire exacte. Affiche direction, durée, photo, échec, aperçu et date selon le cas. Recherche locale.
- **Conditions et autorisations** — Ligne utilisable et correspondant valides. Sinon retour aux messages. Pas de boîte vocale dans cette vue.
- **Chargement** — Deux lectures parallèles au retour et à l’actualisation.
- **Vide** — Aucun historique pour cette paire.
- **Erreur** — Avis si messages ou appels ne sont pas tous disponibles.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Chronologie ciblée en lecture seule.
- **Limites** — Historique limité aux pages chargées et aux appels hors urgence admissibles.
- **Sources** — [activity.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/activity.tsx) · [activity.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/activity.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts)

## MOB089 · Nouvelle conversation et destinataire

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — La valeur new ouvre la saisie. Accepte un numéro nord-américain normalisable ou un @nom valide. Un lien mal formé renvoie aux messages et le visiteur à l’accueil.
- **Conditions et autorisations** — Les envois vers le réseau public sont soumis aux règles Canada et États-Unis. Un fil international historique peut rester consultable en lecture seule.
- **Chargement** — Le @nom du compte est recherché pour les échanges internes.
- **Vide** — Aucun envoi tant que le destinataire ou l’expéditeur est invalide.
- **Erreur** — Format non accepté, erreur de chargement ou propre identifiant signalé.
- **Hors ligne** — La saisie seule reste possible dans la vue ouverte.
- **Succès** — Après un premier envoi réussi, le fil remplace le composeur initial.
- **Limites** — Un destinataire à la fois, aucun groupe dans cette route.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts) · [handles.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/handles.ts)

## MOB090 · Sélection d’expéditeur et protection du brouillon

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche la ligne imposée ou présente un choix si plusieurs lignes sont admissibles. Le mode interne utilise le @nom. Le changement vers un @nom retire la photo.
- **Conditions et autorisations** — Lignes actives, verrouillées, en grâce ou en portage entrant. Le changement de ligne d’un fil existant est empêché si texte ou photo sont en cours.
- **Chargement** — La liste dépend du profil.
- **Vide** — Aucune ligne active, choix nécessaire ou @nom à définir selon le mode.
- **Erreur** — Une ligne retirée est signalée au lieu d’être substituée.
- **Hors ligne** — Les brouillons en mémoire ne dépendent pas de la connexion.
- **Succès** — Le fil affiche l’identité choisie. Les brouillons signés sont conservés par expéditeur dans la vue.
- **Limites** — Le changement de compte ou de fil recrée la vue et ne conserve pas le brouillon en stockage permanent.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts) · [signature.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/signature.ts)

## MOB091 · Historique et messages antérieurs

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Demande les messages de la paire correspondant et ligne. Filtre encore les réponses dans le client. La commande des messages antérieurs utilise le curseur.
- **Conditions et autorisations** — Aucun historique combiné si la ligne est inconnue. Un lien historique précis peut être lu sans droit d’envoi.
- **Chargement** — Indicateur sur les pages antérieures, pas de progression initiale distincte.
- **Vide** — Le curseur peut rester disponible même si une page ancienne ne comporte aucune ligne correspondante.
- **Erreur** — Erreur affichée et pages tardives ignorées.
- **Hors ligne** — Aucune page supplémentaire sans réseau.
- **Succès** — Les messages plus anciens précèdent les récents sans changer la paire.
- **Limites** — L’historique d’un ancien serveur peut nécessiter plusieurs pages filtrées.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB092 · Composer et envoyer un texte

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Champ multiligne de 1 600 unités UTF-16. Le bouton envoie sur action volontaire. Une bulle locale en attente est ensuite remplacée par la réponse du serveur et les quotas sont rafraîchis pour les lignes publiques.
- **Conditions et autorisations** — Texte non blanc ou photo valide. Les échanges textuels internes par @nom sont hors quota, sous règles antiabus.
- **Chargement** — Commande verrouillée contre les doubles envois, progression indiquée.
- **Vide** — Envoi inactif si corps vide sans pièce jointe.
- **Erreur** — Erreur traduite et bulle locale marquée en échec lorsqu’elle existe.
- **Hors ligne** — Aucune file d’envoi hors ligne persistante.
- **Succès** — L’API accepte le message et son identifiant remplace l’identifiant local.
- **Limites** — L’acceptation du serveur ne garantit pas la livraison ou la lecture.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts) · [messages.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/messages.ts) · [signature.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/signature.ts)

## MOB093 · Prévision des segments et du solde

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Calcul local GSM-7 ou Unicode. Premier segment de 160 ou 70 unités, puis 153 ou 67, diminué d’une unité sur ligne sans frais pour les messages multiparties. Affiche le solde transmis et un avertissement si insuffisant.
- **Conditions et autorisations** — Estimation hors réseau MIMT pour un numéro. Les @noms donnent une indication sans déduction. Un MMS utilise aussi le compteur photo.
- **Chargement** — Mise à jour locale pendant la frappe.
- **Vide** — Aucune prévision si destinataire ou brouillon absent. Sans limites disponibles, seule l’estimation apparaît.
- **Erreur** — Aucune requête séparée de brouillon.
- **Hors ligne** — Calcul local sur le dernier profil.
- **Succès** — L’indication s’actualise sans envoyer de message.
- **Limites** — La décision de facturation reste au serveur et à l’opérateur.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [MessageEstimate.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/MessageEstimate.tsx) · [messageEstimate.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/messageEstimate.ts)

## MOB094 · Photo MMS, aperçu et retrait

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Le sélecteur d’images système prend une seule photo existante avec qualité demandée de 0,7. L’aperçu peut être retiré avant envoi. L’envoi téléverse le fichier puis référence son identifiant.
- **Conditions et autorisations** — Droit MMS obligatoire. JPEG, PNG ou GIF, au maximum 5 Mio. Pas de MMS vers @nom.
- **Chargement** — Sélection native puis progression au moment de l’envoi.
- **Vide** — L’annulation du sélecteur n’ajoute rien. Sans droit, indication du forfait.
- **Erreur** — Type ou taille refusés, erreur de sélection ou d’envoi traduite.
- **Hors ligne** — L’aperçu local peut rester accessible. Le dépôt distant est impossible.
- **Succès** — Image locale puis message accepté par l’API.
- **Limites** — Le bouton ne prend pas directement de nouvelle photo. Une seule pièce jointe native par envoi.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/media.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts) · [upload.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/upload.ts)

## MOB095 · Lecture des bulles et reprise d’échec

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche le texte, l’heure ou l’état en cours et les images dont le lien est valide. Toucher une bulle admissible en échec relance son envoi.
- **Conditions et autorisations** — Seulement échec sortant ou non livré sur la même ligne et le même destinataire. MMS avec une seule photo locale et droit encore disponible.
- **Chargement** — Verrou durant la reprise.
- **Vide** — Pas de reprise si pièce jointe manquante, ligne obsolète ou numéro incompatible.
- **Erreur** — Affiche le nouvel échec. Les liens d’image expirés ne sont pas rendus comme valides.
- **Hors ligne** — Aucune reprise sans réseau.
- **Succès** — La bulle locale est remplacée par le résultat.
- **Limites** — Une image ancienne inaccessible ne peut pas être recréée automatiquement.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/media.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts)

## MOB096 · Modifier et enregistrer une signature

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvre un éditeur modal par utilisateur, compte et expéditeur. Lit la signature dans le stockage sécurisé sous clé dérivée puis permet d’enregistrer une valeur ou de fermer.
- **Conditions et autorisations** — Texte non vide après suppression des espaces extérieurs, séquence Unicode valide et 512 octets au plus. L’enregistrement est volontaire.
- **Chargement** — Texte de chargement à la lecture puis bouton occupé durant la sauvegarde.
- **Vide** — Valeur initiale vide si aucune signature.
- **Erreur** — Lecture impossible signalée et sauvegarde indisponible. Message distinct en cas d’échec d’écriture.
- **Hors ligne** — La préférence est locale.
- **Succès** — Confirmation après écriture dans le stockage sécurisé.
- **Limites** — Aucune synchronisation entre appareils et aucune suppression par signature vide dans ce formulaire.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [SignatureButton.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/SignatureButton.tsx) · [signature.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/signature.ts) · [signature.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/signature.ts)

## MOB097 · Insérer une signature dans un brouillon

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Ajoute le texte validé avec un saut de ligne si nécessaire. Le brouillon existant est conservé et la fenêtre se ferme.
- **Conditions et autorisations** — La somme doit tenir dans 1 600 unités UTF-16. L’insertion est indépendante de la sauvegarde.
- **Chargement** — Action locale sauf pendant une sauvegarde.
- **Vide** — Insertion désactivée sans texte valide.
- **Erreur** — Dépassement de taille signalé sans tronquer le brouillon.
- **Hors ligne** — Commande disponible localement.
- **Succès** — Brouillon signé associé à la ligne d’origine.
- **Limites** — Aucun envoi automatique ni signature ajoutée sans action.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [SignatureButton.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/SignatureButton.tsx) · [signature.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/signature.ts)

## MOB098 · Réponses IA suggérées

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — Charge au plus trois propositions à partir du dernier message entrant admissible. Toucher une suggestion la place dans le champ pour modification et envoi volontaire.
- **Conditions et autorisations** — Fil existant externe, ligne vérifiée par la réponse serveur, consentement, budget et configuration actifs. Masqué pendant l’envoi.
- **Chargement** — Indicateur de génération.
- **Vide** — Aucune suggestion si la liste est vide ou si aucun dernier message admissible.
- **Erreur** — Peut masquer le service, orienter vers le consentement ou afficher une erreur IA.
- **Hors ligne** — Pas de génération distante.
- **Succès** — Le brouillon est alimenté sans envoi.
- **Limites** — Le choix d’une suggestion peut remplacer le texte en cours.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [Ai.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/Ai.tsx) · [useAiStatus.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAiStatus.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts)

## MOB099 · Appel, blocage et activité depuis le fil

Android et iOS · `/thread/[id]` · **Implémenté, non prouvé en production**

- **Parcours** — L’en-tête permet d’appeler un correspondant admissible, d’ouvrir l’activité de la paire sur ligne externe ou de gérer le blocage après confirmation.
- **Conditions et autorisations** — Hors urgence pour le blocage, numéro admissible et fil existant. L’accès à l’activité exige une ligne connue. L’appel interne requiert un @nom valide autre que le sien.
- **Chargement** — Lecture des blocages en arrière-plan.
- **Vide** — Boutons masqués si action impossible.
- **Erreur** — L’échec de lecture initiale des blocages peut être silencieux. Le résultat de la confirmation est présenté dans le fil.
- **Hors ligne** — L’activité distante et les modifications nécessitent Internet.
- **Succès** — Ouverture du parcours sélectionné ou état de blocage actualisé.
- **Limites** — Ni groupe, ni édition, ni suppression individuelle d’un texto dans cette vue.
- **Sources** — [[id].tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/thread/%5Bid%5D.tsx) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [blocks.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/blocks.ts)

## MOB100 · Liste et recherche de messages vocaux

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Actualise au retour et par glissement. Recherche par numéro, appelant ou transcription sans distinction de casse ou d’accents. Filtres tous et nouveaux avec compteurs. Accès aux réglages.
- **Conditions et autorisations** — Filtrage sur messages retournés. L’ouverture d’une ligne déplie le détail sans démarrer l’audio.
- **Chargement** — Indicateur de rafraîchissement.
- **Vide** — Message pour liste vide ou recherche infructueuse.
- **Erreur** — Erreur de liste traduite.
- **Hors ligne** — Seules les données en mémoire restent consultables.
- **Succès** — Le détail actif est ouvert ou refermé. Un nouveau message reste visible pendant son écoute.
- **Limites** — Aucune promesse d’index de recherche complet.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [inboxVm.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inboxVm.ts) · [useAsync.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAsync.ts)

## MOB101 · Ouverture ciblée depuis Activité

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Le paramètre de sélection efface les filtres, épingle le message en tête et ouvre le détail. La sélection est consommée une fois.
- **Conditions et autorisations** — Identifiant reçu d’une activité récente.
- **Chargement** — Relit les données à la prise de focus.
- **Vide** — Annonce le message indisponible si l’identifiant manque après lecture.
- **Erreur** — Erreur de la liste prioritaire sur l’avis d’indisponibilité.
- **Hors ligne** — L’identifiant peut ne plus être résolu.
- **Succès** — Changer le filtre ou l’entrée retire l’épinglage.
- **Limites** — Le seul dépliage ne vaut pas écoute.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [inboxVm.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inboxVm.ts)

## MOB102 · Démarrer, mettre en pause et reprendre l’écoute

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Le lecteur est initialement sans source. Lecture volontaire, réactualisation de la source si le lien a moins de 60 secondes restantes, puis chargement. L’écoute effective met à jour l’état local.
- **Conditions et autorisations** — Session active, source audio disponible. Invalidation à la sortie ou au changement de session.
- **Chargement** — Bouton occupé pendant la préparation.
- **Vide** — Message sans audio si aucune source.
- **Erreur** — Erreur de lecture ou de renouvellement présentée.
- **Hors ligne** — Le premier chargement exige le réseau.
- **Succès** — Lecture, pause ou reprise, avec position et durée.
- **Limites** — Le serveur peut considérer le lien consulté dès le chargement audio, avant la fin de l’écoute.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [voicemailPlayback.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/voicemailPlayback.ts) · [inboxVm.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inboxVm.ts)

## MOB103 · Navigation temporelle et vitesse

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Toucher le rail pour se déplacer, utiliser les boutons moins ou plus dix secondes ou les actions accessibles. La vitesse passe de 1 à 1,25, 1,5 puis 2 et revient à 1.
- **Conditions et autorisations** — Audio préparé et durée exploitable pour la navigation.
- **Chargement** — Commandes liées à la préparation du lecteur.
- **Vide** — Position ramenée à zéro si durée inexploitable.
- **Erreur** — Échec de déplacement ou de vitesse signalé.
- **Hors ligne** — Dépend des données audio déjà chargées.
- **Succès** — Position et durée actualisées, vitesse localisée.
- **Limites** — Pas de sélecteur haut-parleur distinct sur ce lecteur.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [inboxVm.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inboxVm.ts)

## MOB104 · Lecture de la transcription

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Le détail affiche le texte de la transcription lorsqu’il existe, indépendamment du démarrage de l’audio.
- **Conditions et autorisations** — Droit de transcription selon le forfait. Le catalogue Premium indique 20 minutes.
- **Chargement** — Lecture avec la boîte vocale.
- **Vide** — Message distinct selon la disponibilité de la fonctionnalité.
- **Erreur** — Pas de commande de régénération propre à cette section.
- **Hors ligne** — Une transcription déjà reçue peut être consultée.
- **Succès** — Texte lisible et recherchable.
- **Limites** — Le texte peut être absent malgré un forfait admissible.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [useAiStatus.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAiStatus.ts)

## MOB105 · Résumé vocal et qualification IA

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Affiche un résumé existant et, selon la réponse, urgence élevée, rappel conseillé, intention de l’appelant et avertissement. Sinon commande de résumé si la transcription est présente.
- **Conditions et autorisations** — Fonction IA disponible, consentement et budget nécessaires à une nouvelle génération.
- **Chargement** — Bouton occupé durant la génération.
- **Vide** — Sans transcription ni résumé, aucun bouton si fonctionnalité indisponible.
- **Erreur** — Service absent masqué, consentement orienté vers les réglages ou erreur traduite.
- **Hors ligne** — Aucun nouveau résumé sans réseau.
- **Succès** — Le résumé reçu remplace la commande.
- **Limites** — Une intention ou une urgence détectée par IA demande une vérification humaine.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [Ai.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/Ai.tsx) · [useAiStatus.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAiStatus.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts)

## MOB106 · Rappeler ou écrire après écoute

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Après confirmation du rappel, préremplit le clavier pour un numéro ou appelle le @nom directement. Une action distincte ouvre le fil texte.
- **Conditions et autorisations** — Destinataire interprétable. Rappel limité à une session toujours active.
- **Chargement** — Pas d’indicateur intermédiaire.
- **Vide** — L’action incompatible n’est pas proposée.
- **Erreur** — Échec géré ensuite dans le service vocal ou le fil.
- **Hors ligne** — Préremplissage local possible uniquement.
- **Succès** — Un parcours de réponse est ouvert.
- **Limites** — Le numéro prérempli doit encore être composé explicitement.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [inboxVm.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/inboxVm.ts) · [messaging.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/messaging.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB107 · Partager un lien audio temporaire

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Alerte de confirmation, nouvelle lecture de la liste et contrôle du lien signé HTTPS avant ouverture de la feuille de partage.
- **Conditions et autorisations** — Session et profil actuels, bon message, lien de l’API attendu, au moins 60 secondes de validité restantes.
- **Chargement** — Bloque un second partage et la suppression pendant la préparation.
- **Vide** — Commande inactive sans lien ou profil.
- **Erreur** — Échec signalé si le lien est expiré, invalide ou absent.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — La feuille de partage est présentée au membre.
- **Limites** — L’ouverture du panneau ne confirme aucune transmission. Aucun lien privé partagé dans cet audit.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [voicemailShare.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/voicemailShare.ts)

## MOB108 · Supprimer un message vocal

Android et iOS · `/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Commande individuelle avec alerte de confirmation et annulation.
- **Conditions et autorisations** — Inaccessible pendant la préparation du partage.
- **Chargement** — Aucun indicateur de suppression distinct.
- **Vide** — Annuler conserve le message.
- **Erreur** — Alerte si la suppression échoue.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Après confirmation serveur, retire la ligne et ferme le détail.
- **Limites** — Action décrite uniquement, aucune suppression réelle.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/%28tabs%29/voicemail.tsx) · [client.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/api/client.ts)

## MOB109 · Réglages de la boîte vocale et écoute du message d’accueil

Android et iOS · `/settings/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Lit les droits de personnalisation et de courriel. Affiche le statut par défaut ou personnalisé, puis lecture ou pause du message actuel si une URL existe.
- **Conditions et autorisations** — Chaque section dépend du droit correspondant. Le message par défaut est annoncé en français puis en anglais.
- **Chargement** — Pas d’indicateur global de lecture explicite.
- **Vide** — Avis si aucune fonction payante, lecteur absent sans URL.
- **Erreur** — Erreur de chargement traduite. Pas de reprise dédiée si le lien d’accueil expire.
- **Hors ligne** — La lecture distante nécessite le réseau.
- **Succès** — Les réglages courants et le lecteur disponible s’affichent.
- **Limites** — Le statut affiché ne confirme pas le message entendu par un appelant réel.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/voicemail.tsx) · [voicemailSettings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/voicemailSettings.ts) · [useAsync.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/useAsync.ts)

## MOB110 · Android · enregistrer un accueil local

Android · `/settings/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Une action volontaire demande le micro puis lance la captation mono 16 bits. Arrêt manuel, annulation ou arrêt automatique à 60 secondes. Le flux est limité et converti en WAV à 16 kHz au plus.
- **Conditions et autorisations** — Droit d’accueil, profil connecté, écran actif et aucun appel en cours. Autorisation de microphone indispensable.
- **Chargement** — Bouton occupé pendant la permission, durée affichée en secondes.
- **Vide** — Une prise de moins de 0,5 seconde est refusée.
- **Erreur** — Refus du micro, format invalide, erreur locale ou interruption signalés.
- **Hors ligne** — La captation est locale une fois les réglages chargés.
- **Succès** — Fichier temporaire dans le cache privé, sans activation.
- **Limites** — Une sortie de vue ou un passage en arrière-plan interrompt la prise. Pas de test de micro sur téléphone dans cet inventaire.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/voicemail.tsx) · [AndroidGreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/AndroidGreetingRecorder.tsx) · [greetingPcm.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/greetingPcm.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## MOB111 · Android · écouter, abandonner ou confirmer le brouillon vocal

Android · `/settings/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Le membre peut lire ou suspendre le brouillon, le supprimer localement ou demander son utilisation. Une alerte supplémentaire précède l’envoi et l’activation.
- **Conditions et autorisations** — Prise locale valide, accord explicite, fichier WAV sous la limite de 5 Mio. Les autres changements de boîte sont bloqués pendant l’édition.
- **Chargement** — Le lecteur attend la source locale, puis envoi occupé après confirmation.
- **Vide** — Sans prise, retour à l’action d’enregistrement.
- **Erreur** — Une erreur d’envoi conserve la prise pour une nouvelle tentative dans cette vue.
- **Hors ligne** — Aperçu possible sans réseau, activation distante impossible.
- **Succès** — Après activation confirmée, le fichier temporaire est retiré et la fiche actualisée.
- **Limites** — Le cache ne constitue pas une sauvegarde durable. Aucune prise ni activation réelle.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/voicemail.tsx) · [AndroidGreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/components/AndroidGreetingRecorder.tsx) · [greetingPcm.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/greetingPcm.ts) · [upload.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/upload.ts) · [voicemailSettings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/voicemailSettings.ts)

## MOB112 · iOS · enregistrer et activer un accueil

iOS · `/settings/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Demande le micro, enregistre un WAV mono 16 bits à 16 kHz puis déclenche l’envoi à l’arrêt ou au seuil de 60 secondes.
- **Conditions et autorisations** — Droit d’accueil et autorisation du microphone.
- **Chargement** — Durée de prise puis progression pendant l’envoi.
- **Vide** — URI absente signalée par erreur générique.
- **Erreur** — Refus du micro et erreurs de téléversement signalés. Pas de gestion dédiée de toutes les exceptions du magnétophone.
- **Hors ligne** — L’activation exige le réseau.
- **Succès** — Le fichier envoyé est associé à la boîte vocale.
- **Limites** — Ce chemin iOS ne présente pas le brouillon avant envoi comme le nouveau chemin Android.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/voicemail.tsx) · [upload.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/upload.ts) · [voicemailSettings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/voicemailSettings.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## MOB113 · Enregistrer l’accueil par rappel téléphonique

Android et iOS · `/settings/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — Une commande demande un appel dans l’application. La consigne est de répondre, parler après le signal puis terminer l’appel.
- **Conditions et autorisations** — Droit d’accueil, ligne détenue, stockage et fournisseur voix configurés. Limite serveur de cinq demandes par heure et par compte.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Sans ligne, la demande échoue.
- **Erreur** — Erreur de configuration, de quota ou de droit traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — L’API accepte la demande et la vue annonce l’appel.
- **Limites** — Cette acceptation ne prouve pas la réception ni l’enregistrement. Aucun appel demandé dans cet audit.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/voicemail.tsx) · [voicemailSettings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/voicemailSettings.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts)

## MOB114 · Rétablir le message d’accueil par défaut

Android et iOS · `/settings/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — L’action concernant l’accueil personnalisé déclenche une alerte d’annulation ou de suppression.
- **Conditions et autorisations** — Bouton affiché si un accueil personnalisé existe dans la section autorisée. Bloqué durant l’édition, une prise ou une opération.
- **Chargement** — Bouton occupé et désactivé pendant la requête.
- **Vide** — Sans accueil personnalisé, bouton absent.
- **Erreur** — Erreur de l’API traduite.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — Les paramètres retournés reflètent l’accueil par défaut.
- **Limites** — Fonction uniquement inventoriée. Aucun changement effectué.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/voicemail.tsx) · [voicemailSettings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/voicemailSettings.ts)

## MOB115 · Transmettre les messages vocaux par courriel

Android et iOS · `/settings/voicemail` · **Implémenté, non prouvé en production**

- **Parcours** — L’interrupteur prévoit une transcription et un lien d’écoute annoncé comme valide sept jours à l’adresse du compte.
- **Conditions et autorisations** — Droit de courriel vocal. Interrupteur inactif sans adresse ou pendant une autre opération ou prise.
- **Chargement** — Le contrôle est désactivé pendant la mise à jour.
- **Vide** — Information spécifique si le compte ne contient pas d’adresse.
- **Erreur** — Erreur traduite de mise à jour.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — La valeur retournée par le service actualise le commutateur.
- **Limites** — Aucun courriel ni changement de réglage effectué.
- **Sources** — [voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/voicemail.tsx) · [voicemailSettings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/voicemailSettings.ts)

## MOB116 · Appeler un poste ou un groupe de sonnerie de 3 ou 4 chiffres

Android et iOS · `/settings/business` · **Implémenté, non prouvé en production**

- **Parcours** — Dans la fiche de l’entreprise, saisir les chiffres sans préfixe. Vérifier le poste et le nom affichés sur le bouton puis appuyer pour appeler. Le serveur recherche le poste, puis le groupe, dans la seule entreprise sélectionnée.
- **Conditions et autorisations** — Membre actif, adresse 9-1-1 enregistrée et avis accepté. Aucun afficheur public requis pour un poste interne. Le 9-1-1 suit toujours son chemin d’urgence. Les codes de service réservés sont exclus.
- **Chargement** — Le service vocal passe en connexion et demande un jeton vocal.
- **Vide** — Sans saisie, bouton désactivé. La liste des collègues ne s’affiche pas sur cette fiche.
- **Erreur** — Les formats non valides et les prérequis manquants sont signalés avant composition. La passerelle refuse un poste absent ou une entreprise inaccessible, sans chercher ailleurs. Un ancien serveur ne reconnaît pas cette destination.
- **Hors ligne** — Requête impossible sans réseau.
- **Succès** — La demande est limitée à l’entreprise choisie. Renvoi, file et débordement suivent les règles du standard.
- **Limites** — Saisie manuelle dans la fiche Affaires uniquement. Validation par simulations locales, sans appel réel ni contrôle de sonnerie sur appareil.
- **Sources** — [business.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/app/settings/business.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/business.ts) · [call.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/services/call.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [twilioVoice.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/twilioVoice.ts) · [engine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/engine.ts) · [business.test.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/mobile/src/lib/business.test.ts) · [pbx.router.test.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/test/pbx.router.test.ts)

---

Signé par **OpenAI Codex** · 13 décembre 2026 UTC · [code examiné](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc).
