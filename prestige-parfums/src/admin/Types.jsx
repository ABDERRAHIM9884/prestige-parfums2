import { FAMILLES } from "../routes";
import { useAdmin } from "./store";
import ListeGestion from "./ListeGestion";

export default function Types() {
  const { types, produits, ajouterType, renommerType, supprimerType } = useAdmin();
  const lignes = types.map((t) => {
    const n = produits.filter((p) => p.type === t.nom).length;
    return {
      cle: t.nom, nom: t.nom, extra: t.famille, nbProduits: n,
      detail: `${t.famille} · ${n === 0 ? "aucun produit" : `${n} produit${n > 1 ? "s" : ""}`}`,
    };
  });
  return (
    <ListeGestion
      titre="Types de produits"
      singulier="type"
      article="un"
      placeholder="Nom du nouveau type (ex : Eau de parfum)"
      champExtra={{ label: "Catégorie du type", options: Object.values(FAMILLES) }}
      lignes={lignes}
      vide={{ titre: "Aucun type", texte: "Ajoutez un type (Eau de parfum, Stick déodorant…) pour l'associer à vos produits." }}
      onAjouter={(nom, famille) => ajouterType({ nom, famille })}
      onRenommer={(ancien, nom, famille) => renommerType(ancien, { nom, famille })}
      onSupprimer={supprimerType}
    />
  );
}
