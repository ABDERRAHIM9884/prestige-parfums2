import { useState } from "react";
import { Confirmation, EtatVide, TitrePage, btnPrincipal, btnSecondaire, inputCls } from "./ui";

/* Page de gestion d'une liste simple (marques, types) : ajouter, renommer, supprimer.
   lignes : [{ cle, nom, detail, nbProduits, valeurs }]
   champExtra : { label, options } pour un second champ (ex : la catégorie d'un type) */
export default function ListeGestion({ titre, singulier, article = "une", placeholder, lignes, champExtra, onAjouter, onRenommer, onSupprimer, vide }) {
  const [nom, setNom] = useState("");
  const [extra, setExtra] = useState(champExtra?.options[0] || "");
  const [erreur, setErreur] = useState("");
  const [edition, setEdition] = useState(null); // { cle, nom, extra }
  const [erreurEdit, setErreurEdit] = useState("");
  const [aSupprimer, setASupprimer] = useState(null);

  const existe = (n, sauf) => lignes.some((l) => l.cle !== sauf && l.nom.toLowerCase() === n.toLowerCase());

  function ajouter(e) {
    e.preventDefault();
    const n = nom.trim();
    if (!n) return setErreur("Entrez un nom");
    if (existe(n)) return setErreur("Ce nom existe déjà");
    onAjouter(n, extra);
    setNom("");
    setErreur("");
  }

  function enregistrer(e) {
    e.preventDefault();
    const n = edition.nom.trim();
    if (!n) return setErreurEdit("Entrez un nom");
    if (existe(n, edition.cle)) return setErreurEdit("Ce nom existe déjà");
    onRenommer(edition.cle, n, edition.extra);
    setEdition(null);
    setErreurEdit("");
  }

  return (
    <>
      <TitrePage titre={titre} />

      <form onSubmit={ajouter} noValidate className="mb-5 flex flex-wrap items-start gap-2.5">
        <div className="min-w-[200px] flex-1 sm:max-w-sm">
          <input value={nom} onChange={(e) => { setNom(e.target.value); setErreur(""); }} placeholder={placeholder} aria-label={placeholder} className={inputCls(erreur)} />
          {erreur && <p role="alert" className="mt-1 text-[.8rem] text-erreur">{erreur}</p>}
        </div>
        {champExtra && (
          <select value={extra} onChange={(e) => setExtra(e.target.value)} aria-label={champExtra.label} className={inputCls() + " sm:w-48"}>
            {champExtra.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        )}
        <button type="submit" className={btnPrincipal}>Ajouter {article} {singulier}</button>
      </form>

      <div className="overflow-hidden rounded-2xl bg-white">
        {lignes.length === 0 ? (
          <EtatVide titre={vide.titre} texte={vide.texte} />
        ) : (
          <ul>
            {lignes.map((l) => (
              <li key={l.cle} className="flex flex-wrap items-center justify-between gap-3 border-b border-ligne/60 px-4 py-3 last:border-0">
                {edition?.cle === l.cle ? (
                  <form onSubmit={enregistrer} noValidate className="flex min-w-0 flex-1 flex-wrap items-start gap-2">
                    <div className="min-w-[180px] flex-1">
                      <input autoFocus value={edition.nom} onChange={(e) => { setEdition({ ...edition, nom: e.target.value }); setErreurEdit(""); }} aria-label="Nouveau nom" className={inputCls(erreurEdit)} />
                      {erreurEdit && <p role="alert" className="mt-1 text-[.8rem] text-erreur">{erreurEdit}</p>}
                    </div>
                    {champExtra && (
                      <select value={edition.extra} onChange={(e) => setEdition({ ...edition, extra: e.target.value })} aria-label={champExtra.label} className={inputCls() + " sm:w-44"}>
                        {champExtra.options.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    )}
                    <button type="submit" className={btnPrincipal}>Enregistrer</button>
                    <button type="button" onClick={() => { setEdition(null); setErreurEdit(""); }} className={btnSecondaire}>Annuler</button>
                  </form>
                ) : (
                  <>
                    <div className="min-w-0">
                      <p className="font-medium">{l.nom}</p>
                      <p className="text-[.82rem] text-gris">{l.detail}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button onClick={() => setEdition({ cle: l.cle, nom: l.nom, extra: l.extra })} aria-label={"Renommer " + l.nom} className="rounded-lg px-3 py-1.5 text-[.88rem] text-vin hover:bg-rose">Modifier</button>
                      <button
                        onClick={() => setASupprimer(l)}
                        disabled={l.nbProduits > 0}
                        title={l.nbProduits > 0 ? `Utilisé par ${l.nbProduits} produit${l.nbProduits > 1 ? "s" : ""} : changez ou retirez-les d'abord` : undefined}
                        aria-label={"Supprimer " + l.nom}
                        className="rounded-lg px-3 py-1.5 text-[.88rem] text-erreur hover:bg-[#f7dedb] disabled:cursor-not-allowed disabled:text-gris/50 disabled:hover:bg-transparent"
                      >
                        Supprimer
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {aSupprimer && (
        <Confirmation
          titre={`Supprimer ${article === "un" ? "ce" : "cette"} ${singulier} ?`}
          texte={`« ${aSupprimer.nom} » sera retiré${article === "un" ? "" : "e"} de la liste.`}
          bouton="Supprimer"
          onAnnuler={() => setASupprimer(null)}
          onConfirmer={() => { onSupprimer(aSupprimer.cle); setASupprimer(null); }}
        />
      )}
    </>
  );
}
