# MIMT — Application mobile native : audit, spécification et feuille de route

*English summary at the end.*

- **Date** : 2026-12-04 · **Auteur** : Taktak (sur ordre de Matt, 2026-12-04 18:07 EST, ajouts 18:28–18:30)
- **Dépôt** : `takatakca/mimtcaapp`, audité à la tête `0749cb43cf50538c16778ff541a30dbecc381c8d`
- **Portée** : l'application mobile native MIMT.CA (iOS/Android) — réelle, native, premium ; pas un habillage Web.
- **Loi du produit (Matt)** : un seul numéro public principal par entreprise ; codes/postes internes ; les appels vivent dans l'application ; **aucun vrai numéro n'est jamais visible** des correspondants (relais masqué, modèle Uber/DoorDash) ; Loi 25 par conception ; bilingue FR/EN, français d'abord.

---

## 1. AUDIT — ce qui existe déjà dans le dépôt (vérifié fichier par fichier)

### 1.1 Le code mobile existe, et il dépasse déjà la « Phase 1 »

`apps/mobile/` est une application **Expo SDK 57 / React Native 0.86.3 / React 19.2 / TypeScript** complète, `@mimt/mobile` v0.1.0 :

| Élément | État vérifié |
|---|---|
| Routage | expo-router : `(onboarding)` (welcome, sign-in, sms, number, address, notice, done), `(tabs)`, `call.tsx` (écran d'appel), `thread/` (conversation SMS), `settings/` (11 écrans), `oauthredirect.tsx` |
| Onglets actuels | Messages, Appels (clavier + récents segmentés), Messagerie vocale, Contacts, Compte — **cette PR ajoute l'onglet Clavier (Dialer) dédié** demandé par Matt |
| Appels natifs | `@twilio/voice-react-native-sdk` 1.8.0 ; `src/services/call.ts` = CallService complet : enregistrement PushKit/CallKit (iOS), FCM + ConnectionService (Android), invites, mute/speaker/hold/DTMF, règle 9-1-1 jamais bloqué |
| SMS | `app/(tabs)/messages.tsx` + `app/thread/` ; client API sur `/v1/conversations` et `/v1/messages` ; pièces jointes via `/v1/media/uploads` |
| Messagerie vocale | onglet dédié ; `/v1/voicemails`, `/v1/voicemail/settings`, accueil enregistré par appel (`/v1/voicemail/greeting/call`) |
| Auth | **TAK Auth** : OAuth 2.0 + PKCE (« Continuer avec TAKATAK », `src/auth/takatak.ts`) — le code est échangé serveur-à-serveur par l'API MIMT (`POST /v1/auth/takatak/exchange`) ; aucun secret client dans l'app. Repli OTP SMS (`/v1/auth/otp/start|verify`). Jetons dans le Keychain/Keystore (expo-secure-store), refresh single-flight |
| Push | `POST /v1/push/register` (jetons natifs APNs/FCM, envoi direct par l'API, pas de relais Expo) pour les messages ; les **appels** arrivent par le push VoIP de Twilio |
| Design | `src/theme.ts` : système sombre premium TAKATAK (navy `#060D1F`, bleu électrique `#1F8BFF`, cyan `#29C3FF`), cibles tactiles 48 px, FR (fr-CA) par défaut + EN, i18n typée avec tests |
| Identifiants | `ca.mimt.app` (iOS bundle id + package Android), schéma `mimt`, `userInterfaceStyle: dark`, modes d'arrière-plan `audio` + `voip`, manifeste de confidentialité iOS complet |
| Builds | `eas.json` : profils development / preview / production (store, autoIncrement), soumission Play (piste interne, brouillon) |
| Achats intégrés | expo-iap 6.1.1 + `POST /v1/billing/iap/verify` ; mode `iap` ou `companion` (App Review 3.1.3(f)) déjà prévu dans `app.config.ts` |
| Publicité | react-native-google-mobile-ads 17.2.0, `src/services/ads.ts` + `src/components/Ads.tsx` — voir §5 |
| Tests | vitest (api, i18n, services) ; `typecheck` = `tsc --noEmit` |

Autres pièces du monorepo utilisées par l'app : `apps/webphone` (téléphone Web — filet de sécurité, **pas** l'app), `apps/dashboard`, `packages/shared` (`@mimt/shared` : plans, tarifs, logique métier partagée), `supabase/` (schéma), `apps/api` (Fastify).

### 1.2 Endpoints : besoin de l'app vs ce que l'API offre

Tous les endpoints consommés par le client mobile (`apps/mobile/src/api/client.ts`) ont leur route dans `apps/api/src/routes/` :

| Besoin app | Endpoint | État |
|---|---|---|
| Jeton d'appel Twilio Voice | `GET /v1/voice/token` (paramètre plateforme ios/android → bon certificat push) | ✅ existe |
| Journal d'appels | `GET /v1/calls` | ✅ |
| SMS/MMS bidirectionnel | `GET /v1/conversations`, `GET/POST /v1/messages`, `POST /v1/media/uploads` | ✅ |
| Messagerie vocale + transcription | `GET /v1/voicemails`, `GET/PUT /v1/voicemail/settings`, `POST /v1/voicemail/greeting`, `…/greeting/call` | ✅ |
| Enregistrement push | `POST /v1/push/register` (+ routes `devices`) | ✅ |
| Auth TAK Auth / OTP / session | `POST /v1/auth/takatak/exchange`, `/v1/auth/otp/start`, `/v1/auth/otp/verify`, `/v1/auth/refresh`, `/v1/auth/logout` | ✅ |
| Numéros | `GET /v1/numbers/available`, `POST /v1/numbers/claim`, routes `numbers`, `numberPicker`, `portIns` | ✅ |
| Entreprise, partenaires, PBX/groupes d'appel | routes `business`, `partners`, `twilioPbx`, `pbx/` ; réglages entreprise dans l'app (`settings/business.tsx`, `forwarding.tsx`, `dnd.tsx`) | ✅ (côté serveur ; admin fine dans le tableau de bord) |
| 9-1-1 | `GET /v1/e911/notice`, `GET/PUT /v1/e911/address`, `POST /v1/e911/acknowledge` | ✅ |
| Blocages, consentements, vie privée | `/v1/blocks`, `/v1/consents`, `GET /v1/me`, `GET /v1/me/export` (export Loi 25) | ✅ |
| Récompenses (pub récompensée) | `POST /v1/rewards/claim`, webhook `GET /webhooks/admob/ssv` | ✅ — voir §5 |
| Contacts | contacts de l'appareil (expo-contacts), **jamais téléversés** (texte de permission iOS l'énonce) | ✅ par conception ; carnet serveur synchronisé = **TODO-API** (optionnel, non requis) |
| Nouveaux types de récompenses (§5.3) | nouvelles valeurs `kind` sur `/v1/rewards/claim` | **TODO-API** |

### 1.3 Ce qui n'est PAS prouvé / pas fait (honnête)

- **Non lancé** (docs/PROJECT_STATUS.md) : tests sur appareils réels et publications magasins non prouvés. Aucun build EAS réel n'est attesté dans le dépôt.
- `TODO(device)` dans `src/services/push.ts` : RÉSOLU en code — service FCM unifié `MimtFirebaseMessagingService` (plugin `withUnifiedFirebaseMessaging`) : un seul `FirebaseMessagingService` déclaré, qui relaie d'abord au SDK Voice (`Voice.handleMessage`, arrangement « out-of-band » de Twilio ; service intégré du SDK désactivé par son interrupteur de ressource) et hérite d'expo-notifications pour le reste. La vérification sur appareil réel reste au §1.3 (tests de lancement), comme tous les comportements natifs.
- `TODO(brand)` dans `src/services/call.ts` : RÉSOLU — `callKitIconTemplateImageData: "CallKitIcon"` ; le plugin `withCallKitIcon` dépose la marque monochrome du dépôt (`assets/adaptive-icon-monochrome.png`) dans le catalogue d'actifs iOS sous ce nom à chaque prebuild. Un logo officiel pourra remplacer le PNG source sans changement de code.
- `TODO(launch)` dans `src/services/ads.ts` : identifiants d'unités publicitaires réels via env EAS, après l'ÉFVP (PIA) Google au titre de la Loi 25.
- Variables de build absentes : `EAS_PROJECT_ID` (vide dans `.env.example`), `google-services.json` (Firebase), clé de compte de service Play (`play-service-account.json`), certificats push Twilio (APNs VoIP + FCM) — voir §7, gestes du propriétaire.
- Côté API : le redéploiement de `api.mimt.ca` sur la tête actuelle de `main` reste à confirmer en production (le corps de la PR nº 111 décrit la marche : case Coolify « Include Source Commit in Build » + redéploiement + `/readyz build.commit` = tête). L'app ne vaut que par l'API qu'elle consomme.

---

## 2. Choix technologique — natif, et pourquoi

**React Native + Expo (prébuild / dev client) + Twilio Voice React Native SDK** — c'est le choix déjà engagé dans le dépôt, et c'est le bon :

- Les appels entrants exigent **PushKit + CallKit (iOS)** et **FCM + ConnectionService (Android)** : impossible en WebView/Capacitor habillé ; le SDK Twilio Voice RN est le chemin supporté par Twilio.
- Expo donne EAS Build/Submit, les config plugins, et un seul code TypeScript partagé avec `@mimt/shared` (mêmes règles métier que le Web et l'API — aucune dérive).
- Le téléphone Web (`apps/webphone`) reste le repli navigateur ; il ne remplace pas l'app.

---

## 3. Positionnement — battre les références

### 3.1 Tableau comparatif (faits vérifiés le 2026-12-04 pour Fongo Works ; constats internes pour Phone2)

| Capacité | TextNow | Fongo (perso) | **Fongo Works** | TextPlus | Line2 | Phone2 | **MIMT** |
|---|---|---|---|---|---|---|---|
| Numéro d'affaires canadien | partiel (US d'abord) | perso seulement | ✅ gratuit | perso d'abord | ✅ | ✅ | ✅ |
| Réceptionniste automatique | ❌ | ❌ | ✅ incluse | ❌ | ✅ | basique | ✅ |
| Postes / extensions | ❌ | ❌ | ✅ (6 gratuit ; 15 Pro) | ❌ | ✅ | ❌ | ✅ codes internes |
| Groupes d'appel (hunt groups) | ❌ | ❌ | ✅ Pro seulement | ❌ | partiel | ❌ | ✅ |
| **SMS/MMS d'affaires bidirectionnel dans l'app** | ✅ perso | ❌ | ⚠️ voir §3.2 | ✅ perso | ✅ | limité | ✅ |
| **Réceptionniste IA** | ❌ | ❌ | ❌ (non vendu) | ❌ | ❌ | ❌ | ✅ |
| **Relais masqué + codes internes (aucun vrai numéro visible)** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ loi du produit |
| **Multi-entreprises sous une seule identité (TAK Auth)** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Minutes gagnées par pub vidéo récompensée | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ §5 |
| Modèle crédits/minute (partenaires : 2 crédits/min) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Loi 25 par conception (consentements, export, effacement dans l'app) | ❌ | partiel | partiel | ❌ | ❌ | ❌ | ✅ |
| FR d'abord, bilingue FR/EN | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ✅ |
| Prix d'entrée | gratuit (pub) | gratuit (pub) | 0 $ ; Pro 10 $/mois **par compte** | gratuit (pub) | par utilisateur | forfait de base | 0 $ (pub) ; Essentiel 12,99 $ ; Premium 29,99 $ ; Affaires 34,99 $/ligne |

### 3.2 Fongo Works — le rival direct, en détail (vérifié sur fongo.com le 2026-12-04)

Sources officielles consultées le 2026-12-04 : page Features de Fongo Works (`fongo.com/services/fongo-works/features/`) et page d'assistance « Fongo Works Pro Features » (`support.fongo.com`).

**Ce que Fongo Works offre aujourd'hui**
- **Gratuit (0 $)** : un vrai numéro d'affaires canadien (ou portage), réceptionniste automatisée personnalisée, messagerie vocale vers courriel, appels entrants illimités, appels partout au Canada, conférence, fax-vers-courriel ; jusqu'à **6 membres** au lancement.
- **Pro : 10 $/mois par compte** (pas par poste) : jusqu'à **15 postes inclus** (davantage sur demande, sans frais selon leur FAQ) ; débloque appels vers les É.-U., **SMS transférés au courriel**, groupes d'appel (hunt groups), journaux d'appels, fax, afficheur personnalisé, suppression des pubs, application de bureau (macOS/ChromeOS), accueil téléversable, musique de transfert améliorée.
- **Extras à la carte** : numéro local additionnel 2,50 $/mois ; numéro É.-U. 3,50 $/mois ; sans-frais 2,50 $/mois + 2 ¢/min ; numéro vanité 55 $ + 2,50 $/mois.
- Applications compagnons mobile et bureau ; l'app mobile distingue appels perso/pro, afficheur au choix, messagerie interne entre membres, historique, conférence, messagerie vocale.

**Où Fongo Works égale MIMT** : réceptionniste automatique, postes/extensions, groupes d'appel (chez eux : Pro seulement ; chez MIMT : inclus au modèle Affaires), messagerie vocale vers courriel, numéro canadien gratuit d'entrée, bilinguisme canadien.

**Où MIMT le bat**
1. **Vrais textos d'affaires** : chez Fongo Works, le texto gratuit est limité **entre postes**, et le Pro **transfère les SMS au courriel** — ce n'est pas une messagerie SMS/MMS bidirectionnelle complète dans l'app. MIMT : conversations SMS/MMS natives complètes (`/v1/conversations`, `/v1/messages`, MMS par `/v1/media/uploads`).
2. **Réceptionniste IA** : Fongo Works n'en vend pas (leur réceptionniste est un menu à touches). MIMT a ses modules IA côté API (`routes/ai`, `twilioAi`) et l'écran `settings/ai.tsx`.
3. **Relais masqué + codes internes** : le correspondant ne voit jamais qu'un numéro public d'entreprise et un code ; aucun numéro personnel ou réel n'apparaît — par conception (paramètres sortants par entreprise, `src/lib/business`). Fongo expose les numéros de ses membres.
4. **Multi-entreprises sous TAK Auth** : une seule identité TAKATAK, plusieurs entreprises et lignes ; Fongo Works = un compte par système.
5. **Modèle crédits/minute + minutes gagnées** : portefeuille de crédits (partenaires à 2 crédits/min, ex. BesoinAvocat en production) et minutes gagnées par pub vidéo récompensée (§5) — aucun équivalent chez Fongo.
6. **Loi 25 par conception** : consentements granulaires dans l'app (`/v1/consents`), export de données (`/v1/me/export`), pubs non personnalisées par défaut ; pensé pour le Québec d'abord, en français d'abord.

**Leur force à respecter** : le prix Pro à 10 $/mois par compte est agressif. La réponse MIMT n'est pas le prix facial, c'est l'étendue : textos complets, IA, masquage, multi-entreprises, et le gratuit financé par la pub avec minutes gagnées.

---

## 4. Architecture

```
┌─────────────┐   OAuth2+PKCE (TAK Auth)   ┌──────────────┐
│  App MIMT   │ ─────────────────────────▶ │  TAKATAK     │
│  (Expo RN)  │   code échangé serveur↔serveur │  (émetteur) │
│             │ ─────────────────────────▶ │  API MIMT    │──▶ Twilio (voix, SMS, numéros)
│  CallKit /  │   REST /v1 (Bearer, refresh)│  Fastify     │──▶ Webhooks Twilio voix/SMS
│  FCM        │ ◀───────────────────────── │  api.mimt.ca │──▶ SSV AdMob (récompenses)
└─────────────┘   push VoIP Twilio (appels) └──────────────┘──▶ Base partenaires/entreprises
                  push natif API (messages)        │
                                                   └──▶ PBX : groupes d'appel, codes internes, relais masqué
```

- **Appels** : Twilio Voice RN SDK ; jeton court `GET /v1/voice/token?platform=ios|android` ; entrants par PushKit/CallKit (iOS) et FCM/ConnectionService (Android) ; écran d'appel natif `app/call.tsx`.
- **SMS/MMS** : API Twilio Messaging via les routes `twilioSms`/`messages` ; conversations et fils dans l'app.
- **Messagerie vocale** : routes `voicemails` + réglages + accueil ; transcription côté serveur (modules `ai/` de l'API).
- **Relais masqué** : un DID public par entreprise ; les appels sortants portent l'afficheur de l'entreprise (`outboundParams`, `src/lib/business`) ; les codes internes routent via le PBX sans exposer de numéro réel ; jamais de 9-1-1 sur un sans-frais comme afficheur (règle déjà codée côté API).
- **Push** : appels = push VoIP Twilio ; messages = jetons natifs enregistrés à `POST /v1/push/register`, envoi direct par l'API.
- **Vie privée (Loi 25)** : consentements par catégorie, export/effacement, contacts jamais téléversés, pubs non personnalisées par défaut (§5.4).

---

## 5. Monétisation (modèle confirmé par Matt, 2026-12-04 18:29–18:30)

### 5.1 Paliers (prix publics mimt.ca)

| Palier | Prix | Pubs | Inclus |
|---|---|---|---|
| Mobile Gratuit | 0 $ | **Oui — 100 % financé par la pub** | numéro, appels/textos de base, minutes gagnées (§5.2) |
| Essentiel | 12,99 $/mois | Non | minutes incluses |
| Premium | 29,99 $/mois | Non | minutes incluses, fonctions avancées |
| Affaires | 34,99 $/ligne/mois | Non | lignes d'entreprise, postes, groupes d'appel, réceptionniste IA |

Le drapeau `no_ads` existe déjà par forfait dans `@mimt/shared` (`adFreeFor`) : un compte payant ne charge **jamais** de pub (`adsEnabledFor` dans `src/services/ads.ts`), plus l'option « Sans pub » à la carte.

### 5.2 Pub vidéo récompensée → minutes (mécanique principale d
...[truncated 11099 chars]