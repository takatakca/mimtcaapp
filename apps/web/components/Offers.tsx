import { Icon } from "@/components/Visuals";
import { href, type Lang } from "@/lib/site";

/** Only the new-number picker is public. Keep porting and setup separate from checkout. */
export function Offers({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <ul className="offers" aria-label={fr ? "Préparer votre ligne" : "Plan your line"}>
      <li className="offer" data-reveal="">
        <span className="offer__icon"><Icon name="transfer" /></span>
        <div>
          <p className="offer__tag">{fr ? "En préparation" : "Planned"}</p>
          <h3>{fr ? "Garder votre numéro" : "Keep your number"}</h3>
          <p>
            {fr
              ? "Le transfert de numéro n’est pas encore ouvert. MIMT prévoit de le proposer sans frais. Votre fournisseur actuel peut facturer des frais de résiliation."
              : "Number transfers are not open yet. MIMT plans to offer them at no charge. Your current provider may charge a cancellation fee."}
          </p>
          <p className="offer__small">
            <a href={href(lang, "featPorting")}>{fr ? "Préparer un transfert" : "Prepare for a transfer"}</a>
          </p>
        </div>
      </li>
      <li className="offer offer--launch" data-reveal="">
        <span className="offer__icon"><Icon name="spark" /></span>
        <div>
          <p className="offer__tag">MIMT {fr ? "Affaires" : "Business"}</p>
          <h3>{fr ? "Configurer votre accueil" : "Set up your greeting"}</h3>
          <p>
            {fr
              ? "Précisez le nombre de postes, les langues de votre accueil et vos heures d’ouverture. Demandez une démo et vérifiez les frais de mise en service avant de choisir un forfait."
              : "Tell us how many extensions you need, which languages you use and when you answer calls. Ask for a demo and confirm setup fees before choosing a plan."}
          </p>
          <p className="offer__small">
            <a href={href(lang, "business", "demo")}>{fr ? "Demander une démo" : "Request a demo"}</a>
          </p>
        </div>
      </li>
    </ul>
  );
}
