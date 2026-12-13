# Écrans et parcours · Portail

[Sommaire](README.md) · 13 décembre 2026 UTC

Chaque entrée situe une action ou un état. L’état global concerne le parcours complet. Une capture d’écran ou un test automatisé peut confirmer un sous-ensemble. Consulter les [preuves par action](controle.md). Les limites font partie de la décision de mise en service.

Mise à jour du 13 décembre · [Preuves complémentaires](https://github.com/takatakca/mimtcaapp/tree/19d4e5380098875a47d10754329c3e0b61eab670/docs/validation-2026-12-13). Les autres relevés conservent leurs liens de référence.

## WEB001 · Restauration et accès privé

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Restaurer la session puis charger en parallèle le profil et les appartenances. Rediriger la racine vers /accueil ou le visiteur vers /connexion en gardant chemin et paramètres.
- **Conditions et autorisations** — Toute route privée.
- **Chargement** — Indicateur de chargement.
- **Vide** — Sans session, connexion demandée.
- **Erreur** — Échec du profil traité comme une absence de connexion. Échec des entreprises remplacé par une liste vide.
- **Hors ligne** — Impossible de restaurer le profil.
- **Succès** — Ouverture du cadre privé sans entrée supplémentaire dans l’historique.
- **Limites** — L’ancre de la page demandée est perdue. Entreprises absentes et erreur de chargement peuvent se confondre.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [SessionProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/SessionProvider.tsx)

## WEB002 · Navigation et espaces

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Barre latérale sur ordinateur, bandeau et cinq onglets sur téléphone. Accueil, messages, appels, messagerie et compte. Lien d’évitement, onglet courant, état disponible, boutique, aide, missions, portefeuille et réunions selon profil.
- **Conditions et autorisations** — Session. Chaque appartenance donne un lien vers son standard sur ordinateur. Premier standard en haut sur téléphone, premier réceptionniste IA en raccourci sur ordinateur.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Création de standard suggérée si forfait Affaires sans entreprise.
- **Erreur** — Appartenances masquées si indisponibles.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Navigation interne. Téléphone et Pilote restent montés.
- **Limites** — Aucun sélecteur global de ligne sortante. Choix des autres entreprises sur téléphone à vérifier.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [SessionProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/SessionProvider.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/Shell.tsx)

## WEB003 · Langue de l’interface

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir le français canadien ou l’anglais canadien. Le choix enregistré prime, sinon seule une première langue anglaise déroge au français. Adapter le document, les traductions et la langue API.
- **Conditions et autorisations** — Sur les pages équipées du bouton et dans le compte.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Clé non traduite remplacée par le français, puis la clé.
- **Erreur** — Stockage local indisponible ignoré.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Langue conservée dans le navigateur si autorisé.
- **Limites** — Pas de synchronisation multiterminal démontrée.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [SessionProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/SessionProvider.tsx) · [I18nProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/I18nProvider.tsx) · [core.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/core.ts) · [LanguageSwitch.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/LanguageSwitch.tsx)

## WEB004 · Installation web et cache

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — En production, inscription automatique du service worker après chargement. Mise en cache des icônes, du manifeste, du document de base et des ressources visitées.
- **Conditions et autorisations** — Navigateur compatible.
- **Chargement** — En arrière-plan.
- **Vide** — Aucun cache au premier démarrage.
- **Erreur** — Échec d’inscription ignoré.
- **Hors ligne** — Navigation vers le document en cache si disponible. Code d’authentification, API et origines tierces exclus.
- **Succès** — Interface réutilisable par le navigateur.
- **Limites** — Installation dépend du navigateur. Aucune boîte de réception hors ligne complète.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [SessionProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/SessionProvider.tsx) · [pwa.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pwa.ts) · [sw.js](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/public/sw.js)

## WEB005 · Réception des notifications

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher titre, corps, icône et badge. Un clic ferme la notification et ouvre la destination fournie ou les messages dans une fenêtre du site.
- **Conditions et autorisations** — Service worker et abonnement autorisé. Durée facultative de 1 à 120 secondes avec étiquette, 60 indiquées pour un appel.
- **Chargement** — Aucun indicateur spécifique.
- **Vide** — Charge utile absente remplacée par le titre MIMT.
- **Erreur** — Données illisibles ignorées.
- **Hors ligne** — Réception dépend du réseau et de la plateforme.
- **Succès** — Fenêtre existante réutilisée ou nouvelle fenêtre ouverte.
- **Limites** — Le clic ne décroche pas un appel. Confidentialité du texte dépend de la charge envoyée.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [SessionProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/SessionProvider.tsx) · [sw.js](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/public/sw.js)

## WEB006 · Publicité et consentement

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le choix de personnalisation, préparer AdSense, afficher publicité et lien Sans pub sur les listes /messages, /appels et /messagerie. Bandeau et emplacement latéral de bureau optionnel.
- **Conditions et autorisations** — Forfait sans exemption, sans option Sans pub et configuration valide. Aucun emplacement pendant un appel hors états repos, terminé ou échoué.
- **Chargement** — Lecture du consentement avant insertion du script.
- **Vide** — Rien si configuration absente. Encadré simulé en démonstration.
- **Erreur** — Consentement illisible traité comme refus de personnalisation. Blocage du script silencieux.
- **Hors ligne** — Aucune garantie de remplissage.
- **Succès** — Préférence appliquée aux demandes suivantes. Le bandeau renvoie aussi à l’annonce de l’app mobile.
- **Limites** — Le script peut charger dans le cadre hors de ces listes. Pas de récompense vidéo web.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [SessionProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/SessionProvider.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/Shell.tsx) · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/ads/Ads.tsx) · [adsense.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/ads/adsense.ts)

## WEB007 · Page introuvable

Portail web · `*` · **Implémenté, non prouvé en production**

- **Parcours** — Signaler la route inconnue et proposer le retour à /accueil.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Sans objet.
- **Erreur** — Explication dans la page.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Lien de retour.
- **Limites** — Aucune suggestion de page proche.
- **Sources** — [NotFound.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/NotFound.tsx) · [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx)

## WEB008 · Choix de connexion

Portail web · `/connexion` · **Implémenté, non prouvé en production**

- **Parcours** — Basculer de langue, lire conditions et avertissement 9-1-1, choisir texto, TAKATAK ou clé d’accès.
- **Conditions et autorisations** — Visiteur. Session existante redirigée vers /numero si réservation en attente, sinon /accueil.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Clé invisible sans prise en charge.
- **Erreur** — TAKATAK désactivé si non configuré.
- **Hors ligne** — Choix visibles si déjà chargés, connexion impossible.
- **Succès** — Ouverture du parcours choisi.
- **Limites** — Le lien texto ne transmet pas le chemin initial privé.
- **Sources** — [SignIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/SignIn.tsx) · [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberHold.ts)

## WEB009 · Connexion TAKATAK

Portail web · `/connexion` · **Implémenté, non prouvé en production**

- **Parcours** — Demander identité, profil, courriel et téléphone par OAuth avec PKCE. Conserver le retour interne validé dans l’onglet et ouvrir le fournisseur dans la langue choisie.
- **Conditions et autorisations** — Émetteur et identifiant client configurés ou démonstration simulée.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Retour par défaut à l’accueil.
- **Erreur** — Découverte indisponible, utilisation du chemin conventionnel. Autre erreur affichée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Redirection au fournisseur puis à /auth/callback.
- **Limites** — Dépend de l’identité externe et du stockage d’onglet.
- **Sources** — [SignIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/SignIn.tsx) · [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [takatak.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/takatak.ts)

## WEB010 · Connexion par clé d’accès

Portail web · `/connexion` · **Implémenté, non prouvé en production**

- **Parcours** — Démarrer le dialogue WebAuthn sans identifiant saisi, vérifier la réponse puis charger le compte.
- **Conditions et autorisations** — Navigateur compatible et clé existante.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Absence de support, bouton masqué.
- **Erreur** — Annulation silencieuse, refus 401 spécifique, autres erreurs traduites.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Retour interne prévu ou accueil.
- **Limites** — Validation sur matériel réel à obtenir.
- **Sources** — [SignIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/SignIn.tsx) · [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [passkeys.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/passkeys.ts)

## WEB011 · Retour d’identité

Portail web · `/auth/callback` · **Implémenté, non prouvé en production**

- **Parcours** — Consommer une seule fois le retour TAKATAK, retirer les paramètres visibles, valider la demande puis échanger le code et ouvrir la session.
- **Conditions et autorisations** — Même onglet et demande valide dans les dix minutes.
- **Chargement** — Indicateur de chargement.
- **Vide** — Paramètres manquants signalés.
- **Erreur** — Annulation distincte du retour non valide. Retour à la connexion proposé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Navigation interne de remplacement.
- **Limites** — Un retour consommé ne peut pas être relancé par simple rechargement.
- **Sources** — [AuthCallback.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/AuthCallback.tsx) · [takatak.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/takatak.ts)

## WEB012 · Envoi du code par texto

Portail web · `/connexion/texto` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir le numéro, accepter les séparateurs courants, normaliser en +1 puis demander le code.
- **Conditions et autorisations** — Visiteur. Numéro nord-américain valide, sans 911 ni pseudo.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Champ vide bloque les boutons.
- **Erreur** — Numéro invalide ou erreur de service affichée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Écran de vérification affichant la destination formatée.
- **Limites** — Aucune garantie de délivrance. Aucun envoi réalisé.
- **Sources** — [OtpSignIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/OtpSignIn.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/dial.ts)

## WEB013 · Vérification par appel

Portail web · `/connexion/texto` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un appel dès le premier écran ou après le texto. Présenter le libellé de preuve vocale.
- **Conditions et autorisations** — Même validation du numéro que par texto.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans numéro, bouton inactif.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Passage à la preuve par appel.
- **Limites** — Pour revenir au choix initial, modifier le numéro. Aucun appel réalisé.
- **Sources** — [OtpSignIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/OtpSignIn.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/dial.ts)

## WEB014 · Vérifier ou renvoyer

Portail web · `/connexion/texto` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir 4 à 10 chiffres avec remplissage automatique, renvoyer par le canal choisi ou modifier le numéro. Revenir à la connexion générale si besoin.
- **Conditions et autorisations** — Destination précédemment soumise.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Code trop court désactive Vérifier.
- **Erreur** — Erreur de session présentée comme code incorrect.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Chargement de session puis /numero ou /accueil.
- **Limites** — Pas de décompte de validité visible dans ce formulaire.
- **Sources** — [OtpSignIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/OtpSignIn.tsx) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/dial.ts) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberHold.ts)

## WEB015 · Reprise de réservation

Portail web · `/numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire la réservation du fragment, retirer le fragment traité et conserver la référence dans l’onglet. Préremplir éventuellement le nom et le secteur de l’entreprise. Si le paiement est commencé, vérifier l’activation sans rouvrir le paiement.
- **Conditions et autorisations** — Visiteur ou client, référence déjà transmise par le site.
- **Chargement** — Lecture de l’état limitée à douze secondes.
- **Vide** — Sans réservation, recherche et lien vers le sélecteur sur le site.
- **Erreur** — Réservation expirée, contradictoire ou illisible. Lien de consultation et aide sans nouvelle tentative d’achat.
- **Hors ligne** — Impossible de confirmer le blocage.
- **Succès** — Numéro formaté, décompte à la seconde et progression Compte, Adresse 9-1-1, Forfait et paiement.
- **Limites** — Réservation annoncée pour dix minutes chez MIMT. Le stockage bloqué peut compromettre la reprise.
- **Sources** — [NumberCheckout.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/NumberCheckout.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/lib/numberHold.ts)

## WEB016 · Expiration ou conversion

Portail web · `/numero` · **Implémenté, non prouvé en production**

- **Parcours** — À expiration, réafficher la recherche et le lien vers la famille personnelle ou Affaires. Si déjà convertie, indiquer l’activation et proposer le standard si admissible.
- **Conditions et autorisations** — Réservation non active ou délai échu.
- **Chargement** — Indicateur de chargement.
- **Vide** — Conversion sans standard à créer, lien vers le sélecteur.
- **Erreur** — Échec de lecture confondu avec aucune réservation.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Nouvelle recherche possible sauf bloc de conversion.
- **Limites** — Décompte calculé avec l’horloge locale. Aucune prolongation automatique.
- **Sources** — [NumberCheckout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/NumberCheckout.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberHold.ts)

## WEB017 · Identité et adresse avant activation

Portail web · `/numero` · **Implémenté, non prouvé en production**

- **Parcours** — Continuer par cellulaire ou TAKATAK. Après connexion, demander adresse et acceptation de l’avis 9-1-1 si manquantes.
- **Conditions et autorisations** — Réservation active et non expirée.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Adresse ou avis absent maintient l’étape 2.
- **Erreur** — Erreurs du formulaire intégré.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Accès au choix de forfait si les deux conditions sont remplies.
- **Limites** — L’adresse seule ne suffit pas. L’échéance continue pendant la connexion.
- **Sources** — [NumberCheckout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/NumberCheckout.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberHold.ts) · [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx)

## WEB018 · Choix du forfait et paiement

Portail web · `/numero` · **Implémenté, non prouvé en production**

- **Parcours** — Alterner mois ou année. Voir volumes minutes et textos, montant du jour, économies annuelles et taxes en sus. Le bouton demanderait une session Stripe avec la réservation. Relire le numéro, la validité, la session et le compte avant de continuer.
- **Conditions et autorisations** — Famille personnelle, Essentiel 12,99 ou Premium 29,99 CAD par mois. Famille Affaires, 34,99 ou Pro 44,99 CAD. Année au prix de 11 mois.
- **Chargement** — Commande unique après vérification, attente de trente secondes au plus pour obtenir la destination de paiement.
- **Vide** — Sans réservation active, paiement indisponible.
- **Erreur** — Une réponse incertaine renvoie au suivi. Le client ne rejoue pas la commande après une erreur de session.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Redirection Stripe prévue puis activation côté serveur après paiement.
- **Limites** — Action payante exclue. Aucun encaissement ni activation vérifiés.
- **Sources** — [NumberCheckout.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/NumberCheckout.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/lib/numberHold.ts) · [IntervalToggle.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/components/IntervalToggle.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/packages/shared/src/plans.ts) · [core.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/api/core.ts)

## WEB019 · Disponibilité par indicatif

Portail web · `/numero` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir ou choisir un indicatif canadien pris en charge de trois chiffres puis lancer explicitement la recherche. Éditer annule le résultat précédent. Aucun choix de ville.
- **Conditions et autorisations** — Recherche publique ou authentifiée selon session, sans réservation en cours.
- **Chargement** — Statut annoncé et bouton désactivé.
- **Vide** — Nombre nul signalé pour le code demandé.
- **Erreur** — Saisie invalide, réponse incohérente, expiration ou erreur API signalées. Ancienne réponse ignorée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Compteur et liste dédoublonnée des numéros +1 concordants.
- **Limites** — Lecture seule. Expiration après 60 secondes dès la demande, recontrôlée au retour dans l’onglet.
- **Sources** — [NumberCheckout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/NumberCheckout.tsx) · [NumberLookup.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/NumberLookup.tsx) · [numberArea.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberArea.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts)

## WEB020 · Copie du numéro disponible

Portail web · `/numero` · **Implémenté, non prouvé en production**

- **Parcours** — Copier le numéro complet de la ligne choisie dans le presse-papiers.
- **Conditions et autorisations** — Résultat valide et non expiré, navigateur autorisant la copie.
- **Chargement** — Aucun indicateur spécifique.
- **Vide** — Sans numéro, aucun bouton.
- **Erreur** — Échec de copie annoncé.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Confirmation accessible de la copie.
- **Limites** — Ne réserve ni n’attribue le numéro.
- **Sources** — [NumberCheckout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/NumberCheckout.tsx) · [NumberLookup.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/NumberLookup.tsx) · [numberArea.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberArea.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts)

## WEB021 · Disponibilité par indicatif

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir ou choisir un indicatif canadien pris en charge de trois chiffres puis lancer explicitement la recherche. Éditer annule le résultat précédent. Aucun choix de ville.
- **Conditions et autorisations** — Compte connecté.
- **Chargement** — Statut annoncé et bouton désactivé.
- **Vide** — Nombre nul signalé pour le code demandé.
- **Erreur** — Saisie invalide, réponse incohérente, expiration ou erreur API signalées. Ancienne réponse ignorée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Compteur et liste dédoublonnée des numéros +1 concordants.
- **Limites** — Lecture seule. Expiration après 60 secondes dès la demande, recontrôlée au retour dans l’onglet.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [NumberLookup.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/NumberLookup.tsx) · [numberArea.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberArea.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts)

## WEB022 · Copie du numéro disponible

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Copier le numéro complet de la ligne choisie dans le presse-papiers.
- **Conditions et autorisations** — Résultat valide et non expiré, navigateur autorisant la copie.
- **Chargement** — Aucun indicateur spécifique.
- **Vide** — Sans numéro, aucun bouton.
- **Erreur** — Échec de copie annoncé.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Confirmation accessible de la copie.
- **Limites** — Ne réserve ni n’attribue le numéro.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [NumberLookup.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/NumberLookup.tsx) · [numberArea.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberArea.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts)

## WEB023 · Retour de paiement annoncé réussi

Portail web · `/billing/success` · **Implémenté, non prouvé en production**

- **Parcours** — Vérifier la réservation du même onglet. Si elle est convertie, recharger le profil et rechercher exactement ce numéro en état actif ou verrouillé. Proposer le compte et les messages, et le standard si admissible. En attente, consulter le statut du téléphone du même compte. Revenir de la gestion des clés d’accès si nécessaire.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Lecture de profil et de statut du téléphone limitée à douze secondes sur le panneau en attente.
- **Vide** — Sans signal de téléphone vérifié, proposer de conserver la session et d’obtenir de l’aide.
- **Erreur** — Échec de lecture ou changement de compte. Vérifier à nouveau sans code ni paiement.
- **Hors ligne** — Vérification impossible. Aucun achat ni demande de reprise automatique.
- **Succès** — Numéro affiché uniquement après confirmation et suppression de la seule référence locale concordante.
- **Limites** — Le statut de réservation ne prouve pas le paiement. Ni rattachement du téléphone ni achat de reprise automatiques.
- **Sources** — [BillingResult.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/BillingResult.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/lib/numberHold.ts) · [BillingResult.test.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/BillingResult.test.tsx) · [PendingActivation.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/PendingActivation.tsx) · [Security.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/Security.tsx)

## WEB024 · Retour de paiement annulé

Portail web · `/billing/cancel` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher le retour annulé et proposer /numero si une référence est présente, sinon /compte. Ne pas effacer une sélection en attente.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Sans réservation, retour vers le compte.
- **Erreur** — Aucune vérification financière intégrée.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Lien de reprise.
- **Limites** — Le retour ne prouve pas le statut comptable. Aucune transaction effectuée.
- **Sources** — [BillingResult.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/BillingResult.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberHold.ts) · [BillingResult.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/BillingResult.test.tsx)

## WEB025 · Tableau de bord

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le prénom et les numéros. Accéder au clavier, aux messages et à l’aide. Chaque carte dépend de ses propres données. Sans ligne active sur Gratuit, afficher la limite du forfait, le lien vers l’identifiant et la recherche au-dessus des avis de points.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Aucune ligne. Identifier le forfait et offrir le choix du numéro avant le clavier ou le nouveau texto.
- **Erreur** — Une carte en erreur ne masque pas les autres.
- **Hors ligne** — Seules les valeurs déjà affichées restent consultables.
- **Succès** — Chaque numéro porte un état.
- **Limites** — Tout état autre qu’actif apparaît en attente, y compris une ligne verrouillée.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/lib/home.ts)

## WEB026 · Alertes du compte

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Signaler l’adresse ou l’avis 9-1-1, le compte non actif et les points dus. ACTIVE_INDEPENDENT, ACTIVE_MANAGED et active ne déclenchent aucune fausse alerte. Sans ligne, la recherche se fait dans l’en-tête.
- **Conditions et autorisations** — Profil et solde disponibles.
- **Chargement** — Solde chargé séparément.
- **Vide** — Carte absente sans alerte.
- **Erreur** — Points dus non signalés si solde indisponible.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Raccourcis vers adresse, forfait, recherche par indicatif ou points.
- **Limites** — Lecture seule, aucune correction automatique.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/lib/home.ts)

## WEB027 · Disponibilité immédiate

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir Disponible ou Ne pas déranger. Si horaire actif configuré, afficher la première plage et proposer de modifier les paramètres. En l’absence de ligne active ou verrouillée, expliquer que la disponibilité n’active pas de numéro.
- **Conditions et autorisations** — Session. Interrupteur direct uniquement sans plage active configurée.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Réglages par défaut si absents.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Profil rechargé, confirmation annoncée au lecteur d’écran.
- **Limites** — Aucune durée ponctuelle. Le changement direct envoie un horaire nul.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/lib/home.ts)

## WEB028 · Destination actuelle des appels

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Visualiser le premier numéro, la priorité Ne pas déranger, le renvoi direct ou sur non-réponse et son délai, sinon les applications, puis le repli vocal. Ouvrir les paramètres.
- **Conditions et autorisations** — Renvoi inclus dans Premium et les deux forfaits Affaires.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Sans renvoi, conseil de forfait si nécessaire.
- **Erreur** — État non prévu.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Schéma et rappel relatif aux urgences.
- **Limites** — Aperçu statique, aucun appel de vérification.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/home.ts)

## WEB029 · Accueil vocal courant

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Voir le type d’annonce et la date de modification. Écouter ou arrêter le fichier, accéder aux réglages.
- **Conditions et autorisations** — Écoute disponible si URL d’annonce personnalisée.
- **Chargement** — Indicateur de chargement.
- **Vide** — Explication du message standard.
- **Erreur** — Reprise du chargement offerte. Échec audio silencieux.
- **Hors ligne** — Téléchargement impossible sans réseau.
- **Succès** — Lecture au début du fichier à chaque relance.
- **Limites** — Pas de préécoute du texte standard.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/home.ts)

## WEB030 · À traiter

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Regrouper les vocaux non écoutés, le dernier appel entrant manqué par correspondant et les conversations dont le dernier message est entrant. Préparer un rappel, écouter ou répondre sur la ligne identifiée.
- **Conditions et autorisations** — 7 jours pour appels et textos, aucune limite temporelle locale pour les vocaux. Écarte appels urgents, signalés ou déjà associés à un vocal non écouté.
- **Chargement** — Trois sources chargées séparément.
- **Vide** — Confirmation que rien ne reste à traiter si toutes les sources ont réussi.
- **Erreur** — Résultats partiels et reprise limitée aux requêtes en erreur.
- **Hors ligne** — Consultation locale des données reçues.
- **Succès** — Compteurs liés aux listes, six éléments récents, aperçu et indicateurs de résumé et d’urgence.
- **Limites** — Premières pages seulement. Déduplication des appels par interlocuteur, sans séparation par ligne. Pas de clôture manuelle.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/home.ts)

## WEB031 · Historique unifié

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Déplier les événements récents. Consulter date, sens, ligne disponible, durée, signalements, dernier texto et transcription dépliable. Ouvrir liste filtrée, fil précis ou boîte vocale.
- **Conditions et autorisations** — Sources chargées sur l’accueil. Appels d’urgence exclus et identifiants internes d’appel masqués.
- **Chargement** — État occupé et texte de chargement.
- **Vide** — Mention de liste vide.
- **Erreur** — Avis de données partielles.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Six événements à la fois, récents en premier, bouton pour en afficher six de plus.
- **Limites** — Aucune pagination serveur supplémentaire ni conservation locale des liens audio dans cette vue.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/home.ts) · [ContactHistory.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/ContactHistory.tsx) · [contactHistory.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/contactHistory.ts)

## WEB032 · Recherche dans l’historique

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Filtrer le contenu sans distinction de casse ni d’accent, chercher un numéro formaté ou la ligne. Isoler un correspondant, retirer le filtre ou replier pour effacer.
- **Conditions et autorisations** — Données de l’accueil déjà reçues.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Aucune correspondance signalée.
- **Erreur** — Les résultats peuvent être incomplets si une source est absente.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Décompte et filtrage automatiques.
- **Limites** — Un seul aperçu de message par conversation. Pas de répertoire client modifiable.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/home.ts) · [ContactHistory.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/ContactHistory.tsx) · [contactHistory.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/contactHistory.ts)

## WEB033 · Démarrage guidé

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher la progression des missions, actions suggérées, accès aux missions et état terminé.
- **Conditions et autorisations** — Visible tant que la fin du parcours n’a pas été mémorisée dans le navigateur.
- **Chargement** — Indicateur de chargement.
- **Vide** — Sans données en cours de chargement, indicateur.
- **Erreur** — Carte cachée si erreur sans données.
- **Hors ligne** — Aucune nouvelle progression disponible.
- **Succès** — Fin mémorisée après achèvement de toutes les missions comptées.
- **Limites** — Marqueur local au navigateur, non individualisé par compte. Peut réapparaître si stockage bloqué.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/home.ts) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/missions.ts)

## WEB034 · Aperçu du portefeuille

Portail web · `/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le solde, son équivalent en minutes entières et ouvrir missions ou points.
- **Conditions et autorisations** — 10 points par minute dans cette estimation.
- **Chargement** — Indicateur de chargement.
- **Vide** — Solde zéro affichable. Programme désactivé signalé.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Résumé et accès à la gestion.
- **Limites** — Aucune conversion déclenchée depuis cette carte.
- **Sources** — [Home.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Home.tsx) · [home.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/home.ts)

## WEB035 · Journal d’appels

Portail web · `/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Lire numéro ou 9-1-1, entrée, sortie, appel manqué, risque de pourriel, moment et durée non nulle. Demander la suite ou ouvrir le clavier.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Indicateur initial. Aucun verrou visible sur la page suivante.
- **Vide** — Texte de liste vide sur les données chargées.
- **Erreur** — Reprise recharge la première page même après un échec de pagination.
- **Hors ligne** — Pas de page supplémentaire.
- **Succès** — Ajout des appels par curseur.
- **Limites** — L’erreur de pagination peut rester affichée après reprise. Aucun tri ou export manuel.
- **Sources** — [Calls.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Calls.tsx)

## WEB036 · Filtrer les appels

Portail web · `/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir les paramètres filtre=missed, inbound ou outbound depuis Pilote ou un lien. Effacer le filtre par le lien de la page.
- **Conditions et autorisations** — Seuls les filtres reconnus s’appliquent.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Aucun appel correspondant signalé.
- **Erreur** — Paramètre inconnu ignoré.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Badge de filtre actif.
- **Limites** — Le filtre ne porte que sur les pages déjà ouvertes.
- **Sources** — [Calls.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Calls.tsx)

## WEB037 · Préparer un rappel

Portail web · `/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Activer le bouton téléphone d’une ligne pour préremplir le clavier. Un geste séparé lance l’appel.
- **Conditions et autorisations** — Appels autres que ceux d’application.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Sans résultat, aucun rappel.
- **Erreur** — La validation est faite lors de la composition.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Le numéro apparaît dans le panneau.
- **Limites** — Pas de conservation explicite de la ligne sortante. Le bouton peut aussi apparaître pour une urgence.
- **Sources** — [Calls.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Calls.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx)

## WEB038 · Téléphone flottant

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Activer le téléphone, basculer entre clavier, contacts et audio. Fermer par la croix ou Échap hors communication. L’enregistrement WebRTC commence à l’ouverture de session.
- **Conditions et autorisations** — Session active, moteur Twilio ou moteur simulé en démonstration.
- **Chargement** — Indicateur d’inscription.
- **Vide** — Hors inscription, état hors connexion.
- **Erreur** — Erreur moteur affichée dans le panneau.
- **Hors ligne** — Enregistrement impossible.
- **Succès** — Témoin de disponibilité. Le téléphone reste monté pendant la navigation privée.
- **Limites** — L’enregistrement réel dépend de la configuration du fournisseur.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB039 · Composer un numéro

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir ou coller, effacer un caractère, utiliser les douze touches, puis valider par Entrée ou bouton. Normalisation des numéros nord-américains à dix chiffres ou onze commençant par 1.
- **Conditions et autorisations** — Appel téléphonique ordinaire soumis à adresse et avis 9-1-1 et aux quotas serveur. Micro requis pour parler.
- **Chargement** — Connexion puis sonnerie.
- **Vide** — Bouton désactivé sans saisie.
- **Erreur** — Numéro invalide ou renvoi vers l’adresse manquante. Erreur traduite du moteur.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Panneau de communication, numéro composé et état.
- **Limites** — Le champ ne choisit pas l’identité sortante. Composition internationale hors +1 non prise en charge ici.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/dial.ts)

## WEB040 · Appeler un pseudonyme

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir le @nom complet, le valider et le transmettre au moteur. Les chiffres 911 dans le pseudo ne changent pas le type d’appel.
- **Conditions et autorisations** — Identifiant MIMT valide, sans exigence d’adresse pour cette voie.
- **Chargement** — Connexion et sonnerie.
- **Vide** — Sans pseudo, pas de départ.
- **Erreur** — Pseudo invalide rejeté.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Correspondant affiché avec son pseudo.
- **Limites** — Disponibilité du destinataire et acheminement non vérifiés.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/dial.ts)

## WEB041 · Appel d’urgence

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Reconnaître la saisie d’urgence, afficher un avertissement sur l’adresse et un bouton distinct, puis conserver une bannière durant l’appel.
- **Conditions et autorisations** — Pas de blocage local pour forfait, crédit ou adresse manquante. Moteur et connexion restent indispensables.
- **Chargement** — Connexion au moteur.
- **Vide** — Sans objet.
- **Erreur** — Erreur de connexion éventuelle.
- **Hors ligne** — Le téléphone web nécessite le réseau.
- **Succès** — Le moteur transmet l’indication d’urgence prévue par le code.
- **Limites** — Aucun appel d’urgence effectué. Acheminement et localisation réels non prouvés.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts) · [dial.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/dial.ts)

## WEB042 · Contacts récents et internes

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Lister les postes possédant un numéro direct puis les appels récents hors application. Rechercher par nom ou chiffres. Choisir pour préparer la composition.
- **Conditions et autorisations** — Première entreprise seulement, si présente. Déduplication des numéros récents.
- **Chargement** — Aucun indicateur distinct pendant les lectures successives.
- **Vide** — Texte aucun contact.
- **Erreur** — Erreurs absorbées, liste vide ou partielle.
- **Hors ligne** — Recherche locale si déjà chargée.
- **Succès** — Ouverture du clavier avec le numéro.
- **Limites** — Aucun ajout, modification ou suppression de contact ici.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB043 · Sélecteur de contacts de l’appareil

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir la boîte du navigateur pour choisir une seule fiche avec nom et numéros. Préparer son premier numéro.
- **Conditions et autorisations** — Bouton limité aux navigateurs proposant cette autorisation.
- **Chargement** — Dialogue du système.
- **Vide** — Aucune sélection sans téléphone.
- **Erreur** — Refus ou annulation sans message dédié.
- **Hors ligne** — Sélection locale dépend du navigateur.
- **Succès** — Composition préremplie sans départ automatique.
- **Limites** — Aucune synchronisation de carnet ni choix du deuxième numéro.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB044 · Microphone et sortie

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner l’entrée audio puis, si possible, la sortie voix et sonnerie. Lire l’aide d’autorisation du micro.
- **Conditions et autorisations** — Matériel accessible et autorisation du navigateur. Sélection de sortie selon le moteur.
- **Chargement** — Options actualisées lors des changements matériels.
- **Vide** — Choix par défaut désactivé sans appareil.
- **Erreur** — Avertissement si sortie non prise en charge. Pas de reprise dédiée d’un changement refusé.
- **Hors ligne** — Liste disponible uniquement si moteur initialisé.
- **Succès** — Sélection reflétée par le moteur.
- **Limites** — Persistance au prochain démarrage non démontrée.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB045 · Diagnostic de connexion

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Déclencher le diagnostic Twilio et lire qualité, gigue, pertes, temps aller-retour, relais TURN et point de présence. Conseil en qualité faible ou moyenne ou dépassement des seuils.
- **Conditions et autorisations** — Moteur compatible, hors appel. Seuils de conseil de 30 ms, 3 % et 400 ms.
- **Chargement** — Bouton en cours, arrêt prévu à 45 secondes.
- **Vide** — Mesures absentes indiquées par un tiret.
- **Erreur** — Message d’échec avec possibilité de relancer.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Bilan annoncé dans une zone de statut.
- **Limites** — Le diagnostic utilise le fournisseur. Aucun test réel effectué.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts) · [connectionTest.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/connectionTest.ts)

## WEB046 · Recevoir ou refuser un appel

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Titre d’onglet modifié et alerte prioritaire avec focus sur Accepter. Afficher pseudo, numéro ou appelant inconnu. Accepter ouvre la communication, Refuser la décline.
- **Conditions et autorisations** — Téléphone inscrit. Second appel refusé si déjà occupé.
- **Chargement** — État entrant puis connexion.
- **Vide** — Identifiant interne masqué.
- **Erreur** — Annulation de l’appelant ou échec géré par le moteur.
- **Hors ligne** — Aucune réception WebRTC hors connexion.
- **Succès** — Communication ou fin signalée.
- **Limites** — Pas de double appel ou de file personnelle dans ce panneau.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB047 · Communication et qualité

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire correspondant, état et durée avec actualisation chaque seconde. L’application affiche un avertissement de qualité et l’état de reconnexion du moteur.
- **Conditions et autorisations** — Communication active.
- **Chargement** — Connexion, sonnerie, reconnexion explicites.
- **Vide** — Appelant inconnu si absent.
- **Erreur** — Erreur traduite et avertissements réseau.
- **Hors ligne** — Tentative de reprise selon le moteur.
- **Succès** — État connecté rétabli après reprise.
- **Limites** — Aucune mesure chiffrée en continu.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB048 · Couper et reprendre le micro

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Basculer le microphone avec bouton indiquant son état.
- **Conditions et autorisations** — Appel connecté seulement.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Sans objet.
- **Erreur** — Aucun retour d’échec spécifique.
- **Hors ligne** — Commande locale sans garantie de communication.
- **Succès** — État muet signalé.
- **Limites** — Ne suspend pas la communication.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB049 · Attente et reprise

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Le panneau conditionne le bouton Attente à la capacité annoncée par le moteur.
- **Conditions et autorisations** — Moteur Twilio web réel sans cette capacité.
- **Chargement** — Sans objet.
- **Vide** — Sans objet.
- **Erreur** — Bouton absent.
- **Hors ligne** — Sans objet.
- **Succès** — Aucune attente réelle démontrée.
- **Limites** — Attente serveur, transfert direct ou consultatif, fusion et commande d’enregistrement absents de ce panneau.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB050 · Clavier en communication

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Déplier ou masquer le pavé, envoyer les chiffres, étoile ou dièse à la souris ou au clavier physique.
- **Conditions et autorisations** — Appel connecté.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Zone vierge au départ.
- **Erreur** — Aucun accusé de réception des tonalités.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Affichage des 16 dernières touches.
- **Limites** — Ces chiffres peuvent être visibles à l’écran.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB051 · Fin d’appel

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Raccrocher avec le bouton focalisé ou attendre la fin distante. Fermeture différée du panneau.
- **Conditions et autorisations** — Appel en cours.
- **Chargement** — État terminé pendant 2 secondes.
- **Vide** — Sans objet.
- **Erreur** — État d’échec pendant 5 secondes.
- **Hors ligne** — Fin selon retour du moteur.
- **Succès** — Retour au repos.
- **Limites** — Aucun formulaire de suivi déclenché à la fin.
- **Sources** — [Softphone.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/Softphone.tsx) · [PhoneProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/PhoneProvider.tsx) · [twilioEngine.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/phone/twilioEngine.ts)

## WEB052 · Boîte vocale

Portail web · `/messagerie` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher appelant ou inconnu, nouveauté, date, durée et possibilité de préparer le rappel si l’appelant est connu.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Indicateur de chargement.
- **Vide** — Explication si liste vide.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Fiches avec commandes individuelles.
- **Limites** — Pas de filtre Nouveaux ni de recherche directe sur cette page web.
- **Sources** — [Voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Voicemail.tsx)

## WEB053 · Lecture et transcription

Portail web · `/messagerie` · **Implémenté, non prouvé en production**

- **Parcours** — Lancer la piste via les commandes audio du navigateur sans préchargement. Ouvrir le volet de transcription séparément.
- **Conditions et autorisations** — URL audio et texte selon disponibilité. Transcription incluse sur Premium et Affaires, 20 minutes de base.
- **Chargement** — Chargement audio au démarrage.
- **Vide** — Audio manquant et transcription manquante distingués.
- **Erreur** — Pas de renouvellement dédié du lien après échec.
- **Hors ligne** — Texte déjà chargé consultable, audio distant indisponible.
- **Succès** — Lecture ou texte visible.
- **Limites** — Pas de marquage explicite comme écouté dans cette page ni de vitesse garantie.
- **Sources** — [Voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Voicemail.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## WEB054 · Analyse vocale sur demande

Portail web · `/messagerie` · **Implémenté, non prouvé en production**

- **Parcours** — Demander l’analyse de la transcription. Afficher résumé, intention éventuelle, urgence haute, normale ou basse, rappel suggéré et risque de pourriel à partir de 70 %.
- **Conditions et autorisations** — Transcription disponible sans résumé. Consentement, fournisseur, droit IA et budget contrôlés par le serveur.
- **Chargement** — Libellé en cours sur la fiche.
- **Vide** — Sans transcription, bouton absent.
- **Erreur** — Erreur IA par fiche, y compris configuration ou forfait.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Remplacement de la fiche par la version analysée.
- **Limites** — Transcription transmise au fournisseur pour analyse. Le classement reste indicatif.
- **Sources** — [Voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Voicemail.tsx) · [aiErrors.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/aiErrors.ts)

## WEB055 · Suppression d’un vocal

Portail web · `/messagerie` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher une confirmation native. L’annulation laisse la fiche telle quelle.
- **Conditions et autorisations** — Session et confirmation explicite.
- **Chargement** — Commandes de suppression bloquées pendant la requête et indication occupée sur la fiche ciblée.
- **Vide** — Sans fiche, aucune commande.
- **Erreur** — En cas d’échec, garder la fiche visible et afficher l’erreur sur celle-ci. Nouvelle confirmation requise pour réessayer.
- **Hors ligne** — Pas de suppression locale si le service est inaccessible.
- **Succès** — Retrait de la fiche seulement après réponse favorable.
- **Limites** — Tests sur réponses simulées. Aucun message réel supprimé.
- **Sources** — [Voicemail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Voicemail.tsx) · [Voicemail.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Voicemail.test.tsx)

## WEB056 · Boîte de conversations

Portail web · `/messages` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher un aperçu, le sens, la ligne, l’interlocuteur, le moment et l’indication de pièce jointe. Actualiser ou ouvrir le fil à deux identifiants.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Indicateur initial puis maintien des données au rechargement.
- **Vide** — Liste vide distincte de l’invitation à choisir un fil.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Lecture éventuelle de la liste déjà chargée.
- **Succès** — Ligne sélectionnée et lien incluant ourNumber.
- **Limites** — Aucune recherche globale dans tout le contenu des anciens textos.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts)

## WEB057 · Recherche et réponses attendues

Portail web · `/messages` · **Implémenté, non prouvé en production**

- **Parcours** — Chercher dans les aperçus ou le correspondant sans accents, accepter les numéros formatés. N’afficher que les derniers messages entrants si demandé.
- **Conditions et autorisations** — Liste non vide.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Aucune correspondance signalée.
- **Erreur** — Requête de liste en erreur signalée séparément.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Compteur de correspondances sur le total.
- **Limites** — Un dernier message entrant ne garantit pas qu’il reste une tâche.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts)

## WEB058 · Nouvelle conversation

Portail web · `/messages` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir Nouveau, renseigner la destination, choisir la ligne de départ ou annuler. Une seule ligne disponible est présélectionnée.
- **Conditions et autorisations** — Numéro actif ou verrouillé en +1 pour les SMS. Choix explicite si plusieurs. Pseudo MIMT sans sélecteur de ligne.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Absence de numéro signalée.
- **Erreur** — Ligne absente ou destination invalide bloquée.
- **Hors ligne** — Brouillon local, sans envoi.
- **Succès** — Ouverture du fil de la ligne renvoyée par le serveur après envoi.
- **Limites** — Pas de groupe ou de liste d’envoi dans ce formulaire.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx)

## WEB059 · Séparation des conversations

Portail web · `/messages/:peer` · **Implémenté, non prouvé en production**

- **Parcours** — Vérifier la ligne demandée dans les conversations avec le correspondant. Proposer les lignes si ambiguïté. À défaut de conversation, préremplir un nouveau message.
- **Conditions et autorisations** — Réponse limitée aux lignes disponibles ou à une paire de pseudos. Raccourci d’appel pour pseudo ou ligne téléphonique unique seulement.
- **Chargement** — Attend la liste des conversations.
- **Vide** — Nouveau message si aucun fil.
- **Erreur** — Retour et reprise de la liste, ou erreur de ligne indisponible.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Fil distinct par couple ligne et correspondant.
- **Limites** — Le choix de ligne de texto ne permet pas de changer l’identité d’appel.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx)

## WEB060 · Historique du fil

Portail web · `/messages/:peer` · **Implémenté, non prouvé en production**

- **Parcours** — Charger les bulles, date, indicateur de pourriel et échec de livraison. Remonter par pages et fusionner selon les identifiants et la ligne.
- **Conditions et autorisations** — Mêmes interlocuteur et ligne sur chaque message affiché.
- **Chargement** — Indicateur initial, bouton de page antérieure bloqué pendant récupération.
- **Vide** — Pas de texte dédié pour un fil ouvert vide.
- **Erreur** — Erreur affichée dans le fil.
- **Hors ligne** — Anciennes pages non récupérables.
- **Succès** — Ordre chronologique et arrivée en bas à l’ouverture.
- **Limites** — Aucun accusé de lecture ou rafraîchissement continu démontré.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx)

## WEB061 · Texte et envoi

Portail web · `/messages/:peer` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir jusqu’à 1 600 caractères, Maj+Entrée pour changer de ligne, Entrée ou bouton pour transmettre. Vérifier la destination et la ligne.
- **Conditions et autorisations** — Numéro +1 hors 911 ou pseudo valide. Même compositeur pour un nouveau message.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Envoi bloqué sans texte utile ni photo.
- **Erreur** — Erreur affichée, brouillon conservé lors d’un échec.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Nettoyage du brouillon et relecture indépendante de l’usage. Message ajouté si le couple correspond.
- **Limites** — Brouillon en mémoire. Pas de programmation ou de reprise différée automatique.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx)

## WEB062 · Estimation des unités

Portail web · `/messages/:peer` · **Implémenté, non prouvé en production**

- **Parcours** — Calculer localement SMS ou MMS et solde avant envoi. Le pseudo valide indique zéro texto déduit. Signaler une insuffisance possible.
- **Conditions et autorisations** — SMS simple de 160 unités GSM ou 70 Unicode. Plusieurs segments de 153 ou 67, réduits à 152 ou 66 pour ligne sans frais. Un MMS compté par envoi multimédia.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Aucune estimation sans contenu ou destination valide.
- **Erreur** — Sans limites effectives connues, pas de solde inventé.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Indication accessible sans transmission de la saisie.
- **Limites** — Estimation conditionnelle, aucun prix monétaire ni autorisation d’envoi garantie.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx) · [messageEstimate.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/messageEstimate.ts)

## WEB063 · Pièces jointes MMS

Portail web · `/messages/:peer` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner plusieurs photos, examiner les miniatures, retirer une photo. Après envoi explicite, revalider compte, ligne et forfait avant de transférer chaque fichier puis le message.
- **Conditions et autorisations** — Premium ou Affaires, numéro admissible et aucun pseudo. JPEG, PNG et GIF non vides. 5 fichiers au maximum, 5 Mio cumulés.
- **Chargement** — Commandes verrouillées pendant l’envoi.
- **Vide** — Photo seule acceptée.
- **Erreur** — Format, taille ou ligne invalide signalés. Envoi interrompu si contrôle récent échoue.
- **Hors ligne** — Aperçu local possible, aucun transfert.
- **Succès** — Message avec références des photos.
- **Limites** — Pas de vidéo, document ni nettoyage visible des transferts partiels.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## WEB064 · Afficher et renouveler les photos

Portail web · `/messages/:peer` · **Implémenté, non prouvé en production**

- **Parcours** — Demander explicitement l’image via le lien API temporaire. Actualiser la page d’origine si lien périmé ou lecture échouée.
- **Conditions et autorisations** — Type accepté et lien correspondant à la ressource API.
- **Chargement** — Chargement de l’image sur action.
- **Vide** — Indication indisponible si référence absente.
- **Erreur** — Renouvellement proposé ou erreur si message disparu.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Mise à jour par identifiant sans perdre les autres pages ni le curseur.
- **Limites** — Pas d’ouverture automatique des liens fournis par l’expéditeur.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx)

## WEB065 · Réponse suggérée par IA

Portail web · `/messages/:peer` · **Implémenté, non prouvé en production**

- **Parcours** — Demander des propositions, choisir une suggestion pour remplacer le texte du brouillon puis confirmer séparément l’envoi.
- **Conditions et autorisations** — Réponse autorisée, numéro hors pseudo, ligne confirmée par le serveur et tous les messages reçus concordants. Consentement et budget IA requis côté service.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Aucune suggestion indiquée.
- **Erreur** — Erreur IA dédiée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Brouillon modifiable, suggestions retirées après envoi.
- **Limites** — Contexte récent transmis sur demande. Pas de rédaction automatisée en arrière-plan.
- **Sources** — [Messages.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Messages.tsx) · [messageLines.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/messageLines.ts) · [MessageComposer.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MessageComposer.tsx) · [aiErrors.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/aiErrors.ts)

## WEB066 · Réglages du compte

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le forfait, le tarif mensuel et le premier numéro. Accéder aux missions, langue, appels, sécurité, intégrations, gestion des données et indication de recours. Le lien administrateur dépend des diagnostics.
- **Conditions et autorisations** — Session. Lien de sélection sur le site uniquement pour Gratuit sans numéro.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Sans numéro, la ligne d’identité est omise.
- **Erreur** — Erreur du diagnostic masque le lien administratif.
- **Hors ligne** — Fonction locale si la page et ses données sont déjà ouvertes.
- **Succès** — Navigation par les cartes ou ancres de section.
- **Limites** — Ne présente pas toutes les lignes dans l’en-tête du forfait.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx)

## WEB067 · Consommation mensuelle

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Visualiser appels entrants et sortants, textos, MMS envoyés et minutes entre applications selon les limites fournies. Avertissement dès 80 %, plafond atteint à 100 %.
- **Conditions et autorisations** — Plafonds effectifs du serveur, sinon forfait plus bonifications applicables.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Valeurs illimitées, nulles ou inconnues omises.
- **Erreur** — Aucune alerte distincte si anciennes limites indisponibles.
- **Hors ligne** — Dernières valeurs du profil uniquement.
- **Succès** — Barres plafonnées à 99 % tant que la limite exacte n’est pas atteinte.
- **Limites** — Aucun coût facturé certifié par ces barres.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [usage.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/usage.ts)

## WEB068 · Changer de forfait

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir mensuel ou annuel, lire l’économie puis demander une unité en paiement externe.
- **Conditions et autorisations** — Gratuit vers Essentiel 12,99 ou Premium 29,99 CAD par mois. Essentiel vers Premium. Annuel au prix de 11 mois hors taxes.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Autres forfaits, aucune montée proposée ici.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Redirection de paiement prévue.
- **Limites** — Aucune modification ni transaction réalisée.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## WEB069 · Option Sans pub

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Voir l’offre mensuelle et le bouton d’abonnement séparé.
- **Conditions et autorisations** — Gratuit et Essentiel sans exemption. 3,99 CAD par mois hors taxes.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Absente si déjà sans publicité.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Redirection de paiement prévue.
- **Limites** — Prix annuel de 29,99 CAD prévu au catalogue partagé mais aucun sélecteur annuel sur ce bouton. Aucun achat.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [addons.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/addons.ts)

## WEB070 · Portail de facturation

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Demander l’adresse du portail du fournisseur de facturation puis y accéder.
- **Conditions et autorisations** — Tous les forfaits sauf Gratuit.
- **Chargement** — Aucun indicateur spécifique.
- **Vide** — Bouton absent en Gratuit.
- **Erreur** — Pas de traitement d’erreur local dédié.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Navigation externe prévue.
- **Limites** — Fonctions et factures du fournisseur non vérifiées.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx)

## WEB071 · Identifiant @nom

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher le pseudo existant ou en choisir un et enregistrer. L’obtention peut déclencher la récompense de mission.
- **Conditions et autorisations** — 3 à 20 lettres latines minuscules ou chiffres, points ou soulignements internes sans séparateurs consécutifs. Noms réservés exclus.
- **Chargement** — Formulaire masqué pendant lecture.
- **Vide** — Commande bloquée si moins de trois caractères saisis.
- **Erreur** — Erreur d’écriture indiquée. Erreur initiale peut afficher le formulaire vide.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Relecture du pseudo attribué.
- **Limites** — Aucune commande de renommage dans cette vue.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [handles.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/handles.ts)

## WEB072 · Activer les notifications

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Demander la permission navigateur, enregistrer l’abonnement puis vérifier les missions gagnées.
- **Conditions et autorisations** — Service worker, PushManager, notifications et permission.
- **Chargement** — Bouton bloqué durant la demande.
- **Vide** — Rubrique masquée si navigateur incompatible.
- **Erreur** — Si refus, indication sans bouton. Si erreur, relecture de l’état local.
- **Hors ligne** — Enregistrement serveur impossible.
- **Succès** — Interrupteur marqué actif.
- **Limites** — Abonnement local ne prouve pas la réception réelle.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [webPush.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/webPush.ts)

## WEB073 · Retirer les notifications

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Demander le retrait serveur puis celui du navigateur.
- **Conditions et autorisations** — Abonnement actif sur ce navigateur.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans abonnement, aucun retrait.
- **Erreur** — Erreur serveur ignorée. Relecture de l’état local si problème navigateur.
- **Hors ligne** — Retrait distant incertain.
- **Succès** — Affichage désactivé prévu.
- **Limites** — Option locale au navigateur, aucune modification effectuée.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [webPush.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/webPush.ts)

## WEB074 · Adresse de service 9-1-1

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Renseigner rue, unité facultative, municipalité, province ou territoire et code postal canadien. Normaliser le code avant enregistrement.
- **Conditions et autorisations** — Session. Canada seulement, Québec initial. La municipalité sert à l’adresse réglementaire, jamais à chercher un numéro.
- **Chargement** — Formulaire disponible avant préremplissage.
- **Vide** — Absence d’adresse signalée. Lecture 404 assimilée à aucune adresse.
- **Erreur** — Code postal incorrect signalé. Rue ou ville vide bloque sans erreur dédiée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation de sauvegarde et actualisation du profil.
- **Limites** — Validation de format sans preuve de desserte ou de localisation réelle.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [address.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/address.ts)

## WEB075 · Avis 9-1-1

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les paragraphes dans la langue active, cocher et confirmer la version fournie.
- **Conditions et autorisations** — Uniquement si avis encore non accepté et texte disponible.
- **Chargement** — Lecture séparée de l’avis.
- **Vide** — Texte non affiché si déjà accepté.
- **Erreur** — Échec de lecture silencieux, échec de confirmation affiché.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Mise à jour du profil.
- **Limites** — L’acceptation n’établit pas la disponibilité du service d’urgence.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx)

## WEB076 · Messages commerciaux

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir séparément le consentement aux communications commerciales.
- **Conditions et autorisations** — Session. Choix enregistré avec version et origine web.
- **Chargement** — Cases bloquées durant lecture.
- **Vide** — Par défaut non coché.
- **Erreur** — Erreur affichée, retour à la valeur précédente si écriture refusée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation de préférence.
- **Limites** — Aucun consentement changé, aucun courriel envoyé.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx)

## WEB077 · Personnalisation publicitaire

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Activer ou retirer la personnalisation indépendamment de l’option Sans pub.
- **Conditions et autorisations** — Consentement explicite. Désactivation appliquée avant réponse, activation après succès.
- **Chargement** — Cases bloquées durant lecture.
- **Vide** — Par défaut publicité non personnalisée.
- **Erreur** — Erreur de sauvegarde rétablit le bouton, le moteur peut rester en mode non personnalisé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Préférence utilisée aux demandes suivantes.
- **Limites** — La désactivation de la personnalisation ne supprime pas les emplacements.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [Ads.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/ads/Ads.tsx)

## WEB078 · Consentement et budget IA

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Lire la notice, consulter utilisation et plafond mensuel CAD ou indication de service non configuré, autoriser ou retirer.
- **Conditions et autorisations** — Consentement IA distinct. Certaines fonctions dépendent aussi du forfait.
- **Chargement** — Lecture séparée du statut et des consentements.
- **Vide** — Budget nul signalé.
- **Erreur** — Erreur d’état IA ignorée, échec d’enregistrement signalé et bouton rétabli.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation d’octroi ou de retrait.
- **Limites** — Consentement seul insuffisant pour débloquer un service sans budget.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx)

## WEB079 · Export des données

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Demander les données puis télécharger un fichier JSON daté.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Aucun indicateur spécifique.
- **Vide** — Aucune vue de contenu vide.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation de lancement du téléchargement.
- **Limites** — Aucun export de compte effectué. Le navigateur contrôle la sauvegarde.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx)

## WEB080 · Suppression de compte

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Confirmation native, confirmation renforcée si demandée, puis suppression et fin de session prévues.
- **Conditions et autorisations** — Action sensible réservée au compte connecté.
- **Chargement** — Dialogue au besoin.
- **Vide** — Annulation conserve le compte.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Message de fin prévu dans le code.
- **Limites** — Destructif. Aucune action entreprise.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB081 · Fermeture de session

Portail web · `/compte` · **Implémenté, non prouvé en production**

- **Parcours** — Le bouton du compte demanderait la fin de session au service.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Aucun indicateur spécifique.
- **Vide** — Sans objet.
- **Erreur** — Aucune erreur dédiée dans ce bouton.
- **Hors ligne** — État serveur non vérifiable hors ligne.
- **Succès** — Le routage privé renvoie le visiteur vers la connexion.
- **Limites** — Commande documentée uniquement. Aucune déconnexion.
- **Sources** — [Account.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Account.tsx) · [SessionProvider.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/auth/SessionProvider.tsx)

## WEB082 · Réglages téléphoniques

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter le rappel des urgences, le renvoi, les heures de tranquillité, le blocage et la messagerie vocale. Retour au compte.
- **Conditions et autorisations** — Session. Confirmation renforcée possible pour les modifications du profil.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Valeurs par défaut si réglages absents.
- **Erreur** — Erreurs par section.
- **Hors ligne** — Données déjà reçues uniquement.
- **Succès** — Actualisation du profil après modification protégée.
- **Limites** — La réussite de l’écriture ne valide pas un acheminement réel.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB083 · Renvoi immédiat ou désactivé

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir Désactivé ou Toujours. Saisir le numéro cible puis enregistrer.
- **Conditions et autorisations** — Premium et Affaires. Numéro nord-américain hors 911.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Cible requise pour activer.
- **Erreur** — Erreur de cible ou de sauvegarde.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — État enregistré annoncé.
- **Limites** — Aucun renvoi international ou multiple depuis cette section.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB084 · Renvoi après non-réponse

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir Sur non-réponse, destination et délai de sonnerie entier.
- **Conditions et autorisations** — Premium et Affaires. Délai entre 5 et 60 secondes, 20 par défaut.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Cible requise.
- **Erreur** — Délai invalide ou erreur de destination signalés.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Sauvegarde du mode et du délai.
- **Limites** — Pas de délai différent selon le jour.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB085 · Ne pas déranger et horaire

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Activer en continu ou programmer une plage quotidienne. Début et fin proposés à 22 h et 7 h. Désactiver et enregistrer pour retirer l’horaire.
- **Conditions et autorisations** — Heures valides et distinctes.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Pas de plage en mode continu.
- **Erreur** — Erreur d’horaires ou de sauvegarde.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Même plage appliquée aux sept jours.
- **Limites** — Une seule plage reprise depuis la première existante. L’édition remplace les variantes journalières.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB086 · Liste de blocage

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les numéros, ajouter un numéro avec étiquette facultative de 60 caractères, ou le débloquer.
- **Conditions et autorisations** — Numéro nord-américain. 911 exclu. Les textes bloqués sont écartés selon le contrat partagé.
- **Chargement** — Indicateur initial et ajout verrouillé.
- **Vide** — Liste vide signalée.
- **Erreur** — Reprise de lecture et erreurs spécifiques du numéro.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Actualisation de la liste.
- **Limites** — Aucun import groupé et aucune gestion des pseudos ici.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB087 · Traitement des appels bloqués

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir rejet ou messagerie vocale pour la liste.
- **Conditions et autorisations** — Rejet par défaut.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Liste vide possible.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Mise à jour du profil.
- **Limites** — Option globale, aucun choix par expéditeur.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB088 · Écouter l’annonce

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter le statut standard ou personnalisé puis lancer le lecteur du navigateur si lien disponible.
- **Conditions et autorisations** — Disponibilité serveur, fonctionnalité prévue dès Essentiel.
- **Chargement** — Indicateur de chargement.
- **Vide** — Annonce par défaut sans lecteur.
- **Erreur** — Erreur des réglages affichée.
- **Hors ligne** — Audio non préchargé.
- **Succès** — Lecture du fichier sur action.
- **Limites** — Pas de voix de synthèse configurable dans ce lecteur.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB089 · Enregistrer une annonce au micro

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Autoriser le micro, enregistrer, arrêter ou annuler. Convertir en WAV et préécouter localement. Interruption si appel ou page masquée.
- **Conditions et autorisations** — Fonction autorisée et navigateur compatible avec MediaRecorder et OfflineAudioContext. 60 secondes au maximum.
- **Chargement** — Demande, décompte puis conversion.
- **Vide** — Commande absente sans compatibilité.
- **Erreur** — Message en cas de refus ou de conversion impossible.
- **Hors ligne** — Brouillon local si page chargée.
- **Succès** — Fichier prêt à écouter, écarter ou transmettre.
- **Limites** — N’active pas l’annonce tant que le fichier n’a pas été enregistré au serveur.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts) · [GreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/GreetingRecorder.tsx) · [greetingWav.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/greetingWav.ts)

## WEB090 · Téléverser l’annonce

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir MP3 ou WAV, préécouter si possible, retirer ou transférer et appliquer.
- **Conditions et autorisations** — Option disponible, 5 Mio maximum et durée annoncée de 60 secondes.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans fichier, envoi bloqué.
- **Erreur** — Format ou poids non accepté, transfert ou sauvegarde échoués signalés.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Annonce mise à jour et brouillon retiré.
- **Limites** — Le formulaire de fichier vérifie type et poids, sans mesurer directement la durée.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## WEB091 · Annonce par appel

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Le bouton demanderait un appel d’enregistrement au fournisseur.
- **Conditions et autorisations** — Annonce disponible au compte.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Option absente sans droit.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Statut de demande d’appel affiché.
- **Limites** — Aucun appel déclenché. Fin d’enregistrement non attestée.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB092 · Restaurer l’annonce standard

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Commande de retour à l’annonce par défaut.
- **Conditions et autorisations** — Annonce personnalisée présente.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Bouton absent si aucun enregistrement.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Le code prévoit une confirmation après changement.
- **Limites** — Aucune restauration ni modification effectuée.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB093 · Messagerie vers courriel

Portail web · `/compte/appels` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher l’adresse de destination et le commutateur d’acheminement.
- **Conditions et autorisations** — Droit serveur, prévu dès Essentiel. Sans adresse, activation interdite et désactivation possible si déjà active.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Indication sans adresse ou forfait requis.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation de préférence prévue.
- **Limites** — Aucune adresse modifiable ici. Aucun envoi ni changement effectué.
- **Sources** — [CallSettings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/CallSettings.tsx) · [callControls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/callControls.ts)

## WEB094 · Appareils et sessions

Portail web · `/compte/securite` · **Implémenté, non prouvé en production**

- **Parcours** — Lister appareil, session courante, dernière activité, méthode, réseau si disponible et date de début. Retour au compte.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Indicateur de chargement.
- **Vide** — Mention de session unique sans autre appareil.
- **Erreur** — Erreur de liste affichée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Vue des sessions et rappel de minimisation.
- **Limites** — Pas de localisation précise affichée.
- **Sources** — [Security.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Security.tsx)

## WEB095 · Révocation de sessions

Portail web · `/compte/securite` · **Implémenté, non prouvé en production**

- **Parcours** — Option individuelle, y compris session courante après confirmation, ou révocation groupée des autres après confirmation.
- **Conditions et autorisations** — Session active. La révocation individuelle d’une autre session n’affiche pas cette même confirmation.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Pas de bouton groupé sans autre session.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Relecture et nombre révoqué pour l’action groupée prévus.
- **Limites** — Aucune révocation ni déconnexion.
- **Sources** — [Security.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Security.tsx)

## WEB096 · Consulter les clés d’accès

Portail web · `/compte/securite` · **Implémenté, non prouvé en production**

- **Parcours** — Lire nom, état synchronisé, création et dernier usage des clés. Voir les exigences d’authentification professionnelle.
- **Conditions et autorisations** — Compte et statut de sécurité.
- **Chargement** — Indicateur de chargement.
- **Vide** — Aucune clé signalée.
- **Erreur** — Fonction désactivée ou navigateur incompatible distingués.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Clés affichées par appareil logique.
- **Limites** — L’état de sauvegarde ne prouve pas la disponibilité d’un appareil.
- **Sources** — [Security.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Security.tsx)

## WEB097 · Ajouter une clé d’accès

Portail web · `/compte/securite` · **Implémenté, non prouvé en production**

- **Parcours** — Lancer le dialogue système, créer la clé et vérifier la réponse.
- **Conditions et autorisations** — WebAuthn disponible et activé. Confirmation renforcée si exigée.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Bouton absent si non pris en charge.
- **Erreur** — Annulation système silencieuse, erreur sinon.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Liste et état de sécurité rechargés.
- **Limites** — Aucune clé créée.
- **Sources** — [Security.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Security.tsx) · [passkeys.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/passkeys.ts) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB098 · Retirer une clé

Portail web · `/compte/securite` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir une clé et confirmer la demande.
- **Conditions et autorisations** — Confirmation renforcée éventuelle.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans clé, aucun retrait.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Liste actualisée après succès prévu.
- **Limites** — Aucune clé retirée.
- **Sources** — [Security.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Security.tsx) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB099 · Confirmation renforcée

Portail web · `/compte/securite` · **Implémenté, non prouvé en production**

- **Parcours** — Confirmer maintenant ou depuis le dialogue d’une action sensible, via clé d’accès ou code reçu par texto. Annuler dans la fenêtre le cas échéant.
- **Conditions et autorisations** — Clé compatible déjà inscrite ou téléphone disponible. Saisie de 4 à 10 caractères. Confirmation récente prévue pour dix minutes.
- **Chargement** — Lecture du statut puis boutons bloqués durant vérification.
- **Vide** — Avertissement si aucun moyen.
- **Erreur** — Annulation de clé ignorée, autres erreurs affichées.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Durée restante arrondie à la minute supérieure. Reprise unique de l’action si déclenchée par le service.
- **Limites** — Aucun code demandé ni aucune action sensible testée.
- **Sources** — [Security.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Security.tsx) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB100 · Diagnostics de téléphonie

Portail web · `/compte/admin` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter état du compte fournisseur, solde facultatif, application vocale, pays, seuils de consommation et concordance des numéros.
- **Conditions et autorisations** — Personnel MIMT autorisé uniquement. Pays hors CA et US signalés.
- **Chargement** — Indicateur de chargement.
- **Vide** — Seuils absents et application manquante signalés.
- **Erreur** — Accès refusé distinct de l’erreur avec reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Indications de concordance par numéro.
- **Limites** — Aucun contrôle réel du compte fournisseur effectué.
- **Sources** — [AdminTwilio.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/AdminTwilio.tsx)

## WEB101 · Import de numéro existant

Portail web · `/compte/admin` · **Implémenté, non prouvé en production**

- **Parcours** — Formulaire d’import d’une ligne déjà présente chez le fournisseur.
- **Conditions et autorisations** — Personnel autorisé et confirmation renforcée éventuelle. Format +1 suivi de dix chiffres.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Bouton inactif tant que saisie incomplète.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Avertissements éventuels et relecture des diagnostics prévus.
- **Limites** — Ne constitue pas une recherche publique ni une acquisition. Aucun import.
- **Sources** — [AdminTwilio.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/AdminTwilio.tsx) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB102 · Intégrations du compte

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les cartes indépendantes Agenda et partenaires puis revenir au compte.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Indicateur sur chaque carte.
- **Vide** — Une fonction 404 est annoncée à venir.
- **Erreur** — Autres erreurs affichées dans la carte.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — État des deux services.
- **Limites** — Disponibilité soumise à la configuration serveur.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx)

## WEB103 · Accès à Google Agenda

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Voir statut, tarif ou offre d’essai et bouton de souscription, sinon accès aux forfaits.
- **Conditions et autorisations** — Inclus Affaires et Pro. Essentiel et Premium à 3,95 CAD par mois avant taxes. Essai de 14 jours si admissible.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Pas d’offre si droit déjà acquis.
- **Erreur** — Configuration manquante signalée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Redirection de paiement prévue.
- **Limites** — Le bouton passe par une souscription mensuelle même pour l’essai. Aucun paiement.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx) · [addons.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/addons.ts)

## WEB104 · Autorisation de l’agenda

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Lire la notice, demander la liaison OAuth, consulter le retour, compte, calendrier cible et dernière synchronisation. Relancer si autorisation à renouveler.
- **Conditions et autorisations** — Service configuré et droit actif. Confirmation renforcée éventuelle.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Aucune date sans synchronisation.
- **Erreur** — Refus, droits insuffisants et retour en erreur distingués.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Statut de liaison affiché.
- **Limites** — Aucune autorisation externe demandée.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB105 · Synchroniser des événements

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Activer séparément appels, appels manqués, vocaux et résumés. L’inclusion du contenu est une case distincte accompagnée d’une explication.
- **Conditions et autorisations** — Agenda connecté.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Réglages absents sans liaison.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Réglages remplacés par la réponse du serveur.
- **Limites** — Aucun contrôle de livraison individuel sur cette carte.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx)

## WEB106 · Retrait de l’agenda

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Le retrait passe par une confirmation et une vérification renforcée éventuelle.
- **Conditions et autorisations** — Agenda connecté.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Commande absente si non connecté.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Actualisation du statut prévue.
- **Limites** — Aucune déconnexion effectuée.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB107 · Autorisations partenaires et reçu

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Voir partenaires, identité légale et contact, ancienneté, droits, finalités et avertissement de consentement obsolète. Déplier le reçu avec action, date, versions, appareil et réseau.
- **Conditions et autorisations** — Liens existants approuvés par le membre.
- **Chargement** — Indicateur de chargement.
- **Vide** — Aucun partenaire signalé ou reçu absent.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Reçu déjà chargé consultable.
- **Succès** — Transparence sur les accès accordés.
- **Limites** — Le reçu dépend des informations conservées par le serveur.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx)

## WEB108 · Disponibilité auprès d’un partenaire

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir disponible, occupé, hors ligne ou laisser le partenaire décider. Lire l’état effectif.
- **Conditions et autorisations** — Lien existant, choix personnel prioritaire.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Choix vide délègue la disponibilité.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — État relu après sauvegarde.
- **Limites** — Distinct du mode Ne pas déranger du téléphone.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partners.ts)

## WEB109 · Journal des accès partenaires

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Déplier ou refermer le journal d’un lien, lire les accès accordés ou refusés et la durée de conservation retournée.
- **Conditions et autorisations** — Lien actif.
- **Chargement** — Aucun indicateur spécifique.
- **Vide** — Aucun événement signalé.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Entrées rendues à la demande.
- **Limites** — Pas d’export ni d’historique au-delà de la rétention affichée.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx)

## WEB110 · Révocation d’accès partenaire

Portail web · `/compte/integrations` · **Implémenté, non prouvé en production**

- **Parcours** — Retirer une autorisation ou la liaison entière après confirmation. Avertissement spécifique au dernier droit.
- **Conditions et autorisations** — Lien actif.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans lien, aucune action.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Message et relecture de la liste prévus.
- **Limites** — La suppression du dernier droit peut délier le partenaire. Aucune révocation effectuée.
- **Sources** — [Integrations.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Integrations.tsx)

## WEB111 · Demande MIMT Connect

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Examiner le code fourni par lien ou saisi manuellement. Distinguer nouvelle liaison et extension. Lire identité, profil, contact de confidentialité, conditions et finalités.
- **Conditions et autorisations** — Session requise. Saisie manuelle de 8 à 12 caractères. Paramètre de demande facultatif.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Formulaire sans aperçu tant que le code n’est pas vérifié.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Autorisations déjà accordées précochées.
- **Limites** — La vérification seule ne vaut pas approbation.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx)

## WEB112 · Consentir ou annuler

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner les accès, lire la version, approuver avec vérification renforcée éventuelle ou annuler.
- **Conditions et autorisations** — Toutes les autorisations obligatoires et au moins une case requises.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Absence de choix ou droits manquants signalés.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Reçu annoncé et accès à la gestion des intégrations.
- **Limites** — Aucun lien ni droit accordé.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [StepUp.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/StepUp.tsx)

## WEB113 · Droit partenaire · Métadonnées d’appel

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Accès aux numéros, heures, durées et crédits des seuls appels rattachés au partenaire.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Autres appels, textos, contacts et vocaux personnels exclus.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB114 · Droit partenaire · Appels délégués

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Autoriser le lancement après réponse du membre, avec sa ligne choisie. Minutes à la charge du partenaire.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Canada et États-Unis, sans urgences ni surtaxe. Aucun appel testé.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB115 · Droit partenaire · Ligne partenaire

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Autoriser le choix parmi les numéros MIMT actifs pour les appels du partenaire.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Aucune permission d’achat, de portage ou d’abandon.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB116 · Droit partenaire · Statut d’abonnement

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Partager le forfait, son statut, sa fin de période et la capacité d’appeler.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Sans factures ni moyens de paiement ou faculté de modification.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB117 · Droit partenaire · Suivi du portage

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Partager numéro transféré, statut et date attendue.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Coordonnées du titulaire, compte de départ, signature et NIP exclus.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB118 · Droit partenaire · Disponibilité déléguée

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Permettre une disponibilité par horaire pour les groupes du partenaire, avec visibilité du choix personnel.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Le choix personnel reste prioritaire.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB119 · Droit partenaire · Enregistrements du partenaire

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Autoriser les enregistrements des seuls appels des groupes concernés, lorsque activés avec avis et lien de 15 minutes.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Hors autres appels, vocaux et transcriptions.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB120 · Droit partenaire · Consultation vidéo déléguée

Portail web · `/lier` · **Implémenté, non prouvé en production**

- **Parcours** — Autoriser la création de réunions avec titre, horaire et référence et le suivi de statut par le partenaire.
- **Conditions et autorisations** — Seulement si demandé dans l’aperçu. Finalité et caractère obligatoire indiqués.
- **Chargement** — Attend la vérification du code.
- **Vide** — Case absente si non demandée.
- **Erreur** — Approbation bloquée en l’absence d’un droit requis.
- **Hors ligne** — Choix local sans validation possible.
- **Succès** — Inclus dans la demande finale si coché.
- **Limites** — Le membre anime. Le droit n’autorise ni présence du partenaire, écoute, enregistrement, résumé IA ou lecture des autres réunions.
- **Sources** — [PartnerLink.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PartnerLink.tsx) · [partnerScopes.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/partnerScopes.ts)

## WEB121 · Accès à l’assistant

Portail web · `/aide` · **Implémenté, non prouvé en production**

- **Parcours** — Lire la notice sur le traitement des questions par Anthropic hors Canada et l’absence d’accès au compte annoncée. Accepter ou gérer le retrait depuis le compte.
- **Conditions et autorisations** — Service configuré et consentement IA.
- **Chargement** — Indicateur de chargement.
- **Vide** — Indisponibilité et voie de contact indiquées.
- **Erreur** — Statut inaccessible traité comme indisponible. Erreur d’accord non rendue sur l’écran initial.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Statut rechargé et conversation proposée.
- **Limites** — Aucun consentement modifié.
- **Sources** — [HelpAssistant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/HelpAssistant.tsx)

## WEB122 · Questions et orientation humaine

Portail web · `/aide` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir au plus 1 500 caractères. Soumettre les 12 derniers tours au plus. Lire la réponse et le lien de contact si aide humaine requise.
- **Conditions et autorisations** — Service disponible et consentement accordé, quota mensuel.
- **Chargement** — Points de suspension et bouton bloqué.
- **Vide** — Invitation à poser une question.
- **Erreur** — Quota atteint distinct des erreurs de service.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Historique de la page actualisé, rappel d’urgence.
- **Limites** — Pas de transfert automatique ni de dossier de suivi. Aucun courriel envoyé.
- **Sources** — [HelpAssistant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/HelpAssistant.tsx)

## WEB123 · Pilote par texte

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir le panneau par bouton, Ctrl ou Cmd+K, ou barre oblique hors saisie. Entrer une instruction ou choisir un des quatre exemples. Échap ferme le panneau.
- **Conditions et autorisations** — Session, fonction serveur active. Commande de 500 caractères au plus et jusqu’à quatre actions.
- **Chargement** — Compréhension puis affichage progressif des étapes.
- **Vide** — Saisie vide bloque la demande.
- **Erreur** — Fonction désactivée ou échec signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Source IA ou règles affichée. Sans consentement, fournisseur ou budget IA, règles bilingues prévues.
- **Limites** — Les exemples envoient une commande. Aucun essai sur un compte réel.
- **Sources** — [PilotBar.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pilot/PilotBar.tsx) · [pilot.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/pilot.ts)

## WEB124 · Dicter au Pilote

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Demander le micro du navigateur, dicter dans la langue active et arrêter. La fin de reconnaissance soumet automatiquement le texte non vide.
- **Conditions et autorisations** — Service de reconnaissance vocale du navigateur disponible.
- **Chargement** — Indicateur d’écoute et texte provisoire.
- **Vide** — Aucun envoi sans parole reconnue.
- **Erreur** — Erreur de reconnaissance signalée.
- **Hors ligne** — Reconnaissance dépend du navigateur et service distant requis pour la commande.
- **Succès** — Texte transmis au Pilote.
- **Limites** — La voix peut être traitée par le service du navigateur. Pas de confirmation préalable de la transcription.
- **Sources** — [PilotBar.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pilot/PilotBar.tsx) · [pilot.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/pilot.ts) · [speech.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pilot/speech.ts)

## WEB125 · Pilote en lecture

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Naviguer vers messages, appels filtrés, vocaux, compte, réglages, aide, missions, réunions, boutique, commandes, transfert ou standard. Consulter consommation, missions, conversation et vocaux.
- **Conditions et autorisations** — Lectures sans validation d’écriture. Entreprise explicitée ou première entreprise, sinon assistant de création.
- **Chargement** — Défilement des étapes puis recherche de la cible pendant 3 secondes.
- **Vide** — Titre de page si cible introuvable.
- **Erreur** — Erreur de commande ou refus dans le journal.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Page remontée avec surbrillance de 2,6 secondes.
- **Limites** — La recherche de cible ne garantit pas qu’un élément paginé soit visible.
- **Sources** — [PilotBar.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pilot/PilotBar.tsx) · [pilot.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/pilot.ts) · [paths.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pilot/paths.ts)

## WEB126 · Pilote avec confirmation

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Examiner puis confirmer ou refuser l’envoi de texto, l’appel, le renvoi, Ne pas déranger, l’annonce par téléphone ou par défaut, le blocage ou déblocage, le pseudo, la réunion, les heures ou l’accueil d’entreprise.
- **Conditions et autorisations** — 120 secondes pour confirmer. Modifications d’entreprise réservées au propriétaire. Droits serveur propres à chaque action.
- **Chargement** — Décompte puis exécution.
- **Vide** — Sans proposition, aucune confirmation.
- **Erreur** — Expiration et refus signalés. Annulation envoyée sans retour d’erreur.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Étapes rapportées, profil relu si succès. La composition est demandée au moteur local après confirmation.
- **Limites** — Le journal marque la demande de composition réussie sans vérifier le retour du téléphone. Aucun changement effectué.
- **Sources** — [PilotBar.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pilot/PilotBar.tsx) · [pilot.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/pilot.ts)

## WEB127 · Suivi des missions

Portail web · `/missions` · **Implémenté, non prouvé en production**

- **Parcours** — Voir progression et récompenses à faire, en attente ou obtenues. Accéder au portefeuille et lire les règles sans tirage, valeur monétaire ou incitation à publier.
- **Conditions et autorisations** — 1 500 points de missions au maximum. Une récompense par événement admissible vérifié par le serveur.
- **Chargement** — Indicateur de chargement.
- **Vide** — Progression nulle si liste vide. Désactivation signalée.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Les missions en attente comptent dans la progression, anciennes minutes distinguées des points.
- **Limites** — Progression et crédit effectif sont distincts.
- **Sources** — [Missions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Missions.tsx) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/missions.ts) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/missions.ts)

## WEB128 · Missions de prise en main

Portail web · `/missions` · **Implémenté, non prouvé en production**

- **Parcours** — Vérification du cellulaire à la connexion, choix du pseudo, autorisation des notifications et installation mobile.
- **Conditions et autorisations** — Respectivement 150, 300, 150 et 300 points de base, sans achat.
- **Chargement** — Indicateur de chargement.
- **Vide** — Pas de raccourci direct de revérification du téléphone.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Accès au profil, aux notifications ou à l’annonce mobile.
- **Limites** — L’annonce mobile ne prouve pas une installation ni un crédit.
- **Sources** — [Missions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Missions.tsx) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/missions.ts) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/missions.ts)

## WEB129 · Missions liées aux abonnements

Portail web · `/missions` · **Implémenté, non prouvé en production**

- **Parcours** — Accéder au premier numéro, à l’invitation d’un ami ou au forfait annuel.
- **Conditions et autorisations** — Premier numéro 600 points. Conversion d’un ami en abonnement, mois Premium annoncé. Annuel, douze mois au prix de onze.
- **Chargement** — Indicateur de chargement.
- **Vide** — Sans événement, gain en attente ou à faire selon service.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Le serveur décide de l’attribution.
- **Limites** — Ces missions impliquent un achat. Aucun achat ni parrainage effectué.
- **Sources** — [Missions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Missions.tsx) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/missions.ts) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/missions.ts)

## WEB130 · Inviter un ami

Portail web · `/missions` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher code et lien, ouvrir le partage natif ou copier le lien à défaut.
- **Conditions et autorisations** — Premier paiement admissible de l’ami, 1 000 points au parrain selon contrat partagé.
- **Chargement** — Lecture du code.
- **Vide** — Aucune action sans référence.
- **Erreur** — Erreur de service affichée, annulation du partage ignorée.
- **Hors ligne** — Copie locale possible si déjà chargé.
- **Succès** — Confirmation de copie.
- **Limites** — Le partage seul ne donne rien. Aucun lien transmis.
- **Sources** — [Missions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Missions.tsx) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/missions.ts) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/missions.ts) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB131 · Avis de mission

Portail web · `/missions` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher une annonce de gain ou de mise en attente, ouvrir la liste ou fermer.
- **Conditions et autorisations** — Premier affichage de chaque état mémorisé par navigateur.
- **Chargement** — En arrière-plan.
- **Vide** — Aucun avis sans événement.
- **Erreur** — Erreur de lecture ignorée.
- **Hors ligne** — Une réponse serveur est nécessaire pour tout nouveau crédit.
- **Succès** — Annonce pendant 7 secondes.
- **Limites** — Peut réapparaître si stockage refusé.
- **Sources** — [Missions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Missions.tsx) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/missions.ts) · [missions.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/missions.ts) · [MissionToaster.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/MissionToaster.tsx)

## WEB132 · Portefeuille et historique

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Lire solde animé, cumul, points dus et mouvements datés avec signe. Lire plafonds quotidien et mensuel ainsi que l’expiration si fournie.
- **Conditions et autorisations** — Programme et règles du compte. Animation de 900 ms sauf réduction des mouvements.
- **Chargement** — Attend solde et catalogue.
- **Vide** — Historique vide ou programme désactivé signalés.
- **Erreur** — Reprise des deux requêtes.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Solde et historique visibles.
- **Limites** — Aucune valeur de retrait en argent ni transfert.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB133 · Façons de gagner

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Accéder aux missions, au forfait annuel et au partage ou à la copie du lien de parrainage. Lire primes et multiplicateurs avec date de fin.
- **Conditions et autorisations** — Règles de base de 10 points par dollar payé avant taxes et 1 000 par conversion admissible. Campagnes jusqu’à 3 fois ou 2 000 points fixes.
- **Chargement** — Partage désactivé sans code.
- **Vide** — Pas de bandeau sans campagne.
- **Erreur** — Annulation sans message, partage non pris en charge remplacé par copie.
- **Hors ligne** — Aucun nouveau crédit sans réseau.
- **Succès** — Présentation des possibilités et des échéances.
- **Limites** — Les montants réels dépendent des événements vérifiés. Aucun partage effectué.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB134 · Badge et annonces de points

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Voir le solde dans la navigation et fermer ou ouvrir un avis de nouveau crédit.
- **Conditions et autorisations** — Solde visible si programme actif ou solde positif. Trois crédits récents au plus par actualisation.
- **Chargement** — Lecture initiale puis événements points ou mission.
- **Vide** — Pas d’annonce à la première visite.
- **Erreur** — Erreurs ignorées.
- **Hors ligne** — Dernier solde en mémoire.
- **Succès** — Chaque avis reste 7 secondes.
- **Limites** — Dernier événement mémorisé localement, sans suivi continu garanti.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts) · [PointsNav.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/PointsNav.tsx)

## WEB135 · Échanger les points

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer prix, limites et motif d’indisponibilité. Confirmer ou annuler. Réutiliser la même référence de demande en cas de réponse incertaine.
- **Conditions et autorisations** — Éligibilité et solde validés par le service. Limites par mois civil UTC.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Carte désactivée si indisponible, points manquants affichés.
- **Erreur** — Erreur traduite et nouvelle tentative possible.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation, date de fin éventuelle et nouveau solde.
- **Limites** — Aucun échange effectué. Les disponibilités réelles proviennent du catalogue serveur.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB136 · Récompense · 30 minutes sortantes

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir cette carte et examiner le coût avant confirmation.
- **Conditions et autorisations** — Forfait payant. 300 points, maximum 4 par mois.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans offre renvoyée, carte absente.
- **Erreur** — Éligibilité ou solde insuffisant signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation prévue pour 30 minutes sortantes.
- **Limites** — Barème du catalogue partagé, aucune attribution testée.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB137 · Récompense · 100 minutes sortantes

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir cette carte et examiner le coût avant confirmation.
- **Conditions et autorisations** — Forfait payant. 1000 points, maximum 2 par mois.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans offre renvoyée, carte absente.
- **Erreur** — Éligibilité ou solde insuffisant signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation prévue pour 100 minutes sortantes.
- **Limites** — Barème du catalogue partagé, aucune attribution testée.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB138 · Récompense · 60 minutes entre applications

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir cette carte et examiner le coût avant confirmation.
- **Conditions et autorisations** — Gratuit. 150 points, maximum 4 par mois.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans offre renvoyée, carte absente.
- **Erreur** — Éligibilité ou solde insuffisant signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation prévue pour 60 minutes entre applications.
- **Limites** — Barème du catalogue partagé, aucune attribution testée.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB139 · Récompense · 50 textos entrants ou sortants

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir cette carte et examiner le coût avant confirmation.
- **Conditions et autorisations** — Forfait payant. 250 points, maximum 4 par mois.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans offre renvoyée, carte absente.
- **Erreur** — Éligibilité ou solde insuffisant signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation prévue pour 50 textos entrants ou sortants.
- **Limites** — Barème du catalogue partagé, aucune attribution testée.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB140 · Récompense · 7 jours sans publicité

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir cette carte et examiner le coût avant confirmation.
- **Conditions et autorisations** — Compte avec publicités. 200 points, maximum 4 par mois.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans offre renvoyée, carte absente.
- **Erreur** — Éligibilité ou solde insuffisant signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation prévue pour 7 jours sans publicité.
- **Limites** — Barème du catalogue partagé, aucune attribution testée.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB141 · Récompense · Crédit de 5 CAD sur la facture suivante

Portail web · `/points` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir cette carte et examiner le coût avant confirmation.
- **Conditions et autorisations** — Forfait payé via Stripe. 2000 points, maximum 1 par mois.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans offre renvoyée, carte absente.
- **Erreur** — Éligibilité ou solde insuffisant signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation prévue pour crédit de 5 cad sur la facture suivante.
- **Limites** — Barème du catalogue partagé, aucune attribution testée.
- **Sources** — [Points.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Points.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## WEB142 · Tableau de bord d’affiliation

Portail web · `/affilie` · **Implémenté, non prouvé en production**

- **Parcours** — Lire statut, inscriptions, clients payants, taux et durée. Voir les consignes de divulgation, conformité commerciale, marque, vie privée et autoparrainage.
- **Conditions et autorisations** — Session affiliée. Paramètres par défaut de 20 % du revenu net pendant 12 mois, modifiables selon le contrat.
- **Chargement** — Indicateur de chargement.
- **Vide** — 404 renvoie vers la candidature publique.
- **Erreur** — Reprise disponible, suspension indiquée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Mesures et conditions propres à l’affilié.
- **Limites** — Aucune inscription ou validation contractuelle entreprise.
- **Sources** — [Affiliate.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Affiliate.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## WEB143 · Lien d’affiliation

Portail web · `/affilie` · **Implémenté, non prouvé en production**

- **Parcours** — Copier séparément le code ou le lien, ou ouvrir le partage du navigateur avec repli sur la copie.
- **Conditions et autorisations** — Tableau accessible et autorisation du presse-papiers.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Sans tableau, aucun lien.
- **Erreur** — Annulation silencieuse.
- **Hors ligne** — Copie possible si déjà chargé.
- **Succès** — Copie confirmée.
- **Limites** — Aucun contenu partagé.
- **Sources** — [Affiliate.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Affiliate.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## WEB144 · Commissions et seuil

Portail web · `/affilie` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher en CAD montants en attente, payables et payés, progression vers le seuil et relevé daté de la base nette, du taux, du montant et de l’état.
- **Conditions et autorisations** — Rétention de 30 jours et seuil par défaut de 50 CAD ajustable.
- **Chargement** — Indicateur de chargement.
- **Vide** — Relevé vide signalé.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Solde manquant ou seuil atteint affiché.
- **Limites** — Aucune commande de versement ici.
- **Sources** — [Affiliate.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/Affiliate.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## WEB145 · Attribution du premier lien

Portail web · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Mémoriser le premier code aff admissible et la date puis demander l’attribution après connexion et joindre la référence au paiement si pertinent.
- **Conditions et autorisations** — Code alphanumérique normalisé de 6 à 12 caractères, fenêtre de 60 jours.
- **Chargement** — Aucun affichage.
- **Vide** — Sans code valide, aucune demande.
- **Erreur** — Échecs silencieux.
- **Hors ligne** — Stockage local si autorisé, pas d’attribution serveur hors ligne.
- **Succès** — Marque locale après réponse.
- **Limites** — Décision finale côté service. Aucun paiement effectué.
- **Sources** — [AffiliateAttribution.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/AffiliateAttribution.tsx) · [affiliate.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/affiliate.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## WEB146 · Entrée de la boutique

Portail web · `/services` · **Implémenté, non prouvé en production**

- **Parcours** — Rediriger vers /services/offres en remplaçant la route dans l’historique.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Attend la restauration de session et le profil.
- **Vide** — Sans objet.
- **Erreur** — Sans objet.
- **Hors ligne** — Navigation locale après restauration.
- **Succès** — Page des offres.
- **Limites** — Contenu dépendant du catalogue distant.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx)

## WEB147 · Catalogue de services

Portail web · `/services/offres` · **Implémenté, non prouvé en production**

- **Parcours** — Parcourir Toutes, Mobile, Internet résidentiel ou affaires, Autres dont téléphonie résidentielle, VoIP personnelle et affaires, et télévision. Saisir le code postal normalisé ou effacer la zone.
- **Conditions et autorisations** — Session. Télévision signalée à venir, sans commande.
- **Chargement** — Indicateur de chargement.
- **Vide** — Aucune offre dans la zone ou liste vide générale.
- **Erreur** — Code erroné signalé et reprise de la requête disponible.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Cartes avec prix mensuel, frais initiaux, durée, débit, données, minutes, réseau, eSIM et technologie selon produit.
- **Limites** — Code postal réservé à la couverture de services. Aucune sélection de numéro par ville.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/Offers.tsx) · [catalogText.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/catalogText.ts)

## WEB148 · Brouillon mobile

Portail web · `/services/offres` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir carte SIM ou eSIM si offerte, lire l’aperçu du sommaire puis continuer ou fermer.
- **Conditions et autorisations** — Offre mobile. eSIM présélectionnée si offerte.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans eSIM, seule la carte physique est proposée.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Ouverture du détail de commande créé.
- **Limites** — Aucun engagement ou achat déclenché pour cette revue.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/Offers.tsx) · [catalogText.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/catalogText.ts)

## WEB149 · Brouillon fixe ou VoIP

Portail web · `/services/offres` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le sommaire, fournir rue, unité facultative, municipalité, province et code postal pour service fixe. Continuer ou annuler.
- **Conditions et autorisations** — Adresse non demandée ici pour VoIP personnelle ou affaires.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Rue et municipalité obligatoires pour une adresse.
- **Erreur** — Validation des champs ou erreur API.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Navigation vers le brouillon.
- **Limites** — Aucune commande réelle créée.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/Offers.tsx) · [catalogText.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/catalogText.ts)

## WEB150 · Liste des commandes

Portail web · `/services/commandes` · **Implémenté, non prouvé en production**

- **Parcours** — Parcourir les cartes par service, référence d’offre et statut puis ouvrir le détail ou revenir au catalogue.
- **Conditions et autorisations** — Session MIMT requise.
- **Chargement** — Indicateur de chargement.
- **Vide** — Mention aucune commande.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Accès au suivi individuel.
- **Limites** — Pas de filtres ou d’export sur cette page.
- **Sources** — [Orders.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/Orders.tsx) · [catalogText.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/catalogText.ts)

## WEB151 · Dossier et chronologie

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Lire état, référence, prix, durée, frais éventuels, SIM, adresse, numéro, échéance, date d’acceptation et événements client, administration, système ou fournisseur.
- **Conditions et autorisations** — Commande accessible au client.
- **Chargement** — Indicateur initial.
- **Vide** — Champs non renseignés omis.
- **Erreur** — Motif d’échec éventuel et reprise des données.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Chronologie et étapes selon état.
- **Limites** — Pas d’édition générale du dossier après validation.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB152 · Actualisation fournisseur

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Demander explicitement une synchronisation puis relire le dossier.
- **Conditions et autorisations** — Commande hors brouillon, annulation achevée ou échec.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Action absente dans les états exclus.
- **Erreur** — Erreur de synchronisation séparée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Actualisation du détail.
- **Limites** — Nécessite le fournisseur. Aucune demande effectuée.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB153 · Contrat et consentements

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher les deux langues et la version. Accepter le sommaire, le code sans fil ou Internet le cas échéant, et le contrôle de crédit si engagement.
- **Conditions et autorisations** — Brouillon. Code sans fil si mobile, Internet si offre Internet. Crédit si durée supérieure à zéro mois.
- **Chargement** — Chargement du document puis soumission verrouillée.
- **Vide** — Sans document aucune soumission.
- **Erreur** — Accords manquants signalés. Version obsolète, nouveau sommaire et nouvelle acceptation demandés.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Soumission puis relecture prévues.
- **Limites** — Aucune acceptation, vérification de crédit ou commande passée.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx) · [catalog.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/catalog.ts)

## WEB154 · Installation et rendez-vous

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rendez-vous réservés, demander des disponibilités, choisir une plage puis réserver.
- **Conditions et autorisations** — Internet résidentiel ou affaires, téléphone résidentiel, référence fournisseur et état en attente fournisseur ou planifié.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Aucun créneau signalé.
- **Erreur** — Sélection manquante ou erreur fournisseur.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Plage et mise à jour du dossier prévues.
- **Limites** — Aucun rendez-vous pris.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB155 · Activation SIM physique

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Renseigner les 19 ou 20 chiffres de la carte physique ou lire son état et les quatre derniers chiffres.
- **Conditions et autorisations** — Mobile SIM, en attente du fournisseur avec référence pour activer.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Attente annoncée si commande non prête.
- **Erreur** — Identifiant incorrect signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — État de carte actualisé.
- **Limites** — Aucune activation réalisée.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB156 · Activation eSIM

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Fournir éventuellement un identifiant EID de 32 chiffres et demander l’activation.
- **Conditions et autorisations** — Mobile eSIM en attente du fournisseur, référence présente.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — EID facultatif, attente si commande non prête.
- **Erreur** — Longueur invalide ou erreur du service.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Données d’activation prévues après succès.
- **Limites** — Fournisseur et appareil compatibles requis, non testés.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB157 · Affichage du QR eSIM

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Demander à voir une eSIM existante, consulter le code généré dans le navigateur et les données d’installation manuelle, puis masquer.
- **Conditions et autorisations** — Profil eSIM existant non inactif ou activation réussie.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans profil, attente ou activation.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Code générable localement après réception des données.
- **Succès** — QR présenté avec avertissement de confidentialité.
- **Limites** — Aucun code réel consulté. L’apparition du QR ne confirme pas l’installation.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB158 · Transfert mobile sur commande

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Demander, refermer ou suivre un portage mobile. Numéro hors 911, fournisseur, titulaire, compte, NIP ou IMEI de 15 chiffres. Lire statut et date attendue.
- **Conditions et autorisations** — Commande mobile soumise, en contrôle de crédit ou en attente fournisseur, demande absente, rejetée ou annulée pour recommencer.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans demande, bouton si admissible.
- **Erreur** — Erreurs par champ et erreur de service.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Actualisation du dossier prévue.
- **Limites** — Différent du transfert fixe vers MIMT. Aucun transfert lancé.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB159 · Estimation d’annulation

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Demander le devis. Vérifier frais, appareil restant, total, essai et date d’effet.
- **Conditions et autorisations** — Brouillon, soumise, crédit, attente fournisseur, planifiée, active ou suspendue.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans devis, demande initiale seulement.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Devis visible avant toute confirmation.
- **Limites** — Aucun devis réel demandé. Un coût peut être exigible.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB160 · Conserver ou annuler la commande

Portail web · `/services/commandes/:orderId` · **Implémenté, non prouvé en production**

- **Parcours** — Conserver referme le devis. Confirmer demanderait l’annulation et relirait le dossier.
- **Conditions et autorisations** — Devis disponible pour commande admissible.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Sans devis, pas de confirmation.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — État mis à jour attendu.
- **Limites** — Aucune annulation ni transaction exécutée.
- **Sources** — [OrderDetail.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderDetail.tsx) · [OrderSteps.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/services/OrderSteps.tsx)

## WEB161 · Suivi des transferts fixes ou VoIP

Portail web · `/services/transfert` · **Implémenté, non prouvé en production**

- **Parcours** — Lister numéros, fournisseur, frais ou gratuité, signature, date confirmée, numéro temporaire et motif éventuel. Rappeler l’importance de l’adresse 9-1-1.
- **Conditions et autorisations** — Session. Signature requise, signé, transmis, action requise, date fixée, terminé, refusé et annulé distingués.
- **Chargement** — Indicateur de chargement.
- **Vide** — Liste vide signalée.
- **Erreur** — Erreur affichée avec commande de reprise.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Dossiers et commandes disponibles selon état.
- **Limites** — Les frais dépendent du dossier. Aucun transfert testé.
- **Sources** — [PortIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PortIn.tsx) · [portIn.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/portIn.ts)

## WEB162 · Nouvelle demande de portage

Portail web · `/services/transfert` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir 1 à 20 numéros sur lignes séparées, par virgule ou point-virgule. Préciser fournisseur, particulier ou entreprise, titulaire, signataire, courriel, compte, NIP facultatif et adresse de service.
- **Conditions et autorisations** — Numéros +1 hors 911 dédoublonnés après contrôle du volume. Association à une entreprise si propriétaire ou administrateur.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Champs obligatoires signalés.
- **Erreur** — Numéro, courriel, adresse et code postal validés, erreurs par champ.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Le code ajouterait le dossier et ouvrirait la signature.
- **Limites** — Aucune demande créée ni communication externe.
- **Sources** — [PortIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PortIn.tsx) · [portIn.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/portIn.ts)

## WEB163 · Date et ligne temporaire

Portail web · `/services/transfert` · **Implémenté, non prouvé en production**

- **Parcours** — Indiquer une date souhaitée et choisir éventuellement un numéro déjà actif, avec option de le garder après transfert.
- **Conditions et autorisations** — Ligne active du compte uniquement.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Sans ligne admissible, pas de choix de ligne active.
- **Erreur** — Erreur lors de la soumission globale.
- **Hors ligne** — Saisie locale seulement.
- **Succès** — Choix joints à la demande si renseignés.
- **Limites** — La date souhaitée ne constitue pas une date confirmée.
- **Sources** — [PortIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PortIn.tsx) · [portIn.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/portIn.ts)

## WEB164 · Lettre d’autorisation

Portail web · `/services/transfert` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les deux versions linguistiques, saisir le nom du signataire et accepter explicitement ou fermer sans signer.
- **Conditions et autorisations** — Statut en attente de signature.
- **Chargement** — Chargement de la lettre, envoi bloqué sans document.
- **Vide** — Nom et acceptation obligatoires.
- **Erreur** — Erreur de chargement ou de signature.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — État de demande actualisé prévu.
- **Limites** — La signature seule ne prouve pas la soumission au fournisseur. Aucun document signé.
- **Sources** — [PortIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PortIn.tsx) · [portIn.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/portIn.ts)

## WEB165 · Retirer une demande de portage

Portail web · `/services/transfert` · **Implémenté, non prouvé en production**

- **Parcours** — Demander une confirmation native avant le retrait.
- **Conditions et autorisations** — En attente de signature, signé, soumis, action requise ou date fixée.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Bouton absent après clôture.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Carte remplacée par l’état retourné.
- **Limites** — Aucune annulation effectuée.
- **Sources** — [PortIn.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/PortIn.tsx) · [portIn.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/portIn.ts)

## WEB166 · Agenda des réunions

Portail web · `/reunions` · **Implémenté, non prouvé en production**

- **Parcours** — Voir en direct d’abord, puis les rencontres prévues par date et les terminées en ordre inverse. Lire statut, titre, horaire local, espace, capacité et salle d’attente.
- **Conditions et autorisations** — Menu pour forfait avec vidéo ou membre d’entreprise. Accès personnel Premium, Affaires et Pro. Création en entreprise réservée au propriétaire ou administrateur.
- **Chargement** — Indicateur de chargement.
- **Vide** — Aucune réunion à venir indiquée, historique omis si vide.
- **Erreur** — Service non configuré distingué de l’erreur avec reprise. Forfait non inclus signalé.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Accès à la salle tant que la réunion n’est pas terminée.
- **Limites** — Pas de commande d’enregistrement.
- **Sources** — [Meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Meetings.tsx) · [shared.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/shared.ts) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/meetings.ts)

## WEB167 · Réunion instantanée

Portail web · `/reunions` · **Implémenté, non prouvé en production**

- **Parcours** — Créer avec titre par défaut et salle d’attente, puis ouvrir la préparation.
- **Conditions et autorisations** — Droit de création. Espace personnel prioritaire, sinon première entreprise administrée. Capacités prévues Premium 4, Affaires 25, Pro 100.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Commande absente sans droit.
- **Erreur** — Erreur de l’API traduite dans la page.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Réunion ajoutée puis navigation vers sa salle.
- **Limites** — Aucun choix explicite de l’entreprise pour cet accès rapide.
- **Sources** — [Meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Meetings.tsx) · [shared.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/shared.ts) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/meetings.ts)

## WEB168 · Planification

Portail web · `/reunions` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir titre de 120 caractères maximum, espace, date et heure locales facultatives, durée et salle d’attente activée par défaut. Créer ou annuler.
- **Conditions et autorisations** — Droit de création. Durées de 30, 60, 90, 120 ou 240 minutes, 60 par défaut.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Titre requis, durée désactivée sans début.
- **Erreur** — Validation du titre et erreur du service.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Fiche ajoutée à la liste.
- **Limites** — Pas de récurrence, modification ou fuseau distinct dans le formulaire.
- **Sources** — [Meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Meetings.tsx) · [shared.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/shared.ts) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/meetings.ts)

## WEB169 · Lien invité

Portail web · `/reunions` · **Implémenté, non prouvé en production**

- **Parcours** — Générer le lien, essayer la copie, puis afficher le champ sélectionnable en lecture seule.
- **Conditions et autorisations** — Gestion autorisée, rencontre non terminée. Lien de sept jours selon le contrat partagé.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Aucune commande si terminé.
- **Erreur** — Échec API indiqué. En cas de copie impossible, lien prêt à sélectionner.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Confirmation de copie ou lien disponible.
- **Limites** — Aucun lien réel créé.
- **Sources** — [Meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Meetings.tsx) · [shared.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/shared.ts) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/meetings.ts)

## WEB170 · Invitations nominatives

Portail web · `/reunions` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir les courriels séparés par espaces, virgules ou points-virgules. Dédupliquer, vérifier puis proposer l’envoi. Afficher un lien et un état par destinataire.
- **Conditions et autorisations** — Gestion autorisée et réunion non terminée. Maximum de 50 invitations par demande selon le contrat.
- **Chargement** — Commande temporairement désactivée pendant la requête.
- **Vide** — Aucune adresse signalée.
- **Erreur** — Adresses incorrectes listées et échec serveur affiché.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Liens individuels et résultat d’envoi prévus.
- **Limites** — Aucune invitation ni aucun courriel transmis.
- **Sources** — [Meetings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Meetings.tsx) · [shared.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/shared.ts) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/meetings.ts)

## WEB171 · Accès public par invitation

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la langue, lire titre, hôte et horaire éventuels, confidentialité et indication de salle d’attente. Saisir un nom de 60 caractères maximum pour rejoindre.
- **Conditions et autorisations** — Lien valide, réunion ouverte, sans compte MIMT.
- **Chargement** — Indicateur initial puis bouton verrouillé.
- **Vide** — Nom vide refusé.
- **Erreur** — Lien expiré, invalide et réunion terminée distingués.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Accès invité avec reprise du nom si l’on revient au formulaire.
- **Limites** — Aucune fonction de gestion de la réunion ou de création d’invitations.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [PreJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/PreJoin.tsx)

## WEB172 · Accès membre à la salle

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le titre et la capacité, préparer les appareils, demander un accès ou revenir à la liste.
- **Conditions et autorisations** — Session, accès à une réunion non terminée. Accès technique valable une heure, nouvel accès demandé en revenant.
- **Chargement** — Indicateur initial puis bouton occupé.
- **Vide** — Rencontre terminée, formulaire absent.
- **Erreur** — Erreur de détail avec reprise, erreur d’entrée indiquée.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Chargement différé de la salle puis actualisation des détails à la sortie.
- **Limites** — Une réunion peut durer jusqu’à quatre heures depuis la première entrée selon le contrat. Aucune session réelle testée.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [PreJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/PreJoin.tsx) · [meetings.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/meetings.ts)

## WEB173 · Préparation audio et vidéo

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Micro et caméra initialement sélectionnés. Permettre de les couper, choisir les sources disponibles et afficher la prévisualisation locale muette.
- **Conditions et autorisations** — Caméra demandée dès le formulaire sans accès audio pour cet aperçu. Micro si publication audio à l’entrée.
- **Chargement** — Demande de permission et énumération des appareils.
- **Vide** — Sources par défaut si aucune liste.
- **Erreur** — Avertissement si caméra indisponible ou refusée.
- **Hors ligne** — Aperçu local possible, salle distante inaccessible.
- **Succès** — Choix transmis à la salle. La caméra de prévisualisation s’arrête en quittant le formulaire.
- **Limites** — La permission caméra peut être sollicitée avant de cliquer sur Rejoindre.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx) · [PreJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/PreJoin.tsx)

## WEB174 · Attente d’admission

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Lire l’avis d’attente et le titre, ou quitter. Après admission activer les flux choisis.
- **Conditions et autorisations** — Participant marqué en attente par le service.
- **Chargement** — Attente sans décompte.
- **Vide** — Étape sautée si entrée directe.
- **Erreur** — Échec de publication après admission ignoré dans cette transition.
- **Hors ligne** — Connexion LiveKit requise.
- **Succès** — Accès à la scène avec les choix initiaux.
- **Limites** — Pas de délai d’admission garanti. Confidentialité des flux à vérifier avec le serveur.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB175 · Grille et son

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Voir mosaïque adaptative, caméras et partages. Démarrer le son si le navigateur le requiert et activer ou couper micro et caméra.
- **Conditions et autorisations** — Participant admis et permissions du navigateur.
- **Chargement** — Connexion LiveKit différée.
- **Vide** — Emplacement de participant sans image, invités en attente exclus.
- **Erreur** — Échecs de périphérique laissés au composant de conférence.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Flux audio et vidéo affichés selon les pistes reçues.
- **Limites** — Démonstration locale avec participants fictifs et commandes désactivées. Aucune preuve de qualité réelle.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB176 · Partage d’écran

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la source dans la boîte de capture, partager puis arrêter. Audio de partage demandé.
- **Conditions et autorisations** — Fonction de capture d’écran disponible et permission accordée.
- **Chargement** — Dialogue système.
- **Vide** — Commande masquée si incompatible.
- **Erreur** — Pas de message propre au portail en cas de refus.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Piste de partage dans la grille.
- **Limites** — Audio partagé selon navigateur et source.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB177 · Participants et main levée

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir ou fermer le panneau de présence, consulter le nombre de participants et sa propre indication. Lever ou baisser la main.
- **Conditions et autorisations** — Participant admis.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Pas d’icône de main au repos.
- **Erreur** — Échec de transmission ignoré.
- **Hors ligne** — Le changement peut rester uniquement local.
- **Succès** — Badge dans la grille et la liste.
- **Limites** — Aucune file ordonnée des demandes de parole.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB178 · Clavardage vidéo

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir le panneau, lire les messages par participant puis envoyer du texte.
- **Conditions et autorisations** — Salle active, maximum de 1 000 caractères.
- **Chargement** — Envoi bloqué pendant soumission.
- **Vide** — Mention de conversation vide, blanc refusé.
- **Erreur** — En cas d’échec, texte réinséré.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Messages montrés dans le panneau.
- **Limites** — Pas de pièce jointe ni d’archive permanente démontrée.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB179 · Changer les appareils en séance

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir le panneau des appareils, changer le microphone, la caméra et la sortie sonore.
- **Conditions et autorisations** — Sources accessibles au navigateur.
- **Chargement** — Liste issue du moteur de conférence.
- **Vide** — Sélecteur omis si liste vide.
- **Erreur** — Pas de retour d’échec dédié.
- **Hors ligne** — Salle distante nécessaire.
- **Succès** — Nouveau périphérique demandé au moteur.
- **Limites** — Sortie audio dépend du support navigateur.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB180 · Sortie individuelle

Portail web · `/reunion/:guestToken` · **Implémenté, non prouvé en production**

- **Parcours** — Commande de sortie ramenant au formulaire si la rencontre reste ouverte.
- **Conditions et autorisations** — Participant présent ou en attente.
- **Chargement** — Fin de la connexion vidéo.
- **Vide** — Formulaire masqué si rencontre terminée.
- **Erreur** — Une rupture peut aussi produire l’indication de sortie.
- **Hors ligne** — Impossible de rejoindre hors réseau.
- **Succès** — Avis de sortie ou de fin de réunion.
- **Limites** — Fonctionnalité décrite seulement. Aucune action sur une session réelle.
- **Sources** — [GuestJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/GuestJoin.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB181 · Préparation audio et vidéo

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Micro et caméra initialement sélectionnés. Permettre de les couper, choisir les sources disponibles et afficher la prévisualisation locale muette.
- **Conditions et autorisations** — Caméra demandée dès le formulaire sans accès audio pour cet aperçu. Micro si publication audio à l’entrée.
- **Chargement** — Demande de permission et énumération des appareils.
- **Vide** — Sources par défaut si aucune liste.
- **Erreur** — Avertissement si caméra indisponible ou refusée.
- **Hors ligne** — Aperçu local possible, salle distante inaccessible.
- **Succès** — Choix transmis à la salle. La caméra de prévisualisation s’arrête en quittant le formulaire.
- **Limites** — La permission caméra peut être sollicitée avant de cliquer sur Rejoindre.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx) · [PreJoin.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/PreJoin.tsx)

## WEB182 · Attente d’admission

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Lire l’avis d’attente et le titre, ou quitter. Après admission activer les flux choisis.
- **Conditions et autorisations** — Participant marqué en attente par le service.
- **Chargement** — Attente sans décompte.
- **Vide** — Étape sautée si entrée directe.
- **Erreur** — Échec de publication après admission ignoré dans cette transition.
- **Hors ligne** — Connexion LiveKit requise.
- **Succès** — Accès à la scène avec les choix initiaux.
- **Limites** — Pas de délai d’admission garanti. Confidentialité des flux à vérifier avec le serveur.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB183 · Grille et son

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Voir mosaïque adaptative, caméras et partages. Démarrer le son si le navigateur le requiert et activer ou couper micro et caméra.
- **Conditions et autorisations** — Participant admis et permissions du navigateur.
- **Chargement** — Connexion LiveKit différée.
- **Vide** — Emplacement de participant sans image, invités en attente exclus.
- **Erreur** — Échecs de périphérique laissés au composant de conférence.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Flux audio et vidéo affichés selon les pistes reçues.
- **Limites** — Démonstration locale avec participants fictifs et commandes désactivées. Aucune preuve de qualité réelle.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB184 · Partage d’écran

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la source dans la boîte de capture, partager puis arrêter. Audio de partage demandé.
- **Conditions et autorisations** — Fonction de capture d’écran disponible et permission accordée.
- **Chargement** — Dialogue système.
- **Vide** — Commande masquée si incompatible.
- **Erreur** — Pas de message propre au portail en cas de refus.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Piste de partage dans la grille.
- **Limites** — Audio partagé selon navigateur et source.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB185 · Participants et main levée

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir ou fermer le panneau de présence, consulter le nombre de participants et sa propre indication. Lever ou baisser la main.
- **Conditions et autorisations** — Participant admis.
- **Chargement** — Affichage immédiat à partir des données en mémoire.
- **Vide** — Pas d’icône de main au repos.
- **Erreur** — Échec de transmission ignoré.
- **Hors ligne** — Le changement peut rester uniquement local.
- **Succès** — Badge dans la grille et la liste.
- **Limites** — Aucune file ordonnée des demandes de parole.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB186 · Clavardage vidéo

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir le panneau, lire les messages par participant puis envoyer du texte.
- **Conditions et autorisations** — Salle active, maximum de 1 000 caractères.
- **Chargement** — Envoi bloqué pendant soumission.
- **Vide** — Mention de conversation vide, blanc refusé.
- **Erreur** — En cas d’échec, texte réinséré.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Messages montrés dans le panneau.
- **Limites** — Pas de pièce jointe ni d’archive permanente démontrée.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB187 · Changer les appareils en séance

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir le panneau des appareils, changer le microphone, la caméra et la sortie sonore.
- **Conditions et autorisations** — Sources accessibles au navigateur.
- **Chargement** — Liste issue du moteur de conférence.
- **Vide** — Sélecteur omis si liste vide.
- **Erreur** — Pas de retour d’échec dédié.
- **Hors ligne** — Salle distante nécessaire.
- **Succès** — Nouveau périphérique demandé au moteur.
- **Limites** — Sortie audio dépend du support navigateur.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB188 · Sortie individuelle

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Commande de sortie ramenant au formulaire si la rencontre reste ouverte.
- **Conditions et autorisations** — Participant présent ou en attente.
- **Chargement** — Fin de la connexion vidéo.
- **Vide** — Formulaire masqué si rencontre terminée.
- **Erreur** — Une rupture peut aussi produire l’indication de sortie.
- **Hors ligne** — Impossible de rejoindre hors réseau.
- **Succès** — Avis de sortie ou de fin de réunion.
- **Limites** — Fonctionnalité décrite seulement. Aucune action sur une session réelle.
- **Sources** — [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx) · [Stage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Stage.tsx) · [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx)

## WEB189 · Admission par l’hôte

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher la liste d’attente dans le panneau des participants et admettre chacun séparément.
- **Conditions et autorisations** — Rôle hôte et référence de réunion.
- **Chargement** — Commande bloquée pour la personne concernée.
- **Vide** — Aucune entrée à admettre si liste vide.
- **Erreur** — Erreur affichée sur la scène.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Le changement d’état permet la participation.
- **Limites** — Pas d’admission groupée ou d’exclusion explicite depuis ce panneau.
- **Sources** — [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx) · [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx)

## WEB190 · Fin pour tous

Portail web · `/reunions/:meetingId` · **Implémenté, non prouvé en production**

- **Parcours** — L’hôte peut demander la clôture pour tous après confirmation.
- **Conditions et autorisations** — Hôte avec identifiant de réunion.
- **Chargement** — Aucun indicateur dédié.
- **Vide** — Aucune commande pour les autres participants.
- **Erreur** — Erreur de service affichée. Indicateur local de fin fixé avant la réponse.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Avis de rencontre terminée et relecture prévus.
- **Limites** — Aucune réunion clôturée. Pas d’enregistrement ou de transcription au terme de la séance.
- **Sources** — [Room.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/Room.tsx) · [MeetingRoom.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/meetings/MeetingRoom.tsx)

## WEB191 · Reprise après vérification téléphonique

Portail web · `/billing/success` · **Implémenté, non prouvé en production**

- **Parcours** — L’API prévoit une reprise explicite après vérification. Dans cette version, la page attend une activation et ne propose pas l’action.
- **Conditions et autorisations** — Référence et jeton conservés dans le même onglet. L’API peut demander une vérification du titulaire.
- **Chargement** — Aucune reprise client implémentée.
- **Vide** — Onglet perdu ou stockage bloqué, référence locale indisponible.
- **Erreur** — Pas de traitement de la demande de vérification dans cet écran.
- **Hors ligne** — Requête impossible sans réseau. Aucun envoi différé prévu.
- **Succès** — Aucune reprise Web démontrée.
- **Limites** — Il manque un état confirmé de paiement en attente de vérification, le parcours de vérification lié au même compte et la reprise manuelle autorisée. Cette opération peut acheter une ligne. Aucun appel de reprise.
- **Sources** — [BillingResult.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/BillingResult.tsx) · [numberHold.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberHold.ts) · [numbers.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numbers.ts) · [numberProvisioning.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/services/numberProvisioning.ts)

---

Signé par **OpenAI Codex** · 13 décembre 2026 UTC · [code examiné](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc).
