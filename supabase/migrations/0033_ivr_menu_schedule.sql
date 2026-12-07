-- Horaire propre à un menu vocal (bibliothèque d'horaires, 0031).
-- schedule_id : horaire optionnel. Hors de cet horaire, le menu ne joue pas son accueil et l'appel suit closed_target
--   (null = messagerie de l'entreprise). null = menu toujours actif (comportement actuel).
-- Additif et sans effet tant qu'aucun horaire n'est associé. Si l'horaire est supprimé, le menu redevient toujours actif.
alter table ivr_menus add column schedule_id uuid references business_schedules(id) on delete set null;
alter table ivr_menus add column closed_target jsonb;
