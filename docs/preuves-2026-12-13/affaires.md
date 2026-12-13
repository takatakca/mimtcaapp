# Écrans et parcours · Affaires

[Sommaire](README.md) · 13 décembre 2026 UTC

Chaque entrée situe une action ou un état. L’état global concerne le parcours complet. Une capture d’écran ou un test automatisé peut confirmer un sous-ensemble. Consulter les [preuves par action](controle.md). Les limites font partie de la décision de mise en service.

## AFF001 · Entrée dans le parcours en cinq étapes

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Lancer la création. Si une entreprise existe déjà, privilégier celle du propriétaire puis la première trouvée.
- **Conditions et autorisations** — Session connectée.
- **Chargement** — Lecture de la session au montage.
- **Vide** — Sans offre admissible, lien vers les forfaits d’affaires en français ou en anglais.
- **Erreur** — Aucune erreur distincte prévue à ce stade.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — Affichage du formulaire ou redirection vers l’entreprise existante.
- **Limites** — Cette page ne crée pas une deuxième entreprise.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF002 · Nom et domaine d’activité

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir le nom et choisir restauration, commerce de détail, services professionnels, santé ou autre. Entrée ou Suivant, puis Retour disponible.
- **Conditions et autorisations** — Nom non vide après suppression des espaces, 120 caractères maximum.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Restauration par défaut, nom initialement vide sauf données transmises.
- **Erreur** — Erreur de nom après tentative de progression.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — Le type propose heures et accueil tant qu’ils n’ont pas été ajustés. Le titre de chaque étape reçoit le focus.
- **Limites** — Les informations transmises par le site peuvent préremplir nom et type.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF003 · Plages proposées

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir lundi à vendredi de 9 h à 17 h, lundi à samedi de 9 h à 18 h ou tous les jours de 11 h à 23 h.
- **Conditions et autorisations** — Compte Affaires ou Affaires Pro sans entreprise.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Restauration tous les jours, détail du lundi au samedi, autres en semaine.
- **Erreur** — Aucun contrôle supplémentaire pour les modèles fixes.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — Récapitulatif dans la langue de l’interface.
- **Limites** — Une seule plage quotidienne à ce stade, modification ultérieure possible.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF004 · Semaine personnalisée

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher les jours ouverts et définir une heure de début et une heure de fin communes.
- **Conditions et autorisations** — Au moins un jour et ouverture avant fermeture.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Lundi au vendredi de 9 h à 17 h au départ.
- **Erreur** — Un choix vide ou une fin antérieure bloque Suivant.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — La semaine est recalculée avec fermeture des jours omis.
- **Limites** — Pas de plage traversant minuit.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF005 · Fermeture les jours fériés du Québec

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Basculer l’interrupteur de fermeture et contrôler le résumé hebdomadaire.
- **Conditions et autorisations** — Compte Affaires ou Affaires Pro sans entreprise.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Activée par défaut.
- **Erreur** — Aucune erreur propre au commutateur.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — Ce choix alimente les heures et les indications fournies à la réception virtuelle.
- **Limites** — Les dates particulières se règlent ensuite dans Heures.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF006 · Accueil bilingue

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Modifier le texte généré en français et en anglais ou demander une nouvelle génération. Contrôler les touches 1 équipe, 2 IA si active, 0 message.
- **Conditions et autorisations** — Deux textes obligatoires de 1 000 caractères maximum chacun.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Le générateur emploie le nom et le secteur.
- **Erreur** — Champ manquant signalé en avançant.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — L’édition manuelle suspend les mises à jour automatiques.
- **Limites** — Après une modification manuelle, vérifier les annonces si l’IA change.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF007 · Écoute de l’accueil

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Lancer la synthèse française puis anglaise et arrêter à volonté.
- **Conditions et autorisations** — Synthèse vocale du navigateur requise.
- **Chargement** — Mention Arrêter pendant la lecture.
- **Vide** — Si la synthèse manque, un avis remplace la commande.
- **Erreur** — Une erreur de synthèse arrête l’indicateur, sans diagnostic détaillé.
- **Hors ligne** — Les voix disponibles dépendent du système.
- **Succès** — Retour à l’action Écouter à la fin.
- **Limites** — Les voix locales peuvent différer de la téléphonie réelle.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF008 · Choix de la réception IA

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Activer ou différer, consulter les quatre paragraphes de conditions et cocher l’accord si activée.
- **Conditions et autorisations** — Droits IA et standard automatique cumulés, consentement obligatoire si active.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Proposée active si admissible, sinon avis de fonction non incluse.
- **Erreur** — L’absence d’accord bloque la progression lorsque la fonction est active.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — La suite est autorisée et le scénario adapte les touches proposées.
- **Limites** — L’activation réelle dépend du serveur.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF009 · Données de la réception IA

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir adresse, offre ou menu et prix. Consulter les heures reprises et choisir si l’anglais est disponible.
- **Conditions et autorisations** — IA sélectionnée. Adresse de 300 caractères, offre et prix de 3 000 chacun.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Champs facultatifs. Français actif et anglais coché initialement.
- **Erreur** — Les limites de longueur sont imposées par les champs.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — Offre et prix alimentent les réponses, les heures et la destination de transfert sont préparées.
- **Limites** — Les indications textuelles ne synchronisent pas un catalogue tarifaire.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF010 · Numéro principal et revue

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner parmi les numéros déjà détenus puis revoir le résumé et revenir si nécessaire.
- **Conditions et autorisations** — États admis active, locked, grace et porting_in.
- **Chargement** — Étape locale, numéro et titre actifs, étapes franchies cochées.
- **Vide** — Premier numéro admissible présélectionné. Sans numéro, lien vers le site et création possible sans ligne.
- **Erreur** — Une absence de numéro ne bloque pas le lancement.
- **Hors ligne** — Saisie locale tant que la page reste ouverte, publication impossible sans réseau.
- **Succès** — Le lancement associera le numéro choisi à l’horaire.
- **Limites** — Aucun achat ni réservation dans ce sélecteur.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF011 · Création de l’entreprise et du poste 101

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Lancer la publication pour créer l’entreprise, le propriétaire et son poste 101 avec boîte vocale.
- **Conditions et autorisations** — Forfait admissible, formulaire terminé, nom du poste tronqué à 80 caractères.
- **Chargement** — Liste des phases avec état actif, terminé ou échoué.
- **Vide** — Nom du propriétaire remplacé par le nom d’entreprise s’il manque.
- **Erreur** — La phase défaillante est marquée et une reprise est proposée.
- **Hors ligne** — Publication impossible sans réseau.
- **Succès** — Identifiants mémorisés dans la page pour poursuivre l’installation.
- **Limites** — Aucune écriture avant cette action. Exécution non transactionnelle.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF012 · Construction du menu et routage initial

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Configurer l’IA si choisie, créer le menu, enregistrer la semaine puis définir le numéro principal et sa destination horaire si disponible.
- **Conditions et autorisations** — Après création du poste.
- **Chargement** — La progression affiche seulement les étapes applicables.
- **Vide** — Étapes IA et numéro omises si non sélectionnées.
- **Erreur** — Un échec de l’IA laisse poursuivre sans touche 2 et entraîne un avertissement final. Les autres échecs arrêtent le traitement.
- **Hors ligne** — Traitement sur le serveur requis.
- **Succès** — Ouvert vers le menu. Fermé vers IA active ou boîte générale. Touche 1 vers 101, 2 si IA, 0 et silence vers boîte, délai 6 secondes et un nouvel essai.
- **Limites** — Une annonce modifiée peut encore proposer une IA non activée.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF013 · Reprise de la publication

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Relancer après échec. Les étapes dotées d’un identifiant ou déjà terminées sont réutilisées.
- **Conditions et autorisations** — Après erreur de publication.
- **Chargement** — Retour aux étapes de publication.
- **Vide** — Sans erreur, aucun bouton de reprise.
- **Erreur** — Nouvelle erreur traduite et nouvel essai possible.
- **Hors ligne** — Reconnexion réseau nécessaire.
- **Succès** — La session tente de recharger les entreprises et l’écran de fin apparaît si le traitement aboutit.
- **Limites** — La progression est en mémoire et peut disparaître après rechargement. Le rafraîchissement de session peut échouer silencieusement.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF014 · Confirmation et accès aux réglages

Téléphone web · MIMT Affaires · `/affaires/nouvelle` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir le portail ou les liens vers accueil, horaires, postes, numéros, réception IA et membres.
- **Conditions et autorisations** — Une création terminée.
- **Chargement** — Écran final après tentative de rafraîchissement.
- **Vide** — Sans numéro, état prêt et lien vers la sélection publique.
- **Erreur** — Avertissement si l’IA a échoué.
- **Hors ligne** — La navigation vers les services nécessite le réseau.
- **Succès** — Avec une ligne, nom, numéro et invitation à tester sont présentés.
- **Limites** — Cet écran ne prouve pas un appel réellement reçu.
- **Sources** — [NewBusiness.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts) · [NewBusiness.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/NewBusiness.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF015 · Portail et sélection d’entreprise

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer l’identifiant de route à la session. Présenter nom, forfait professionnel si reconnu, numéro principal si défini et rôle.
- **Conditions et autorisations** — Session connectée et rattachement à cette entreprise.
- **Chargement** — Résolution dans la liste de session.
- **Vide** — Si aucun résultat, état introuvable. Une création est proposée au compte Affaires sans entreprise.
- **Erreur** — Aucun traitement distinct d’une liste de session incomplète.
- **Hors ligne** — Pas de nouvelle lecture du serveur dans la barre elle-même.
- **Succès** — Les contenus sont remontés à chaque changement d’entreprise ou de rôle.
- **Limites** — Les brouillons locaux et l’historique affiché ne sont pas conservés lors d’un changement.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts)

## AFF016 · Navigation des sections

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Accéder à aperçu, postes, groupes, accueil, heures, numéros, membres, enregistrements, audio, réception IA et, pour le propriétaire, partenaire.
- **Conditions et autorisations** — Entreprise active. Le lien Réceptionniste IA est réservé aux propriétaires et administrateurs. Partenaire est réservé au propriétaire.
- **Chargement** — Résolution dans la liste de session.
- **Vide** — Sans entreprise reconnue, aucun sous-menu.
- **Erreur** — Aucun traitement distinct d’une liste de session incomplète.
- **Hors ligne** — Pas de nouvelle lecture du serveur dans la barre elle-même.
- **Succès** — La section active est soulignée par l’état de navigation.
- **Limites** — L’assistant de standard est accessible via l’accueil et possède sa propre route hors de cette barre.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts)

## AFF017 · Rôles de gestion

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Le propriétaire et les administrateurs voient les commandes de modification. Les membres voient un avertissement de lecture seule.
- **Conditions et autorisations** — Propriétaire, administrateur ou membre de la session.
- **Chargement** — Résolution dans la liste de session.
- **Vide** — Entreprise manquante signalée.
- **Erreur** — Aucun traitement distinct d’une liste de session incomplète.
- **Hors ligne** — Pas de nouvelle lecture du serveur dans la barre elle-même.
- **Succès** — Le contexte de rôle est transmis aux pages.
- **Limites** — Les capacités supplémentaires du propriétaire et les restrictions de chaque API doivent aussi être vérifiées.
- **Sources** — [App.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/App.tsx) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [bizSetup.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/bizSetup.ts)

## AFF018 · Consommation mutualisée

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher les jauges de minutes sortantes, entrantes et messages sur le mois UTC. Multiplier les plafonds par les lignes, ajouter le bonus sortant. Présenter aussi le plafond d’appels simultanés.
- **Conditions et autorisations** — Carte et requête limitées au propriétaire et aux administrateurs.
- **Chargement** — Indicateur pendant la requête de consommation.
- **Vide** — Aucune carte de données sans réponse. Consommations à zéro affichables.
- **Erreur** — Note d’erreur avec nouvel essai en cas d’échec.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les jauges indiquent consommation, limite et niveau. Par ligne Affaires 300, 400 et 300, simultanéité 2. Pro 350, 450 et 400, simultanéité 4.
- **Limites** — Un membre conserve l’historique autorisé sans accès aux jauges de gestion. Vérifier le changement de rôle sur appareil.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## AFF019 · Estimation du nombre de lignes

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir de 1 à 500 lignes. Le montant mensuel affiché est multiplié par la quantité. Les états en retard, annulé et impayé affichent des avertissements.
- **Conditions et autorisations** — Gestionnaire ou propriétaire. Paramètres en lecture seule pour le membre.
- **Chargement** — Pas de requête avant enregistrement.
- **Vide** — Quantité actuelle, toute saisie vide revient à 1.
- **Erreur** — Le navigateur borne la soumission. Le serveur refuse de passer sous le nombre de postes.
- **Hors ligne** — Estimation locale sur la page déjà ouverte.
- **Succès** — Total local à 34,99 $ CA ou 44,99 $ CA par ligne selon le forfait de la session.
- **Limites** — Le calcul affiché n’intègre pas le prorata ni les taxes.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## AFF020 · Modification facturable des lignes

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Enregistrer une quantité modifiée. Un abonnement Stripe actif entraîne une modification au prorata. Sans abonnement actif, redirection vers un paiement.
- **Conditions et autorisations** — Propriétaire ou administrateur, facturation configurée. Modification d’un forfait non géré par Stripe refusée.
- **Chargement** — Enregistrement désactivé durant la requête.
- **Vide** — Enregistrement désactivé à quantité identique.
- **Erreur** — Conflit si trop peu de lignes. Échec de facturation affiché.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Hors redirection, nombre confirmé, avis de sauvegarde et session actualisée.
- **Limites** — Action pouvant facturer immédiatement, non exécutée. Sans paiement confirmé, le parcours de souscription reste incomplet.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## AFF021 · Politique d’enregistrement

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner désactivé, automatique pour tous ou à la demande, puis enregistrer.
- **Conditions et autorisations** — Gestionnaire. Modes actifs réservés à Pro, plafond 750 minutes selon la grille.
- **Chargement** — Pas de verrouillage explicite du bouton pendant la sauvegarde.
- **Vide** — Politique enregistrée reprise à l’ouverture.
- **Erreur** — Refus serveur affiché, sauvegarde empêchée si le texte français obligatoire manque.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Politique mise à jour et session relue.
- **Limites** — L’option à la demande ne démarre pas elle-même un enregistrement.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## AFF022 · Annonce de consentement

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Éditer les textes fr-CA et en-CA puis enregistrer la politique.
- **Conditions et autorisations** — Gestionnaire, activation réservée à Pro.
- **Chargement** — Aucun état de sauvegarde intermédiaire dédié.
- **Vide** — Texte anglais absent remplacé par le défaut. Texte français obligatoire si mode actif.
- **Erreur** — Alerte locale si le texte français manque, erreur traduite après refus.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Textes nettoyés des espaces en début et fin et repris dans les communications admissibles.
- **Limites** — Vérifier la diffusion de l’annonce sur chaque scénario de transfert.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## AFF023 · Durée de conservation

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un nombre entier de jours puis sauvegarder avec la politique.
- **Conditions et autorisations** — Gestionnaire, 1 à 365 jours.
- **Chargement** — Lecture des cartes de session à l’ouverture.
- **Vide** — Une saisie vide revient à 1.
- **Erreur** — Bornes contrôlées dans le champ et par le serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Durée retournée dans la politique de session.
- **Limites** — La modification de cette valeur ne prouve pas la suppression effective des anciens fichiers.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## AFF024 · Journal et actualisation

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher les appels triés du plus récent au plus ancien, sens, correspondants, date locale du standard et durée positive. Le 9-1-1 est libellé séparément. Actualiser reprend la première page.
- **Conditions et autorisations** — Appels de l’équipe pour propriétaire ou administrateur, appels du membre pour lui-même.
- **Chargement** — Indicateur à la lecture et actualisation bloquée pendant une requête.
- **Vide** — Aucun résultat signalé pour le filtre courant.
- **Erreur** — Note traduite avec nouvelle tentative de la page initiale ou de la suite selon l’échec.
- **Hors ligne** — Filtrage possible sur les lignes déjà chargées. Actualisation et pagination exigent le réseau.
- **Succès** — Le contenu est remplacé par la nouvelle page avec dédoublonnage par identifiant.
- **Limites** — Une page ne représente pas tout l’historique.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF025 · Pages antérieures

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher plus en utilisant le curseur. La page est ajoutée si le curseur correspond encore.
- **Conditions et autorisations** — 50 résultats par défaut, plafond API 100 par page.
- **Chargement** — Libellé de chargement et bouton temporairement indisponible.
- **Vide** — Sans curseur, commande masquée.
- **Erreur** — La nouvelle tentative récupère uniquement la page manquante.
- **Hors ligne** — Filtrage possible sur les lignes déjà chargées. Actualisation et pagination exigent le réseau.
- **Succès** — Les filtres restent actifs et les statistiques sont recalculées.
- **Limites** — Avertissement de portée partielle tant qu’il reste un curseur.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF026 · Filtre de ligne

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir toutes les lignes ou une ligne valide parmi les appels téléphoniques chargés. Utiliser la destination à l’entrée et la source en sortie.
- **Conditions et autorisations** — Appels de l’équipe pour propriétaire ou administrateur, appels du membre pour lui-même.
- **Chargement** — Filtre local immédiat.
- **Vide** — Une ligne précédemment sélectionnée mais absente produit un avis dédié.
- **Erreur** — Note traduite avec nouvelle tentative de la page initiale ou de la suite selon l’échec.
- **Hors ligne** — Filtrage possible sur les lignes déjà chargées. Actualisation et pagination exigent le réseau.
- **Succès** — Seuls les appels de cette ligne alimentent la sélection.
- **Limites** — Le résultat dépend des pages chargées.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF027 · Plage de dates inclusive

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir Du et Au dans le fuseau America/Montreal. Effacer les filtres reprend toute la période et toutes les lignes.
- **Conditions et autorisations** — Appels de l’équipe pour propriétaire ou administrateur, appels du membre pour lui-même.
- **Chargement** — Traitement local.
- **Vide** — Les bornes sont facultatives.
- **Erreur** — Une plage inversée produit une alerte et masque les indicateurs.
- **Hors ligne** — Filtrage possible sur les lignes déjà chargées. Actualisation et pagination exigent le réseau.
- **Succès** — La liste et les indicateurs sont recalculés ensemble.
- **Limites** — Une date d’appel invalide est écartée dès qu’une borne est définie.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF028 · Indicateurs téléphoniques

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Compter les entrants, les communications entrantes terminées de durée positive et les manqués. Totaliser les secondes connectées des deux sens et calculer leur moyenne arrondie.
- **Conditions et autorisations** — Appels sur réseau téléphonique public uniquement pour ces calculs.
- **Chargement** — Calcul local à partir des enregistrements chargés.
- **Vide** — Tiret si aucune durée connectée.
- **Erreur** — Note traduite avec nouvelle tentative de la page initiale ou de la suite selon l’échec.
- **Hors ligne** — Filtrage possible sur les lignes déjà chargées. Actualisation et pagination exigent le réseau.
- **Succès** — Afficher les compteurs et signaler séparément les entrants non classables.
- **Limites** — La connexion opérateur ne prouve pas le décrochage d’un agent. Aucune durée de file mesurée.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF029 · Appels manqués

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Passer de Tous à Manqués pour retenir les entrants occupés, sans réponse, en échec ou annulés.
- **Conditions et autorisations** — Appels de l’équipe pour propriétaire ou administrateur, appels du membre pour lui-même.
- **Chargement** — Tri et filtre locaux.
- **Vide** — Aucun résultat signalé pour le filtre courant.
- **Erreur** — Note traduite avec nouvelle tentative de la page initiale ou de la suite selon l’échec.
- **Hors ligne** — Filtrage possible sur les lignes déjà chargées. Actualisation et pagination exigent le réseau.
- **Succès** — Une pastille distingue les appels manqués.
- **Limites** — Un appel de durée nulle non classé ne devient pas automatiquement un manqué.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF030 · Suivis de rappel

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Le filtre À rappeler conserve le dernier manqué de chaque paire appelant et ligne sans connexion ultérieure dans les données chargées.
- **Conditions et autorisations** — Ligne et correspondant nord-américains valides, horodatage exploitable.
- **Chargement** — Calcul local.
- **Vide** — Aucun résultat signalé pour le filtre courant.
- **Erreur** — Note traduite avec nouvelle tentative de la page initiale ou de la suite selon l’échec.
- **Hors ligne** — Filtrage possible sur les lignes déjà chargées. Actualisation et pagination exigent le réseau.
- **Succès** — Une connexion ultérieure des deux sens peut clore le suivi même après la période choisie.
- **Limites** — Un appel de suivi sur une autre ligne ne clôt pas la paire. Aucune preuve de conversation avec un humain.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF031 · Copier pour rappeler

Téléphone web · MIMT Affaires · `/affaires/:businessId` · **Implémenté, non prouvé en production**

- **Parcours** — Copier le numéro de l’appelant dans la vue de suivi. Le changement de filtre efface le retour de copie.
- **Conditions et autorisations** — Presse-papiers autorisé par le navigateur.
- **Chargement** — Aucun chargement serveur.
- **Vide** — Action absente hors du suivi ou sans résultat.
- **Erreur** — Un refus du presse-papiers génère un avis de copie impossible.
- **Hors ligne** — Le presse-papiers local peut fonctionner sur une page déjà ouverte.
- **Succès** — Une annonce indique le succès, sans appeler.
- **Limites** — Aucun appel automatique.
- **Sources** — [Overview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Overview.tsx) · [CallReview.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.tsx) · [businessCalls.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/businessCalls.ts) · [CallReview.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/CallReview.test.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts)

## AFF032 · Bibliothèque des conversations enregistrées

Téléphone web · MIMT Affaires · `/affaires/:businessId/enregistrements` · **Implémenté, non prouvé en production**

- **Parcours** — Présenter numéro source et destinataire, origine automatique ou à la demande, date, durée si connue et date prévue de suppression.
- **Conditions et autorisations** — Propriétaire et administrateur pour tous, membre limité à ses enregistrements.
- **Chargement** — Chargement initial ou actualisation de la liste.
- **Vide** — Message de liste vide si aucun enregistrement.
- **Erreur** — Erreur de liste traduite et bouton de nouvelle tentative.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les enregistrements accessibles apparaissent chacun dans une carte.
- **Limites** — Limite de 100 résultats côté serveur, sans pagination dans cette vue.
- **Sources** — [Recordings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Recordings.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF033 · Écoute volontaire et renouvellement

Téléphone web · MIMT Affaires · `/affaires/:businessId/enregistrements` · **Implémenté, non prouvé en production**

- **Parcours** — Démarrer avec le lecteur du navigateur sans préchargement. Actualiser les liens expirés via le bouton proposé.
- **Conditions et autorisations** — Liens signés pour 15 minutes, vérification toutes les 30 secondes avec marge de 30 secondes.
- **Chargement** — Le fichier audio est demandé au démarrage de la lecture.
- **Vide** — Lecteur masqué lorsque le lien est périmé ou sa date illisible.
- **Erreur** — Avertissement d’expiration, erreurs de lecture gérées par le navigateur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les liens renouvelés rendent le lecteur à nouveau disponible.
- **Limites** — Le renouvellement porte sur la liste. Aucun téléchargement automatique.
- **Sources** — [Recordings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Recordings.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF034 · Résumé et actions

Téléphone web · MIMT Affaires · `/affaires/:businessId/enregistrements` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le résumé associé et les suites à donner dans la carte.
- **Conditions et autorisations** — Résumé disponible dans la réponse et enregistrement accessible.
- **Chargement** — Chargement initial ou actualisation de la liste.
- **Vide** — Rubrique absente si sans résumé, liste absente si sans actions.
- **Erreur** — Erreur de liste traduite et bouton de nouvelle tentative.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le résumé et les actions disponibles sont affichés sous les métadonnées.
- **Limites** — Aucun bouton de génération ou d’attribution de tâches dans cette vue.
- **Sources** — [Recordings.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Recordings.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF035 · Liste des numéros professionnels

Téléphone web · MIMT Affaires · `/affaires/:businessId/numeros` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le numéro formaté et sa destination. Une pastille repère le numéro principal de l’entreprise.
- **Conditions et autorisations** — Lecture pour tout membre, modification réservée aux gestionnaires.
- **Chargement** — Routes et annuaire demandés en parallèle.
- **Vide** — Aucune route configurée signalée.
- **Erreur** — Erreur de routes ou d’annuaire. Le bouton de reprise ne recharge que les routes.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Chaque route connue est présentée avec son libellé.
- **Limites** — Aucune commande dédiée pour changer le numéro principal sur cette page.
- **Sources** — [Numbers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Numbers.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF036 · Modification de la destination

Téléphone web · MIMT Affaires · `/affaires/:businessId/numeros` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir le type et la cible du routage, puis enregistrer individuellement le numéro concerné.
- **Conditions et autorisations** — Propriétaire ou administrateur, cible valide et annuaire chargé.
- **Chargement** — La commande attend la disponibilité de l’annuaire.
- **Vide** — Sans annuaire, éditeur absent. Sans destination valide, sauvegarde bloquée.
- **Erreur** — Validation au champ puis erreur de sauvegarde contextualisée. Un nouveau renvoi externe peut exiger une vérification supplémentaire.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La route retournée remplace celle du même numéro avec un avis de réussite.
- **Limites** — Le bouton de sauvegarde n’a pas d’état occupé explicite.
- **Sources** — [Numbers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Numbers.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF037 · Indicatif canadien exact

Téléphone web · MIMT Affaires · `/affaires/:businessId/numeros` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir un indicatif de trois chiffres suggéré ou valide puis rechercher. Modifier la saisie efface la réponse et invalide la demande précédente.
- **Conditions et autorisations** — Premier chiffre de 2 à 9 et présence dans les indicatifs canadiens pris en charge.
- **Chargement** — Recherche désactivée quand le champ est invalide ou la requête en cours.
- **Vide** — Avis explicite si cet indicatif ne renvoie aucun numéro.
- **Erreur** — Valeur invalide signalée après sortie du champ ou dès qu’elle est incohérente. Réponse discordante ou expirée refusée.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Seuls les résultats du bon indicatif sont présentés avec le nombre trouvé.
- **Limites** — Aucune ville, liste de lieux, substitution automatique, réservation ni achat.
- **Sources** — [Numbers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Numbers.tsx) · [NumberLookup.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/NumberLookup.tsx) · [numberArea.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberArea.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts)

## AFF038 · Copie d’un numéro disponible

Téléphone web · MIMT Affaires · `/affaires/:businessId/numeros` · **Implémenté, non prouvé en production**

- **Parcours** — Copier la valeur d’une ligne de résultat sans la réserver.
- **Conditions et autorisations** — Résultat courant valable 60 secondes depuis la demande.
- **Chargement** — Aucun chargement pour la copie locale.
- **Vide** — Sans résultat valide, aucune commande de copie.
- **Erreur** — Échec du presse-papiers signalé. L’expiration invalide la liste.
- **Hors ligne** — Copie locale limitée à la période de validité.
- **Succès** — Confirmation annoncée pour la recherche en cours.
- **Limites** — La copie ne garantit aucune disponibilité future.
- **Sources** — [Numbers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Numbers.tsx) · [NumberLookup.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/NumberLookup.tsx) · [numberArea.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/numberArea.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts)

## AFF039 · Annuaire des postes

Téléphone web · MIMT Affaires · `/affaires/:businessId/postes` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le numéro interne, le nom, le numéro direct, le renvoi et l’état de la boîte vocale.
- **Conditions et autorisations** — Tous les rôles pour la lecture.
- **Chargement** — Indicateur de chargement de la liste.
- **Vide** — Liste vide signalée, tiret pour renvoi et numéro direct absents.
- **Erreur** — Note d’erreur et rechargement de la liste.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Tableau des postes avec commandes selon le rôle.
- **Limites** — L’association à un utilisateur n’est pas proposée dans ce formulaire.
- **Sources** — [Extensions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Extensions.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF040 · Ajouter ou modifier un poste

Téléphone web · MIMT Affaires · `/affaires/:businessId/postes` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir le formulaire, saisir numéro et nom, puis enregistrer ou annuler.
- **Conditions et autorisations** — Gestionnaire. Trois ou quatre chiffres sans zéro initial ni N11, numéro unique. Nom obligatoire jusqu’à 80 caractères côté serveur.
- **Chargement** — Enregistrement désactivé pendant la requête.
- **Vide** — Seuls les chiffres sont conservés dans le numéro.
- **Erreur** — Nom vide ou numéro invalide, doublon et conflits serveur signalés.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le poste créé ou modifié est réinséré dans l’ordre des numéros et l’éditeur se ferme.
- **Limites** — Ne pas confondre cette opération avec la souscription de lignes.
- **Sources** — [Extensions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Extensions.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF041 · Numéro direct

Téléphone web · MIMT Affaires · `/affaires/:businessId/postes` · **Implémenté, non prouvé en production**

- **Parcours** — Renseigner un numéro détenu par l’entreprise dans le champ de ligne directe.
- **Conditions et autorisations** — Gestionnaire, numéro nord-américain autorisé sur ce compte.
- **Chargement** — Enregistrement désactivé pendant la requête.
- **Vide** — Champ vide transmis comme absence de numéro.
- **Erreur** — Format erroné signalé puis appartenance vérifiée au serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Valeur normalisée enregistrée avec le poste.
- **Limites** — Le champ ne réserve aucun numéro.
- **Sources** — [Extensions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Extensions.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF042 · Renvoi vers un mobile

Téléphone web · MIMT Affaires · `/affaires/:businessId/postes` · **Implémenté, non prouvé en production**

- **Parcours** — Entrer le numéro externe ou effacer le renvoi et enregistrer.
- **Conditions et autorisations** — Gestionnaire. Numéro nord-américain admissible, hors urgence. Une nouvelle destination peut exiger une vérification supplémentaire.
- **Chargement** — Enregistrement désactivé pendant la requête.
- **Vide** — Champ vide supprime la destination.
- **Erreur** — Erreur locale de numéro ou refus de la destination par le serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le numéro normalisé est repris dans le tableau.
- **Limites** — Les éventuels frais de renvoi ne sont pas estimés dans le formulaire.
- **Sources** — [Extensions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Extensions.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF043 · Délai de sonnerie

Téléphone web · MIMT Affaires · `/affaires/:businessId/postes` · **Implémenté, non prouvé en production**

- **Parcours** — Régler le nombre de secondes pour le poste.
- **Conditions et autorisations** — Gestionnaire, de 5 à 120 secondes.
- **Chargement** — Enregistrement désactivé pendant la requête.
- **Vide** — 20 secondes au départ dans le formulaire.
- **Erreur** — Valeur hors limites signalée au champ.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le délai est enregistré avec la configuration.
- **Limites** — La durée effective de sonnerie n’est pas mesurée ici.
- **Sources** — [Extensions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Extensions.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF044 · Boîte vocale du poste

Téléphone web · MIMT Affaires · `/affaires/:businessId/postes` · **Implémenté, non prouvé en production**

- **Parcours** — Activer ou désactiver la boîte par case à cocher.
- **Conditions et autorisations** — Propriétaire ou administrateur pour modifier.
- **Chargement** — Enregistrement désactivé pendant la requête.
- **Vide** — Activée pour un nouveau poste.
- **Erreur** — Erreurs de champ puis erreur traduite du serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La pastille du poste restitue le nouvel état.
- **Limites** — Le message d’accueil existant est conservé, sans éditeur intégré ici.
- **Sources** — [Extensions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Extensions.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF045 · Retrait d’un poste

Téléphone web · MIMT Affaires · `/affaires/:businessId/postes` · **Implémenté, non prouvé en production**

- **Parcours** — Demander le retrait et confirmer le numéro dans la boîte de dialogue du navigateur ou annuler.
- **Conditions et autorisations** — Propriétaire ou administrateur.
- **Chargement** — Pas d’indicateur dédié au retrait.
- **Vide** — Commande absente sans poste ou sans droit.
- **Erreur** — Alerte du navigateur après refus du serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Après réponse positive, la ligne disparaît du tableau.
- **Limites** — Aucun retrait réel effectué.
- **Sources** — [Extensions.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Extensions.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts)

## AFF046 · Répertoire de l’équipe

Téléphone web · MIMT Affaires · `/affaires/:businessId/membres` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter identité, rôle et indicateur en attente ou actif.
- **Conditions et autorisations** — Tous les membres.
- **Chargement** — Indicateur de lecture.
- **Vide** — Message de liste vide.
- **Erreur** — Erreur et bouton de rechargement.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le propriétaire est identifié et ses contrôles de modification restent masqués.
- **Limites** — Aucun filtre de liste dédié.
- **Sources** — [Members.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Members.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF047 · Invitation par adresse

Téléphone web · MIMT Affaires · `/affaires/:businessId/membres` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir une adresse, sélectionner membre ou administrateur puis valider. L’adresse est nettoyée et mise en minuscules.
- **Conditions et autorisations** — Gestionnaire, adresse valide de 254 caractères maximum.
- **Chargement** — Pas d’indicateur de mutation distinct.
- **Vide** — Rôle membre par défaut.
- **Erreur** — Erreur de format au champ, conflit si l’adresse existe.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La réponse ajoute un membre en attente, vide le champ et affiche une confirmation.
- **Limites** — L’inscription dans la liste ne démontre pas la remise d’un message. Aucune invitation effectuée.
- **Sources** — [Members.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Members.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF048 · Modification de rôle

Téléphone web · MIMT Affaires · `/affaires/:businessId/membres` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir membre ou administrateur dans la liste déroulante. La demande part au changement.
- **Conditions et autorisations** — Le propriétaire est immuable. Seul le propriétaire peut modifier un administrateur ou promouvoir un membre.
- **Chargement** — Pas d’indicateur de mutation distinct.
- **Vide** — Sélecteur masqué pour le propriétaire et les lecteurs.
- **Erreur** — Refus d’autorisation affiché.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La réponse remplace le membre concerné.
- **Limites** — Certaines commandes visibles à l’administrateur seront refusées côté serveur.
- **Sources** — [Members.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Members.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF049 · Retrait d’un membre

Téléphone web · MIMT Affaires · `/affaires/:businessId/membres` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner la corbeille et confirmer ou annuler dans le navigateur.
- **Conditions et autorisations** — Propriétaire non retirable. Seul le propriétaire peut retirer un administrateur. Les administrateurs peuvent retirer les membres ordinaires.
- **Chargement** — Pas d’indicateur de mutation distinct.
- **Vide** — Action absente si rôle insuffisant ou ligne du propriétaire.
- **Erreur** — Erreur traduite affichée après une opération.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le membre retiré disparaît après réponse du serveur.
- **Limites** — Aucun retrait exécuté.
- **Sources** — [Members.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Members.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF050 · Exigence de clé d’accès

Téléphone web · MIMT Affaires · `/affaires/:businessId/membres` · **Implémenté, non prouvé en production**

- **Parcours** — Le propriétaire règle l’authentification renforcée des gestionnaires et peut ouvrir la sécurité du compte. Une boîte de confirmation d’identité peut intervenir.
- **Conditions et autorisations** — Propriétaire uniquement.
- **Chargement** — Commutateur bloqué pendant la requête.
- **Vide** — Interrupteur désactivé tant que la politique est inconnue.
- **Erreur** — Erreur de lecture ou de modification affichée dans la carte.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — L’état est mis à jour avec un avis local.
- **Limites** — Changement de politique non effectué.
- **Sources** — [Members.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Members.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF051 · Consultation des groupes

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Lire nom, numéro éventuel, stratégie, membres, délai, horaire, débordement et paramètres de file.
- **Conditions et autorisations** — Tout membre en lecture.
- **Chargement** — Indicateur de l’annuaire. Horaires demandés séparément.
- **Vide** — Aucun groupe signalé. Un avertissement invite à créer des postes si nécessaire.
- **Erreur** — Erreur de l’annuaire avec rechargement.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Cartes de groupe et commandes adaptées au rôle.
- **Limites** — Un horaire non retrouvé est désigné comme inconnu.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF052 · Création et modification du groupe

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Ajouter ou modifier, nommer et éventuellement affecter un numéro interne. Sauvegarder ou annuler.
- **Conditions et autorisations** — Gestionnaire, nom de 1 à 80 caractères, numéro éventuel unique parmi les postes et groupes, 3 ou 4 chiffres admissibles.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — Ajout désactivé si aucun poste n’existe.
- **Erreur** — Doublon, numéro invalide ou nom manquant signalés.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La liste reflète les données retournées.
- **Limites** — L’absence de numéro empêche la mise en file.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF053 · Sélection des postes

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher les postes à faire sonner. Une désélection retire le poste de la liste ordonnée.
- **Conditions et autorisations** — De 1 à 50 postes dans ce formulaire et l’API combinés.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — Aucun poste sélectionné initialement.
- **Erreur** — Sélection vide signalée à la sauvegarde.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les postes retenus sont conservés dans l’ordre choisi.
- **Limites** — Un poste sans destination joignable ne sonne pas.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF054 · Sonnerie simultanée

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Faire sonner ensemble les membres joignables sur un délai commun.
- **Conditions et autorisations** — Propriétaire ou administrateur disposant des groupes de sonnerie.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — Stratégie par défaut.
- **Erreur** — Erreur au champ puis message du serveur si la demande est refusée.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Une vague de sonnerie avant file ou débordement.
- **Limites** — Les postes partenaires identifiés comme indisponibles sont omis.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF055 · Sonnerie séquentielle

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la stratégie successive puis réordonner les membres avec les boutons monter et descendre.
- **Conditions et autorisations** — Propriétaire ou administrateur disposant des groupes de sonnerie.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — Ordre fondé sur la sélection des postes.
- **Erreur** — Erreur au champ puis message du serveur si la demande est refusée.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le délai s’applique à chaque poste dans l’ordre enregistré.
- **Limites** — Les membres indisponibles sont sautés. Les extrémités de la liste bloquent les mouvements impossibles.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF056 · Durée de sonnerie du groupe

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Modifier le délai affiché pour l’ensemble du groupe ou pour chaque membre selon la stratégie.
- **Conditions et autorisations** — Entier de 5 à 120 secondes dans le formulaire et l’API.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — 25 secondes par défaut.
- **Erreur** — La vue bloque une durée fractionnaire ou hors limites avant envoi.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les demandes valides fixent la durée avant la suite du scénario.
- **Limites** — La durée d’attente éventuelle de la file reste un réglage distinct.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF057 · Horaire propre au groupe

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un horaire nommé ou le fonctionnement permanent.
- **Conditions et autorisations** — Propriétaire ou administrateur disposant des groupes de sonnerie.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — Permanent si rien n’est choisi.
- **Erreur** — Pas d’alerte dédiée à l’échec du chargement des horaires.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — En période fermée, le groupe est sauté et le débordement s’applique immédiatement.
- **Limites** — Un horaire manquant ou supprimé est considéré comme ouvert par le routeur.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF058 · Débordement

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir poste, groupe, menu, boîte, externe, réception IA, raccrochage ou destination par défaut.
- **Conditions et autorisations** — Propriétaire ou administrateur disposant des groupes de sonnerie.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — Boîte vocale du groupe par défaut.
- **Erreur** — Cible invalide signalée. Une nouvelle destination externe peut exiger une confirmation d’identité.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le routeur applique la destination après épuisement des sonneries sans file ou si le groupe est fermé.
- **Limites** — Les renvois externes peuvent être facturés.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF059 · Activer une file

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher l’attente après épuisement des membres joignables.
- **Conditions et autorisations** — Numéro de groupe requis et au moins un agent actif rattaché à un poste MIMT.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — Désactivée par défaut.
- **Erreur** — Absence de numéro ou d’agent signalée. Le serveur confirme l’activité réelle de l’agent.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La carte indique que la file est active et affiche son délai.
- **Limites** — Aucun tableau de supervision en direct ici.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF060 · Attente maximale

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Régler la durée limite de la file en secondes.
- **Conditions et autorisations** — File activée, de 30 à 1 800 secondes.
- **Chargement** — Sauvegarde bloquée pendant la requête.
- **Vide** — 300 secondes initialement.
- **Erreur** — Délai hors limites signalé.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Durée enregistrée et affichée dans le résumé.
- **Limites** — L’interface propose un pas de 30 secondes, la vérification serveur porte sur un entier dans les bornes.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF061 · Musique d’attente

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un fichier classé musique d’attente ou le choix par défaut.
- **Conditions et autorisations** — File activée, bibliothèque de cette entreprise.
- **Chargement** — Bibliothèque chargée à l’ouverture de l’éditeur.
- **Vide** — Sans musique personnalisée, choix par défaut.
- **Erreur** — Le serveur refuse un fichier inconnu ou de mauvais type. La vue n’affiche pas d’erreur distincte de chargement audio.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — L’identifiant audio est associé à la file.
- **Limites** — Une annonce d’accueil ne figure pas dans cette liste.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF062 · Retrait d’un groupe

Téléphone web · MIMT Affaires · `/affaires/:businessId/groupes` · **Implémenté, non prouvé en production**

- **Parcours** — Demander la suppression et confirmer le nom ou annuler.
- **Conditions et autorisations** — Propriétaire ou administrateur disposant des groupes de sonnerie.
- **Chargement** — Pas de progression dédiée.
- **Vide** — Aucune commande sans groupe.
- **Erreur** — Alerte du navigateur en cas de refus.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le groupe est retiré de l’annuaire affiché.
- **Limites** — Aucun retrait exécuté.
- **Sources** — [RingGroups.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/RingGroups.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF063 · Bibliothèque audio

Téléphone web · MIMT Affaires · `/affaires/:businessId/audio` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les fichiers de l’entreprise, leurs noms, catégories et formats.
- **Conditions et autorisations** — Gestionnaires pour ajouter et retirer, tous les membres pour écouter.
- **Chargement** — Indicateur de lecture de la bibliothèque.
- **Vide** — Indication de bibliothèque vide après chargement.
- **Erreur** — Erreur de liste et bouton pour recharger.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Une carte par annonce ou musique d’attente.
- **Limites** — L’état vide peut coexister avec l’erreur de liste si aucun fichier n’est chargé.
- **Sources** — [AudioLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AudioLibrary.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [GreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/GreetingRecorder.tsx) · [greetingWav.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/greetingWav.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## AFF064 · Importer une annonce ou une musique

Téléphone web · MIMT Affaires · `/affaires/:businessId/audio` · **Implémenté, non prouvé en production**

- **Parcours** — Nommer le fichier, choisir annonce ou musique d’attente, sélectionner un fichier et envoyer.
- **Conditions et autorisations** — Gestionnaire, nom de 1 à 120 caractères, MP3 ou WAV non vide jusqu’à 10 Mio.
- **Chargement** — Les commandes du formulaire sont bloquées pendant un transfert.
- **Vide** — Annonce par défaut. Bouton inactif sans nom ou fichier.
- **Erreur** — Le client vérifie type et taille. Le serveur vérifie aussi la cohérence du format du fichier.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Confirmation, champs nom et fichier vidés et liste rechargée.
- **Limites** — L’import ne branche pas automatiquement le fichier à un menu ou une file.
- **Sources** — [AudioLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AudioLibrary.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [GreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/GreetingRecorder.tsx) · [greetingWav.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/greetingWav.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## AFF065 · Prise de son locale

Téléphone web · MIMT Affaires · `/affaires/:businessId/audio` · **Implémenté, non prouvé en production**

- **Parcours** — Autoriser le micro, démarrer, suivre le compte à rebours puis arrêter, laisser atteindre la fin ou annuler.
- **Conditions et autorisations** — Gestionnaire, catégorie accueil, 60 secondes au plus, aucun appel actif. Navigateur compatible avec micro, capture et conversion audio.
- **Chargement** — Demande, capture avec compte à rebours puis conversion.
- **Vide** — Commande masquée si l’environnement est incompatible, désactivée pendant un appel.
- **Erreur** — Erreur de permission ou d’encodage signalée avec possibilité de reprendre.
- **Hors ligne** — La prise reste locale avant l’envoi au serveur.
- **Succès** — La prise devient un fichier WAV mono 16 kHz en attente de validation.
- **Limites** — L’entrée en appel ou le masquage de la page interrompt la prise.
- **Sources** — [AudioLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AudioLibrary.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [GreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/GreetingRecorder.tsx) · [greetingWav.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/greetingWav.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## AFF066 · Préécouter et écarter le brouillon

Téléphone web · MIMT Affaires · `/affaires/:businessId/audio` · **Implémenté, non prouvé en production**

- **Parcours** — Écouter la sélection locale puis la conserver pour envoi ou l’écarter.
- **Conditions et autorisations** — Gestionnaire, fichier sélectionné.
- **Chargement** — Pas de téléchargement pour cette préécoute.
- **Vide** — Sans sélection, retour à la prise de son pour un accueil.
- **Erreur** — Sans URL locale disponible, pas de lecteur. Le fichier peut être écarté.
- **Hors ligne** — Préécoute locale possible avant le transfert.
- **Succès** — Le fichier est prêt à envoyer ou revient au choix initial.
- **Limites** — L’écoute n’équivaut pas à une publication.
- **Sources** — [AudioLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AudioLibrary.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [GreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/GreetingRecorder.tsx) · [greetingWav.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/greetingWav.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## AFF067 · Lecture des fichiers déposés

Téléphone web · MIMT Affaires · `/affaires/:businessId/audio` · **Implémenté, non prouvé en production**

- **Parcours** — Démarrer le lecteur sans préchargement. Actualiser les liens devenus périmés.
- **Conditions et autorisations** — Membre, lien de 15 minutes, contrôle toutes les 30 secondes avec marge de 30 secondes.
- **Chargement** — Lecture déclenchée explicitement.
- **Vide** — Pas de lecteur sans fichier ou après expiration.
- **Erreur** — Renouvellement proposé, lecture gérée par le navigateur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le rechargement redonne des liens temporaires valides.
- **Limites** — La commande de renouvellement est manuelle.
- **Sources** — [AudioLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AudioLibrary.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [GreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/GreetingRecorder.tsx) · [greetingWav.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/greetingWav.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## AFF068 · Supprimer un fichier

Téléphone web · MIMT Affaires · `/affaires/:businessId/audio` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la suppression, confirmer ou annuler dans le navigateur.
- **Conditions et autorisations** — Gestionnaire uniquement.
- **Chargement** — Commandes temporairement bloquées pendant la suppression.
- **Vide** — Sans fichier, aucune suppression possible.
- **Erreur** — Message d’erreur affiché en cas de refus.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La bibliothèque est rechargée après confirmation serveur.
- **Limites** — Aucune suppression effectuée et aucun aperçu des dépendances dans le dialogue.
- **Sources** — [AudioLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AudioLibrary.tsx) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [GreetingRecorder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/components/GreetingRecorder.tsx) · [greetingWav.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/greetingWav.ts) · [media.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/media.ts)

## AFF069 · Cartes et arbre des menus

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les menus, leurs touches, destinations et horaires. Parcourir l’arbre dès qu’il existe des sous-menus.
- **Conditions et autorisations** — Lecture pour tout membre. Le gestionnaire peut ouvrir l’assistant ou ajouter un menu.
- **Chargement** — Chargement de l’annuaire et demande séparée des horaires.
- **Vide** — Aucun menu signalé. Sans sous-menu, pas d’arbre.
- **Erreur** — Erreur de l’annuaire avec bouton de reprise.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La hiérarchie donne accès aux menus, les cycles sont signalés.
- **Limites** — Une structure visible ne garantit pas que toutes les destinations soient joignables.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF070 · Créer ou éditer le menu

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir le nom et les annonces française et anglaise, puis enregistrer ou annuler.
- **Conditions et autorisations** — Nom de 1 à 80 caractères, texte français requis en l’absence de source audio.
- **Chargement** — Actions d’édition locales puis sauvegarde temporairement bloquée pendant la requête.
- **Vide** — Nom initial vide, annonce bilingue proposée.
- **Erreur** — Un menu sans option ou sans annonce requise est bloqué.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La carte est ajoutée ou actualisée dans l’annuaire.
- **Limites** — L’annonce fournie par défaut évoque ventes et soutien. Vérifier qu’elle correspond aux touches réellement définies.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF071 · Annonce audio réutilisable

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir une annonce de la bibliothèque, la préécouter ou revenir à la synthèse.
- **Conditions et autorisations** — Fichiers de la catégorie accueil seulement.
- **Chargement** — Demande de la liste audio à l’ouverture, lecteur sans préchargement.
- **Vide** — Aucun lecteur si la sélection est vide ou introuvable.
- **Erreur** — Pas d’erreur propre au chargement de la bibliothèque dans ce formulaire.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le choix d’un fichier remplace l’ancienne référence audio externe.
- **Limites** — Aucun chargement direct de fichier dans ce sélecteur.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF072 · Affectation des touches

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Ajouter une option, remplacer la touche ou la cible et retirer une ligne. La première touche libre est proposée.
- **Conditions et autorisations** — Jusqu’à 12 touches, chiffres de 0 à 9, étoile et dièse. Une option minimum dans la vue.
- **Chargement** — Actions d’édition locales puis sauvegarde temporairement bloquée pendant la requête.
- **Vide** — Premier poste proposé, sinon boîte vocale.
- **Erreur** — Doublon, touche invalide ou destination inconnue bloquent la validation.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Chaque action est associée à une touche unique.
- **Limites** — L’affectation ne met pas à jour le texte d’accueil.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF073 · Délai sans réponse

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Régler le nombre de secondes à attendre pour une touche.
- **Conditions et autorisations** — 3 à 30 secondes dans la vue.
- **Chargement** — Actions d’édition locales puis sauvegarde temporairement bloquée pendant la requête.
- **Vide** — 6 secondes par défaut.
- **Erreur** — Délai hors bornes signalé.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le menu attend une seule touche par demande.
- **Limites** — Le serveur accepte aussi 2 secondes mais la vue commence à 3.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF074 · Tentatives après silence ou erreur

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir le nombre de reprises après une mauvaise touche ou une absence de réponse.
- **Conditions et autorisations** — Entier de 0 à 5 reprises.
- **Chargement** — Actions d’édition locales puis sauvegarde temporairement bloquée pendant la requête.
- **Vide** — Deux reprises pour un nouveau menu.
- **Erreur** — Erreur de limite dans le formulaire.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le menu est rejoué dans la limite choisie.
- **Limites** — La répétition volontaire du menu repart sur un nouveau compteur.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF075 · Destination en cas de silence

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner une destination de repli ou aucune.
- **Conditions et autorisations** — Gestionnaire ou propriétaire, option de standard automatique.
- **Chargement** — Actions d’édition locales puis sauvegarde temporairement bloquée pendant la requête.
- **Vide** — Aucun repli par défaut.
- **Erreur** — La cible est validée avant enregistrement.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Après les tentatives, le silence mène à la destination choisie.
- **Limites** — Sans repli, le routeur termine la communication.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF076 · Destination après une touche invalide

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Le moteur signale l’erreur puis recommence selon la limite. À épuisement, il utilise la cible pour erreur, puis celle du silence si la première manque.
- **Conditions et autorisations** — Tout appelant d’un menu configuré.
- **Chargement** — Traitement à chaque touche.
- **Vide** — Sans cible de repli, annonce de fin et raccrochage.
- **Erreur** — Un choix non affecté déclenche l’annonce d’erreur.
- **Hors ligne** — La communication dépend du réseau téléphonique.
- **Succès** — Le scénario suit le repli enregistré ou termine l’appel.
- **Limites** — L’éditeur conserve la destination d’erreur existante sans commande distincte pour la changer.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF077 · Horaire de menu et fermeture

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Associer un horaire nommé et choisir une destination hors ouverture. Retirer l’horaire efface cette destination du brouillon.
- **Conditions et autorisations** — Destination de fermeture disponible si un horaire est associé.
- **Chargement** — Actions d’édition locales puis sauvegarde temporairement bloquée pendant la requête.
- **Vide** — Toujours ouvert par défaut. Fermeture sans destination vers la boîte générale.
- **Erreur** — Pas d’erreur propre à la lecture des horaires, destination vérifiée lors de la validation.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Lors d’une entrée en période fermée, le routeur saute l’annonce et suit la destination fermée.
- **Limites** — Un horaire supprimé ou inconnu est traité comme toujours ouvert.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF078 · Dupliquer un menu

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — La commande crée une copie des annonces, options, délais, reprises, replis, horaire et destination fermée.
- **Conditions et autorisations** — Gestionnaire ou propriétaire, option de standard automatique.
- **Chargement** — Aucune progression dédiée.
- **Vide** — Sans menu, commande absente.
- **Erreur** — Échec signalé par une alerte.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La copie apparaît sous un nom dérivé limité à 80 caractères.
- **Limites** — Les destinations sont réutilisées sans cloner les sous-menus.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF079 · Supprimer un menu

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Demander la suppression et confirmer le nom dans le navigateur ou annuler.
- **Conditions et autorisations** — Gestionnaire ou propriétaire, option de standard automatique.
- **Chargement** — Pas de progression dédiée.
- **Vide** — Sans menu, aucune commande.
- **Erreur** — Échec du serveur signalé par une alerte.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La liste affichée est mise à jour après la réponse.
- **Limites** — Aucune suppression exécutée.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF080 · Destination vers un poste

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un poste identifié par son numéro et son nom.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Première extension proposée si disponible.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Le moteur lance la sonnerie du poste.
- **Limites** — Le moteur revient à la boîte générale si le poste est introuvable.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF081 · Destination vers un groupe

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir le groupe nommé dans l’annuaire.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Premier groupe proposé si disponible.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — La stratégie de sonnerie et l’horaire de ce groupe déterminent la suite.
- **Limites** — Si le groupe a disparu, le routeur utilise la boîte générale.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF082 · Destination vers un sous-menu

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un autre menu de l’entreprise.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Une destination valide est requise pour chaque touche.
- **Erreur** — Référence directe à soi-même ou menu inconnu refusés.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Le moteur mémorise les parents, jusqu’à cinq, pour les retours.
- **Limites** — La validation du renvoi à soi-même ne supprime pas tous les cycles indirects. Le moteur borne les enchaînements de routage internes.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF083 · Destination vers une boîte vocale

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la boîte générale, un poste ou un groupe.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Boîte générale présélectionnée.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Le dépôt vise la boîte de l’entité sélectionnée.
- **Limites** — La disponibilité de la boîte dépend de la configuration du destinataire.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF084 · Renvoi externe dans un menu

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir le numéro de téléphone, normalisé au format international si valide.
- **Conditions et autorisations** — Canada et États-Unis admissibles, aucun numéro d’urgence. Renvoi limité à deux heures. Contrôle d’identité possible pour un nouveau numéro.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Une destination valide est requise pour chaque touche.
- **Erreur** — Numéro absent ou invalide refusé. Destination interdite à l’exécution suivie d’une annonce et d’une fin d’appel.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — À l’exécution le routeur vérifie à nouveau la destination puis lance le renvoi.
- **Limites** — Communication externe potentiellement facturable, non testée.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF085 · Destination vers la réception virtuelle

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner le service IA comme cible de la touche.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Pas de paramètre de cible supplémentaire.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Le moteur transfère le traitement au service vocal de réception.
- **Limites** — La présence de la cible ne garantit pas son activation ni sa configuration.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF086 · Répertoire par numéro

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — L’appelant saisit le numéro de poste ou de groupe et le dièse.
- **Conditions et autorisations** — Répertoire choisi comme destination.
- **Chargement** — Attente des chiffres de l’appelant.
- **Vide** — Une saisie sans correspondance revient au répertoire.
- **Erreur** — Annonce d’erreur et nouvelle invitation si l’entrée est inconnue.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — La correspondance déclenche la sonnerie du poste ou du groupe.
- **Limites** — Aucun accès à un annuaire externe.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF087 · Répertoire par nom

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — L’appelant encode les lettres du nom sur les touches 2 à 9. Les accents sont neutralisés.
- **Conditions et autorisations** — Répertoire par nom sélectionné. Deux nouvelles tentatives après la première demande sans résultat exploitable.
- **Chargement** — Attente de la saisie puis éventuelle sélection.
- **Vide** — Pas de correspondance, annonce dédiée.
- **Erreur** — Plus de neuf choix, invitation à préciser. Après épuisement des essais, fin de communication.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Une correspondance joint directement le poste. De deux à neuf, une liste numérotée est proposée.
- **Limites** — Le nom du poste doit pouvoir être représenté sur les touches.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF088 · Destination selon l’horaire principal

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir le routage horaire pour faire déterminer la destination par le calendrier de l’entreprise.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Sans horaire principal, boîte générale.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — La cible d’ouverture, fermeture ou jour férié est évaluée au moment de l’appel.
- **Limites** — Un enchaînement excessif de routes peut terminer l’appel.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF089 · Action de répétition

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Associer une touche au rejeu du menu courant.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Une destination valide est requise pour chaque touche.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Le menu recommence avec le compteur de reprises à zéro.
- **Limites** — Action spéciale aux options d’un menu, sans numéro imposé.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF090 · Retour au menu précédent

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Associer une touche à l’action de retour.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Sans parent connu, le menu actuel est rejoué.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Le dernier parent mémorisé est présenté à nouveau.
- **Limites** — Historique de cinq parents au maximum.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF091 · Fin volontaire de communication

Téléphone web · MIMT Affaires · `/affaires/:businessId/accueil` · **Implémenté, non prouvé en production**

- **Parcours** — Associer une touche au raccrochage.
- **Conditions et autorisations** — Option de routage choisie par un gestionnaire puis utilisée par l’appelant.
- **Chargement** — Sélecteurs disponibles après lecture de l’annuaire.
- **Vide** — Une destination valide est requise pour chaque touche.
- **Erreur** — Une cible inconnue bloque la sauvegarde.
- **Hors ligne** — L’enregistrement nécessite le serveur et la communication le réseau téléphonique.
- **Succès** — Le routeur prononce le message de fin et coupe l’appel.
- **Limites** — Aucun renvoi supplémentaire après cette action.
- **Sources** — [IvrMenus.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/IvrMenus.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF092 · Assistant du standard

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Depuis Accueil, ouvrir les quatre étapes heures, menu, annonces et révision. Suivant et Retour déplacent le focus. Annuler quitte l’assistant.
- **Conditions et autorisations** — Propriétaire ou administrateur, standard automatique disponible.
- **Chargement** — Indicateur jusqu’à obtention du brouillon initial.
- **Vide** — Sans menu d’ouverture, modèle Accueil et touche 1 proposée.
- **Erreur** — Échec de lecture, bouton pour relancer ensemble horaires et annuaire.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — Les données existantes du menu d’ouverture sont proposées.
- **Limites** — L’accès direct d’un membre rend la zone de l’assistant vide.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF093 · Mode permanent

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir l’ouverture continue de minuit à 24 h chaque jour et préciser la destination hors horaires.
- **Conditions et autorisations** — Propriétaire ou administrateur, standard automatique disponible.
- **Chargement** — Navigation locale après chargement des horaires et de l’annuaire.
- **Vide** — Présélection si aucun horaire ou semaine permanente.
- **Erreur** — L’étape refuse les données invalides et signale le champ concerné.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — La sauvegarde prépare le routage quotidien sans fermeture pour fériés.
- **Limites** — Le mode permanent retire de la configuration sauvegardée les dates particulières et la cible de férié.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF094 · Mode hebdomadaire

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir l’horaire hebdomadaire, activer les jours et régler les débuts et fins.
- **Conditions et autorisations** — Propriétaire ou administrateur, standard automatique disponible.
- **Chargement** — Navigation locale après chargement des horaires et de l’annuaire.
- **Vide** — Modèle initial en semaine de 9 h à 17 h. Jour décoché fermé.
- **Erreur** — Format, ordre et chevauchements vérifiés.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — La période retenue dirige vers le menu d’accueil.
- **Limites** — L’assistant expose la première plage du jour. Une édition peut remplacer ses autres plages. Utiliser Heures pour plusieurs intervalles.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF095 · Après fermeture et jours fériés

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Préciser boîte, IA, externe, poste, groupe ou menu à la fermeture. En hebdomadaire, choisir les fériés du Québec et une cible spécifique facultative.
- **Conditions et autorisations** — Propriétaire ou administrateur, standard automatique disponible.
- **Chargement** — Navigation locale après chargement des horaires et de l’annuaire.
- **Vide** — Boîte générale initiale. Sans destination de férié, celle de fermeture s’applique.
- **Erreur** — L’étape refuse les données invalides et signale le champ concerné.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — La révision présente les cibles résolues.
- **Limites** — Le mode permanent n’utilise pas le réglage spécifique de férié.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF096 · Composition du menu principal

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Nommer le menu, ajouter, modifier ou retirer les touches et leurs destinations parmi celles du sélecteur de menus.
- **Conditions et autorisations** — 1 à 12 touches distinctes, chiffres, étoile et dièse.
- **Chargement** — Navigation locale après chargement des horaires et de l’annuaire.
- **Vide** — Nom vide remplacé par Accueil. Première option vers le premier poste ou la boîte générale.
- **Erreur** — Absence d’option, doublon ou cible incorrecte entraînent un retour à l’étape.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — La révision reprend les options et cibles.
- **Limites** — Des réglages avancés existants sont repris, dont le délai et le nombre de reprises.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF097 · Annonces du standard

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir ou modifier les deux accueils en français et anglais.
- **Conditions et autorisations** — Propriétaire ou administrateur, standard automatique disponible.
- **Chargement** — Navigation locale après chargement des horaires et de l’annuaire.
- **Vide** — Annonce modèle si aucun menu initial.
- **Erreur** — Texte français requis sans source audio admissible.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — Les textes sont repris dans la révision.
- **Limites** — Le formulaire conserve un éventuel fichier audio associé. Vérifier quelle source sera lue.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF098 · Révision et sauvegarde

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Vérifier horaires, cibles, menu, annonce et avertissement 9-1-1. L’enregistrement crée ou modifie le menu avant d’orienter l’horaire vers lui.
- **Conditions et autorisations** — Propriétaire ou administrateur, standard automatique disponible.
- **Chargement** — Boutons bloqués pendant la sauvegarde.
- **Vide** — Aucune écriture par le simple passage à la révision.
- **Erreur** — Retour à la première étape invalide, sinon note d’erreur après refus serveur.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — Mention de sauvegarde et relecture du répertoire et des horaires.
- **Limites** — Les deux écritures sont successives. L’identité du menu déjà créé aide la reprise dans la page.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF099 · Commande de réinitialisation du standard

Téléphone web · MIMT Affaires · `/affaires/:businessId/assistant` · **Implémenté, non prouvé en production**

- **Parcours** — Le code présente une commande avec confirmation du navigateur. Son effet décrit serait une ouverture permanente vers le premier poste ou la boîte générale.
- **Conditions et autorisations** — Gestionnaires, commande non utilisée.
- **Chargement** — Commande neutralisée si une mutation est déjà en attente.
- **Vide** — Premier poste absent, boîte générale prévue.
- **Erreur** — Refus du serveur converti en message, annulation prévue avant écriture.
- **Hors ligne** — Brouillon local tant que la page reste ouverte, sauvegarde impossible sans connexion.
- **Succès** — Aucune exécution. Le code prévoit une confirmation et la relecture des horaires après réponse.
- **Limites** — Réinitialisation interdite par Matt. Contrôle du code uniquement, aucune donnée modifiée.
- **Sources** — [Attendant.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Attendant.tsx) · [attendant.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/attendant.ts) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts)

## AFF100 · Horaire principal

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les plages hebdomadaires, exceptions et destinations puis accéder à la bibliothèque nommée.
- **Conditions et autorisations** — Lecture pour tout membre.
- **Chargement** — Indicateur pendant le chargement des heures.
- **Vide** — Pas d’état vide distinct si les heures ne sont pas renvoyées.
- **Erreur** — La relance initiale recharge les heures mais ne relance pas explicitement l’annuaire.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La semaine s’affiche selon le fuseau America/Montreal.
- **Limites** — Sans formulaire initial, la bibliothèque ne s’affiche pas non plus.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF101 · Plages multiples par jour

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Ajouter, modifier ou retirer les heures de chaque jour. La première plage suggère 9 h à 17 h, les suivantes 13 h à 17 h.
- **Conditions et autorisations** — Écriture limitée au propriétaire ou à un administrateur.
- **Chargement** — Bouton Enregistrer désactivé pendant la requête.
- **Vide** — Un jour sans plage est fermé.
- **Erreur** — Heures de 00 h 00 à 23 h 59, ouverture avant fermeture et aucun chevauchement selon le validateur web.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les plages valides sont sauvegardées dans la semaine.
- **Limites** — Les intervalles proposés peuvent se chevaucher et demandent un ajustement. Une fermeture à 24 h issue du mode permanent peut échouer à la validation horaire de cette vue.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF102 · Modèle de semaine par défaut

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Une commande prévoit de remplacer localement la semaine par lundi à vendredi de 9 h à 17 h, fin de semaine fermée.
- **Conditions et autorisations** — Gestionnaire, changement soumis à la sauvegarde de la grille.
- **Chargement** — Opération locale sans progression.
- **Vide** — Sans objet.
- **Erreur** — Aucune confirmation intermédiaire visible.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le code prévoit le remplacement des jours du brouillon.
- **Limites** — Commande non utilisée, réinitialisation interdite.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF103 · Fériés du Québec

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher la fermeture automatique et déplier la liste de l’année courante avec jours, noms et dates localisées.
- **Conditions et autorisations** — Écriture limitée au propriétaire ou à un administrateur.
- **Chargement** — Bouton Enregistrer désactivé pendant la requête.
- **Vide** — Liste dépliable absente si la fonction est décochée.
- **Erreur** — Erreur de validation ou message de sauvegarde traduit.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les exceptions sont prises en compte dans la destination de férié.
- **Limites** — L’affichage de contrôle porte sur l’année courante.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF104 · Fermetures personnalisées

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Ajouter une date et un nom, consulter la liste triée ou retirer une exception du brouillon.
- **Conditions et autorisations** — Date au format année-mois-jour, nom requis et 100 exceptions maximum côté serveur.
- **Chargement** — Bouton Enregistrer désactivé pendant la requête.
- **Vide** — Indication explicite si aucune fermeture particulière.
- **Erreur** — Ajout désactivé si format invalide, doublon de date ou nom manquant.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le formulaire de date se vide après ajout. La sauvegarde applique la nouvelle liste.
- **Limites** — Retirer de la liste avant sauvegarde modifie seulement le brouillon.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF105 · Destination en période ouverte

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir poste, groupe, menu, boîte, renvoi externe, réception IA, répertoire numérique ou raccrochage.
- **Conditions et autorisations** — Cible d’ouverture obligatoire.
- **Chargement** — Bouton Enregistrer désactivé pendant la requête.
- **Vide** — Les valeurs actuelles sont reprises si disponibles.
- **Erreur** — Référence absente ou invalide signalée lors de la sauvegarde.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le routeur dirige vers cette cible en horaire ouvert.
- **Limites** — Le routage par horaire principal ne doit pas se rappeler lui-même.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF106 · Destination en période fermée

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner une des mêmes familles de destinations pour les heures de fermeture.
- **Conditions et autorisations** — Cible de fermeture obligatoire.
- **Chargement** — Bouton Enregistrer désactivé pendant la requête.
- **Vide** — Les valeurs actuelles sont reprises si disponibles.
- **Erreur** — La sauvegarde contrôle les références et les numéros.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La règle s’applique aussi aux jours fériés sans cible distincte.
- **Limites** — Les renvois externes peuvent entraîner des frais.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF107 · Destination réservée aux fériés

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Définir une destination différente pour les fermetures du calendrier ou ne rien choisir.
- **Conditions et autorisations** — Écriture limitée au propriétaire ou à un administrateur.
- **Chargement** — Bouton Enregistrer désactivé pendant la requête.
- **Vide** — Sans choix, la destination de fermeture s’applique.
- **Erreur** — Erreur de validation ou message de sauvegarde traduit.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Cette règle prime sur la fermeture ordinaire lors d’une date reconnue.
- **Limites** — Aucune route individuelle différente par date dans cette vue.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [shared.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/shared.tsx) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/business.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF108 · Bibliothèque d’horaires nommés

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Repérer les horaires par leur nom, la pastille ouvert ou fermé et le nombre d’exceptions.
- **Conditions et autorisations** — Tous les rôles pour consulter.
- **Chargement** — Indicateur lors de la première lecture.
- **Vide** — Message de bibliothèque vide.
- **Erreur** — Erreur et nouvelle tentative proposées.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Chaque horaire peut être associé à un groupe ou à un menu.
- **Limites** — La pastille correspond à l’instant de la réponse. Aucun rafraîchissement continu prévu.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [SchedulesLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.tsx) · [SchedulesLibrary.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.test.tsx) · [schedules.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/schedules.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF109 · Créer et modifier un horaire nommé

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Nommer, cocher les jours fermés, régler la plage de chaque jour et choisir les fériés du Québec. Sauvegarder ou annuler.
- **Conditions et autorisations** — 20 horaires par entreprise, nom unique jusqu’à 80 caractères.
- **Chargement** — Enregistrement temporairement indisponible pendant la requête.
- **Vide** — Semaine par défaut du lundi au vendredi de 9 h à 17 h, fériés du Québec actifs.
- **Erreur** — Nom vide, conflit de nom ou heures invalides signalés.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — L’éditeur se ferme, un avis confirme et la bibliothèque est rechargée.
- **Limites** — Aucun effet sur le routage avant association. L’éditeur présente une plage par jour, sans ajout de dates particulières.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [SchedulesLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.tsx) · [SchedulesLibrary.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.test.tsx) · [schedules.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/schedules.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF110 · Copier le lundi

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Appliquer aux sept jours le modèle du lundi du brouillon.
- **Conditions et autorisations** — Gestionnaire pour toute modification.
- **Chargement** — Copie locale immédiate.
- **Vide** — Si le lundi est fermé, la copie ferme tous les jours.
- **Erreur** — La semaine reste soumise à validation lors de la sauvegarde.
- **Hors ligne** — Possible sur un formulaire déjà ouvert, persistance en ligne.
- **Succès** — Chaque jour reçoit sa propre copie de la configuration du lundi.
- **Limites** — Les différences entre les jours du brouillon sont alors remplacées.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [SchedulesLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.tsx) · [SchedulesLibrary.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.test.tsx) · [schedules.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/schedules.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF111 · Retirer un horaire nommé

Téléphone web · MIMT Affaires · `/affaires/:businessId/heures` · **Implémenté, non prouvé en production**

- **Parcours** — Demander la suppression et confirmer son nom ou annuler.
- **Conditions et autorisations** — Gestionnaire pour toute modification.
- **Chargement** — Pas d’indicateur spécifique pendant la suppression.
- **Vide** — Aucune commande sans horaire.
- **Erreur** — Message traduit si l’horaire est introuvable ou refusé.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Message de suppression puis relecture de la liste.
- **Limites** — Une référence devenue inconnue équivaut à une ouverture permanente pour un menu ou groupe. Aucun retrait effectué.
- **Sources** — [Hours.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Hours.tsx) · [SchedulesLibrary.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.tsx) · [SchedulesLibrary.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/SchedulesLibrary.test.tsx) · [schedules.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/schedules.ts) · [business.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/business.ts) · [ivr.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/lib/ivr.ts) · [router.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/pbx/router.ts)

## AFF112 · Accueil de la réception virtuelle

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Lire la pastille d’état, l’avertissement relatif au 9-1-1, la configuration et les conditions.
- **Conditions et autorisations** — Propriétaire ou administrateur pour obtenir la configuration.
- **Chargement** — Indicateur pendant la première lecture puis préparation du formulaire.
- **Vide** — Sans données, vue réduite au titre et au message éventuel.
- **Erreur** — Erreur de service non configuré adaptée à l’IA et possibilité de réessayer.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le formulaire présente les paramètres existants et les cibles disponibles.
- **Limites** — Seuls les administrateurs et propriétaires voient le lien. Pour un membre, un lien direct explique le droit requis sans demander la configuration.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF113 · Accord aux conditions IA

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les quatre clauses, cocher l’accord et confirmer. La version et la date d’acceptation s’affichent lorsqu’elles sont disponibles.
- **Conditions et autorisations** — Seul le propriétaire peut accepter. L’administrateur est informé de cette exigence.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Statut en attente sans date ou si la version diffère.
- **Erreur** — Accord non coché, bouton inactif. Le serveur refuse l’acceptation par un autre rôle.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le statut passe à accepté pour la version courante.
- **Limites** — Version déclarée 2026-10-fr-draft-1, validation juridique externe non démontrée. Aucune condition acceptée lors de la revue.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF114 · Activation ou désactivation

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Actionner le commutateur indépendant de l’édition des réponses.
- **Conditions et autorisations** — Gestionnaire. Activation après acceptation de la version courante. Désactivation permise si déjà active.
- **Chargement** — Commutateur indisponible pendant la requête.
- **Vide** — Sans accord courant, activation indisponible.
- **Erreur** — Refus du forfait ou des conditions traduit dans la page.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La pastille et l’avis d’état suivent la réponse du serveur.
- **Limites** — Affecter ensuite la réception à une destination effective. Un enregistrement de configuration ne prouve pas la prise d’appel.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF115 · Nom et adresse de l’entreprise

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir le nom utilisé par le service et l’adresse, puis enregistrer.
- **Conditions et autorisations** — Nom requis jusqu’à 120 caractères, adresse facultative jusqu’à 300.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Adresse vide admise.
- **Erreur** — Nom manquant signalé avant l’envoi.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le serveur reçoit le nom nettoyé et l’adresse ou une valeur absente.
- **Limites** — La véracité des informations incombe à l’entreprise.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF116 · Message de bienvenue de l’IA

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Renseigner la présentation de l’entreprise utilisée par la voix virtuelle.
- **Conditions et autorisations** — Gestionnaire, 300 caractères maximum.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Une saisie vide transmet une valeur absente.
- **Erreur** — Erreurs de saisie au champ ou refus IA affiché.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Paramètre stocké séparément de l’annonce du menu.
- **Limites** — L’IA doit rester identifiée comme telle dès le début de la conversation.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF117 · Horaires en texte libre

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Modifier la description des horaires connue de la réception virtuelle.
- **Conditions et autorisations** — Gestionnaire, 1 000 caractères maximum.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Champ facultatif.
- **Erreur** — Erreurs de saisie au champ ou refus IA affiché.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Une nouvelle version du texte peut être enregistrée.
- **Limites** — La grille de routage du standard se règle séparément. Risque d’écart après changement d’horaire.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF118 · Base de réponses

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Rédiger une foire aux questions en Markdown contenant les informations utilisables par la réception.
- **Conditions et autorisations** — Gestionnaire, 8 000 caractères maximum.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Texte vide accepté.
- **Erreur** — Erreurs de saisie au champ ou refus IA affiché.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le contenu est sauvegardé avec les réponses de l’entreprise.
- **Limites** — Aucun import de documents ni approbation automatique de l’exactitude.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF119 · Langues de la réception

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Conserver le français canadien en premier et cocher l’option d’anglais canadien.
- **Conditions et autorisations** — Le français canadien est obligatoire.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Anglais décoché, français uniquement.
- **Erreur** — Erreurs de saisie au champ ou refus IA affiché.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le service reçoit français seul ou français puis anglais.
- **Limites** — Le formulaire ne propose pas d’autre combinaison.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF120 · Destinations de transfert IA

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Ajouter ou retirer des lignes. Définir une clé unique en minuscules, chiffres, traits d’union ou soulignements et un libellé clair.
- **Conditions et autorisations** — Au plus 10 destinations. Clé de 1 à 32 caractères et libellé de 1 à 80.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Aucun transfert personnalisé sans ligne. Une nouvelle ligne propose un poste.
- **Erreur** — Clé invalide ou dupliquée et libellé manquant signalés.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La liste des destinations autorisées est sauvegardée en bloc.
- **Limites** — Le plafond est appliqué par le serveur. La commande d’ajout ne montre pas de verrou à dix.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF121 · Transfert IA interne

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner une extension ou un groupe dans la liste de l’entreprise.
- **Conditions et autorisations** — Annuaire de cette entreprise requis.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Sans annuaire disponible, aucune cible interne à sélectionner.
- **Erreur** — Cible vide signalée, référence étrangère refusée par le serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La cible est enregistrée par identifiant.
- **Limites** — Les transferts ne sont accessibles qu’à travers les destinations préparées.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF122 · Transfert IA externe

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir le type numéro puis saisir une destination qui sera normalisée avant validation.
- **Conditions et autorisations** — Numéros non surtaxés permis au Canada et aux États-Unis, hors urgences.
- **Chargement** — Bouton de sauvegarde bloqué pendant la requête.
- **Vide** — Numéro obligatoire pour ce type.
- **Erreur** — Numéro invalide ou non admissible refusé.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La cible autorisée rejoint la liste des transferts possibles.
- **Limites** — Frais de communication externe possibles. Aucun appel de test effectué.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF123 · Prise de message et traitement de la parole

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Les conditions expliquent transcription par Twilio, masquage des numéros de carte dictés, traitement par Claude hors Québec et conservation des messages pris pour les gestionnaires.
- **Conditions et autorisations** — Service configuré, consentement du propriétaire et IA active.
- **Chargement** — Sans objet pour la lecture des conditions.
- **Vide** — Aucune conversation sans appel routé.
- **Erreur** — En situation d’urgence, le texte prescrit de raccrocher et composer le 9-1-1.
- **Hors ligne** — Traitement vocal distant requis.
- **Succès** — La logique permet de consigner les coordonnées de rappel et le motif.
- **Limites** — L’interface expose les conditions. Aucun échange téléphonique ni notification réelle vérifiés.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF124 · Limites de la réception

Téléphone web · MIMT Affaires · `/affaires/:businessId/receptionniste-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la limite de cinq minutes par appel et le plafond mensuel d’IA du forfait.
- **Conditions et autorisations** — Limites de l’appel et du forfait applicables simultanément.
- **Chargement** — Pas de compteur d’appel dans la vue de configuration.
- **Vide** — Sans budget restant, relais prévu vers la boîte.
- **Erreur** — Le dépassement est traité comme une fin d’assistance.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — À la limite annoncée, la boîte vocale prend le relais.
- **Limites** — Le plafond mensuel chiffré n’est pas indiqué dans ces clauses.
- **Sources** — [AiReceptionist.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/AiReceptionist.tsx) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/ai.ts) · [receptionist.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/ai/receptionist.ts) · [fr.extra.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.extra.ts) · [ai.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/ai.ts)

## AFF125 · Accès à MIMT Connect

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — Depuis le lien Partenaire réservé au propriétaire, charger l’état de la relation partenaire.
- **Conditions et autorisations** — Rôle propriétaire, accès refusé aux autres rôles par l’API.
- **Chargement** — Indicateur pendant la première demande.
- **Vide** — Réponse 404 affichée comme entreprise non partenaire.
- **Erreur** — Autre erreur avec possibilité de relancer la lecture.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Affichage des cartes de crédits, accès, notifications et communications.
- **Limites** — Aucune création autonome d’un partenariat sur cet écran.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF126 · Crédits et suspension

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter le solde localisé et le coût de la minute en crédits.
- **Conditions et autorisations** — Propriétaire d’une entreprise rattachée à MIMT Connect.
- **Chargement** — Lecture incluse dans la page.
- **Vide** — Avertissement dès que le solde vaut zéro.
- **Erreur** — Erreur traduite en cas de refus du serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Un avertissement distingue un solde nul et une alerte indique une suspension.
- **Limites** — Aucun tarif fixe en dollars ni commande de recharge dans cette carte.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF127 · Liste des accès techniques

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter préfixe partiel, libellé, création, statut et dernière utilisation des accès d’intégration.
- **Conditions et autorisations** — Propriétaire d’une entreprise rattachée à MIMT Connect.
- **Chargement** — Lecture incluse dans la page.
- **Vide** — Aucun accès signalé, mention spécifique si jamais utilisé.
- **Erreur** — Erreur traduite en cas de refus du serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les statuts actif et révoqué sont distingués.
- **Limites** — Aucune valeur d’accès complète dans la liste persistante.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF128 · Création d’un accès d’intégration

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — Le formulaire expose un libellé et une action de création sous confirmation d’identité.
- **Conditions et autorisations** — Propriétaire et vérification d’identité récente. Libellé facultatif de 80 caractères au plus.
- **Chargement** — Commandes de modification désactivées pendant l’opération.
- **Vide** — Libellé vide accepté.
- **Erreur** — Échec de confirmation ou refus traduit.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Le parcours prévoit un affichage unique et le rechargement de la liste.
- **Limites** — Aucun accès créé, lu ou copié pendant l’audit.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF129 · Renouvellement d’un accès

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — La commande de renouvellement concerne uniquement les accès actifs.
- **Conditions et autorisations** — Propriétaire, confirmation d’identité récente.
- **Chargement** — Commandes de modification désactivées pendant l’opération.
- **Vide** — Commande absente pour un accès révoqué.
- **Erreur** — Erreur si l’accès est devenu indisponible.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — L’interface prévoit une présentation unique du résultat et le rechargement de la liste.
- **Limites** — Opération susceptible d’interrompre une intégration, non exécutée.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF130 · Révocation d’un accès

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — La liste propose une action de révocation avec confirmation du navigateur.
- **Conditions et autorisations** — Propriétaire d’une entreprise rattachée à MIMT Connect.
- **Chargement** — Commandes de modification désactivées pendant l’opération.
- **Vide** — Commande absente pour une entrée déjà révoquée.
- **Erreur** — Entrée introuvable ou déjà révoquée signalée.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — La réponse déclencherait un rechargement de la liste.
- **Limites** — Révocation non effectuée.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF131 · Destination des notifications signées

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — Renseigner l’adresse HTTPS de réception des événements de sonnerie, réponse, fin d’appel et enregistrement prêt. Un réglage distinct propose le renouvellement de la signature.
- **Conditions et autorisations** — Propriétaire, vérification récente, URL de 500 caractères au maximum.
- **Chargement** — Commandes de modification désactivées pendant l’opération.
- **Vide** — Sans saisie nouvelle, adresse enregistrée reprise. Un champ volontairement vidé entraîne la suppression de la destination.
- **Erreur** — Refus du serveur présenté dans la carte.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Une confirmation de sauvegarde et une actualisation sont prévues.
- **Limites** — Aucun paramètre modifié ni événement externe envoyé. Aucun essai de livraison dans cette vue.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF132 · Retrait des notifications

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — La commande de retrait est proposée si une destination est configurée.
- **Conditions et autorisations** — Propriétaire avec vérification d’identité récente.
- **Chargement** — Commandes de modification désactivées pendant l’opération.
- **Vide** — Action absente si aucune adresse active.
- **Erreur** — Erreur traduite en cas de refus du serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Après validation, la demande supprimerait le rattachement de la destination.
- **Limites** — Non exécuté. Une suppression peut interrompre le service de notification.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

## AFF133 · Appels du partenaire

Téléphone web · MIMT Affaires · `/affaires/:businessId/partenaire` · **Implémenté, non prouvé en production**

- **Parcours** — Lire appelant, membre associé ou absence d’attribution, date, groupe éventuel, durée, crédits et état de facturation.
- **Conditions et autorisations** — Vingt dernières communications au maximum selon la visibilité et les consentements.
- **Chargement** — Lecture incluse dans la page.
- **Vide** — Mention explicite si aucune communication visible.
- **Erreur** — Erreur traduite en cas de refus du serveur.
- **Hors ligne** — Le serveur est nécessaire. Aucune mise en attente hors ligne prévue.
- **Succès** — Les états facturé, partiel, non facturé, gratuit et en attente sont différenciés.
- **Limites** — Aucune pagination supplémentaire proposée.
- **Sources** — [Partner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.tsx) · [Partner.test.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/Partner.test.tsx) · [partners.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/partners.ts) · [fr.partner.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/i18n/fr.partner.ts) · [BusinessLayout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/webphone/src/pages/business/BusinessLayout.tsx)

---

Signé par **OpenAI Codex** · 13 décembre 2026 UTC · [code examiné](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc).
