# MIMT — paquet d'approbation propriétaire, inspection Coolify lecture seule et benchmark concurrentiel

**Pass demandé :** 14 décembre 2026, 02:25 HNE.  
**Dernières preuves consultées :** jusqu'à 08:05 UTC (03:05 HNE).  
**Dépôt :** takatakca/mimtcaapp.  
**Main de référence :** 1cbdef3902c1a21004d92962f4171579007b37c4.  
**Verdict :** NON TERMINÉ / NO-GO 100 % LIVE. Aucun merge, déploiement ou changement de production effectué. inntime.ca hors périmètre et non touché.

## 1. Production : preuve publique exacte-SHA

GET publics avec cache-busting, cible attendue main 1cbdef3902c1a21004d92962f4171579007b37c4 :

| Surface | Résultat observé | Verdict |
|---|---|---|
| https://mimt.ca/mimt-release.json?fleet=20261214-0225 | JSON commit 685b527c2862afc380aedd8150d92b33f2a5b00a | Ancien SHA |
| https://app.mimt.ca/mimt-release.json?fleet=20261214-0225 | JSON commit d9d078014527aa9c1ac0c159c63fc2882ea6e62c | Ancien SHA |
| https://api.mimt.ca/healthz?fleet=20261214-0225 | HTTP 503 | Échec |
| https://api.mimt.ca/readyz?fleet=20261214-0225 | HTTP 503 | Échec |

Aucune des trois surfaces n'est certifiée sur le SHA main. Les deux manifestes retournent un corps JSON avec un SHA obsolète; les deux routes API sont explicitement en 503.

Main CI push #49197169785 SUCCESS 2/2 sur 1cbdef3902c1a21004d92962f4171579007b37c4. Auto deploy #49197494719 : release-candidate SUCCESS, confirm-website FAILURE après 120 tentatives; mimt.ca servait encore 685b527c. L'appel de récupération Coolify s'est terminé par « The operation was aborted due to timeout » au délai API de 18 secondes. COOLIFY_WEB_UUID était vide dans cet environnement de job; aucun code HTTP Coolify n'a été observé, donc ne pas diagnostiquer 401/403. Auto deploy #49232821540 SKIPPED.

Le workflow Uptime reste ACTIVE avec cron */10. Le dernier run consulté #49214880197 avait mimt.ca et app.mimt.ca UP, API 3×503; aucun run schedule plus récent n'était visible. La cause de cette lacune n'est pas établie.

## 2. Paquet d'approbation propriétaire — PR #210

**État actuel : OPEN / DRAFT / mergeable, aucune revue enregistrée.**

- Branche : fix/mimt-home-availability-copy-20261214
- HEAD exact : d855771ffb48b663700c4ef73db0f9f89e88b46a
- Base : main 1cbdef3902c1a21004d92962f4171579007b37c4
- CI exact-head : #49236108071 SUCCESS, jobs check + e2e 2/2.
- Fichiers : apps/web/components/pages/HomePage.tsx; apps/web/lib/meta.ts; apps/web/test/site.test.ts; docs/MIMT-HOME-COPY-SEO-2026-12-14.md.

**Changement proposé :**
- Accueil FR/EN : la réservation de 10 minutes n'est promise que si un numéro est disponible.
- Métadonnées SEO Montréal FR/EN : retrait de « Réservez-le en ligne / Reserve it online », remplacé par une description factuelle des indicatifs et du service.
- Tests de régression sur les deux langues et sur la promesse de réservation.

**Risque et limites :** copie et métadonnées uniquement; aucun changement API, inventaire, réservation, facturation, DB ou téléphonie. Le site public n'est pas corrigé tant que le commit n'est ni intégré ni publié. Le texte public actuel ne prouve pas le nouveau contenu.

**Décision requise :** autoriser ou refuser l'intégration du HEAD exact ci-dessus. Important : toute fusion sur main déclenche le CI push main; si ce CI réussit, le workflow auto-deploy-website.yml s'exécute automatiquement et peut déclencher une récupération/build Coolify pour mimt-web, puis attendre la preuve de SHA. L'approbation de fusion doit donc couvrir explicitement cet effet possible de publication web. Aucun déploiement API n'est demandé.

**Acceptation après approbation :** CI main du SHA de fusion; workflow de site terminé; manifeste mimt.ca égal au nouveau SHA main; copie FR/EN publique et métadonnées Montréal relues. Ne pas annoncer LIVE si le SHA public n'est pas identique.

## 3. Paquet d'approbation propriétaire — PR #211

**État actuel : OPEN / DRAFT / mergeable, aucune revue enregistrée.**

- Branche : fix/mimt-release-strict-http-20261214
- HEAD exact : 0c0a9364bd494893f25a384d5f1c50634ee63b3c
- Base : main 1cbdef3902c1a21004d92962f4171579007b37c4
- CI exact-head : #49232319733 SUCCESS, jobs check + e2e 2/2.
- Fichiers : scripts/deploy/verify-live-surfaces.mjs; scripts/deploy/verify-live-surfaces.test.mjs; WORKLOG.md.

**Changement proposé :** remplace le test permissif response.ok par response.status !== 200. Le contrat exact HTTP 200 s'applique aux deux manifestes, /readyz et /healthz. Les tests couvrent les réponses HTTP 201, 202 et 206 sur chacune des quatre cibles, plus un cas 200 valide. La description de PR consigne 13/13 cas locaux et le CI exact-head 2/2.

**Risque et limites :** vérification GET-only; aucun appel, paiement, DB ou mutation fournisseur. Ne prouve pas que les serveurs sont actuellement sains. Main conserve encore response.ok tant que le patch n'est pas intégré.

**Décision requise :** autoriser ou refuser l'intégration du HEAD exact ci-dessus. Même si le patch ne change que le vérificateur, une fusion sur main déclenche le CI push main et le workflow auto-deploy-website.yml sur succès; ce flux peut tenter la récupération et la confirmation du site mimt-web. L'autorisation de fusion doit explicitement couvrir ce déclencheur potentiel. Aucune action API ou déploiement manuel n'est inclus.

**Acceptation après approbation :** CI main sur le SHA fusionné; exécuter le workflow manuel Verify MIMT live release SHAs sur le main courant; exiger HTTP 200, deux manifestes égaux au SHA complet main, API /readyz conforme avec build.commit égal aux 12 premiers hex et /healthz ok=true. Répéter les lectures à T0/T+5/T+15. Le résultat reste NO-GO si une surface est 503, stale ou non vérifiée.

## 4. État exact-head / CI des PR #204 à #211

| PR | HEAD exact | Base | CI / résultat |
|---|---|---|---|
| #204 | 03ebdeb6e95bed16164a57c27dd02bcf6c229df1 | main | #49212846529 CI SUCCESS 2/2; #49212846538 Mobile SUCCESS 15 jobs; publish-android-test SKIPPED |
| #206 | 5ddbb620f8a41e6f6a7bb3362517705bad36439d | main | #49221791880 CI SUCCESS 2/2 |
| #207 | 4bcfc0947a844c7815e5b373ab15573516bc131a | docs/mimt-p0-live-handoff-20261214-gpt62 (base SHA 5ddbb620) | Nouveau run exact-head en attente au dernier contrôle; vérifier Actions avant toute approbation |
| #208 | ee8afcab5b1bf083c528c515bb936681f7defa13 | main | #49223579221 CI SUCCESS 2/2; #49223579318 PostgreSQL SUCCESS 2/2 |
| #209 | 4d522e006c3770a48ce1cbabf178014e1453d442 | main | #49225234969 CI SUCCESS 2/2 |
| #210 | d855771ffb48b663700c4ef73db0f9f89e88b46a | main | #49236108071 CI SUCCESS 2/2 |
| #211 | 0c0a9364bd494893f25a384d5f1c50634ee63b3c | main | #49232319733 CI SUCCESS 2/2 |

Tous ces PR sont OPEN/DRAFT au dernier readback. #207 est empilée sur #206; ne pas fusionner #207 avant #206. Après toute décision sur #206, retarget/rebase #207 vers main puis revérifier son CI exact-head. PR #204 : les 7 lancements Android ont réussi, mais les 14 recherches invitées 514/438 étaient unavailable; ce n'est ni un stock vide ni une preuve d'inventaire LIVE. Aucune publication signée n'est prouvée.

## 5. Inspection Coolify — checklist opérateur strictement lecture seule

### 5.1 Workflow GitHub disponible

- Workflow actif : .github/workflows/mimt-host-status.yml (blob main 836b39c6b44404485a19edbe6af535031dea4d75).
- Script : scripts/deploy/host-status.mjs (blob 38895f5d03c9126caaaf5c87bada4a234d5a5177).
- Runbook : docs/runbooks/MIMT-COOLIFY-TRIAGE-READONLY.md (blob cac180da29dac1e63e9b51364a4280033fc70fce).
- Déclenchement manuel seulement, main uniquement : workflow_dispatch. Aucun dispatch effectué dans cette passe.
- Le script n'utilise que des GET, redirect:error et timeout 18 s. Il valide le dépôt takatakca/mimtcaapp, branche main, domaine exact et UUID configuré. Si l'UUID n'est pas fourni, il recherche une ressource unique par nom.
- Secrets/variables requis : COOLIFY_URL, COOLIFY_TOKEN, COOLIFY_API_UUID, COOLIFY_WEB_UUID, COOLIFY_APP_UUID. Ne jamais afficher ni copier leur valeur dans les notes.
- Sortie publique assainie : pour chaque domaine, état des trois derniers déploiements, révision current/other/unspecified et source push/api. Aucun identifiant d'application, corps fournisseur, token ou log brut n'est publié. Le workflow ne prouve pas à lui seul le digest actif, les ressources, les journaux, le proxy, l'état DB ou les backups.

### 5.2 Préconditions et correspondance exacte

1. Relire main et son CI du même SHA juste avant l'inspection. Main connu à ce pass : 1cbdef3902c1a21004d92962f4171579007b37c4; CI #49197169785 SUCCESS 2/2.
2. Dans Coolify, confirmer uniquement en lecture :
   - mimt-web : https://mimt.ca (www.mimt.ca est l'alias public), dépôt takatakca/mimtcaapp, branche main, serveur VPS1;
   - mimt-app : https://app.mimt.ca, même dépôt et branche main, serveur VPS1;
   - mimt-api : https://api.mimt.ca, même dépôt et branche main, serveur VPS1.
3. Vérifier nom, FQDN, dépôt, branche et UUID configuré correspondent exactement à ces trois ressources. Toute ambiguïté ou doublon : STOP et consigner target not confirmed; ne pas deviner un UUID.
4. Exécuter le workflow MIMT hosting status (read only) sur main par un opérateur autorisé. Conserver l'URL et le run ID, puis relever seulement les états et labels sanitizés.

### 5.3 Éléments à relever dans l'interface Coolify, sans mutation

Pour chaque ressource, noter visible / non visible et les valeurs non sensibles :
- SHA source du dernier build (40 hex), heure UTC, image/digest réellement active, distinction image construite / image activée / image servie;
- trois derniers déploiements : SHA, déclencheur push/API, état, heures UTC, durée, longueur et âge de la file;
- première erreur de clone/build/start/probe, expurgée de tout token, ID privé, URL interne, donnée client;
- FQDN, backend et port, proxy, TLS, heures UTC des 502/503/504;
- serveur VPS1, espace disque et inodes, RAM/CPU, état des conteneurs, sans restart;
- DB PostgreSQL : état observé, version/schema, migrations, connectivité depuis l'API; ne pas ouvrir ni modifier de données client;
- backup hors hôte : date, emplacement de stockage non sensible, statut de succès et preuve d'une restauration réelle déjà exécutée dans un environnement isolé. Ne pas lancer de restauration pendant l'inspection.

Le workflow ne remonte pas ces détails. L'opérateur peut les relever dans l'interface authentifiée en lecture seule et partager une synthèse expurgée. Ne pas joindre les journaux bruts.

### 5.4 Interdictions et critères d'arrêt

Pas de restart, redeploy, rollback, cancel, purge, reset, déconnexion, changement DNS/proxy/TLS, modification d'environnement, secret, DB, firewall, volume, migration ou action de paiement. Ne pas rejouer une ancienne référence API. En cas d'OTP, secret, manque de permission, écran de limite ou cible incertaine : STOP, noter le texte neutre, ne pas contourner.

Après diagnostic et autorisation distincte de récupération, revalider GET-only :
- mimt.ca/mimt-release.json : HTTP 200 et commit = SHA main complet;
- app.mimt.ca/mimt-release.json : HTTP 200 et commit = même SHA;
- api.mimt.ca/readyz : HTTP 200, ok=true, db=up, schema=current, twilio=true, stripe=true, build.commit = 12 premiers hex;
- api.mimt.ca/healthz : HTTP 200, ok=true.
Répéter T0/T+5/T+15. Cela certifie seulement les surfaces observées, pas les appels réels, la facturation, SMTP, restauration hors hôte, stores, appareils ou conformité.

## 6. Benchmark concurrentiel — pages officielles consultées le 14 décembre 2026

| Fournisseur | Prix public affiché | Avantages visibles | Lecture par rapport à MIMT |
|---|---|---|---|
| MIMT Affaires | 34,99 $ CAD/ligne/mois; Affaires Pro 44,99 $ | Accueil bilingue français d'abord, postes, groupes de sonnerie, horaires/fériés Québec, réceptionniste IA, sans appareil. Affaires : 300 min sortantes, 400 entrantes, 300 textos et 20 min de transcription; Pro : 350 sortantes, 450 entrantes, 400 textos, 20 min et enregistrement. | 300 SMS et spécialisation Québec sont des différenciateurs. Le plafond 300 minutes sortantes est faible face aux forfaits concurrents à appels illimités. |
| Fongo Works | Free $0; Pro $10/mois (la page ne précise pas la devise ni un prix par siège) | Numéro local, appels Canada, accueil automatisé, app mobile, voicemail, transfert; Free jusqu'à 6 membres; Pro jusqu'à 15, texting, hunt groups, desktop. | Pression prix majeure pour petites équipes; ne pas comparer $10/compte à $34,99/ligne sans normaliser membres et fonctions. |
| Ooma Canada | CDN$24.95 Essentials; CDN$29.95 Pro; CDN$34.95 Pro Plus par utilisateur/mois | Appels illimités Canada/US/Mexique/Porto Rico, réceptionniste virtuel, app mobile et numéro sans frais; Pro ajoute jusqu'à 100 textos/mois et enregistrement. | Plans moins chers que MIMT, avec appels illimités; MIMT a davantage de textos inclus par ligne et une spécialisation locale. |
| TELUS Business Connect | $25/$30/$35 par siège/mois avec bundle 3+ sièges sur contrat 3 ans; tarifs affichés réguliers $30/$35/$40 | Voice Plus : appels illimités Canada/US, app mobile/desktop, auto-attendant, enregistrement à la demande; Enhanced ajoute SMS et AI Assistant. | Concurrent fort pour équipes établies; le prix d'entrée dépend d'un engagement de 3 ans et de 3 sièges. |
| RingCentral Canada | $30/user/mois annuel; $40 mensuel sur la page Canada | Core : appels domestiques illimités, enregistrement à la demande, 25 SMS/mois, AI Virtual Assistant; AI Receptionist en add-on. | MIMT est compétitif sur le volume de textos, mais doit justifier ses minutes sortantes plafonnées et son niveau de service. |

**Implications produit, sans changement de prix autorisé :**
- Fongo est l'alternative la moins chère et l'offre gratuite est un point de comparaison incontournable pour une petite équipe.
- Ooma, TELUS et RingCentral publient des forfaits avec appels illimités; le plafond MIMT de 300 minutes sortantes à 34,99 $ est un désavantage mesurable. Clarifier ce que comptent les appels app-à-app, les destinations et les dépassements.
- MIMT doit rendre visibles la différence par ligne, les minutes entrantes/sortantes, les textos, l'enregistrement Affaires Pro, les fonctions IA et le consentement. La valeur française/Québec, les fériés locaux et l'absence de matériel sont des arguments pertinents, mais la disponibilité et l'activation doivent être prouvées avant toute promesse.
- Les unités ne sont pas identiques : Fongo annonce un forfait par compte/membres; les autres prix sont par siège/utilisateur; MIMT facture par ligne. Les devis, taxes, engagements et frais additionnels doivent être normalisés avant une comparaison commerciale finale.
- Aucune modification de prix, de catalogue ou de copie commerciale n'a été faite sur la base de ce benchmark.

**Sources officielles :**
- MIMT Affaires : https://mimt.ca/affaires/ et https://mimt.ca/aide/
- Fongo Works : https://www.fongo.com/services/fongo-works/
- Ooma Canada : https://www.ooma.ca/Phone%20Numbers/ et https://www.ooma.ca/business/
- TELUS Business Connect : https://www.telus.com/en/business/small/phone/cloud-phone-plans
- RingCentral Canada : https://www.ringcentral.com/pricing/ca/business-phone

## 7. Restrictions respectées et suite

Aucun merge, deploy, workflow_dispatch, restart, rollback, reset, déconnexion, achat, paiement, email, message externe, appel, SMS/OTP, accès aux secrets, changement DB/DNS/proxy, soumission store ou action sur inntime.ca.

Suite : lire le résultat CI exact-head final de PR #207; si vert, conserver DRAFT et stacked on #206. Obtenir les décisions propriétaires distinctes sur #210 et #211, incluant leur effet potentiel sur l'auto-deploy du site. Faire exécuter le checklist Coolify lecture seule par l'opérateur autorisé. Refaire les probes exact-SHA seulement après diagnostic/autorisation de récupération.


## ADDENDUM — continuation fleet pass, 14 décembre 2026, 08:22–08:23 UTC

### Verdict et preuves publiques nouvelles

**Verdict maintenu : NON TERMINÉ / NO-GO 100 % LIVE.** Main reste **1cbdef3902c1a21004d92962f4171579007b37c4**; CI push #49197169785 SUCCESS 2/2. Aucun SHA public n'est certifié par cette passe.

GET no-cache tentés entre **2026-12-14T08:22:15Z et 08:22:25Z**, avec le SHA attendu main ci-dessus et un paramètre de cache-busting :
- https://mimt.ca/mimt-release.json?fleet=20261214-0320 — curl exit 6, HTTP 000, résolution DNS impossible.
- https://app.mimt.ca/mimt-release.json?fleet=20261214-0320 — curl exit 6, HTTP 000, résolution DNS impossible.
- https://api.mimt.ca/readyz?fleet=20261214-0320 — curl exit 6, HTTP 000, résolution DNS impossible.
- https://api.mimt.ca/healthz?fleet=20261214-0320 — curl exit 6, HTTP 000, résolution DNS impossible.

Aucune adresse distante, connexion TLS, réponse HTTP ou SHA n'a été obtenue. ssl_verify_result=0 sans handshake ne constitue pas une validation TLS. Cette observation décrit le résolveur de cet environnement; elle ne prouve pas une panne mondiale ni un état HTTP des serveurs. Les anciennes observations 685b527c / d9d07801 et API 503 restent historiques et ne sont pas présentées comme re-mesurées à 08:22 UTC. Le lecteur web permet néanmoins de lire les pages publiques HTML.

### PR #207 — nouveau HEAD et contrôles a11y

- HEAD actuel : **6617e63c1c451c9c3cfb5316b47cfeeb07f7ac5a**, branche existante fix/mimt-city-activation-seo-a11y-20261214, PR OPEN/DRAFT, empilée sur #206 (base docs/mimt-p0-live-handoff-20261214-gpt62, SHA 5ddbb620f8a41e6f6a7bb3362517705bad36439d).
- Le HEAD précédent 3635d2a909f9448f409872625773294b33f56681 a CI #49241707903 SUCCESS 2/2; le HEAD antérieur 4bcfc094... avait échoué au build web, le contrôle reduced-motion ne reconnaissant pas les sélecteurs pseudo-éléments normalisés par le minifier. Le test de sortie minifiée et la normalisation ont corrigé ce cas.
- Sur le nouveau HEAD 6617e63c..., run exact-head #49243053203 : e2e SUCCESS; job check encore IN_PROGRESS au contrôle 08:22 UTC, étape pnpm test en cours. Aucun PASS global n'est revendiqué tant que check/builds restent incomplets.
- Commit de durcissement sur la branche existante : liens de saut cachés/inertes/sans nom/retirés de l'ordre clavier, cible main cachée, suppressions CSS de focus tardives ou spécifiques, contours transparents/nuls, suppression du focus de main non limitée à :not(:focus-visible), skip link encore hors écran au focus, réactivation de motion en reduced-motion. main:focus est désormais limité à main:focus:not(:focus-visible).
- Suite isolée Node locale : 14/14 tests contractuels PASS; cela ne remplace pas la CI exacte-head. Aucun merge ni déploiement.

### PR #204–#211 — relecture exacte-head

Toutes les PR restent OPEN/DRAFT. CI contrôlée sur le HEAD courant de chacune :
- #204 03ebdeb6e95bed16164a57c27dd02bcf6c229df1 — CI #49212846529 SUCCESS 2/2; Mobile #49212846538 SUCCESS 15 jobs; publish-android-test SKIPPED, donc aucune preuve d'AAB signé ni de soumission.
- #206 5ddbb620f8a41e6f6a7bb3362517705bad36439d — CI #49221791880 SUCCESS 2/2.
- #207 6617e63c1c451c9c3cfb5316b47cfeeb07f7ac5a — #49243053203 en cours (e2e PASS, check en cours).
- #208 ee8afcab5b1bf083c528c515bb936681f7defa13 — CI #49223579221 SUCCESS 2/2; PostgreSQL #49223579318 SUCCESS 2/2 sur le HEAD de PR, pas sur main.
- #209 4d522e006c3770a48ce1cbabf178014e1453d442 — CI #49225234969 SUCCESS 2/2.
- #210 d855771ffb48b663700c4ef73db0f9f89e88b46a — CI #49236108071 SUCCESS 2/2.
- #211 0c0a9364bd494893f25a384d5f1c50634ee63b3c — CI #49232319733 SUCCESS 2/2.

#210 et #211 ont été relues : aucune revue enregistrée. Leurs paquets d'approbation restent valides sur ces HEAD exacts. Leur fusion sur main déclenche le CI push; si celui-ci réussit, auto-deploy-website.yml peut lancer une récupération/build Coolify de mimt-web. Une approbation propriétaire doit couvrir explicitement cet effet potentiel. Aucune fusion, approbation, publication ou dispatch n'a été faite.

### PostgreSQL et Coolify — limites exactes

- Main exact 1cbdef3902c1a21004d92962f4171579007b37c4 : CI push #49197169785 SUCCESS; aucun run workflow_dispatch du verify-standalone-postgres.yml sur ce SHA et aucun run push de ce workflow sur ce SHA. Le run PostgreSQL #49223579318 est lié au HEAD PR #208 uniquement. La validation PostgreSQL 17 jetable sur main exact reste NON PROUVÉE.
- verify-standalone-postgres.yml applique le migrateur deux fois, vérifie le schéma public, les rôles anon/authenticated NOLOGIN, auth.uid() IS NULL, zéro ligne users, l'égalité du nombre de migrations, puis exécute tous les tests API avec TEST_DATABASE_URL sans skips. Le runbook reste un plan opérateur; aucun dispatch n'est disponible dans le connecteur utilisé ici.
- mimt-host-status.yml est manuel et GET-only. host-status.mjs valide dépôt/branche/domaine/UUID et n'expose que l'état, la classe de révision et la source des trois derniers déploiements. Il ne révèle pas l'image/digest actif, les journaux, le proxy/TLS, la DB/schema ni les sauvegardes. Aucun dispatch ni accès Coolify authentifié effectué.
- docs/MIMT-BACKUPS.md garde comme dernière preuve réelle datée le 25 octobre 2026 : sauvegarde locale, trois copies locales, exercice de restauration réel ancien sur PostgreSQL 17 jetable, mais zéro destination S3/R2, aucune sauvegarde/restauration hors hôte prouvée et aucun canal d'alerte Coolify configuré. Revalider dans Coolify en lecture seule; ne pas considérer ces éléments historiques comme une preuve actuelle.
- Paquet opérateur inchangé : confirmer les trois ressources mimt-web, mimt-app, mimt-api sur VPS1; dépôt/branche/domaine/UUID; SHA build et digest image réellement actif; trois derniers déploiements et file; première erreur expurgée; proxy/backend/ports/TLS; espace disque/inodes/RAM/CPU; état/version/migrations PostgreSQL sans lire de données client; date, taille, checksum, rétention et emplacement de backup hors hôte; dernier restore drill isolé et digest/SHA de rollback. Aucun bouton Deploy/Restart/Stop/Rollback/Restore/Backup Now, aucune modification d'environnement, secret, DNS, proxy, DB ou volume.

### Benchmark concurrentiel — relecture officielle 14 décembre 2026

Pages officielles relues :
- MIMT FAQ https://mimt.ca/aide/ : Gratuit 0 $, publicités, textos illimités et 120 minutes d'appels entre applications MIMT; aucun numéro public dans le gratuit. Essentiel 12,99 $/mois et Premium 29,99 $/mois; taxes en sus. La page demande de vérifier disponibilité du numéro et montant dans l'app avant abonnement.
- MIMT Affaires https://mimt.ca/telephonie-ip-affaires/ : 34,99 $/ligne/mois et Affaires Pro 44,99 $; accueil bilingue français d'abord, postes, groupes de sonnerie, horaires/fériés du Québec, IA, enregistrement annoncé; le transfert du numéro actuel est en préparation.
- Fongo Mobile https://www.fongo.com/services/fongo-mobile/ : numéro local gratuit, appels Canada illimités et messagerie Fongo; SMS vers mobiles canadiens et textos internationaux vendus en add-on, et réception des codes courts non garantie.
- Fongo Works https://www.fongo.com/services/fongo-works/ : Free 0 $, jusqu'à 6 membres/extensions; Pro affiché à 10 $/mois par compte (pas par extension), jusqu'à 15 membres et options supplémentaires (appels US, textos, hunt groups, fax, app desktop).
- TextNow https://help.textnow.com/hc/en-us/articles/360042529194-Is-TextNow-available-in-my-country/ : article mis à jour le 11 décembre 2026; disponible au Canada et aux États-Unis, numéro gratuit, appels et textos gratuits vers numéros US/Canada via Wi-Fi ou données.
- RingCentral Canada https://www.ringcentral.com/pricing/ca/business-phone : Core affiché 30 $/utilisateur/mois annuel ou 40 $ mensuel; Advanced 35/45; Ultra 45/55; appels domestiques illimités; AI Receptionist add-on, AI Virtual Assistant inclus, quotas SMS progressifs.

Lecture produit, sans décision commerciale : MIMT Gratuit ne rivalise pas avec TextNow/Fongo sur l'obtention d'un numéro public gratuit; ne pas le suggérer. Fongo Works à 10 $/compte et jusqu'à 6 membres est un fort comparateur pour petites équipes, mais son unité de facturation diffère des 34,99 $/ligne MIMT. RingCentral, Ooma et TELUS mettent aussi la pression sur les appels illimités; le plafond MIMT de 300 minutes sortantes reste à rendre très visible ou à faire arbitrer par le propriétaire. Les différenciateurs MIMT demeurent français d'abord au Québec, accueil bilingue, jours fériés locaux, IA, transparence 9-1-1 et absence de matériel. Aucun prix, quota ou catalogue modifié.

### Suite et restrictions

1. Attendre la conclusion complète de #49243053203 sur HEAD 6617e63c...; ne pas considérer le e2e seul comme CI verte.
2. Garder #207 DRAFT/stacked sur #206; après décision #206 seulement, retarget/rebase avec autorisation puis revérifier le nouveau HEAD.
3. Obtenir les décisions propriétaires séparées sur #210/#211, y compris le déclencheur potentiel auto-deploy-website.yml.
4. Opérateur habilité : inspection Coolify lecture seule; validation PostgreSQL 17 jetable sur main exact; revalidation backup hors hôte et restauration isolée. Après diagnostic et autorisation de récupération distincte, GET HTTP 200 + SHA 3/3 T0/T+5/T+15.
5. Gates toujours ouverts : SMTP privé sans envoi, Twilio Verify/Voice et appels non urgents explicitement consentis (jamais 9-1-1), restauration hors hôte, signatures/appareils/push/stores, conformité Loi 25/ÉFVP/CRTC/9-1-1.

Aucun email/message externe, achat/paiement, appel/SMS/OTP, secret, reset, déconnexion, workflow dispatch, merge, deploy, restart, rollback ou mutation de production. inntime.ca hors périmètre et non touché.


## ADDENDUM — PR #207 build follow-up, 14 décembre 2026, 08:28 UTC

PR #207 HEAD **48e5da0a36c3a2f214d8428c366a3fa91d75aff0**, branche existante fix/mimt-city-activation-seo-a11y-20261214, toujours OPEN/DRAFT et empilée sur #206. Nouveau run exact-head **#49244354904 QUEUED** au dernier contrôle; aucune conclusion CI revendiquée.

Run précédent exact-head #49243053203 terminé FAILURE : e2e SUCCESS, typecheck SUCCESS, pnpm test SUCCESS (1 198 passed, 141 skipped), mais le build web a échoué dans verify-out sur le contrôle CSS de focus. Cause identifiée dans apps/web/styles/future.css : .aidemo__pick:hover/.aidemo__pick:focus-visible appliquait outline:none malgré un box-shadow; cela masquait l'indicateur global de focus. Correctif sur la branche existante : suppression de outline:none, réduction du test de transparence aux propriétés outline réellement concernées, ajout d'un contrôle négatif prouvant qu'un box-shadow seul ne compense pas outline:none. Tests contractuels isolés locaux : 15/15 PASS. Le nouveau build exact-head doit confirmer le résultat.

Les autres preuves ne changent pas : main 1cbdef3902c1a21004d92962f4171579007b37c4, CI #49197169785 2/2; probes publics 4/4 curl exit 6 / HTTP 000 à 08:22 UTC (DNS local impossible, aucun TLS/HTTP/SHA observé); #204/#206/#208/#209/#210/#211 exact-head CI précédemment SUCCESS; #210/#211 sans reviews, fusion potentiellement déclencheur d'auto-deploy-website.yml; aucune validation PostgreSQL 17 sur main exact; aucun accès Coolify authentifié/dispatch. Aucun merge/deploy/production change. inntime.ca intact.


## ADDENDUM — 08:31 UTC CI status refresh

PR #207 HEAD 48e5da0a36c3a2f214d8428c366a3fa91d75aff0. Run #49244354904 is now IN_PROGRESS (not merely queued): e2e job SUCCESS; check job IN_PROGRESS, with pnpm test still running and website/webphone builds plus packaging safety checks pending. No overall CI conclusion is available; do not treat this as PASS. No new production probe or Coolify action was performed. All other PR HEADs and prior exact-head CI conclusions remain as listed in the 08:22 UTC addendum.


## ADDENDUM — PR #207 CI final, 14 décembre 2026, 08:34 UTC

PR #207 HEAD **48e5da0a36c3a2f214d8428c366a3fa91d75aff0**; exact-head run **#49244354904 COMPLETED / SUCCESS 2/2**. Job check SUCCESS; e2e SUCCESS. The check job passed dependency install, shared build, Android evidence, push isolation, production API release-gate hermetic tests, Coolify compatibility, three SHA verifier fakes, off-host-backup safeguard fakes, typecheck, pnpm test, Web build, Webphone build, deploy-safety/handoff checks, Apache SPA routing and Apache config packaging. E2E Playwright/Chromium SUCCESS. Artifact upload was SKIPPED; no release artifact or store submission is claimed. This validates the branch CI only.

PR #207 remains OPEN/DRAFT, stacked on #206; no merge, retarget, deployment or production change. Project remains NO-GO 100% LIVE because current public exact-SHA probes returned no HTTP/TLS/SHA from this runtime (DNS exit 6), Coolify authenticated read-only inspection is still operator-held, and PostgreSQL 17 validation on exact main plus off-host backup/restore proof remain absent.


## ADDENDUM — fleet pass de continuation, 14 décembre 2026, 09:08 UTC

### État public revalidé dans cette passe

**Verdict : NO-GO — 100 % LIVE non certifié.** Main inchangé : 1cbdef3902c1a21004d92962f4171579007b37c4; CI push #49197169785 SUCCESS 2/2.

Nouvelles lectures publiques via le lecteur Web :
- https://mimt.ca/ est lisible et affiche le titre « MIMT | Numéro de téléphone virtuel canadien ». Le HTML public conserve encore l'ancienne phrase non conditionnelle « Choisissez-le ci-dessous : il est réservé 10 minutes pour vous » (ligne 24) et la ligne de parcours « cliquez sur le numéro qui vous plaît : il est réservé 10 minutes » (ligne 259). La FAQ dit séparément de vérifier disponibilité et montant dans l'app (lignes 398–405) et confirme que le transfert n'est pas encore ouvert (420–422). Ceci est du HTML public, pas une preuve de SHA.
- app.mimt.ca/, les deux manifestes /mimt-release.json, api.mimt.ca/readyz et /healthz ne sont pas accessibles au lecteur Web. Cela ne fournit aucun code HTTP et ne permet pas de conclure 404/503.
- La publication site #49197494719 reste FAILURE : 120/120 confirmations ont observé l'ancien SHA 685b527c2862afc380aedd8150d92b33f2a5b00a, au lieu du SHA main 1cbdef3902c1a21004d92962f4171579007b37c4. Aucun déploiement récent réussi n'a été établi.
- Dernier Uptime sur le SHA main : #49214880197, job SUCCESS au sens du workflow, mais 2/3 services UP; api.mimt.ca a produit trois HTTP 503 puis DOWN. Aucun run schedule plus récent n'a été retourné pour ce SHA. Issue #205 reste OPEN. La note propriétaire #7688132652 précise que le libellé « base de données en ligne » est statique : la route fautive (/healthz ou /readyz), l'état DB/schema et la cause du 503 ne sont pas mesurés.
- Résultat de ce contrôle : aucun SHA public 3/3 certifié; aucun HTTP/TLS/SHA mesuré par le lecteur sur les quatre endpoints. Ne pas confondre HTML lisible ou job Uptime vert avec release LIVE.

### PR #204–#211 — HEAD et CI après corrections

Toutes restent OPEN/DRAFT; aucun merge ni approbation n'a été fait.
- #204 03ebdeb6e95bed16164a57c27dd02bcf6c229df1 — CI #49212846529 SUCCESS 2/2; Mobile #49212846538 SUCCESS (15 jobs); publish-android-test SKIPPED, donc aucun binaire signé ni soumission.
- #206 5ddbb620f8a41e6f6a7bb3362517705bad36439d — CI #49221791880 SUCCESS 2/2; PR documentaire active, base de #207. Cette branche n'a pas été modifiée par cette passe.
- #207 fad79a2a4df326eabd2f37ce745ff6d0343a8039 — CI exacte #49250080489 SUCCESS 2/2. La copie des pages ville FR/EN conditionne maintenant le hold de 10 min à un numéro affiché disponible ET à la confirmation serveur. Ajout du cas négatif exact : lien skip-link avec href=/elsewhere et lien séparé href=#contenu; contrôles focus, hidden/inert, reduced-motion et builds restent verts. PR toujours empilée sur #206.
- #208 ee8afcab5b1bf083c528c515bb936681f7defa13 — CI #49223579221 SUCCESS 2/2; PostgreSQL #49223579318 SUCCESS 2/2 sur le HEAD PR seulement, pas sur main.
- #209 e3e93acf2101af3a8f047cd86809d717dd3dc16d — CI exacte #49250341366 SUCCESS 2/2. Snapshot public : fraîcheur recalculée à la lecture, expiration des caches après 20 min, fail-closed sur timestamps futurs/invalides ou structures altérées; CLI vérifie SHA fourni = HEAD local = main distant avant les sondes et revalide après les sondes. Quatre cibles seulement; aucune page publique ni workflow de publication ajouté. PR reste DRAFT.
- #210 d855771ffb48b663700c4ef73db0f9f89e88b46a — CI #49236108071 SUCCESS 2/2; correction FR/EN de la promesse du hold sur l'accueil et des métadonnées Montréal. Aucun avis de revue propriétaire enregistré.
- #211 0c0a9364bd494893f25a384d5f1c50634ee63b3c — CI #49232319733 SUCCESS 2/2; HTTP 200 strict sur les quatre cibles. Aucun avis de revue propriétaire enregistré.

La page d'accueil publique conserve encore l'ancien texte; #210 n'est pas fusionnée. La copie ville #207 et le snapshot #209 ne sont pas LIVE. Ne pas fusionner #207 tant que sa base #206 et l'ordre d'intégration sont décidés.

### Gates exacts encore ouverts

1. **Coolify / API #205 :** aucun accès authentifié lecture seule disponible ici. L'opérateur doit relever séparément /healthz et /readyz, ressources mimt-web, mimt-app, mimt-api, VPS1, image/digest, queues, logs expurgés, proxy/TLS, DB/schema et métriques. Pas de restart/deploy/rollback.
2. **PostgreSQL :** aucun workflow_dispatch de verify-standalone-postgres.yml sur main exact; le seul run vert #49223579318 est attaché à #208. Exécuter PG17 jetable sur main exact seulement par opérateur autorisé; aucune DB production touchée.
3. **Release SHA :** aucun run de vérification 3/3 récent; les manifestes et endpoints ne sont pas accessibles via le lecteur. Après diagnostic et autorisation distincte de récupération, exiger HTTP 200 et SHA exact sur vitrine/app/API readiness à T0/T+5/T+15, plus liveness séparée.
4. **Backups :** la preuve réelle du 25 octobre ne couvre que les copies locales; backup/restore hors hôte actuel toujours non prouvé. Drill isolé réel requis.
5. **Téléphonie / fournisseurs :** O-14 publication API et SMTP privé restent propriétaires; Twilio/Verify Canada-Voice, diagnostic authentifié et six preuves corrélées d'un appel non urgent expressément autorisé manquent. Aucun email, SMS/OTP ou appel réel effectué; jamais de test 9-1-1.
6. **Mobile / magasins :** CI mobile seulement; signatures release, QA physique, push fermé, fiches finales et soumissions manquent. Aucun achat ou upload.
7. **Conformité :** revue Loi 25/ÉFVP, CRTC et 9-1-1 encore ouverte.

Issue #128 et #205 restent OPEN. #189/#190 sont déjà CLOSED/MERGED et ne sont pas des PR ouvertes actuelles. Les PR #210/#211 ont zéro revue propriétaire enregistrée. Aucune action sur inntime.ca.

### Restrictions de cette passe

Aucun merge, deploy, workflow dispatch, restart, rollback, migration, changement de DB/secret/DNS, achat/paiement, email ou message externe, appel/SMS/OTP, reset, logout, soumission magasin ou mutation production. Notes mises à jour uniquement sur cette branche documentaire et la fiche maître Drive.


## ADDENDUM — vérification juridique publique, 14 décembre 2026

Lecture publique de https://mimt.ca/confidentialite/ (page crawlée la veille; dernière mise à jour affichée : 30 octobre 2026) :
- La politique identifie Quadro Holdings Ltée comme entité responsable et nomme un responsable de la protection des renseignements personnels. L'exactitude actuelle de ces renseignements et la validité des coordonnées doivent être confirmées par le propriétaire/juriste.
- Elle indique que la base et le stockage du service sont prévus au Canada, région ca-central-1; la table fournisseurs marque aussi Supabase Canada/ca-central-1 comme « visée ». C'est une intention publiée, pas une preuve de la région réellement active dans Supabase/Coolify ni du lieu des sauvegardes.
- Elle identifie les traitements fournisseurs Twilio (voix/SMS/numéros/9-1-1), Stripe (paiements), Google/Apple (notifications et achats), Supabase (DB/stockage) et Anthropic (IA). Elle reconnaît que certains fournisseurs peuvent traiter des données hors Québec/Canada et annonce une EFVP et une entente écrite avant les communications concernées. Ces contrats, EFVP et configurations de consentement n'ont pas été inspectés ni certifiés dans cette passe.
- Les fonctions IA sont déclarées facultatives et désactivées par défaut, avec consentement distinct; la politique décrit également les transcriptions de l'IA réceptionniste, la démo vocale, les journaux et la conservation. Le comportement réel en production et les retraits de consentement restent à tester en environnement autorisé.
- La politique mentionne les cookies publicitaires et la mesure GA4/Google Ads seulement après consentement. L'état réel du bandeau, du refus et du retrait n'a pas été testé.
- Les pages /9-1-1/, /conditions/, /accessibilite/ et /plaintes/ n'ont pas été accessibles au lecteur Web dans cette vérification. Ce résultat ne prouve pas une erreur HTTP; elles restent à vérifier par un navigateur/opérateur habilité.
- Conclusion : les pages juridiques ne constituent pas une certification Loi 25/ÉFVP/CRTC/9-1-1. Maintenir la gate juridique ouverte; confirmer les identités/coordonnées, régions actives, sous-traitants, EFVP/contrats, cookies/consentements et les pages non vérifiées avant GO.

Aucune action juridique, aucun envoi, aucune modification de page ni de production effectuée.


## ADDENDUM — successor continuation, 14 décembre 2026, 09:32 UTC / 04:32 HNE

### État GitHub et CI relus

- Dépôt actif confirmé : `takatakca/mimtcaapp`; branche `main` inchangée à `1cbdef3902c1a21004d92962f4171579007b37c4`. CI push main #49197169785 SUCCESS 2/2.
- PR #204 OPEN/DRAFT, HEAD `03ebdeb6e95bed16164a57c27dd02bcf6c229df1`; CI #49212846529 SUCCESS 2/2; Mobile #49212846538 SUCCESS 15 jobs; `publish-android-test` SKIPPED. Aucun binaire signé, publication magasin ou inventaire réel certifié.
- PR #206 OPEN/DRAFT, HEAD `5ddbb620f8a41e6f6a7bb3362517705bad36439d`; CI #49221791880 SUCCESS 2/2. Branche documentaire active, non modifiée.
- PR #207 OPEN/DRAFT, HEAD `fad79a2a4df326eabd2f37ce745ff6d0343a8039`; CI #49250080489 SUCCESS 2/2. Toujours empilée sur #206.
- PR #208 OPEN/DRAFT, HEAD `ee8afcab5b1bf083c528c515bb936681f7defa13`; CI #49223579221 SUCCESS 2/2; PostgreSQL #49223579318 SUCCESS 2/2 sur la tête de PR seulement, pas sur main.
- PR #209 OPEN/DRAFT, HEAD `e3e93acf2101af3a8f047cd86809d717dd3dc16d`; CI #49250341366 SUCCESS 2/2.
- PR #210 OPEN/DRAFT, HEAD `d855771ffb48b663700c4ef73db0f9f89e88b46a`; CI #49236108071 SUCCESS 2/2. Le correctif de copie n'est pas intégré.
- PR #211 OPEN/DRAFT, HEAD `0c0a9364bd494893f25a384d5f1c50634ee63b3c`; CI #49232319733 SUCCESS 2/2. Le contrat HTTP 200 strict n'est pas intégré à main.
- PR #189 et #190 sont CLOSED/MERGED; elles ne sont plus des PR ouvertes. Leur intégration ne prouve ni signature ni publication des apps mobiles.
- Issues #128 et #205 restent OPEN. Commentaire de diagnostic #205 : https://github.com/takatakca/mimtcaapp/issues/205#issuecomment-7688132652.

Liens CI : [main #49197169785](https://github.com/takatakca/mimtcaapp/actions/runs/49197169785), [#204 CI](https://github.com/takatakca/mimtcaapp/actions/runs/49212846529), [#204 Mobile](https://github.com/takatakca/mimtcaapp/actions/runs/49212846538), [#206](https://github.com/takatakca/mimtcaapp/actions/runs/49221791880), [#207](https://github.com/takatakca/mimtcaapp/actions/runs/49250080489), [#208 CI](https://github.com/takatakca/mimtcaapp/actions/runs/49223579221), [#208 PostgreSQL](https://github.com/takatakca/mimtcaapp/actions/runs/49223579318), [#209](https://github.com/takatakca/mimtcaapp/actions/runs/49250341366), [#210](https://github.com/takatakca/mimtcaapp/actions/runs/49236108071), [#211](https://github.com/takatakca/mimtcaapp/actions/runs/49232319733).

### Publication et disponibilité — nouvelles lectures

- Dernier run Auto deploy visible : #49250931912, COMPLETED/SKIPPED sur main à 09:07:57 UTC. Les runs de suivi #49250622487 et #49250391799 sont également SKIPPED. Aucun nouveau déploiement confirmé.
- Sur le SHA main exact, recherche des runs `schedule` : seul Uptime #49214880197 est retourné. Aucun run `workflow_dispatch` n'est retourné; le seul run `push` est la CI main #49197169785. Le job Uptime a terminé SUCCESS comme exécution de surveillance, mais a observé mimt.ca et app.mimt.ca UP puis trois HTTP 503 pour l'API avant DOWN. Aucun run schedule plus récent sur ce SHA.
- Six GET no-cache directs dans cette session (accueil, deux manifestes, app, /healthz, /readyz) : 6/6 curl exit 6 / HTTP 000, résolution DNS impossible dans cet environnement; aucun HTTP, TLS ou SHA distant n'a été mesuré. Ne pas transformer cette limite locale en affirmation de panne publique.
- Le lecteur Web peut lire https://mimt.ca/ et confirme encore l'ancienne promesse non conditionnelle de réservation 10 minutes (lignes 24 et 259). Les manifestes, app et endpoints API ne sont pas lisibles par ce lecteur. PR #210 n'est pas fusionnée, donc la copie corrigée n'est pas attestée LIVE.
- La page https://mimt.ca/confidentialite/ est lisible et affiche « Dernière mise à jour : 30 octobre 2026 ». Elle nomme Quadro Holdings Ltée et un responsable de la protection des renseignements personnels; elle indique que la base/stockage sont prévus au Canada, région ca-central-1, et que certains fournisseurs peuvent traiter hors Québec/Canada. Cette déclaration ne prouve ni la région réellement active ni l'EFVP/les contrats/les consentements en production.
- Les pages /9-1-1/, /conditions/, /accessibilite/ et /plaintes/ ne sont pas accessibles au lecteur Web de cette session. Aucun code HTTP n'est obtenu; ce n'est pas une preuve de 404 ou de panne.
- Le navigateur connecté refuse l'accès : « Browser access requires the originating browser context ». Coolify authentifié en lecture seule n'est donc pas inspectable dans ce contexte.

Sources publiques : [accueil MIMT](https://mimt.ca/), [politique de confidentialité](https://mimt.ca/confidentialite/), [limites 9-1-1](https://mimt.ca/9-1-1/), [conditions](https://mimt.ca/conditions/), [accessibilité](https://mimt.ca/accessibilite/), [plaintes](https://mimt.ca/plaintes/).

### Travail autonome effectué et gates exacts

Travail indépendant effectué : relecture des têtes PR/CI, confirmation des événements Actions sur le SHA main, six GET no-cache, lecture publique de l'accueil et de la politique de confidentialité, tentative de lecture des pages juridiques, tentative de lecture des onglets navigateur. Aucun patch concurrent n'a été créé : les corrections contenu, a11y, moniteur, snapshot public et HTTP strict sont déjà couvertes par #206–#211.

Restent bloquants :
1. **Coolify/API #205 :** opérateur habilité requis pour inspecter en lecture seule mimt-web, mimt-app, mimt-api, VPS1, images/digests, queues, logs expurgés, proxy/TLS et DB/schema; GET /healthz et /readyz séparés pour identifier la cause du 503. Aucun restart/deploy/rollback.
2. **PostgreSQL exact main :** exécution autorisée de `verify-standalone-postgres.yml` sur main exact avec PostgreSQL 17 jetable; le succès #49223579318 est PR-head uniquement.
3. **Release :** après diagnostic et autorisation distincte de récupération, HTTP 200 et SHA exact des trois surfaces à T0/T+5/T+15, liveness séparée.
4. **Backups :** destination hors hôte et restauration réelle isolée non prouvées.
5. **O-14 / téléphonie :** approbation de publication API et configuration SMTP privée; diagnostic Twilio authentifié, Verify Canada/Voice et six preuves corrélées d'un appel non urgent expressément autorisé. Aucun email, SMS/OTP ou appel réel; jamais de test 9-1-1.
6. **Mobile/stores :** signature, QA physique, push fermé, fiches finales et soumissions.
7. **Conformité :** revue Loi 25/ÉFVP, CRTC et 9-1-1, vérification des coordonnées, régions réelles, fournisseurs, contrats et consentements.

**Verdict : NO-GO — MIMT n'est pas 100 % LIVE.** Aucun merge, déploiement, workflow_dispatch, restart, rollback, migration, accès DB production, secret, achat/paiement, email/message externe, appel/SMS/OTP, reset, logout ou soumission magasin effectué. inntime.ca non touché.


## ADDENDUM — continuation successor, 14 décembre 2026, 11:10 UTC

### État principal et publication

- `takatakca/mimtcaapp/main` confirmé à `1cbdef3902c1a21004d92962f4171579007b37c4`; CI push main #49197169785 SUCCESS. Aucun changement de main.
- `takatakca/mimt/main` confirmé à `df95d5d0df853f8db2241dd7827e5fec5b6bc7d5`.
- Dernier auto-deploy site observé #49262452263 COMPLETED/SKIPPED à 10:12:36 UTC; aucune publication prouvée.
- Recherche des événements schedule sur le SHA main : seul Uptime #49214880197, aucune exécution plus récente retournée. Son job avait observé trois HTTP 503 sur l'API puis DOWN; la route fautive et la cause restent non établies. Incident #205 toujours OPEN.
- Cinq GET directs no-cache depuis le conteneur, à 11:10 UTC : Supabase discovery, mimt.ca manifest, app.mimt.ca manifest, api.mimt.ca/healthz, api.mimt.ca/readyz. Tous ont échoué avec `curl: (6) Could not resolve host`, HTTP 000, aucune IP distante/TLS/HTTP/SHA. Le lecteur Web ne peut pas ouvrir ces cinq URL non plus. Cela décrit le résolveur de cette session et ne prouve pas une panne mondiale.

**Blocage infrastructure (une ligne) :** le résolveur DNS de l'environnement ne résout pas `mimt.ca`, `app.mimt.ca`, `api.mimt.ca` ni l'hôte Supabase; curl exit 6 / HTTP 000, aucun état distant mesuré.

### Durcissement OIDC indépendant réalisé sur les deux branches

Les deux arbres source ont reçu le même correctif supplémentaire, sans merge ni déploiement :
- Réponses HTTP exactement 200 requises pour OIDC discovery, token exchange et téléchargement JWKS; 201, 202, 206 et 302 sont rejetés.
- 12 cas synthétiques négatifs ajoutés, quatre statuts pour chacune des trois cibles.
- Les blobs source et tests sont identiques dans les deux dépôts : source `2b4376dfe875a8a21377062118d7b940ab180721`; tests `7d0d3f9b4a80bf45c58fc5ccf97c87fbdb1b7c50`.

**PR principale #3 — takatakca/mimt**
- HEAD `2823f453570071df498c4a7e0c3e9c81298656d3`, OPEN / ready-for-review / UNMERGED.
- CI exacte #49271886022 SUCCESS. Typecheck, 23 fichiers API; 196 tests réussis, 10 skips préexistants; nouveau `takatakDiscovery.test.ts` 28/28; mobile 29/29; shared 6/6; build public et vérifications statiques bilingues réussis.
- Lien : https://github.com/takatakca/mimt/pull/3

**PR miroir #212 — takatakca/mimtcaapp**
- HEAD `746039f0d642889b702f30d8c541d18bb044f4b5`, OPEN / ready-for-review / UNMERGED.
- CI exacte #49271872329 SUCCESS : typecheck, builds web/webphone, E2E Chromium, contrat de sécurité/de déploiement; API 1 226 réussis, 141 skips préexistants; shared 289, mobile 275, webphone 283. Upload d'artefact SKIPPED, aucune release/store claim.
- PostgreSQL #49271872288 SUCCESS : toutes les 41 migrations privées appliquées et répétées pour idempotence; repo-contract tests 1 367/1 367, 0 échec, 0 skip.
- Lien : https://github.com/takatakca/mimtcaapp/pull/212

Les deux PR sont prêtes pour revue mais aucune revue humaine/approbation n'est enregistrée. Le commentaire automatique Claude indique que sa revue a été ignorée faute de budget d'usage organisationnel; aucun achat/crédit n'a été demandé ou effectué.

**Blocage propriétaire (une ligne) :** Matt doit confirmer l'émetteur canonique, les KID publics Auth et handoff MIMT, le publisher/URL JWKS fusionné, les client IDs/redirects, la politique nonce et le phone-scope; aucune valeur runtime/secret n'a été lue ou modifiée.

### Autres volets indépendants relus

- PR #204, #206, #207, #208, #209, #210 et #211 restent OPEN/DRAFT; leurs HEAD et CI exact-head restent ceux du dernier contrôle (tous CI SUCCESS; #204 mobile 15 jobs SUCCESS, publication signée SKIPPED).
- Relecture du diff #208 : health et readiness sondés indépendamment, HTTP strict, corps non journalisés, pas de fausse affirmation DB quand le contrôle échoue; tests hermétiques couvrent HTTP 503, DNS, réponse tronquée, redirection et JSON invalide.
- Relecture du diff #209 : projection publique limitée à quatre composants, expurgée, expiration 20 minutes recalculée à la lecture, garde SHA local/distant avant et après les GET; telecom reste `not-verified`; aucune page ni publication automatique ajoutée.
- Aucun merge ou déploiement n'est requis pour conserver ces progrès; les PR de code restent séparées jusqu'à décision propriétaire.

### Garde-fous et verdict

Aucun OAuth réel/token, runtime env ou secret, appel, SMS/OTP, email, paiement/achat, DB production, reset, logout, envoi externe, workflow_dispatch, merge, deploy, restart, rollback ou mutation DNS/Coolify. `inntime.ca` non touché.

**Verdict : NO-GO — MIMT n'est pas 100 % LIVE.** Les correctifs OIDC et leurs tests sont vérifiés en CI et PostgreSQL isolé; la production, le JWKS fusionné et les trois SHA LIVE ne sont pas certifiés.


## ADDENDUM — vérification depuis runner GitHub et durcissement release (14 décembre 2026, 2026-12-14 12:32 UTC / 07:32 HNE)

### Résultats de la PR #211

- HEAD exact : `e312618d56dd6554176f0f50c821fb8956d3a829`; PR #211 reste OPEN/DRAFT/UNMERGED.
- CI #49286459439 SUCCESS, jobs `check`, `e2e` Chromium et `live-release-probe` terminés SUCCESS.
- Le vérificateur strict de release compte 82 tests : 82 PASS, 0 FAIL, 0 SKIP. Parmi eux, 48 nouveaux scénarios couvrent 12 statuts HTTP non-200 supplémentaires × quatre sondes publiques.
- Tests complémentaires du même run : shared 289 PASS; mobile 275 PASS; webphone 283 PASS; API 1 198 PASS / 141 skips préexistants; web 87 PASS / 1 skip préexistant. Typecheck, builds web/webphone, E2E Chromium et contrats de déploiement PASS.
- La sonde publique est volontairement non bloquante pour CI. Le job est SUCCESS parce que son wrapper capture le code de sortie et retourne 0; la mesure réelle a renvoyé `LIVE PROBE exit=1`, donc aucune des quatre surfaces n'a été certifiée. Le premier essai #49286185429 s'arrêtait prématurément sous `bash -e`; correction `set +e` ajoutée, sans changer la logique de vérification.
- Lien CI : https://github.com/takatakca/mimtcaapp/actions/runs/49286459439 ; PR : https://github.com/takatakca/mimtcaapp/pull/211.

### Preuve publique fraîche, GET seulement

Runner GitHub Actions (Central US), mesures à 12:28:04Z puis 12:29:59Z. SHA main attendu `1cbdef3902c1a21004d92962f4171579007b37c4`.

| Surface | HTTP | Observation |
|---|---:|---|
| `mimt.ca/mimt-release.json` | 200 | SHA `685b527c2862afc380aedd8150d92b33f2a5b00a`, ancien |
| `app.mimt.ca/mimt-release.json` | 200 | SHA `d9d078014527aa9c1ac0c159c63fc2882ea6e62c`, ancien |
| `api.mimt.ca/readyz` | 503 | HTML, readiness inconnue |
| `api.mimt.ca/healthz` | 503 | HTML, liveness inconnue |

Les deux mesures successives sont identiques à 1 min 55 s d'intervalle. Elles ne constituent pas une preuve T0/T+5/T+15 de stabilité. Aucun corps HTML n'est reproduit; aucun diagnostic DB n'est inféré. Le résultat #49197494719 confirme aussi 120/120 essais du site racine avec SHA `685b527c`, au lieu du main `1cbdef39`, avant échec du job de confirmation.

**Blocage production (une ligne) :** mimt.ca et app.mimt.ca répondent HTTP 200 avec des SHA antérieurs à main; /readyz et /healthz renvoient HTTP 503 HTML, sans preuve de readiness, liveness ou état DB.

### Déploiement et accès

- CI main #49197169785 : SUCCESS sur `1cbdef3902c1a21004d92962f4171579007b37c4`; auto-deploy main #49197494719 : FAILURE après 120/120 observations du SHA ancien.
- Runs auto-deploy #49285177098, #49286471115 et #49286502491 : SKIPPED, car ils suivent des événements CI `pull_request`; le workflow ne traite que `workflow_run.event == push` sur main. Ce ne sont pas des tentatives de déploiement.
- L'environnement de cette session ne résout aucun domaine (y compris github.com); les quatre GET locaux ont donc échoué DNS/curl 6. Le runner GitHub a fourni la preuve publique ci-dessus.
- Browser Chat `list_tabs` : accès refusé car ce chat ne provient pas du contexte navigateur d'origine; Coolify n'a pas été inspecté. Aucun restart, deploy, rollback, migration, accès DB production ou modification DNS.

### État propriétaire et garde-fous

- PR OIDC #212 / PR primaire #3 : toujours ouvertes et non fusionnées; CI et PostgreSQL isolé restent verts, mais l'issuer, les KID, le JWKS publié, les client IDs/redirects, nonce et phone-scope réels ne sont pas certifiés.
- Incident #205 reste OPEN.
- Aucun email, SMS/OTP, appel, achat, paiement, secret, reset, logout, envoi externe, merge, deploy, workflow_dispatch, restart, rollback ou soumission store.

**Verdict : NO-GO — le produit n'est pas 100 % LIVE.** La chaîne de tests de code est renforcée; la publication web est obsolète et l'API renvoie 503. Les actions Coolify et la configuration OIDC réelle restent hors de portée sans contexte opérateur.


## ADDENDUM — recontrôle runner et diagnostic de récupération Coolify (14 décembre 2026, 12:38 UTC)

### Dernier HEAD CI exact

- PR #211 reste OPEN/DRAFT/UNMERGED, HEAD exact `6ca2cb02f47b509361fa5b9aad7f9b3e2d150701`.
- CI #49287579376 : SUCCESS sur ce HEAD exact; jobs `check`, `e2e` et `live-release-probe` SUCCESS.
- Vérificateur strict : 82/82 PASS, 0 FAIL, 0 SKIP. Shared 289 PASS; mobile 275 PASS; webphone 283 PASS; API 1 198 PASS / 141 skips préexistants; web 87 PASS / 1 skip préexistant. E2E Chromium et builds/typecheck réussis.
- Lien : https://github.com/takatakca/mimtcaapp/actions/runs/49287579376

### Troisième mesure publique

À 12:35:52.795Z, le runner GitHub a répété le GET no-cache contre le SHA main attendu `1cbdef3902c1a21004d92962f4171579007b37c4`. Résultat identique aux mesures 12:28:04Z et 12:29:59Z :
- `mimt.ca` HTTP 200, SHA ancien `685b527c2862afc380aedd8150d92b33f2a5b00a`.
- `app.mimt.ca` HTTP 200, SHA ancien `d9d078014527aa9c1ac0c159c63fc2882ea6e62c`.
- `api.mimt.ca/readyz` et `/healthz` HTTP 503 HTML; readiness/liveness/DB inconnues.
Le code de sortie du probe est 1; le job reste SUCCESS uniquement parce que le contrôle est un diagnostic non bloquant.

### Cause immédiate observée dans l'ancien run de récupération

- Auto-deploy main #49197494719 : CI main #49197169785 avait réussi, mais `confirm-website` a échoué après 120/120 lectures du SHA ancien.
- Le step de récupération Coolify a échoué avec `The operation was aborted due to timeout` après environ 18–19 secondes; son résultat est explicitement `RECOVERY_OUTCOME=failure`.
- Dans le workflow, `COOLIFY_WEB_UUID` était vide. Le code de récupération tente alors GET `/applications` (timeout configuré à 18 s) avant de ne basculer vers `/resources` qu'en cas de HTTP 500. Aucun UUID n'a été fourni et aucun secret n'a été lu. Le timeout ne prouve pas à lui seul si le service Coolify, l'index ou le réseau est en cause.
- Runs auto-deploy récents #49285177098, #49286471115, #49286502491 sont SKIPPED car issus de CI pull_request; le workflow n'autorise le job de release-candidate que pour un événement push sur main.

**Blocage opérateur (une ligne) :** la récupération Coolify main a expiré sur GET `/applications` avec `COOLIFY_WEB_UUID` vide; l'API publique reste 503 et les deux manifestes restent sur des SHA antérieurs à main.

Aucun appel manuel à Coolify, aucun accès secret, aucun restart/deploy/rollback, aucun merge, aucune modification de production. Browser Chat ne peut pas lire les onglets car le contexte navigateur d'origine est absent.

**Verdict : NO-GO — aucune surface publique ne sert le SHA main et l'API reste 503.**
