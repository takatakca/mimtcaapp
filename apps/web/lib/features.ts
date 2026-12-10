// Sales pages, one per MIMT feature that exists today (docs/MIMT-DASHBOARD-SPEC.md §12, chantier 1). French first,
// English pair on every page. Prices come from PLANS; each claim matches the code (apps/api, packages/shared/plans.ts).
// Nothing here names a competitor, promises a discount or describes a feature MIMT does not have.

import { PLANS, formatCad } from "@mimt/shared";
import type { LandingCopy } from "./landing.ts";
import type { Lang } from "./site.ts";

export type FeatureKey = "featAttendant" | "featRingGroups" | "featAiReceptionist" | "featVoicemail" | "featTexting" | "featPorting" | "featRecording";

export const FEATURE_PAGES: readonly FeatureKey[] = ["featAttendant", "featRingGroups", "featAiReceptionist", "featVoicemail", "featTexting", "featPorting", "featRecording"];

/** Guides (lib/guides.ts ids) shown under each feature page. */
export const FEATURE_GUIDES: Record<FeatureKey, string[]> = {
  featAttendant: ["telephonie-ip-pme", "receptionniste-ia", "loi-25"],
  featRingGroups: ["telephonie-ip-pme", "appels-wifi", "loi-25"],
  featAiReceptionist: ["receptionniste-ia", "loi-25", "telephonie-ip-pme"],
  featVoicemail: ["appels-wifi", "loi-25", "numero-virtuel"],
  featTexting: ["arnaques", "numero-virtuel", "telephonie-ip-pme"],
  featPorting: ["transfert", "numero-virtuel", "indicatif-regional"],
  featRecording: ["loi-25", "telephonie-ip-pme", "receptionniste-ia"],
};

export function featureCopy(key: FeatureKey, lang: Lang): LandingCopy {
  const fr = lang === "fr";
  const biz = formatCad(PLANS.business.monthlyPriceCents, lang);
  const pro = formatCad(PLANS.business_pro.monthlyPriceCents, lang);
  const premium = formatCad(PLANS.premium.monthlyPriceCents, lang);
  const lock = formatCad(PLANS.lock.monthlyPriceCents, lang);
  const id = (s: string) => `${key}-${s}`;
  const t = (frText: string, enText: string) => (fr ? frText : enText);

  switch (key) {
    case "featAttendant":
      return {
        eyebrow: t("MIMT Affaires · Standard automatique", "MIMT Business · Auto attendant"),
        h1: t("Standard automatique bilingue pour votre entreprise", "Bilingual auto attendant for your business"),
        lead: t(
          `Un accueil en français d'abord, puis en anglais : « Pour les ventes, faites le 1 ». Inclus dans MIMT Affaires, dès ${biz} par ligne par mois.`,
          `A French-first, then English greeting: "For sales, press 1." Included in MIMT Business, from ${biz} per line per month.`,
        ),
        sections: [
          {
            h2: t("Un menu vocal clair", "A clear phone menu"),
            p: t(
              "Chaque touche mène où vous voulez : un poste, un groupe d'employés, la messagerie vocale ou le réceptionniste IA. Vous changez le menu vous-même dans le portail Affaires, sans technicien.",
              "Each key goes where you want: an extension, a group of employees, voicemail or the AI receptionist. You change the menu yourself in the Business portal, with no technician.",
            ),
          },
          {
            h2: t("Heures d'ouverture et fériés du Québec", "Business hours and Québec holidays"),
            p: t(
              "Le standard suit vos heures et peut fermer automatiquement les jours fériés du Québec, en plus de vos propres fermetures. Hors des heures, les appels vont à la messagerie, au cellulaire de garde ou au réceptionniste IA.",
              "The attendant follows your hours and can close automatically on Québec statutory holidays, on top of your own closures. After hours, calls go to voicemail, the on-call mobile or the AI receptionist.",
            ),
          },
          {
            h2: t("Français d'abord, anglais aussi", "French first, English too"),
            p: t(
              "L'accueil commence en français, comme le veut la Charte de la langue française, puis offre l'anglais. Vous enregistrez vos propres messages ou utilisez la voix de synthèse.",
              "The greeting starts in French, as Québec's Charter of the French language expects, then offers English. You record your own messages or use the synthetic voice.",
            ),
          },
          {
            h2: t("Sans appareil à installer", "No hardware to install"),
            p: t(
              "Vos employés répondent dans l'app MIMT sur leur cellulaire ou dans leur navigateur à app.mimt.ca. Le standard vit chez MIMT : rien à brancher au bureau.",
              "Your staff answer in the MIMT app on their phone or in their browser at app.mimt.ca. The attendant lives at MIMT: nothing to plug in at the office.",
            ),
          },
        ],
        faq: [
          { id: id("plan"), topic: "business", q: t("Quel forfait faut-il?", "Which plan do I need?"), a: t(`MIMT Affaires (${biz} par ligne par mois) ou Affaires Pro (${pro}).`, `MIMT Business (${biz} per line per month) or Business Pro (${pro}).`) },
          { id: id("levels"), topic: "business", q: t("Puis-je changer le menu moi-même?", "Can I change the menu myself?"), a: t("Oui, dans le portail Affaires. Le changement s'applique au prochain appel.", "Yes, in the Business portal. The change applies to the next call.") },
          { id: id("911"), topic: "legal", q: t("Et le 9-1-1?", "What about 9-1-1?"), a: t("Le 9-1-1 n'est jamais bloqué. Chaque employé inscrit l'adresse où il utilise le service.", "9-1-1 is never blocked. Each employee registers the address where they use the service."), link: { route: "e911", label: t("Limites du 9-1-1 par Internet", "9-1-1 over the internet: limits") } },
        ],
        related: ["business", "plans"],
      };

    case "featRingGroups":
      return {
        eyebrow: t("MIMT Affaires · Groupes d'appel", "MIMT Business · Ring groups"),
        h1: t("Groupes d'appel : toute l'équipe sur un seul numéro", "Ring groups: your whole team on one number"),
        lead: t(
          `Un appel fait sonner plusieurs employés en même temps ou l'un après l'autre, sur l'app ou sur leur cellulaire. Inclus dans MIMT Affaires, dès ${biz} par ligne par mois.`,
          `One call rings several employees at once or one after the other, in the app or on their mobile. Included in MIMT Business, from ${biz} per line per month.`,
        ),
        sections: [
          {
            h2: t("Simultané ou à tour de rôle", "All at once or in turn"),
            p: t(
              "En mode simultané, le premier qui répond prend l'appel. En mode séquentiel, MIMT essaie chaque personne dans l'ordre choisi, avec le délai que vous fixez.",
              "In simultaneous mode, the first to answer takes the call. In sequential mode, MIMT tries each person in the order you set, with the delay you choose.",
            ),
          },
          {
            h2: t("Le cellulaire, sans perdre l'appel", "Mobile phones, without losing the call"),
            p: t(
              "Un membre peut recevoir l'appel sur son cellulaire. Il entend d'abord « appuyez sur 1 pour répondre » : sa propre boîte vocale ne prend donc jamais l'appel à la place de l'équipe.",
              "A member can take the call on their mobile. They first hear \"press 1 to answer\", so their own voicemail never takes the call instead of the team.",
            ),
          },
          {
            h2: t("Si personne ne répond", "When nobody answers"),
            p: t(
              "L'appel va à la messagerie du groupe, au réceptionniste IA ou se termine poliment, selon votre choix. Rien ne sonne dans le vide.",
              "The call goes to the group's voicemail, to the AI receptionist or ends politely, as you choose. Nothing rings forever.",
            ),
          },
          {
            h2: t("Disponibilité de chacun", "Everyone's availability"),
            p: t(
              "Chaque employé peut se mettre en « Ne pas déranger » : le groupe le saute et sonne les autres.",
              "Each employee can switch to Do not disturb: the group skips them and rings the others.",
            ),
          },
        ],
        faq: [
          { id: id("plan"), topic: "business", q: t("Quel forfait faut-il?", "Which plan do I need?"), a: t(`MIMT Affaires (${biz} par ligne par mois) ou Affaires Pro (${pro}).`, `MIMT Business (${biz} per line per month) or Business Pro (${pro}).`) },
          { id: id("number"), topic: "business", q: t("Le groupe peut-il avoir son propre numéro?", "Can the group have its own number?"), a: t("Oui. Un numéro de l'entreprise peut mener directement au groupe, ou une touche du standard automatique.", "Yes. One of the business numbers can lead straight to the group, or a key of the auto attendant.") },
          { id: id("mobile"), topic: "business", q: t("Les employés doivent-ils installer l'app?", "Do employees need the app?"), a: t("C'est recommandé, mais un membre peut aussi recevoir les appels du groupe seulement sur son cellulaire.", "It is recommended, but a member can also take the group's calls on their mobile only.") },
        ],
        related: ["business", "useVoip"],
      };

    case "featAiReceptionist":
      return {
        eyebrow: t("MIMT Affaires · Réceptionniste IA", "MIMT Business · AI receptionist"),
        h1: t("Réceptionniste IA qui répond quand vous ne pouvez pas", "An AI receptionist that answers when you can't"),
        lead: t(
          `Le réceptionniste virtuel répond au téléphone, renseigne l'appelant, transfère à une personne ou prend un message. Pour les entreprises MIMT Affaires, dès ${biz} par ligne par mois.`,
          `The virtual receptionist answers the phone, informs the caller, transfers to a person or takes a message. For MIMT Business companies, from ${biz} per line per month.`,
        ),
        sections: [
          {
            h2: t("Transparent dès la première phrase", "Transparent from the first sentence"),
            p: t(
              "Le réceptionniste se présente toujours comme un agent d'intelligence artificielle et précise que la conversation est transcrite. L'appelant peut demander une personne à tout moment.",
              "The receptionist always introduces itself as an artificial intelligence agent and says the conversation is transcribed. The caller can ask for a person at any time.",
            ),
          },
          {
            h2: t("Vos consignes, vos heures", "Your instructions, your hours"),
            p: t(
              "Vous décidez de ce qu'il dit : heures, adresse, services offerts, questions à poser. Vous choisissez aussi quand il répond : toujours, hors des heures ou quand personne ne décroche.",
              "You decide what it says: hours, address, services, questions to ask. You also choose when it answers: always, after hours or when nobody picks up.",
            ),
          },
          {
            h2: t("Un message clair pour vous", "A clear message for you"),
            p: t(
              "Après l'appel, vous recevez le résumé dans l'app MIMT : qui a appelé, pourquoi, et quoi faire ensuite.",
              "After the call, you get the summary in the MIMT app: who called, why, and what to do next.",
            ),
          },
          {
            h2: t("Facultatif et encadré", "Optional and controlled"),
            p: t(
              "L'entreprise accepte les conditions du réceptionniste IA avant de l'activer, et peut l'éteindre en tout temps. Le traitement des renseignements suit la Loi 25.",
              "The business accepts the AI receptionist terms before turning it on, and can turn it off at any time. Personal information is handled under Québec's Law 25.",
            ),
          },
        ],
        faq: [
          { id: id("lang"), topic: "ai", q: t("Parle-t-il français?", "Does it speak French?"), a: t("Oui, en français d'abord, et en anglais si l'appelant le préfère.", "Yes, French first, and English if the caller prefers.") },
          { id: id("human"), topic: "ai", q: t("Peut-il passer l'appel à une personne?", "Can it pass the call to a person?"), a: t("Oui. Il peut transférer l'appel à un poste ou à un groupe, ou prendre un message.", "Yes. It can transfer the call to an extension or a group, or take a message.") },
          { id: id("plan"), topic: "business", q: t("Quel forfait faut-il?", "Which plan do I need?"), a: t(`MIMT Affaires (${biz} par ligne par mois) ou Affaires Pro (${pro}).`, `MIMT Business (${biz} per line per month) or Business Pro (${pro}).`) },
        ],
        related: ["ai", "business"],
      };

    case "featVoicemail":
      return {
        eyebrow: t("Messagerie vocale", "Voicemail"),
        h1: t("Messagerie vocale et transcription", "Voicemail and transcription"),
        lead: t(
          `Lisez vos messages vocaux dans l’app. Transcription incluse dès Premium (${premium} par mois) et dans MIMT Affaires.`,
          `Read voicemail transcripts in the app. Transcription included from Premium (${premium} a month) and in MIMT Business.`,
        ),
        sections: [
          {
            h2: t("Votre propre message d'accueil", "Your own greeting"),
            p: t(
              `Enregistrez votre message dans l'app ou par téléphone. Message personnalisé inclus dès Essentiel (${lock} par mois).`,
              `Record your greeting in the app or by phone. Custom greeting included from Essential (${lock} a month).`,
            ),
          },
          {
            h2: t("Transcription", "Transcription"),
            p: t(
              "Chaque message est transcrit et s'affiche sous l'enregistrement. Avec votre consentement à l'IA, vous recevez aussi un court résumé.",
              "Each message is transcribed and shown under the recording. With your AI consent, you also get a short summary.",
            ),
          },
          {
            h2: t("Partout avec vous", "Everywhere with you"),
            p: t(
              "Accédez à vos messages dans votre navigateur sur app.mimt.ca. Les copies par courriel sont en préparation.",
              "Check your messages in your browser at app.mimt.ca. Email copies are in development.",
            ),
          },
          {
            h2: t("Quand la messagerie prend l'appel", "When voicemail takes the call"),
            p: t(
              "Si vous ne répondez pas après quelques sonneries, si vous êtes en « Ne pas déranger » ou si votre application est hors ligne, l'appelant entend votre message d'accueil et peut laisser un message jusqu'à deux minutes. Vous recevez un avis aussitôt.",
              "If you don't answer after a few rings, if you are on Do not disturb or if your app is offline, the caller hears your greeting and can leave a message of up to two minutes. You get a notification right away.",
            ),
          },
          {
            h2: t("Pour les entreprises", "For businesses"),
            p: t(
              "Avec MIMT Affaires, chaque poste a sa boîte vocale, et un groupe d'appel peut avoir la sienne : le message va à la bonne personne sans qu'on ait à le relayer.",
              "With MIMT Business, each extension has its own voicemail, and a ring group can have one too: the message reaches the right person with no one having to pass it on.",
            ),
          },
        ],
        faq: [
          { id: id("plan"), topic: "mobile", q: t("La transcription est-elle incluse?", "Is transcription included?"), a: t(`Oui dans Premium (${premium} par mois), Affaires et Affaires Pro.`, `Yes in Premium (${premium} a month), Business and Business Pro.`) },
          { id: id("email"), topic: "mobile", q: t("Puis-je recevoir mes messages par courriel?", "Can I get my voicemails by email?"), a: t("Cette option est en préparation. Vous pouvez consulter vos messages dans l’app.", "Email copies are planned. You can check your messages in the app.") },
          { id: id("privacy"), topic: "legal", q: t("Qui peut écouter mes messages?", "Who can listen to my voicemails?"), a: t("Vous seul, dans votre compte. MIMT protège vos renseignements selon la Loi 25.", "Only you, in your account. MIMT protects your information under Québec's Law 25."), link: { route: "privacy", label: t("Politique de confidentialité", "Privacy policy") } },
        ],
        related: ["plans", "webapp"],
      };

    case "featTexting":
      return {
        eyebrow: t("Textos", "Texting"),
        h1: t("Textos d'affaires sur votre numéro MIMT", "Business texting on your MIMT number"),
        lead: t(
          "Textez vos clients avec le même numéro que celui de vos appels, depuis l'app sur votre cellulaire ou depuis votre ordinateur.",
          "Text your customers from the same number you call from, in the app on your phone or from your computer.",
        ),
        sections: [
          {
            h2: t("Un seul numéro pour tout", "One number for everything"),
            p: t(
              "Vos clients voient le numéro de l'entreprise, pas votre cellulaire personnel. Les conversations restent dans l'app MIMT, séparées de votre vie privée.",
              "Customers see the business number, not your personal mobile. Conversations stay in the MIMT app, apart from your private life.",
            ),
          },
          {
            h2: t("Photos et images", "Photos and pictures"),
            p: t(
              `Envoyez et recevez des photos (MMS) dès Premium (${premium} par mois) et dans MIMT Affaires.`,
              `Send and receive photos (MMS) from Premium (${premium} a month) and in MIMT Business.`,
            ),
          },
          {
            h2: t("Sur l'ordinateur aussi", "On the computer too"),
            p: t(
              "À app.mimt.ca, vous répondez aux textos avec un vrai clavier pendant la journée, et sur votre cellulaire le reste du temps.",
              "At app.mimt.ca, you answer texts with a real keyboard during the day, and on your phone the rest of the time.",
            ),
          },
          {
            h2: t("Ce que dit la loi sur les messages commerciaux", "What the law says about commercial messages"),
            p: t(
              "Au Canada, un texto commercial demande le consentement du destinataire, l'identification de l'expéditeur et un moyen simple de se désabonner (Loi canadienne anti-pourriel). Répondre à un client qui vous a écrit est permis; envoyer une promotion à une liste achetée ne l'est pas.",
              "In Canada, a commercial text needs the recipient's consent, the sender's identification and an easy way to unsubscribe (Canada's Anti-Spam Legislation). Replying to a customer who wrote to you is fine; sending a promotion to a purchased list is not.",
            ),
          },
          {
            h2: t("Contre les arnaques", "Against scams"),
            p: t(
              "Les textos douteux peuvent être étiquetés « Spam probable » (avec votre consentement à l'IA), et vous bloquez un numéro en deux gestes.",
              "Suspicious texts can be labelled \"Likely spam\" (with your AI consent), and you block a number in two taps.",
            ),
          },
        ],
        faq: [
          { id: id("same"), topic: "mobile", q: t("Est-ce le même numéro que pour les appels?", "Is it the same number as for calls?"), a: t("Oui. Appels et textos passent par le même numéro MIMT.", "Yes. Calls and texts use the same MIMT number.") },
          { id: id("mms"), topic: "mobile", q: t("Puis-je envoyer des photos?", "Can I send photos?"), a: t(`Oui, dès Premium (${premium} par mois) et dans MIMT Affaires.`, `Yes, from Premium (${premium} a month) and in MIMT Business.`) },
          { id: id("codes"), topic: "mobile", q: t("Puis-je recevoir les codes de ma banque?", "Can I receive my bank's codes?"), a: t("Certaines banques et plateformes refusent d'envoyer leurs codes aux numéros par Internet. Gardez votre numéro principal pour ces comptes.", "Some banks and platforms refuse to send their codes to internet numbers. Keep your main number for those accounts.") },
        ],
        related: ["plans", "webapp"],
      };

    case "featPorting":
      return {
        eyebrow: t("Transfert de numéro", "Number porting"),
        h1: t("Préparer le transfert de votre numéro", "Prepare to transfer your number"),
        lead: t(
          "Le transfert de numéro n’est pas encore ouvert. Le sélecteur propose de nouveaux numéros. Si vous voulez garder le vôtre, laissez votre ligne active.",
          "Number transfers are not open yet. The picker lists new numbers. If you want to keep yours, leave your current line active.",
        ),
        sections: [
          {
            h2: t("Vérifiez votre facture actuelle", "Check your current bill"),
            p: t(
              "Repérez le nom du titulaire, l’adresse de service, le numéro de compte et les lignes visées. Conservez ces renseignements pour la demande. Ne les envoyez pas par le formulaire de contact.",
              "Find the account holder’s name, service address, account number and lines you want to move. Keep them for the application. Do not send them in the contact form.",
            ),
          },
          {
            h2: t("Vérifiez les autres services liés à la ligne", "Check what else uses the line"),
            p: t(
              "Demandez à votre fournisseur actuel comment le transfert toucherait vos autres lignes, votre facture et votre accès Internet. Notez les frais éventuels avant de décider.",
              "Ask your current provider how moving the number would affect other lines, your bill and internet service. Check any charges before you decide.",
            ),
          },
          {
            h2: t("Préparez l’accueil de votre entreprise", "Plan how your business will answer"),
            p: t(
              "Dressez la liste des postes et des groupes qui doivent sonner, puis choisissez qui répondra après les heures d’ouverture. Vérifiez qui peut autoriser le transfert au nom de l’entreprise.",
              "List the extensions and groups that should ring and decide who answers after hours. Check who can authorize the transfer for your business.",
            ),
          },
          {
            h2: t("Attendez la confirmation", "Wait for confirmation"),
            p: t(
              "Lorsque les demandes ouvriront, vérifiez l’admissibilité de votre numéro avant d’autoriser le transfert. Attendez la confirmation du changement et vérifiez vos appels entrants avant de modifier les autres services.",
              "When requests open, check that your number is eligible before authorizing the transfer. Wait for confirmation and check incoming calls before changing any other services.",
            ),
          },
        ],
        faq: [
          { id: id("fee"), topic: "general", q: t("Combien coûtera le transfert?", "What will a transfer cost?"), a: t("MIMT prévoit de proposer le transfert sans frais. Votre fournisseur actuel peut facturer des frais de résiliation.", "MIMT plans to offer transfers at no charge. Your current provider may charge a cancellation fee.") },
          { id: id("delay"), topic: "general", q: t("Combien de temps faut-il prévoir?", "How long will it take?"), a: t("Le délai dépendra du fournisseur et du type de ligne. Attendez une date confirmée avant de planifier le changement.", "Timing will depend on the provider and type of line. Wait for a confirmed date before scheduling the switch.") },
          { id: id("down"), topic: "general", q: t("Dois-je annuler ma ligne?", "Should I cancel my line?"), a: t("Non. Gardez votre ligne active pour conserver votre numéro pendant le transfert.", "No. Keep your line active to retain your number during the transfer.") },
        ],
        related: ["useVirtual", "plans"],
      };

    case "featRecording":
      return {
        eyebrow: t("MIMT Affaires Pro · Enregistrement", "MIMT Business Pro · Recording"),
        h1: t("Enregistrement des appels, avec avis à l'appelant", "Call recording, with notice to the caller"),
        lead: t(
          `Pour la formation, la qualité ou la preuve d'une entente. Désactivé par défaut, inclus dans Affaires Pro (${pro} par ligne par mois).`,
          `For training, quality or proof of an agreement. Off by default, included in Business Pro (${pro} per line per month).`,
        ),
        sections: [
          {
            h2: t("L'appelant est toujours avisé", "The caller is always told"),
            p: t(
              "Quand l'enregistrement est actif, un avis est lu à chaque appelant avant la sonnerie, en français d'abord. Personne n'est enregistré à son insu.",
              "When recording is on, a notice is read to every caller before the phone rings, French first. Nobody is recorded without knowing.",
            ),
          },
          {
            h2: t("Vous choisissez quoi enregistrer", "You choose what to record"),
            p: t(
              "Tous les appels ou seulement certains numéros de l'entreprise. Les administrateurs écoutent et téléchargent les enregistrements dans le portail Affaires.",
              "All calls or only some of the business numbers. Administrators listen to and download recordings in the Business portal.",
            ),
          },
          {
            h2: t("Supprimés à date fixe", "Deleted on a set date"),
            p: t(
              "Chaque enregistrement reçoit une date de suppression : un délai par défaut, ou celui que l'entreprise choisit. Garder moins longtemps, c'est mieux protéger.",
              "Each recording gets a deletion date: a default period, or the one the business chooses. Keeping less for less time protects better.",
            ),
          },
          {
            h2: t("À quoi ça sert, concrètement", "What it is for, in practice"),
            p: t(
              "Former un nouvel employé avec de vrais appels, vérifier ce qui a été convenu avec un client, ou régler un malentendu sur une commande. Pour un usage plus sensible, demandez conseil : certaines professions ont des règles plus strictes sur la confidentialité des conversations.",
              "Training a new employee with real calls, checking what was agreed with a customer, or clearing up a misunderstanding about an order. For more sensitive uses, get advice: some professions have stricter rules on the confidentiality of conversations.",
            ),
          },
        ],
        faq: [
          { id: id("plan"), topic: "business", q: t("Quel forfait faut-il?", "Which plan do I need?"), a: t(`Affaires Pro, à ${pro} par ligne par mois.`, `Business Pro, at ${pro} per line per month.`) },
          { id: id("default"), topic: "legal", q: t("Est-ce actif par défaut?", "Is it on by default?"), a: t("Non. L'enregistrement est désactivé tant que l'entreprise ne l'active pas.", "No. Recording stays off until the business turns it on.") },
          { id: id("law"), topic: "legal", q: t("Est-ce légal au Québec?", "Is it legal in Québec?"), a: t("Avec un avis clair à l'appelant et une raison légitime, oui. MIMT lit l'avis pour vous; vous restez responsable de l'usage des enregistrements.", "With a clear notice to the caller and a legitimate reason, yes. MIMT reads the notice for you; you remain responsible for how recordings are used."), link: { route: "privacy", label: t("Politique de confidentialité", "Privacy policy") } },
        ],
        related: ["business", "useVoip"],
      };
  }
}
