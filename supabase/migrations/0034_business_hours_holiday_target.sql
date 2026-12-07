-- Période « fériés et événements spéciaux » avec sa propre destination (MIMT-DASHBOARD-SPEC §4, trois périodes).
-- holiday_target : destination propre aux jours fériés (fermetures personnalisées et fériés du Québec).
--   null = comportement actuel : les fériés suivent closed_target.
-- Additif et sans effet tant qu'aucune destination n'est choisie.
alter table business_hours add column holiday_target jsonb;
