# MIMT — audit SEO, accessibilité et concurrence — 14 décembre 2026

## Périmètre et verdict

Audit source effectué sur `main=1cbdef3902c1a21004d92962f4171579007b37c4`, avec relecture de la relève du 14 décembre et des workflows exact-SHA. Correctifs de confiance éditoriale, sitemap et garde d'accessibilité préparés sur `fix/mimt-city-activation-seo-a11y-20261214`, PR #207 DRAFT empilée sur la PR documentaire #206. CI #49223132430 SUCCESS 2/2 sur le head code `26449eda86ca24a6cabb80e6f4b629484093ca8c`; les commits suivants ne changent que la documentation. Run #49223674357 a été annulé pendant la synchronisation documentaire. **Aucun merge ni déploiement.** Ces changements ne sont pas encore sur `main` ni en production.

Le projet demeure **NON CERTIFIÉ 100 % LIVE** : issue #205 OPEN; la dernière mesure d'uptime consignée (#49214880197) avait deux surfaces UP et l'API en HTTP 503; les sondes directes les plus récentes consignées à 05:36:52 UTC ont rendu HTTP 000 (DNS/timeout), et aucun SHA runtime 3/3 n'est certifié. Coolify n'a pas été inspecté, faute de contexte navigateur opérateur.

## Données et migrations — preuve isolée, pas production

- Workflow PostgreSQL #49071422065 SUCCESS sur le commit `c9f166b6` (PostgreSQL 17.12 éphémère). Les journaux confirment 41 migrations privées appliquées et vérifiées; suite API/PostgreSQL : 108 fichiers de test, 1 339 tests passés, 0 échoué, 0 ignoré.
- Le contrôle de schéma réapplique les 41 migrations une seconde fois (idempotence), vérifie plus de 30 tables publiques, les rôles `anon` et `authenticated` non-login, et le nombre d'entrées de `mimt_schema_migrations`.
- Comparaison `c9f166b6...main=1cbdef39` : 4 commits d'avance, aucun fichier `apps/api`, migration SQL, code DB ou bootstrap SQL modifié. Le résultat est donc encore pertinent pour le contrat DB du code, mais ce n'est pas une exécution sur le SHA exact de main.
- Aucun accès en lecture à la DB de production ni restauration réelle hors hôte démontrés. Le dernier état MIMT indique des sauvegardes synthétiques; elles ne prouvent ni archive réelle ni restauration. Le connecteur disponible n'expose pas `workflow_dispatch`; l'exécution exacte-main reste une action opérateur.

## Mobile — preuve exacte, portée limitée

- Workflow Mobile #49212846538 sur la tête exacte de PR #204 (`03ebdeb6e95bed16164a57c27dd02bcf6c229df1`) : 15 jobs SUCCESS, dont sept lancements Android, sept builds APK debug/test et le simulateur iOS.
- Les sept journaux de lancement ont été relus indépendamment : jobs 151402789680, 151402858825, 151402858842, 151402858858, 151402858868, 151402858871 et 151402858896. Chaque journal termine par PASS FR/EN, Premium, indicatif, état du téléphone, connexion et formulaire d'inscription.
- Limite importante : dans chacun des sept émulateurs, les recherches invitées 514 et 438 affichent `state: unavailable`, `visible matches: 0` (14/14). Ce n'est ni un inventaire vide ni une preuve de stock. Aucune sélection, réservation, SMS, OTP ou commande réelle n'a été faite.
- `publish-android-test` reste SKIPPED; APK signés, QA sur appareils physiques, notifications push et soumission aux magasins non certifiés.

## SEO — correction faite dans la branche PR #207

- Les cinq pages de ville et leurs versions FR/EN partagent `cityCopy`. L'ancien texte promettait que le numéro « s'active tout de suite / turns on right away » après paiement, sans preuve de disponibilité de l'API ou de l'activation fournisseur.
- Nouveau texte : la réservation de 10 minutes demeure (durée implémentée par le sélecteur et `NUMBER_HOLD_MINUTES`); après création du compte, saisie de l'adresse 9-1-1 et paiement, le visiteur doit vérifier l'état d'activation dans son compte avant de compter sur le numéro. Aucun délai d'activation n'est garanti.
- `verify-out.mjs` bloque désormais les formulations d'activation immédiate, y compris les variantes précédemment manquées, dans le HTML exporté.
- `landing.test.ts` vérifie les cinq villes × FR/EN, le maintien de la réservation de 10 minutes, l'absence de promesse immédiate et la présence de l'état d'activation. Le test préserve aussi la règle produit « 9-1-1 jamais bloqué » et le lien vers la page de limites 9-1-1.
- `sitemap.ts` ne déclare plus chaque route statique modifiée à la date de compilation; seules les fiches guide gardent leur date `updated` issue du contenu. `seo.test.ts` couvre ce contrat.
- Les titres/descriptions FR/EN, FAQPage/Service JSON-LD, canonical, alternates fr-CA/en-CA, robots.txt, sitemap.xml et llms.txt restent vérifiés par les tests et le script d'export existants.

## Accessibilité — ce qui est vérifié et ce qui reste

- La PR #63 (« page-by-page audit ») a été fusionnée le 26 octobre 2026 (merge `4ed91869a71ffc5a925e0c976086bb021bb78553`): sémantique du carrousel, liens textuels soulignés et bannière de consentement compacte.
- Le Shell courant fournit le lien « Aller au contenu / Skip to content » et une cible `main#contenu` focusable. `globals.css` définit `:focus-visible` et `prefers-reduced-motion: reduce`. Le contrôle d'export de PR #207 vérifie ces éléments sur chaque page HTML et dans le CSS généré; il conserve aussi les contrôles existants de langue, H1 et attributs alt.
- Contraste calculé pour quelques paires de tokens de base de `globals.css` (fond `--white=#f5f8fc`) : encre/blanc 16,83:1; bleu de marque/blanc 5,07:1; blanc/minuit 18,17:1; argent/minuit 10,94:1; cyan/minuit 9,53:1. Ces paires dépassent le seuil WCAG AA 4,5:1 pour le texte normal, mais ce calcul ne couvre pas toutes les combinaisons ni tous les états interactifs. Référence : https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html.
- La page d'accessibilité déclare déjà que le sélecteur de numéros et la démo IA vocale sont plus difficiles avec un lecteur d'écran. Le code natif contient des usages de `accessibilityLabel`, mais aucune suite axe-core ou certification VoiceOver/TalkBack sur appareils physiques n'a été trouvée dans le dépôt. WCAG 2.1 AA demeure un objectif, pas une certification acquise.

## Concurrence — Fongo

Sources officielles consultées le 14 décembre :
- Fongo Mobile annonce un numéro local gratuit, les appels Canada illimités et la messagerie entre utilisateurs Fongo; les SMS vers les numéros mobiles externes passent par un add-on payant (à partir de 2,79 $ pour un mois) : https://www.fongo.com/services/fongo-mobile/
- Fongo Works Free inclut un numéro local, les appels Canada, l'accueil automatisé, la messagerie vocale, le transfert et jusqu'à six membres. Fongo Works Pro est annoncé à partir de 10 $/mois par compte et étend notamment les extensions jusqu'à 15, les appels US, textos, hunt groups, fax et application desktop : https://www.fongo.com/services/fongo-works/

Comparaison de périmètre à partir de `packages/shared/src/plans.ts` :
- MIMT Gratuit : `hasNumber=false`, 120 minutes app-à-app; aucun numéro PSTN. Essentiel : 12,99 $ CAD/mois; Premium : 29,99 $ CAD/mois; Affaires : 34,99 $ CAD/ligne/mois; Affaires Pro : 44,99 $ CAD/ligne/mois.
- Fongo a un avantage de prix d'entrée net : numéro local gratuit pour Mobile et offre Works gratuite pour une petite équipe. Le prix Pro Works est par compte alors que les offres Affaires MIMT sont par ligne; ne pas comparer les montants sans préciser l'unité et les fonctions incluses.
- Positionnement MIMT à démontrer, sans promesse de disponibilité : français d'abord au Québec, expérience bilingue, offres par ligne, quotas PSTN/app-à-app clairement expliqués et fonctions IA selon consentement. La fiabilité de l'inventaire et l'activation doivent être prouvées en LIVE avant d'être utilisées comme avantage concurrentiel.

## Prochaines actions

1. Faire relire PR #207; CI #49223132430 a validé les corrections de code sur `26449eda`; les commits suivants sont documentaires seulement. Conserver #207 en DRAFT.
2. Conserver #204/#206/#207 non fusionnés jusqu'à décision du propriétaire; après fusion de #206 seulement, retarget/rebase #207 vers main et revérifier.
3. Reprendre le P0 réel : exécution opérateur du workflow PostgreSQL isolé sur le `main` exact (le connecteur ne permet pas workflow_dispatch), puis accès Coolify en lecture seule, diagnostic séparé `/healthz` et `/readyz`, restauration réelle hors hôte et preuve SHA 3/3 T0/T+5/T+15.
4. Obtenir ensuite les gates propriétaire pour Twilio/Verify, appels de test non urgents consentis, SMTP privé, signature/appareils/stores et validation Loi 25/ÉFVP/CRTC/9-1-1.

Aucun courriel, SMS/OTP, appel, achat, paiement, réservation, secret, reset, déconnexion, merge, déploiement ou changement de production n'a été effectué.
