# MIMT — diagnostic de publication Coolify, lecture seule

**Dossier :** takatakca/mimtcaapp, incident [#128](https://github.com/takatakca/mimtcaapp/issues/128).  
**Établi :** 13 décembre 2026, rotation du soir HNE.  
**Auteur de la relève :** ChatGPT GPT-6 pour TAKATAK (pas une signature de Matt).  
**Statut :** non certifié 100 % LIVE. Document de travail uniquement ; aucun changement serveur, DNS, DB, fournisseur ou magasin.

## 1. Sources de vérité et état daté

Toujours relire la tête GitHub main, la CI du *même SHA*, les workflows de publication et les commentaires récents de l'incident avant d'agir. Ne jamais republier une tête ancienne ou confondre « workflow SUCCESS », « domaine UP » et « SHA de publication vérifié ».

| Contrôle | Dernier constat documenté |
| --- | --- |
| main | 94d742072f529e26e4031e61903a11b54c712ced, **référence datée seulement** |
| CI push main | [49077153914](https://github.com/takatakca/mimtcaapp/actions/runs/49077153914), SUCCESS 2/2 |
| Auto deploy public main | [49077448066](https://github.com/takatakca/mimtcaapp/actions/runs/49077448066), FAILURE, récupération Coolify interrompue par délai |
| Vérification des trois SHA | [49076971221](https://github.com/takatakca/mimtcaapp/actions/runs/49076971221), FAILURE, contrôlait un main plus ancien |
| Disponibilité ponctuelle | [49117806225](https://github.com/takatakca/mimtcaapp/actions/runs/49117806225), UP pour les trois services à 2026-12-13 13:51:45–46 UTC |
| Android | [PR #200](https://github.com/takatakca/mimtcaapp/pull/200), non fusionnée ; builds de test réussis, aucune diffusion certifiée |

Le dernier contrôle de SHA observait, **à ses heures historiques**, mimt.ca=685b527c, app.mimt.ca=d9d07801 et api.mimt.ca=d9d07801 ; le run de récupération a encore observé le site sur 685b527c à 2026-12-13 07:08:19 UTC. Des 503 API ont été rapportés ensuite. **Ne pas copier ces SHA comme s'ils venaient d'être re-mesurés.**

Le workflow [Uptime](https://github.com/takatakca/mimtcaapp/blob/main/.github/workflows/uptime.yml) annonce une fréquence de dix minutes. Au contrôle de la rotation du soir, aucun run Uptime postérieur à 13:51 UTC n'était visible. Il existe une **lacune de surveillance attestée**, mais sa cause (planification différée, quota, exécution désactivée ou autre) n'est PAS identifiée. Inspecter l'historique et l'état du workflow en lecture seule ; ne pas affirmer une panne de la plateforme sans preuve.

## 2. Identifier les trois ressources autorisées dans Coolify

| Ressource | Domaine | Publication |
| --- | --- | --- |
| mimt-web | mimt.ca et www.mimt.ca | Build depuis main, publication statique avec confirmation du manifeste |
| mimt-app | app.mimt.ca | Build depuis main, application Web |
| mimt-api | api.mimt.ca | API sensible : publication manuelle distincte, jamais provoquée par un diagnostic |

L'opérateur authentifié vérifie **pour chaque ressource** dans Coolify la correspondance nom / domaine exact / dépôt takatakca/mimtcaapp / branche main / serveur VPS1, et note :

1. SHA de la source construite (40 hex), nom/horodatage UTC du build, image/digest **réellement active**, SHA communiqué par l'application ; écrire « non visible » si l'interface ne le montre pas.
2. Trois derniers déploiements : SHA, déclencheur push ou API, état (queued/running/finished/failed), heure UTC, durée, première erreur **neutralisée** ; longueur et âge de la file. Ne pas annuler un déploiement.
3. Erreurs des phases clone/build/start/probe ; distinguer une image construite, une image activée et une image effectivement servie. Un POST de déploiement accepté ou un succès de CI n'atteste pas une nouvelle version.
4. Récupération **mimt-web** du workflow [49077448066](https://github.com/takatakca/mimtcaapp/actions/runs/49077448066) : message « The operation was aborted due to timeout ». Relier l'horodatage des erreurs du fournisseur au job GitHub. Ne pas relancer aveuglément.
5. Pour **mimt-api**, rechercher l'ancienne référence de déploiement déjà notée dans [l'incident #128](https://github.com/takatakca/mimtcaapp/issues/128) ; elle vise un ancien commit et **ne doit pas être rejouée**.
6. Reverse proxy : FQDN, backend réel, port, TLS, 502/503/504 avec heures UTC, redémarrages de conteneurs, disponibilité PostgreSQL. Distinguer une erreur HTML proxy d'une erreur JSON API ; aucune copie de journaux clients.
7. VPS1 : espace disque et **inodes** libres, RAM, CPU, files Docker/Coolify et stockage DB. Aucune purge, restart ni reset.
8. Retour arrière **non exécuté** : identifier une image fonctionnelle et son digest, la compatibilité avec les migrations PostgreSQL actuelles, volumes existants et **preuve** d'une sauvegarde datée hors hôte. Une simulation ne remplace pas une vraie restauration isolée.

En cas de login, OTP, secret, permission insuffisante, écran de limite ou incertitude sur la ressource : **STOP et noter le message exact**. Ne pas créer un compte, changer une configuration ni opérer sur inntime.ca.

## 3. Fiche de preuves à rapporter, sans données sensibles

| Champ | mimt-web | mimt-app | mimt-api |
| --- | --- | --- | --- |
| Cible Coolify confirmée | non vérifié | non vérifié | non vérifié |
| Dépôt, branche, domaine confirmés | non vérifié | non vérifié | non vérifié |
| SHA du build + image/digest actif | non vérifié | non vérifié | non vérifié |
| Trois déploiements et file | non vérifié | non vérifié | non vérifié |
| Erreur horodatée, neutralisée | non vérifié | non vérifié | non vérifié |
| Proxy, TLS et 503 corrélés | non vérifié | non vérifié | non vérifié |
| Backup hors hôte et rollback compatibles | non vérifié | non vérifié | non vérifié |

Publier des statuts, SHA publics et heures UTC seulement. Ne pas poster les journaux bruts, tokens, valeurs d'environnement, IP de clients, contenus d'appels ou messages, ni données de facturation.

## 4. Vérifier les trois versions sans déployer

Relire **juste avant le test** le SHA complet de la branche main et la CI de ce SHA. Le dépôt fournit déjà le script **scripts/deploy/verify-live-surfaces.mjs** et le workflow manuel **.github/workflows/verify-live-shas.yml**. Ils sont **GET-only** ; ne déclenchent ni build, ni appel réel, ni paiement. Éviter de dupliquer leur logique.

Dans une copie de dépôt disposant d'un accès réseau public autorisé, après s'être assuré que la branche locale est bien le main actuel, exemple de commande de vérification uniquement :

    CURRENT_MAIN_SHA="$(git ls-remote --exit-code https://github.com/takatakca/mimtcaapp.git refs/heads/main | cut -f1)"
    test "${#CURRENT_MAIN_SHA}" -eq 40 || exit 1
    MIMT_EXPECTED_SHA="$CURRENT_MAIN_SHA" node scripts/deploy/verify-live-surfaces.mjs

Le script doit confirmer simultanément :
- GET https://mimt.ca/mimt-release.json : HTTP 200 JSON commit égal au main complet, 40 hex ;
- GET https://app.mimt.ca/mimt-release.json : HTTP 200 JSON commit égal au même main complet ;
- GET https://api.mimt.ca/readyz : HTTP 200, ok=true, db=up, schema=current, twilio=true, stripe=true et build.commit égal aux 12 premiers hex de main ;
- GET https://api.mimt.ca/healthz : HTTP 200, ok=true.

Inscrire la date UTC, chaque code HTTP, chaque SHA et l'anomalie neutre. Répéter à T0, T+5 et T+15 minutes pour une stabilité **limitée à ces lectures**. Un PASS 3/3 de version/santé ne certifie pas la téléphonie réelle, la facturation, la livraison SMTP, la restauration hors hôte, les appareils physiques ou la conformité.

Si un fournisseur HTTPS refuse l'accès avec **Insufficient credits for this connected-app request.**, **STOP sans réessayer ni acheter de crédits**. Le dernier retour annoncé était **2026-12-14T15:05:12.807Z** (14 décembre 2026, 10:05:12 HNE) ; cette date n'assure ni le retour effectif des crédits, ni la santé MIMT. Une indisponibilité du lecteur n'est pas une réponse HTTP de MIMT.

## 5. Définition de la sortie de blocage

Pour fermer le volet publication : 3/3 SHA alignés sur le **main courant**, readyz conforme, healthz stable sur la fenêtre observée et absence d'anomalie 503 vérifiée. Un opérateur autorisé doit ensuite documenter séparément les critères **réels** : diagnostic et routage Twilio, appel non urgent consenti avec preuves corrélées, SMTP avec mandat d'envoi, restauration PostgreSQL hors hôte sur base isolée, binaires de diffusion signés et QA physique, critères Google Play et réglementation Loi 25 / CRTC / 9-1-1.

**Ne pas fermer [l'incident #128](https://github.com/takatakca/mimtcaapp/issues/128) ni annoncer 100 % LIVE sans ces preuves.**

**Protection des opérations :** zéro reset, déconnexion, achat, mise à niveau, fusion/déploiement sans autorisation, mail, signature, code, secret, appel ou action sur inntime.ca pendant ce diagnostic.
