import { useEffect } from "react";
import { NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import { MARQUE } from "../data/config";
import { deconnecterAdmin, sessionAdmin } from "./api";
import { useAdmin } from "./store";
import { ICONES } from "./ui";

export default function Layout() {
  const navigate = useNavigate();
  const { commandes } = useAdmin();
  const session = sessionAdmin();

  useEffect(() => {
    if (session) document.title = "Administration – " + MARQUE;
  }, [session]);

  if (!session) return <Navigate to="/login" replace />;

  const nouvelles = commandes.filter((c) => c.statut === "nouvelle").length;
  const liens = [
    { to: "/admin/commandes", label: "Commandes", icone: ICONES.commandes, badge: nouvelles },
    { to: "/admin/produits", label: "Produits", icone: ICONES.produits },
    { to: "/admin/marques", label: "Marques", icone: ICONES.marques },
    { to: "/admin/types", label: "Types", icone: ICONES.types },
  ];
  const sortir = () => { deconnecterAdmin(); navigate("/login", { replace: true }); };

  const lien = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${isActive ? "bg-white/12 text-or-clair" : "text-[#E6D6CF] hover:bg-white/6 hover:text-white"}`;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="bg-nuit text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:p-5">
        <div className="flex items-center justify-between gap-3 px-4 py-3 lg:block lg:p-0">
          <div className="flex items-center gap-2.5 font-serif text-[1.15rem] font-semibold tracking-wide text-or-clair">
            <img src="/images/logo-embleme.png" alt="" className="h-9 w-auto" />
            <span>{MARQUE}<span className="block font-sans text-[.78rem] font-normal tracking-normal text-[#bfa9b4]">Administration</span></span>
          </div>
          <button onClick={sortir} className="rounded-lg px-3 py-1.5 text-[.85rem] text-[#E6D6CF] hover:bg-white/10 lg:hidden">Déconnexion</button>
        </div>

        <nav aria-label="Administration" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:mt-8 lg:flex-col lg:overflow-visible lg:p-0">
          {liens.map((l) => (
            <NavLink key={l.to} to={l.to} className={lien}>
              {l.icone}
              <span>{l.label}</span>
              {l.badge > 0 && <b className="ms-auto grid h-5 min-w-5 place-items-center rounded-full bg-or px-1.5 text-[.72rem] font-medium text-nuit">{l.badge}</b>}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:mt-auto lg:block">
          <a href="/" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[#E6D6CF] hover:bg-white/6 hover:text-white">
            {ICONES.site}<span>Voir le site</span>
          </a>
          <button onClick={sortir} className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[#E6D6CF] hover:bg-white/6 hover:text-white">
            {ICONES.sortie}<span>Déconnexion</span>
          </button>
          <p className="mt-2 truncate px-3.5 text-[.78rem] text-[#bfa9b4]" title={session.email}>{session.email}</p>
        </div>
      </aside>

      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-9">
        <Outlet />
      </main>
    </div>
  );
}
