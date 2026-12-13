# Disponibilité et preuve technique

[Sommaire](README.md) · Relevé du 2026-12-13 04:49 UTC

Les contrôles HTTP ci-dessous utilisent des lectures sans compte. Une erreur 503, une absence de réponse et une réponse 200 sur une ancienne version sont trois résultats distincts. Un résultat de santé réussi à un instant donné n’atteste pas la voix, les textos, une attribution, la publicité ou le paiement. Les contrôles publics ne demandent ni SMS, ni appel, ni réservation. Aucune intervention sur l’hébergement n’a été effectuée.

## Résultats publics horodatés

| UTC | URL | HTTP | Vérification TLS | Durée en secondes |
|---|---|---|---|---|
| 2026-12-13T03:09:37+00:00 | https://mimt.ca/ | 503 | 0 | 2.779999 |
| 2026-12-13T03:09:41+00:00 | https://app.mimt.ca/connexion | 503 | 0 | 5.100117 |
| 2026-12-13T03:09:47+00:00 | https://api.mimt.ca/healthz | 503 | 0 | 5.204159 |
| 2026-12-13T03:09:53+00:00 | https://play.google.com/store/apps/details?id=ca.mimt.app&hl=en_CA&gl=CA | 404 | 0 | 0.385388 |
| 2026-12-13T03:31:12+00:00 | https://mimt.ca/ | 200 | 0 | 0.803282 |
| 2026-12-13T03:31:14+00:00 | https://app.mimt.ca/connexion | 200 | 0 | 0.221232 |
| 2026-12-13T03:31:15+00:00 | https://api.mimt.ca/healthz | 200 | 0 | 0.166733 |
| 2026-12-13T03:31:16+00:00 | https://play.google.com/store/apps/details?id=ca.mimt.app&hl=en_CA&gl=CA | 404 | 0 | 0.276641 |
| 2026-12-13T04:21:12+00:00 | https://mimt.ca/ | 200 | 0 | 0.405374 |
| 2026-12-13T04:21:14+00:00 | https://app.mimt.ca/connexion | 200 | 0 | 0.142942 |
| 2026-12-13T04:21:15+00:00 | https://api.mimt.ca/healthz | 200 | 0 | 0.153518 |
| 2026-12-13T04:21:16+00:00 | https://play.google.com/store/apps/details?id=ca.mimt.app&hl=en_CA&gl=CA | 404 | 0 | 0.292584 |
| 2026-12-13T04:30:27+00:00 | https://mimt.ca/ | 200 | 0 | 0.405831 |
| 2026-12-13T04:30:29+00:00 | https://app.mimt.ca/connexion | 200 | 0 | 0.157007 |
| 2026-12-13T04:30:30+00:00 | https://api.mimt.ca/healthz | 503 | 0 | 0.182644 |
| 2026-12-13T04:30:31+00:00 | https://play.google.com/store/apps/details?id=ca.mimt.app&hl=en_CA&gl=CA | 404 | 0 | 0.274343 |

Une valeur TLS de zéro signifie que curl ne rapporte pas de défaut de certificat. Le service peut néanmoins être indisponible. La lecture Google Play du 13 décembre concerne le Canada. Elle ne donne aucune visibilité sur les pistes de test privées.

[Contrôle distant 02 h 45 UTC](https://github.com/takatakca/mimtcaapp/actions/runs/49057950803) et [contrôle indépendant de 03 h 00 UTC](https://github.com/takatakca/mimtcaapp/actions/runs/49059237562). À 03 h 00, les quatre vérifications ont échoué avec une erreur de réseau ou TLS. La cause reste à établir dans les journaux autorisés du fournisseur d’hébergement. Le dépôt ne donne pas accès à ces journaux. Les déploiements de la vitrine, du portail et de l’API doivent être contrôlés séparément.

| Heure UTC le 13 décembre | [Site](https://mimt.ca/mimt-release.json) | [Portail](https://app.mimt.ca/mimt-release.json) | [API](https://api.mimt.ca/readyz) |
|---|---|---|---|
| 02:45:16 | 503 | 503 | 503 |
| 02:46:15 | 503 | 503 | 503 |
| 02:47:28 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 02:47:46 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 02:48:42 | Délai dépassé | Délai dépassé | Délai dépassé |
| 02:49:51 | Délai dépassé | Délai dépassé | Délai dépassé |
| 02:53:28 | 503 | 503 | 503 |
| 02:53:40 | 503 | 503 | 503 |
| 02:54:34 | 503 | 503 | 503 |
| 02:54:41 | 503 | 503 | 503 |
| 02:55:16 | 503 | 503 | 503 |
| 02:55:41 | 503 | 503 | 503 |
| 02:55:43 | 503 | 503 | 503 |
| 02:56:42 | 503 | 503 | 503 |
| 02:56:45 | 503 | 503 | 503 |
| 02:57:46 | 503 | 503 | 503 |
| 02:58:49 | 503 | 503 | 503 |
| 02:59:54 | 503 | 503 | 503 |
| 03:00:58 | 503 | 503 | 503 |
| 03:02:03 | 503 | 503 | 503 |
| 03:03:08 | 503 | 503 | 503 |
| 03:04:14 | 503 | 503 | 503 |
| 03:04:15 | 503 | 503 | 503 |
| 03:05:18 | 503 | 503 | 503 |
| 03:06:22 | 503 | 503 | 503 |
| 03:07:26 | 503 | 503 | 503 |
| 03:08:30 | 503 | 503 | 503 |
| 03:09:35 | 503 | 503 | 503 |
| 03:10:39 | 503 | 503 | 503 |
| 03:11:43 | 503 | 503 | 503 |
| 03:12:47 | 503 | 503 | 503 |
| 03:13:51 | 503 | 503 | 503 |
| 03:15:40 | 503 | 503 | 503 |
| 03:17:25 | 503 | 503 | 503 |
| 03:19:05 | 503 | 503 | 503 |
| 03:20:45 | 503 | 503 | 503 |
| 03:22:24 | 503 | 503 | 503 |
| 03:24:11 | 503 | 503 | 503 |
| 03:25:50 | 503 | 503 | 503 |
| 03:27:30 | 503 | 503 | 503 |
| 03:29:09 | 503 | 503 | 503 |
| 03:30:49 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 03:31:11 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 03:32:18 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 03:36:34 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 03:47:24 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:11:29 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:20:10 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:20:54 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:21:07 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:21:51 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:22:39 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:23:18 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:23:19 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:23:49 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:23:56 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:24:35 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:24:38 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:25:14 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:25:52 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:26:31 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:27:31 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:28:19 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:28:21 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:29:12 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:30:02 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:30:27 | 200 · 685b527c2862 | 200 · d9d078014527 | 503 |
| 04:30:53 | 200 · 685b527c2862 | 200 · d9d078014527 | 503 |
| 04:31:20 | 200 · 685b527c2862 | 200 · d9d078014527 | 503 |
| 04:31:44 | 200 · 685b527c2862 | 200 · d9d078014527 | 503 |
| 04:32:34 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:32:35 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:33:25 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:34:15 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:35:06 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:35:39 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:36:12 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:37:01 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:37:44 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:38:23 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:38:44 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:39:22 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:40:01 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:42:18 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:44:15 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:45:26 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:46:02 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:47:31 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |
| 04:48:29 | 200 · 685b527c2862 | 200 · d9d078014527 | 200 · d9d078014527 |

## Révision et exécution

- [PR 191](https://github.com/takatakca/mimtcaapp/pull/191) fusionnée dans d9d078014527. À 02 h 47 UTC, le portail et l’API servaient cette révision, la vitrine indiquait 685b527c2862. L’API déclarait la base disponible et le schéma à jour. Cette observation ne prouve pas les ajouts de la PR 194.
- [Code testé de la PR 194](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc) · [tests de compilation et navigateur](https://github.com/takatakca/mimtcaapp/actions/runs/49059774447) réussis. 265 tests partagés, 231 mobiles, 231 portail, 32 scénarios navigateur. La passe API sans PostgreSQL a exécuté 1 187 tests et différé 141 cas dépendants de la base. La [passe avec PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/49059774461) a validé les 1 328 cas, sans omission.
- [Signature de diffusion](https://github.com/takatakca/mimtcaapp/actions/runs/49057697629/job/150901678752) bloquée au contrôle de configuration. La version de l’application est 0.1.0. Le code d’une future version signée se calcule à partir du numéro d’exécution du processus de publication et du décalage de version configuré. Les codes des APK de test ne fixent pas celui du futur AAB.
- [Première tentative Android 256](https://github.com/takatakca/mimtcaapp/actions/runs/49057673687/job/150905083517). L’APK Play vérifié localement a pour SHA-256 `63258a6749e45e0dc20d3207bd1d559e77d05c09d0c11e775b56437b3d68747a`. Les écrans d’accueil anglais et français ont été atteints. Le lanceur Pixel a ensuite cessé de répondre. Cet essai est en échec. La révision suivante accorde plus de temps au premier démarrage de l’émulateur. [Exécution Android et iOS 257](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444).
- [Galerie isolée Android](https://github.com/takatakca/mimtcaapp/actions/runs/49056960402/job/150899267303). Les sept illustrations du laboratoire proviennent d’une application séparée, ca.mimt.visuals, avec données fictives, hors réseau. L’en-tête de l’historique s’approche de la barre d’état dans la maquette. Ces écrans ne sont pas des preuves d’activation.

## Traces locales

[Consulter les vingt captures et les résultats filtrés](captures/README.md).

La série de captures du client de laboratoire utilise un compte fictif déjà préparé, un numéro de démonstration et un fournisseur simulé. La présence d’une ligne dans cette fixture ne change pas les conditions du forfait Gratuit. Le code grisé dans le champ est une indication. La livraison d’un vrai code n’a pas été testée. Le contrôle des publicités vérifie des emplacements de démonstration. Aucun affichage commercial n’a été provoqué.


## Contrôle suivant du service principal

À 03 h 28 UTC, le [contrôle GitHub de la révision d9d0780](https://github.com/takatakca/mimtcaapp/actions/runs/49061670725/job/150914489408) a de nouveau échoué sur les origines publiques. Le [contrôle de publication de la vitrine](https://github.com/takatakca/mimtcaapp/actions/runs/49056047051/job/150896670403) s’est terminé sans confirmer le déploiement du site. La preuve de fonctionnement en production demeure ouverte.


## Paquets Android de test 257

[Exécution de compilation et de lancement](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444) · [Révision](https://github.com/takatakca/mimtcaapp/commit/aab842679edbe46dbbeb60dd3b4916d48de929cc). Ces paquets de débogage ne sont pas des AAB signés pour Play. Les essais sont limités aux écrans avant inscription et ne saisissent aucun code.

| Variante | Lancement | Écrans | Résultats 514 affichés | SHA-256 de l’APK |
|---|---|---|---|---|
| Google Play | [Réussi](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444/job/150912725432) | 8 | 0 | `ebf293103a52afbbf4fd5da668ec8a2dd12e3c7523e059f2248873620ab2c6c5` |
| APKPure | [Réussi](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444/job/150913559193) | 8 | 0 | `8ed8cfc845d774574f1ce00faceac8b6e584d75b7de105cd3ade9018e86554f5` |
| Samsung Galaxy Store | [Réussi](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444/job/150913559205) | 8 | 0 | `ac73fd995a0af8e19bd5eb0152409cec1d0033fa7ea80818447f2b8d5e312f67` |
| Huawei AppGallery | [Réussi](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444/job/150913559236) | 8 | 0 | `2b2851093c4c2d10001ba0d997d64b7037c229bdcfa4d958cc2aaa13d5703fd9` |
| Amazon Appstore | [Réussi](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444/job/150913559267) | 8 | 0 | `2650c9616271a94106f61f18dc86d6f73c664363ec0f02b0446ae5c4edaabf7c` |
| Aptoide | [Réussi](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444/job/150913559308) | 8 | 0 | `0b7c90ea1d8ce5e93488d2d52684e4b81528f25a91406250bced2375fa6fb097` |

Application ca.mimt.app · version 0.1.0 · code 257 · API minimale 24 · cible 36 · signature APK v2 de débogage. Le paquet JavaScript commun a pour SHA-256 `8dc544ba2fe577b7d1f678eff51f5e7cce557f1f27ea39ad5f48f4bf8ab5e2f0`. Six installations et lancements sur émulateurs Android 35. Quarante-huit captures contrôlées par empreinte. Les émulateurs ne remplacent pas le matériel des constructeurs. La compilation du simulateur iOS ne vaut pas essai de réception iPhone.

Les six recherches 514 ont été capturées encore en chargement. Zéro numéro visible ne veut pas dire zéro numéro disponible. La capture de diagnostic Play signale un service inaccessible et une réception non configurée. Le formulaire par texto est visible mais la flèche retour recouvre le titre. Le test de 257 prouve la navigation et révèle ces limites. Ne pas présenter ces captures comme des annonces de boutique ni comme une validation du service.

[Huit captures du canal Play et contrôles des six paquets](https://github.com/takatakca/mimtcaapp/tree/codex/mimt-preuves-20261213/docs/preuves-2026-12-13/android-257).


## Complément · Attribution dans le portail après aab8426

[PR 195](https://github.com/takatakca/mimtcaapp/pull/195) et [description des huit captures](https://github.com/takatakca/mimtcaapp/tree/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13) pour la révision e86f3e6. Cette révision complète la ligne « Disponibilité par indicatif » du dossier de la PR 194 et ajoute cinq parcours. Les fonctions sont implémentées dans le code du portail. L’utilisation par un client réel demeure bloquée.

Le référencement d’un numéro depuis le compte exige désormais une autorisation explicite du client. Le portail compare le numéro choisi à une seconde lecture de l’inventaire, vérifie l’admissibilité et indique les coûts possibles. Un numéro déjà pris a produit zéro tentative de commande dans le scénario local. Dans la simulation d’une réponse incertaine, une seule commande fictive a été comptabilisée. La lecture du profil a retrouvé la même ligne sans rejouer cette commande.

La suite complète du portail a passé 253 tests sur 54 fichiers. TypeScript et compilation Vite validés. Ces mesures complètent les 231 tests de la révision précédente. Aucune commande réelle, aucun paiement, aucune interaction avec un fournisseur de téléphonie pendant cette simulation. Un appel GET séparé vers la [recherche publique 514](https://api.mimt.ca/v1/public/numbers/search?areaCode=514) a renvoyé HTTP 503 à 03 h 17 UTC.

- [Indicatif invalide](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/01-refus.png)
- [Liste vide](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/02-vide.png)
- [Numéro en 514](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/03-choix.png)
- [Consentement obligatoire](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/04-consentement.png)
- [Déjà pris](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/05-pris.png)
- [Réponse incertaine](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/06-inconnu.png)
- [Numéro activé en simulation](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/07-actif.png)
- [Vérification sans nouvelle commande](https://github.com/takatakca/mimtcaapp/blob/e86f3e67ca2414d484fef3b51ef6f71ca4c1d0b5/docs/attribution-2026-12-13/08-apres-verification.png)

[États et limites détaillés](attribution.md)

---

Signé par **OpenAI Codex** · 2026-12-13 04:49 UTC
