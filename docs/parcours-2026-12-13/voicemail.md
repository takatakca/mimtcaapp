# D-11 · Alerte de nouveau message vocal

**État au 13 décembre 2026 UTC · Correctif de l’API vérifié localement.** Base [947474b](https://github.com/takatakca/mimtcaapp/tree/947474b189fdaf6c6e9ea2b3f1ae749526a94913). Aucune livraison réelle sur appareil ni mise en production attestée par cet essai.

L’alerte partait seulement après la production d’un résumé par IA. Une nouvelle demande de résumé pouvait la répéter. Le correctif rattache l’alerte à la première insertion du vocal dans la boîte personnelle ou Affaires. Deux rappels simultanés de l’opérateur pour le même enregistrement déclenchent au plus une tentative. La transcription et le résumé, y compris sur demande, ne déclenchent plus d’alerte.

Le destinataire est le propriétaire actif de la boîte concernée. Un poste Affaires exige une appartenance active. L’alerte d’un poste introuvable ne se reporte pas sur la boîte générale. Le mode Ne pas déranger et la liste des appelants bloqués sont respectés. L’avis bilingue utilise uniquement les abonnements Web Push et les appareils enregistrés auprès des fournisseurs configurés. Le texte générique ne contient ni appelant, ni identifiant, ni lien audio, ni transcription. Aucun changement aux courriels, aux autorisations ou aux paramètres des fournisseurs.

## Résultats hors ligne

- **141 tests réussis sur les 141 sélectionnés**, dans 11 fichiers. Sur les 143 tests découverts, deux tests de transport HTTP/2 ouvrant des connexions ont été exclus.
- Les 11 nouveaux tests couvrent les doublons, les enregistrements incomplets, la confidentialité, le mode silencieux, les blocages, les changements de titulaire, les postes Affaires, les comptes inaccessibles, les inscriptions par fournisseur et les pannes de notification. Le scénario IA vérifie qu’une transcription puis un nouveau résumé ne répètent pas l’avis.
- La compilation du paquet partagé, le contrôle TypeScript de l’API et la vérification d’application de `voicemail.patch` sur copie isolée ont réussi. Le fichier `voicemail-tests.json` donne les résultats par fichier et l’empreinte du correctif.

**Limites.** La notification est asynchrone et sans relance persistante. Un échec n’empêche pas la conservation du vocal. Le lien reste `/messagerie` pour le portail. Le passage vers l’écran vocal natif, la disponibilité des fournisseurs et la réception sur appareil restent à vérifier séparément. Le contrôle d’une réattribution tardive porte sur le destinataire de l’alerte lorsque le journal d’appel existe. Il ne modifie pas le mécanisme d’archivage audio.

Signé par OpenAI Codex, le 13 décembre 2026 UTC.
