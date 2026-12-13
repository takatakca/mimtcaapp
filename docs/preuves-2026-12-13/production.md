# Disponibilité et preuve technique

[Sommaire](README.md) · Relevé du 2026-12-13 03:15 UTC

Les contrôles HTTP ci-dessous utilisent des lectures sans compte. Une erreur 503, une absence de réponse et une réponse 200 sur une ancienne version sont trois résultats distincts. Un résultat de santé réussi à un instant donné n’atteste pas la voix, les textos, une attribution, la publicité ou le paiement. Les contrôles publics ne demandent ni SMS, ni appel, ni réservation. Aucune intervention sur l’hébergement n’a été effectuée.

## Résultats publics horodatés

| UTC | URL | HTTP | Vérification TLS | Durée en secondes |
|---|---|---|---|---|
| 2026-12-13T03:09:37+00:00 | https://mimt.ca/ | 503 | 0 | 2.779999 |
| 2026-12-13T03:09:41+00:00 | https://app.mimt.ca/connexion | 503 | 0 | 5.100117 |
| 2026-12-13T03:09:47+00:00 | https://api.mimt.ca/healthz | 503 | 0 | 5.204159 |
| 2026-12-13T03:09:53+00:00 | https://play.google.com/store/apps/details?id=ca.mimt.app&hl=en_CA&gl=CA | 404 | 0 | 0.385388 |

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

## Révision et exécution

- [PR 191](https://github.com/takatakca/mimtcaapp/pull/191) fusionnée dans d9d078014527. À 02 h 47 UTC, le portail et l’API servaient cette révision, la vitrine indiquait 685b527c2862. L’API déclarait la base disponible et le schéma à jour. Cette observation ne prouve pas les ajouts de la PR 194.
- [Code testé de la PR 194](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc) · [tests de compilation et navigateur](https://github.com/takatakca/mimtcaapp/actions/runs/49059774447) réussis. 265 tests partagés, 231 mobiles, 231 portail, 32 scénarios navigateur. La passe API sans PostgreSQL a exécuté 1 187 tests et différé 141 cas dépendants de la base. La [passe avec PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/49059774461) a validé les 1 328 cas, sans omission.
- [Signature de diffusion](https://github.com/takatakca/mimtcaapp/actions/runs/49057697629/job/150901678752) bloquée au contrôle de configuration. La version de l’application est 0.1.0. Le code d’une future version signée se calcule à partir du numéro d’exécution du processus de publication et du décalage de version configuré. Les codes des APK de test ne fixent pas celui du futur AAB.
- [Première tentative Android 256](https://github.com/takatakca/mimtcaapp/actions/runs/49057673687/job/150905083517). L’APK Play vérifié localement a pour SHA-256 `63258a6749e45e0dc20d3207bd1d559e77d05c09d0c11e775b56437b3d68747a`. Les écrans d’accueil anglais et français ont été atteints. Le lanceur Pixel a ensuite cessé de répondre. Cet essai est en échec. La révision suivante accorde plus de temps au premier démarrage de l’émulateur. [Exécution Android et iOS 257](https://github.com/takatakca/mimtcaapp/actions/runs/49059774444).
- [Galerie isolée Android](https://github.com/takatakca/mimtcaapp/actions/runs/49056960402/job/150899267303). Les sept illustrations du laboratoire proviennent d’une application séparée, ca.mimt.visuals, avec données fictives, hors réseau. L’en-tête de l’historique s’approche de la barre d’état dans la maquette. Ces écrans ne sont pas des preuves d’activation.

## Traces locales

[Consulter les vingt captures et les résultats filtrés](captures/README.md).

La série de captures du client de laboratoire utilise un compte fictif déjà préparé, un numéro de démonstration et un fournisseur simulé. La présence d’une ligne dans cette fixture ne change pas les conditions du forfait Gratuit. Le code grisé dans le champ est une indication. La livraison d’un vrai code n’a pas été testée. Le contrôle des publicités vérifie des emplacements de démonstration. Aucun affichage commercial n’a été provoqué.

---

Signé par **OpenAI Codex** · 2026-12-13 03:15 UTC
