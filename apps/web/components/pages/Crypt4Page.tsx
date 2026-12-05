import { PageHero, Shell } from "@/components/Shell";
import { Icon, type IconName } from "@/components/Visuals";
import { CONTACT_EMAIL, href, type Lang } from "@/lib/site";

const capabilities: { icon: IconName; fr: [string, string]; en: [string, string] }[] = [
  {
    icon: "chat",
    fr: ["Messagerie d’équipe", "Le pilote Android prévoit des conversations individuelles et de groupe ainsi que le partage de fichiers chiffrés entre participants."],
    en: ["Team messaging", "The Android pilot plans to support one-to-one and group conversations and encrypted file sharing between participants."],
  },
  {
    icon: "team",
    fr: ["Accès par organisation", "Les invitations, les autorisations et les appareils vérifiés feront partie des essais du pilote."],
    en: ["Organization access", "The pilot will test invitations, access controls and verified devices."],
  },
  {
    icon: "shield",
    fr: ["Gestion des appareils", "L’enrôlement de téléphones d’entreprise et le retrait des accès figurent dans les phases suivantes."],
    en: ["Managed devices", "Enrollment for company phones and access revocation are planned for later phases."],
  },
];

export function Crypt4Page({ lang }: { lang: Lang }) {
  const french = lang === "fr";
  const subject = encodeURIComponent(french ? "Intérêt pour le pilote CRYPT4" : "Interest in the CRYPT4 pilot");
  return (
    <Shell lang={lang} page="crypt4">
      <PageHero
        eyebrow="CRYPT4 · MIMT"
        title={french ? "Communications privées pour les équipes" : "Private communications for teams"}
        lead={french
          ? "MIMT développe CRYPT4 pour les équipes qui souhaitent gérer leurs accès, leurs appareils et leurs conversations dans un même espace."
          : "MIMT is building CRYPT4 for teams that want to manage access, devices and conversations in one workspace."}
      />
      <section className="section" aria-labelledby="crypt4-pilot">
        <div className="container">
          <h2 id="crypt4-pilot">{french ? "Le projet pilote" : "The pilot project"}</h2>
          <p className="lead">{french
            ? "Nous préparons un premier essai sur Android, sur invitation. Les fonctions ci-dessous sont en développement."
            : "We are preparing an invite-only Android pilot. The features below are in development."}</p>
          <ul className="grid grid--3 features">
            {capabilities.map((item) => (
              <li key={item.icon} className="card feature">
                <span className="feature__icon"><Icon name={item.icon} /></span>
                <h3>{item[lang][0]}</h3>
                <p>{item[lang][1]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--tint" aria-labelledby="crypt4-contact">
        <div className="container prose">
          <h2 id="crypt4-contact">{french ? "Participer aux essais" : "Take part in testing"}</h2>
          <p>{french
            ? "Votre organisation souhaite évaluer CRYPT4 ou devenir partenaire? Indiquez la taille de votre équipe et le besoin que vous voulez tester. Utilisez des exemples fictifs si vous décrivez vos échanges."
            : "Does your organization want to evaluate CRYPT4 or become a partner? Tell us your team size and what you want to test. Use fictional examples if you describe your communications."}</p>
          <div className="cta-row">
            <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}?subject=${subject}`}>
              {french ? "Écrire à l’équipe MIMT" : "Email the MIMT team"}
            </a>
            <a className="btn btn--outline" href={href(lang, "privacy")}>{french ? "Confidentialité" : "Privacy"}</a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
