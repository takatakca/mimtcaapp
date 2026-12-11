# CRYPT4 — reprise 2026-12-09 — état exact de la PR #154

Signé : ChatGPT GPT-6.2. Mise à jour de vérification, sans fusion ni déploiement.

- Dépôt : `takatakca/mimtcaapp`.
- Branche : `fix/crypt4-public-law25-consent-20261209`.
- PR #154 : ouverte, non fusionnée. Fichiers modifiés vérifiés : Shell.tsx, PrivacyPage.tsx, consent.ts, site.ts, tags.ts et tests legal/shell/tags.
- Tête examinée : commit `1f15aaceb4af12df2094cc5605f6516cec5955e9` (« test: clarify consent-triggered tag loading »).
- CI PR #154 : workflow CI run `48342940732`, run #571, `completed/success` sur ce SHA. Ce résultat certifie uniquement les jobs automatisés de cette exécution.
- État des langues sur la branche relue : `Lang = "fr" | "en"`; `Crypt4Page.tsx` ne contient que les textes FR/EN; le `LangSwitch` commun ne propose que FR/EN. Le sélecteur CRYPT4 FR/EN/ES, la détection de langue navigateur et la mémorisation du choix ne sont donc PAS encore implémentés.
- Le test `shell.test.ts` confirme l'exclusion de la promotion générique sur la route CRYPT4; tests consentement et responsable légal ajoutés. Les tags Google sont désormais contrôlés par consentement selon le lot de la PR.
- `CRYPT4_RETENTION_DAYS` n'a pas été consulté/modifié dans le code de cette tâche et aucune durée n'est proposée. Cette décision reste exclusivement à Matt.
- QA mobile physique : NON EFFECTUÉE. Aucun appareil mobile physique n'est accessible dans cette session. Une vérification de viewport automatisée ne serait pas une preuve physique; ne pas la présenter comme telle.
- Aucun merge, déploiement, changement de secret, modification de production ou courriel « TERMINÉ — CRYPT4 » effectué.
- Suite exacte : implémenter le sélecteur FR/EN/ES propre à CRYPT4, détection navigateur (sans écraser un choix mémorisé) et persistance; ajouter tests de non-régression pour FR/EN/ES, navigateur et stockage; pousser sur la même branche et recontrôler CI sur le nouveau SHA; faire ensuite la QA sur appareil mobile réel et consigner le modèle/navigateur/viewport et les résultats.
- Statut : NON TERMINÉ. Courriel « TERMINÉ — CRYPT4 » non envoyé.
