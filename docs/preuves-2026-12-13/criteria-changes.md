# MIMT · Révision des 936 critères après les PR 196 et 197

**Un seul changement de catégorie recommandé.** Le critère FW119 de Fongo Works passe de « Manquant » à « Manquant en partie ». Le premier dépôt d’un message vocal sur un poste admissible peut désormais déclencher un avis générique qui ouvre la boîte sur téléphone. C’est la même couverture partielle que FM107 chez Fongo Mobile. **Aucune alerte sur montre n’a été démontrée.** Les 696 critères partiels, manquants ou bloqués restent ouverts. Aucun des 240 autres ne passe au statut de fonction vérifiée en production par cet examen.

La comparaison porte sur les six tableaux du registre mobile du 13 décembre 2026, fondé sur `aab8426`. Ce complément isole les apports de [la première utilisation et des avis vocaux](https://github.com/takatakca/mimtcaapp/commit/a31535f77cd7503c5f789082e3c396bbeec8d5c8) et [du consentement et des déclarations](https://github.com/takatakca/mimtcaapp/commit/19d4e5380098875a47d10754329c3e0b61eab670). Il distingue les changements du produit des preuves ajoutées sur des fonctions antérieures. Le registre initial reste intact. Les références de code et de tests pointent vers la révision finale `19d4e5380098875a47d10754329c3e0b61eab670`.

| Application | Critères | Code | Partiel | Manquant | Bloqué |
|---|---:|---:|---:|---:|---:|
| textPlus | 144 | 45 | 39 | 35 | 25 |
| Phone2 | 160 | 25 | 71 | 42 | 22 |
| TextNow | 188 | 54 | 54 | 44 | 36 |
| Fongo Works | 121 | 36 | 38 | 30 | 17 |
| Fongo Mobile | 121 | 29 | 51 | 30 | 11 |
| RingCentral RingEX Canada | 202 | 51 | 57 | 73 | 21 |
| Total initial | 936 | 240 | 309 | 255 | 132 |
| **Total révisé** | 936 | 240 | 310 | 254 | 132 |

« Code » reprend « Implémenté, non prouvé en production ». « Partiel » reprend « Manquant en partie ». Les deux autres catégories conservent leur sens initial. Le décompte intègre les conditions commerciales, les interfaces et les déclarations de confidentialité. Il ne mesure pas la supériorité globale.

## Portée des preuves

- **Répondeur.** La première insertion peut déclencher une seule tentative, indépendamment de la transcription. Le titulaire de la boîte doit être admissible. Le traitement respecte les blocages et le mode Ne pas déranger. L’avis ne contient ni appelant, ni identifiant de boîte ou de vocal, ni lien audio, ni transcription. Les [141 tests API sélectionnés][vocal] et les [tests du routage mobile][navigation] couvrent la logique. La livraison reste asynchrone, sans relance persistante. L’écouteur actif du compte connecté peut ouvrir la boîte hors appel. L’ouverture à froid reste à prouver.
- **Vitrine.** Lors de la [réservation simulée][mesure] en français et en anglais, les nouvelles commandes après refus ou retrait passent de deux à zéro. Avec accord et destinations configurées, le site prépare un événement GA4 et une conversion Google Ads. Les paramètres de page excluent requête, fragment et référent. Les bibliothèques déjà chargées peuvent rester présentes. L’attribution du premier clic affilié conserve séparément le code et la date durant 60 jours, même sans accord publicitaire.
- **Portail et mobile.** Le [portail][portail] attend la préférence avant de préparer une annonce admissible. Refus, absence de choix ou erreur correspondent à des annonces non personnalisées. Le [guide Play][Play] décrit Gratuit et Essentiel comme admissibles sous conditions. Premium, Affaires et Affaires Pro sont sans annonces intégrées. Les [pièces de validation][validation] distinguent cette documentation de la diffusion réelle. Les tests Web ne valent pas contrôle des SDK mobiles.
- **Rapports.** La PR 197 documente des fonctions existantes. Les [53 tests ciblés][rapports] et les [57 fonctions ou limites inventoriées][inventaire] distinguent les rapports du personnel MIMT, la consommation du client, le journal selon le rôle et la mesure du produit. La [démonstration bilingue][démo] compte quatre appels, dont trois entrants avec deux connexions et une absence de réponse. Les communications établies des deux sens totalisent 6 min 59 s, moyenne arrondie de 2 min 20 s. Cela décrit les entrées chargées, sans prouver une analyse en direct ou une réception chez un fournisseur de mesure.
- **Compte et ligne.** Le [premier compte][compte] a été testé avec un fournisseur fictif. Le [suivi après paiement][reprise] relit les états sans relancer l’achat ou la commande. Il reste à relier la preuve de paiement, la réservation et le titulaire. La [simulation de la ligne][simulation] a été exécutée sur `947474b`, avant les deux changements. Elle fournit une preuve complémentaire de fonctionnement en mémoire.

## Lecture par concurrent

Les 101 lignes ci-dessous comprennent le reclassement et les critères connexes dont la portée ou la limite mérite une précision. Les 835 autres conservent leur qualification antérieure. Chaque identifiant renvoie au tableau du concurrent concerné. Les essais cités proviennent des pièces du dépôt. Cette relecture locale ne les a pas rejoués.

### textPlus · textplus.md

| ID | Critère du registre | État | Portée et limite | Preuve |
|---|---|---|---|---|
| TP032 | Choix du numéro exact | Code | L’essai fictif retrouve dans le profil le numéro exact du reçu. Le suivi Web exige aussi une réservation convertie. Il manque l’attribution réelle. | [simulation][simulation] · [suivi][suivi] |
| TP033 | Expiration des choix avant attribution | Partiel | La reprise reconnaît une réservation au stade du paiement. Aucun décompte de validité ajouté au choix mobile. | [choix][choix] · [reprise][reprise] |
| TP034 | Reprise après indisponibilité de numéro | Code | Après une indisponibilité simulée (503), la recherche suivante fonctionne. Aucun achat réel ou contrôle de petit écran natif. | [simulation][simulation] |
| TP098 | Réponse rapide depuis une notification | Manquant | Une pression ouvre l’application. La réponse depuis la notification reste absente. | [appui][appui] |
| TP099 | Avertissement sur les permissions de notification | Code | L’écouteur doit être actif. Les autorisations et la livraison sur appareil restent à éprouver. | [compte][compte] · [navigation][navigation] |
| TP100 | Ouverture du bon fil depuis la notification | Partiel | Le correspondant d’un texto détermine le fil, le vocal ouvre la boîte. L’ouverture à froid et la distinction de plusieurs lignes pour un même correspondant restent à démontrer. | [appui][appui] · [session][session] |
| TP101 | Nom d’expéditeur dans les notifications internes | Partiel | L’avis vocal générique omet l’expéditeur. Aucun nouveau nom de contact pour les textos internes. | [avis][avis] · [appui][appui] |
| TP102 | Aperçu multimédia dans la notification | Manquant | Le nouvel avis ne contient ni audio ni image. Aucun aperçu multimédia facultatif. | [avis][avis] |
| TP112 | Abonnement sans numéro déjà attribué | Partiel | L’accueil prend en charge le compte sans numéro. Le suivi relit les états sans nouvel achat. La reprise complète et l’achat en boutique restent à prouver. | [accueil][accueil] · [reprise][reprise] |
| TP121 | Offre sans publicité avec réponse rapide | Partiel | Le descriptif distingue Sans pub des forfaits intégrés. La réponse directe depuis l’alerte manque encore. | [Play][Play] · [appui][appui] |
| TP122 | Suppression des publicités dans Premium | Code | Aucun chargement AdSense observé dans le scénario Premium. La restauration des droits en boutique reste à valider. | [publicité][publicité] · [Play][Play] |
| TP123 | Placement des annonces près de l’envoi | Code | Le banc a contrôlé la liste des messages. Le clavier et la proximité du bouton Envoyer sur téléphone restent à vérifier. | [mesure][mesure] |
| TP132 | Vérification lors de la première connexion | Partiel | Le refus du code simulé ne crée aucun profil. Le code accepté crée un compte et l’accueil corrige l’avis de statut. Les restrictions et indisponibilités réelles restent à distinguer. | [compte][compte] |
| TP139 | Suivi publicitaire par identifiants | Code | Consentements distincts sur le site et le portail. Le comportement des identifiants dans les SDK natifs demeure à contrôler. | [vitrine][vitrine] · [portail][portail] |
| TP140 | Localisation à des fins de publicité | Partiel | Les paramètres de page sont réduits. Cela ne mesure pas la précision géographique des données que traite le module publicitaire. | [vitrine][vitrine] · [politique][politique] |
| TP141 | Historique d’achats et données publicitaires | Partiel | La commande Web porte sur une réservation. Aucune démonstration de suivi d’achat. Le guide décrit l’identifiant interne de récompense. | [mesure][mesure] · [Play][Play] |
| TP142 | Contenu utilisateur et identifiants de fonctionnement | Partiel | L’avis vocal ordinaire évite le contenu et les identifiants du message. Les autres traitements restent à rapprocher des fiches. | [avis][avis] · [politique][politique] |
| TP143 | Diagnostics de stabilité | Partiel | Les tests de fonctionnement et les rapports par compte ne fournissent pas de taux de plantage sur appareil. | [rapports][rapports] · [validation][validation] |
| TP144 | Conditions et politique de confidentialité | Code | La politique bilingue précise l’affiliation et les annonces. La publication effective des textes dans chaque canal reste à constater. | [politique][politique] · [validation][validation] |

### Phone2 · phone2.md

| ID | Critère du registre | État | Portée et limite | Preuve |
|---|---|---|---|---|
| P2020 | Déclaration de confidentialité | Partiel | Les textes précisent les finalités publicitaires. Le contrôle des bibliothèques réellement livrées et des fiches reste à faire. | [politique][politique] · [Play][Play] |
| P2021 | Suivi publicitaire | Partiel | La réservation et la personnalisation obéissent à deux choix distincts sur le Web. Aucun suivi tiers natif vérifié. | [vitrine][vitrine] · [publicité][publicité] |
| P2038 | Numéro local canadien | Code | Le numéro de l’indicatif retenu est présent dans le profil fictif. L’opérateur réel reste à vérifier. | [simulation][simulation] |
| P2078 | Réponse après notification | Partiel | L’appui n’interrompt pas un appel. L’ouverture à froid, la réponse et l’audio sur téléphone verrouillé restent à vérifier. | [appui][appui] · [session][session] |
| P2091 | Message vocal dans le fil | Partiel | Le nouvel avis ouvre la boîte, sans identifiant de ligne pour placer le vocal dans le bon fil. | [appui][appui] · [avis][avis] |
| P2102 | Compteurs par ligne et collègue | Manquant | Des minutes peuvent être regroupées par utilisateur. Les pastilles d’activité par ligne et collègue demandent un compteur distinct. | [usage][usage] · [rapports][rapports] |
| P2113 | Statistiques Pro | Partiel | Le portail calcule les réponses, les appels manqués et les durées sur les appels chargés. Aucun rapport exhaustif sur toute la période. | [calculs][calculs] · [mesure][mesure] |
| P2115 | Lecture d’un message vocal | Partiel | L’ouverture de la boîte préserve la lecture volontaire. Le transport de l’audio n’a pas été testé sur les deux plateformes. | [appui][appui] · [vocal][vocal] |
| P2133 | Notifications des textos | Partiel | L’ouverture du fil est couverte. Aucun interrupteur autonome de notification des textos n’a été ajouté. | [navigation][navigation] |
| P2134 | Masquage du texte dans l’aperçu | Code | Le nouvel avis vocal exclut le contenu et les identifiants. Le traitement du correspondant d’un texto reste distinct. | [avis][avis] · [appui][appui] |
| P2135 | Notifications en continu | Partiel | La réception du nouvel avis respecte Ne pas déranger. Les horaires de toutes les alertes professionnelles ne sont pas unifiés. | [avis][avis] |
| P2144 | Transcription automatique | Partiel | L’alerte est découplée de la transcription. Aucun changement d’unité ni extension des minutes. | [IA][IA] · [vocal][vocal] |
| P2145 | Résumé automatique | Partiel | Aucun rappel lors d’un nouveau résumé. Les droits par type d’appel et le budget restent à confirmer. | [IA][IA] · [vocal][vocal] |
| P2158 | Déclencheur externe sur message vocal reçu | Partiel | L’événement rejoint les appareils et abonnements Web enregistrés. Il n’offre pas de déclencheur externe pour les partenaires. | [poste][poste] · [avis][avis] |

### TextNow · textnow.md

| ID | Critère du registre | État | Portée et limite | Preuve |
|---|---|---|---|---|
| TN001 | Accueil et accès immédiat | Partiel | Premier compte et deuxième accès simulés. Aucun taux réel d’achèvement des étapes pour une ligne publique. | [compte][compte] · [accueil][accueil] |
| TN002 | Offre sans facture mensuelle ou annuelle | Partiel | L’accueil gratuit précise les échanges entre membres et la condition de forfait payant pour un numéro public. | [accueil][accueil] |
| TN003 | Numéro local gratuit canadien | Bloqué | Le jeu de test fournit les droits d’un forfait admissible. Aucune gratuité de ligne publique établie. | [accueil][accueil] · [simulation][simulation] |
| TN010 | Indiquer le prix du numéro avant l’attribution | Partiel | Le portail précise la condition tarifaire. Le prix local de chaque résultat dans le sélecteur natif demeure à ajouter. | [accueil][accueil] · [choix][choix] |
| TN014 | Confirmation de la prise du numéro | Code | Une demande simulée et une relecture concordante. Le suivi Web évite de relancer la commande. Aucun résultat réel d’opérateur. | [simulation][simulation] · [suivi][suivi] |
| TN015 | Consentement au moment du choix | Partiel | Le choix publicitaire et la politique sont précisés. Les deux liens légaux sur le dernier écran natif restent à établir. | [consentement][consentement] · [politique][politique] |
| TN099 | Boîte vocale | Partiel | L’alerte ordinaire fonctionne indépendamment de la transcription en laboratoire. La ligne externe exige toujours un forfait admissible. | [personnel][personnel] · [avis][avis] |
| TN101 | Transcription vocale | Code | Une nouvelle transcription ou un résumé ne répète plus l’alerte. Qualité et épuisement du quota non testés ici. | [IA][IA] · [vocal][vocal] |
| TN131 | Financement publicitaire | Partiel | Les brouillons prévoient des annonces pour Gratuit et Essentiel sous conditions. Aucun revenu commercial établi. | [Play][Play] · [fiches][fiches] |
| TN132 | Continuité pendant l’appel | Code | Le portail évite de charger les annonces en appel. Une pression sur un avis ne masque pas un appel actif. Vérifier les transitions physiques. | [publicité][publicité] · [appui][appui] |
| TN133 | Conséquences d’un bloqueur de publicité | Partiel | Les scripts tiers étaient bloqués au laboratoire. Le maintien d’une ligne avec un bloqueur réel demeure à tester. | [mesure][mesure] |
| TN134 | Suppression de la publicité seule | Code | L’option Sans pub reste distincte. Le brouillon ne démontre aucune vente ni disponibilité sur une boutique. | [Play][Play] |
| TN147 | Transparence des frais | Partiel | L’état du paiement reste inconnu lors du suivi. Aucun total final facturé ni taxe effectivement appliquée n’a été observé. | [reprise][reprise] |
| TN150 | Poursuite en Wi-Fi sans activation | Code | Le portail peut retrouver le compte sans ligne MIMT. Le passage sur appareil en Wi-Fi seul reste à valider. | [compte][compte] · [accueil][accueil] |
| TN171 | Solde de points | Partiel | Un avis de points temporaire sur le portail ne donne pas accès au solde dans le compte natif. | [compte][compte] |
| TN172 | Gagner des points | Partiel | L’avis de points ne constitue pas une présentation des règles de gain dans le client mobile. | [accueil][accueil] · [compte][compte] |
| TN174 | Récompense de première publicité | Partiel | Le rattachement de la vidéo volontaire au compte est documenté. Ni bonus livré ni récompense en points vérifiée. | [Play][Play] · [validation][validation] |
| TN178 | Confidentialité publicitaire | Code | Les tests distinguent le refus des mesures du site et le refus de personnalisation du portail. Les SDK de chaque variante restent à éprouver. | [balises][balises] · [publicité][publicité] |
| TN179 | Déclarations de collecte et de partage | Partiel | Les textes et l’admissibilité par forfait sont précisés. Le rapprochement des flux réels avec chaque formulaire reste ouvert. | [politique][politique] · [fiches][fiches] |
| TN182 | Règles et assistance | Code | Le texte public a été revu dans les deux langues. L’accès depuis l’application distribuée avant un achat reste à démontrer. | [politique][politique] · [validation][validation] |

### Fongo Works · fongo-works.md

| ID | Critère du registre | État | Portée et limite | Preuve |
|---|---|---|---|---|
| FW069 | Journal des appels répondus | Code | Appels simulés et contrôles de visibilité par titulaire. Aucun rapprochement avec le journal d’un opérateur réel. | [journal][journal] · [simulation][simulation] |
| FW070 | Journal professionnel du compte | Partiel | Le propriétaire voit les deux appels du test et le membre seulement le sien. Le journal d’entreprise est étayé sur le portail et l’API. L’accès global dans le client natif reste à démontrer. | [journal][journal] · [rapports][rapports] |
| FW071 | Filtre des appels manqués | Code | Le jeu de démonstration distingue l’absence de réponse. La présence d’un curseur de pagination ne valide pas le filtre sur tout le journal. | [calculs][calculs] · [démo][démo] |
| FW077 | Pastilles de notifications sur les onglets | Partiel | L’événement générique ne contient aucun compteur d’onglet ni état de lecture. | [avis][avis] |
| FW078 | Boîte vocale par poste | Partiel | L’alerte d’un poste exige le titulaire admissible et une appartenance. Aucun renvoi vers la boîte générale si le poste disparaît. Le sélecteur de boîtes par poste reste à démontrer sur mobile. | [poste][poste] · [essais][essais] |
| FW079 | Liste visuelle des messages vocaux | Code | La pression peut ouvrir la liste vocale du compte connecté. Aucun identifiant d’enregistrement ni sélection automatique. | [appui][appui] · [navigation][navigation] |
| FW080 | Lecture et pause du message vocal | Code | Le parcours ouvre la boîte sans activer le lecteur. Aucun transport audio réel testé. | [appui][appui] |
| FW087 | Réception des appels avec notifications | Partiel | La navigation protège l’appel en cours. Réception d’une sonnerie sur un appareil verrouillé encore à vérifier. | [session][session] · [compte][compte] |
| FW088 | Réception des messages avec notifications | Partiel | Le fil de message et la boîte vocale ont des destinations distinctes. Les notifications refusées et le retour après une perte de connexion restent à éprouver. | [appui][appui] · [simulation][simulation] |
| FW093 | Publicité et retrait des annonces | Code | Affaires et Affaires Pro sont décrits sans annonces intégrées. Aucun droit commercial vérifié en boutique. | [Play][Play] · [fiches][fiches] |
| FW094 | Déclarations de confidentialité publicitaire | Partiel | La politique et les choix publicitaires ont changé. Les déclarations des SDK et les flux des variantes distribuées restent à rapprocher. | [mesure][mesure] · [politique][politique] |
| FW095 | Données liées à l’identité | Partiel | L’avis vocal est générique. Le guide signale séparément l’identifiant de récompense. Les traitements liés au compte restent à contrôler par prestataire. | [avis][avis] · [Play][Play] |
| FW119 | Alerte vocale sur montre | **Manquant → Partiel** | Nouvel événement générique sur premier dépôt Affaires et ouverture de la boîte sur téléphone. Même périmètre partiel que FM107. Aucun relais, affichage ou geste de fermeture démontré sur montre. | [poste][poste] · [avis][avis] · [navigation][navigation] |
| FW121 | Accès aux messages vocaux sur montre | Manquant | Aucun accès watchOS à la liste des messages. Le lien mobile ne suffit pas à établir une interface pour montre. | [appui][appui] |

### Fongo Mobile · fongo-mobile.md

| ID | Critère du registre | État | Portée et limite | Preuve |
|---|---|---|---|---|
| FM001 | Promesse d’accès et inscriptions | Bloqué | Le statut actif des comptes et les indicateurs du personnel ne prouvent ni une audience active ni un nombre d’inscriptions comparable. | [rapports][rapports] |
| FM002 | Téléchargement sans contrat | Partiel | La documentation distingue les forfaits. Aucune fiche publique ou installation gratuite n’a été validée par ces essais. | [validation][validation] |
| FM004 | Seconde identité pour les particuliers | Partiel | L’accueil distingue l’identifiant MIMT du numéro public. Les sites tiers n’ont pas été testés. | [accueil][accueil] |
| FM009 | Choix du numéro exact | Code | L’indicatif demandé et le numéro du reçu concordent avec le profil simulé. Aucune ligne réelle. | [simulation][simulation] · [suivi][suivi] |
| FM010 | Continuer ou fermer le choix | Code | Le retour sur un paiement déjà amorcé mène au suivi en lecture seule. L’état financier reste inconnu. | [choix][choix] · [reprise][reprise] |
| FM011 | Aperçu avant inscription | Code | La mesure vise la retenue du numéro. La simple consultation et l’attribution restent distinctes. Aucune réservation publique réelle. | [vitrine][vitrine] · [simulation][simulation] |
| FM054 | Réception des alertes d’appel | Partiel | L’appui sur un avis ne recouvre pas l’appel actif. La sonnerie et le réveil sur appareil verrouillé restent à tester. | [appui][appui] · [compte][compte] |
| FM083 | Notification des textos | Code | Le routage vers le fil et l’enregistrement du texto ont été contrôlés séparément. Réception réelle hors ligne non observée. | [navigation][navigation] · [simulation][simulation] |
| FM087 | Messagerie vocale visuelle | Code | L’avis de dépôt ordinaire peut ouvrir la liste du compte connecté, sans sélectionner ni lire automatiquement un message. | [personnel][personnel] · [appui][appui] |
| FM088 | Repères des messages vocaux | Partiel | Le texte de l’avis protège l’identité. Le nom, la photo et le type de ligne dans la liste ne sont pas enrichis. | [avis][avis] |
| FM089 | Lecture et pause d’un message vocal | Code | L’appui ouvre la liste. La lecture reste volontaire et l’expiration réelle des liens audio n’est pas validée ici. | [appui][appui] |
| FM107 | Alerte vocale sur montre | Partiel | L’événement destiné au téléphone existe désormais sans résumé IA. Le relais et la fermeture sur montre restent à prouver. | [avis][avis] · [navigation][navigation] |
| FM108 | Accès à la boîte vocale sur montre | Manquant | Le raccourci natif vise le téléphone. Aucune boîte vocale watchOS ajoutée. | [appui][appui] |
| FM111 | Publicité et interruption | Code | Le scénario d’appel exclut le chargement initial AdSense. L’effet sur le clavier et les transitions mobiles reste à mesurer. | [portail][portail] · [publicité][publicité] |
| FM112 | Retrait des annonces | Code | Le scénario Premium exclut les annonces. Aucun rétablissement de droits antérieurs en boutique n’a été essayé. | [publicité][publicité] · [Play][Play] |
| FM113 | Suivi entre applications | Partiel | Les préférences Web sont mieux respectées. Aucune nouvelle preuve de suivi entre applications ou de refus sur iOS. | [consentement][consentement] · [portail][portail] |
| FM114 | Catégories de données déclarées | Partiel | Le texte précise l’affiliation, les deux forfaits et l’identifiant de récompense. La liste exhaustive des données natives reste à contrôler. | [politique][politique] · [Play][Play] |
| FM115 | Partage à des tiers | Bloqué | Le banc a bloqué les échanges tiers. Il ne permet aucune attestation d’absence de partage en exploitation. | [mesure][mesure] · [validation][validation] |

### RingCentral RingEX Canada · ringcentral.md

| ID | Critère du registre | État | Portée et limite | Preuve |
|---|---|---|---|---|
| RC055 | Journal téléphonique | Code | Les contrôles de rôle du journal et le scénario de trois appels sur une ligne sont distincts. Le cas réel à deux lignes reste ouvert. | [journal][journal] · [simulation][simulation] |
| RC065 | Administration centralisée | Code | Les droits collectifs sont réservés au propriétaire et à l’administrateur. Le test API positif de consommation porte sur le propriétaire. Les rapports du personnel sont séparés. | [accès][accès] · [vue][vue] · [rapports][rapports] |
| RC068 | Suivi des files | Partiel | La revue des appels chargés ne décrit pas les agents ni l’attente en temps réel. | [suivis][suivis] · [démo][démo] |
| RC069 | Rappel depuis la file | Partiel | Repérage des rappels dans le journal. Aucun maintien de priorité dans une file. | [suivis][suivis] |
| RC070 | Rapports de file | Partiel | Les durées et appels sans réponse ne produisent aucun rapport d’attente, d’abandon ou de délai de réponse par file. | [calculs][calculs] · [mesure][mesure] |
| RC071 | Analyse historique | Partiel | Les filtres sur appels chargés sont étayés par la démonstration en deux langues. Une seule ligne dans ce jeu, sans agrégation exhaustive sur le serveur. | [calculs][calculs] · [démo][démo] |
| RC072 | Analyse en direct | Manquant | La lecture du journal et les rapports internes ne délivrent pas de flux d’analyse en direct au client. | [rapports][rapports] · [mesure][mesure] |
| RC082 | Résumé après appel | Code | Le changement cible les alertes de boîte vocale. Les résumés des appels enregistrés restent soumis à leurs propres conditions. | [IA][IA] |
| RC094 | Analyse et coaching | Manquant | Les indicateurs résument l’activité. Aucun accompagnement qualitatif des conversations n’est établi. | [rapports][rapports] · [calculs][calculs] |
| RC096 | Boîte vocale | Code | La notification ouvre la boîte sans résumé préalable et sans lecture automatique. Le suivi d’écoute réel reste à vérifier. | [avis][avis] · [appui][appui] |
| RC101 | Priorité vocale urgente | Partiel | Le dépôt déclenche un avis générique. L’expéditeur ne dispose pas d’un indicateur d’urgence explicite. | [IA][IA] · [avis][avis] |
| RC102 | Confidentialité du message vocal | Manquant | Le contenu est masqué dans l’alerte. L’expéditeur n’a toujours pas de commande pour marquer un vocal privé. | [avis][avis] |
| RC189 | Traitement de données personnelles | Partiel | Le texte précise l’identifiant de récompense. Les flux du binaire à publier restent à rapprocher des déclarations Play. | [politique][politique] · [Play][Play] |
| RC190 | Données liées à l’identité sur Apple | Partiel | Les corrections visent la vitrine, le portail et les documents Android. Le rattachement des données aux comptes sur iOS demeure à examiner. | [politique][politique] · [validation][validation] |
| RC191 | Données non liées à l’identité sur Apple | Bloqué | Un avis générique n’établit aucune dissociation des données audio, de localisation ou de diagnostic dans le binaire Apple et sur le serveur. | [avis][avis] · [validation][validation] |
| RC197 | Adoption professionnelle | Bloqué | Les comptes de statut actif et les volumes internes ne prouvent pas le nombre d’entreprises clientes comparables. | [rapports][rapports] · [interne][interne] |

Signé par **OpenAI Codex**, vérification indépendante du registre MIMT, le 13 décembre 2026 UTC. Signature rédactionnelle.

[compte]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/parcours-2026-12-13/README.md
[accueil]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/Home.tsx
[reprise]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/parcours-2026-12-13/resume-note.md
[suivi]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/PendingActivation.tsx
[choix]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/NumberCheckout.tsx
[avis]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/services/voicemailPush.ts
[personnel]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/routes/twilioVoice.ts#L556-L563
[poste]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/routes/twilioPbx.ts#L290-L297
[essais]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/test/voicemailPush.test.ts
[IA]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/ai/voicemail.ts
[vocal]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/parcours-2026-12-13/voicemail.md
[appui]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/pushTapTarget.ts#L25-L38
[navigation]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/src/lib/pushTapTarget.test.ts
[session]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/mobile/app/_layout.tsx#L28-L40
[vitrine]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/web/lib/tags.ts
[consentement]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/web/components/ConsentBanner.tsx
[balises]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/web/test/tags.test.ts
[politique]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/web/components/pages/PrivacyPage.tsx
[portail]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/ads/Ads.tsx
[publicité]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/ads/AdsProvider.test.tsx
[mesure]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/validation-2026-12-13/mesure/NOTE-FR.md
[Play]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/store/google-play.md#L95-L96
[fiches]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/store/android-listings.json
[validation]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/validation-2026-12-13/README.md
[accès]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/pbx/access.ts#L36-L53
[journal]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/test/business.routes.test.ts#L289-L301
[usage]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/src/routes/business.ts#L697-L720
[vue]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/business/Overview.test.tsx
[suivis]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/pages/business/CallReview.test.tsx
[calculs]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/webphone/src/lib/businessCalls.test.ts
[rapports]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/validation-2026-12-13/rapports/NOTE.md
[inventaire]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/validation-2026-12-13/rapports/fonctions.json
[démo]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/validation-2026-12-13/mesure/portal-measures.json
[interne]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/apps/api/test/adminDashboard.test.ts
[simulation]: https://github.com/takatakca/mimtcaapp/blob/19d4e5380098875a47d10754329c3e0b61eab670/docs/parcours-2026-12-13/simulation/note.md
