import { PLANS, formatNanp, type MeResponse } from "@mimt/shared";
import { useEffect, useId, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nProvider";

export function NumberReview({ me, value, cancel, confirm }: {
  me: MeResponse;
  value: string;
  cancel: () => void;
  confirm: () => void;
}) {
  const { lang, t } = useI18n();
  const [accepted, setAccepted] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const number = formatNanp(value, lang);
  useEffect(() => { heading.current?.focus(); }, []);
  return (
    <section className="number-review stack" aria-labelledby={id} onKeyDown={(e) => {
      if (e.key === "Escape") cancel();
    }}>
      <h3 id={id} ref={heading} tabIndex={-1}>{t("account.claim.title", { number })}</h3>
      <p>{t("account.claim.details", { plan: PLANS[me.account.plan].name[lang] })}</p>
      <p className="note note--warn" id={id + "-cost"}>{t("account.claim.cost")}</p>
      <label className="check">
        <input type="checkbox" aria-describedby={id + "-cost"} checked={accepted}
          onChange={(event) => setAccepted(event.currentTarget.checked)} />
        <span>{t("account.claim.agree", { number })}</span>
      </label>
      <div className="row row--wrap">
        <button type="button" className="btn btn--ghost" onClick={cancel}>{t("common.cancel")}</button>
        <button type="button" className="btn btn--primary" aria-describedby={id + "-cost"}
          disabled={!accepted} onClick={() => { if (accepted) confirm(); }}>
          {t("account.claim.confirm", { number })}
        </button>
      </div>
    </section>
  );
}
