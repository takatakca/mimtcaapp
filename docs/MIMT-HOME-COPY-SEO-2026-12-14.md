# MIMT — correction ciblée du contenu d'accueil et SEO — 14 décembre 2026

## Constat public
La page d'accueil publique https://mimt.ca/ a été lue le 14 décembre 2026. Son titre public est « MIMT | Numéro de téléphone virtuel canadien ». Le texte d'accueil disait que le visiteur pouvait choisir son numéro ci-dessous et qu'il était réservé 10 minutes, sans conditionner cette promesse à la disponibilité. La FAQ précisait séparément de vérifier la disponibilité et le montant dans l'app Web. Les journaux mobile les plus récents disponibles signalaient 14/14 recherches invitées 514/438 en état `unavailable`, ce qui ne prouve ni un inventaire vide ni une disponibilité opérationnelle.

## Correction isolée
Branche `fix/mimt-home-availability-copy-20261214`, créée depuis `main` :
- Accueil FR/EN : le maintien de 10 minutes est désormais explicitement conditionnel à la disponibilité d'un numéro.
- Métadonnées SEO Montréal FR/EN : retrait de « Réservez-le en ligne / Reserve it online », remplacé par une description factuelle des indicatifs et des appels/textos par Wi-Fi/données.
- Tests de régression dans `apps/web/test/site.test.ts` : copie FR/EN conditionnelle et absence de promesse de réservation dans les métadonnées Montréal.

## Portée et limites
Cette correction ne modifie ni l'API, ni l'inventaire, ni la réservation, ni les paiements, ni la base de données. Elle ne touche pas aux branches actives #204, #206, #207, #208 ou #209. PR #207 demeure la correction séparée des cinq pages de ville, du sitemap et des contrôles d'accessibilité; elle reste DRAFT et empilée sur #206. Les contrôles automatiques de #207 ne constituent pas une certification WCAG complète; les tests physiques VoiceOver/TalkBack restent à faire.

Aucun merge ni déploiement n'a été effectué. La vitrine sert actuellement une page HTML lisible, mais les preuves publiques récentes ne certifient pas le SHA de release. Vérifier CI exacte de cette branche puis intégrer selon la procédure normale autorisée; ne pas annoncer le correctif comme LIVE avant une preuve de SHA public.

Aucun email, appel, SMS/OTP, achat, paiement, réservation, secret, reset ou déconnexion.
