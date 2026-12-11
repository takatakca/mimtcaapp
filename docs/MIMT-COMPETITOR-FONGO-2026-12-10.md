# MIMT — benchmark Fongo et amélioration intégrée — 2026-12-10

## Contexte
Ordre de finalisation MIMT du 2026-12-10. Analyse limitée aux faits publics officiels et à une amélioration autonome sans achat, compte fournisseur, secret, appel réel ni changement réglementaire.

## Concurrent direct : Fongo Works / Fongo Mobile
Sources officielles relues le 2026-12-10 :
- https://www.fongo.com/services/fongo-works/features/
- https://www.fongo.com/services/fongo-works/
- https://support.fongo.com/hc/en-us/articles/212434846-Visual-Voicemail-on-Fongo-Mobile

Constats utiles :
- Fongo Works offre réceptionniste, postes/extensions, mobile app, messagerie vocale, renvoi, routage clavier et musique d'attente; Pro ajoute notamment groupes d'appel, textos, journaux et personnalisation.
- La messagerie vocale visuelle Fongo permet de choisir un message, rappeler et partager/envoyer l'enregistrement.
- MIMT possède déjà le rappel, la transcription, le résumé IA, l'audio privé signé, le SMS/MMS d'affaires natif, TAK Auth multi-entreprises et le PBX.

## Écart choisi
La messagerie vocale mobile MIMT n'exposait pas de partage natif de l'enregistrement alors que l'API fournit déjà un lien audio privé à durée courte.

## Amélioration intégrée
Branche : `agent/fongo-voicemail-share-20261210`.

- Ajout d'un bouton natif **Partager / Share** dans le détail d'un message vocal.
- Utilisation de la feuille de partage native React Native, sans WebView et sans fournisseur externe.
- Après confirmation, l’application redemande un lien temporaire pour le message choisi. Toute personne qui reçoit ce lien peut écouter l’enregistrement pendant sa période de validité. Le lien expire 15 minutes après sa création.
- Le bouton est désactivé lorsqu'aucun audio n'est disponible.
- Texte FR/EN ajouté.
- Aucun changement de prix, d'appel, de 9-1-1, de Twilio, de Stripe, de stockage ou de politique de rétention.

## Preuve LIVE avant cette amélioration
Run GitHub Actions `Verify MIMT live release SHAs` #48668490554, 2026-12-10 23:32 UTC :
- `mimt.ca` -> `614870c04ee4bd4887f4b870e7f4f436004bcc2b`
- `app.mimt.ca` -> `614870c04ee4bd4887f4b870e7f4f436004bcc2b`
- `api.mimt.ca` -> `614870c04ee4`
- résultat : PASS 3/3, aucun appel placé.

Cette preuve certifie le `main` antérieur à la présente branche. Après fusion, une nouvelle preuve LIVE du nouveau SHA est obligatoire.

## Blocages non contournables
Cette amélioration ne lève pas les gates de lancement télécom :
- tests sur appareils physiques et builds magasins signés;
- comptes/identité/certificats des magasins;
- test réel non urgent autorisé de Twilio Verify/voix;
- revue réglementaire/Loi 25/9-1-1;
- restauration d'une vraie sauvegarde de production.

Ne pas déclarer MIMT 100 % LIVE tant que ces éléments ne sont pas prouvés.
