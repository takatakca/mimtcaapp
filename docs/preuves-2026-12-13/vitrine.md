# Écrans et parcours · Vitrine

[Sommaire](README.md) · 13 décembre 2026 UTC

Chaque entrée situe une action ou un état. L’état global concerne le parcours complet. Une capture d’écran ou un test automatisé peut confirmer un sous-ensemble. Consulter les [preuves par action](controle.md). Les limites font partie de la décision de mise en service.

## SITE001 · Erreur 404 bilingue

Vitrine mimt.ca · `/404/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le message de page déplacée ou introuvable. Choisir l’accueil français / ou anglais /en/.
- **Conditions et autorisations** — Page de secours globale de Next.js pour les deux langues.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Code 404 annoncé par la page.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Deux liens permettent le retour au site.
- **Limites** — Artefact de l’export. Le statut HTTP et le routage des URL inconnues dépendent de l’hébergement.
- **Sources** — [global-not-found.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/global-not-found.tsx) · [next.config.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/next.config.ts)

## SITE002 · Erreur 404 bilingue

Vitrine mimt.ca · `/404.html` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le message de page déplacée ou introuvable. Choisir l’accueil français / ou anglais /en/.
- **Conditions et autorisations** — Page de secours globale de Next.js pour les deux langues.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Code 404 annoncé par la page.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Deux liens permettent le retour au site.
- **Limites** — Artefact de l’export. Le statut HTTP et le routage des URL inconnues dépendent de l’hébergement.
- **Sources** — [global-not-found.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/global-not-found.tsx) · [next.config.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/next.config.ts)

## SITE003 · Page en français · Le 9-1-1 avec MIMT — ce qu'il faut savoir

Vitrine mimt.ca · `/9-1-1/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Comment fonctionne un appel au 9-1-1 · Gardez votre adresse à jour · Quand le 9-1-1 peut ne pas fonctionner · Ce que MIMT s'engage à faire · Personnes sourdes, malentendantes ou ayant un trouble de la parole · Informez les autres utilisateurs · Renseignements sur l'avis.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/9-1-1/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/9-1-1/page.tsx) · [E911Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/E911Page.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE004 · Erreur 404 bilingue

Vitrine mimt.ca · `/_not-found/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le message de page déplacée ou introuvable. Choisir l’accueil français / ou anglais /en/.
- **Conditions et autorisations** — Page de secours globale de Next.js pour les deux langues.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Code 404 annoncé par la page.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Deux liens permettent le retour au site.
- **Limites** — Artefact de l’export. Le statut HTTP et le routage des URL inconnues dépendent de l’hébergement.
- **Sources** — [global-not-found.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/global-not-found.tsx) · [next.config.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/next.config.ts)

## SITE005 · Page en français · Qui est derrière MIMT

Vitrine mimt.ca · `/a-propos/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Notre mission · Ce qu'est MIMT · Ce que MIMT ne fait pas · GROUPE TAKATAK · Fait au Québec · Comment ça fonctionne · Nos engagements · Nous joindre.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/about/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/a-propos/page.tsx) · [AboutPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AboutPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE006 · Page en français · Accessibilité

Vitrine mimt.ca · `/accessibilite/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Notre objectif · Sur ce site · Dans l'app · Communiquer sans entendre ou sans parler · Services de relais et 9-1-1 · Formats adaptés · Limites connues · Nous joindre.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/accessibility/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/accessibilite/page.tsx) · [AccessibilityPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AccessibilityPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE007 · Page en français · Le système téléphonique d'entreprise, en français d'abord

Vitrine mimt.ca · `/affaires/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Votre standard en 5 minutes · Réservez le numéro de votre entreprise · Écoutez-la répondre à vos clients · Fonctions et disponibilité · Un accueil clair, en français et en anglais · Vos heures, nos jours fériés du Québec · Enregistrement des appels, avec avis · Prix par ligne · Un réceptionniste IA quand personne ne peut répondre · Questions sur MIMT Affaires · Demander une démo. La page présente 4 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/business/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/affaires/page.tsx) · [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE008 · Page en français · Recommandez MIMT, touchez une commission sur chaque client

Vitrine mimt.ca · `/affilies/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Comment ça marche · Le modèle de commission · Vos engagements · Questions fréquentes · Demande d'agent affilié. La page présente 8 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/affiliates/.
- **Limites** — La candidature, son acceptation, le contrat et la comptabilisation sont des étapes distinctes.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/affilies/page.tsx) · [AffiliatesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AffiliatesPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE009 · Page en français · Questions fréquentes

Vitrine mimt.ca · `/aide/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — MIMT en général · MIMT Mobile · MIMT Affaires · Intelligence artificielle · 9-1-1, vie privée et plaintes · Guides pratiques. La page présente 22 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/help/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/aide/page.tsx) · [HelpPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HelpPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE010 · Page en français · MIMT sur votre ordinateur — app.mimt.ca

Vitrine mimt.ca · `/app-web/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Ce que vous pouvez faire · Ce qu'il faut · Recevoir les appels et les textos · Conseils pour de bons appels · Sécurité sur un ordinateur partagé.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/web-app/.
- **Limites** — Les instructions concernent le navigateur. Aucun binaire natif fourni sur cet écran.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/app-web/page.tsx) · [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE011 · Page en français · MIMT et les applications de numéro gratuit

Vitrine mimt.ca · `/comparer/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Point par point · Six services au Canada · Ce que MIMT ne fait pas (encore).
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/compare/.
- **Limites** — Données comparatives statiques. Les conditions et tarifs des tiers doivent être revérifiés.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/comparer/page.tsx) · [ComparePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComparePage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE012 · Page en français · Conditions d'utilisation

Vitrine mimt.ca · `/conditions/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Qui nous sommes · Le service · 9-1-1 · Forfaits, limites et prix · Intelligence artificielle · MIMT Affaires · Utilisation acceptable · Numéros · Annulation et remboursement · Responsabilité · Plaintes · Langue · Droit applicable.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/terms/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/conditions/page.tsx) · [TermsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/TermsPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE013 · Page en français · Politique de confidentialité

Vitrine mimt.ca · `/confidentialite/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Responsable de la protection des renseignements personnels · Renseignements que nous recueillons · Pourquoi nous les utilisons · Où sont vos données · Intelligence artificielle · Enregistrement des appels (MIMT Affaires) · Nos fournisseurs · Combien de temps nous les gardons · Supprimer votre compte · Vos droits · Incidents de confidentialité · Témoins (cookies) et publicités Google.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/privacy/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/confidentialite/page.tsx) · [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE014 · Page en français · Nous joindre

Vitrine mimt.ca · `/contact/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Par courriel · Raccourcis · Écrivez-nous · À qui s'adresser · Pour une réponse plus rapide · Délais de réponse · Si nous ne réglons pas votre problème · Questions sur la façon de nous joindre. La page présente 6 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/contact/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/contact/page.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE015 · Page en français · Un deuxième numéro sur le même cellulaire

Vitrine mimt.ca · `/deuxieme-numero/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Deux numéros, un téléphone · Vos règles · Prix clairs · Protéger votre numéro personnel · Pour qui · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/second-phone-number/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/deuxieme-numero/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE016 · Page en anglais · Le 9-1-1 avec MIMT — ce qu'il faut savoir

Vitrine mimt.ca · `/en/9-1-1/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Comment fonctionne un appel au 9-1-1 · Gardez votre adresse à jour · Quand le 9-1-1 peut ne pas fonctionner · Ce que MIMT s'engage à faire · Personnes sourdes, malentendantes ou ayant un trouble de la parole · Informez les autres utilisateurs · Renseignements sur l'avis.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /9-1-1/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/9-1-1/page.tsx) · [E911Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/E911Page.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE017 · Page en anglais · Qui est derrière MIMT

Vitrine mimt.ca · `/en/about/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Notre mission · Ce qu'est MIMT · Ce que MIMT ne fait pas · GROUPE TAKATAK · Fait au Québec · Comment ça fonctionne · Nos engagements · Nous joindre.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /a-propos/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/about/page.tsx) · [AboutPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AboutPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE018 · Page en anglais · Accessibilité

Vitrine mimt.ca · `/en/accessibility/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Notre objectif · Sur ce site · Dans l'app · Communiquer sans entendre ou sans parler · Services de relais et 9-1-1 · Formats adaptés · Limites connues · Nous joindre.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /accessibilite/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/accessibility/page.tsx) · [AccessibilityPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AccessibilityPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE019 · Page en anglais · Recommandez MIMT, touchez une commission sur chaque client

Vitrine mimt.ca · `/en/affiliates/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Comment ça marche · Le modèle de commission · Vos engagements · Questions fréquentes · Demande d'agent affilié. La page présente 8 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /affilies/.
- **Limites** — La candidature, son acceptation, le contrat et la comptabilisation sont des étapes distinctes.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/affiliates/page.tsx) · [AffiliatesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AffiliatesPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE020 · Page en anglais · L'IA qui vous fait gagner du temps, avec votre accord

Vitrine mimt.ca · `/en/ai/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Ce que fait l'IA de MIMT · Votre consentement, en clair · Inclus dans ces forfaits · Questions sur l'IA. La page présente 4 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /ia/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/ai/page.tsx) · [AiPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AiPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE021 · Page en anglais · Réceptionniste IA qui répond quand vous ne pouvez pas

Vitrine mimt.ca · `/en/ai-receptionist/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Transparent dès la première phrase · Vos consignes, vos heures · Un message clair pour vous · Facultatif et encadré · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/business/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /receptionniste-ia/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/ai-receptionist/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE022 · Page en anglais · Standard automatique bilingue pour votre entreprise

Vitrine mimt.ca · `/en/auto-attendant/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Un menu vocal clair · Heures d'ouverture et fériés du Québec · Français d'abord, anglais aussi · Sans appareil à installer · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/business/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /standard-automatique/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/auto-attendant/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE023 · Page en anglais · Le système téléphonique d'entreprise, en français d'abord

Vitrine mimt.ca · `/en/business/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Votre standard en 5 minutes · Réservez le numéro de votre entreprise · Écoutez-la répondre à vos clients · Fonctions et disponibilité · Un accueil clair, en français et en anglais · Vos heures, nos jours fériés du Québec · Enregistrement des appels, avec avis · Prix par ligne · Un réceptionniste IA quand personne ne peut répondre · Questions sur MIMT Affaires · Demander une démo. La page présente 4 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /affaires/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/business/page.tsx) · [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE024 · Page en anglais · Textos d'affaires sur votre numéro MIMT

Vitrine mimt.ca · `/en/business-texting/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Un seul numéro pour tout · Photos et images · Sur l'ordinateur aussi · Ce que dit la loi sur les messages commerciaux · Contre les arnaques · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /textos-affaires/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/business-texting/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE025 · Page en anglais · Téléphonie IP (VoIP) pour les entreprises du Québec

Vitrine mimt.ca · `/en/business-voip/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Tout ce qu'un standard fait · Pensé pour le Québec · Votre numéro d'entreprise · Ce qu'il vous faut · Le 9-1-1 en entreprise · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/business/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /telephonie-ip-affaires/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/business-voip/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE026 · Page en anglais · Enregistrement des appels, avec avis à l'appelant

Vitrine mimt.ca · `/en/call-recording/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — L'appelant est toujours avisé · Vous choisissez quoi enregistrer · Supprimés à date fixe · À quoi ça sert, concrètement · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/business/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /enregistrement-appels/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/call-recording/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE027 · Page en anglais · MIMT et les applications de numéro gratuit

Vitrine mimt.ca · `/en/compare/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Point par point · Six services au Canada · Ce que MIMT ne fait pas (encore).
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /comparer/.
- **Limites** — Données comparatives statiques. Les conditions et tarifs des tiers doivent être revérifiés.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/compare/page.tsx) · [ComparePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComparePage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE028 · Page en anglais · Plaintes

Vitrine mimt.ca · `/en/complaints/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — 1. Écrivez-nous · 2. Demandez une révision · 3. Le CPRST, si nous ne réglons pas votre plainte · Préparer votre dossier · Ce que le CPRST peut traiter · Autres ressources.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /plaintes/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/complaints/page.tsx) · [ComplaintsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComplaintsPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE029 · Page en anglais · Nous joindre

Vitrine mimt.ca · `/en/contact/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Par courriel · Raccourcis · Écrivez-nous · À qui s'adresser · Pour une réponse plus rapide · Délais de réponse · Si nous ne réglons pas votre problème · Questions sur la façon de nous joindre. La page présente 6 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /contact/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/contact/page.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE030 · Page en anglais · Le 9-1-1 et la téléphonie par Internet — ce qu'il faut savoir

Vitrine mimt.ca · `/en/guides/9-1-1-internet-phone-service/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Fixe, nomade — deux types de service par Internet · Comment un appel au 9-1-1 est acheminé · Ce que le CRTC exige des fournisseurs · Quand le 9-1-1 peut ne pas fonctionner · Cinq gestes pour être prêt · Personnes sourdes, malentendantes ou ayant un trouble de la parole · Le chalet, le voyage et le télétravail · Pour les entreprises et les télétravailleurs · Tester sans déranger les secours · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/9-1-1-telephonie-internet/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE031 · Page en anglais · Réceptionniste IA pour petite entreprise — bonnes pratiques

Vitrine mimt.ca · `/en/guides/ai-receptionist-good-practices/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Ce qu'un réceptionniste IA fait bien · Soyez transparent dès la première phrase · Gardez toujours une porte vers une personne · Écrivez de bonnes consignes · Le français d'abord · Les renseignements personnels · Testez, puis ajustez · Ce qu'un réceptionniste IA ne devrait pas faire · Mesurer si ça fonctionne · Les enregistrements et les transcriptions · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/receptionniste-ia-bonnes-pratiques/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE032 · Page en anglais · Choisir un indicatif régional local au Québec

Vitrine mimt.ca · `/en/guides/choose-area-code-quebec/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — À quoi sert l'indicatif régional · Les indicatifs du Québec, région par région · Pourquoi plusieurs indicatifs pour une même région · Choisir selon votre usage · Ce que l'indicatif change pour vos contacts · Un numéro d'une autre province · Changer d'indicatif plus tard · Les numéros sans frais · Un numéro facile à retenir · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/choisir-indicatif-regional-quebec/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE033 · Page en anglais · Comment comparer les applications de deuxième numéro

Vitrine mimt.ca · `/en/guides/compare-second-number-apps/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — 1. Le prix réel, pas le prix affiché · 2. Le numéro lui-même · 3. Le 9-1-1 · 4. La confidentialité · 5. Le français et le soutien · 6. L'usage au quotidien · 7. Ce qui arrive le jour où vous partez · Une méthode simple pour décider · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/comparer-applications-deuxieme-numero/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE034 · Page en anglais · Guides — numéros, 9-1-1, arnaques et téléphonie d'affaires

Vitrine mimt.ca · `/en/guides/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Tous les guides · Comment nous écrivons ces guides.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/page.tsx) · [GuidesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidesPage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE035 · Page en anglais · Garder son numéro en changeant de fournisseur au Québec

Vitrine mimt.ca · `/en/guides/keep-your-number-porting/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Le principe — c'est le nouveau fournisseur qui fait la demande · La règle d'or — ne résiliez pas avant le transfert · Les renseignements à préparer · Le cas particulier de la téléphonie par Internet (VoIP) · Combien de temps ça prend · Les frais à prévoir · Après le transfert · Transférer un numéro d'entreprise · Si le transfert est refusé ou retardé · Avec MIMT · En résumé · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/garder-son-numero-transfert/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE036 · Page en anglais · La Loi 25 et vos données téléphoniques

Vitrine mimt.ca · `/en/guides/law-25-phone-data/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — La Loi 25 en bref · Quelles données téléphoniques sont protégées · Ce que la loi exige des entreprises · Vos droits · Le cas des appels enregistrés · L'intelligence artificielle au téléphone · Pour les petites entreprises · Porter plainte · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/loi-25-donnees-telephoniques/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE037 · Page en anglais · Séparer vie pro et vie perso avec un deuxième numéro

Vitrine mimt.ca · `/en/guides/second-number-work-personal-life/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Pourquoi séparer · Les options, sans détour · Les habitudes qui rendent la séparation efficace · Ventes en ligne, annonces et rencontres · Travailleurs autonomes et petites équipes · Protéger sa vie privée avec un deuxième numéro · Ce qu'un deuxième numéro ne cache pas · Vos renseignements chez le fournisseur · Quel numéro donner, à qui · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/deuxieme-numero-vie-pro-vie-perso/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE038 · Page en anglais · Protéger son numéro contre les arnaques par texto

Vitrine mimt.ca · `/en/guides/text-message-scams/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Les arnaques les plus courantes · Les signaux d'alerte · Les bons réflexes · Protéger votre numéro lui-même · Et la Liste nationale de numéros exclus? · Si vous avez été victime · Exemples de messages à reconnaître · L'hameçonnage par texto, étape par étape · Protéger les personnes autour de vous · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/arnaques-par-texto/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE039 · Page en anglais · Numéro virtuel — à quoi ça sert et comment bien le choisir

Vitrine mimt.ca · `/en/guides/virtual-number-how-to-choose/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Qu'est-ce qu'un numéro virtuel? · À quoi ça sert, concrètement · Choisir l'indicatif régional · Les critères pour comparer les services · Les limites à connaître · Comment un numéro virtuel fonctionne, techniquement · Ce qui distingue un vrai numéro d'un identifiant d'application · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/numero-virtuel-comment-choisir/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE040 · Page en anglais · La téléphonie IP pour les petites entreprises du Québec

Vitrine mimt.ca · `/en/guides/voip-for-small-business/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Ce qu'est la téléphonie IP · Les fonctions qui changent le quotidien · La connexion Internet nécessaire · Garder le numéro de l'entreprise · Le 9-1-1 quand l'équipe travaille partout · Le français d'abord · Enregistrer les appels et utiliser l'IA · Les coûts à prévoir · Passer à la téléphonie IP en cinq étapes · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/telephonie-ip-petite-entreprise/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE041 · Page en anglais · Les appels par Wi‑Fi expliqués simplement

Vitrine mimt.ca · `/en/guides/wifi-calling-explained/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Deux façons d'appeler par Wi‑Fi · Ce qui se passe pendant un appel · Combien de données un appel utilise · Améliorer la qualité de vos appels · Passer du Wi‑Fi aux données mobiles · En voyage · Le 9-1-1 et les appels par Wi‑Fi · Qui encadre quoi · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /guides/appels-wifi-explique/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE042 · Page en anglais · Questions fréquentes

Vitrine mimt.ca · `/en/help/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — MIMT en général · MIMT Mobile · MIMT Affaires · Intelligence artificielle · 9-1-1, vie privée et plaintes · Guides pratiques. La page présente 22 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /aide/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/help/page.tsx) · [HelpPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HelpPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE043 · Page en anglais · Votre numéro canadien, dès 12,99 $ par mois

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Un numéro qui travaille pour vous · Dites-le. L'IA le fait · Le futur de la communication. On le branche pour vous · Des prix clairs, sans contrat · Appelez notre IA. Là, maintenant · Votre numéro en deux étapes · Tout ce qu'un téléphone devrait faire. Dans une app · Un standard téléphonique complet. Sans matériel. Sans technicien · Une IA utile, jamais sans votre accord · Votre numéro, aussi sur l'ordinateur · Vos questions, nos réponses courtes · Accédez à votre compte MIMT. La page présente 7 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/page.tsx) · [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE044 · Page en anglais · Préparer le transfert de votre numéro

Vitrine mimt.ca · `/en/number-porting/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Vérifiez votre facture actuelle · Vérifiez les autres services liés à la ligne · Préparez l’accueil de votre entreprise · Attendez la confirmation · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/contact/#ecrire.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /transfert-de-numero/.
- **Limites** — Préparation seulement. Le bouton aboutit au formulaire de contact et ne dépose pas une demande de transfert.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/number-porting/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE045 · Page en anglais · Des forfaits clairs, sans surprise

Vitrine mimt.ca · `/en/plans/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Quel forfait vous convient ? · MIMT Mobile · MIMT Affaires · Comparer les forfaits · Options.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /forfaits/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/plans/page.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE046 · Page en anglais · Politique de confidentialité

Vitrine mimt.ca · `/en/privacy/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Responsable de la protection des renseignements personnels · Renseignements que nous recueillons · Pourquoi nous les utilisons · Où sont vos données · Intelligence artificielle · Enregistrement des appels (MIMT Affaires) · Nos fournisseurs · Combien de temps nous les gardons · Supprimer votre compte · Vos droits · Incidents de confidentialité · Témoins (cookies) et publicités Google.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /confidentialite/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/privacy/page.tsx) · [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE047 · Page en anglais · Jusqu'à 1 200 points, juste pour bien démarrer

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Faites-les dans l'ordre que vous voulez · Les règles, en clair · Ce que vos points permettent d'obtenir.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /recompenses/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/rewards/page.tsx) · [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE048 · Page en anglais · Groupes d'appel — toute l'équipe sur un seul numéro

Vitrine mimt.ca · `/en/ring-groups/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Simultané ou à tour de rôle · Le cellulaire, sans perdre l'appel · Si personne ne répond · Disponibilité de chacun · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/business/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /groupes-d-appel/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/ring-groups/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE049 · Page en anglais · Un deuxième numéro sur le même cellulaire

Vitrine mimt.ca · `/en/second-phone-number/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Deux numéros, un téléphone · Vos règles · Prix clairs · Protéger votre numéro personnel · Pour qui · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /deuxieme-numero/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/second-phone-number/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE050 · Page en anglais · Communications privées pour les équipes

Vitrine mimt.ca · `/en/secure/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Le projet pilote · Participer aux essais.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /securise/.
- **Limites** — Le projet pilote CRYPT4 est présenté comme futur. Aucun espace de clavardage chiffré ni enrôlement sur cette page.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/secure/page.tsx) · [Crypt4Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/Crypt4Page.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE051 · Page en anglais · Conditions d'utilisation

Vitrine mimt.ca · `/en/terms/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Qui nous sommes · Le service · 9-1-1 · Forfaits, limites et prix · Intelligence artificielle · MIMT Affaires · Utilisation acceptable · Numéros · Annulation et remboursement · Responsabilité · Plaintes · Langue · Droit applicable.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /conditions/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/terms/page.tsx) · [TermsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/TermsPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE052 · Page en anglais · Numéro de téléphone virtuel à Gatineau (819, 873)

Vitrine mimt.ca · `/en/virtual-number-gatineau/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Les indicatifs de Gatineau · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Gatineau? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /numero-virtuel-gatineau/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/virtual-number-gatineau/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE053 · Page en anglais · Numéro de téléphone virtuel à Laval (450, 579)

Vitrine mimt.ca · `/en/virtual-number-laval/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Les indicatifs de Laval · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Laval? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /numero-virtuel-laval/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/virtual-number-laval/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE054 · Page en anglais · Numéro de téléphone virtuel à Montréal (514, 438)

Vitrine mimt.ca · `/en/virtual-number-montreal/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Les indicatifs de Montréal · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Montréal? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /numero-virtuel-montreal/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/virtual-number-montreal/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE055 · Page en anglais · Numéro de téléphone virtuel à Québec (418, 581)

Vitrine mimt.ca · `/en/virtual-number-quebec-city/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Les indicatifs de Québec · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Québec? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /numero-virtuel-quebec/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/virtual-number-quebec-city/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE056 · Page en anglais · Numéro de téléphone virtuel à Toronto (416, 647)

Vitrine mimt.ca · `/en/virtual-number-toronto/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Les indicatifs de Toronto · Comment ça fonctionne · Un service canadien, en français et en anglais · Vous avez déjà un numéro à Toronto? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /numero-virtuel-toronto/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/virtual-number-toronto/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE057 · Page en anglais · Numéro de téléphone virtuel canadien

Vitrine mimt.ca · `/en/virtual-phone-number/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Qu'est-ce qu'un numéro virtuel? · À quoi ça sert · Sans numéro aussi · Comment ça fonctionne · Ce qu'il faut savoir avant de choisir · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /numero-virtuel/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/virtual-phone-number/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE058 · Page en anglais · Messagerie vocale et transcription

Vitrine mimt.ca · `/en/voicemail/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Votre propre message d'accueil · Transcription · Partout avec vous · Quand la messagerie prend l'appel · Pour les entreprises · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /en/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /messagerie-vocale/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/voicemail/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE059 · Page en anglais · MIMT sur votre ordinateur — app.mimt.ca

Vitrine mimt.ca · `/en/web-app/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version anglaise — Ce que vous pouvez faire · Ce qu'il faut · Recevoir les appels et les textos · Conseils pour de bons appels · Sécurité sur un ordinateur partagé.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /app-web/.
- **Limites** — Les instructions concernent le navigateur. Aucun binaire natif fourni sur cet écran.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28en%29/en/web-app/page.tsx) · [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE060 · Page en français · Enregistrement des appels, avec avis à l'appelant

Vitrine mimt.ca · `/enregistrement-appels/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — L'appelant est toujours avisé · Vous choisissez quoi enregistrer · Supprimés à date fixe · À quoi ça sert, concrètement · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /affaires/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/call-recording/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/enregistrement-appels/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE061 · Page en français · Des forfaits clairs, sans surprise

Vitrine mimt.ca · `/forfaits/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Quel forfait vous convient ? · MIMT Mobile · MIMT Affaires · Comparer les forfaits · Options.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/plans/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/forfaits/page.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE062 · Page en français · Groupes d'appel — toute l'équipe sur un seul numéro

Vitrine mimt.ca · `/groupes-d-appel/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Simultané ou à tour de rôle · Le cellulaire, sans perdre l'appel · Si personne ne répond · Disponibilité de chacun · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /affaires/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/ring-groups/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/groupes-d-appel/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE063 · Page en français · Le 9-1-1 et la téléphonie par Internet — ce qu'il faut savoir

Vitrine mimt.ca · `/guides/9-1-1-telephonie-internet/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Fixe, nomade — deux types de service par Internet · Comment un appel au 9-1-1 est acheminé · Ce que le CRTC exige des fournisseurs · Quand le 9-1-1 peut ne pas fonctionner · Cinq gestes pour être prêt · Personnes sourdes, malentendantes ou ayant un trouble de la parole · Le chalet, le voyage et le télétravail · Pour les entreprises et les télétravailleurs · Tester sans déranger les secours · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/9-1-1-internet-phone-service/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE064 · Page en français · Les appels par Wi‑Fi expliqués simplement

Vitrine mimt.ca · `/guides/appels-wifi-explique/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Deux façons d'appeler par Wi‑Fi · Ce qui se passe pendant un appel · Combien de données un appel utilise · Améliorer la qualité de vos appels · Passer du Wi‑Fi aux données mobiles · En voyage · Le 9-1-1 et les appels par Wi‑Fi · Qui encadre quoi · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/wifi-calling-explained/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE065 · Page en français · Protéger son numéro contre les arnaques par texto

Vitrine mimt.ca · `/guides/arnaques-par-texto/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Les arnaques les plus courantes · Les signaux d'alerte · Les bons réflexes · Protéger votre numéro lui-même · Et la Liste nationale de numéros exclus? · Si vous avez été victime · Exemples de messages à reconnaître · L'hameçonnage par texto, étape par étape · Protéger les personnes autour de vous · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/text-message-scams/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE066 · Page en français · Choisir un indicatif régional local au Québec

Vitrine mimt.ca · `/guides/choisir-indicatif-regional-quebec/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — À quoi sert l'indicatif régional · Les indicatifs du Québec, région par région · Pourquoi plusieurs indicatifs pour une même région · Choisir selon votre usage · Ce que l'indicatif change pour vos contacts · Un numéro d'une autre province · Changer d'indicatif plus tard · Les numéros sans frais · Un numéro facile à retenir · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/choose-area-code-quebec/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE067 · Page en français · Comment comparer les applications de deuxième numéro

Vitrine mimt.ca · `/guides/comparer-applications-deuxieme-numero/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — 1. Le prix réel, pas le prix affiché · 2. Le numéro lui-même · 3. Le 9-1-1 · 4. La confidentialité · 5. Le français et le soutien · 6. L'usage au quotidien · 7. Ce qui arrive le jour où vous partez · Une méthode simple pour décider · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/compare-second-number-apps/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE068 · Page en français · Séparer vie pro et vie perso avec un deuxième numéro

Vitrine mimt.ca · `/guides/deuxieme-numero-vie-pro-vie-perso/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Pourquoi séparer · Les options, sans détour · Les habitudes qui rendent la séparation efficace · Ventes en ligne, annonces et rencontres · Travailleurs autonomes et petites équipes · Protéger sa vie privée avec un deuxième numéro · Ce qu'un deuxième numéro ne cache pas · Vos renseignements chez le fournisseur · Quel numéro donner, à qui · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/second-number-work-personal-life/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE069 · Page en français · Garder son numéro en changeant de fournisseur au Québec

Vitrine mimt.ca · `/guides/garder-son-numero-transfert/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Le principe — c'est le nouveau fournisseur qui fait la demande · La règle d'or — ne résiliez pas avant le transfert · Les renseignements à préparer · Le cas particulier de la téléphonie par Internet (VoIP) · Combien de temps ça prend · Les frais à prévoir · Après le transfert · Transférer un numéro d'entreprise · Si le transfert est refusé ou retardé · Avec MIMT · En résumé · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/keep-your-number-porting/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE070 · Page en français · Guides — numéros, 9-1-1, arnaques et téléphonie d'affaires

Vitrine mimt.ca · `/guides/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Tous les guides · Comment nous écrivons ces guides.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/page.tsx) · [GuidesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidesPage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE071 · Page en français · La Loi 25 et vos données téléphoniques

Vitrine mimt.ca · `/guides/loi-25-donnees-telephoniques/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — La Loi 25 en bref · Quelles données téléphoniques sont protégées · Ce que la loi exige des entreprises · Vos droits · Le cas des appels enregistrés · L'intelligence artificielle au téléphone · Pour les petites entreprises · Porter plainte · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/law-25-phone-data/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE072 · Page en français · Numéro virtuel — à quoi ça sert et comment bien le choisir

Vitrine mimt.ca · `/guides/numero-virtuel-comment-choisir/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Qu'est-ce qu'un numéro virtuel? · À quoi ça sert, concrètement · Choisir l'indicatif régional · Les critères pour comparer les services · Les limites à connaître · Comment un numéro virtuel fonctionne, techniquement · Ce qui distingue un vrai numéro d'un identifiant d'application · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/virtual-number-how-to-choose/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE073 · Page en français · Réceptionniste IA pour petite entreprise — bonnes pratiques

Vitrine mimt.ca · `/guides/receptionniste-ia-bonnes-pratiques/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Ce qu'un réceptionniste IA fait bien · Soyez transparent dès la première phrase · Gardez toujours une porte vers une personne · Écrivez de bonnes consignes · Le français d'abord · Les renseignements personnels · Testez, puis ajustez · Ce qu'un réceptionniste IA ne devrait pas faire · Mesurer si ça fonctionne · Les enregistrements et les transcriptions · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/ai-receptionist-good-practices/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE074 · Page en français · La téléphonie IP pour les petites entreprises du Québec

Vitrine mimt.ca · `/guides/telephonie-ip-petite-entreprise/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Ce qu'est la téléphonie IP · Les fonctions qui changent le quotidien · La connexion Internet nécessaire · Garder le numéro de l'entreprise · Le 9-1-1 quand l'équipe travaille partout · Le français d'abord · Enregistrer les appels et utiliser l'IA · Les coûts à prévoir · Passer à la téléphonie IP en cinq étapes · Avec MIMT · Sources officielles · Autres guides. Consulter les références, articles connexes et liens de service.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/guides/voip-for-small-business/.
- **Limites** — Liste de guides fixée à la compilation. Un identifiant inconnu appelle la page introuvable.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/guides/%5Bslug%5D/page.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts) · [guides-more.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides-more.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE075 · Page en français · L'IA qui vous fait gagner du temps, avec votre accord

Vitrine mimt.ca · `/ia/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Ce que fait l'IA de MIMT · Votre consentement, en clair · Inclus dans ces forfaits · Questions sur l'IA. La page présente 4 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/ai/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/ia/page.tsx) · [AiPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AiPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE076 · Page en français · Votre numéro canadien, dès 12,99 $ par mois

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Un numéro qui travaille pour vous · Dites-le. L'IA le fait · Le futur de la communication. On le branche pour vous · Des prix clairs, sans contrat · Appelez notre IA. Là, maintenant · Votre numéro en deux étapes · Tout ce qu'un téléphone devrait faire. Dans une app · Un standard téléphonique complet. Sans matériel. Sans technicien · Une IA utile, jamais sans votre accord · Votre numéro, aussi sur l'ordinateur · Vos questions, nos réponses courtes · Accédez à votre compte MIMT. La page présente 7 questions dépliables.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/page.tsx) · [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE077 · Page en français · Messagerie vocale et transcription

Vitrine mimt.ca · `/messagerie-vocale/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Votre propre message d'accueil · Transcription · Partout avec vous · Quand la messagerie prend l'appel · Pour les entreprises · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/voicemail/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/messagerie-vocale/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE078 · Page en français · Numéro de téléphone virtuel canadien

Vitrine mimt.ca · `/numero-virtuel/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Qu'est-ce qu'un numéro virtuel? · À quoi ça sert · Sans numéro aussi · Comment ça fonctionne · Ce qu'il faut savoir avant de choisir · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/virtual-phone-number/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/numero-virtuel/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE079 · Page en français · Numéro de téléphone virtuel à Gatineau (819, 873)

Vitrine mimt.ca · `/numero-virtuel-gatineau/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Les indicatifs de Gatineau · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Gatineau? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/virtual-number-gatineau/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/numero-virtuel-gatineau/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE080 · Page en français · Numéro de téléphone virtuel à Laval (450, 579)

Vitrine mimt.ca · `/numero-virtuel-laval/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Les indicatifs de Laval · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Laval? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/virtual-number-laval/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/numero-virtuel-laval/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE081 · Page en français · Numéro de téléphone virtuel à Montréal (514, 438)

Vitrine mimt.ca · `/numero-virtuel-montreal/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Les indicatifs de Montréal · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Montréal? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/virtual-number-montreal/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/numero-virtuel-montreal/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE082 · Page en français · Numéro de téléphone virtuel à Québec (418, 581)

Vitrine mimt.ca · `/numero-virtuel-quebec/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Les indicatifs de Québec · Comment ça fonctionne · Fait au Québec, en français d'abord · Vous avez déjà un numéro à Québec? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/virtual-number-quebec-city/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/numero-virtuel-quebec/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE083 · Page en français · Numéro de téléphone virtuel à Toronto (416, 647)

Vitrine mimt.ca · `/numero-virtuel-toronto/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Les indicatifs de Toronto · Comment ça fonctionne · Un service canadien, en français et en anglais · Vous avez déjà un numéro à Toronto? · Sur le cellulaire et l'ordinateur · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/virtual-number-toronto/.
- **Limites** — Page régionale informative. Aucune sélection par ville. Le moteur de choix demande uniquement un indicatif canadien de trois chiffres.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/numero-virtuel-toronto/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE084 · Page en français · Plaintes

Vitrine mimt.ca · `/plaintes/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — 1. Écrivez-nous · 2. Demandez une révision · 3. Le CPRST, si nous ne réglons pas votre plainte · Préparer votre dossier · Ce que le CPRST peut traiter · Autres ressources.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/complaints/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/plaintes/page.tsx) · [ComplaintsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComplaintsPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE085 · Page en français · Réceptionniste IA qui répond quand vous ne pouvez pas

Vitrine mimt.ca · `/receptionniste-ia/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Transparent dès la première phrase · Vos consignes, vos heures · Un message clair pour vous · Facultatif et encadré · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /affaires/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/ai-receptionist/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/receptionniste-ia/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE086 · Page en français · Jusqu'à 1 200 points, juste pour bien démarrer

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Faites-les dans l'ordre que vous voulez · Les règles, en clair · Ce que vos points permettent d'obtenir.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/rewards/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/recompenses/page.tsx) · [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE087 · Page en français · Communications privées pour les équipes

Vitrine mimt.ca · `/securise/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Le projet pilote · Participer aux essais.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/secure/.
- **Limites** — Le projet pilote CRYPT4 est présenté comme futur. Aucun espace de clavardage chiffré ni enrôlement sur cette page.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/securise/page.tsx) · [Crypt4Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/Crypt4Page.tsx) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE088 · Page en français · Standard automatique bilingue pour votre entreprise

Vitrine mimt.ca · `/standard-automatique/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Un menu vocal clair · Heures d'ouverture et fériés du Québec · Français d'abord, anglais aussi · Sans appareil à installer · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /affaires/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/auto-attendant/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/standard-automatique/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE089 · Page en français · Téléphonie IP (VoIP) pour les entreprises du Québec

Vitrine mimt.ca · `/telephonie-ip-affaires/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Tout ce qu'un standard fait · Pensé pour le Québec · Votre numéro d'entreprise · Ce qu'il vous faut · Le 9-1-1 en entreprise · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /affaires/#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/business-voip/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/telephonie-ip-affaires/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE090 · Page en français · Textos d'affaires sur votre numéro MIMT

Vitrine mimt.ca · `/textos-affaires/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Un seul numéro pour tout · Photos et images · Sur l'ordinateur aussi · Ce que dit la loi sur les messages commerciaux · Contre les arnaques · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /#numero.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/business-texting/.
- **Limites** — La lecture du contenu public ne confirme pas l’activation des services décrits.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/textos-affaires/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE091 · Page en français · Préparer le transfert de votre numéro

Vitrine mimt.ca · `/transfert-de-numero/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les rubriques suivantes dans la version française — Vérifiez votre facture actuelle · Vérifiez les autres services liés à la ligne · Préparez l’accueil de votre entreprise · Attendez la confirmation · Questions fréquentes · Guides utiles. La page présente 3 questions dépliables. Le bouton principal dirige vers /contact/#ecrire.
- **Conditions et autorisations** — Lecture publique sans compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page fournit un contenu dans la langue demandée. Le sélecteur renvoie à /en/number-porting/.
- **Limites** — Préparation seulement. Le bouton aboutit au formulaire de contact et ne dépose pas une demande de transfert.
- **Sources** — [page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/app/%28fr%29/transfert-de-numero/page.tsx) · [LandingPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/LandingPage.tsx) · [landing.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/landing.ts) · [features.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/features.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE092 · Navigation commune et saut au contenu

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Le lien initial cible le contenu. Le logo revient à l’accueil. Le menu liste forfaits, affaires, communications privées, IA, guides, aide et contact. Le pied indique aussi produits, numéros, soutien, textes légaux, limites 9-1-1, CPRST, application et groupe.
- **Conditions et autorisations** — Ensemble des pages publiques ordinaires. La rubrique des communications privées est réservée à la largeur suffisante dans la navigation de bureau.
- **Chargement** — HTML statique.
- **Vide** — Sans objet.
- **Erreur** — Aucune interception des erreurs des sites tiers.
- **Hors ligne** — Le contenu courant reste lisible. Un autre document exige le réseau sauf cache.
- **Succès** — Le lien actif porte une indication de page courante. Le saut évite les commandes répétitives.
- **Limites** — Les transitions externes dépendent de la disponibilité des sites cibles.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [site.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/site.ts)

## SITE093 · Navigation commune et saut au contenu

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Le lien initial cible le contenu. Le logo revient à l’accueil. Le menu liste forfaits, affaires, communications privées, IA, guides, aide et contact. Le pied indique aussi produits, numéros, soutien, textes légaux, limites 9-1-1, CPRST, application et groupe.
- **Conditions et autorisations** — Ensemble des pages publiques ordinaires. La rubrique des communications privées est réservée à la largeur suffisante dans la navigation de bureau.
- **Chargement** — HTML statique.
- **Vide** — Sans objet.
- **Erreur** — Aucune interception des erreurs des sites tiers.
- **Hors ligne** — Le contenu courant reste lisible. Un autre document exige le réseau sauf cache.
- **Succès** — Le lien actif porte une indication de page courante. Le saut évite les commandes répétitives.
- **Limites** — Les transitions externes dépendent de la disponibilité des sites cibles.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [site.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/site.ts)

## SITE094 · Menu mobile et actions fixes

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Déplier le menu, le refermer avec sa commande ou Échap. Accéder à l’application ou à son installation Web. Après défilement, utiliser les deux raccourcis vers le choix de numéro ou app.mimt.ca.
- **Conditions et autorisations** — Enveloppe commune du site sur téléphone. L’en-tête se compacte après 16 pixels et une ligne indique la progression.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le dépliage reste utilisable sans JavaScript. Le choix de numéro rejoint l’accueil dans la langue active.
- **Limites** — Le lien d’ouverture de l’application quitte la vitrine.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [SiteEffects.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/SiteEffects.tsx) · [home.css](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/styles/home.css)

## SITE095 · Menu mobile et actions fixes

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Déplier le menu, le refermer avec sa commande ou Échap. Accéder à l’application ou à son installation Web. Après défilement, utiliser les deux raccourcis vers le choix de numéro ou app.mimt.ca.
- **Conditions et autorisations** — Enveloppe commune du site sur téléphone. L’en-tête se compacte après 16 pixels et une ligne indique la progression.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le dépliage reste utilisable sans JavaScript. Le choix de numéro rejoint l’accueil dans la langue active.
- **Limites** — Le lien d’ouverture de l’application quitte la vitrine.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [SiteEffects.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/SiteEffects.tsx) · [home.css](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/styles/home.css)

## SITE096 · Passage français ou anglais

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir l’autre langue dans l’en-tête, y compris pour les articles dotés de chemins traduits.
- **Conditions et autorisations** — Liens fr-CA et en-CA générés pour chaque paire de pages.
- **Chargement** — Nouvelle navigation.
- **Vide** — Sans objet.
- **Erreur** — Pas de gestion spécifique d’une langue manquante.
- **Hors ligne** — La traduction est un autre document, non disponible hors connexion de façon garantie.
- **Succès** — Le même sujet s’ouvre dans l’autre langue.
- **Limites** — La navigation suit le chemin de la page. Aucun transfert de brouillon ou de réservation locale prévu.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [site.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/site.ts) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx)

## SITE097 · Passage français ou anglais

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir l’autre langue dans l’en-tête, y compris pour les articles dotés de chemins traduits.
- **Conditions et autorisations** — Liens fr-CA et en-CA générés pour chaque paire de pages.
- **Chargement** — Nouvelle navigation.
- **Vide** — Sans objet.
- **Erreur** — Pas de gestion spécifique d’une langue manquante.
- **Hors ligne** — La traduction est un autre document, non disponible hors connexion de façon garantie.
- **Succès** — Le même sujet s’ouvre dans l’autre langue.
- **Limites** — La navigation suit le chemin de la page. Aucun transfert de brouillon ou de réservation locale prévu.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [site.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/site.ts) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx)

## SITE098 · Bandeau d’offres

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Parcourir recherche par indicatif, annuel au prix de 11 mois, missions de démarrage jusqu’à 1 200 points et parrainage. Passer manuellement à l’offre suivante ou ouvrir le détail.
- **Conditions et autorisations** — Changement toutes les 5 s, suspendu au survol, au focus ou en mouvement réduit. Annuel conditionné à une formule admissible.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le compteur donne la position et le détail dirige vers numéro, forfaits ou récompenses.
- **Limites** — Offres calculées à la compilation. Aucune éligibilité personnelle vérifiée.
- **Sources** — [OfferTicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/OfferTicker.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE099 · Bandeau d’offres

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Parcourir recherche par indicatif, annuel au prix de 11 mois, missions de démarrage jusqu’à 1 200 points et parrainage. Passer manuellement à l’offre suivante ou ouvrir le détail.
- **Conditions et autorisations** — Changement toutes les 5 s, suspendu au survol, au focus ou en mouvement réduit. Annuel conditionné à une formule admissible.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le compteur donne la position et le détail dirige vers numéro, forfaits ou récompenses.
- **Limites** — Offres calculées à la compilation. Aucune éligibilité personnelle vérifiée.
- **Sources** — [OfferTicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/OfferTicker.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE100 · Promotion automatique sur ordinateur

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Proposition annuelle ou missions, avec liens vers choix du numéro et récompenses. Fermer par croix, Échap ou arrière-plan. Le focus reste dans la boîte puis revient au contrôle précédent.
- **Conditions et autorisations** — Pointeur précis et largeur d’au moins 900 px. Après 20 s ou sortie par le haut, au plus une fois par 7 jours. Exclut à propos, 9-1-1, confidentialité, conditions, plaintes, accessibilité, contact et communications privées.
- **Chargement** — Délai ou sortie par le haut.
- **Vide** — Si la proposition est exclue, la page reste inchangée.
- **Erreur** — Stockage bloqué, pas de promotion automatique.
- **Hors ligne** — Affichage local, navigation vers les autres pages sous réserve de réseau.
- **Succès** — Affiche une proposition locale si aucun formulaire actif, choix de numéro actif, dialogue, réservation ou opération occupée ne l’empêche.
- **Limites** — Un obstacle au premier déclenchement annule la tentative pour cette visite.
- **Sources** — [PromoModal.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PromoModal.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts) · [download-prompt.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/download-prompt.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE101 · Promotion automatique sur ordinateur

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Proposition annuelle ou missions, avec liens vers choix du numéro et récompenses. Fermer par croix, Échap ou arrière-plan. Le focus reste dans la boîte puis revient au contrôle précédent.
- **Conditions et autorisations** — Pointeur précis et largeur d’au moins 900 px. Après 20 s ou sortie par le haut, au plus une fois par 7 jours. Exclut à propos, 9-1-1, confidentialité, conditions, plaintes, accessibilité, contact et communications privées.
- **Chargement** — Délai ou sortie par le haut.
- **Vide** — Si la proposition est exclue, la page reste inchangée.
- **Erreur** — Stockage bloqué, pas de promotion automatique.
- **Hors ligne** — Affichage local, navigation vers les autres pages sous réserve de réseau.
- **Succès** — Affiche une proposition locale si aucun formulaire actif, choix de numéro actif, dialogue, réservation ou opération occupée ne l’empêche.
- **Limites** — Un obstacle au premier déclenchement annule la tentative pour cette visite.
- **Sources** — [PromoModal.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PromoModal.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts) · [download-prompt.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/download-prompt.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE102 · Promotion sur téléphone

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher un volet inférieur et proposer les mêmes parcours de numéro ou de récompenses. Fermer avec la commande de fermeture ou Échap.
- **Conditions et autorisations** — Après au moins 50 % du parcours de défilement, largeur sous 900 px ou pointeur non précis, avec les mêmes exclusions et la limite de sept jours.
- **Chargement** — Attend le défilement.
- **Vide** — Sans présentation si la page ne défile pas.
- **Erreur** — Le stockage indisponible désactive la proposition.
- **Hors ligne** — Volet local, liens soumis au réseau.
- **Succès** — Le visiteur peut poursuivre sa lecture ou ouvrir l’offre.
- **Limites** — Une page sans défilement ne déclenche pas ce volet.
- **Sources** — [PromoModal.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PromoModal.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts) · [download-prompt.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/download-prompt.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE103 · Promotion sur téléphone

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Afficher un volet inférieur et proposer les mêmes parcours de numéro ou de récompenses. Fermer avec la commande de fermeture ou Échap.
- **Conditions et autorisations** — Après au moins 50 % du parcours de défilement, largeur sous 900 px ou pointeur non précis, avec les mêmes exclusions et la limite de sept jours.
- **Chargement** — Attend le défilement.
- **Vide** — Sans présentation si la page ne défile pas.
- **Erreur** — Le stockage indisponible désactive la proposition.
- **Hors ligne** — Volet local, liens soumis au réseau.
- **Succès** — Le visiteur peut poursuivre sa lecture ou ouvrir l’offre.
- **Limites** — Une page sans défilement ne déclenche pas ce volet.
- **Sources** — [PromoModal.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PromoModal.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts) · [download-prompt.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/download-prompt.ts) · [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx)

## SITE104 · Choix des témoins

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — À la première visite, ouvrir la politique ou accepter ou refuser le stockage publicitaire, le suivi de mesure et la personnalisation. Gérer les témoins du pied de page rouvre le choix.
- **Conditions et autorisations** — Choix initial refusé. Préférences relues dans le stockage du navigateur. Consent Mode prévoit une attente de 500 ms.
- **Chargement** — Lecture au chargement.
- **Vide** — Choix manquant ou invalide, les deux boutons paraissent.
- **Erreur** — Si le stockage échoue, choix limité à la page et nouvelle demande à la visite suivante.
- **Hors ligne** — Le choix local fonctionne après chargement. Aucune garantie de transmission aux tiers.
- **Succès** — Le réglage s’applique puis le bandeau disparaît.
- **Limites** — L’attribution de lien affilié utilise un mécanisme distinct du consentement aux publicités.
- **Sources** — [ConsentBanner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/ConsentBanner.tsx) · [consent.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/consent.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts) · [root-layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/root-layout.tsx)

## SITE105 · Choix des témoins

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — À la première visite, ouvrir la politique ou accepter ou refuser le stockage publicitaire, le suivi de mesure et la personnalisation. Gérer les témoins du pied de page rouvre le choix.
- **Conditions et autorisations** — Choix initial refusé. Préférences relues dans le stockage du navigateur. Consent Mode prévoit une attente de 500 ms.
- **Chargement** — Lecture au chargement.
- **Vide** — Choix manquant ou invalide, les deux boutons paraissent.
- **Erreur** — Si le stockage échoue, choix limité à la page et nouvelle demande à la visite suivante.
- **Hors ligne** — Le choix local fonctionne après chargement. Aucune garantie de transmission aux tiers.
- **Succès** — Le réglage s’applique puis le bandeau disparaît.
- **Limites** — L’attribution de lien affilié utilise un mécanisme distinct du consentement aux publicités.
- **Sources** — [ConsentBanner.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/ConsentBanner.tsx) · [consent.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/consent.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts) · [root-layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/root-layout.tsx)

## SITE106 · Chargement des balises Google

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Une acceptation autorise le chargement conditionnel d’AdSense, GA4 et Google Ads. Un refus modifie les indicateurs de consentement et de personnalisation.
- **Conditions et autorisations** — Identifiants publics valides présents lors de la compilation. Aucun droit déduit d’un simple affichage.
- **Chargement** — Chargement asynchrone après accord.
- **Vide** — Sans identifiant, service concerné absent.
- **Erreur** — Identifiant invalide ignoré. Pas d’alerte de chargement de balise.
- **Hors ligne** — Impossible de joindre les réseaux de mesure hors connexion.
- **Succès** — Les balises configurées sont demandées une seule fois par page après accord.
- **Limites** — Révoquer met à jour les indicateurs. Le code ne décharge pas les scripts déjà présents.
- **Sources** — [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts) · [consent.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/consent.ts) · [root-layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/root-layout.tsx)

## SITE107 · Chargement des balises Google

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Une acceptation autorise le chargement conditionnel d’AdSense, GA4 et Google Ads. Un refus modifie les indicateurs de consentement et de personnalisation.
- **Conditions et autorisations** — Identifiants publics valides présents lors de la compilation. Aucun droit déduit d’un simple affichage.
- **Chargement** — Chargement asynchrone après accord.
- **Vide** — Sans identifiant, service concerné absent.
- **Erreur** — Identifiant invalide ignoré. Pas d’alerte de chargement de balise.
- **Hors ligne** — Impossible de joindre les réseaux de mesure hors connexion.
- **Succès** — Les balises configurées sont demandées une seule fois par page après accord.
- **Limites** — Révoquer met à jour les indicateurs. Le code ne décharge pas les scripts déjà présents.
- **Sources** — [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts) · [consent.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/consent.ts) · [root-layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/root-layout.tsx)

## SITE108 · Invitation de l’assistant

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Un court rappel apparaît après 8 s. L’ouvrir, le masquer ou utiliser le bouton flottant. Échap ferme le panneau.
- **Conditions et autorisations** — Une fois par session si le stockage de session est disponible.
- **Chargement** — Délai de 8 s pour le rappel.
- **Vide** — Panneau fermé par défaut.
- **Erreur** — Échec de persistance ignoré. Le rappel peut revenir.
- **Hors ligne** — Raccourcis visibles localement après chargement, navigation sous réserve du réseau.
- **Succès** — Six destinations sont proposées, démonstration du pilote, essai vocal, choix de numéro, comparaison de forfaits, récompenses, FAQ, et un bouton de partage.
- **Limites** — Le panneau contient des raccourcis. Aucun message n’y est transmis à une IA.
- **Sources** — [AiLauncher.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiLauncher.tsx)

## SITE109 · Invitation de l’assistant

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Un court rappel apparaît après 8 s. L’ouvrir, le masquer ou utiliser le bouton flottant. Échap ferme le panneau.
- **Conditions et autorisations** — Une fois par session si le stockage de session est disponible.
- **Chargement** — Délai de 8 s pour le rappel.
- **Vide** — Panneau fermé par défaut.
- **Erreur** — Échec de persistance ignoré. Le rappel peut revenir.
- **Hors ligne** — Raccourcis visibles localement après chargement, navigation sous réserve du réseau.
- **Succès** — Six destinations sont proposées, démonstration du pilote, essai vocal, choix de numéro, comparaison de forfaits, récompenses, FAQ, et un bouton de partage.
- **Limites** — Le panneau contient des raccourcis. Aucun message n’y est transmis à une IA.
- **Sources** — [AiLauncher.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiLauncher.tsx)

## SITE110 · Partager le lien du site

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Depuis le panneau ou la page des missions, demander le partage système du lien d’accueil localisé. Si le partage n’est pas disponible, tenter la copie dans le presse-papiers.
- **Conditions et autorisations** — Le navigateur contrôle les autorisations. Aucun point pour le partage.
- **Chargement** — Attente de la commande système.
- **Vide** — Aucun retour textuel après partage natif réussi.
- **Erreur** — Le lien est affiché en clair en cas d’échec ou d’annulation.
- **Hors ligne** — La copie peut fonctionner localement. Un envoi dépend du service choisi.
- **Succès** — Ouverture du partage ou confirmation de copie.
- **Limites** — Le lien public n’est pas une invitation nominative. Aucun partage exécuté pendant l’audit.
- **Sources** — [ShareButton.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/ShareButton.tsx) · [AiLauncher.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiLauncher.tsx) · [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx)

## SITE111 · Partager le lien du site

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Depuis le panneau ou la page des missions, demander le partage système du lien d’accueil localisé. Si le partage n’est pas disponible, tenter la copie dans le presse-papiers.
- **Conditions et autorisations** — Le navigateur contrôle les autorisations. Aucun point pour le partage.
- **Chargement** — Attente de la commande système.
- **Vide** — Aucun retour textuel après partage natif réussi.
- **Erreur** — Le lien est affiché en clair en cas d’échec ou d’annulation.
- **Hors ligne** — La copie peut fonctionner localement. Un envoi dépend du service choisi.
- **Succès** — Ouverture du partage ou confirmation de copie.
- **Limites** — Le lien public n’est pas une invitation nominative. Aucun partage exécuté pendant l’audit.
- **Sources** — [ShareButton.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/ShareButton.tsx) · [AiLauncher.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiLauncher.tsx) · [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx)

## SITE112 · Ouverture de l’aide à l’installation

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Activer le lien d’installation. La boîte explique le navigateur et ouvre app.mimt.ca. Croix, clic extérieur ou Échap ferment. Les tabulations restent dans le dialogue.
- **Conditions et autorisations** — Lien repéré par data-download, déclenchement automatique désactivé dans la structure commune.
- **Chargement** — À la demande.
- **Vide** — Fermée par défaut.
- **Erreur** — En l’absence de JavaScript, le lien normal pointe sur la page de l’application Web.
- **Hors ligne** — Les instructions chargées restent lisibles. L’ouverture de l’application demande le réseau.
- **Succès** — Les explications et le formulaire de demande d’avis sont présentés. Le focus revient au déclencheur.
- **Limites** — Cette boîte ne livre ni APK ni publication sur un magasin.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx)

## SITE113 · Ouverture de l’aide à l’installation

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Activer le lien d’installation. La boîte explique le navigateur et ouvre app.mimt.ca. Croix, clic extérieur ou Échap ferment. Les tabulations restent dans le dialogue.
- **Conditions et autorisations** — Lien repéré par data-download, déclenchement automatique désactivé dans la structure commune.
- **Chargement** — À la demande.
- **Vide** — Fermée par défaut.
- **Erreur** — En l’absence de JavaScript, le lien normal pointe sur la page de l’application Web.
- **Hors ligne** — Les instructions chargées restent lisibles. L’ouverture de l’application demande le réseau.
- **Succès** — Les explications et le formulaire de demande d’avis sont présentés. Le focus revient au déclencheur.
- **Limites** — Cette boîte ne livre ni APK ni publication sur un magasin.
- **Sources** — [Shell.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Shell.tsx) · [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx)

## SITE114 · Installation Web sur iPhone

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir l’application dans Safari, utiliser Partager puis Sur l’écran d’accueil.
- **Conditions et autorisations** — Action manuelle du navigateur sur iPhone.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une instruction d’ajout à l’accueil est visible.
- **Limites** — Aucune vérification par la vitrine de l’installation ou des notifications.
- **Sources** — [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx) · [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx)

## SITE115 · Installation Web sur iPhone

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir l’application dans Safari, utiliser Partager puis Sur l’écran d’accueil.
- **Conditions et autorisations** — Action manuelle du navigateur sur iPhone.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une instruction d’ajout à l’accueil est visible.
- **Limites** — Aucune vérification par la vitrine de l’installation ou des notifications.
- **Sources** — [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx) · [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx)

## SITE116 · Installation Web sur Android

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir l’application dans Chrome, utiliser le menu à trois points puis Installer l’application.
- **Conditions et autorisations** — Le navigateur doit proposer cette action.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La vitrine explique le raccourci et dirige vers l’application Web.
- **Limites** — Aucun téléchargement natif ni magasin sélectionné par ce bouton.
- **Sources** — [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx) · [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx)

## SITE117 · Installation Web sur Android

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir l’application dans Chrome, utiliser le menu à trois points puis Installer l’application.
- **Conditions et autorisations** — Le navigateur doit proposer cette action.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La vitrine explique le raccourci et dirige vers l’application Web.
- **Limites** — Aucun téléchargement natif ni magasin sélectionné par ce bouton.
- **Sources** — [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx) · [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx)

## SITE118 · Attribution par lien affilié

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — À l’arrivée avec un paramètre aff valide, garder le premier code et sa date. Les liens de l’application peuvent reprendre le code et la réservation inclut le premier contact.
- **Conditions et autorisations** — Fenêtre de 60 jours, premier contact valide prioritaire, sans écrasement d’un paramètre déjà présent.
- **Chargement** — Lecture locale à l’ouverture.
- **Vide** — Lien sans attribution, navigation normale.
- **Erreur** — Stockage inaccessible ou date invalide, aucune garantie de conservation.
- **Hors ligne** — Traitement local. Transmission à la réservation ou à l’ouverture en ligne.
- **Succès** — L’application peut reprendre l’attribution. La décision de commission reste au serveur.
- **Limites** — La préférence dépend de ce navigateur et de son stockage. Pas de confirmation de commission ici.
- **Sources** — [SiteEffects.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/SiteEffects.tsx) · [affiliate-link.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/affiliate-link.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx)

## SITE119 · Attribution par lien affilié

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — À l’arrivée avec un paramètre aff valide, garder le premier code et sa date. Les liens de l’application peuvent reprendre le code et la réservation inclut le premier contact.
- **Conditions et autorisations** — Fenêtre de 60 jours, premier contact valide prioritaire, sans écrasement d’un paramètre déjà présent.
- **Chargement** — Lecture locale à l’ouverture.
- **Vide** — Lien sans attribution, navigation normale.
- **Erreur** — Stockage inaccessible ou date invalide, aucune garantie de conservation.
- **Hors ligne** — Traitement local. Transmission à la réservation ou à l’ouverture en ligne.
- **Succès** — L’application peut reprendre l’attribution. La décision de commission reste au serveur.
- **Limites** — La préférence dépend de ce navigateur et de son stockage. Pas de confirmation de commission ici.
- **Sources** — [SiteEffects.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/SiteEffects.tsx) · [affiliate-link.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/affiliate-link.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx)

## SITE120 · Animations de page

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Défilement, apparition des sections, compteurs, effets de pression et d’inclinaison accompagnent la lecture.
- **Conditions et autorisations** — Les effets respectent la préférence de réduction des mouvements et les capacités du navigateur.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les contenus restent visibles lorsque le mouvement est réduit.
- **Limites** — Éléments décoratifs sans effet sur les abonnements.
- **Sources** — [SiteEffects.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/SiteEffects.tsx) · [root-layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/root-layout.tsx)

## SITE121 · Animations de page

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Défilement, apparition des sections, compteurs, effets de pression et d’inclinaison accompagnent la lecture.
- **Conditions et autorisations** — Les effets respectent la préférence de réduction des mouvements et les capacités du navigateur.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les contenus restent visibles lorsque le mouvement est réduit.
- **Limites** — Éléments décoratifs sans effet sur les abonnements.
- **Sources** — [SiteEffects.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/SiteEffects.tsx) · [root-layout.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/root-layout.tsx)

## SITE122 · Carrousel de fonctions

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Balayer, cliquer sur les repères, précédent, suivant ou utiliser les flèches gauche et droite. Suivre les liens proposés. Arrêter ou reprendre le défilement.
- **Conditions et autorisations** — Rotation de 5 s, suspendue au survol, au focus et si le document est masqué. Commande automatique cachée en mouvement réduit.
- **Chargement** — Les diapositives sont déjà dans le HTML.
- **Vide** — Aucun état prévu pour une liste vide.
- **Erreur** — Pas d’erreur d’API, contenu local.
- **Hors ligne** — Le parcours local des cartes reste possible après chargement.
- **Succès** — La diapositive active est annoncée avec sa position. Les flèches bouclent aux extrémités.
- **Limites** — Démonstration des fonctions. Pas d’accès au compte sur le carrousel.
- **Sources** — [FeatureCarousel.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FeatureCarousel.tsx) · [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx)

## SITE123 · Carrousel de fonctions

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Balayer, cliquer sur les repères, précédent, suivant ou utiliser les flèches gauche et droite. Suivre les liens proposés. Arrêter ou reprendre le défilement.
- **Conditions et autorisations** — Rotation de 5 s, suspendue au survol, au focus et si le document est masqué. Commande automatique cachée en mouvement réduit.
- **Chargement** — Les diapositives sont déjà dans le HTML.
- **Vide** — Aucun état prévu pour une liste vide.
- **Erreur** — Pas d’erreur d’API, contenu local.
- **Hors ligne** — Le parcours local des cartes reste possible après chargement.
- **Succès** — La diapositive active est annoncée avec sa position. Les flèches bouclent aux extrémités.
- **Limites** — Démonstration des fonctions. Pas d’accès au compte sur le carrousel.
- **Sources** — [FeatureCarousel.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FeatureCarousel.tsx) · [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx)

## SITE124 · Chronologie technologique

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les jalons de 2026 à 2030 sur numéro dans le nuage, accueil IA, évolution du 9-1-1, identité, traduction et agents.
- **Conditions et autorisations** — Les vignettes distinguent état annoncé, démarrage, évolution officielle et prédictions.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les années et les statuts sont affichés.
- **Limites** — Une projection ne constitue pas une offre disponible. Les éléments présentés comme actuels demandent une validation séparée.
- **Sources** — [FutureSection.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FutureSection.tsx) · [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx)

## SITE125 · Chronologie technologique

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les jalons de 2026 à 2030 sur numéro dans le nuage, accueil IA, évolution du 9-1-1, identité, traduction et agents.
- **Conditions et autorisations** — Les vignettes distinguent état annoncé, démarrage, évolution officielle et prédictions.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les années et les statuts sont affichés.
- **Limites** — Une projection ne constitue pas une offre disponible. Les éléments présentés comme actuels demandent une validation séparée.
- **Sources** — [FutureSection.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FutureSection.tsx) · [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx)

## SITE126 · FAQ par thème

Vitrine mimt.ca · `/aide/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre les liens général, mobile, affaires, IA, droit et guides. Ouvrir ou fermer chaque question par son titre puis consulter le lien associé.
- **Conditions et autorisations** — Éléments HTML details et summary, utilisables au clavier sans JavaScript. Réutilisés dans les pages de produits et de contact.
- **Chargement** — Questions préchargées.
- **Vide** — Réponses repliées initialement.
- **Erreur** — Aucun traitement d’erreur distinct.
- **Hors ligne** — Les réponses chargées fonctionnent sans réseau.
- **Succès** — Réponse visible dans la page. Les questions disposent d’une ancre.
- **Limites** — Aucune recherche personnalisée ni consultation de dossier.
- **Sources** — [HelpPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HelpPage.tsx) · [FaqList.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FaqList.tsx) · [faq.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/faq.ts)

## SITE127 · FAQ par thème

Vitrine mimt.ca · `/en/help/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre les liens général, mobile, affaires, IA, droit et guides. Ouvrir ou fermer chaque question par son titre puis consulter le lien associé.
- **Conditions et autorisations** — Éléments HTML details et summary, utilisables au clavier sans JavaScript. Réutilisés dans les pages de produits et de contact.
- **Chargement** — Questions préchargées.
- **Vide** — Réponses repliées initialement.
- **Erreur** — Aucun traitement d’erreur distinct.
- **Hors ligne** — Les réponses chargées fonctionnent sans réseau.
- **Succès** — Réponse visible dans la page. Les questions disposent d’une ancre.
- **Limites** — Aucune recherche personnalisée ni consultation de dossier.
- **Sources** — [HelpPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HelpPage.tsx) · [FaqList.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FaqList.tsx) · [faq.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/faq.ts)

## SITE128 · Parcourir les guides

Vitrine mimt.ca · `/guides/` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un article, consulter ses sections et ses références, puis revenir au sommaire ou suivre un article connexe.
- **Conditions et autorisations** — Onze articles par langue. Chemins produits lors de la compilation.
- **Chargement** — Navigation HTML.
- **Vide** — Aucune liste vide attendue.
- **Erreur** — Article inconnu, page 404.
- **Hors ligne** — Le chargement de chaque autre document dépend du réseau.
- **Succès** — La langue de lecture est conservée et l’autre version est accessible.
- **Limites** — Les références externes et leurs éventuelles modifications restent hors du site.
- **Sources** — [GuidesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidesPage.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts)

## SITE129 · Parcourir les guides

Vitrine mimt.ca · `/en/guides/` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un article, consulter ses sections et ses références, puis revenir au sommaire ou suivre un article connexe.
- **Conditions et autorisations** — Onze articles par langue. Chemins produits lors de la compilation.
- **Chargement** — Navigation HTML.
- **Vide** — Aucune liste vide attendue.
- **Erreur** — Article inconnu, page 404.
- **Hors ligne** — Le chargement de chaque autre document dépend du réseau.
- **Succès** — La langue de lecture est conservée et l’autre version est accessible.
- **Limites** — Les références externes et leurs éventuelles modifications restent hors du site.
- **Sources** — [GuidesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidesPage.tsx) · [GuidePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/GuidePage.tsx) · [guides.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/guides.ts)

## SITE130 · Comparaison commerciale publique

Vitrine mimt.ca · `/comparer/` · **Implémenté, non prouvé en production**

- **Parcours** — Atteindre la grille, les six services, les sources ouvertes dans un nouvel onglet, l’estimateur de budget, les fonctions manquantes et le choix du numéro.
- **Conditions et autorisations** — Les données de comparaison sont intégrées au site lors de la compilation.
- **Chargement** — Contenu statique.
- **Vide** — Sans objet.
- **Erreur** — Pas de repli en cas de lien tiers indisponible.
- **Hors ligne** — La grille déjà chargée est lisible. Les sources exigent une connexion.
- **Succès** — Consultation de TextPlus, Phone2, TextNow, Fongo Works, Fongo Mobile et RingCentral RingEX Canada.
- **Limites** — Aucun recalcul des prix tiers en temps réel et aucune garantie de parité.
- **Sources** — [ComparePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComparePage.tsx) · [rivals.json](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/content/rivals.json)

## SITE131 · Comparaison commerciale publique

Vitrine mimt.ca · `/en/compare/` · **Implémenté, non prouvé en production**

- **Parcours** — Atteindre la grille, les six services, les sources ouvertes dans un nouvel onglet, l’estimateur de budget, les fonctions manquantes et le choix du numéro.
- **Conditions et autorisations** — Les données de comparaison sont intégrées au site lors de la compilation.
- **Chargement** — Contenu statique.
- **Vide** — Sans objet.
- **Erreur** — Pas de repli en cas de lien tiers indisponible.
- **Hors ligne** — La grille déjà chargée est lisible. Les sources exigent une connexion.
- **Succès** — Consultation de TextPlus, Phone2, TextNow, Fongo Works, Fongo Mobile et RingCentral RingEX Canada.
- **Limites** — Aucun recalcul des prix tiers en temps réel et aucune garantie de parité.
- **Sources** — [ComparePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComparePage.tsx) · [rivals.json](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/content/rivals.json)

## SITE132 · Saisie exacte d’un indicatif

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Taper un indicatif régional canadien dans le champ numérique, utiliser Entrée, Chercher ou attendre le départ automatique. Une modification annule la demande précédente.
- **Conditions et autorisations** — Exactement trois chiffres canadiens pris en charge. Les villes, numéros complets et chaînes mixtes sont refusés en entier.
- **Chargement** — Attente de 350 ms à la frappe. Pas de délai au clic.
- **Vide** — Saisie vide ou incomplète, pas de recherche automatique.
- **Erreur** — Code inconnu, texte mixte ou soumission incomplète, exemple 514 et indication d’erreur associée au champ.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Après 350 ms sur un code valide, la recherche part pour ce seul indicatif.
- **Limites** — Les pages régionales du site restent informatives. Aucun nom de ville n’est interprété dans le sélecteur.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE133 · Saisie exacte d’un indicatif

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Taper un indicatif régional canadien dans le champ numérique, utiliser Entrée, Chercher ou attendre le départ automatique. Une modification annule la demande précédente.
- **Conditions et autorisations** — Exactement trois chiffres canadiens pris en charge. Les villes, numéros complets et chaînes mixtes sont refusés en entier.
- **Chargement** — Attente de 350 ms à la frappe. Pas de délai au clic.
- **Vide** — Saisie vide ou incomplète, pas de recherche automatique.
- **Erreur** — Code inconnu, texte mixte ou soumission incomplète, exemple 514 et indication d’erreur associée au champ.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Après 350 ms sur un code valide, la recherche part pour ce seul indicatif.
- **Limites** — Les pages régionales du site restent informatives. Aucun nom de ville n’est interprété dans le sélecteur.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE134 · Saisie exacte d’un indicatif

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Taper un indicatif régional canadien dans le champ numérique, utiliser Entrée, Chercher ou attendre le départ automatique. Une modification annule la demande précédente.
- **Conditions et autorisations** — Exactement trois chiffres canadiens pris en charge. Les villes, numéros complets et chaînes mixtes sont refusés en entier.
- **Chargement** — Attente de 350 ms à la frappe. Pas de délai au clic.
- **Vide** — Saisie vide ou incomplète, pas de recherche automatique.
- **Erreur** — Code inconnu, texte mixte ou soumission incomplète, exemple 514 et indication d’erreur associée au champ.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Après 350 ms sur un code valide, la recherche part pour ce seul indicatif.
- **Limites** — Les pages régionales du site restent informatives. Aucun nom de ville n’est interprété dans le sélecteur.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE135 · Saisie exacte d’un indicatif

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Taper un indicatif régional canadien dans le champ numérique, utiliser Entrée, Chercher ou attendre le départ automatique. Une modification annule la demande précédente.
- **Conditions et autorisations** — Exactement trois chiffres canadiens pris en charge. Les villes, numéros complets et chaînes mixtes sont refusés en entier.
- **Chargement** — Attente de 350 ms à la frappe. Pas de délai au clic.
- **Vide** — Saisie vide ou incomplète, pas de recherche automatique.
- **Erreur** — Code inconnu, texte mixte ou soumission incomplète, exemple 514 et indication d’erreur associée au champ.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Après 350 ms sur un code valide, la recherche part pour ce seul indicatif.
- **Limites** — Les pages régionales du site restent informatives. Aucun nom de ville n’est interprété dans le sélecteur.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE136 · Suggestions d’indicatifs

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir une pastille ou saisir un ou deux chiffres pour affiner les choix.
- **Conditions et autorisations** — Par défaut 514, 438, 450, 418, 819 et 416. Au plus six suggestions ordonnées après saisie partielle.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun préfixe correspondant, aucune pastille.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le clic remplit le champ et lance une recherche unique.
- **Limites** — Les suggestions n’indiquent pas les stocks disponibles.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE137 · Suggestions d’indicatifs

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir une pastille ou saisir un ou deux chiffres pour affiner les choix.
- **Conditions et autorisations** — Par défaut 514, 438, 450, 418, 819 et 416. Au plus six suggestions ordonnées après saisie partielle.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun préfixe correspondant, aucune pastille.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le clic remplit le champ et lance une recherche unique.
- **Limites** — Les suggestions n’indiquent pas les stocks disponibles.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE138 · Suggestions d’indicatifs

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir une pastille ou saisir un ou deux chiffres pour affiner les choix.
- **Conditions et autorisations** — Par défaut 514, 438, 450, 418, 819 et 416. Au plus six suggestions ordonnées après saisie partielle.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun préfixe correspondant, aucune pastille.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le clic remplit le champ et lance une recherche unique.
- **Limites** — Les suggestions n’indiquent pas les stocks disponibles.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE139 · Suggestions d’indicatifs

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir une pastille ou saisir un ou deux chiffres pour affiner les choix.
- **Conditions et autorisations** — Par défaut 514, 438, 450, 418, 819 et 416. Au plus six suggestions ordonnées après saisie partielle.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun préfixe correspondant, aucune pastille.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le clic remplit le champ et lance une recherche unique.
- **Limites** — Les suggestions n’indiquent pas les stocks disponibles.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE140 · Recherche de numéros disponibles

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les résultats de GET /v1/public/numbers/search?areaCode=514 pour 514 ou du même chemin avec le code demandé. Seule la réponse active est utilisée.
- **Conditions et autorisations** — 20 recherches par 60 s par IP. Cache opérateur de 60 s. Requête avec délai de 15 s et redirections refusées.
- **Chargement** — Recherche en cours avec indicatif. Entrée supplémentaire après départ automatique dédoublée pendant la requête ou une seconde.
- **Vide** — Message d’absence de numéro et invitation à choisir un autre indicatif.
- **Erreur** — Code invalide, fréquence dépassée, service non configuré ou requête en échec ont des messages distincts. Une réponse de repli, un autre indicatif ou une ligne mal formée invalide le résultat.
- **Hors ligne** — Message de service indisponible. Aucun numéro inventé. Sans JavaScript, lien vers app.mimt.ca/numero.
- **Succès** — Le nombre de résultats distincts est annoncé. Chaque ligne formatée offre Réserver.
- **Limites** — Le catalogue public peut évoluer entre la recherche et la réservation.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE141 · Recherche de numéros disponibles

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les résultats de GET /v1/public/numbers/search?areaCode=514 pour 514 ou du même chemin avec le code demandé. Seule la réponse active est utilisée.
- **Conditions et autorisations** — 20 recherches par 60 s par IP. Cache opérateur de 60 s. Requête avec délai de 15 s et redirections refusées.
- **Chargement** — Recherche en cours avec indicatif. Entrée supplémentaire après départ automatique dédoublée pendant la requête ou une seconde.
- **Vide** — Message d’absence de numéro et invitation à choisir un autre indicatif.
- **Erreur** — Code invalide, fréquence dépassée, service non configuré ou requête en échec ont des messages distincts. Une réponse de repli, un autre indicatif ou une ligne mal formée invalide le résultat.
- **Hors ligne** — Message de service indisponible. Aucun numéro inventé. Sans JavaScript, lien vers app.mimt.ca/numero.
- **Succès** — Le nombre de résultats distincts est annoncé. Chaque ligne formatée offre Réserver.
- **Limites** — Le catalogue public peut évoluer entre la recherche et la réservation.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE142 · Recherche de numéros disponibles

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les résultats de GET /v1/public/numbers/search?areaCode=514 pour 514 ou du même chemin avec le code demandé. Seule la réponse active est utilisée.
- **Conditions et autorisations** — 20 recherches par 60 s par IP. Cache opérateur de 60 s. Requête avec délai de 15 s et redirections refusées.
- **Chargement** — Recherche en cours avec indicatif. Entrée supplémentaire après départ automatique dédoublée pendant la requête ou une seconde.
- **Vide** — Message d’absence de numéro et invitation à choisir un autre indicatif.
- **Erreur** — Code invalide, fréquence dépassée, service non configuré ou requête en échec ont des messages distincts. Une réponse de repli, un autre indicatif ou une ligne mal formée invalide le résultat.
- **Hors ligne** — Message de service indisponible. Aucun numéro inventé. Sans JavaScript, lien vers app.mimt.ca/numero.
- **Succès** — Le nombre de résultats distincts est annoncé. Chaque ligne formatée offre Réserver.
- **Limites** — Le catalogue public peut évoluer entre la recherche et la réservation.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE143 · Recherche de numéros disponibles

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les résultats de GET /v1/public/numbers/search?areaCode=514 pour 514 ou du même chemin avec le code demandé. Seule la réponse active est utilisée.
- **Conditions et autorisations** — 20 recherches par 60 s par IP. Cache opérateur de 60 s. Requête avec délai de 15 s et redirections refusées.
- **Chargement** — Recherche en cours avec indicatif. Entrée supplémentaire après départ automatique dédoublée pendant la requête ou une seconde.
- **Vide** — Message d’absence de numéro et invitation à choisir un autre indicatif.
- **Erreur** — Code invalide, fréquence dépassée, service non configuré ou requête en échec ont des messages distincts. Une réponse de repli, un autre indicatif ou une ligne mal formée invalide le résultat.
- **Hors ligne** — Message de service indisponible. Aucun numéro inventé. Sans JavaScript, lien vers app.mimt.ca/numero.
- **Succès** — Le nombre de résultats distincts est annoncé. Chaque ligne formatée offre Réserver.
- **Limites** — Le catalogue public peut évoluer entre la recherche et la réservation.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE144 · Repères de mémorisation

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le badge éventuel sur les quatre derniers chiffres.
- **Conditions et autorisations** — Priorité aux quatre chiffres identiques, fin 000, suite croissante ou décroissante, fin 00, répétition de motif, triple, paire doublée puis palindrome.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun motif, pas de badge.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une explication locale est affichée pour les motifs reconnus.
- **Limites** — Aucune tarification particulière ni priorité de réservation déduite.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE145 · Repères de mémorisation

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le badge éventuel sur les quatre derniers chiffres.
- **Conditions et autorisations** — Priorité aux quatre chiffres identiques, fin 000, suite croissante ou décroissante, fin 00, répétition de motif, triple, paire doublée puis palindrome.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun motif, pas de badge.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une explication locale est affichée pour les motifs reconnus.
- **Limites** — Aucune tarification particulière ni priorité de réservation déduite.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE146 · Repères de mémorisation

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le badge éventuel sur les quatre derniers chiffres.
- **Conditions et autorisations** — Priorité aux quatre chiffres identiques, fin 000, suite croissante ou décroissante, fin 00, répétition de motif, triple, paire doublée puis palindrome.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun motif, pas de badge.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une explication locale est affichée pour les motifs reconnus.
- **Limites** — Aucune tarification particulière ni priorité de réservation déduite.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE147 · Repères de mémorisation

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le badge éventuel sur les quatre derniers chiffres.
- **Conditions et autorisations** — Priorité aux quatre chiffres identiques, fin 000, suite croissante ou décroissante, fin 00, répétition de motif, triple, paire doublée puis palindrome.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun motif, pas de badge.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une explication locale est affichée pour les motifs reconnus.
- **Limites** — Aucune tarification particulière ni priorité de réservation déduite.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE148 · Réservation du numéro choisi

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Cliquer une fois sur un résultat courant pour envoyer POST /v1/public/numbers/holds avec la ligne choisie et, si présent, le premier contact affilié.
- **Conditions et autorisations** — Réservation de 10 min chez MIMT. Limites par IP de 5 en 600 s et 20 en 24 h. Une réservation encore au stade de choix pour cette IP est libérée avant la nouvelle.
- **Chargement** — Commande marquée par des points, saisie, pastilles et autres choix désactivés. Délai de 15 s.
- **Vide** — Impossible sans résultat valide pour le code actif.
- **Erreur** — Numéro pris, limite ou indisponibilité signalés. Une réponse incomplète demande de relancer la recherche.
- **Hors ligne** — Réservation non confirmée. Relancer la recherche à la reconnexion.
- **Succès** — La confirmation exige HTTP 201, état réservé, ligne exacte, identifiant, jeton et échéance future.
- **Limites** — La réservation est provisoire. Elle ne déclenche ni activation ni paiement. Une IP partagée peut affecter deux visiteurs.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE149 · Réservation du numéro choisi

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Cliquer une fois sur un résultat courant pour envoyer POST /v1/public/numbers/holds avec la ligne choisie et, si présent, le premier contact affilié.
- **Conditions et autorisations** — Réservation de 10 min chez MIMT. Limites par IP de 5 en 600 s et 20 en 24 h. Une réservation encore au stade de choix pour cette IP est libérée avant la nouvelle.
- **Chargement** — Commande marquée par des points, saisie, pastilles et autres choix désactivés. Délai de 15 s.
- **Vide** — Impossible sans résultat valide pour le code actif.
- **Erreur** — Numéro pris, limite ou indisponibilité signalés. Une réponse incomplète demande de relancer la recherche.
- **Hors ligne** — Réservation non confirmée. Relancer la recherche à la reconnexion.
- **Succès** — La confirmation exige HTTP 201, état réservé, ligne exacte, identifiant, jeton et échéance future.
- **Limites** — La réservation est provisoire. Elle ne déclenche ni activation ni paiement. Une IP partagée peut affecter deux visiteurs.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE150 · Réservation du numéro choisi

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Cliquer une fois sur un résultat courant pour envoyer POST /v1/public/numbers/holds avec la ligne choisie et, si présent, le premier contact affilié.
- **Conditions et autorisations** — Réservation de 10 min chez MIMT. Limites par IP de 5 en 600 s et 20 en 24 h. Une réservation encore au stade de choix pour cette IP est libérée avant la nouvelle.
- **Chargement** — Commande marquée par des points, saisie, pastilles et autres choix désactivés. Délai de 15 s.
- **Vide** — Impossible sans résultat valide pour le code actif.
- **Erreur** — Numéro pris, limite ou indisponibilité signalés. Une réponse incomplète demande de relancer la recherche.
- **Hors ligne** — Réservation non confirmée. Relancer la recherche à la reconnexion.
- **Succès** — La confirmation exige HTTP 201, état réservé, ligne exacte, identifiant, jeton et échéance future.
- **Limites** — La réservation est provisoire. Elle ne déclenche ni activation ni paiement. Une IP partagée peut affecter deux visiteurs.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE151 · Réservation du numéro choisi

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Cliquer une fois sur un résultat courant pour envoyer POST /v1/public/numbers/holds avec la ligne choisie et, si présent, le premier contact affilié.
- **Conditions et autorisations** — Réservation de 10 min chez MIMT. Limites par IP de 5 en 600 s et 20 en 24 h. Une réservation encore au stade de choix pour cette IP est libérée avant la nouvelle.
- **Chargement** — Commande marquée par des points, saisie, pastilles et autres choix désactivés. Délai de 15 s.
- **Vide** — Impossible sans résultat valide pour le code actif.
- **Erreur** — Numéro pris, limite ou indisponibilité signalés. Une réponse incomplète demande de relancer la recherche.
- **Hors ligne** — Réservation non confirmée. Relancer la recherche à la reconnexion.
- **Succès** — La confirmation exige HTTP 201, état réservé, ligne exacte, identifiant, jeton et échéance future.
- **Limites** — La réservation est provisoire. Elle ne déclenche ni activation ni paiement. Une IP partagée peut affecter deux visiteurs.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE152 · Échéance de réservation

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le numéro, l’anneau, les minutes et secondes restantes et les étapes réservation, compte, 9-1-1 et paiement.
- **Conditions et autorisations** — Le compteur dépend de l’échéance fournie par le serveur et de l’horloge locale.
- **Chargement** — Recalcul chaque seconde.
- **Vide** — Pas de carte active sans réservation.
- **Erreur** — Après expiration, le lien de création de compte disparaît.
- **Hors ligne** — Décompte local possible. L’état de la ligne ne peut pas être revalidé.
- **Succès** — À zéro, le visiteur lit que la réservation est expirée et peut revenir au choix.
- **Limites** — Le minuteur ne confirme pas le provisionnement. Le changement de page peut perdre cet état local.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE153 · Échéance de réservation

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le numéro, l’anneau, les minutes et secondes restantes et les étapes réservation, compte, 9-1-1 et paiement.
- **Conditions et autorisations** — Le compteur dépend de l’échéance fournie par le serveur et de l’horloge locale.
- **Chargement** — Recalcul chaque seconde.
- **Vide** — Pas de carte active sans réservation.
- **Erreur** — Après expiration, le lien de création de compte disparaît.
- **Hors ligne** — Décompte local possible. L’état de la ligne ne peut pas être revalidé.
- **Succès** — À zéro, le visiteur lit que la réservation est expirée et peut revenir au choix.
- **Limites** — Le minuteur ne confirme pas le provisionnement. Le changement de page peut perdre cet état local.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE154 · Échéance de réservation

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le numéro, l’anneau, les minutes et secondes restantes et les étapes réservation, compte, 9-1-1 et paiement.
- **Conditions et autorisations** — Le compteur dépend de l’échéance fournie par le serveur et de l’horloge locale.
- **Chargement** — Recalcul chaque seconde.
- **Vide** — Pas de carte active sans réservation.
- **Erreur** — Après expiration, le lien de création de compte disparaît.
- **Hors ligne** — Décompte local possible. L’état de la ligne ne peut pas être revalidé.
- **Succès** — À zéro, le visiteur lit que la réservation est expirée et peut revenir au choix.
- **Limites** — Le minuteur ne confirme pas le provisionnement. Le changement de page peut perdre cet état local.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE155 · Échéance de réservation

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le numéro, l’anneau, les minutes et secondes restantes et les étapes réservation, compte, 9-1-1 et paiement.
- **Conditions et autorisations** — Le compteur dépend de l’échéance fournie par le serveur et de l’horloge locale.
- **Chargement** — Recalcul chaque seconde.
- **Vide** — Pas de carte active sans réservation.
- **Erreur** — Après expiration, le lien de création de compte disparaît.
- **Hors ligne** — Décompte local possible. L’état de la ligne ne peut pas être revalidé.
- **Succès** — À zéro, le visiteur lit que la réservation est expirée et peut revenir au choix.
- **Limites** — Le minuteur ne confirme pas le provisionnement. Le changement de page peut perdre cet état local.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE156 · Abandon de réservation

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un autre numéro provoque une demande de libération avec l’identifiant et le jeton de la réservation.
- **Conditions et autorisations** — Uniquement tant que le choix est actif.
- **Chargement** — La demande de libération ne bloque pas le retour.
- **Vide** — Sans objet après expiration.
- **Erreur** — L’échec réseau de la libération est ignoré.
- **Hors ligne** — Retour local possible, libération distante non démontrée.
- **Succès** — Retour immédiat à la liste précédente.
- **Limites** — Aucune confirmation serveur affichée. Relancer la recherche pour connaître la disponibilité réelle.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE157 · Abandon de réservation

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un autre numéro provoque une demande de libération avec l’identifiant et le jeton de la réservation.
- **Conditions et autorisations** — Uniquement tant que le choix est actif.
- **Chargement** — La demande de libération ne bloque pas le retour.
- **Vide** — Sans objet après expiration.
- **Erreur** — L’échec réseau de la libération est ignoré.
- **Hors ligne** — Retour local possible, libération distante non démontrée.
- **Succès** — Retour immédiat à la liste précédente.
- **Limites** — Aucune confirmation serveur affichée. Relancer la recherche pour connaître la disponibilité réelle.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE158 · Abandon de réservation

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un autre numéro provoque une demande de libération avec l’identifiant et le jeton de la réservation.
- **Conditions et autorisations** — Uniquement tant que le choix est actif.
- **Chargement** — La demande de libération ne bloque pas le retour.
- **Vide** — Sans objet après expiration.
- **Erreur** — L’échec réseau de la libération est ignoré.
- **Hors ligne** — Retour local possible, libération distante non démontrée.
- **Succès** — Retour immédiat à la liste précédente.
- **Limites** — Aucune confirmation serveur affichée. Relancer la recherche pour connaître la disponibilité réelle.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE159 · Abandon de réservation

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un autre numéro provoque une demande de libération avec l’identifiant et le jeton de la réservation.
- **Conditions et autorisations** — Uniquement tant que le choix est actif.
- **Chargement** — La demande de libération ne bloque pas le retour.
- **Vide** — Sans objet après expiration.
- **Erreur** — L’échec réseau de la libération est ignoré.
- **Hors ligne** — Retour local possible, libération distante non démontrée.
- **Succès** — Retour immédiat à la liste précédente.
- **Limites** — Aucune confirmation serveur affichée. Relancer la recherche pour connaître la disponibilité réelle.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE160 · Transmission à la création de compte

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Créer mon compte ouvre https://app.mimt.ca/numero avec les références de réservation et le forfait dans le fragment de navigation.
- **Conditions et autorisations** — Une réservation non expirée est requise. L’adresse 9-1-1, le paiement et le suivi d’activation ont lieu dans l’application.
- **Chargement** — Nouvelle navigation vers l’application.
- **Vide** — Sans réservation active le bouton ne paraît pas.
- **Erreur** — Aucune reprise d’erreur de la destination dans la vitrine.
- **Hors ligne** — Le passage à l’application exige le réseau.
- **Succès** — Le lien est construit pour reprendre la réservation précise.
- **Limites** — La vitrine ne prouve ni création de compte ni conservation après authentification. Le lien de reprise doit rester privé.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE161 · Transmission à la création de compte

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Créer mon compte ouvre https://app.mimt.ca/numero avec les références de réservation et le forfait dans le fragment de navigation.
- **Conditions et autorisations** — Une réservation non expirée est requise. L’adresse 9-1-1, le paiement et le suivi d’activation ont lieu dans l’application.
- **Chargement** — Nouvelle navigation vers l’application.
- **Vide** — Sans réservation active le bouton ne paraît pas.
- **Erreur** — Aucune reprise d’erreur de la destination dans la vitrine.
- **Hors ligne** — Le passage à l’application exige le réseau.
- **Succès** — Le lien est construit pour reprendre la réservation précise.
- **Limites** — La vitrine ne prouve ni création de compte ni conservation après authentification. Le lien de reprise doit rester privé.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE162 · Transmission à la création de compte

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Créer mon compte ouvre https://app.mimt.ca/numero avec les références de réservation et le forfait dans le fragment de navigation.
- **Conditions et autorisations** — Une réservation non expirée est requise. L’adresse 9-1-1, le paiement et le suivi d’activation ont lieu dans l’application.
- **Chargement** — Nouvelle navigation vers l’application.
- **Vide** — Sans réservation active le bouton ne paraît pas.
- **Erreur** — Aucune reprise d’erreur de la destination dans la vitrine.
- **Hors ligne** — Le passage à l’application exige le réseau.
- **Succès** — Le lien est construit pour reprendre la réservation précise.
- **Limites** — La vitrine ne prouve ni création de compte ni conservation après authentification. Le lien de reprise doit rester privé.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE163 · Transmission à la création de compte

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Créer mon compte ouvre https://app.mimt.ca/numero avec les références de réservation et le forfait dans le fragment de navigation.
- **Conditions et autorisations** — Une réservation non expirée est requise. L’adresse 9-1-1, le paiement et le suivi d’activation ont lieu dans l’application.
- **Chargement** — Nouvelle navigation vers l’application.
- **Vide** — Sans réservation active le bouton ne paraît pas.
- **Erreur** — Aucune reprise d’erreur de la destination dans la vitrine.
- **Hors ligne** — Le passage à l’application exige le réseau.
- **Succès** — Le lien est construit pour reprendre la réservation précise.
- **Limites** — La vitrine ne prouve ni création de compte ni conservation après authentification. Le lien de reprise doit rester privé.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE164 · Mesure d’une réservation confirmée

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Après validation de la réponse, le site prépare un événement de prospect associé au sélecteur et, si configurée, une conversion.
- **Conditions et autorisations** — Code de balise et libellé de conversion valides requis pour Google Ads. Le chargement des balises dépend du choix de témoins.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun événement sur une simple recherche.
- **Erreur** — Pas d’alerte si la balise est indisponible.
- **Hors ligne** — Mesure distante non garantie.
- **Succès** — L’événement ne fournit pas le numéro dans ses paramètres.
- **Limites** — Aucun accusé de réception de la mesure commerciale dans la page.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE165 · Mesure d’une réservation confirmée

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Après validation de la réponse, le site prépare un événement de prospect associé au sélecteur et, si configurée, une conversion.
- **Conditions et autorisations** — Code de balise et libellé de conversion valides requis pour Google Ads. Le chargement des balises dépend du choix de témoins.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun événement sur une simple recherche.
- **Erreur** — Pas d’alerte si la balise est indisponible.
- **Hors ligne** — Mesure distante non garantie.
- **Succès** — L’événement ne fournit pas le numéro dans ses paramètres.
- **Limites** — Aucun accusé de réception de la mesure commerciale dans la page.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE166 · Mesure d’une réservation confirmée

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Après validation de la réponse, le site prépare un événement de prospect associé au sélecteur et, si configurée, une conversion.
- **Conditions et autorisations** — Code de balise et libellé de conversion valides requis pour Google Ads. Le chargement des balises dépend du choix de témoins.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun événement sur une simple recherche.
- **Erreur** — Pas d’alerte si la balise est indisponible.
- **Hors ligne** — Mesure distante non garantie.
- **Succès** — L’événement ne fournit pas le numéro dans ses paramètres.
- **Limites** — Aucun accusé de réception de la mesure commerciale dans la page.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE167 · Mesure d’une réservation confirmée

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Après validation de la réponse, le site prépare un événement de prospect associé au sélecteur et, si configurée, une conversion.
- **Conditions et autorisations** — Code de balise et libellé de conversion valides requis pour Google Ads. Le chargement des balises dépend du choix de témoins.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun événement sur une simple recherche.
- **Erreur** — Pas d’alerte si la balise est indisponible.
- **Hors ligne** — Mesure distante non garantie.
- **Succès** — L’événement ne fournit pas le numéro dans ses paramètres.
- **Limites** — Aucun accusé de réception de la mesure commerciale dans la page.
- **Sources** — [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [number-picker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/number-picker.ts) · [numberSearch.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/numberSearch.ts) · [numberPicker.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/numberPicker.ts) · [place.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/place.ts) · [tags.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/tags.ts)

## SITE168 · Forfait personnel du sélecteur

Vitrine mimt.ca · `/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Le clic sur la carte conserve le forfait dans le sélecteur, le résumé et le lien de reprise de la réservation. Le choix de numéro reste fondé sur les trois chiffres seuls.
- **Conditions et autorisations** — Essentiel à 12,99 $ ou Premium à 29,99 $ CA par mois. Taxes en sus.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien de poursuite transmet le forfait choisi de la même famille.
- **Limites** — Une valeur inconnue ou hors famille revient au forfait de base. Essai local sans paiement.
- **Sources** — [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx)

## SITE169 · Forfait personnel du sélecteur

Vitrine mimt.ca · `/en/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Le clic sur la carte conserve le forfait dans le sélecteur, le résumé et le lien de reprise de la réservation. Le choix de numéro reste fondé sur les trois chiffres seuls.
- **Conditions et autorisations** — Essentiel à 12,99 $ ou Premium à 29,99 $ CA par mois. Taxes en sus.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien de poursuite transmet le forfait choisi de la même famille.
- **Limites** — Une valeur inconnue ou hors famille revient au forfait de base. Essai local sans paiement.
- **Sources** — [HomePage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/HomePage.tsx) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx)

## SITE170 · Forfait du premier numéro d’entreprise

Vitrine mimt.ca · `/affaires/#numero-affaires` · **Implémenté, non prouvé en production**

- **Parcours** — Le clic sur la carte conserve le forfait dans le sélecteur, le résumé et le lien de reprise de la réservation. Le choix de numéro reste fondé sur les trois chiffres seuls.
- **Conditions et autorisations** — Affaires à 34,99 $ ou Affaires Pro à 44,99 $ CA par ligne et par mois. Taxes en sus.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien de poursuite transmet le forfait choisi de la même famille.
- **Limites** — Une valeur inconnue ou hors famille revient au forfait de base. Essai local sans paiement.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx)

## SITE171 · Forfait du premier numéro d’entreprise

Vitrine mimt.ca · `/en/business/#numero-affaires` · **Implémenté, non prouvé en production**

- **Parcours** — Le clic sur la carte conserve le forfait dans le sélecteur, le résumé et le lien de reprise de la réservation. Le choix de numéro reste fondé sur les trois chiffres seuls.
- **Conditions et autorisations** — Affaires à 34,99 $ ou Affaires Pro à 44,99 $ CA par ligne et par mois. Taxes en sus.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien de poursuite transmet le forfait choisi de la même famille.
- **Limites** — Une valeur inconnue ou hors famille revient au forfait de base. Essai local sans paiement.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx)

## SITE172 · Préremplissage d’entreprise

Vitrine mimt.ca · `/affaires/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Inscrire le nom facultatif et choisir restaurant par défaut, commerce, services professionnels, santé ou clinique, ou autre.
- **Conditions et autorisations** — Nom limité à 120 caractères. Les deux renseignements ne sont transmis que si le nom reste non vide après suppression des espaces externes.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Nom et secteur peuvent accompagner la réservation pour préparer accueil et horaires.
- **Limites** — Le secteur seul est ignoré sans nom. Aucun établissement n’est créé ici.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx)

## SITE173 · Préremplissage d’entreprise

Vitrine mimt.ca · `/en/business/#numero` · **Implémenté, non prouvé en production**

- **Parcours** — Inscrire le nom facultatif et choisir restaurant par défaut, commerce, services professionnels, santé ou clinique, ou autre.
- **Conditions et autorisations** — Nom limité à 120 caractères. Les deux renseignements ne sont transmis que si le nom reste non vide après suppression des espaces externes.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Nom et secteur peuvent accompagner la réservation pour préparer accueil et horaires.
- **Limites** — Le secteur seul est ignoré sans nom. Aucun établissement n’est créé ici.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [NumberPicker.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/NumberPicker.tsx)

## SITE174 · Aperçu de mise en place du standard

Vitrine mimt.ca · `/affaires/#cinq-minutes` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre quatre étapes illustrées, choix du numéro, compte et paiement après adresse 9-1-1, heures et accueil bilingue avec fériés, puis réceptionniste IA avec essai. Aller au choix du numéro.
- **Conditions et autorisations** — Parcours destiné aux entreprises. Les 5 minutes sont une présentation du site.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le bouton mène au sélecteur Affaires.
- **Limites** — Aucune opération de configuration, facturation ou appel réel sur cette section. Le délai n’est pas garanti.
- **Sources** — [FiveMinutes.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FiveMinutes.tsx) · [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx)

## SITE175 · Aperçu de mise en place du standard

Vitrine mimt.ca · `/en/business/#five-minutes` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre quatre étapes illustrées, choix du numéro, compte et paiement après adresse 9-1-1, heures et accueil bilingue avec fériés, puis réceptionniste IA avec essai. Aller au choix du numéro.
- **Conditions et autorisations** — Parcours destiné aux entreprises. Les 5 minutes sont une présentation du site.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le bouton mène au sélecteur Affaires.
- **Limites** — Aucune opération de configuration, facturation ou appel réel sur cette section. Le délai n’est pas garanti.
- **Sources** — [FiveMinutes.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/FiveMinutes.tsx) · [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx)

## SITE176 · Tableau comparatif

Vitrine mimt.ca · `/forfaits/#compare` · **Implémenté, non prouvé en production**

- **Parcours** — Parcourir les colonnes de formules et leurs quotas, inclusions et fonctions en préparation. Ouvrir les informations 9-1-1, IA, comparaison ou aide.
- **Conditions et autorisations** — Tarifs de base avant taxes, sans évaluation du profil du client.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le tableau distingue les services et les limites par formule.
- **Limites** — Le catalogue affiché peut différer du prix local des magasins et des droits effectifs du compte.
- **Sources** — [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE177 · Tableau comparatif

Vitrine mimt.ca · `/en/plans/#compare` · **Implémenté, non prouvé en production**

- **Parcours** — Parcourir les colonnes de formules et leurs quotas, inclusions et fonctions en préparation. Ouvrir les informations 9-1-1, IA, comparaison ou aide.
- **Conditions et autorisations** — Tarifs de base avant taxes, sans évaluation du profil du client.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le tableau distingue les services et les limites par formule.
- **Limites** — Le catalogue affiché peut différer du prix local des magasins et des droits effectifs du compte.
- **Sources** — [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE178 · Options commerciales

Vitrine mimt.ca · `/forfaits/#addons` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter numéro supplémentaire à 4,99 $ CA/mois, bloc de 250 min sortantes Canada et États-Unis à 9,99 $ et crédit international prépayé dès 5 $.
- **Conditions et autorisations** — Tarification supplémentaire. Le tarif de destination se consulte dans l’application.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les montants sont affichés sous les forfaits.
- **Limites** — Aucun achat depuis cette liste. Les options ne sont pas automatiquement intégrées au budget.
- **Sources** — [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE179 · Options commerciales

Vitrine mimt.ca · `/en/plans/#addons` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter numéro supplémentaire à 4,99 $ CA/mois, bloc de 250 min sortantes Canada et États-Unis à 9,99 $ et crédit international prépayé dès 5 $.
- **Conditions et autorisations** — Tarification supplémentaire. Le tarif de destination se consulte dans l’application.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les montants sont affichés sous les forfaits.
- **Limites** — Aucun achat depuis cette liste. Les options ne sont pas automatiquement intégrées au budget.
- **Sources** — [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE180 · Option Google Agenda annoncée

Vitrine mimt.ca · `/forfaits/#addons` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les modalités prévues pour appels, appels manqués, messages vocaux et résumés IA.
- **Conditions et autorisations** — En préparation à 3,95 $ CA/mois sur Essentiel ou Premium avec 14 jours d’essai. Inclusion prévue sur Affaires et Affaires Pro.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une description expose ce qui est prévu.
- **Limites** — La page ne connecte aucun calendrier et ne confirme pas la disponibilité.
- **Sources** — [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [addons.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/addons.ts)

## SITE181 · Option Google Agenda annoncée

Vitrine mimt.ca · `/en/plans/#addons` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les modalités prévues pour appels, appels manqués, messages vocaux et résumés IA.
- **Conditions et autorisations** — En préparation à 3,95 $ CA/mois sur Essentiel ou Premium avec 14 jours d’essai. Inclusion prévue sur Affaires et Affaires Pro.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une description expose ce qui est prévu.
- **Limites** — La page ne connecte aucun calendrier et ne confirme pas la disponibilité.
- **Sources** — [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [addons.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/addons.ts)

## SITE182 · Exemples de coût par équipe

Vitrine mimt.ca · `/affaires/#prix` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer les coûts mensuels présentés pour 1, 5 et 10 lignes, puis ouvrir les forfaits mobiles ou le choix de ligne.
- **Conditions et autorisations** — Tarifs avant taxes de 34,99 $ et 44,99 $ par ligne selon la formule.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le tableau multiplie le prix unitaire par le nombre de lignes.
- **Limites** — Ces exemples ne calculent pas les coûts particuliers de mise en service.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE183 · Exemples de coût par équipe

Vitrine mimt.ca · `/en/business/#prix` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer les coûts mensuels présentés pour 1, 5 et 10 lignes, puis ouvrir les forfaits mobiles ou le choix de ligne.
- **Conditions et autorisations** — Tarifs avant taxes de 34,99 $ et 44,99 $ par ligne selon la formule.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le tableau multiplie le prix unitaire par le nombre de lignes.
- **Limites** — Ces exemples ne calculent pas les coûts particuliers de mise en service.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE184 · Présentation des options de standard

Vitrine mimt.ca · `/affaires/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les postes de 3 ou 4 chiffres, numéros directs, menu vocal bilingue, groupes simultanés ou alternés, horaires de Montréal, fériés, transfert à confirmer avec la touche 1, messagerie, portail et enregistrement avec avis.
- **Conditions et autorisations** — Enregistrement décrit avec Affaires Pro. Transfert de numéro et envoi de messages vocaux par courriel annoncés à venir. Téléphones de bureau à l’étude.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le détail oriente vers les pages spécialisées et la demande de démonstration.
- **Limites** — Les réglages eux-mêmes sont absents de la vitrine. Tester chaque option dans le portail autorisé.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx)

## SITE185 · Présentation des options de standard

Vitrine mimt.ca · `/en/business/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les postes de 3 ou 4 chiffres, numéros directs, menu vocal bilingue, groupes simultanés ou alternés, horaires de Montréal, fériés, transfert à confirmer avec la touche 1, messagerie, portail et enregistrement avec avis.
- **Conditions et autorisations** — Enregistrement décrit avec Affaires Pro. Transfert de numéro et envoi de messages vocaux par courriel annoncés à venir. Téléphones de bureau à l’étude.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le détail oriente vers les pages spécialisées et la demande de démonstration.
- **Limites** — Les réglages eux-mêmes sont absents de la vitrine. Tester chaque option dans le portail autorisé.
- **Sources** — [BusinessPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/BusinessPage.tsx)

## SITE186 · Préparer le transfert ou la configuration

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la fiche de transfert ou rejoindre la demande de démonstration pour préciser postes, langues et horaires.
- **Conditions et autorisations** — Transfert annoncé en préparation sans frais MIMT prévus. Les frais de résiliation du fournisseur actuel restent possibles.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien mène à une fiche de préparation ou au formulaire Affaires.
- **Limites** — Conserver la ligne actuelle active jusqu’à confirmation. La réservation publique porte uniquement sur un nouveau numéro.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Offers.tsx)

## SITE187 · Préparer le transfert ou la configuration

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la fiche de transfert ou rejoindre la demande de démonstration pour préciser postes, langues et horaires.
- **Conditions et autorisations** — Transfert annoncé en préparation sans frais MIMT prévus. Les frais de résiliation du fournisseur actuel restent possibles.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien mène à une fiche de préparation ou au formulaire Affaires.
- **Limites** — Conserver la ligne actuelle active jusqu’à confirmation. La réservation publique porte uniquement sur un nouveau numéro.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Offers.tsx)

## SITE188 · Préparer le transfert ou la configuration

Vitrine mimt.ca · `/forfaits/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la fiche de transfert ou rejoindre la demande de démonstration pour préciser postes, langues et horaires.
- **Conditions et autorisations** — Transfert annoncé en préparation sans frais MIMT prévus. Les frais de résiliation du fournisseur actuel restent possibles.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien mène à une fiche de préparation ou au formulaire Affaires.
- **Limites** — Conserver la ligne actuelle active jusqu’à confirmation. La réservation publique porte uniquement sur un nouveau numéro.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Offers.tsx)

## SITE189 · Préparer le transfert ou la configuration

Vitrine mimt.ca · `/en/plans/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la fiche de transfert ou rejoindre la demande de démonstration pour préciser postes, langues et horaires.
- **Conditions et autorisations** — Transfert annoncé en préparation sans frais MIMT prévus. Les frais de résiliation du fournisseur actuel restent possibles.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien mène à une fiche de préparation ou au formulaire Affaires.
- **Limites** — Conserver la ligne actuelle active jusqu’à confirmation. La réservation publique porte uniquement sur un nouveau numéro.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Offers.tsx)

## SITE190 · Préparer le transfert ou la configuration

Vitrine mimt.ca · `/affaires/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la fiche de transfert ou rejoindre la demande de démonstration pour préciser postes, langues et horaires.
- **Conditions et autorisations** — Transfert annoncé en préparation sans frais MIMT prévus. Les frais de résiliation du fournisseur actuel restent possibles.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien mène à une fiche de préparation ou au formulaire Affaires.
- **Limites** — Conserver la ligne actuelle active jusqu’à confirmation. La réservation publique porte uniquement sur un nouveau numéro.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Offers.tsx)

## SITE191 · Préparer le transfert ou la configuration

Vitrine mimt.ca · `/en/business/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la fiche de transfert ou rejoindre la demande de démonstration pour préciser postes, langues et horaires.
- **Conditions et autorisations** — Transfert annoncé en préparation sans frais MIMT prévus. Les frais de résiliation du fournisseur actuel restent possibles.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le lien mène à une fiche de préparation ou au formulaire Affaires.
- **Limites** — Conserver la ligne actuelle active jusqu’à confirmation. La réservation publique porte uniquement sur un nouveau numéro.
- **Sources** — [Offers.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/Offers.tsx)

## SITE192 · Carte Gratuit

Vitrine mimt.ca · `/forfaits/#plan-free` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers app.mimt.ca.
- **Conditions et autorisations** — 0 $ CA avant taxes. 120 min entre comptes et textos internes illimités, sans ligne publique.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers app.mimt.ca.
- **Limites** — Les droits réseau externes exigent une formule admissible.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE193 · Carte Gratuit

Vitrine mimt.ca · `/en/plans/#plan-free` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers app.mimt.ca.
- **Conditions et autorisations** — 0 $ CA avant taxes. 120 min entre comptes et textos internes illimités, sans ligne publique.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers app.mimt.ca.
- **Limites** — Les droits réseau externes exigent une formule admissible.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE194 · Carte Essentiel

Vitrine mimt.ca · `/forfaits/#plan-lock` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le choix de numéro de l’accueil.
- **Conditions et autorisations** — 12,99 $/mois ou 142,89 $/an CA avant taxes. 60 min sortantes, 120 entrantes et 150 unités de messagerie. Aucun MMS sortant.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le choix de numéro de l’accueil.
- **Limites** — Le numéro est réservé avant la vérification du compte.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE195 · Carte Essentiel

Vitrine mimt.ca · `/en/plans/#plan-lock` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le choix de numéro de l’accueil.
- **Conditions et autorisations** — 12,99 $/mois ou 142,89 $/an CA avant taxes. 60 min sortantes, 120 entrantes et 150 unités de messagerie. Aucun MMS sortant.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le choix de numéro de l’accueil.
- **Limites** — Le numéro est réservé avant la vérification du compte.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE196 · Carte Premium

Vitrine mimt.ca · `/forfaits/#plan-premium` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le choix de numéro de l’accueil.
- **Conditions et autorisations** — 29,99 $/mois ou 329,89 $/an CA avant taxes. 200 min sortantes, 300 entrantes et 400 unités dont 50 MMS sortants. Transcription de 20 min.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le choix de numéro de l’accueil.
- **Limites** — Le sélecteur de destination propose Essentiel par défaut.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE197 · Carte Premium

Vitrine mimt.ca · `/en/plans/#plan-premium` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le choix de numéro de l’accueil.
- **Conditions et autorisations** — 29,99 $/mois ou 329,89 $/an CA avant taxes. 200 min sortantes, 300 entrantes et 400 unités dont 50 MMS sortants. Transcription de 20 min.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le choix de numéro de l’accueil.
- **Limites** — Le sélecteur de destination propose Essentiel par défaut.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE198 · Carte Affaires

Vitrine mimt.ca · `/forfaits/#plan-business` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le sélecteur Affaires.
- **Conditions et autorisations** — 34,99 $/ligne/mois ou 384,89 $/ligne/an CA avant taxes. 300 min sortantes, 400 entrantes et 300 unités dont 50 MMS sortants.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le sélecteur Affaires.
- **Limites** — Seule la première réservation est ouverte ici.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE199 · Carte Affaires

Vitrine mimt.ca · `/en/plans/#plan-business` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le sélecteur Affaires.
- **Conditions et autorisations** — 34,99 $/ligne/mois ou 384,89 $/ligne/an CA avant taxes. 300 min sortantes, 400 entrantes et 300 unités dont 50 MMS sortants.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le sélecteur Affaires.
- **Limites** — Seule la première réservation est ouverte ici.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE200 · Carte Affaires Pro

Vitrine mimt.ca · `/forfaits/#plan-business_pro` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le sélecteur Affaires.
- **Conditions et autorisations** — 44,99 $/ligne/mois ou 494,89 $/ligne/an CA avant taxes. 350 min sortantes, 450 entrantes et 400 unités dont 50 MMS sortants, enregistrement de 750 min.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le sélecteur Affaires.
- **Limites** — Le sélecteur de destination propose Affaires par défaut.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE201 · Carte Affaires Pro

Vitrine mimt.ca · `/en/plans/#plan-business_pro` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les inclusions, les limites et le coût, puis suivre le bouton vers le sélecteur Affaires.
- **Conditions et autorisations** — 44,99 $/ligne/mois ou 494,89 $/ligne/an CA avant taxes. 350 min sortantes, 450 entrantes et 400 unités dont 50 MMS sortants, enregistrement de 750 min.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Pas de contrôle local de la page de destination.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Navigation vers le sélecteur Affaires.
- **Limites** — Le sélecteur de destination propose Affaires par défaut.
- **Sources** — [PlanCard.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanCard.tsx) · [PlansPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PlansPage.tsx) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts) · [plans-view.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plans-view.ts)

## SITE202 · Budget · Choix du mode

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner entre amis MIMT, numéro canadien ou équipe.
- **Conditions et autorisations** — Par défaut, numéro canadien, 1 ligne, 45 min sortantes, 60 entrantes, 90 segments et 0 MMS. Options décochées.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les champs utiles changent et le résultat est recalculé.
- **Limites** — Les valeurs masquées restent dans la page et ne sont pas transmises au serveur.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE203 · Budget · Choix du mode

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Sélectionner entre amis MIMT, numéro canadien ou équipe.
- **Conditions et autorisations** — Par défaut, numéro canadien, 1 ligne, 45 min sortantes, 60 entrantes, 90 segments et 0 MMS. Options décochées.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les champs utiles changent et le résultat est recalculé.
- **Limites** — Les valeurs masquées restent dans la page et ne sont pas transmises au serveur.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE204 · Budget · Appels entre membres

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — En mode entre amis, saisir seulement les minutes entre applications.
- **Conditions et autorisations** — Les textos internes sont illimités. 120 min incluses dans Gratuit. Une formule payante utilise ses minutes sortantes.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le résultat précise si un numéro public accompagne la recommandation.
- **Limites** — Au-delà de 120 min, Essentiel ne suffit déjà plus avec ses 60 min sortantes.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE205 · Budget · Appels entre membres

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — En mode entre amis, saisir seulement les minutes entre applications.
- **Conditions et autorisations** — Les textos internes sont illimités. 120 min incluses dans Gratuit. Une formule payante utilise ses minutes sortantes.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le résultat précise si un numéro public accompagne la recommandation.
- **Limites** — Au-delà de 120 min, Essentiel ne suffit déjà plus avec ses 60 min sortantes.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE206 · Budget · Minutes téléphoniques

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir séparément les minutes entrantes et sortantes par mois pour le Canada et les États-Unis.
- **Conditions et autorisations** — Les deux plafonds sont vérifiés séparément.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une formule convient uniquement si elle couvre les deux besoins.
- **Limites** — Le reste entrant n’est pas affiché en cas de succès.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE207 · Budget · Minutes téléphoniques

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir séparément les minutes entrantes et sortantes par mois pour le Canada et les États-Unis.
- **Conditions et autorisations** — Les deux plafonds sont vérifiés séparément.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une formule convient uniquement si elle couvre les deux besoins.
- **Limites** — Le reste entrant n’est pas affiché en cas de succès.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE208 · Budget · Compteur de messagerie

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Entrer le total des segments SMS envoyés et reçus, puis les MMS envoyés.
- **Conditions et autorisations** — Chaque MMS s’ajoute au total d’unités et respecte aussi le plafond MMS. Somme plafonnée par le validateur à 999 999.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le résultat indique les unités restantes ou les quantités en excès.
- **Limites** — Le visiteur saisit les segments réels lui-même. Le nombre de caractères n’est pas converti ici.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE209 · Budget · Compteur de messagerie

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Entrer le total des segments SMS envoyés et reçus, puis les MMS envoyés.
- **Conditions et autorisations** — Chaque MMS s’ajoute au total d’unités et respecte aussi le plafond MMS. Somme plafonnée par le validateur à 999 999.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le résultat indique les unités restantes ou les quantités en excès.
- **Limites** — Le visiteur saisit les segments réels lui-même. Le nombre de caractères n’est pas converti ici.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE210 · Budget · Transcription de boîte vocale

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher la transcription dans le mode téléphone ou équipe.
- **Conditions et autorisations** — La formule doit inclure la fonction.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les formules sans droit à la transcription sont écartées.
- **Limites** — Le nombre de minutes à transcrire n’est pas saisi.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE211 · Budget · Transcription de boîte vocale

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher la transcription dans le mode téléphone ou équipe.
- **Conditions et autorisations** — La formule doit inclure la fonction.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les formules sans droit à la transcription sont écartées.
- **Limites** — Le nombre de minutes à transcrire n’est pas saisi.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE212 · Budget · Dimensionnement de l’équipe

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Entrer de 1 à 500 lignes et les besoins mensuels moyens par ligne.
- **Conditions et autorisations** — Seuls Affaires et Affaires Pro sont examinés.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Prix par ligne multiplié par l’effectif et reste annoncé par ligne.
- **Limites** — Une seule configuration de besoins s’applique à toutes les lignes.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE213 · Budget · Dimensionnement de l’équipe

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Entrer de 1 à 500 lignes et les besoins mensuels moyens par ligne.
- **Conditions et autorisations** — Seuls Affaires et Affaires Pro sont examinés.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Prix par ligne multiplié par l’effectif et reste annoncé par ligne.
- **Limites** — Une seule configuration de besoins s’applique à toutes les lignes.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE214 · Budget · Enregistrement en équipe

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher l’enregistrement des appels en mode équipe.
- **Conditions et autorisations** — Le code exige le droit d’enregistrement, présent sur Affaires Pro.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La sélection écarte la formule Affaires standard.
- **Limites** — Aucun contrôle du dépassement des 750 minutes d’enregistrement à partir de cette case.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE215 · Budget · Enregistrement en équipe

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Cocher l’enregistrement des appels en mode équipe.
- **Conditions et autorisations** — Le code exige le droit d’enregistrement, présent sur Affaires Pro.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La sélection écarte la formule Affaires standard.
- **Limites** — Aucun contrôle du dépassement des 750 minutes d’enregistrement à partir de cette case.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE216 · Budget · Prix et écart annuel

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer les formules admissibles triées par prix mensuel et suivre le lien vers la carte retenue.
- **Conditions et autorisations** — Montants CA avant taxes et options. Sur les offres payantes annuelles le calcul retient onze mensualités.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Prix mensuel, coût annuel si positif, économie annuelle, numéro inclus ou absent, soldes sortants et de messages.
- **Limites** — Estimation locale des forfaits publiés. Les limites de compte récent peuvent être plus basses.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE217 · Budget · Prix et écart annuel

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer les formules admissibles triées par prix mensuel et suivre le lien vers la carte retenue.
- **Conditions et autorisations** — Montants CA avant taxes et options. Sur les offres payantes annuelles le calcul retient onze mensualités.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Prix mensuel, coût annuel si positif, économie annuelle, numéro inclus ou absent, soldes sortants et de messages.
- **Limites** — Estimation locale des forfaits publiés. Les limites de compte récent peuvent être plus basses.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE218 · Budget · Dépassement de toutes les formules

Vitrine mimt.ca · `/forfaits/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir des besoins dépassant la plus grande formule de la catégorie.
- **Conditions et autorisations** — Les différences sont calculées face à la formule de base la plus chère du mode.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Aucun forfait suffisant, détail des écarts négatifs en minutes, messages et photos puis lien vers les options.
- **Limites** — Pas de devis mixte ni de commande automatique.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE219 · Budget · Dépassement de toutes les formules

Vitrine mimt.ca · `/en/plans/#budget` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir des besoins dépassant la plus grande formule de la catégorie.
- **Conditions et autorisations** — Les différences sont calculées face à la formule de base la plus chère du mode.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Un champ numérique visible vidé remplace le résultat par une demande de correction.
- **Erreur** — Entiers de 0 à 999 999 et équipes de 1 à 500 lignes requis. Valeurs invalides signalées dans la région de résultat.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Aucun forfait suffisant, détail des écarts négatifs en minutes, messages et photos puis lien vers les options.
- **Limites** — Pas de devis mixte ni de commande automatique.
- **Sources** — [PlanFinder.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PlanFinder.tsx) · [plan-fit.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/plan-fit.ts) · [plans.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/plans.ts)

## SITE220 · Demande d’avis de disponibilité

Vitrine mimt.ca · `/#liste-attente` · **Implémenté, non prouvé en production**

- **Parcours** — Entrer un courriel et sélectionner application mobile, Affaires, téléphone résidentiel, Internet ou cellulaire.
- **Conditions et autorisations** — Courriel obligatoire. Les trois derniers services sont à l’étude.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Inscription à la liste annoncée uniquement dans la branche de réponse serveur favorable.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE221 · Demande d’avis de disponibilité

Vitrine mimt.ca · `/en/#waitlist` · **Implémenté, non prouvé en production**

- **Parcours** — Entrer un courriel et sélectionner application mobile, Affaires, téléphone résidentiel, Internet ou cellulaire.
- **Conditions et autorisations** — Courriel obligatoire. Les trois derniers services sont à l’étude.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Inscription à la liste annoncée uniquement dans la branche de réponse serveur favorable.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE222 · Avis de disponibilité depuis le dialogue d’installation

Vitrine mimt.ca · `/` · **Implémenté, non prouvé en production**

- **Parcours** — Après ouverture, compléter le formulaire de liste d’attente prépositionné sur application mobile. Le choix d’intérêt reste modifiable.
- **Conditions et autorisations** — Accès par le lien d’installation et courriel obligatoire.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Le formulaire peut signaler une inscription à la liste si une réponse serveur la confirme.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx) · [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx)

## SITE223 · Avis de disponibilité depuis le dialogue d’installation

Vitrine mimt.ca · `/en/` · **Implémenté, non prouvé en production**

- **Parcours** — Après ouverture, compléter le formulaire de liste d’attente prépositionné sur application mobile. Le choix d’intérêt reste modifiable.
- **Conditions et autorisations** — Accès par le lien d’installation et courriel obligatoire.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Le formulaire peut signaler une inscription à la liste si une réponse serveur la confirme.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx) · [DownloadPrompt.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/DownloadPrompt.tsx)

## SITE224 · Demande de contact

Vitrine mimt.ca · `/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir nom, courriel et message. Sélectionner question générale, Affaires, confidentialité, accessibilité, plainte ou médias et partenariats.
- **Conditions et autorisations** — Trois champs obligatoires. Le premier sujet est proposé par défaut.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Confirmation de demande dans la branche serveur acceptée.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE225 · Demande de contact

Vitrine mimt.ca · `/en/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir nom, courriel et message. Sélectionner question générale, Affaires, confidentialité, accessibilité, plainte ou médias et partenariats.
- **Conditions et autorisations** — Trois champs obligatoires. Le premier sujet est proposé par défaut.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Confirmation de demande dans la branche serveur acceptée.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE226 · Demande de démonstration Affaires

Vitrine mimt.ca · `/affaires/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir nom, entreprise et courriel. Préciser éventuellement téléphone, nombre de lignes et besoins.
- **Conditions et autorisations** — Nom, entreprise et courriel obligatoires, minimum une ligne si ce nombre est saisi.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Accusé affiché en cas de réponse serveur favorable.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE227 · Demande de démonstration Affaires

Vitrine mimt.ca · `/en/business/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir nom, entreprise et courriel. Préciser éventuellement téléphone, nombre de lignes et besoins.
- **Conditions et autorisations** — Nom, entreprise et courriel obligatoires, minimum une ligne si ce nombre est saisi.
- **Chargement** — Bouton inactif avant mise en service du formulaire puis pendant une transmission distante.
- **Vide** — La validation du navigateur puis le retrait des espaces repèrent les champs obligatoires vides.
- **Erreur** — Le champ obligatoire laissé en blanc reçoit le focus et un message en cas de saisie uniquement composée d’espaces. Le champ antispam doit rester vide.
- **Hors ligne** — La préparation locale ne garantit aucun envoi. La branche serveur requiert une connexion.
- **Succès** — Accusé affiché en cas de réponse serveur favorable.
- **Limites** — Dans l’export consulté, les formulaires de page proposent de préparer un courriel. Aucun envoi ni ouverture de messagerie pendant l’audit.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE228 · Consentement marketing séparé

Vitrine mimt.ca · `/#liste-attente` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir ou laisser décochée la case d’offres et nouvelles. Le lien de confidentialité ouvre les explications.
- **Conditions et autorisations** — Consentement facultatif, révocable et non requis pour la demande.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Par défaut, aucune adhésion.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le choix accompagne la demande avec la langue du formulaire.
- **Limites** — Une coche seule ne transmet aucune information.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE229 · Consentement marketing séparé

Vitrine mimt.ca · `/en/#waitlist` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir ou laisser décochée la case d’offres et nouvelles. Le lien de confidentialité ouvre les explications.
- **Conditions et autorisations** — Consentement facultatif, révocable et non requis pour la demande.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Par défaut, aucune adhésion.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le choix accompagne la demande avec la langue du formulaire.
- **Limites** — Une coche seule ne transmet aucune information.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE230 · Consentement marketing séparé

Vitrine mimt.ca · `/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir ou laisser décochée la case d’offres et nouvelles. Le lien de confidentialité ouvre les explications.
- **Conditions et autorisations** — Consentement facultatif, révocable et non requis pour la demande.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Par défaut, aucune adhésion.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le choix accompagne la demande avec la langue du formulaire.
- **Limites** — Une coche seule ne transmet aucune information.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE231 · Consentement marketing séparé

Vitrine mimt.ca · `/en/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir ou laisser décochée la case d’offres et nouvelles. Le lien de confidentialité ouvre les explications.
- **Conditions et autorisations** — Consentement facultatif, révocable et non requis pour la demande.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Par défaut, aucune adhésion.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le choix accompagne la demande avec la langue du formulaire.
- **Limites** — Une coche seule ne transmet aucune information.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE232 · Consentement marketing séparé

Vitrine mimt.ca · `/affaires/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir ou laisser décochée la case d’offres et nouvelles. Le lien de confidentialité ouvre les explications.
- **Conditions et autorisations** — Consentement facultatif, révocable et non requis pour la demande.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Par défaut, aucune adhésion.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le choix accompagne la demande avec la langue du formulaire.
- **Limites** — Une coche seule ne transmet aucune information.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE233 · Consentement marketing séparé

Vitrine mimt.ca · `/en/business/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir ou laisser décochée la case d’offres et nouvelles. Le lien de confidentialité ouvre les explications.
- **Conditions et autorisations** — Consentement facultatif, révocable et non requis pour la demande.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Par défaut, aucune adhésion.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le choix accompagne la demande avec la langue du formulaire.
- **Limites** — Une coche seule ne transmet aucune information.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE234 · Mode de préparation de courriel

Vitrine mimt.ca · `/#liste-attente` · **Implémenté, non prouvé en production**

- **Parcours** — Sans adresse de service configurée, le bouton prépare un lien mailto avec objet, champs, consentement et langue.
- **Conditions et autorisations** — Le libellé de préparation a été relevé sur l’export local. Une application de courriel serait nécessaire pour poursuivre.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les champs optionnels vides sont représentés par un tiret.
- **Erreur** — Si aucune application ne s’ouvre, le texte de suivi fournit le contact.
- **Hors ligne** — Un brouillon local peut être possible. Aucun transfert garanti.
- **Succès** — Le code explique qu’il reste à envoyer le message depuis son application.
- **Limites** — Aucune confirmation de réception par MIMT dans ce mode. Aucune commande de messagerie utilisée.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE235 · Mode de préparation de courriel

Vitrine mimt.ca · `/en/#waitlist` · **Implémenté, non prouvé en production**

- **Parcours** — Sans adresse de service configurée, le bouton prépare un lien mailto avec objet, champs, consentement et langue.
- **Conditions et autorisations** — Le libellé de préparation a été relevé sur l’export local. Une application de courriel serait nécessaire pour poursuivre.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les champs optionnels vides sont représentés par un tiret.
- **Erreur** — Si aucune application ne s’ouvre, le texte de suivi fournit le contact.
- **Hors ligne** — Un brouillon local peut être possible. Aucun transfert garanti.
- **Succès** — Le code explique qu’il reste à envoyer le message depuis son application.
- **Limites** — Aucune confirmation de réception par MIMT dans ce mode. Aucune commande de messagerie utilisée.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE236 · Mode de préparation de courriel

Vitrine mimt.ca · `/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Sans adresse de service configurée, le bouton prépare un lien mailto avec objet, champs, consentement et langue.
- **Conditions et autorisations** — Le libellé de préparation a été relevé sur l’export local. Une application de courriel serait nécessaire pour poursuivre.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les champs optionnels vides sont représentés par un tiret.
- **Erreur** — Si aucune application ne s’ouvre, le texte de suivi fournit le contact.
- **Hors ligne** — Un brouillon local peut être possible. Aucun transfert garanti.
- **Succès** — Le code explique qu’il reste à envoyer le message depuis son application.
- **Limites** — Aucune confirmation de réception par MIMT dans ce mode. Aucune commande de messagerie utilisée.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE237 · Mode de préparation de courriel

Vitrine mimt.ca · `/en/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Sans adresse de service configurée, le bouton prépare un lien mailto avec objet, champs, consentement et langue.
- **Conditions et autorisations** — Le libellé de préparation a été relevé sur l’export local. Une application de courriel serait nécessaire pour poursuivre.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les champs optionnels vides sont représentés par un tiret.
- **Erreur** — Si aucune application ne s’ouvre, le texte de suivi fournit le contact.
- **Hors ligne** — Un brouillon local peut être possible. Aucun transfert garanti.
- **Succès** — Le code explique qu’il reste à envoyer le message depuis son application.
- **Limites** — Aucune confirmation de réception par MIMT dans ce mode. Aucune commande de messagerie utilisée.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE238 · Mode de préparation de courriel

Vitrine mimt.ca · `/affaires/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Sans adresse de service configurée, le bouton prépare un lien mailto avec objet, champs, consentement et langue.
- **Conditions et autorisations** — Le libellé de préparation a été relevé sur l’export local. Une application de courriel serait nécessaire pour poursuivre.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les champs optionnels vides sont représentés par un tiret.
- **Erreur** — Si aucune application ne s’ouvre, le texte de suivi fournit le contact.
- **Hors ligne** — Un brouillon local peut être possible. Aucun transfert garanti.
- **Succès** — Le code explique qu’il reste à envoyer le message depuis son application.
- **Limites** — Aucune confirmation de réception par MIMT dans ce mode. Aucune commande de messagerie utilisée.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE239 · Mode de préparation de courriel

Vitrine mimt.ca · `/en/business/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Sans adresse de service configurée, le bouton prépare un lien mailto avec objet, champs, consentement et langue.
- **Conditions et autorisations** — Le libellé de préparation a été relevé sur l’export local. Une application de courriel serait nécessaire pour poursuivre.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les champs optionnels vides sont représentés par un tiret.
- **Erreur** — Si aucune application ne s’ouvre, le texte de suivi fournit le contact.
- **Hors ligne** — Un brouillon local peut être possible. Aucun transfert garanti.
- **Succès** — Le code explique qu’il reste à envoyer le message depuis son application.
- **Limites** — Aucune confirmation de réception par MIMT dans ce mode. Aucune commande de messagerie utilisée.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE240 · Mode formulaire avec service configuré

Vitrine mimt.ca · `/#liste-attente` · **Implémenté, non prouvé en production**

- **Parcours** — Si une adresse de service est fournie à la compilation, envoyer le type, la langue, les champs, le choix marketing, la page et l’heure par requête JSON.
- **Conditions et autorisations** — Uniquement dans cette configuration. Protection contre deux soumissions simultanées.
- **Chargement** — État occupé, bouton désactivé et attente maximale de 15 s.
- **Vide** — Les champs requis sont vérifiés avant la demande.
- **Erreur** — Échec HTTP, redirection, réponse HTML ou délai dépassé, envoi non confirmé et données de saisie conservées.
- **Hors ligne** — Échec de transmission. Pas de file d’envoi hors connexion.
- **Succès** — Réponse HTTP favorable autre que HTML, champs vidés et confirmation adaptée.
- **Limites** — Branche conditionnelle examinée dans le code. Une réponse favorable ne prouve pas la réception finale par un destinataire.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE241 · Mode formulaire avec service configuré

Vitrine mimt.ca · `/en/#waitlist` · **Implémenté, non prouvé en production**

- **Parcours** — Si une adresse de service est fournie à la compilation, envoyer le type, la langue, les champs, le choix marketing, la page et l’heure par requête JSON.
- **Conditions et autorisations** — Uniquement dans cette configuration. Protection contre deux soumissions simultanées.
- **Chargement** — État occupé, bouton désactivé et attente maximale de 15 s.
- **Vide** — Les champs requis sont vérifiés avant la demande.
- **Erreur** — Échec HTTP, redirection, réponse HTML ou délai dépassé, envoi non confirmé et données de saisie conservées.
- **Hors ligne** — Échec de transmission. Pas de file d’envoi hors connexion.
- **Succès** — Réponse HTTP favorable autre que HTML, champs vidés et confirmation adaptée.
- **Limites** — Branche conditionnelle examinée dans le code. Une réponse favorable ne prouve pas la réception finale par un destinataire.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE242 · Mode formulaire avec service configuré

Vitrine mimt.ca · `/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Si une adresse de service est fournie à la compilation, envoyer le type, la langue, les champs, le choix marketing, la page et l’heure par requête JSON.
- **Conditions et autorisations** — Uniquement dans cette configuration. Protection contre deux soumissions simultanées.
- **Chargement** — État occupé, bouton désactivé et attente maximale de 15 s.
- **Vide** — Les champs requis sont vérifiés avant la demande.
- **Erreur** — Échec HTTP, redirection, réponse HTML ou délai dépassé, envoi non confirmé et données de saisie conservées.
- **Hors ligne** — Échec de transmission. Pas de file d’envoi hors connexion.
- **Succès** — Réponse HTTP favorable autre que HTML, champs vidés et confirmation adaptée.
- **Limites** — Branche conditionnelle examinée dans le code. Une réponse favorable ne prouve pas la réception finale par un destinataire.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE243 · Mode formulaire avec service configuré

Vitrine mimt.ca · `/en/contact/#ecrire` · **Implémenté, non prouvé en production**

- **Parcours** — Si une adresse de service est fournie à la compilation, envoyer le type, la langue, les champs, le choix marketing, la page et l’heure par requête JSON.
- **Conditions et autorisations** — Uniquement dans cette configuration. Protection contre deux soumissions simultanées.
- **Chargement** — État occupé, bouton désactivé et attente maximale de 15 s.
- **Vide** — Les champs requis sont vérifiés avant la demande.
- **Erreur** — Échec HTTP, redirection, réponse HTML ou délai dépassé, envoi non confirmé et données de saisie conservées.
- **Hors ligne** — Échec de transmission. Pas de file d’envoi hors connexion.
- **Succès** — Réponse HTTP favorable autre que HTML, champs vidés et confirmation adaptée.
- **Limites** — Branche conditionnelle examinée dans le code. Une réponse favorable ne prouve pas la réception finale par un destinataire.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE244 · Mode formulaire avec service configuré

Vitrine mimt.ca · `/affaires/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Si une adresse de service est fournie à la compilation, envoyer le type, la langue, les champs, le choix marketing, la page et l’heure par requête JSON.
- **Conditions et autorisations** — Uniquement dans cette configuration. Protection contre deux soumissions simultanées.
- **Chargement** — État occupé, bouton désactivé et attente maximale de 15 s.
- **Vide** — Les champs requis sont vérifiés avant la demande.
- **Erreur** — Échec HTTP, redirection, réponse HTML ou délai dépassé, envoi non confirmé et données de saisie conservées.
- **Hors ligne** — Échec de transmission. Pas de file d’envoi hors connexion.
- **Succès** — Réponse HTTP favorable autre que HTML, champs vidés et confirmation adaptée.
- **Limites** — Branche conditionnelle examinée dans le code. Une réponse favorable ne prouve pas la réception finale par un destinataire.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE245 · Mode formulaire avec service configuré

Vitrine mimt.ca · `/en/business/#demo` · **Implémenté, non prouvé en production**

- **Parcours** — Si une adresse de service est fournie à la compilation, envoyer le type, la langue, les champs, le choix marketing, la page et l’heure par requête JSON.
- **Conditions et autorisations** — Uniquement dans cette configuration. Protection contre deux soumissions simultanées.
- **Chargement** — État occupé, bouton désactivé et attente maximale de 15 s.
- **Vide** — Les champs requis sont vérifiés avant la demande.
- **Erreur** — Échec HTTP, redirection, réponse HTML ou délai dépassé, envoi non confirmé et données de saisie conservées.
- **Hors ligne** — Échec de transmission. Pas de file d’envoi hors connexion.
- **Succès** — Réponse HTTP favorable autre que HTML, champs vidés et confirmation adaptée.
- **Limites** — Branche conditionnelle examinée dans le code. Une réponse favorable ne prouve pas la réception finale par un destinataire.
- **Sources** — [LeadForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/LeadForm.tsx)

## SITE246 · Rémunération et admission au programme

Vitrine mimt.ca · `/affilies/#aff-model` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le modèle puis consulter les engagements et la candidature. Les paiements sont annoncés après approbation et contrat.
- **Conditions et autorisations** — Base de 20 % du revenu net hors taxes et remboursements, 12 mois depuis la première facture payée, attente de 30 jours, seuil de 50 $ CA. Premier lien admissible dans les 60 jours.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — L’utilisateur distingue les conditions types et celles du futur contrat.
- **Limites** — Aucune activation ni commission à la lecture. Conditions individuelles susceptibles de varier.
- **Sources** — [AffiliatesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AffiliatesPage.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## SITE247 · Rémunération et admission au programme

Vitrine mimt.ca · `/en/affiliates/#aff-model` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le modèle puis consulter les engagements et la candidature. Les paiements sont annoncés après approbation et contrat.
- **Conditions et autorisations** — Base de 20 % du revenu net hors taxes et remboursements, 12 mois depuis la première facture payée, attente de 30 jours, seuil de 50 $ CA. Premier lien admissible dans les 60 jours.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — L’utilisateur distingue les conditions types et celles du futur contrat.
- **Limites** — Aucune activation ni commission à la lecture. Conditions individuelles susceptibles de varier.
- **Sources** — [AffiliatesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AffiliatesPage.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## SITE248 · Règles de recommandation

Vitrine mimt.ca · `/affilies/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les obligations de signalement d’un lien rémunéré, les engagements, la FAQ et les conditions générales.
- **Conditions et autorisations** — Admission soumise à examen puis signature du contrat. Espace accessible avec le téléphone déclaré.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Accès au formulaire de demande.
- **Limites** — La signature et la gestion des commissions se déroulent hors de cette page.
- **Sources** — [AffiliatesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AffiliatesPage.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## SITE249 · Règles de recommandation

Vitrine mimt.ca · `/en/affiliates/` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les obligations de signalement d’un lien rémunéré, les engagements, la FAQ et les conditions générales.
- **Conditions et autorisations** — Admission soumise à examen puis signature du contrat. Espace accessible avec le téléphone déclaré.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Accès au formulaire de demande.
- **Limites** — La signature et la gestion des commissions se déroulent hors de cette page.
- **Sources** — [AffiliatesPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AffiliatesPage.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts)

## SITE250 · Candidature · Identité et entreprise

Vitrine mimt.ca · `/affilies/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Remplir le nom légal, éventuellement le nom de l’entreprise, le courriel, le téléphone et la province ou le territoire.
- **Conditions et autorisations** — Noms de 120 caractères maximum, courriel 200, téléphone 30. Québec présélectionné parmi 13 provinces et territoires. Cellulaire recommandé pour la connexion par texto.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Entreprise facultative. Les autres champs sont requis.
- **Erreur** — Un téléphone refusé par le serveur appelle une consigne de numéro canadien à dix chiffres.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le formulaire prépare les coordonnées déclarées.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE251 · Candidature · Identité et entreprise

Vitrine mimt.ca · `/en/affiliates/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Remplir le nom légal, éventuellement le nom de l’entreprise, le courriel, le téléphone et la province ou le territoire.
- **Conditions et autorisations** — Noms de 120 caractères maximum, courriel 200, téléphone 30. Québec présélectionné parmi 13 provinces et territoires. Cellulaire recommandé pour la connexion par texto.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Entreprise facultative. Les autres champs sont requis.
- **Erreur** — Un téléphone refusé par le serveur appelle une consigne de numéro canadien à dix chiffres.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le formulaire prépare les coordonnées déclarées.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE252 · Candidature · Public et canaux

Vitrine mimt.ca · `/affilies/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir moins de 1 000, 1 000 à 10 000, 10 000 à 50 000 ou plus de 50 000 personnes. Cocher site ou blogue, réseaux sociaux, vidéo, infolettre consentie, balado, en personne, communauté ou autre.
- **Conditions et autorisations** — Première tranche par défaut, au moins un canal requis.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Tous les canaux décochés au départ.
- **Erreur** — Sans canal, message de choix obligatoire et aucun envoi.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Un ou plusieurs canaux peuvent accompagner la taille d’audience.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE253 · Candidature · Public et canaux

Vitrine mimt.ca · `/en/affiliates/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir moins de 1 000, 1 000 à 10 000, 10 000 à 50 000 ou plus de 50 000 personnes. Cocher site ou blogue, réseaux sociaux, vidéo, infolettre consentie, balado, en personne, communauté ou autre.
- **Conditions et autorisations** — Première tranche par défaut, au moins un canal requis.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Tous les canaux décochés au départ.
- **Erreur** — Sans canal, message de choix obligatoire et aucun envoi.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Un ou plusieurs canaux peuvent accompagner la taille d’audience.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE254 · Candidature · Renseignements fiscaux

Vitrine mimt.ca · `/affilies/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Renseigner éventuellement TPS ou TVH et TVQ.
- **Conditions et autorisations** — 20 caractères maximum chacun. Les valeurs vides sont omises du corps.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les deux champs peuvent rester vides.
- **Erreur** — Une erreur 400 invite à contrôler le courriel et les numéros fiscaux. Ne pas joindre ces numéros à une demande d’assistance.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les champs remplis suivent la demande chiffrée selon l’avis du site.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE255 · Candidature · Renseignements fiscaux

Vitrine mimt.ca · `/en/affiliates/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Renseigner éventuellement TPS ou TVH et TVQ.
- **Conditions et autorisations** — 20 caractères maximum chacun. Les valeurs vides sont omises du corps.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Les deux champs peuvent rester vides.
- **Erreur** — Une erreur 400 invite à contrôler le courriel et les numéros fiscaux. Ne pas joindre ces numéros à une demande d’assistance.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les champs remplis suivent la demande chiffrée selon l’avis du site.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE256 · Candidature · Consentement et admissibilité

Vitrine mimt.ca · `/affilies/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Lire l’avis Loi 25 et ouvrir la politique. Confirmer séparément l’utilisation des données et avoir au moins 18 ans. Les communications marketing sont indépendantes.
- **Conditions et autorisations** — Les deux premières cases sont obligatoires. Marketing décoché. Une demande refusée est annoncée supprimée 90 jours après décision.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun accord implicite.
- **Erreur** — Le navigateur bloque la soumission si une attestation requise manque.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Version de l’avis et consentements associés à la demande.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE257 · Candidature · Consentement et admissibilité

Vitrine mimt.ca · `/en/affiliates/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Lire l’avis Loi 25 et ouvrir la politique. Confirmer séparément l’utilisation des données et avoir au moins 18 ans. Les communications marketing sont indépendantes.
- **Conditions et autorisations** — Les deux premières cases sont obligatoires. Marketing décoché. Une demande refusée est annoncée supprimée 90 jours après décision.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Aucun accord implicite.
- **Erreur** — Le navigateur bloque la soumission si une attestation requise manque.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Version de l’avis et consentements associés à la demande.
- **Limites** — Préparation locale. La candidature n’active pas un contrat.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/affiliates.ts) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE258 · Transmission de la candidature

Vitrine mimt.ca · `/affilies/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Soumettre la demande à POST /v1/public/affiliates/applications avec la langue et les attestations.
- **Conditions et autorisations** — JavaScript requis, attente de 3 s après affichage, contrôle antispam. Limites par IP de 5 par heure et 10 par 24 h, plafond global de 200 par 24 h.
- **Chargement** — Bouton inactif avant hydratation ou pendant envoi, requête limitée à 15 s.
- **Vide** — Champ antispam rempli ou attestations absentes, pas de transmission normale.
- **Erreur** — Trop tôt, invitation à réessayer dans trois secondes. Erreurs 400, téléphone et 429 distinguées. Autres erreurs, réception non confirmée et données conservées.
- **Hors ligne** — Requête impossible sans réseau. Pas de secours transmettant les numéros fiscaux.
- **Succès** — Seuls HTTP 202 et un indicateur de réception vrai déclenchent le message de réception et le retrait des valeurs du formulaire.
- **Limites** — L’examen, le contrat et les communications ultérieures sont séparés. Aucune demande exécutée.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE259 · Transmission de la candidature

Vitrine mimt.ca · `/en/affiliates/#demande` · **Implémenté, non prouvé en production**

- **Parcours** — Soumettre la demande à POST /v1/public/affiliates/applications avec la langue et les attestations.
- **Conditions et autorisations** — JavaScript requis, attente de 3 s après affichage, contrôle antispam. Limites par IP de 5 par heure et 10 par 24 h, plafond global de 200 par 24 h.
- **Chargement** — Bouton inactif avant hydratation ou pendant envoi, requête limitée à 15 s.
- **Vide** — Champ antispam rempli ou attestations absentes, pas de transmission normale.
- **Erreur** — Trop tôt, invitation à réessayer dans trois secondes. Erreurs 400, téléphone et 429 distinguées. Autres erreurs, réception non confirmée et données conservées.
- **Hors ligne** — Requête impossible sans réseau. Pas de secours transmettant les numéros fiscaux.
- **Succès** — Seuls HTTP 202 et un indicateur de réception vrai déclenchent le message de réception et le retrait des valeurs du formulaire.
- **Limites** — L’examen, le contrat et les communications ultérieures sont séparés. Aucune demande exécutée.
- **Sources** — [AffiliateForm.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AffiliateForm.tsx) · [affiliates.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/affiliates.ts)

## SITE260 · Animation du pilote · Renvoi

Vitrine mimt.ca · `/#pilote` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un des trois onglets. Observer la demande de renvoi après 17 h et le contrôle illustratif de Premium.
- **Conditions et autorisations** — Exemple scénarisé local. Après la fin, rotation toutes les 3,2 s sauf survol ou mouvement réduit.
- **Chargement** — Début après 400 ms puis une lettre toutes les 38 ms. Après 500 ms, une étape toutes les 900 ms. En mouvement réduit, résultat immédiat.
- **Vide** — L’exemple de renvoi apparaît par défaut.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Proposition de 17 h à 9 h puis confirmation simulée.
- **Limites** — Aucun appel, transcription, réservation ou changement de réglage réel. La confirmation fait partie de l’exemple.
- **Sources** — [PilotShowcase.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PilotShowcase.tsx)

## SITE261 · Animation du pilote · Renvoi

Vitrine mimt.ca · `/en/#pilot` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un des trois onglets. Observer la demande de renvoi après 17 h et le contrôle illustratif de Premium.
- **Conditions et autorisations** — Exemple scénarisé local. Après la fin, rotation toutes les 3,2 s sauf survol ou mouvement réduit.
- **Chargement** — Début après 400 ms puis une lettre toutes les 38 ms. Après 500 ms, une étape toutes les 900 ms. En mouvement réduit, résultat immédiat.
- **Vide** — L’exemple de renvoi apparaît par défaut.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Proposition de 17 h à 9 h puis confirmation simulée.
- **Limites** — Aucun appel, transcription, réservation ou changement de réglage réel. La confirmation fait partie de l’exemple.
- **Sources** — [PilotShowcase.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PilotShowcase.tsx)

## SITE262 · Animation du pilote · Messagerie vocale

Vitrine mimt.ca · `/#pilote` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un des trois onglets. Observer la synthèse fictive de trois messages transcrits en français.
- **Conditions et autorisations** — Exemple scénarisé local. Après la fin, rotation toutes les 3,2 s sauf survol ou mouvement réduit.
- **Chargement** — Début après 400 ms puis une lettre toutes les 38 ms. Après 500 ms, une étape toutes les 900 ms. En mouvement réduit, résultat immédiat.
- **Vide** — L’exemple de renvoi apparaît par défaut.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Exemple de classement avec une urgence et deux rappels.
- **Limites** — Aucun appel, transcription, réservation ou changement de réglage réel. La confirmation fait partie de l’exemple.
- **Sources** — [PilotShowcase.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PilotShowcase.tsx)

## SITE263 · Animation du pilote · Messagerie vocale

Vitrine mimt.ca · `/en/#pilot` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un des trois onglets. Observer la synthèse fictive de trois messages transcrits en français.
- **Conditions et autorisations** — Exemple scénarisé local. Après la fin, rotation toutes les 3,2 s sauf survol ou mouvement réduit.
- **Chargement** — Début après 400 ms puis une lettre toutes les 38 ms. Après 500 ms, une étape toutes les 900 ms. En mouvement réduit, résultat immédiat.
- **Vide** — L’exemple de renvoi apparaît par défaut.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Exemple de classement avec une urgence et deux rappels.
- **Limites** — Aucun appel, transcription, réservation ou changement de réglage réel. La confirmation fait partie de l’exemple.
- **Sources** — [PilotShowcase.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PilotShowcase.tsx)

## SITE264 · Animation du pilote · Nouveau numéro

Vitrine mimt.ca · `/#pilote` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un des trois onglets. Observer la recherche simulée d’un numéro facile en 438.
- **Conditions et autorisations** — Exemple scénarisé local. Après la fin, rotation toutes les 3,2 s sauf survol ou mouvement réduit.
- **Chargement** — Début après 400 ms puis une lettre toutes les 38 ms. Après 500 ms, une étape toutes les 900 ms. En mouvement réduit, résultat immédiat.
- **Vide** — L’exemple de renvoi apparaît par défaut.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le scénario affiche 12 résultats dont 2 faciles et une réservation fictive de 10 minutes.
- **Limites** — Aucun appel, transcription, réservation ou changement de réglage réel. La confirmation fait partie de l’exemple.
- **Sources** — [PilotShowcase.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PilotShowcase.tsx)

## SITE265 · Animation du pilote · Nouveau numéro

Vitrine mimt.ca · `/en/#pilot` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir un des trois onglets. Observer la recherche simulée d’un numéro facile en 438.
- **Conditions et autorisations** — Exemple scénarisé local. Après la fin, rotation toutes les 3,2 s sauf survol ou mouvement réduit.
- **Chargement** — Début après 400 ms puis une lettre toutes les 38 ms. Après 500 ms, une étape toutes les 900 ms. En mouvement réduit, résultat immédiat.
- **Vide** — L’exemple de renvoi apparaît par défaut.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le scénario affiche 12 résultats dont 2 faciles et une réservation fictive de 10 minutes.
- **Limites** — Aucun appel, transcription, réservation ou changement de réglage réel. La confirmation fait partie de l’exemple.
- **Sources** — [PilotShowcase.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/PilotShowcase.tsx)

## SITE266 · Démo IA · Disponibilité

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — La page lit GET /v1/public/ai-demo/status pour déterminer si la démonstration répond.
- **Conditions et autorisations** — La démonstration doit être activée et la passerelle IA configurée.
- **Chargement** — Lecture à l’ouverture. Pas d’indicateur de délai dédié.
- **Vide** — Aucun scénario choisi au départ.
- **Erreur** — Échec réseau ou réponse négative, bascule sur l’invitation à demander une démonstration.
- **Hors ligne** — Aucune conversation IA locale.
- **Succès** — Les scénarios sont utilisables en cas de disponibilité. Sinon un lien mène à la demande de démonstration Affaires.
- **Limites** — Pendant la vérification les scénarios sont déjà rendus. Une sélection reste possible tant que la réponse négative n’est pas reçue.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE267 · Démo IA · Disponibilité

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — La page lit GET /v1/public/ai-demo/status pour déterminer si la démonstration répond.
- **Conditions et autorisations** — La démonstration doit être activée et la passerelle IA configurée.
- **Chargement** — Lecture à l’ouverture. Pas d’indicateur de délai dédié.
- **Vide** — Aucun scénario choisi au départ.
- **Erreur** — Échec réseau ou réponse négative, bascule sur l’invitation à demander une démonstration.
- **Hors ligne** — Aucune conversation IA locale.
- **Succès** — Les scénarios sont utilisables en cas de disponibilité. Sinon un lien mène à la demande de démonstration Affaires.
- **Limites** — Pendant la vérification les scénarios sont déjà rendus. Une sélection reste possible tant que la réponse négative n’est pas reçue.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE268 · Démo IA · Disponibilité

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — La page lit GET /v1/public/ai-demo/status pour déterminer si la démonstration répond.
- **Conditions et autorisations** — La démonstration doit être activée et la passerelle IA configurée.
- **Chargement** — Lecture à l’ouverture. Pas d’indicateur de délai dédié.
- **Vide** — Aucun scénario choisi au départ.
- **Erreur** — Échec réseau ou réponse négative, bascule sur l’invitation à demander une démonstration.
- **Hors ligne** — Aucune conversation IA locale.
- **Succès** — Les scénarios sont utilisables en cas de disponibilité. Sinon un lien mène à la demande de démonstration Affaires.
- **Limites** — Pendant la vérification les scénarios sont déjà rendus. Une sélection reste possible tant que la réponse négative n’est pas reçue.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE269 · Démo IA · Disponibilité

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — La page lit GET /v1/public/ai-demo/status pour déterminer si la démonstration répond.
- **Conditions et autorisations** — La démonstration doit être activée et la passerelle IA configurée.
- **Chargement** — Lecture à l’ouverture. Pas d’indicateur de délai dédié.
- **Vide** — Aucun scénario choisi au départ.
- **Erreur** — Échec réseau ou réponse négative, bascule sur l’invitation à demander une démonstration.
- **Hors ligne** — Aucune conversation IA locale.
- **Succès** — Les scénarios sont utilisables en cas de disponibilité. Sinon un lien mène à la demande de démonstration Affaires.
- **Limites** — Pendant la vérification les scénarios sont déjà rendus. Une sélection reste possible tant que la réponse négative n’est pas reçue.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE270 · Démo IA · Choix de langue et traitement

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — La langue de la page choisit fr-CA ou en-CA. Lire les mentions sur la transcription, le traitement du texte et les données à ne pas partager.
- **Conditions et autorisations** — Le navigateur peut utiliser Google ou Apple pour transcrire. Le texte est destiné à Claude par Anthropic.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page déclare ne pas conserver le contenu de la conversation.
- **Limites** — Aucune vérification externe de la conservation par les tiers. Ne pas saisir de données personnelles.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE271 · Démo IA · Choix de langue et traitement

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — La langue de la page choisit fr-CA ou en-CA. Lire les mentions sur la transcription, le traitement du texte et les données à ne pas partager.
- **Conditions et autorisations** — Le navigateur peut utiliser Google ou Apple pour transcrire. Le texte est destiné à Claude par Anthropic.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page déclare ne pas conserver le contenu de la conversation.
- **Limites** — Aucune vérification externe de la conservation par les tiers. Ne pas saisir de données personnelles.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE272 · Démo IA · Choix de langue et traitement

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — La langue de la page choisit fr-CA ou en-CA. Lire les mentions sur la transcription, le traitement du texte et les données à ne pas partager.
- **Conditions et autorisations** — Le navigateur peut utiliser Google ou Apple pour transcrire. Le texte est destiné à Claude par Anthropic.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page déclare ne pas conserver le contenu de la conversation.
- **Limites** — Aucune vérification externe de la conservation par les tiers. Ne pas saisir de données personnelles.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE273 · Démo IA · Choix de langue et traitement

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — La langue de la page choisit fr-CA ou en-CA. Lire les mentions sur la transcription, le traitement du texte et les données à ne pas partager.
- **Conditions et autorisations** — Le navigateur peut utiliser Google ou Apple pour transcrire. Le texte est destiné à Claude par Anthropic.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — Aucun état d’erreur local prévu pour ce contenu. Une route inconnue relève de la page 404.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page déclare ne pas conserver le contenu de la conversation.
- **Limites** — Aucune vérification externe de la conservation par les tiers. Ne pas saisir de données personnelles.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE274 · Démo IA · Voix et microphone

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Utiliser le bouton voix, actif par défaut. La reconnaissance du navigateur écoute une intervention à la fois, présente le texte provisoire et envoie le résultat final non vide.
- **Conditions et autorisations** — Navigateur compatible et permission microphone pour parler. Bouton de parole actif pendant l’écoute.
- **Chargement** — Phase d’écoute ou de parole dans le journal et minuterie.
- **Vide** — Résultat vocal vide, attente d’une nouvelle intervention.
- **Erreur** — L’erreur de reconnaissance n’a pas de texte dédié. La saisie au clavier reste prévue.
- **Hors ligne** — Pas de traitement IA hors connexion.
- **Succès** — La synthèse vocale lit la réponse si disponible. Basculer la voix interrompt synthèse et reconnaissance.
- **Limites** — Les permissions dépendent du navigateur. Aucun test matériel.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE275 · Démo IA · Voix et microphone

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Utiliser le bouton voix, actif par défaut. La reconnaissance du navigateur écoute une intervention à la fois, présente le texte provisoire et envoie le résultat final non vide.
- **Conditions et autorisations** — Navigateur compatible et permission microphone pour parler. Bouton de parole actif pendant l’écoute.
- **Chargement** — Phase d’écoute ou de parole dans le journal et minuterie.
- **Vide** — Résultat vocal vide, attente d’une nouvelle intervention.
- **Erreur** — L’erreur de reconnaissance n’a pas de texte dédié. La saisie au clavier reste prévue.
- **Hors ligne** — Pas de traitement IA hors connexion.
- **Succès** — La synthèse vocale lit la réponse si disponible. Basculer la voix interrompt synthèse et reconnaissance.
- **Limites** — Les permissions dépendent du navigateur. Aucun test matériel.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE276 · Démo IA · Voix et microphone

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Utiliser le bouton voix, actif par défaut. La reconnaissance du navigateur écoute une intervention à la fois, présente le texte provisoire et envoie le résultat final non vide.
- **Conditions et autorisations** — Navigateur compatible et permission microphone pour parler. Bouton de parole actif pendant l’écoute.
- **Chargement** — Phase d’écoute ou de parole dans le journal et minuterie.
- **Vide** — Résultat vocal vide, attente d’une nouvelle intervention.
- **Erreur** — L’erreur de reconnaissance n’a pas de texte dédié. La saisie au clavier reste prévue.
- **Hors ligne** — Pas de traitement IA hors connexion.
- **Succès** — La synthèse vocale lit la réponse si disponible. Basculer la voix interrompt synthèse et reconnaissance.
- **Limites** — Les permissions dépendent du navigateur. Aucun test matériel.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE277 · Démo IA · Voix et microphone

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Utiliser le bouton voix, actif par défaut. La reconnaissance du navigateur écoute une intervention à la fois, présente le texte provisoire et envoie le résultat final non vide.
- **Conditions et autorisations** — Navigateur compatible et permission microphone pour parler. Bouton de parole actif pendant l’écoute.
- **Chargement** — Phase d’écoute ou de parole dans le journal et minuterie.
- **Vide** — Résultat vocal vide, attente d’une nouvelle intervention.
- **Erreur** — L’erreur de reconnaissance n’a pas de texte dédié. La saisie au clavier reste prévue.
- **Hors ligne** — Pas de traitement IA hors connexion.
- **Succès** — La synthèse vocale lit la réponse si disponible. Basculer la voix interrompt synthèse et reconnaissance.
- **Limites** — Les permissions dépendent du navigateur. Aucun test matériel.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE278 · Démo IA · Réponse au clavier

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir une réponse et activer Envoyer. Le navigateur joint l’historique courant, le scénario et la langue à POST /v1/public/ai-demo.
- **Conditions et autorisations** — 400 caractères par message, 24 tours cumulés. 60 requêtes par IP et par heure, 12 démarrages par IP et par jour, budget journalier global configurable.
- **Chargement** — Envoi et saisie désactivés pendant connexion ou réflexion.
- **Vide** — Une réponse blanche ne peut pas être envoyée.
- **Erreur** — 429, demande de réessayer plus tard. Autres erreurs de service, indisponibilité ou affichage du message d’erreur.
- **Hors ligne** — Requête impossible sans réseau. Aucun stockage du brouillon pour envoi différé.
- **Succès** — Le journal affiche les bulles et peut revenir en écoute, demander une reformulation ou terminer.
- **Limites** — Aucun délai maximal de requête explicite dans le composant. Le premier appel suppose une réponse JSON valide.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE279 · Démo IA · Réponse au clavier

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir une réponse et activer Envoyer. Le navigateur joint l’historique courant, le scénario et la langue à POST /v1/public/ai-demo.
- **Conditions et autorisations** — 400 caractères par message, 24 tours cumulés. 60 requêtes par IP et par heure, 12 démarrages par IP et par jour, budget journalier global configurable.
- **Chargement** — Envoi et saisie désactivés pendant connexion ou réflexion.
- **Vide** — Une réponse blanche ne peut pas être envoyée.
- **Erreur** — 429, demande de réessayer plus tard. Autres erreurs de service, indisponibilité ou affichage du message d’erreur.
- **Hors ligne** — Requête impossible sans réseau. Aucun stockage du brouillon pour envoi différé.
- **Succès** — Le journal affiche les bulles et peut revenir en écoute, demander une reformulation ou terminer.
- **Limites** — Aucun délai maximal de requête explicite dans le composant. Le premier appel suppose une réponse JSON valide.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE280 · Démo IA · Réponse au clavier

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir une réponse et activer Envoyer. Le navigateur joint l’historique courant, le scénario et la langue à POST /v1/public/ai-demo.
- **Conditions et autorisations** — 400 caractères par message, 24 tours cumulés. 60 requêtes par IP et par heure, 12 démarrages par IP et par jour, budget journalier global configurable.
- **Chargement** — Envoi et saisie désactivés pendant connexion ou réflexion.
- **Vide** — Une réponse blanche ne peut pas être envoyée.
- **Erreur** — 429, demande de réessayer plus tard. Autres erreurs de service, indisponibilité ou affichage du message d’erreur.
- **Hors ligne** — Requête impossible sans réseau. Aucun stockage du brouillon pour envoi différé.
- **Succès** — Le journal affiche les bulles et peut revenir en écoute, demander une reformulation ou terminer.
- **Limites** — Aucun délai maximal de requête explicite dans le composant. Le premier appel suppose une réponse JSON valide.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE281 · Démo IA · Réponse au clavier

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Saisir une réponse et activer Envoyer. Le navigateur joint l’historique courant, le scénario et la langue à POST /v1/public/ai-demo.
- **Conditions et autorisations** — 400 caractères par message, 24 tours cumulés. 60 requêtes par IP et par heure, 12 démarrages par IP et par jour, budget journalier global configurable.
- **Chargement** — Envoi et saisie désactivés pendant connexion ou réflexion.
- **Vide** — Une réponse blanche ne peut pas être envoyée.
- **Erreur** — 429, demande de réessayer plus tard. Autres erreurs de service, indisponibilité ou affichage du message d’erreur.
- **Hors ligne** — Requête impossible sans réseau. Aucun stockage du brouillon pour envoi différé.
- **Succès** — Le journal affiche les bulles et peut revenir en écoute, demander une reformulation ou terminer.
- **Limites** — Aucun délai maximal de requête explicite dans le composant. Le premier appel suppose une réponse JSON valide.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE282 · Démo IA · Fin et compte rendu

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Raccrocher interrompt les fonctions vocales et ramène aux scénarios. Une fin annoncée par l’IA peut afficher un titre et des lignes simulant le texto commercial.
- **Conditions et autorisations** — Aucun réel commerce contacté. À la limite de 24 tours la réponse de fin ne contient pas de compte rendu.
- **Chargement** — Le compteur de conversation s’arrête en fin ou erreur.
- **Vide** — Aucun ticket, l’encadré reste absent.
- **Erreur** — La sortie de secours reste proposée en cas d’erreur.
- **Hors ligne** — Raccrochage local possible, aucune nouvelle réponse distante.
- **Succès** — Après conclusion ou erreur, demander une démonstration ou essayer un autre scénario.
- **Limites** — Le reçu est un aperçu. Aucun envoi de SMS établi par cette interface.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE283 · Démo IA · Fin et compte rendu

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Raccrocher interrompt les fonctions vocales et ramène aux scénarios. Une fin annoncée par l’IA peut afficher un titre et des lignes simulant le texto commercial.
- **Conditions et autorisations** — Aucun réel commerce contacté. À la limite de 24 tours la réponse de fin ne contient pas de compte rendu.
- **Chargement** — Le compteur de conversation s’arrête en fin ou erreur.
- **Vide** — Aucun ticket, l’encadré reste absent.
- **Erreur** — La sortie de secours reste proposée en cas d’erreur.
- **Hors ligne** — Raccrochage local possible, aucune nouvelle réponse distante.
- **Succès** — Après conclusion ou erreur, demander une démonstration ou essayer un autre scénario.
- **Limites** — Le reçu est un aperçu. Aucun envoi de SMS établi par cette interface.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE284 · Démo IA · Fin et compte rendu

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Raccrocher interrompt les fonctions vocales et ramène aux scénarios. Une fin annoncée par l’IA peut afficher un titre et des lignes simulant le texto commercial.
- **Conditions et autorisations** — Aucun réel commerce contacté. À la limite de 24 tours la réponse de fin ne contient pas de compte rendu.
- **Chargement** — Le compteur de conversation s’arrête en fin ou erreur.
- **Vide** — Aucun ticket, l’encadré reste absent.
- **Erreur** — La sortie de secours reste proposée en cas d’erreur.
- **Hors ligne** — Raccrochage local possible, aucune nouvelle réponse distante.
- **Succès** — Après conclusion ou erreur, demander une démonstration ou essayer un autre scénario.
- **Limites** — Le reçu est un aperçu. Aucun envoi de SMS établi par cette interface.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE285 · Démo IA · Fin et compte rendu

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Raccrocher interrompt les fonctions vocales et ramène aux scénarios. Une fin annoncée par l’IA peut afficher un titre et des lignes simulant le texto commercial.
- **Conditions et autorisations** — Aucun réel commerce contacté. À la limite de 24 tours la réponse de fin ne contient pas de compte rendu.
- **Chargement** — Le compteur de conversation s’arrête en fin ou erreur.
- **Vide** — Aucun ticket, l’encadré reste absent.
- **Erreur** — La sortie de secours reste proposée en cas d’erreur.
- **Hors ligne** — Raccrochage local possible, aucune nouvelle réponse distante.
- **Succès** — Après conclusion ou erreur, demander une démonstration ou essayer un autre scénario.
- **Limites** — Le reçu est un aperçu. Aucun envoi de SMS établi par cette interface.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE286 · Scénario IA · Restaurant

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Présenter une commande à emporter au commerce fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Commande proposée sous forme de dialogue et de récapitulatif éventuel.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE287 · Scénario IA · Restaurant

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Présenter une commande à emporter au commerce fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Commande proposée sous forme de dialogue et de récapitulatif éventuel.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE288 · Scénario IA · Restaurant

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Présenter une commande à emporter au commerce fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Commande proposée sous forme de dialogue et de récapitulatif éventuel.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE289 · Scénario IA · Restaurant

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Présenter une commande à emporter au commerce fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Commande proposée sous forme de dialogue et de récapitulatif éventuel.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE290 · Scénario IA · Service à la clientèle

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander le suivi d’une commande d’exemple dans une boutique fictive.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Réponse de support et éventuelle note de suivi.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE291 · Scénario IA · Service à la clientèle

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander le suivi d’une commande d’exemple dans une boutique fictive.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Réponse de support et éventuelle note de suivi.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE292 · Scénario IA · Service à la clientèle

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander le suivi d’une commande d’exemple dans une boutique fictive.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Réponse de support et éventuelle note de suivi.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE293 · Scénario IA · Service à la clientèle

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander le suivi d’une commande d’exemple dans une boutique fictive.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Réponse de support et éventuelle note de suivi.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE294 · Scénario IA · Rendez-vous

Vitrine mimt.ca · `/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander une plage de rendez-vous à un salon fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Simulation de prise de rendez-vous avec fiche éventuelle.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE295 · Scénario IA · Rendez-vous

Vitrine mimt.ca · `/en/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander une plage de rendez-vous à un salon fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Simulation de prise de rendez-vous avec fiche éventuelle.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE296 · Scénario IA · Rendez-vous

Vitrine mimt.ca · `/affaires/#essai-ia` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander une plage de rendez-vous à un salon fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Simulation de prise de rendez-vous avec fiche éventuelle.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE297 · Scénario IA · Rendez-vous

Vitrine mimt.ca · `/en/business/#try-ai` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir la carte d’appel. Demander une plage de rendez-vous à un salon fictif.
- **Conditions et autorisations** — Démonstration publique configurée, en français ou anglais. Les plafonds du service s’appliquent.
- **Chargement** — Sonnerie simulée 900 ms puis envoi de la demande initiale.
- **Vide** — La conversation commence avec un historique vide pour obtenir une salutation.
- **Erreur** — Une saturation affiche une invitation à réessayer. Un échec d’initialisation affiche une indisponibilité.
- **Hors ligne** — Démonstration impossible sans service réseau.
- **Succès** — Simulation de prise de rendez-vous avec fiche éventuelle.
- **Limites** — Aucun appel téléphonique réel. Le service d’IA n’a pas été sollicité pour cet audit.
- **Sources** — [AiDemo.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/AiDemo.tsx) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/aiDemo.ts) · [aiDemo.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/api/src/routes/aiDemo.ts)

## SITE298 · Récompenses · Vérifier le cellulaire

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca/connexion/texto pour la vérification par code.
- **Conditions et autorisations** — Une fois par numéro. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 150 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE299 · Récompenses · Vérifier le cellulaire

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca/connexion/texto pour la vérification par code.
- **Conditions et autorisations** — Une fois par numéro. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 150 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE300 · Récompenses · Choisir un identifiant

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca/compte pour choisir son @nom.
- **Conditions et autorisations** — Identifiant requis pour les échanges entre applications. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 300 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE301 · Récompenses · Choisir un identifiant

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca/compte pour choisir son @nom.
- **Conditions et autorisations** — Identifiant requis pour les échanges entre applications. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 300 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE302 · Récompenses · Autoriser les notifications

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Rejoindre app.mimt.ca/compte pour activer les notifications.
- **Conditions et autorisations** — Autorisation du navigateur ou de l’appareil à traiter dans l’application. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 150 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE303 · Récompenses · Autoriser les notifications

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Rejoindre app.mimt.ca/compte pour activer les notifications.
- **Conditions et autorisations** — Autorisation du navigateur ou de l’appareil à traiter dans l’application. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 150 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE304 · Récompenses · Obtenir une ligne

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le lien app.mimt.ca/numero pour un premier numéro canadien.
- **Conditions et autorisations** — Forfait admissible payant. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 600 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE305 · Récompenses · Obtenir une ligne

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le lien app.mimt.ca/numero pour un premier numéro canadien.
- **Conditions et autorisations** — Forfait admissible payant. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — 600 points annoncés.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE306 · Récompenses · Parrainage

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca/missions pour le lien personnel.
- **Conditions et autorisations** — Premier mois payé par le proche requis. Le partage général du site ne suffit pas. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page annonce un mois Premium chacun et 1 000 points pour le parrain.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE307 · Récompenses · Parrainage

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca/missions pour le lien personnel.
- **Conditions et autorisations** — Premier mois payé par le proche requis. Le partage général du site ne suffit pas. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — La page annonce un mois Premium chacun et 1 000 points pour le parrain.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE308 · Récompenses · Annuel

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le lien des forfaits annuels admissibles.
- **Conditions et autorisations** — Douze mois pour le prix de onze, paiement annuel requis. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Économie équivalente à un mois sur les formules admissibles.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE309 · Récompenses · Annuel

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le lien des forfaits annuels admissibles.
- **Conditions et autorisations** — Douze mois pour le prix de onze, paiement annuel requis. Missions vérifiées côté serveur une fois par compte.
- **Chargement** — HTML exporté à la compilation. Aucun chargement de données pour le texte.
- **Vide** — Sans objet pour le texte fixe.
- **Erreur** — La vitrine ne reçoit pas le résultat de l’action dans l’application.
- **Hors ligne** — Une page déjà ouverte reste lisible. Aucune garantie de chargement initial sans réseau.
- **Succès** — Économie équivalente à un mois sur les formules admissibles.
- **Limites** — La vitrine n’accorde aucun avantage. Le total de démarrage de 1 200 points ne compte pas l’installation native. Aucune récompense pour une note ou un avis.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [growth.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/growth.ts)

## SITE310 · Catalogue des échanges

Vitrine mimt.ca · `/recompenses/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter le tableau des primes puis rejoindre le portefeuille dans l’application pour échanger les points.
- **Conditions et autorisations** — Forfaits payants, 30 min pour 300 points jusqu’à 4 fois par mois, 100 min pour 1 000 jusqu’à 2 fois et 50 textos pour 250 jusqu’à 4 fois. Gratuit, 60 minutes internes pour 150 jusqu’à 4 fois. Sept jours sans publicité pour 200 jusqu’à 4 fois si la publicité s’applique. Facturation Web admissible, 5 $ pour 2 000 points une fois par mois.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les offres actives et leurs coûts sont affichés.
- **Limites** — Les limites précises viennent du catalogue partagé. La page publique indique l’existence d’un plafond mensuel. Les points ne sont pas monnayables et peuvent être retirés après remboursement.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## SITE311 · Catalogue des échanges

Vitrine mimt.ca · `/en/rewards/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter le tableau des primes puis rejoindre le portefeuille dans l’application pour échanger les points.
- **Conditions et autorisations** — Forfaits payants, 30 min pour 300 points jusqu’à 4 fois par mois, 100 min pour 1 000 jusqu’à 2 fois et 50 textos pour 250 jusqu’à 4 fois. Gratuit, 60 minutes internes pour 150 jusqu’à 4 fois. Sept jours sans publicité pour 200 jusqu’à 4 fois si la publicité s’applique. Facturation Web admissible, 5 $ pour 2 000 points une fois par mois.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les offres actives et leurs coûts sont affichés.
- **Limites** — Les limites précises viennent du catalogue partagé. La page publique indique l’existence d’un plafond mensuel. Les points ne sont pas monnayables et peuvent être retirés après remboursement.
- **Sources** — [RewardsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/RewardsPage.tsx) · [points.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/packages/shared/src/points.ts)

## SITE312 · Accès à la téléphonie de bureau

Vitrine mimt.ca · `/app-web/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca, lire les conseils de micro, casque, connexion et notifications, et consulter les limites 9-1-1.
- **Conditions et autorisations** — Chrome, Edge, Firefox ou Safari récent. Même compte, réseau stable, microphone autorisé. La page indique que le navigateur doit être ouvert avec session active pour sonner.
- **Chargement** — Lien direct.
- **Vide** — Sans objet.
- **Erreur** — La page explique où corriger une autorisation de microphone refusée. Aucun diagnostic exécuté ici.
- **Hors ligne** — La téléphonie distante requiert le réseau.
- **Succès** — Le lien quitte la vitrine et dirige vers le client du téléphone.
- **Limites** — Aucune permission de micro ni appel sur cette page. Les essais de réception et d’alerte relèvent du client Web.
- **Sources** — [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx)

## SITE313 · Accès à la téléphonie de bureau

Vitrine mimt.ca · `/en/web-app/` · **Implémenté, non prouvé en production**

- **Parcours** — Ouvrir app.mimt.ca, lire les conseils de micro, casque, connexion et notifications, et consulter les limites 9-1-1.
- **Conditions et autorisations** — Chrome, Edge, Firefox ou Safari récent. Même compte, réseau stable, microphone autorisé. La page indique que le navigateur doit être ouvert avec session active pour sonner.
- **Chargement** — Lien direct.
- **Vide** — Sans objet.
- **Erreur** — La page explique où corriger une autorisation de microphone refusée. Aucun diagnostic exécuté ici.
- **Hors ligne** — La téléphonie distante requiert le réseau.
- **Succès** — Le lien quitte la vitrine et dirige vers le client du téléphone.
- **Limites** — Aucune permission de micro ni appel sur cette page. Les essais de réception et d’alerte relèvent du client Web.
- **Sources** — [WebAppPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/WebAppPage.tsx)

## SITE314 · Orientation des demandes

Vitrine mimt.ca · `/contact/` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir aide, guides, démonstration Affaires, plainte, confidentialité, accessibilité, partenariats ou affiliation. Le dépannage renvoie aussi à l’aide de l’application.
- **Conditions et autorisations** — Accès public. Le site indique de ne pas transmettre de code de connexion.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La destination spécialisée ou le formulaire de la page est proposé.
- **Limites** — Pas de consultation de l’état d’un dossier dans la vitrine.
- **Sources** — [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE315 · Orientation des demandes

Vitrine mimt.ca · `/en/contact/` · **Implémenté, non prouvé en production**

- **Parcours** — Choisir aide, guides, démonstration Affaires, plainte, confidentialité, accessibilité, partenariats ou affiliation. Le dépannage renvoie aussi à l’aide de l’application.
- **Conditions et autorisations** — Accès public. Le site indique de ne pas transmettre de code de connexion.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La destination spécialisée ou le formulaire de la page est proposé.
- **Limites** — Pas de consultation de l’état d’un dossier dans la vitrine.
- **Sources** — [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE316 · Plainte et révision

Vitrine mimt.ca · `/plaintes/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter le processus, sélectionner le sujet Plainte dans le contact et indiquer numéro concerné, date et résultat attendu. Une demande de révision est décrite pour une autre personne responsable.
- **Conditions et autorisations** — Le site annonce un accusé, un numéro de dossier et vise une réponse complète en 10 jours ouvrables.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le formulaire général et un lien de courriel avec objet sont identifiés.
- **Limites** — Aucun dépôt, courriel ou suivi de dossier pendant l’audit. Le délai annoncé reste un objectif.
- **Sources** — [ComplaintsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComplaintsPage.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE317 · Plainte et révision

Vitrine mimt.ca · `/en/complaints/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter le processus, sélectionner le sujet Plainte dans le contact et indiquer numéro concerné, date et résultat attendu. Une demande de révision est décrite pour une autre personne responsable.
- **Conditions et autorisations** — Le site annonce un accusé, un numéro de dossier et vise une réponse complète en 10 jours ouvrables.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le formulaire général et un lien de courriel avec objet sont identifiés.
- **Limites** — Aucun dépôt, courriel ou suivi de dossier pendant l’audit. Le délai annoncé reste un objectif.
- **Sources** — [ComplaintsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComplaintsPage.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE318 · Escalade au CPRST

Vitrine mimt.ca · `/plaintes/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le lien vers le service indépendant et consulter les motifs recevables, dont facturation, contrat et prestation.
- **Conditions et autorisations** — Service décrit comme gratuit pour particuliers et petites entreprises après une tentative de règlement. Les prix eux-mêmes et la confidentialité relèvent d’autres voies.
- **Chargement** — Navigation externe.
- **Vide** — Sans objet.
- **Erreur** — Pas de gestion des erreurs du tiers par MIMT.
- **Hors ligne** — Le service externe exige une connexion.
- **Succès** — Le lien ouvre le site indépendant.
- **Limites** — Aucune transmission de dossier ou vérification du traitement par le tiers.
- **Sources** — [ComplaintsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComplaintsPage.tsx)

## SITE319 · Escalade au CPRST

Vitrine mimt.ca · `/en/complaints/` · **Implémenté, non prouvé en production**

- **Parcours** — Suivre le lien vers le service indépendant et consulter les motifs recevables, dont facturation, contrat et prestation.
- **Conditions et autorisations** — Service décrit comme gratuit pour particuliers et petites entreprises après une tentative de règlement. Les prix eux-mêmes et la confidentialité relèvent d’autres voies.
- **Chargement** — Navigation externe.
- **Vide** — Sans objet.
- **Erreur** — Pas de gestion des erreurs du tiers par MIMT.
- **Hors ligne** — Le service externe exige une connexion.
- **Succès** — Le lien ouvre le site indépendant.
- **Limites** — Aucune transmission de dossier ou vérification du traitement par le tiers.
- **Sources** — [ComplaintsPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ComplaintsPage.tsx)

## SITE320 · Formats de communication adaptés

Vitrine mimt.ca · `/accessibilite/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter l’accès au clavier, les limites connues, solutions de relais et demande de document en gros caractères ou langage simple.
- **Conditions et autorisations** — Les formats adaptés sont annoncés gratuits.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Un moyen de joindre l’équipe est fourni.
- **Limites** — La vitrine n’exécute pas le relais téléphonique ni la production de documents à la demande.
- **Sources** — [AccessibilityPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AccessibilityPage.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE321 · Formats de communication adaptés

Vitrine mimt.ca · `/en/accessibility/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter l’accès au clavier, les limites connues, solutions de relais et demande de document en gros caractères ou langage simple.
- **Conditions et autorisations** — Les formats adaptés sont annoncés gratuits.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Un moyen de joindre l’équipe est fourni.
- **Limites** — La vitrine n’exécute pas le relais téléphonique ni la production de documents à la demande.
- **Sources** — [AccessibilityPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AccessibilityPage.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE322 · Information d’urgence par Internet

Vitrine mimt.ca · `/9-1-1/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les limites de localisation, l’adresse à actualiser, les conséquences d’une coupure et la référence du CRTC.
- **Conditions et autorisations** — Le fonctionnement dépend notamment de la connexion et de l’adresse enregistrée.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le site oriente vers les explications et précautions nécessaires.
- **Limites** — La lecture ne vaut ni mise à jour ni acceptation de l’avis dans le compte. Aucune commande d’appel réel ici.
- **Sources** — [E911Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/E911Page.tsx)

## SITE323 · Information d’urgence par Internet

Vitrine mimt.ca · `/en/9-1-1/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter les limites de localisation, l’adresse à actualiser, les conséquences d’une coupure et la référence du CRTC.
- **Conditions et autorisations** — Le fonctionnement dépend notamment de la connexion et de l’adresse enregistrée.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Le site oriente vers les explications et précautions nécessaires.
- **Limites** — La lecture ne vaut ni mise à jour ni acceptation de l’avis dans le compte. Aucune commande d’appel réel ici.
- **Sources** — [E911Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/E911Page.tsx)

## SITE324 · Demandes sur les données personnelles

Vitrine mimt.ca · `/confidentialite/#responsable` · **Implémenté, non prouvé en production**

- **Parcours** — Repérer les coordonnées du responsable et les démarches d’accès, de correction, de portabilité et de retrait du consentement.
- **Conditions et autorisations** — La page de contact annonce une réponse dans les 30 jours pour l’accès ou la correction.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les coordonnées et voies de contact sont décrites.
- **Limites** — Aucun formulaire authentifié ni accès aux données du visiteur dans la vitrine.
- **Sources** — [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE325 · Demandes sur les données personnelles

Vitrine mimt.ca · `/en/privacy/#responsable` · **Implémenté, non prouvé en production**

- **Parcours** — Repérer les coordonnées du responsable et les démarches d’accès, de correction, de portabilité et de retrait du consentement.
- **Conditions et autorisations** — La page de contact annonce une réponse dans les 30 jours pour l’accès ou la correction.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les coordonnées et voies de contact sont décrites.
- **Limites** — Aucun formulaire authentifié ni accès aux données du visiteur dans la vitrine.
- **Sources** — [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [ContactPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/ContactPage.tsx)

## SITE326 · Durées de conservation

Vitrine mimt.ca · `/confidentialite/#conservation` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le tableau des contenus, comptes, médias, sessions, numéros, enregistrements, tâches et candidatures.
- **Conditions et autorisations** — MMS 180 jours, dépôt non envoyé 24 h, lien vocal 7 jours, sessions retirées ou inutilisées 90 jours, enregistrements Affaires Pro 90 jours par défaut, tâches Agenda 30 jours, candidatures refusées 90 jours.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une ligne revenue au gratuit est décrite avec avertissements aux jours 20 et 27, inactivité 30 jours, grâce 7 jours et quarantaine 90 jours.
- **Limites** — Délais documentaires. Les traitements automatisés de production n’ont pas été provoqués ni observés.
- **Sources** — [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [RetentionTable.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/RetentionTable.tsx) · [retention.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/retention.ts)

## SITE327 · Durées de conservation

Vitrine mimt.ca · `/en/privacy/#retention` · **Implémenté, non prouvé en production**

- **Parcours** — Lire le tableau des contenus, comptes, médias, sessions, numéros, enregistrements, tâches et candidatures.
- **Conditions et autorisations** — MMS 180 jours, dépôt non envoyé 24 h, lien vocal 7 jours, sessions retirées ou inutilisées 90 jours, enregistrements Affaires Pro 90 jours par défaut, tâches Agenda 30 jours, candidatures refusées 90 jours.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Une ligne revenue au gratuit est décrite avec avertissements aux jours 20 et 27, inactivité 30 jours, grâce 7 jours et quarantaine 90 jours.
- **Limites** — Délais documentaires. Les traitements automatisés de production n’ont pas été provoqués ni observés.
- **Sources** — [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [RetentionTable.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/RetentionTable.tsx) · [retention.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/retention.ts)

## SITE328 · Explication de la fermeture de compte

Vitrine mimt.ca · `/confidentialite/#suppression` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les voies via l’application ou une demande avec vérification d’identité, les conséquences sur la ligne et les différences entre abonnement Web et magasins.
- **Conditions et autorisations** — Délai de purge annoncé de 30 jours sous réserve des obligations légales. Les abonnements de magasin relèvent des réglages du magasin.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La procédure et les conséquences sont expliquées.
- **Limites** — Information uniquement. Aucun compte ni abonnement touché pendant l’audit.
- **Sources** — [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [retention.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/retention.ts)

## SITE329 · Explication de la fermeture de compte

Vitrine mimt.ca · `/en/privacy/#delete-account` · **Implémenté, non prouvé en production**

- **Parcours** — Lire les voies via l’application ou une demande avec vérification d’identité, les conséquences sur la ligne et les différences entre abonnement Web et magasins.
- **Conditions et autorisations** — Délai de purge annoncé de 30 jours sous réserve des obligations légales. Les abonnements de magasin relèvent des réglages du magasin.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — La procédure et les conséquences sont expliquées.
- **Limites** — Information uniquement. Aucun compte ni abonnement touché pendant l’audit.
- **Sources** — [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx) · [retention.ts](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/lib/retention.ts)

## SITE330 · Droits et consentement IA

Vitrine mimt.ca · `/ia/` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer résumés vocaux et suggestions de réponses, signalement de courrier indésirable et accueil téléphonique. Le lien de confidentialité décrit les traitements.
- **Conditions et autorisations** — Résumé et jusqu’à trois propositions de réponse sur Premium et Affaires. Règles de détection pour tous, analyse IA sous consentement. Accueil réservé aux deux formules Affaires sous conditions.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les fonctions et conditions sont expliquées. Une suggestion de réponse reste à envoyer par l’utilisateur.
- **Limites** — La vitrine ne recueille pas le consentement individuel aux fonctions du compte. La démonstration fictive possède son propre avertissement.
- **Sources** — [AiPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AiPage.tsx) · [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx)

## SITE331 · Droits et consentement IA

Vitrine mimt.ca · `/en/ai/` · **Implémenté, non prouvé en production**

- **Parcours** — Comparer résumés vocaux et suggestions de réponses, signalement de courrier indésirable et accueil téléphonique. Le lien de confidentialité décrit les traitements.
- **Conditions et autorisations** — Résumé et jusqu’à trois propositions de réponse sur Premium et Affaires. Règles de détection pour tous, analyse IA sous consentement. Accueil réservé aux deux formules Affaires sous conditions.
- **Chargement** — Traitement local immédiat après activation de JavaScript.
- **Vide** — Sans objet.
- **Erreur** — Aucun message d’erreur dédié.
- **Hors ligne** — Fonction locale après chargement du code de la page.
- **Succès** — Les fonctions et conditions sont expliquées. Une suggestion de réponse reste à envoyer par l’utilisateur.
- **Limites** — La vitrine ne recueille pas le consentement individuel aux fonctions du compte. La démonstration fictive possède son propre avertissement.
- **Sources** — [AiPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/AiPage.tsx) · [PrivacyPage.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/PrivacyPage.tsx)

## SITE332 · Manifestation d’intérêt pour CRYPT4

Vitrine mimt.ca · `/securise/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la présentation du pilote Android, les essais d’invitation et d’accès, la messagerie individuelle ou de groupe et les fichiers chiffrés envisagés. Repérer le lien de contact et la politique de confidentialité.
- **Conditions et autorisations** — Participation volontaire à un projet en cours. Gestion d’appareils prévue plus tard.
- **Chargement** — Présentation statique.
- **Vide** — Sans objet.
- **Erreur** — Pas de retour de l’application de courriel.
- **Hors ligne** — Les informations restent lisibles sur la page ouverte. Aucune transmission garantie.
- **Succès** — Le lien propose un objet de demande destiné au logiciel de courriel.
- **Limites** — Aucune inscription automatique ni envoi exécuté. L’accès au pilote reste à confirmer.
- **Sources** — [Crypt4Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/Crypt4Page.tsx)

## SITE333 · Manifestation d’intérêt pour CRYPT4

Vitrine mimt.ca · `/en/secure/` · **Implémenté, non prouvé en production**

- **Parcours** — Consulter la présentation du pilote Android, les essais d’invitation et d’accès, la messagerie individuelle ou de groupe et les fichiers chiffrés envisagés. Repérer le lien de contact et la politique de confidentialité.
- **Conditions et autorisations** — Participation volontaire à un projet en cours. Gestion d’appareils prévue plus tard.
- **Chargement** — Présentation statique.
- **Vide** — Sans objet.
- **Erreur** — Pas de retour de l’application de courriel.
- **Hors ligne** — Les informations restent lisibles sur la page ouverte. Aucune transmission garantie.
- **Succès** — Le lien propose un objet de demande destiné au logiciel de courriel.
- **Limites** — Aucune inscription automatique ni envoi exécuté. L’accès au pilote reste à confirmer.
- **Sources** — [Crypt4Page.tsx](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/apps/web/components/pages/Crypt4Page.tsx)

---

Signé par **OpenAI Codex** · 13 décembre 2026 UTC · [code examiné](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc).
