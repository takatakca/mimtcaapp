# C-10 · Suivi d’une activation après paiement

**Partiellement implémenté, sans preuve en production.** Vérification du 13 décembre 2026 sur une copie locale de `947474b`. Le correctif `resume.patch` ne touche que le portail web.

À partir de `/numero`, une réservation déjà au stade `checkout` renvoie vers `/billing/success` sans rouvrir le paiement. Le portail vérifie que le profil relu correspond à la personne et au compte connectés. Il affiche si le service de sécurité confirme un téléphone vérifié. En l’absence de confirmation, il propose une nouvelle lecture sans envoi de code. L’état du paiement demeure inconnu. La page des clés d’accès propose un retour au suivi. L’activation exige la conversion de la réservation et la présence du même numéro dans le profil.

**Blocage restant.** Le service public de réservation renseigne l’étape du parcours, sans attester le paiement ni le compte payeur. La valeur absente de `stepUpPhone` peut aussi signaler un service indisponible. Les paramètres de sécurité gèrent les clés d’accès et ne lient pas un téléphone. La validation d’un code de connexion peut sélectionner un autre compte. La reprise `POST /v1/numbers/provision/resume` peut commander une ligne. Le suivi n’appelle donc ni cette opération ni une connexion par code. Il manque une preuve de paiement liée à la réservation et au titulaire, une vérification limitée à ce compte et une reprise explicite qui empêche toute double commande côté serveur.

**Contrôles locaux.** 45 tests simulés réussis dans quatre fichiers, dont 15 nouveaux. Le contrôle TypeScript et l’application à blanc du correctif ont réussi. Aucun paiement, envoi de code, courriel, changement de compte ou service réel sollicité.

Sources consultées dans `apps/api/src` — `routes/numberPicker.ts`, `routes/billing.ts`, `routes/security.ts`, `routes/auth.ts`, `routes/numbers.ts` et `services/numberProvisioning.ts`.

Signé le 13 décembre 2026 par Codex, volet portail MIMT.
