import { Link } from "react-router-dom";
import { PRODUITS } from "../data/config";
import { useLangue } from "../i18n";
import { urlProduit } from "../routes";
import ImageProduit from "./ImageProduit";
import BoutonAjout from "./BoutonAjout";
import Prix from "./Prix";
import Coeur from "./Coeur";

export default function Produits({ liste, filtres, recherche, panier, favoris, onChanger, onFavori }) {
  const { t, champ, formatP } = useLangue();
  const actifs = Object.values(filtres).some(Boolean);
  let titre;
  if (recherche) titre = t("prod.resultats", { q: recherche });
  else if (filtres.promos) titre = t("prod.promos");
  else if (filtres.marque) titre = t("prod.marque", { marque: filtres.marque });
  else if (filtres.famille || filtres.genre) {
    titre = filtres.famille
      ? [t("fam." + filtres.famille), filtres.genre && t("genre." + filtres.genre)].filter(Boolean).join(" · ")
      : t("nav." + filtres.genre);
  } else titre = t("prod.tous");

  return (
    <main id="produits" className="mx-[3vw] mt-10 mb-14 scroll-mt-40">
      <div className="mb-5 flex items-end justify-between">
        <h2 className="text-[2rem] text-vin">{titre}</h2>
        {(actifs || recherche) && (
          <Link to="/" className="text-[.9rem] text-or2 underline">{t("prod.tout")}</Link>
        )}
      </div>

      {liste.length === 0 ? (
        <p className="py-12 text-center text-gris">{t("prod.vide")}</p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] sm:gap-4">
          {liste.map((p) => (
            <article key={p.id} className="flex flex-col rounded-2xl bg-white p-2.5 transition-shadow hover:shadow-lg hover:shadow-vin/10 sm:p-3">
              <div className="relative">
                <Link
                  to={urlProduit(p)}
                  aria-label={t("prod.voir", { nom: champ(p, "nom") })}
                  className="group grid aspect-square w-full place-items-center overflow-hidden rounded-xl bg-[#F8F1F2]"
                >
                  <ImageProduit p={p} />
                </Link>
                <Coeur actif={favoris.includes(p.id)} onClick={() => onFavori(p.id)} className="absolute top-2 end-2" />
              </div>
              <Link to={urlProduit(p)} className="mt-3 block text-center">
                <h3 className="line-clamp-2 min-h-[2.5em] text-[1.05rem] leading-tight sm:text-[1.25rem]">{champ(p, "nom")}</h3>
                <small className="block text-gris"><bdi>{formatP(p)}</bdi></small>
              </Link>
              <div className="my-2 text-center text-[1.25rem] sm:text-[1.5rem]">
                <Prix valeur={p.prix} />
                {p.ancienPrix && <span className="ms-2 text-[.9rem] text-gris line-through">{p.ancienPrix.toLocaleString("fr-FR")}</span>}
              </div>
              <BoutonAjout q={panier[p.id] || 0} onChange={(d) => onChanger(p.id, d)} className="mt-auto" />
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
