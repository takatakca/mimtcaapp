# MIMT — état public : prototype de preuves (14 décembre 2026)

Concurrent direct : https://status.fongo.com/ présente la disponibilité par produit et renvoie aux incidents et au soutien. Priorité MIMT : transparence distincte pour vitrine, app Web, API readiness et liveness. Ne pas présenter un échec de vérification comme une panne mondiale.

Le script `scripts/deploy/public-status-snapshot.mjs` réutilise le vérificateur GET-only `verify-live-surfaces.mjs`. La projection n'expose ni SHA, ni motif brut, ni DB/schema, ni données de fournisseur ou client. État `verified` = sonde de version réussie, jamais preuve d'appel/SMS/facturation/9-1-1. `http_error` = HTTP observé non 200; `check_failed` = HTTP 200 mais preuve en échec; `unverified` = mesure absente, dupliquée, expirée, invalide ou réseau non mesuré. Horodatage UTC; seuil provisoire 20 minutes (deux intervalles du moniteur de 10 min). Le lecteur doit appeler readPublicStatusSnapshot(snapshot, now) à chaque lecture : cette fonction ignore le champ freshness sérialisé, recalcule l'âge depuis checkedAt et rétrograde toutes les composantes à unverified au-delà de 20 minutes, en cas de timestamp futur/invalide ou de structure altérée.

Tests locaux : `node --test scripts/deploy/public-status-snapshot.test.mjs`, 8/8 PASS avec preuves synthétiques uniquement. Commande facultative, opérateur autorisé, depuis main vérifié : `MIMT_EXPECTED_SHA=<SHA complet de main> node scripts/deploy/public-status-snapshot.mjs`. Elle vérifie que le SHA fourni égale à la fois git rev-parse HEAD et le SHA distant refs/heads/main avant les quatre GET, puis revalide le HEAD local et le main distant après les sondes pour rejeter une course où main avancerait pendant la mesure. Elle écrit un JSON expurgé sur stdout et ne publie rien. Aucun workflow automatique de publication ajouté; aucune page publique livrée. Avant intégration : CI exacte, revue sécurité/produit, conception FR/EN accessible avec états non seulement colorés, fraîcheur à la lecture, infrastructure indépendante de l'API, source d'incidents publique approuvée et consentement distinct pour publication. Ne pas fusionner ou déployer sans autorisation.

État de reprise : main 1cbdef3902c1a21004d92962f4171579007b37c4; PR #207 head 70e334da CI #49223900196 SUCCESS 2/2; #208 déjà verte. Six GET no-cache à 06:09:43 UTC : curl 6 / HTTP 000; pas de preuve HTTP/TLS/SHA distante. Uptime #49214880197 dernier signal distant 2/3 UP, API 503; #128/#205 restent ouverts. PostgreSQL main exact, Coolify lecture seule, reprise SHA 3/3 T0/T+5/T+15, restaurations et gates propriétaire restent prioritaires. Coordonner les lignes WORKLOG et docs de relève dans #206/#207/#208; aucune modification de leurs branches.


## Addendum — correction des deux réserves de revue (14 décembre 2026)

- Le snapshot mis en cache ne peut plus conserver indéfiniment « fresh » : readPublicStatusSnapshot recalcule la fraîcheur à chaque lecture à partir de checkedAt, ignore le champ sérialisé et met toutes les composantes à unverified si l'âge dépasse 20 minutes, si l'horodatage est futur/invalide ou si la structure des quatre composantes est altérée.
- L'invocation CLI exige maintenant que le SHA complet attendu corresponde au HEAD local ET au refs/heads/main distant. Une divergence, un main avancé ou un échec de lecture GitHub arrête l'exécution avant toute sonde et ne publie rien.
- Le projecteur brut exige exactement les quatre cibles distinctes et un SHA complet valide; toute cible absente, dupliquée, inconnue ou un SHA invalide met les états à unverified.
- telecom reste toujours not-verified. Aucun endpoint public, page, workflow de publication ou configuration de production n'est ajouté.
- Nouvelle CI exacte-head nécessaire. PR #209 reste DRAFT; aucun merge/deploy.

- Contrôle de course ajouté : le SHA local et le main distant sont relus après les quatre sondes; si main avance pendant la mesure, la sortie est refusée.
