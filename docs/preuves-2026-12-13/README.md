# MIMT · Dossier de vérification mobile

**[Lire la décision de livraison et les sept conditions](livraison.md)** · [Test de l’inventaire réel depuis les interfaces compilées](transition/README.md). La publication Google Play reste bloquée.

## Vérifier une affirmation

- [Contrôles demandés par Matt](controle.md) · décision par action, preuve et étape encore nécessaire.
- [Disponibilité, essais et versions](production.md) · réponses HTTP datées, tests automatisés, artefacts et vérifications à refaire.
- [Inscription, vérification, attribution, appels, textos et notifications](communications.md) · limites des preuves par client et par transport.
- [Emplacements publicitaires](publicite.md) · format, déclencheur, fréquence, forfaits et récompenses.
- [Google Play](play.md) · [42 autorisations Android](droits.md) · [12 fiches et six canaux de diffusion](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/docs/store/ANDROID-2026-12-13.md).
- [251 tests API](tests.md) · [preuves des correctifs](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/docs/MIMT-CONTROLES-2026-12-13.md) · [PR 194](https://github.com/takatakca/mimtcaapp/pull/194) · [PR 191](https://github.com/takatakca/mimtcaapp/pull/191).

## Écrans et états

Les entrées distinguent les pages des opérations qu’elles déclenchent. Les lignes décrivent les rôles, prérequis, réglages, chargement, contenu absent, erreurs, fonctionnement hors connexion, succès et limites. Ce sont des observations du code et des tests associés. Elles ne constituent pas un essai réel de chaque écran.

- [Mobile](mobile.md) · 116 entrées
- [Portail](portail.md) · 191 entrées et [cinq compléments](attribution.md)
- [Affaires](affaires.md) · 133 entrées
- [Vitrine](vitrine.md) · 333 entrées

## Comparaison des applications canadiennes

[Révision des critères](criteria-changes.md) · 101 précisions et ajustement de la ligne FW119. Les résultats sur téléphone ne confirment pas watchOS.

Le total de **936 critères** comprend les fonctions, limites, prix, observations des interfaces, avis et déclarations des boutiques. Une ligne partielle est un manque. Le statut « dans le code » indique la présence de l’équivalent décrit et requiert encore une preuve d’exploitation. Aucun taux de supériorité ne peut en être déduit.

| Application | Visuels | Critères | Dans le code | Partiels | Manquants | Bloqués |
|---|---|---|---|---|---|---|
| [TextNow](textnow.md) | [38](textnow-images.md) | 188 | 54 | 54 | 44 | 36 |
| [Fongo Mobile](fongo-mobile.md) | [46](fongo-mobile-images.md) | 121 | 29 | 51 | 30 | 11 |
| [Fongo Works](fongo-works.md) | [46](fongo-works-images.md) | 121 | 36 | 38 | 30 | 17 |
| [Phone2](phone2.md) | [41](phone2-images.md) | 160 | 25 | 71 | 42 | 22 |
| [RingCentral RingEX Canada](ringcentral.md) | [33](ringcentral-images.md) | 202 | 51 | 57 | 73 | 21 |
| [textPlus](textplus.md) | [30](textplus-images.md) | 144 | 45 | 39 | 35 | 25 |
| Total | 234 | 936 | 240 | 310 | 254 | 132 |

Les 234 images distinctes (99 Google Play, 135 App Store) ont été identifiées par empreinte SHA-256. Les deux colonnes de liens ci-dessus ouvrent les critères puis le détail de chaque visuel, y compris ses limites de lecture. Le premier index de 93 images est compris dans ce total. Aucun autre fichier image fourni directement dans les messages accessibles. L’inventaire porte sur les éléments effectivement accessibles, sans prétendre recenser les médias non fournis ou invisibles depuis le Canada. Les sources demeurent chez les éditeurs. Un avis n’est pas une mesure de fiabilité. Un prix sans période explicite reste sans période.

### Choix du client

MIMT Gratuit donne un pseudonyme, des messages internes et 120 minutes entre membres sans numéro public. Essentiel à 12,99 $ CA par mois comprend 60 minutes sortantes, 120 entrantes et 150 segments. Premium à 29,99 $ comprend 200 minutes sortantes, 300 entrantes et 400 messages. Les offres Affaires et Pro sont à 34,99 $ et 44,99 $ par ligne et par mois avant taxes. Les offres nationales, lignes, postes et utilisateurs ne sont pas interchangeables.

- **TextNow.** Avantage du concurrent pour le numéro et les volumes publics gratuits financés par la publicité. Correspondance de conception sur le clavier et l’historique. MIMT ajoute le choix par indicatif canadien seul, la lecture du dernier solde par ligne et le diagnostic du téléphone. Le widget, les groupes multimédias et la conférence à trois restent des écarts.
- **Fongo Mobile.** Le numéro canadien et la voix au Canada sont annoncés gratuits. Les textos Canada sur iOS coûtent 2,79 $ CA pour un mois ou 17,99 $ pour un an. Le répondeur visuel existe dans les deux offres. Le regroupement appels et textos par correspondant et par ligne vise à faciliter le suivi. MIMT conserve un désavantage de prix pour un client qui veut seulement un numéro.
- **Fongo Works.** Numéro local et six postes gratuits annoncés, puis Pro à 10 $ CA par compte et par mois jusqu’à quinze postes. Le nouveau raccourci MIMT associe le poste à une entreprise précise. Historique, appels professionnels et répondeur se recoupent. Transfert par annuaire et coût des petites équipes restent à améliorer.
- **Phone2.** Un achat iOS à 19,99 $ CA correspond à un numéro britannique et trois utilisateurs, sans durée indiquée. Il ne permet pas de chiffrer le Canada. Basic Web à 10 $ US par mois ou 84 $ US par an pour deux personnes offre un autre repère. La navigation multiligne est comparable dans le code. La collaboration autour des conversations partagées reste à développer.
- **RingCentral RingEX Canada.** Core à 40 $ CA par utilisateur et par mois, ou 30 $ par mois en annuel. MIMT Affaires coûte 5,01 $ de moins en mensuel pour une ligne et une personne, mais coûte 24,89 $ de plus à l’année. Clavier, sourdine et attente se recoupent. Transfert, vidéo, comptes rendus collaboratifs et continuité entre appareils sont en retrait.
- **textPlus.** L’iPhone propose un numéro canadien, 75 minutes à 2,99 $ CA ou un forfait Premium à 6,99 $ par mois. Le descriptif Play met en avant le numéro américain. MIMT partage le parcours d’indicatif et d’appel Wi-Fi. Groupes, notes vocales et numéro gratuit restent des écarts.

Chaque constat renvoie aux fiches et preuves détaillées de l’application concernée. Le [relevé des fiches et avis](https://github.com/takatakca/mimtcaapp/blob/aab842679edbe46dbbeb60dd3b4916d48de929cc/docs/MIMT-MOBILE-CANADA-2026-12-13.md) retrace la première passe. Ce dossier étend et corrige la comparaison, notamment pour le choix d’indicatif, la conservation du forfait et les postes internes.

Aucun envoi de courriel, paiement, appel d’urgence, changement de compte réel, réinitialisation ni déconnexion. Aucune autre conversation de travail n’a été modifiée.

---

Signé par **OpenAI Codex** · 13 décembre 2026 UTC · [code examiné](https://github.com/takatakca/mimtcaapp/tree/aab842679edbe46dbbeb60dd3b4916d48de929cc).
