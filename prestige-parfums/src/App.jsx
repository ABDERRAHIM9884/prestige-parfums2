import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { PRODUITS, FAMILLES_PAR_GENRE } from "./data/config";
import { useLangue } from "./i18n";
import { FAMILLES, GENRES, slug } from "./routes";
import BarreHaute from "./components/BarreHaute";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Produits from "./components/Produits";
import ProduitDetail from "./components/ProduitDetail";
import Confiance from "./components/Confiance";
import Footer from "./components/Footer";
import Panier from "./components/Panier";
import Commande from "./components/Commande";

function lire(cle, defaut) {
  try {
    return JSON.parse(localStorage.getItem(cle) || defaut);
  } catch {
    return JSON.parse(defaut);
  }
}

function RetourEnHaut() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

function PageIntrouvable() {
  const { t } = useLangue();
  return (
    <main className="mx-[3vw] my-20 text-center">
      <h1 className="text-[2.4rem] text-vin">{t("nf.titre")}</h1>
      <p className="mt-2 text-gris">{t("nf.texte")}</p>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-or px-7 py-3 font-medium text-nuit hover:bg-or-clair">
        {t("nf.retour")}
      </Link>
    </main>
  );
}

/* Liste filtrée : l'adresse (URL) décide des filtres */
function Liste({ panier, favoris, onChanger, onFavori }) {
  const { genre, famille, marque } = useParams();
  const { pathname, search } = useLocation();
  const recherche = new URLSearchParams(search).get("q") || "";
  const filtres = { genre: null, famille: null, marque: null, promos: false };
  let valide = true;

  if (pathname === "/promotions") filtres.promos = true;
  else if (pathname === "/recherche") { /* pas de filtre, seulement le texte */ }
  else if (marque !== undefined) {
    filtres.marque = [...new Set(PRODUITS.map((p) => p.marque))].find((m) => slug(m) === marque) || null;
    valide = !!filtres.marque;
  } else {
    filtres.genre = GENRES[genre] || null;
    valide = !!filtres.genre;
    if (valide && famille) {
      filtres.famille = FAMILLES[famille] || null;
      const autorisees = FAMILLES_PAR_GENRE[filtres.genre] || Object.values(FAMILLES);
      valide = !!filtres.famille && autorisees.includes(filtres.famille);
    }
  }
  if (!valide) return <PageIntrouvable />;

  const q = recherche.trim().toLowerCase();
  const liste = PRODUITS.filter(
    (p) =>
      (!filtres.genre || p.genre === filtres.genre) &&
      (!filtres.famille || p.famille === filtres.famille) &&
      (!filtres.marque || p.marque === filtres.marque) &&
      (!filtres.promos || p.ancienPrix) &&
      p.nom.toLowerCase().includes(q)
  );
  return <Produits liste={liste} filtres={filtres} recherche={recherche} panier={panier} favoris={favoris} onChanger={onChanger} onFavori={onFavori} />;
}

function PageProduit(props) {
  const { slug: param } = useParams();
  const id = parseInt(param, 10);
  if (!PRODUITS.some((p) => p.id === id)) return <PageIntrouvable />;
  return <ProduitDetail key={id} id={id} {...props} />;
}

export default function App() {
  const { champ } = useLangue();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [panier, setPanier] = useState(() => lire("panier", "{}"));
  const [favoris, setFavoris] = useState(() => lire("favoris", "[]"));
  const [panierOuvert, setPanierOuvert] = useState(false);
  const [commandeOuverte, setCommandeOuverte] = useState(false);

  useEffect(() => {
    try { localStorage.setItem("panier", JSON.stringify(panier)); } catch {}
  }, [panier]);
  useEffect(() => {
    try { localStorage.setItem("favoris", JSON.stringify(favoris)); } catch {}
  }, [favoris]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !commandeOuverte && setPanierOuvert(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandeOuverte]);
  useEffect(() => {
    document.body.style.overflow = panierOuvert || commandeOuverte ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [panierOuvert, commandeOuverte]);

  const items = Object.keys(panier)
    .map((id) => ({ p: PRODUITS.find((x) => x.id == id), q: panier[id] }))
    .filter((i) => i.p);
  const total = items.reduce((s, i) => s + i.p.prix * i.q, 0);
  const nb = items.reduce((s, i) => s + i.q, 0);

  // Une entrée par marque, dans l'ordre des produits
  const marques = [...new Set(PRODUITS.map((p) => p.marque))].map((m) => ({
    nom: m,
    label: champ(PRODUITS.find((p) => p.marque === m), "marque"),
  }));

  const changer = (id, d) => {
    setPanier((p) => {
      const n = { ...p, [id]: (p[id] || 0) + d };
      if (n[id] <= 0) delete n[id];
      return n;
    });
  };
  const favori = (id) => setFavoris((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const commander = () => { setPanierOuvert(false); setCommandeOuverte(true); };

  // La recherche vit dans l'adresse : /recherche?q=oud
  const recherche = pathname === "/recherche" ? new URLSearchParams(search).get("q") || "" : "";
  const rechercher = (v) => navigate(v ? `/recherche?q=${encodeURIComponent(v)}` : "/", { replace: pathname === "/recherche" });

  const commun = { panier, favoris, onChanger: changer, onFavori: favori };

  return (
    <>
      <RetourEnHaut />
      <BarreHaute />
      <div className="sticky top-3 z-5">
        <Header nb={nb} recherche={recherche} onRecherche={rechercher} onOuvrirPanier={() => setPanierOuvert(true)} />
        <Navigation marques={marques} />
      </div>

      <Routes>
        <Route path="/" element={<><Hero /><Produits liste={PRODUITS} filtres={{ genre: null, famille: null, marque: null, promos: false }} recherche="" {...commun} /></>} />
        <Route path="/produit/:slug" element={<PageProduit {...commun} onCommander={commander} />} />
        <Route path="/promotions" element={<Liste {...commun} />} />
        <Route path="/recherche" element={<Liste {...commun} />} />
        <Route path="/marque/:marque" element={<Liste {...commun} />} />
        <Route path="/:genre" element={<Liste {...commun} />} />
        <Route path="/:genre/:famille" element={<Liste {...commun} />} />
        <Route path="*" element={<PageIntrouvable />} />
      </Routes>

      <Confiance />
      <Footer />

      <Panier ouvert={panierOuvert} items={items} total={total} onFermer={() => setPanierOuvert(false)} onChanger={changer} onCommander={commander} />
      <Commande ouvert={commandeOuverte} items={items} total={total} onFermer={() => setCommandeOuverte(false)} onTerminee={() => setPanier({})} />
    </>
  );
}
