# MIMT — Conception de la synthèse vocale des accueils (AI Voice)

Date : 8 décembre 2026  
Statut : découverte technique et conception uniquement — aucun fournisseur ni budget approuvé, aucun appel réel, aucune génération audio.

## 1. Besoin produit

La spec `MIMT-DASHBOARD-SPEC.md` §7 demande une option « voix IA » pour créer des accueils téléphoniques en français canadien et en anglais canadien, à côté des accueils enregistrés par téléphone ou téléversés.

Ne pas confondre trois produits :
- **AI Receptionist** : conversation interactive en direct via Twilio ConversationRelay et son TTS. Déjà implémentée; ce n'est pas un fichier d'accueil réutilisable.
- **TTS en direct** : `<Say>` transforme du texte en parole au moment de l'appel. Cela permet un prompt parlé, mais ne crée pas un asset MP3/WAV dans la bibliothèque MIMT.
- **Asset vocal généré** : un fournisseur synthétise un fichier audio téléchargeable que MIMT valide, stocke et rattache à un menu IVR comme les autres assets. C'est le besoin de la bibliothèque.

## 2. Faits vérifiés — Twilio

Sources officielles consultées le 8 décembre 2026 :
- https://www.twilio.com/docs/voice/twiml/say
- https://www.twilio.com/docs/voice/twiml/say/text-speech
- https://www.twilio.com/en-us/changelog/elevenlabs-voices-for-say-is-now-public-beta

Constats :
- Twilio `<Say>` effectue une synthèse à l'exécution d'un appel; la documentation précise que le TTS est de la génération en temps réel dans le flux téléphonique.
- La liste de voix publiée comprend plusieurs options `fr-CA`, dont Google Chirp3-HD, Google Neural2, Polly Gabrielle-Neural et Liam-Neural.
- La liste publique consultée ne contient pas de correspondance `en-CA` explicite. Ne pas annoncer une voix anglaise canadienne native sans confirmation fournisseur; comparer une voix `en-US` et un fournisseur alternatif.
- Les voix génératives Twilio sont indiquées en bêta publique et ne sont pas couvertes par le SLA Twilio. Les voix tierces peuvent changer sans préavis.
- Twilio indique que `<Say>` / TTS utilise des fonctions IA/ML et renvoie à son Predictive and Generative AI or ML Features Addendum. Vérifier l'acceptation par le propriétaire avant activation.
- ElevenLabs pour `<Say>` a été annoncé en Public Beta le 9 septembre 2026. C'est une option de voix en temps réel, pas la preuve d'un endpoint de génération d'asset téléchargeable dans la bibliothèque MIMT.

## 3. Architecture proposée (sans engagement fournisseur)

Créer un port d'abstraction côté API, sans dépendance fournisseur dans le PBX :
- `TtsProvider.synthesize({ text, locale, voice, format }) -> audio bytes + metadata`
- Adapter un fournisseur de synthèse de fichiers seulement après approbation et vérification de son API, ses droits commerciaux, sa région de traitement, ses conditions de conservation et ses coûts.
- Stocker le résultat par le dépôt audio tenant-scoped déjà présent dans la PR #147; conserver provider, model, voice, locale, format, durée, taille, hash et auteur.
- Valider le fichier avec les mêmes protections audio que l'upload : format réel, taille, durée maximale, volume, métadonnées et antivirus/scan si disponible.
- Créer l'asset en état pending; après synthèse, validation et écriture du stockage, le passer à ready. En cas d'échec, supprimer les bytes temporaires et garder une erreur non sensible.
- La sélection IVR reste une action explicite de l'administrateur; générer un asset ne doit jamais remplacer automatiquement un accueil actif.
- Garder la lecture via les URLs de capacité signées courtes déjà prévues par #147.

## 4. Garde-fous Loi 25 / sécurité / coût

- Vérifier le droit d'utiliser la voix choisie et la licence commerciale; aucune imitation/clonage d'une personne sans consentement explicite et preuve de droits.
- Afficher clairement que la voix est synthétique; le texte de l'accueil reste sous le contrôle de l'entreprise.
- Avant d'envoyer le texte à un fournisseur, vérifier le consentement et l'information de confidentialité requis, le plan, le budget mensuel et les limites de génération.
- Ne jamais envoyer de secrets, de numéros de carte, de transcriptions ou de données personnelles non nécessaires.
- Quotas par entreprise, limite de caractères, durée maximale, taille maximale, idempotency key, timeout et protection contre les doubles facturations.
- Enregistrer l'usage et le coût par compte, mois, modèle et fonction; prévoir suppression d'assets et rétention.
- Ne pas utiliser une voix générative bêta pour un chemin critique sans fallback déterministe vers l'accueil enregistré.
- Ne pas changer les règles 9-1-1 ni retarder les webhooks d'appel pour attendre une synthèse.

## 5. Tests requis avant activation

- Contrats provider mockés; aucun appel réel fournisseur dans les tests hermétiques.
- Isolation entreprise : un compte ne peut ni lire, ni remplacer, ni supprimer l'asset d'un autre.
- Validation des locales/voix et rejet des combinaisons non supportées.
- Fichier audio malformé, taille/durée dépassée, fournisseur en timeout, réponse vide, double requête, stockage échoué et reprise idempotente.
- Consentement absent/retiré, plan non autorisé et budget épuisé : aucun contenu envoyé au fournisseur.
- Régression de l'IVR : aucun changement d'accueil avant confirmation de l'admin.
- Contrats PostgreSQL et migration additive si une nouvelle table/colonne est nécessaire.

## 6. Décisions du propriétaire requises avant code fournisseur

1. Choisir le mode : (A) TTS dynamique Twilio `<Say>` pour les prompts en appel, (B) vrais fichiers audio synthétisés et stockés, ou les deux.
2. Approuver le fournisseur de fichiers (Twilio seul ne suffit pas à matérialiser un asset avec `<Say>`).
3. Approuver les langues/accents : `fr-CA` obligatoire; confirmer l'option anglaise après écoute comparative, car `en-CA` n'est pas confirmé dans la liste Twilio consultée.
4. Approuver le budget maximal et le prix par génération / minute.
5. Confirmer les conditions de consentement, le traitement/résidence des données et les droits commerciaux de la voix.

## 7. Séquencement

- Étape 0 (faite dans ce document) : séparer TTS live, AI Receptionist et fichier audio réutilisable; vérifier les possibilités Twilio publiées.
- Étape 1 : décision propriétaire sur le mode, fournisseur, langues et budget.
- Étape 2 : implémenter un adapter provider-agnostic, génération asynchrone, validation, stockage et métriques; tests memory + PostgreSQL.
- Étape 3 : UI webphone FR/EN, préécoute, nom de voix/locale, confirmation avant génération et activation.
- Étape 4 : essais sur un compte de test autorisé; aucune génération payante ou activation production sans accord.

## État

Aucun fournisseur choisi, aucun secret demandé, aucun coût engagé, aucun audio généré, aucun appel placé, aucune fusion ni aucun déploiement. Ce document est une proposition technique, pas une décision de Matt.
