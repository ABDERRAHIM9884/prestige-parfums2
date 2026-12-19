import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { PRODUITS } from "../data/config";
import { COMMANDES_DEMO } from "./demo";

/* Données de l'admin, gardées dans le navigateur (localStorage) tant qu'il n'y a pas de base de données.
   Quand le backend sera prêt : remplacez le corps des fonctions (ajouterProduit, changerStatut...)
   par des appels API, puis mettez à jour l'état avec la réponse. Les pages n'ont rien à changer. */

export const STATUTS = {
  nouvelle: { label: "Nouvelle", classe: "bg-or/20 text-or2" },
  en_attente: { label: "En attente", classe: "bg-[#fbeccb] text-[#7a5200]" },
  confirmee: { label: "Confirmée", classe: "bg-[#dfeaf8] text-[#1f4f8a]" },
  expediee: { label: "Expédiée", classe: "bg-[#e9e2f6] text-[#563a96]" },
  livree: { label: "Livrée", classe: "bg-[#dcf0e0] text-[#25643a]" },
  annulee: { label: "Annulée", classe: "bg-[#f7dedb] text-erreur" },
};

const CLE = "admin_donnees";
const Ctx = createContext(null);
export const useAdmin = () => useContext(Ctx);

const propre = (p) => {
  const { format, ...reste } = p; // "format" est recalculé à la lecture
  return reste;
};

function donneesInitiales() {
  const produits = PRODUITS.map(propre);
  const marques = [...new Set(produits.map((p) => p.marque))];
  const types = [];
  produits.forEach((p) => {
    if (!types.some((t) => t.nom === p.type)) types.push({ nom: p.type, famille: p.famille });
  });
  return { produits, marques, types, commandes: COMMANDES_DEMO };
}

function charger() {
  try {
    const s = JSON.parse(localStorage.getItem(CLE) || "null");
    if (s && s.produits && s.marques && s.types && s.commandes) return s;
  } catch {}
  return donneesInitiales();
}

/* Les commandes passées sur le site sont gardées dans localStorage["commandes"] (voir src/commande.js) */
function commandesDuSite(deja) {
  try {
    const brut = JSON.parse(localStorage.getItem("commandes") || "[]");
    return brut.filter((c) => c && c.num && !deja.some((x) => x.num === c.num)).map((c) => ({ ...c, statut: "nouvelle" }));
  } catch {
    return [];
  }
}

export function AdminProvider({ children }) {
  const [d, setD] = useState(() => {
    const base = charger();
    return { ...base, commandes: [...commandesDuSite(base.commandes), ...base.commandes] };
  });

  useEffect(() => {
    try { localStorage.setItem(CLE, JSON.stringify(d)); } catch { /* photos trop lourdes : on ignore */ }
  }, [d]);

  const synchroniser = useCallback(() => {
    setD((x) => {
      const neuves = commandesDuSite(x.commandes);
      return neuves.length ? { ...x, commandes: [...neuves, ...x.commandes] } : x;
    });
  }, []);

  useEffect(() => {
    window.addEventListener("focus", synchroniser);
    return () => window.removeEventListener("focus", synchroniser);
  }, [synchroniser]);

  const actions = useMemo(() => ({
    synchroniser,
    changerStatut: (num, statut) =>
      setD((x) => ({ ...x, commandes: x.commandes.map((c) => (c.num === num ? { ...c, statut } : c)) })),

    ajouterProduit: (p) =>
      setD((x) => {
        const id = Math.max(0, ...x.produits.map((q) => q.id)) + 1;
        const ref = "PP-" + String(id).padStart(3, "0");
        return { ...x, produits: [{ ...p, id, ref }, ...x.produits] };
      }),
    modifierProduit: (id, p) =>
      setD((x) => ({ ...x, produits: x.produits.map((q) => (q.id === id ? { ...q, ...p } : q)) })),
    supprimerProduit: (id) => setD((x) => ({ ...x, produits: x.produits.filter((q) => q.id !== id) })),

    ajouterMarque: (nom) => setD((x) => ({ ...x, marques: [...x.marques, nom] })),
    renommerMarque: (ancien, nom) =>
      setD((x) => ({
        ...x,
        marques: x.marques.map((m) => (m === ancien ? nom : m)),
        produits: x.produits.map((p) => (p.marque === ancien ? { ...p, marque: nom } : p)),
      })),
    supprimerMarque: (nom) => setD((x) => ({ ...x, marques: x.marques.filter((m) => m !== nom) })),

    ajouterType: (t) => setD((x) => ({ ...x, types: [...x.types, t] })),
    renommerType: (ancien, t) =>
      setD((x) => ({
        ...x,
        types: x.types.map((u) => (u.nom === ancien ? t : u)),
        produits: x.produits.map((p) => (p.type === ancien ? { ...p, type: t.nom, famille: t.famille } : p)),
      })),
    supprimerType: (nom) => setD((x) => ({ ...x, types: x.types.filter((t) => t.nom !== nom) })),
  }), [synchroniser]);

  const value = useMemo(() => ({ ...d, ...actions }), [d, actions]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
