import { Link } from "react-router-dom";
import { MARQUE } from "../data/config";
import { useLangue } from "../i18n";

export default function Header({ nb, recherche, onRecherche, onOuvrirPanier }) {
  const { t } = useLangue();
  return (
    <header className="mx-[3vw] mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[22px] bg-nuit px-4 py-3 text-white shadow-lg shadow-nuit/25 sm:flex-nowrap sm:px-6">
      <Link to="/" className="flex items-center gap-2.5 font-serif text-[1.15rem] font-semibold tracking-wide text-or-clair sm:text-[1.5rem]" lang="fr" dir="ltr">
        <img src="/images/logo-embleme.png" alt="" className="h-9 w-auto sm:h-11" />
        {MARQUE}
      </Link>

      <input
        type="search"
        value={recherche}
        onChange={(e) => onRecherche(e.target.value)}
        placeholder={t("header.recherche")}
        aria-label={t("header.recherche")}
        className="order-last mx-auto w-full min-w-0 flex-1 basis-full rounded-full border-0 bg-white px-4 py-2 text-base text-texte sm:order-none sm:max-w-sm sm:basis-auto sm:text-[.9rem]"
      />

      <button onClick={onOuvrirPanier} aria-label={t("header.panier")} className="relative ms-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-vin sm:ms-0">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 4h2l2.4 11h9.7l2-8H6.2" />
          <circle cx="9" cy="19" r="1.4" />
          <circle cx="17" cy="19" r="1.4" />
        </svg>
        {nb > 0 && (
          <b key={nb} className="absolute -top-1.5 -end-1.5 animate-[bump_.35s_ease-out] motion-reduce:animate-none grid h-5 min-w-5 place-items-center rounded-full bg-or px-1 text-[.7rem] font-medium text-white">{nb}</b>
        )}
      </button>
    </header>
  );
}
