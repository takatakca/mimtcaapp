# MIMT pour Android | Version d’essai

La [page officielle des essais](https://github.com/takatakca/mimtcaapp/releases/tag/mobile-test) indique la révision de l’application. Ce fichier de test signé avec une clé de débogage n’est pas une version de magasin. Utiliser un appareil d’essai sans données personnelles.

Lorsque la version d’essai est accompagnée de `MIMT-test-SHA256SUMS` et `MIMT-test-preuves.zip`, enregistrer les trois fichiers ensemble puis lancer `sha256sum -c MIMT-test-SHA256SUMS` sur Linux. Le ZIP contient les captures du démarrage bilingue sur émulateur et leurs empreintes. Il ne contient aucune application à installer.

1. Vérifier la révision, le code de version et l’empreinte SHA-256 publiés pour `MIMT-test.apk`. Confirmer le paquet `ca.mimt.app`.
2. Si Android refuse la mise à jour, si la signature diffère, si le code de version est inférieur ou si Play Protect avertit d’un problème, arrêter. Conserver l’application et toutes ses données. Ne pas désinstaller ni effacer le stockage.
3. Sur l’appareil d’essai autorisé, ouvrir le fichier et utiliser l’installateur Android normal. Ouvrir MIMT, vérifier l’écran d’accueil, basculer de langue et vérifier l’écran de connexion. Ces contrôles ne nécessitent ni code de connexion ni appel.

Une réception en arrière-plan dépend du service de notification et de son intégration voix. Les essais d’installation ne valident ni ce service ni un appel réel. Ne jamais appeler les services d’urgence pour un test.

## Android test build

Check the revision, version code and SHA-256 of `MIMT-test.apk` on the [test release page](https://github.com/takatakca/mimtcaapp/releases/tag/mobile-test). This debug-signed build uses `ca.mimt.app`. Use an authorized test device with no personal data. Stop on a signature mismatch, version downgrade, Play Protect warning or installation refusal. Keep the existing app and its data intact. Use the standard Android installer. Open MIMT, change language and check the sign-in screen without requesting a code or placing a call. Background ringing requires separate device verification.
