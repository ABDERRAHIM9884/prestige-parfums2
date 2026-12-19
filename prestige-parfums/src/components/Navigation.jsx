import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { WHATSAPP, MARQUE, FAMILLES_PAR_GENRE } from "../data/config";
import { useLangue } from "../i18n";
import { urlGenre, urlMarque, URL_PROMOS } from "../routes";

const ITEMS = ["accueil", "Femme", "Homme", "Mixte", "Marques", "Promos", "apropos"];
const AVEC_MENU = ["Femme", "Homme", "Marques"];
const LIENS = { accueil: "/", Mixte: urlGenre("Mixte"), Promos: URL_PROMOS };
const ACTIF = { "": "accueil", femme: "Femme", homme: "Homme", mixte: "Mixte", marque: "Marques", promotions: "Promos" };

function Puce({ to, fort, onClick, children }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-[.88rem] transition-colors ${
        fort ? "border-or bg-or text-nuit hover:bg-or-clair" : "border-or/40 text-[#E6D6CF] hover:bg-or hover:text-nuit"
      }`}
    >
      {children}
    </Link>
  );
}

export default function Navigation({ marques }) {
  const { t } = useLangue();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(null); // "Femme" | "Homme" | "Marques" | null
  const ref = useRef(null);
  const actif = ACTIF[pathname.split("/")[1] || ""] || "";

  useEffect(() => {
    setMenu(null);
  }, [pathname]);
  useEffect(() => {
    if (!menu) return;
    const clic = (e) => ref.current && !ref.current.contains(e.target) && setMenu(null);
    const touche = (e) => e.key === "Escape" && setMenu(null);
    document.addEventListener("mousedown", clic);
    document.addEventListener("keydown", touche);
    return () => {
      document.removeEventListener("mousedown", clic);
      document.removeEventListener("keydown", touche);
    };
  }, [menu]);

  const contact = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t("nav.waMsg", { marque: MARQUE }));
  const classe = (id) =>
    `flex items-center gap-1.5 border-b py-1.5 text-[.72rem] tracking-[.18em] uppercase transition-colors rtl:text-[.85rem] rtl:tracking-normal ${
      actif === id || menu === id ? "border-or text-or-clair" : "border-transparent text-[#E6D6CF] hover:text-or-clair"
    }`;

  return (
    <div ref={ref} className="relative mx-[3vw] mt-2">
      <nav
        aria-label={t("nav.aria")}
        className="flex items-center justify-between gap-4 rounded-[18px] border border-or/30 bg-nuit/95 px-4 py-2 text-white shadow-lg shadow-nuit/20 backdrop-blur sm:px-6"
      >
        <ul className="flex min-w-0 gap-5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] sm:gap-7">
          {ITEMS.map((id) => (
            <li key={id}>
              {AVEC_MENU.includes(id) ? (
                <button
                  onClick={() => setMenu((m) => (m === id ? null : id))}
                  aria-haspopup="true"
                  aria-expanded={menu === id}
                  className={classe(id)}
                >
                  {t("nav." + id)}
                  <svg viewBox="0 0 24 24" className={`h-3 w-3 transition-transform ${menu === id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              ) : id === "apropos" ? (
                <button onClick={() => document.getElementById("apropos")?.scrollIntoView({ behavior: "smooth" })} className={classe(id)}>
                  {t("nav." + id)}
                </button>
              ) : (
                <Link to={LIENS[id]} aria-current={actif === id ? "page" : undefined} className={classe(id)}>
                  {t("nav." + id)}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <a
          href={contact}
          target="_blank"
          rel="noopener"
          className="shrink-0 rounded-full bg-ivoire px-4 py-2 text-[.7rem] font-medium tracking-[.16em] text-nuit uppercase hover:bg-or-clair sm:px-5 rtl:text-[.82rem] rtl:tracking-normal"
        >
          <span className="sm:hidden">{t("nav.contact")}</span>
          <span className="hidden sm:inline">{t("nav.contacter")}</span>
        </a>
      </nav>

      {menu && (
        <div className="absolute inset-x-0 top-full z-10 mt-2 flex flex-wrap items-center gap-2 rounded-[18px] border border-or/30 bg-nuit p-4 shadow-xl shadow-nuit/30">
          {menu === "Marques" ? (
            marques.map((m) => (
              <Puce key={m.nom} to={urlMarque(m.nom)}>{m.label}</Puce>
            ))
          ) : (
            <>
              <Puce fort to={urlGenre(menu)}>{t("nav.voirTout")}</Puce>
              {(FAMILLES_PAR_GENRE[menu] || []).map((f) => (
                <Puce key={f} to={urlGenre(menu, f)}>{t("fam." + f)}</Puce>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
