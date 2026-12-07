-- Horaire propre à un groupe de sonnerie (MIMT-DASHBOARD-SPEC §5-6): un groupe peut référencer un horaire nommé
-- de la bibliothèque (business_schedules, 0031). Hors horaire, le groupe ne sonne pas et l'appel suit son
-- repli « sans réponse » (overflow, sinon la boîte vocale du groupe). null = comportement actuel (toujours actif).
-- Additif: aucune ligne existante ne change. Supprimer l'horaire remet le groupe à « toujours actif ».

alter table ring_groups
  add column schedule_id uuid references business_schedules(id) on delete set null;
