import { useAdmin } from "./store";
import ListeGestion from "./ListeGestion";

export default function Marques() {
  const { marques, produits, ajouterMarque, renommerMarque, supprimerMarque } = useAdmin();
  const lignes = marques.map((m) => {
    const n = produits.filter((p) => p.marque === m).length;
    return { cle: m, nom: m, nbProduits: n, detail: n === 0 ? "Aucun produit" : `${n} produit${n > 1 ? "s" : ""}` };
  });
  return (
    <ListeGestion
      titre="Marques"
      singulier="marque"
      article="une"
      placeholder="Nom de la nouvelle marque"
      lignes={lignes}
      vide={{ titre: "Aucune marque", texte: "Ajoutez une marque pour pouvoir l'associer à vos produits." }}
      onAjouter={(nom) => ajouterMarque(nom)}
      onRenommer={(ancien, nom) => renommerMarque(ancien, nom)}
      onSupprimer={supprimerMarque}
    />
  );
}
