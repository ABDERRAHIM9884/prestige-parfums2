import { useMemo, useState } from "react";
import { STATUTS, useAdmin } from "./store";
import { EtatVide, Fenetre, Statut, TitrePage, da, dateCourte, inputCls } from "./ui";

const ONGLETS = [["toutes", "Toutes"], ...Object.entries(STATUTS).map(([k, v]) => [k, v.label])];

/* Prochaines étapes proposées selon le statut actuel */
const ACTIONS = {
  nouvelle: [["confirmee", "Confirmer"], ["en_attente", "Mettre en attente"], ["annulee", "Annuler"]],
  en_attente: [["confirmee", "Confirmer"], ["annulee", "Annuler"]],
  confirmee: [["expediee", "Marquer comme expédiée"], ["en_attente", "Mettre en attente"], ["annulee", "Annuler"]],
  expediee: [["livree", "Marquer comme livrée"], ["annulee", "Annuler"]],
  livree: [],
  annulee: [["nouvelle", "Remettre en nouvelle"]],
};

function Detail({ commande, onFermer }) {
  const { changerStatut } = useAdmin();
  const { client: c } = commande;
  const tel = c.tel.replace(/\D/g, "");
  const wa = "213" + tel.replace(/^0/, "");
  const actions = ACTIONS[commande.statut] || [];

  return (
    <Fenetre cote titre={"Commande " + commande.num} onFermer={onFermer}>
      <div className="flex items-center gap-3">
        <Statut statut={commande.statut} />
        <span className="text-[.85rem] text-gris">{dateCourte(commande.date)}</span>
      </div>

      <section className="mt-6">
        <h3 className="text-[1.4rem] text-vin">{c.prenom} {c.nom}</h3>
        <p className="mt-1 text-[.95rem]">{c.adresse}</p>
        <p className="text-[.95rem]">{c.commune}, {c.wilaya}</p>
        <p className="mt-1 text-[.9rem] text-gris">{commande.livraison}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href={"tel:" + tel} className="rounded-lg border border-ligne bg-white px-3.5 py-1.5 text-[.9rem] text-vin hover:bg-rose">Appeler {c.tel}</a>
          <a href={"https://wa.me/" + wa} target="_blank" rel="noopener" className="rounded-lg border border-ligne bg-white px-3.5 py-1.5 text-[.9rem] text-vin hover:bg-rose">WhatsApp</a>
        </div>
      </section>

      {commande.remarque && (
        <p className="mt-5 rounded-lg bg-or/15 px-3.5 py-2.5 text-[.92rem] text-texte">
          <b className="font-medium text-or2">Remarque du client : </b>{commande.remarque}
        </p>
      )}

      <section className="mt-6">
        <h3 className="mb-2 text-[1.4rem] text-vin">Articles</h3>
        <ul className="divide-y divide-ligne rounded-xl bg-white">
          {commande.lignes.map((l) => (
            <li key={l.ref} className="flex items-start justify-between gap-3 px-4 py-3">
              <div>
                <p className="font-medium">{l.nom}</p>
                <p className="text-[.85rem] text-gris">{l.format} · {l.ref}</p>
              </div>
              <div className="shrink-0 text-end">
                <p>{da(l.total)}</p>
                <p className="text-[.8rem] text-gris">{l.quantite} × {da(l.prixUnitaire)}</p>
              </div>
            </li>
          ))}
        </ul>
        <dl className="mt-3 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-1 text-[.95rem]">
          <dt className="text-gris">Produits</dt><dd className="text-end">{da(commande.totalProduits)}</dd>
          <dt className="text-gris">Livraison</dt><dd className="text-end">{commande.fraisLivraison === 0 ? "Gratuite" : da(commande.fraisLivraison)}</dd>
          <dt className="pt-1 font-medium text-vin">Total à encaisser</dt>
          <dd className="pt-1 text-end text-[1.15rem] font-medium text-vin">{da(commande.totalGeneral)}</dd>
        </dl>
      </section>

      {actions.length > 0 && (
        <section className="mt-7 flex flex-wrap gap-2.5 border-t border-ligne pt-5">
          {actions.map(([statut, label], i) => (
            <button
              key={statut}
              onClick={() => changerStatut(commande.num, statut)}
              className={
                i === 0 && statut !== "annulee"
                  ? "rounded-xl bg-or px-5 py-2.5 font-medium text-nuit hover:bg-or-clair"
                  : statut === "annulee"
                  ? "rounded-xl border border-erreur/40 bg-white px-5 py-2.5 font-medium text-erreur hover:bg-[#f7dedb]"
                  : "rounded-xl border border-ligne bg-white px-5 py-2.5 font-medium text-vin hover:bg-rose"
              }
            >
              {label}
            </button>
          ))}
        </section>
      )}
    </Fenetre>
  );
}

export default function Commandes() {
  const { commandes } = useAdmin();
  const [onglet, setOnglet] = useState("toutes");
  const [q, setQ] = useState("");
  const [ouverte, setOuverte] = useState(null); // numéro de la commande ouverte

  const compte = useMemo(() => {
    const n = { toutes: commandes.length };
    commandes.forEach((c) => (n[c.statut] = (n[c.statut] || 0) + 1));
    return n;
  }, [commandes]);

  const liste = commandes
    .filter((c) => onglet === "toutes" || c.statut === onglet)
    .filter((c) => {
      const t = q.trim().toLowerCase();
      if (!t) return true;
      return [c.num, c.client.prenom, c.client.nom, c.client.tel, c.client.wilaya].join(" ").toLowerCase().includes(t);
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const commande = commandes.find((c) => c.num === ouverte);

  return (
    <>
      <TitrePage titre="Commandes">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nom, téléphone, wilaya, numéro"
          aria-label="Rechercher une commande"
          className={inputCls() + " sm:w-72"}
        />
      </TitrePage>

      <div role="tablist" aria-label="Filtrer par statut" className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {ONGLETS.map(([cle, label]) => (
          <button
            key={cle}
            role="tab"
            aria-selected={onglet === cle}
            onClick={() => setOnglet(cle)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-[.92rem] ${onglet === cle ? "bg-vin text-white" : "bg-white text-vin hover:bg-rose"}`}
          >
            {label}
            <span className={`text-[.78rem] ${onglet === cle ? "text-or-clair" : "text-gris"}`}>{compte[cle] || 0}</span>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl bg-white">
        {liste.length === 0 ? (
          <EtatVide
            titre={commandes.length === 0 ? "Aucune commande pour le moment" : "Aucune commande ne correspond"}
            texte={commandes.length === 0 ? "Les commandes passées sur le site apparaîtront ici." : "Essayez un autre statut ou une autre recherche."}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-start">
              <thead>
                <tr className="border-b border-ligne text-start text-[.85rem] text-gris">
                  <th className="px-4 py-3 text-start font-medium">Commande</th>
                  <th className="px-4 py-3 text-start font-medium">Client</th>
                  <th className="px-4 py-3 text-start font-medium">Wilaya</th>
                  <th className="px-4 py-3 text-end font-medium">Total</th>
                  <th className="px-4 py-3 text-start font-medium">Statut</th>
                </tr>
              </thead>
              <tbody>
                {liste.map((c) => (
                  <tr key={c.num} className="border-b border-ligne/60 last:border-0 hover:bg-rose/50">
                    <td className="px-4 py-3">
                      <button onClick={() => setOuverte(c.num)} className="text-start font-medium text-vin underline-offset-2 hover:underline">{c.num}</button>
                      <p className="text-[.8rem] text-gris">{dateCourte(c.date)}</p>
                    </td>
                    <td className="px-4 py-3">
                      {c.client.prenom} {c.client.nom}
                      <p className="text-[.8rem] text-gris">{c.client.tel}</p>
                    </td>
                    <td className="px-4 py-3">{c.client.wilaya}</td>
                    <td className="px-4 py-3 text-end font-medium">{da(c.totalGeneral)}</td>
                    <td className="px-4 py-3"><Statut statut={c.statut} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {commande && <Detail commande={commande} onFermer={() => setOuverte(null)} />}
    </>
  );
}
