import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AdminProvider } from "./store";
import Connexion from "./Connexion";
import Layout from "./Layout";
import Commandes from "./Commandes";
import Produits from "./Produits";
import Marques from "./Marques";
import Types from "./Types";

/* Adresses : /login · /admin/commandes · /admin/produits · /admin/marques · /admin/types */
export default function Admin() {
  useEffect(() => {
    // L'admin est toujours en français, de gauche à droite, et caché des moteurs de recherche
    document.documentElement.lang = "fr";
    document.documentElement.dir = "ltr";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <AdminProvider>
      <Routes>
        <Route path="/login" element={<Connexion />} />
        <Route path="/admin/connexion" element={<Navigate to="/login" replace />} />
        <Route element={<Layout />}>
          <Route path="/admin" element={<Navigate to="/admin/commandes" replace />} />
          <Route path="/admin/commandes" element={<Commandes />} />
          <Route path="/admin/produits" element={<Produits />} />
          <Route path="/admin/marques" element={<Marques />} />
          <Route path="/admin/types" element={<Types />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminProvider>
  );
}
