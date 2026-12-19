import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { PRODUITS, MARQUE } from "../data/config";
import { urlProduit } from "../routes";
import { useLangue } from "../i18n";
import ImageProduit from "./ImageProduit";
import BoutonAjout from "./BoutonAjout";
import Prix from "./Prix";
import Coeur from "./Coeur";
import Garanties from "./Garanties";

export default function ProduitDetail({ id, panier, favoris, onChanger, onFavori, onCommander }) {
  const { t, champ, formatP, fr } = useLangue();
  const p = PRODUITS.find((x) => x.id === id);
  const navigate = useNavigate();
  const location = useLocation();
  const retour = () => (location.key === "default" ? navigate("/") : navigate(-1));
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!p) return;
    const avant = document.title;
    document.title = `${p.nom} – ${MARQUE}`;
    return () => { document.title = avant; };
  }, [p]);
  if (!p) return null;

  const q = panier[p.id] || 0;
  const remise = p.ancienPrix ? Math.round((1 - p.prix / p.ancienPrix) * 100) : 0;
  const similaires = PRODUITS.filter((x) => x.id !== p.id && x.famille === p.famille)
    .sort((a, b) => (b.genre === p.genre) - (a.genre === p.genre))
    .slice(0, 4);

  return (
    <main className="mx-[3vw] mt-6 mb-14">
      <button
        onClick={retour}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-vin/30 bg-white px-4 py-2 text-[.9rem] font-medium text-vin hover:bg-rose"
      >
        <span aria-hidden="true" className="rtl:rotate-180">←</span> {t("detail.retour")}
      </button>

      <div className="mx-auto grid max-w-[1180px] gap-8 rounded-[28px] bg-white p-5 sm:p-8 lg:grid-cols-[520px_1fr]">
        {/* Images */}
        <div className="mx-auto w-full max-w-[520px] lg:mx-0">
          <div className="relative grid aspect-square place-items-center overflow-hidden rounded-2xl bg-[#F8F1F2]">
            <ImageProduit p={p} src={p.images[index]} grand />
            {remise > 0 && (
              <div className="absolute top-3 start-3 grid h-20 w-20 place-items-center rounded-full bg-vin text-center leading-none text-white">
                <span>
                  <b className="font-serif text-[1.7rem] font-semibold" dir="ltr">-{remise}%</b>
                  <small className="block text-[.7rem]">{t("detail.reduction")}</small>
                </span>
              </div>
            )}
            <Coeur actif={favoris.includes(p.id)} onClick={() => onFavori(p.id)} className="absolute top-3 end-3" />
          </div>

          {p.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {p.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setIndex(i)}
                  aria-label={t("detail.photo", { n: i + 1 })}
                  className={`aspect-square overflow-hidden rounded-xl bg-[#F8F1F2] ${i === index ? "ring-2 ring-or" : ""}`}
                >
                  <img src={src} alt="" className="h-full w-full object-contain p-1 mix-blend-multiply" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Infos */}
        <div>
          <p className="text-gris"><bdi>{p.marque} · {fr("genre." + p.genre)}</bdi></p>
          <h1 className="mt-1 text-[clamp(2rem,4vw,2.8rem)] leading-tight text-vin">{champ(p, "nom")}</h1>
          <p className="text-gris"><bdi>{formatP(p)}</bdi></p>

          <div className="mt-4 flex items-baseline gap-3 text-[2.4rem]">
            <Prix valeur={p.prix} />
            {p.ancienPrix && <span className="text-[1.1rem] text-gris line-through">{p.ancienPrix.toLocaleString("fr-FR")}</span>}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-y border-ligne py-5">
            <div className="w-full sm:w-40">
              <BoutonAjout q={q} onChange={(d) => onChanger(p.id, d)} />
            </div>
            <button
              onClick={() => { if (q === 0) onChanger(p.id, 1); onCommander(); }}
              className="w-full rounded-xl bg-vin px-6 py-3 font-medium text-white hover:bg-vin2 sm:w-auto"
            >
              {t("detail.commander")}
            </button>
          </div>


          <p className="mt-6 text-[.9rem] text-gris">
            <b className="font-medium text-texte">{t("detail.type")} :</b> <bdi>{p.type}</bdi><br />
            <b className="font-medium text-texte">{t("detail.categorie")} :</b> <bdi>{fr("fam." + p.famille)}, {fr("genre." + p.genre)}</bdi>
          </p>

          <p className="mt-4 max-w-[60ch] text-gris">{champ(p, "desc")}</p>


          <Garanties />
          <p className="mt-3 text-[.8rem] text-gris">{t("detail.livraison")}</p>
        </div>
      </div>

      {similaires.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-[1.7rem] text-vin">{t("detail.aussi")}</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
            {similaires.map((s) => (
              <Link key={s.id} to={urlProduit(s)} className="rounded-2xl bg-white p-3 text-center">
                <div className="grid aspect-square place-items-center overflow-hidden rounded-xl bg-[#F8F1F2]">
                  <ImageProduit p={s} />
                </div>
                <h3 className="mt-2 text-[1.15rem]">{champ(s, "nom")}</h3>
                <Prix valeur={s.prix} className="text-[1.2rem]" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
