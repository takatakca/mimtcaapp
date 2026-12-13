# MIMT · Attribution, SMS et appels sur une même ligne fictive

**Révision testée `947474b` · 13 décembre 2026 · Simulation locale uniquement**

Les deux exécutions ont réussi et produit un fichier JSON identique, octet pour octet. Chaque exécution a vérifié 17 étapes et 29 réponses HTTP en mémoire. Les erreurs 503, 403 et 502 étaient attendues. Aucun accès à un compte réel, aucune connexion externe, aucun paiement, aucun courriel, aucun envoi de SMS et aucun appel sur le réseau téléphonique.

## Ce qui a été vérifié

| Parcours | Résultat observé |
| --- | --- |
| Première ligne | Le profil fictif comporte initialement zéro ligne. Les prérequis de vérification, d’adresse, d’avis et de forfait admissible sont fournis par les données de test. L’opérateur simulé fait échouer la première recherche avec HTTP 503. Aucune commande ne part. La recherche suivante retourne une seule ligne dans l’indicatif demandé. |
| Attribution | Le client mobile revérifie le compte et l’inventaire avant d’envoyer une seule demande, acceptée avec HTTP 201. Une nouvelle lecture du profil retrouve le même utilisateur, le même compte et la ligne active correspondant au reçu. Les textes de confirmation français et anglais intègrent le bon numéro formaté. |
| SMS | Le service refuse une ligne non détenue avec HTTP 403. Un message sortant passe de la file à la livraison simulée. Une réponse entre par notification signée. Le contrôle du stockage vérifie le chiffrement et la relecture des deux contenus. |
| Erreurs SMS | Un refus immédiat du fournisseur donne HTTP 502 sans nouveau message enregistré. Un autre envoi accepté devient ensuite non livré. L’historique de cette ligne compte trois messages. Le client offre une reprise manuelle du message non livré depuis sa ligne d’origine uniquement. Aucun renvoi effectué. |
| Voix | Le client demande une identité vocale Android de test. Les instructions de routage utilisent la bonne ligne sortante et la bonne destination entrante. Le scénario simule un appel sortant de 61 secondes, un entrant répondu de 42 secondes et un entrant sans réponse. Le dernier produit une instruction de messagerie vocale, sans enregistrement. |
| Historique et usage | Les filtres natifs retrouvent les trois appels, dont un manqué. Une seconde notification de fin et une sonnerie tardive ne rouvrent pas l’appel sortant. Le profil final indique deux minutes sortantes, une entrante et trois segments de SMS. |

## Méthode et limites

Le scénario utilise le client TypeScript de l’application mobile et les routes de l’API de la révision testée. Il remplace le transport HTTP par l’injection locale Fastify, les services de l’appareil par des doublures, l’opérateur par `fakeTwilio` et la base par `MemoryRepository`. Le test bloque les requêtes externes et les ouvertures de connexion TCP. Le rapport ne contient aucune donnée de compte ou de communication.

Ces contrôles couvrent la logique de l’application, les réponses de l’API, les instructions de routage et le traitement des notifications simulées. Le rendu sur téléphone, la prise d’appel, l’audio, la livraison effective par un opérateur et la conservation en base de production restent à vérifier.

## Reproduction hors ligne

Dans une copie isolée de la révision indiquée, avec les dépendances locales et le paquet partagé compilé, placer [parcours.test.ts](parcours.test.ts) dans `apps/api/test/`. Depuis `apps/api`, exécuter la commande suivante.

```sh
node node_modules/vitest/vitest.mjs run test/parcours.test.ts --maxWorkers 1 --no-cache
```

Le fichier [simulation.json](simulation.json) présente les résultats mesurés et les codes HTTP de chaque étape. Son empreinte SHA-256 est `9e5866296426e4a43d96d028bc4b09a2b3cbde31c1664c4f46c09f70363cdf75`.

**Signé Codex · Revue mobile MIMT · 13 décembre 2026**
