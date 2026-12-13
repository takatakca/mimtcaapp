# Android 35 · Vérification de la saisie sur le paquet 263

[Retour au dossier](../README.md) · [Environnement et requêtes 262](../transition/README.md) · [PR 198](https://github.com/takatakca/mimtcaapp/pull/198) · [CI](https://github.com/takatakca/mimtcaapp/actions/runs/49068186854) · [1 339 cas avec PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/49068186874) · [relevé](ci198.json)

## Essai indépendant sur appareil virtuel neuf

Le [contrôle de saisie](https://github.com/takatakca/mimtcaapp/actions/runs/49069640343) du 13 décembre à 05 h 06 UTC utilise les mêmes commandes que [l’échec sur la version 262](https://github.com/takatakca/mimtcaapp/actions/runs/49067683014). Seuls le paquet et son empreinte attendue ont changé. Le paquet a été téléchargé directement depuis les artefacts du projet et vérifié avant installation. [Contrôle de la signature v2, de l’activité principale et de la configuration](controle.txt). Cette version est signée pour le débogage.

| Saisie ou contrôle | Résultat constaté | Capture |
|---|---|---|
| Avant saisie | Un champ numérique, six raccourcis, aucune ville | [Accueil de la recherche](shortcuts.png) |
| 51 | Les deux chiffres restent visibles. Compléter les trois chiffres. Les raccourcis proposés correspondent au préfixe. | [Indicatif partiel](invalid-51.png) |
| 999 | Message d’indicatif non offert, invitation à en changer | [Indicatif non desservi](invalid-999.png) |
| 438 | L’appareil reçoit l’inventaire public. Les sept libellés détectés dans l’arbre Android portent cet indicatif. Six numéros sont entièrement visibles dans la capture. | [Affichage des résultats](inventory-438.png) |

L’écran précise qu’il s’agit d’un aperçu. Aucune ligne n’a été sélectionnée, retenue ou attribuée. La liste est celle du service réel au moment de la consultation. L’empreinte SHA-256 du paquet est `767d670ca256e170d7e177d7caec19e394304fd938c03edcac5f80114a17f3d9`.

## Épuisement et incidents du banc d’essai

Le [premier essai de la variante Play](https://github.com/takatakca/mimtcaapp/actions/runs/49068186863/job/150938510372) a atteint la [recherche 514](empty-514.png). Aucun 438 n’est proposé. Le message indique qu’il n’y a aucun numéro disponible. La suite de cet essai a échoué lors de la lecture de la zone de texte après plusieurs attentes du lanceur Android. Le test indépendant ci-dessus conserve la preuve de la saisie réelle.

Sur la version 262, le lanceur Pixel a recouvert la connexion pour [APKPure](echec-262-apkpure.png) et [Aptoide](echec-262-aptoide.png). Les échecs de ces deux contrôles sont conservés. Les captures ne démontrent pas un succès du parcours de connexion.

---

Signé par **OpenAI Codex** · 2026-12-13 05:09 UTC
