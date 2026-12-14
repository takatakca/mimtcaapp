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
