# MIMT — benchmark Fongo et amélioration intégrée — 2026-12-10

## Contexte
Ordre de finalisation MIMT du 2026-12-10. Analyse limitée aux faits publics officiels et à une amélioration autonome sans achat, compte fournisseur, secret, appel réel ni changement réglementaire.

## Concurrent direct : Fongo Works / Fongo Mobile
Sources officielles relues le 2026-12-10 :
- https://www.fongo.com/services/fongo-works/features/
- https://www.fongo.com/services/fongo-works/
- https://support.fongo.com/hc/en-us/articles/212434846-Visual-Voicemail-on-Fongo-Mobile

Constats utiles :
- Fongo Works offre réceptionniste, postes/extensions, mobile app, messagerie vocale, renvoi, routage clavier et musique d'attente; Pro ajoute notamment groupes d'appel, textos, journaux et personnalisation.
- La messagerie vocale visuelle Fongo permet de choisir un message, rappeler et partager/envoyer l'enregistrement.
- MIMT possède déjà le rappel, la transcription, le résumé IA, l'audio privé signé, le SMS/MMS d'affaires natif, TAK Auth multi-entreprises et le PBX.

## Écart choisi
La messagerie vocale mobile MIMT n'exposait pas de partage natif de l'enregistrement alors que l'API fournit déjà un lien audio privé à durée courte.

## Amélioration intégrée
Branche : `agent/fongo-voicemail-share-20261210`.

- Ajout d'un bouton natif **Partager / Share** dans le détail d'un message vocal.
- Utilisation de la feuille de partage native React Native, sans WebView et sans fournisseur externe.
- Après confirmation, l’application redemande un lien temporaire pour le message choisi. Toute personne qui reçoit ce lien peut écouter l’enregistrement pendant sa période de validité. Le lien expire 15 minutes après sa création.
- Le bouton est désactivé lorsqu'aucun audio n'est disponible.
- Texte FR/EN ajouté.
- Aucun changement de prix, d'appel, de 9-1-1, de Twilio, de Stripe, de stockage ou de politique de rétention.

## Preuve LIVE avant cette amélioration
Run GitHub Actions `Verify MIMT live release SHAs` #48668490554, 2026-12-10 23:32 UTC :
- `mimt.ca` -> `614870c04ee4bd4887f4b870e7f4f436004bcc2b`
- `app.mimt.ca` -> `614870c04ee4bd4887f4b870e7f4f436004bcc2b`
- `api.mimt.ca` -> `614870c04ee4`
- résultat : PASS 3/3, aucun appel placé.

Cette preuve certifie le `main` antérieur à la présente branche. Après fusion, une nouvelle preuve LIVE du nouveau SHA est obligatoire.

## Blocages non contournables
Cette amélioration ne lève pas les gates de lancement télécom :
- tests sur appareils physiques et builds magasins signés;
- comptes/identité/certificats des magasins;
- test réel non urgent autorisé de Twilio Verify/voix;
- revue réglementaire/Loi 25/9-1-1;
- restauration d'une vraie sauvegarde de production.

Ne pas déclarer MIMT 100 % LIVE tant que ces éléments ne sont pas prouvés.


## Mise à jour concurrentielle — 14 décembre 2026 — Fongo Mobile et Fongo Works

### Périmètre et sources
Fongo est le concurrent direct le plus proche sur les deux segments MIMT : Fongo Mobile pour le deuxième numéro personnel et Fongo Works pour la téléphonie des petites équipes. Relevé des pages officielles et de la fiche canadienne App Store consultées le 14 décembre 2026. Aucun compte concurrent créé, achat, abonnement ou essai d'appel; aucune mesure de qualité réseau.

Sources officielles :
- Fongo Mobile : https://www.fongo.com/services/fongo-mobile/
- Fongo Plus et prix : https://www.fongo.com/services/fongo-mobile/fongo-plus/
- Add-ons de textos : https://www.fongo.com/services/fongo-mobile/unlimited-texting-add-ons/
- Fiche App Store Canada : https://apps.apple.com/ca/app/fongo-call-text/id473770452
- Fongo Works : https://www.fongo.com/services/fongo-works/
- Fonctionnalités et prix Works : https://www.fongo.com/services/fongo-works/features/
- Numéros supplémentaires Works : https://www.fongo.com/services/fongo-works/features/additional-phone-numbers/
- Tarifs MIMT : https://mimt.ca/forfaits/
- MIMT Affaires : https://mimt.ca/aide/ et https://mimt.ca/telephonie-ip-affaires/

### Fongo Mobile — segment personnel
- Offre de base gratuite : numéro canadien, appels illimités vers le Canada, messages illimités entre membres Fongo, messagerie vocale visuelle, affichage d'appel, attente, renvoi, conférence, transfert, réception de fax et groupes Fongo.
- Les textos vers les autres réseaux exigent un add-on : Canada 2,79 $/mois ou 17,99 $/an; Global 3,99 $/mois ou 27,99 $/an. Les MMS directs vers les non-membres exigent l'add-on textos et Fongo Plus; sans Plus, les images sont partagées sous forme de lien média.
- Fongo Plus : 9,99 $/mois ou 84,99 $/an; ajoute notamment appels illimités vers les États-Unis contigus et territoires canadiens, options de messagerie, réduction des publicités, voicemail-to-email, renvoi amélioré et protection du numéro contre l'inactivité.
- La fiche App Store Canada affiche 4,6/5 sur environ 64 000 évaluations et la version 2026.12.1 du 3 décembre 2026. Ce signal de présence/distribution n'est pas une mesure indépendante de qualité d'appel.

### Fongo Works — segment PME
- Gratuit : numéro local, appels Canada, réceptionniste automatique, jusqu'à 6 membres/extensions, app mobile, messagerie vocale, renvoi vers cellulaire, routage clavier, musique d'attente et réglages d'appels.
- Pro : 10 $ CA/mois par compte jusqu'à 15 membres/extensions. Ajoute appels US, textos, hunt groups, accueils et musique personnalisés, journaux d'appels, fax, app desktop, personnalisation du Caller ID et plus.
- Numéro local additionnel : 2,50 $/mois. La tarification Pro est par compte, pas par ligne individuelle.

### Écart concurrentiel MIMT
- **Particulier — désavantage prix/entrée :** le Gratuit MIMT est sans numéro public et limite les appels/textos au réseau MIMT; Essentiel coûte 12,99 $/mois pour un numéro et 60 minutes sortantes, 120 entrantes et 150 textos. Fongo offre le numéro et les appels Canada gratuitement, puis monétise les textos hors réseau. Fongo est donc nettement plus fort pour l'utilisateur qui cherche d'abord un deuxième numéro peu coûteux.
- **PME — pression tarifaire forte :** MIMT Affaires est affiché à 34,99 $/ligne/mois et Affaires Pro à 44,99 $/ligne/mois; Fongo Works Pro est 10 $/compte/mois pour 15 extensions. Ce n'est pas une comparaison équivalente : une extension Works n'est pas nécessairement une ligne indépendante MIMT, et les volumes/fonctions ne sont pas identiques. Mais l'écart d'ancrage de prix est important.
- **Différenciation possible MIMT :** expérience français d'abord et bilingue, jours fériés québécois, numéros personnels et d'entreprise, SMS/MMS directs, suivi de messages vocaux/transcription et réceptionniste IA avec consentement. Ces avantages sont des fonctions annoncées ou présentes dans le code; ils ne doivent pas être présentés comme disponibles en production tant que la preuve LIVE, les appels, les notifications et la QA physique ne sont pas terminés.
- Fongo Mobile et Fongo Works sont des produits et comptes séparés. Une expérience unifiée MIMT avec identité multi-entreprises pourrait être différenciante si elle est réellement opérationnelle et démontrée.

### Recommandations produit (aucune décision de prix appliquée)
1. Ne pas essayer de battre Fongo sur « numéro gratuit + appels Canada illimités » sans modèle de coûts et capacité télécom prouvés.
2. Rendre la valeur d'Essentiel et Premium immédiatement compréhensible : quotas précis, numéro, historique, voicemail, MMS, transcription et contrôle de confidentialité; montrer le coût total et les limites avant inscription.
3. Pour Affaires, vendre le résultat (accueil bilingue Québec, horaires/fériés, messages depuis le numéro d'affaires, suivi et consentement IA) et tester un prix d'équipe/forfait multi-lignes plutôt qu'un simple prix par ligne — décision à réserver au propriétaire.
4. Priorité opérationnelle avant toute campagne : prouver disponibilité/notifications sur appareils réels, appels et SMS réels autorisés, portage, 9-1-1, confidentialité/Loi 25 et convergence des trois SHA LIVE. Les fonctions différenciantes non activées ne compensent pas une production non certifiée.

### Limites
Les tarifs et fonctionnalités sont ceux affichés publiquement au moment du relevé; les taxes, promotions et achats intégrés peuvent varier. Aucun compte Fongo n'a été testé et aucune qualité d'appel n'a été mesurée. La comparaison MIMT décrit l'offre publique et le code disponible, pas une certification de disponibilité de production.



## Revalidation publique — 14 décembre 2026

### Fongo Mobile (particulier)
La page officielle confirme un numéro local gratuit, les appels Canada illimités, la messagerie entre membres et la messagerie vocale visuelle. Les textos vers les autres réseaux sont un add-on : 2,79 $ pour un mois ou 17,99 $ pour douze mois au Canada. Les codes courts ne sont pas garantis; les MMS vers les non-membres exigent des options supplémentaires et, sans Fongo Plus, l'image est envoyée comme lien média.
Sources : https://www.fongo.com/services/fongo-mobile/ et https://www.fongo.com/services/fongo-mobile/unlimited-texting-add-ons/.

### Fongo Works (PME)
Le niveau gratuit comprend un numéro local, appels Canada, réceptionniste automatique, jusqu'à six membres/extensions, app mobile, messagerie vocale, renvoi, routage clavier et musique d'attente. Pro est affiché à 10 $/mois **par compte**, jusqu'à quinze membres/extensions, avec notamment textos, hunt groups, journaux d'appels, fax et app desktop. Ce n'est pas un tarif par ligne; les numéros supplémentaires et certains appareils sont des add-ons.
Source : https://www.fongo.com/services/fongo-works/features/.

### Positionnement MIMT et écart de communication
MIMT Mobile Gratuit est inter-applications et sans numéro public; Essentiel est affiché à 12,99 $/mois et Premium à 29,99 $/mois. MIMT Affaires affiche 34,99 $/ligne/mois et Affaires Pro 44,99 $/ligne/mois, avec prix proposés pour le lancement. La page /affaires juxtapose « standard en 5 minutes » et « En ligne » avec un formulaire de démo qui dit « dès qu'il sera prêt pour votre entreprise »; le transfert de numéro est indiqué « pas encore ouvert ». La FAQ /aide recommande de vérifier disponibilité et total dans l'app avant de s'abonner. Ces éléments ne permettent pas de certifier que l'offre Affaires est actuellement commercialisable.
Sources : https://mimt.ca/affaires/ et https://mimt.ca/aide/.

### Conclusion stratégique
Fongo a un avantage net sur le coût d'entrée individuel et l'ancrage prix PME. La comparaison PME reste non équivalente (compte/extension Fongo vs ligne MIMT). MIMT ne devrait pas tenter de battre le gratuit sans modèle de coûts; sa différenciation potentielle est le français d'abord, les règles horaires du Québec, la séparation des lignes personnelles/professionnelles, les fonctions de réceptionniste, la messagerie d'affaires et l'IA avec consentement. Ne pas présenter ces fonctions comme pleinement LIVE tant que les services, appels, notifications et appareils ne sont pas certifiés. Priorité : clarifier la disponibilité réelle sur /affaires et /aide, puis décider du positionnement et d'une éventuelle offre équipe. Aucun prix MIMT modifié.


## Signal communautaire — Reddit (anecdotique, non représentatif) — 14 décembre 2026

Les discussions canadiennes consultées montrent un signal mitigé sur l'usage de Fongo comme ligne principale : certains utilisateurs disent s'en servir depuis des années à faible coût ou comme numéro de secours; d'autres rapportent des appels qui se coupent, une application qui tarde à répondre ou une qualité variable à l'étranger. Une discussion de novembre 2026 rapporte même des appels coupés à la prise d'appel, tandis qu'une autre personne dit que son service fonctionne bien depuis plusieurs années. Ces témoignages ne sont ni des mesures de disponibilité ni un échantillon statistique.

Les discussions sur les codes de vérification confirment surtout le risque de dépendre d'un numéro VoIP pour les banques et services en ligne : des utilisateurs signalent que les SMS de vérification sont parfois acceptés avec l'option payante, mais que certains short codes restent incompatibles. Cela concorde avec la réserve officielle de Fongo, qui ne garantit pas la réception de tous les short codes. MIMT ne doit pas promettre la réception universelle d'OTP sans essais authentifiés par fournisseur et opérateur.

Sources communautaires :
- https://www.reddit.com/r/digitalnomad/comments/1rcujwz/canadian_nomads_i_need_a_better_alternative_to/ (février 2026; appels parfois interrompus, service jugé acceptable comme solution à bas coût par d'autres répondants).
- https://www.reddit.com/r/Rogers/comments/1xy5a97/have_anyone_used_fongo/ (novembre 2026; usages de renvoi et de 2FA, avec prudence sur SMS VoIP).
- https://www.reddit.com/r/mobilecanada/comments/1viit92/keep_canadian_number/ (août 2026; expérience mixte à l'étranger, texting payant et 2FA).

Implication produit : MIMT doit se différencier non seulement par les fonctions mais par des preuves mesurées de stabilité d'appel, reprise après perte réseau, livraison SMS par opérateur, compatibilité des short codes et qualité du support. Ne pas reprendre les plaintes Reddit comme faits établis sur Fongo ni comme preuve que MIMT est meilleur; elles définissent les tests comparatifs à réaliser sur appareils et réseaux réels.


## Correction de disponibilité MIMT Affaires — 14 décembre 2026

La page officielle actuelle de MIMT Affaires dit explicitement **« MIMT Affaires n'est pas encore offert »**. Les prix de 34,99 $/ligne/mois et 44,99 $/ligne/mois Pro sont indiqués comme prix proposés pour le lancement, avant taxes. Ils ne doivent donc pas être présentés comme un service actuellement commercialisable ou comme des revenus déjà disponibles. La FAQ de lancement reprend les prix proposés. Le service MIMT de deuxième numéro, en revanche, affiche Essentiel à 12,99 $/mois et Premium à 29,99 $/mois.

Fongo Works reste un comparateur PME live beaucoup moins cher à l'entrée : Free à 0 $ jusqu'à six extensions; Pro à 10 $/mois par compte jusqu'à quinze extensions, avec texting, hunt groups, call logs, fax et desktop app. Le forfait Pro n'est pas facturé par extension. Fongo Mobile offre gratuitement un numéro local canadien, les appels Canada et les messages entre membres Fongo; les SMS vers les autres réseaux exigent l'add-on Canada Texting (2,79 $/mois), et Fongo ne garantit pas tous les short codes.

**Implication :** ne pas tenter de battre Fongo par un simple prix d'appel. Avant toute commercialisation Affaires, MIMT doit clarifier la date réelle de disponibilité et certifier les appels, groupes, réceptionniste, portabilité, SMS, enregistrement et obligations 9-1-1. La différenciation possible reste le français d'abord/Québec, les jours fériés locaux, l'accueil bilingue, l'IA avec consentement et la séparation des numéros personnels/professionnels — mais ces promesses doivent être alignées sur ce qui est effectivement livré.

Sources officielles relues le 14 décembre 2026 :
- Fongo Mobile : https://www.fongo.com/services/fongo-mobile/ ; https://www.fongo.com/services/fongo-mobile/unlimited-texting-add-ons/
- Fongo Works : https://www.fongo.com/services/fongo-works/ ; https://www.fongo.com/services/fongo-works/features/
- MIMT deuxième numéro : https://mimt.ca/deuxieme-numero/
- MIMT Affaires (statut « pas encore offert » et prix proposés au lancement) : https://mimt.ca/affaires/
