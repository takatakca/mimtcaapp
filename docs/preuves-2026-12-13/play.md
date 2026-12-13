# MIMT sur Google Play

> **Décision sur la dernière révision.** Conserver le brouillon existant et ne rien soumettre. Voir [les sept conditions](livraison.md) et [les déclarations revues](https://github.com/takatakca/mimtcaapp/tree/39995e26fd8eadf01cb45dfc78151eb55fcee4cb/docs/validation-2026-12-13/google-play.md). Les sections suivantes conservent le premier relevé de débogage.

## Décision du 13 décembre 2026 UTC

**Publication non démontrée.** Le seul binaire examiné ici est un APK de test de la variante Play. La [tentative de signature](https://github.com/takatakca/mimtcaapp/actions/runs/49057697629/job/150901678752) signalée au dossier s’est arrêtée faute de quatre paramètres de signature d’importation approuvés. Aucun Android App Bundle (AAB) signé n’en est sorti. L’ouverture de la [fiche publique attendue](https://play.google.com/store/apps/details?id=ca.mimt.app&gl=CA), l’installation depuis Play et l’approbation en production restent à prouver.

L’examen est local. Les liens ci-dessous renvoient aux sources de référence. Aucune interrogation de la console, action sur les comptes, opération de facturation, suppression ou communication externe n’a eu lieu.

## Périmètre de la preuve

| Contrôle | Résultat local |
|---|---|
| Exemplaire antérieur | `MIMT-test-0.1.0-254.apk`, 119 886 040 octets. Le SHA-256 correspond au fichier de sommes livré. |
| Empreinte SHA-256 | `088e486d4f29824bbdc17de66f52960729e7b6fd90859513a97e1a73e889a2e7` |
| Identité | `ca.mimt.app`, version 0.1.0, code 254, activité principale MIMT. |
| Android | Minimum 24, cible et compilation 36. Architectures arm64-v8a, armeabi-v7a, x86_64. Revalider les critères Play à la soumission. |
| Signature | Le rapport local de vérification atteste une signature APK v2 avec certificat Android Debug. Cette signature ne permet pas de conclure à la signature d’importation de l’AAB. |
| Configuration embarquée | Canal Play, achats intégrés actifs dans la configuration, publicité autorisée par le canal, Firebase désactivé. Bibliothèque Google Play Billing 9.1.0. |
| Publicité | Le manifeste contient l’identifiant d’exemple de Google. La configuration Android fournie ne contient ni unité de bannière ni unité récompensée personnalisée. Le code utilise alors les unités de test Google. Aucun affichage réel, revenu ou crédit de récompense prouvé. |

Méthode reproductible sur cet exemplaire avec `sha256sum --check SHA256SUMS`, `aapt2 dump badging`, `aapt2 dump permissions`, `aapt2 dump xmltree` et lecture sélective de `assets/app.config`. Les contrôles du code portent sur [f94e83a](https://github.com/takatakca/mimtcaapp/tree/f94e83a4c02937fd5b040a648827e5603191db9f). La présence de chaque changement de cette révision dans l’ancien APK n’est pas établie.

## Autorisations et déclarations Play

**42 demandes distinctes** dans le manifeste fusionné. Une permission propre à l’application est aussi définie au niveau signature et compte une seule fois parmi les 42 demandes. L’inventaire `permissions.json` reprend leur ordre exact. Les fichiers cités expliquent l’usage prévu. Pour les permissions de bibliothèques et de lanceurs, l’attribution précise doit être confirmée par le rapport de fusion du manifeste de production. Une permission déclarée ne prouve ni son octroi ni un transfert de données.

- **Appels.** Le service vocal déclare le type microphone. Préparer la déclaration de service au premier plan, sa justification et la démonstration d’un appel ordinaire continuant en arrière-plan. Déclarer l’usage de l’intention plein écran réservé aux appels entrants. Tester le refus, le repli sur notification et l’arrêt du service après l’appel. Vérifier le micro et le routage Bluetooth, dont le droit historique limité à l’API 30.
- **Notifications.** Le code prévoit les permissions système et un service de messagerie. Le [contrôle Firebase](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/src/lib/pushConfig.ts) bloque l’inscription en l’absence de configuration. Aucune réception d’appel garantie sur cet APK, y compris application ouverte. Tester séparément notification, sonnerie, prise d’appel et audio bidirectionnel.
- **Contacts et médias.** La permission du carnet est également demandée depuis le [sélecteur du clavier](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/src/components/PhoneKeypad.tsx), en plus de l’onglet Contacts. Le manifeste ne demande ni écriture du carnet, ni caméra, ni accès général au stockage ou aux photos, ni accès aux SMS ou au journal d’appels du système. Aucun droit de localisation précise ou approximative n’y apparaît. Ce constat reste compatible avec une adresse civique saisie ou une localisation approximative déduite de l’IP.
- **Publicité.** Renseigner les déclarations relatives aux annonces et à l’identifiant publicitaire si le bundle conserve ces usages. La présence des permissions d’attribution, de thèmes publicitaires et de provenance des installations impose un examen des flux réels. Les unités d’exemple ne dispensent pas de cette analyse.
- **Compatibilité.** Seize demandes liées aux compteurs ou réglages des lanceurs figurent en fin de liste. Tester leur utilité et leur retrait éventuel avec les bibliothèques concernées. Les deux permissions biométriques ne démontrent aucune collecte d’empreinte. Les règles de sauvegarde et de transfert de cet APK excluent les préférences SecureStore.

Références du dépôt · [configuration Android](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/app.config.ts) et [déclarations préparatoires](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/docs/store/google-play.md).

## Sécurité des données à réconcilier

Trois écarts importants empêchent de recopier la grille du dépôt sans vérification.

1. **Forfaits exposés aux annonces.** Le guide Play indique que tous les abonnements payants sont sans publicité. La [politique du site dans le dépôt](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/web/components/pages/PrivacyPage.tsx) cite le forfait Gratuit pour les annonces. Le [service publicitaire](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/src/services/ads.ts) vérifie le droit Sans pub. [Essentiel](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/packages/shared/src/plans.ts) ne l’inclut pas automatiquement. L’[option Sans pub](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/packages/shared/src/addons.ts) ou Premium retire les annonces. Aligner la règle commerciale, les fiches et la politique puis vérifier ces quatre profils.
2. **Identifiant de compte et récompenses.** Le [composant d’annonce récompensée](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/src/components/Ads.tsx) prépare une requête de vérification côté serveur avec un identifiant utilisateur lors du chargement de l’annonce, potentiellement avant le choix de la regarder. Évaluer cette donnée séparément de l’identifiant publicitaire. Confirmer le destinataire, la nécessité, la durée, la finalité et la qualification du partage. Examiner une référence de transaction opaque pour minimiser la donnée.
3. **Consentement et données facultatives.** Le code utilise le consentement Google UMP et un choix de personnalisation distinct. Une annonce non personnalisée peut encore transmettre des données techniques. Distinguer le refus de personnalisation de l’absence de collecte. Documenter les interactions, diagnostics, identifiants et l’IP envoyés selon le forfait et les options des SDK. Vérifier le retrait du consentement dans les [réglages de confidentialité](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/app/settings/privacy.tsx).

| Données | Vérification attendue avant validation de la déclaration |
|---|---|
| Compte et accès | Distinguer identifiants, nom, numéro et éventuelle adresse électronique selon la voie de connexion. Éviter de déclarer tous ces champs obligatoires pour tous les parcours. |
| Appels et urgences | Distinguer l’adresse civique 9-1-1 des données de localisation et les registres de téléphonie du journal Android. Contrôler finalités, destinataires, conservation et accès légal. |
| Carnet et textos | La recherche du carnet reste locale. Le numéro choisi sert à l’action demandée. Distinguer les SMS et MMS opérateur des échanges par identifiant MIMT et traiter l’historique, les pièces jointes et leurs métadonnées. |
| Photos et audio | Les photos choisies sont envoyées par le parcours MMS. Dans la révision étudiée, le brouillon d’accueil vocal Android attend la confirmation de transfert. Distinguer audio en direct, messages conservés, transcription et éventuels enregistrements Affaires. |
| Signature de texto | La signature volontaire est stockée localement par compte et ligne. Une signature insérée puis envoyée fait partie du message. Contrôler la durée de conservation locale indépendamment de la suppression serveur. |
| Intelligence artificielle | Vérifier le consentement spécifique, son retrait, les données réellement transmises aux prestataires, la durée et le traitement hors Canada. Documenter les usages individuels et Affaires séparément. |
| Paiements | Déclarer l’historique des achats et les données de vérification reçues. Distinguer les paiements Play dans l’application et les parcours Web. Le chargement du SDK ne confirme aucune vente. |
| Notifications et mesure | Distinguer jetons de notification et identifiants publicitaires. Vérifier les métadonnées visibles sur écran verrouillé et les diagnostics éventuellement envoyés par chaque SDK. |

La [configuration de l’API](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/src/api/client.ts) utilise HTTPS par défaut. Confirmer le chiffrement de tous les flux du bundle final et les engagements des prestataires avant de répondre globalement. Vérifier les exceptions de traitement pour compte de tiers avec les contrats réels. Les libellés du manifeste seuls ne permettent pas de conclure sur le partage.

**Suppression de compte.** Le code prévoit un parcours dans Compte, une authentification récente, une fermeture immédiate puis une tâche de suppression à 30 jours. Certains registres restent conservés selon les obligations applicables. Un abonnement Play se gère dans Play. Vérifier sans suppression réelle que la [page publique prévue](https://mimt.ca/confidentialite/#suppression) est accessible sans application et que son contenu concorde avec [l’API](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/api/src/routes/me.ts) et la [tâche de suppression](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/api/src/jobs/accountDeletion.ts). L’exécution de cette tâche en production n’est pas attestée ici.

## Fiche et éléments visuels

La [source des fiches Android](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/docs/store/android-listings.json) et le [générateur](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/scripts/android-store-kit.mjs) définissent un brouillon bilingue de catégorie Communication. Contrôle local des longueurs selon les limites du générateur, avant toute insertion dans Play Console.

| Langue | Titre | Titre sur 30 | Résumé sur 80 | Description sur 4 000 | Notes sur 500 |
|---|---|---:|---:|---:|---:|
| fr-CA | MIMT – Téléphonie au Canada | 27 | 56 | 1 036 | 168 |
| en-CA | MIMT – Calling in Canada | 24 | 45 | 818 | 145 |

- L’icône de 512 × 512 et le visuel de 1 024 × 500 sont présents aux dimensions prévues. Le générateur ne fournit aucune capture d’écran native. Vérifier séparément les captures du binaire retenu sur appareil avec données fictives.
- Privilégier la fiche générée et vérifier les conditions d’accès, les alertes, les limites commerciales et le 9-1-1. Le guide historique évoque le transfert d’un numéro. Ne pas le promettre sans preuve d’activation. La règle d’adresse avant tout appel doit aussi tenir compte des [appels internes par identifiant](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/src/lib/dial.ts) et du parcours d’urgence. Aucun appel d’urgence de test.
- Préparer un accès d’examen autorisé et stable, sans données personnelles réelles. Valider le public adulte proposé, le questionnaire IARC, les échanges entre utilisateurs, les achats, les fonctions IA disponibles et les outils de signalement ou de modération. Une classification envisagée ne constitue pas une décision de Google.

## Conditions restant à satisfaire

| Étape | Preuve recherchée |
|---|---|
| Signature et propriété | Vérifier le compte éditeur, l’attribution du paquet, Play App Signing et la clé d’importation existante. Les quatre paramètres manquants concernent le coffre, son mot de passe, l’alias et le mot de passe de clé. Utiliser exclusivement la procédure approuvée, sans remplacer de clé. |
| AAB de diffusion | Réussite du [workflow signé](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/.github/workflows/mobile-android.yml), version supérieure à toute version déjà soumise, empreinte du bundle et comparaison du manifeste final avec les 42 permissions de test. Vérifier aussi la compatibilité des bibliothèques natives avec les pages de 16 Kio et les exigences d’API en vigueur. |
| Services | Firebase et voix configurés, authentification fonctionnelle, choix publicitaire légalement validé, identifiants publicitaires de diffusion approuvés si les annonces sont retenues. Contrôler les produits mensuels et annuels des trois offres, la validation des droits et la restauration en environnement de test autorisé sans paiement. |
| Examen | Déclarations finalisées, visuels réels, accès d’examen, restrictions de diffusion et exigences de test fermé selon le compte. L’éventuelle condition des 12 testeurs pendant 14 jours doit être vérifiée dans la console pour ce compte. |
| Production | Consigner la décision Google, le pays et la piste, la version effectivement disponible, l’URL publique, l’installation depuis Play, puis les vérifications datées sur appareil. Un test interne ou une page Web accessible ne démontre pas la diffusion publique. |

Références complémentaires · [guide de compilation](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/docs/store/android-build.md), [guide de distribution](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/docs/store/ANDROID-2026-12-13.md) et [parcours des achats](https://github.com/takatakca/mimtcaapp/blob/f94e83a4c02937fd5b040a648827e5603191db9f/apps/mobile/src/lib/purchases.ts). Aucune dépense engagée. Toute étape nécessitant un paiement reste à l’arrêt.

---

Signé par **OpenAI Codex** · 13 décembre 2026 UTC · [code examiné](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc).
