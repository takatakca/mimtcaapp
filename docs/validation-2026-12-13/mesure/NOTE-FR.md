# MIMT • Contrôle local de la mesure et du consentement

**Décision de mise en ligne** — Le contrôle reste ouvert. La révision `a31535f77cd7503c5f789082e3c396bbeec8d5c8` prépare des conversions après refus. Les deux correctifs joints passent les scénarios locaux. Ils nécessitent une intégration puis une vérification de la version publique. Aucun résultat ci-dessous ne certifie une réception dans Google Analytics ou Google Ads.

## Ce que Chromium a mesuré

Sur la vitrine française et anglaise, la bannière affiche deux choix. Au départ, les quatre indicateurs de Consent Mode v2 sont à `denied`. Aucune balise Google n’est injectée avant accord, après un refus suivi d’un rechargement, ou avec un choix mémorisé invalide. Un accord explicite ou conservé déclenche deux demandes de scripts, AdSense et gtag.js. Le banc local les a bloquées avant tout accès extérieur.

| Opération après une réponse de réservation simulée | Révision d’origine, nouvelles commandes | Avec vitrine.patch, nouvelles commandes |
|---|---:|---:|
| Refus | 2 | 0 |
| Accord suivant ce refus, sans autre réservation | 0, les deux précédentes restent en file | 0 |
| Accord actif | 2 | 2 |
| Retrait sur la même page | 2 | 0 |
| Retrait dans un autre onglet après rechargement | 2 | 0 |

Les mesures sont identiques en français et en anglais. Les valeurs du tableau comptent les ajouts, les tableaux `events` des JSON sont cumulatifs jusqu’au prochain chargement. Le défaut initial permettrait à une balise chargée ultérieurement de relire une commande antérieure au consentement. Nous n’avons transmis aucune commande. Après retrait, les balises déjà insérées restent dans le document. Le correctif bloque les nouveaux événements du sélecteur et actualise les indicateurs. Le comportement interne des bibliothèques Google reste à vérifier séparément.

Le correctif limite `generate_lead` à une destination GA4 configurée avec la méthode constante `number_picker`. La commande `conversion` vise la destination Google Ads configurée. Les paramètres de page transmis à gtag excluent la requête, le fragment et le référent. Aucun numéro fictif, identifiant de réservation, jeton, code affilié ou marqueur libre du scénario n’apparaît dans les commandes observées. Aucun témoin accessible à JavaScript n’a été observé dans ces essais avec balises bloquées.

**Limite importante** — Avec le paramètre d’affiliation de test, le site conserve le code et l’horodatage du premier clic dans `mimt.affiliate.v1` dès l’arrivée, y compris sans accord publicitaire. Cette attribution distincte, d’une durée prévue de 60 jours, reste à examiner avant de promettre une absence totale de stockage. Aucun changement de commission ou d’attribution. L’indisponibilité simulée de `/v1/public/ai-demo/status` apparaît dans les journaux de la vitrine.

## Portail et mesures internes

Le portail distingue l’autorisation de personnaliser les annonces de la bannière de la vitrine. Le mode démo a affiché un interrupteur initialement désactivé, puis activé et retiré dans chaque langue. La liste des messages montre un emplacement fictif. Aucune commande GA4 n’a été relevée. L’appel préexistant à Google Fonts a été bloqué. La documentation `docs/MIMT-ADS-TRACKING.md` décrit des identifiants facultatifs et une étape d’achat restant à raccorder. Elle ne démontre pas leur configuration réelle. Aucun nouveau collecteur ou suivi d’achat n’a été ajouté.

Pour isoler le comportement hors mode démo, un deuxième banc a exécuté les composants réels `AdsProvider` et `AdSlot` avec comptes et réponses synthétiques. À l’origine, une unité attendait déjà dans la file avant la lecture de la préférence. Le chargeur AdSense était aussi demandé lors d’une arrivée directe sur le compte et en cours d’appel. Avec `portail.patch`, aucune unité n’est mise en file avant la réponse et aucune demande de script n’est faite dans ces deux cas ou avec Premium. Sur la liste des messages admissible, `requestNonPersonalizedAds` vaut 1 en cas de refus, d’absence de choix ou d’erreur, et 0 uniquement pour un accord. Un refus de personnalisation conserve les annonces non personnalisées selon les règles existantes. Une bibliothèque déjà chargée sur un écran précédent peut rester en mémoire.

Dans MIMT Affaires, l’aperçu de démo calcule localement les indicateurs sur les appels chargés. Sur quatre lignes du journal, trois appels entrants comportent deux connexions et une absence de réponse. Le total des appels connectés entrants et sortants atteint 6 min 59 s et la moyenne arrondie 2 min 20 s. Le filtre de l’unique ligne du jeu de données conserve les valeurs. Une période future ramène les compteurs à zéro et les durées à un tiret. Les résultats concordent en français et en anglais. Ces chiffres décrivent uniquement le jeu de démonstration.

## Pièces et méthode

- `baseline.json` et `patched.json` couvrent les deux exports locaux de la vitrine. Les identifiants de balise et les réponses du sélecteur sont fictifs.
- `portal-measures.json` couvre la démo complète. `component.json` et `component-patched.json` couvrent les composants publicitaires isolés, avant et après correction.
- `screens/` contient 34 captures, dont les vues `portal-measures-fr-activity.png` et `portal-measures-en-activity.png`. Les captures montrent l’interface. Les JSON établissent les états techniques.
- `index.json` recense 104 observations, avec les empreintes SHA-256 des cinq journaux, des captures et des deux correctifs. La commande `python3 verifier.py` revérifie hors connexion les mesures et empreintes.
- Les tests ont réussi sur la copie corrigée avec 84 cas pour la vitrine, 23 pour la publicité du portail et 8 pour les indicateurs Affaires. Les deux contrôles TypeScript ont réussi. Les 21 tests publicitaires d’origine passaient également avant correction.

Les sources ont été extraites en copie indépendante et les dépendances réutilisées hors connexion. Tous les chargements navigateur ont été satisfaits par des fichiers locaux, des réponses simulées ou un blocage explicite. Aucun compte réel, envoi, paiement, appel, réservation, modification distante ou changement dans les répertoires Git de travail. Les correctifs sont fournis séparément. Ils n’établissent aucune conformité juridique.

Signé par **Codex, agent de vérification MIMT**, le 13 décembre 2026 à 03 h 57 UTC. Signature rédactionnelle.
