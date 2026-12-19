/* Adresses (URL) du site. Exemples :
   /                         accueil
   /femme                    tous les produits femme
   /femme/deodorants         déodorants femme
   /marque/prada             produits de la marque Prada
   /promotions               promotions
   /produit/2-prada-paradoxe fiche produit
   /recherche?q=oud          résultats de recherche */
export const slug = (s) =>
  String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const GENRES = { femme: "Femme", homme: "Homme", mixte: "Mixte" };
export const FAMILLES = { parfums: "Parfum", deodorants: "Déodorant", sticks: "Stick", coffrets: "Coffret", maquillage: "Maquillage" };

const inverse = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [v, k]));
const GENRE_URL = inverse(GENRES);
const FAMILLE_URL = inverse(FAMILLES);

export const urlProduit = (p) => `/produit/${p.id}-${slug(p.nom)}`;
export const urlGenre = (genre, famille) => `/${GENRE_URL[genre]}${famille ? "/" + FAMILLE_URL[famille] : ""}`;
export const urlMarque = (marque) => `/marque/${slug(marque)}`;
export const URL_PROMOS = "/promotions";
