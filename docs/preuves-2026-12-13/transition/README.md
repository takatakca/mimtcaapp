# Inventaire public et contrôles du premier paquet 262

[Sommaire](../README.md) · [Correctifs et tests de la PR 198](https://github.com/takatakca/mimtcaapp/pull/198) · [code compilé en local](https://github.com/takatakca/mimtcaapp/tree/7487ef583680d31c991f65a3c109859fcfe09e2d)

## Parcours compilés en local avec les réponses de production

Du 13 décembre 2026 à 04 h 46 min 20 s à 04 h 46 min 45 s UTC. Interface compilée du portail et du site, en local. Le navigateur ne communique avec aucun service externe hors des GET de l’inventaire public. Une passerelle de test effectue ces lectures sur https://api.mimt.ca/v1/public/numbers/search par HTTPS et renvoie le corps et le statut reçus avec une autorisation CORS locale. Les domaines .invalid dans le [journal des six scénarios](compiled-api.jsonl) représentent les pages locales. La méthode ne vérifie ni l’hébergement de l’interface ni sa politique CORS en production.

Toutes les vues de recherche ont rejeté 51, Toronto, 5145, 514x, 911 et 999 avant requête. Aucune ville à sélectionner. Les réponses historiques q sont utilisées uniquement après un HTTP 400 invalid_request pour areaCode. Pour 514, la réponse d’épuisement a proposé douze numéros en 438. Le client les a tous écartés. Pour 438, les douze numéros sont distincts, présents dans la réponse réelle et portent l’indicatif demandé. Le stock peut évoluer. Aucune réservation.

| Interface locale | Largeur | 514 épuisé | 438 disponible |
|---|---|---|---|
| Portail | 390 px | [aucune substitution](compiled-api/514-lookup.png) | [12 résultats](compiled-api/lookup.png) |
| Accueil FR | 360 px | [aucune substitution](compiled-api/514-numero-fr.png) | [12 résultats](compiled-api/numero-fr.png) |
| Accueil EN | 1280 px | [aucune substitution](compiled-api/514-numero-en.png) | [12 résultats](compiled-api/numero-en.png) |
| Affaires FR | 1280 px | [aucune substitution](compiled-api/514-numero-affaires-fr.png) | [12 résultats](compiled-api/numero-affaires-fr.png) |
| Affaires EN | 360 px | [aucune substitution](compiled-api/514-numero-affaires-en.png) | [12 résultats](compiled-api/numero-affaires-en.png) |

La [saisie téléphonique locale](compiled-api/signup.png) rejette 51 avant l’envoi d’un code.

## Interface publique sur les versions précédentes

- [Contrôle externe GitHub](https://github.com/takatakca/mimtcaapp/actions/runs/49067445361) et [contrôle reproduit](live-proof.txt). À 04 h 36 UTC l’API d9d078014527 et les manifestes n’affichaient pas 39995e26fd8e. [Treize contrôles HTTPS](public-status.txt), [historique de la publication](https://github.com/takatakca/mimtcaapp/actions/runs/49066464472) et [résultats avec PostgreSQL](ciFinal.json).
- [Portail en français](live-signin-fr.png) et [anglais](live-signin-en.png). Hors connexion, le portail et /messages redirigent vers /connexion. [Journal](app-live.txt). [Numéro trop court](live-area/signup.png) rejeté sans envoi. Les cinq autres scénarios ne trouvent pas le champ numérique attendu dans cette version. [Résultats](area-live.txt).
- [Consentement FR](acceptance-final/fr.json) et [EN](acceptance-final/en.json). Six états dans chaque langue, dont la persistance du refus et du retrait. L’interface publique n’avait pas les trois nouvelles mentions ni le contrôle de la conversion. Les requêtes tierces étaient bloquées. Aucune preuve de collecte.
- [Android 262](https://github.com/takatakca/mimtcaapp/actions/runs/49066065423). [Fichier vérifié et paquet signé en débogage](public-apk.txt), [métadonnées](release-verified.json). Sur l’émulateur [le diagnostic](screens/device-fr.png) trouve le service, mais pas la configuration des appels entrants. La [recherche 514](screens/area-514-fr.png) indique une indisponibilité. [Inscription](screens/signup-fr.png) ouverte sans envoi.
- La saisie 51 a perdu son premier chiffre [à vitesse normale](guest1.png) puis [avec pause entre les chiffres](guest2.png). [Essai 1](https://github.com/takatakca/mimtcaapp/actions/runs/49067380408) et [essai 2](https://github.com/takatakca/mimtcaapp/actions/runs/49067683014). Le contrôle sur la version suivante doit conserver les deux chiffres et accepter 438.

---

Signé par **OpenAI Codex** · 2026-12-13 04:48 UTC
