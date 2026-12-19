import { useEffect, useRef } from "react";
import { STATUTS } from "./store";

export const da = (n) => (n == null ? "à confirmer" : n.toLocaleString("fr-FR") + " DA");
export const dateCourte = (iso) =>
  new Date(iso).toLocaleString("fr-FR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

export function Statut({ statut }) {
  const s = STATUTS[statut] || STATUTS.nouvelle;
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[.78rem] font-medium ${s.classe}`}>{s.label}</span>;
}

export const inputCls = (erreur) =>
  `w-full rounded-lg border bg-white px-3 py-2.5 text-base text-texte placeholder:text-gris/70 sm:text-[.95rem] ${erreur ? "border-erreur" : "border-ligne"}`;

export const btnPrincipal = "rounded-xl bg-or px-5 py-2.5 font-medium text-nuit hover:bg-or-clair disabled:opacity-50";
export const btnSecondaire = "rounded-xl border border-ligne bg-white px-5 py-2.5 font-medium text-vin hover:bg-rose";
export const btnDanger = "rounded-xl bg-erreur px-5 py-2.5 font-medium text-white hover:opacity-90";

export function Champ({ id, label, erreur, aide, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[.85rem] font-medium text-vin">{label}</label>
      {children}
      {aide && !erreur && <p className="mt-1 text-[.78rem] text-gris">{aide}</p>}
      {erreur && <p role="alert" className="mt-1 text-[.8rem] text-erreur">{erreur}</p>}
    </div>
  );
}

/* Fenêtre : se ferme avec Échap ou en cliquant à côté. cote = tiroir à droite (détail commande) */
export function Fenetre({ titre, onFermer, children, cote = false, large = false }) {
  const ref = useRef(null);
  const fermer = useRef(onFermer);
  fermer.current = onFermer;
  useEffect(() => {
    const precedent = document.activeElement;
    if (!ref.current?.contains(document.activeElement)) ref.current?.focus();
    const onKey = (e) => e.key === "Escape" && fermer.current();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      precedent?.focus?.();
    };
  }, []);

  return (
    <div className={`fixed inset-0 z-30 flex bg-texte/55 ${cote ? "justify-end" : "items-start justify-center overflow-auto px-3 py-[5vh]"}`} onMouseDown={(e) => e.target === e.currentTarget && onFermer()}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        className={
          cote
            ? "h-full w-full max-w-[520px] overflow-auto bg-ivoire p-5 sm:p-7"
            : `relative w-full rounded-2xl bg-white p-5 sm:p-7 ${large ? "max-w-[760px]" : "max-w-[460px]"}`
        }
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-[1.8rem] leading-tight text-vin">{titre}</h2>
          <button onClick={onFermer} aria-label="Fermer" className="-mt-1 text-[1.8rem] leading-none text-gris hover:text-vin">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Confirmation({ titre, texte, bouton, onConfirmer, onAnnuler }) {
  return (
    <Fenetre titre={titre} onFermer={onAnnuler}>
      <p className="text-gris">{texte}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onAnnuler} className={btnSecondaire}>Annuler</button>
        <button onClick={onConfirmer} className={btnDanger}>{bouton}</button>
      </div>
    </Fenetre>
  );
}

export function EtatVide({ titre, texte, action }) {
  return (
    <div className="px-6 py-14 text-center">
      <p className="font-serif text-[1.5rem] text-vin">{titre}</p>
      {texte && <p className="mt-1 text-gris">{texte}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function TitrePage({ titre, children }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <h1 className="text-[2.2rem] leading-none text-vin sm:text-[2.6rem]">{titre}</h1>
      {children}
    </div>
  );
}

const I = ({ children }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
export const ICONES = {
  commandes: <I><path d="M5 4h14v16l-3-2-2 2-2-2-2 2-2-2-3 2z" /><path d="M9 9h6M9 13h6" /></I>,
  produits: <I><path d="M9 3h6v4H9zM8 7h8l1 4v10H7V11z" /></I>,
  marques: <I><path d="M20 12l-8 8-9-9V4h7z" /><circle cx="7.5" cy="8.5" r="1.2" /></I>,
  types: <I><path d="M4 6h16M4 12h16M4 18h10" /></I>,
  sortie: <I><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" /></I>,
  site: <I><path d="M5 12l7-8 7 8M7 10v10h10V10" /></I>,
  moins: <I><path d="M5 12h14" /></I>,
};
