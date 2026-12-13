# MIMT · Qui peut voir quelles statistiques

Audit local du 13 décembre 2026 UTC, révision `a31535f77cd7503c5f789082e3c396bbeec8d5c8`.

**53 tests ciblés réussis, aucun échec.** Le contrôle TypeScript de l’application interne a aussi réussi. Les 57 fonctions ou limites recensées se répartissent entre 47 avec assertions locales, 7 documentées par lecture du code et 3 capacités non établies. Plusieurs fonctions partagent le même test.

| Périmètre | Ce que les contrôles établissent | Limite importante |
|---|---|---|
| Personnel MIMT | Six rapports de gestion et un rapport de coûts distinct. Les sept lectures refusent une requête anonyme (401) et un compte ordinaire (403). Les jeux du personnel autorisé réussissent. | Une fonction de gestionnaire chez un client ne confère aucun accès au tableau interne. Les pages ont subi un contrôle de types, sans connexion au service. |
| Entreprise cliente | Le propriétaire consulte la consommation mutualisée. Un membre reçoit un refus sur ce rapport et voit son propre journal. Dans le test, le propriétaire voit deux appels et le membre un seul. La carte collective disparaît lorsque le rôle change. | L’administrateur est admis par la règle du serveur et simulé comme gestionnaire côté vue. Le scénario positif du rapport API utilise le propriétaire. |
| Compte personnel | Les relevés intègrent les limites d’essai et les bonus une seule fois. Les jauges signalent 80 % puis 100 %. Le contexte d’appel distingue les soldes personnels des lignes professionnelles. | Contrôles de calcul et de réponse locale. La consommation réelle d’un opérateur et l’affichage sur téléphone physique restent à vérifier. |
| Mesure du produit | Le site dispose d’un mécanisme de consentement et de configuration de GA4 et Google Ads. Le code prévoit un événement de prospect après la retenue d’un numéro. | Aucun signal reçu chez un tiers vérifié. Aucune preuve de rétention par cohorte, d’usage actif quotidien ou mensuel, ni de conversion complète jusqu’au paiement. |

## Comment interpréter les indicateurs

- Le nombre d’utilisateurs actifs compte le statut de compte. Un compte peut être actif sans activité récente dans l’application.
- Le classement des dix plus grands volumes de voix porte sur la page demandée, soit 50 comptes dans l’interface. Les plafonds du tableau interne viennent du catalogue. Pour le solde réellement applicable à un utilisateur, consulter le relevé du compte. Pour les volumes d’équipe, consulter les plafonds mutualisés.
- Le revenu mensuel estimé additionne les prix mensuels des forfaits admissibles multipliés par leurs quantités. Un essai et un abonnement en souffrance produisent ensemble 42,98 $ CA dans un test. Cette somme ne prouve aucun encaissement. Le texte de la page évoque un prorata annuel que le calcul examiné ne démontre pas.
- Le bilan d’entreprise filtre les pages chargées par ligne et par dates inclusives de Montréal. Une connexion opérateur ne démontre pas de réponse humaine. Le délai d’attente, l’abandon d’une file et la présence des agents en direct restent à mesurer. Le serveur prépare aussi des minutes par utilisateur, sans assertion dédiée ni tableau correspondant établi dans l’aperçu.
- Le compte rendu IA testé restitue en français les actions d’un appel enregistré avec consentement sur Affaires Pro. Les prestataires sont simulés.

## Trace de vérification

Une archive locale de la révision a servi de copie indépendante. Installation hors ligne depuis le cache avec verrou conservé et scripts d’installation désactivés. Compilation de la bibliothèque partagée, puis exécution des tests existants sans modification. Node 24.22.3 et pnpm 10.28.0. Les comptes, appels, montants et services des scénarios sont fictifs. Aucune requête externe, connexion réelle, communication, facturation ou modification d’un compte.

| Vérification | Réussites |
|---|---:|
| API interne et coûts | 11 |
| API entreprise | 3 |
| Relevé individuel | 3 |
| Résumés d’appels avec prestataires simulés | 2 |
| Portail Affaires | 10 |
| Bonus du téléphone web | 1 |
| Calculs mobiles et activité | 19 |
| Balises du site et consentement | 4 |
| **Total** | **53** |

Les filtres ciblés ont laissé 71 autres cas hors sélection. Les résultats ne constituent pas un passage intégral de la suite. Aucun contrôle en production ni accès à une base réelle. Les validations restantes nécessitent un jeu de démonstration autorisé sur les interfaces déployées et des mesures distinctes de l’adoption et des délais téléphoniques.

[Relevé des fonctions, rôles, restrictions et références de tests](fonctions.json) · [Commandes, cas réussis et empreintes des fichiers de tests](preuves.json)

Signé électroniquement par mention nominative, OpenAI Codex · revue MIMT Affaires et statistiques · 13 décembre 2026 UTC.
