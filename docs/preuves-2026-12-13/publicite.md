# Publicités · décisions par écran

> **Conditions actuelles de diffusion.** [Mesure et consentement](https://github.com/takatakca/mimtcaapp/tree/39995e26fd8eadf01cb45dfc78151eb55fcee4cb/docs/validation-2026-12-13). Les résultats antérieurs sous débogage et les douze simulations ci-dessous sont distincts des [contrôles en production](livraison.md).

[Sommaire](README.md) · 13 décembre 2026 UTC

| ID | Emplacement | Format et déclencheur | Fréquence et suppression | Preuve ou limite |
|---|---|---|---|---|
| PUB01 | Android Play et iOS · Messages | Bannière adaptative ancrée sous la liste des conversations. Il faut un compte admissible, le SDK prêt et un écran actif. | Une unité par montage actif. Aucun minuteur de rafraîchissement applicatif. Dépend ensuite du SDK. Masquée en appel et au changement d’écran. | Implémenté. La configuration de test Play 256 utilise les unités de démonstration. Aucune impression réelle observée. |
| PUB02 | Android Play et iOS · Appels | Bannière adaptative sous l’historique, seulement dans Récents. | Même règle de montage. Absente du clavier. Retirée pendant connexion, sonnerie ou communication. | Implémenté. Tester la transition vers un appel entrant sur appareil physique avec une unité approuvée. |
| PUB03 | Android Play et iOS · Compte, consommation | Vidéo récompensée sur demande. Préchargement après autorisation du SDK. L’utilisateur choisit de l’ouvrir. Fermeture, erreur et confirmation ont des états séparés. | Un affichage par action. Rechargement à la fermeture. Dix minutes sortantes par récompense acceptée, jusqu’à cinq crédits par jour UTC, soit 50 minutes. Ce plafond concerne les crédits. | Implémenté. Le crédit exige une confirmation signée du fournisseur. Un écran de test ne crédite rien de façon démontrée. Tester un appel entrant pendant la lecture déjà commencée. |
| PUB04 | Applications Amazon, Huawei, Samsung, APKPure et Aptoide | Les profils compagnons Android désactivent les annonces intégrées et la facturation Play. | Aucune impression prévue sur ces variantes. Contrôler le manifeste final de chaque boutique. | Configuration dans le dépôt, à vérifier sur les paquets de publication. |
| PUB05 | Portail · /messages | Bannière horizontale après la liste et encart latéral sur grand écran. Libellé Publicité et lien de retrait. | Une unité par emplacement et par changement de chemin. Masquage de la barre latérale sur petit écran. Aucun rafraîchissement programmé par MIMT. | Simulation locale. Deux encarts à 1 366 px, un à 390 px en Gratuit, aucun en Premium à 1 366 px. |
| PUB06 | Portail · /appels | Bannière et encart latéral de la liste. Aucune unité en appel actif. | Même règle de montage, de taille et de compte. Le script est chargé une seule fois. | Simulation locale. Deux encarts à 1 366 px, un à 390 px en Gratuit, aucun en Premium à 1 366 px. |
| PUB07 | Portail · /messagerie | Bannière et encart latéral du répondeur. | Même règle de montage, de taille et de compte. Aucun affichage forcé entre deux lectures. | Simulation locale. Deux encarts à 1 366 px, un à 390 px en Gratuit, aucun en Premium à 1 366 px. |
| PUB08 | Parcours exclus | Inscription, code de vérification, choix de numéro dans le client, fil de conversation, écran d’appel et paiement ne comportent pas d’emplacement dédié. Le compte du portail ne comporte pas d’unité. | Aucun déclenchement prévu. Le chargement d’un script global ne constitue pas une impression. | Compte du portail vérifié localement sur trois configurations. Preuve réelle des interruptions et de l’absence de recouvrement encore requise. |
| PUB09 | Vitrine publique mimt.ca | La page prépare le consentement par défaut refusé et peut charger le script AdSense avec le compte éditeur. La balise d’identification et ads.txt déclarent l’éditeur. | Chargement de la page. Les annonces automatiques, exclusions d’URL, recouvrement et fréquence éventuelle dépendent aussi de la console du fournisseur. | Aucun inventaire de la console privée disponible. Ne pas promettre l’absence d’une annonce automatique sur la vitrine avant ce contrôle. |
| PUB10 | Forfaits et consentement | Gratuit et Essentiel sont admissibles. Premium, Affaires et Affaires Pro incluent le retrait. Option Sans pub du catalogue à 3,99 $ CA par mois ou 29,99 $ CA par an. | L’option ou le forfait retire les unités intégrées, y compris le bouton de récompense. Le refus de personnalisation conserve les annonces admissibles sans personnalisation. | Tarifs du code, taxes et prix des boutiques à contrôler. Aucun achat ni test d’attribution en production. |
| PUB11 | Récompense MIMT Points | Retrait pour sept jours contre 200 points, pour un compte admissible avec publicité. | Maximum quatre échanges par mois dans le catalogue. Le compte reçoit un droit temporaire sans publicité. | Code partagé et service de points présents. Aucun échange, débit de points ou prolongement testé sur un vrai compte. |


## Ce que les contrôles permettent de conclure

Les douze captures du portail utilisent le mode de démonstration et des encarts explicitement simulés. Les douze vérifications locales ont réussi. Aucun chargement de publicité externe, paiement, revenu, action sur une annonce ou promesse de rémunération. Le paquet Android de test 256 active la logique Play, mais les deux valeurs d’unités intégrées ne sont pas des chaînes de production valides. Le sélecteur utilise donc les unités de test de Google. Aucun client de production n’a servi à visionner des publicités.

Sur mobile, le traitement d’une erreur de rendu s’arrête dans le composant d’annonce. L’écran reste monté. Le bouton de récompense peut se réactiver après la fermeture. Il faut encore tester sur un véritable appareil la perte de réseau, le refus du SDK, une création vide, l’arrivée d’un appel pendant une vidéo déjà ouverte et la mise en arrière-plan. Le SDK peut gérer sa propre fréquence. Les décisions de personnalisation reposent sur le consentement, UMP et la permission de suivi iOS lorsqu’elle s’applique.

Dans le portail, le compte, les droits et le chemin sont contrôlés avant l’affichage. Sans configuration AdSense valide en production, aucun encart ne doit apparaître. Un échec de lecture du consentement donne par défaut une publicité non personnalisée. Le masquage visuel d’une barre latérale par CSS ne prouve pas l’absence de requête réseau.

## Fichiers de référence

- Mobile · `apps/mobile/src/components/Ads.tsx`, `apps/mobile/src/services/ads.ts`, `apps/mobile/src/lib/adPlacement.ts`, `apps/mobile/app.config.ts` et écrans de l’onglet Compte, Appels et Messages.
- Portail · `apps/webphone/src/ads/Ads.tsx`, `apps/webphone/src/ads/adsense.ts`, `apps/webphone/src/components/Shell.tsx`.
- Vitrine · `apps/web/lib/root-layout.tsx`, `apps/web/lib/tags.ts`, `apps/web/lib/adsTxt.ts`.
- Récompense et droits · `apps/api/src/routes/rewards.ts`, `packages/shared/src/addons.ts`, `packages/shared/src/plans.ts`. Les tests du serveur sont dans [la liste de tests](tests.md).

---

Signé par **OpenAI Codex** · 13 décembre 2026 UTC · [code examiné](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc).
