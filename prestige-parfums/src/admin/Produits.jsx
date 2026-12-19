import { useRef, useState } from "react";
import { FAMILLES_PAR_GENRE } from "../data/config";
import { FAMILLES } from "../routes";
import ImageProduit from "../components/ImageProduit";
import { useAdmin } from "./store";
import { Champ, Confirmation, EtatVide, Fenetre, TitrePage, btnPrincipal, btnSecondaire, da, inputCls } from "./ui";

const GENRES = ["Femme", "Homme", "Mixte"];
const famillesDe = (genre) => FAMILLES_PAR_GENRE[genre] || Object.values(FAMILLES);
const MAX_PHOTOS = 3;

const VIDE = {
  nom: "", marque: "", genre: "Femme", famille: "Parfum", type: "", contenance: "",
  prix: "", ancienPrix: "", desc: "", descAr: "", couleur: "#6A2C58", images: [],
};

function versFormulaire(p) {
  return {
    ...VIDE, ...p,
    prix: String(p.prix ?? ""), ancienPrix: p.ancienPrix ? String(p.ancienPrix) : "",
    descAr: p.ar?.desc || "", couleur: p.couleur || VIDE.couleur,
  };
}

function versProduit(f) {
  const p = {
    nom: f.nom.trim(), marque: f.marque, genre: f.genre, famille: f.famille, type: f.type,
    contenance: f.contenance.trim(), prix: Number(f.prix), couleur: f.couleur,
    images: f.images, desc: f.desc.trim(),
  };
  if (f.ancienPrix) p.ancienPrix = Number(f.ancienPrix);
  else p.ancienPrix = undefined;
  p.ar = f.descAr.trim() ? { desc: f.descAr.trim() } : undefined;
  return p;
}

function FormProduit({ initial, onFermer }) {
  const { marques, types, ajouterProduit, modifierProduit } = useAdmin();
  const [f, setF] = useState(() => (initial ? versFormulaire(initial) : VIDE));
  const [erreurs, setErreurs] = useState({});
  const [msgPhoto, setMsgPhoto] = useState("");
  const fichier = useRef(null);

  const maj = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const familles = famillesDe(f.genre);
  const typesDispo = types.filter((t) => t.famille === f.famille).map((t) => t.nom);
  if (f.type && !typesDispo.includes(f.type) && initial?.famille === f.famille) typesDispo.push(f.type);

  const changerGenre = (e) => {
    const genre = e.target.value;
    setF((x) => {
      const ok = famillesDe(genre).includes(x.famille);
      return { ...x, genre, famille: ok ? x.famille : "Parfum", type: ok ? x.type : "" };
    });
  };
  const changerFamille = (e) => setF((x) => ({ ...x, famille: e.target.value, type: "" }));

  function ajouterPhotos(e) {
    const fichiers = [...e.target.files].slice(0, MAX_PHOTOS - f.images.length);
    e.target.value = "";
    setMsgPhoto("");
    fichiers.forEach((fi) => {
      if (!fi.type.startsWith("image/")) return setMsgPhoto("Seules les images sont acceptées (JPG, PNG, WebP).");
      if (fi.size > 1_500_000) return setMsgPhoto("Une photo dépasse 1,5 Mo : compressez-la d'abord (squoosh.app).");
      const r = new FileReader();
      r.onload = () => setF((x) => (x.images.length < MAX_PHOTOS ? { ...x, images: [...x.images, r.result] } : x));
      r.readAsDataURL(fi);
    });
  }
  const retirerPhoto = (i) => setF((x) => ({ ...x, images: x.images.filter((_, j) => j !== i) }));

  function valider(e) {
    e.preventDefault();
    const err = {};
    if (!f.nom.trim()) err.nom = "Entrez le nom du produit";
    if (!f.marque) err.marque = "Choisissez une marque";
    if (!f.type) err.type = "Choisissez un type";
    if (!f.contenance.trim()) err.contenance = "Ex : 100 ml";
    if (!(Number(f.prix) > 0)) err.prix = "Entrez un prix en DA";
    if (f.ancienPrix && !(Number(f.ancienPrix) > Number(f.prix))) err.ancienPrix = "Doit être supérieur au prix actuel";
    if (!f.desc.trim()) err.desc = "Écrivez une courte description";
    setErreurs(err);
    if (Object.keys(err).length) {
      document.getElementById("pf-" + Object.keys(err)[0])?.focus();
      return;
    }
    const p = versProduit(f);
    if (initial) modifierProduit(initial.id, p);
    else ajouterProduit(p);
    onFermer();
  }

  return (
    <Fenetre titre={initial ? "Modifier le produit" : "Ajouter un produit"} onFermer={onFermer} large>
      <form onSubmit={valider} noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Champ id="pf-nom" label="Nom du produit" erreur={erreurs.nom}>
              <input id="pf-nom" autoFocus value={f.nom} onChange={maj("nom")} className={inputCls(erreurs.nom)} />
            </Champ>
          </div>

          <Champ id="pf-marque" label="Marque" erreur={erreurs.marque} aide={marques.length === 0 ? "Ajoutez d'abord une marque dans la page Marques." : undefined}>
            <select id="pf-marque" value={f.marque} onChange={maj("marque")} className={inputCls(erreurs.marque)}>
              <option value="">Choisir…</option>
              {marques.map((m) => <option key={m}>{m}</option>)}
            </select>
          </Champ>
          <Champ id="pf-genre" label="Pour qui">
            <select id="pf-genre" value={f.genre} onChange={changerGenre} className={inputCls()}>
              {GENRES.map((g) => <option key={g}>{g}</option>)}
            </select>
          </Champ>

          <Champ id="pf-famille" label="Catégorie">
            <select id="pf-famille" value={f.famille} onChange={changerFamille} className={inputCls()}>
              {familles.map((x) => <option key={x}>{x}</option>)}
            </select>
          </Champ>
          <Champ id="pf-type" label="Type" erreur={erreurs.type} aide={typesDispo.length === 0 ? "Aucun type pour cette catégorie : ajoutez-en un dans la page Types." : undefined}>
            <select id="pf-type" value={f.type} onChange={maj("type")} className={inputCls(erreurs.type)}>
              <option value="">Choisir…</option>
              {typesDispo.map((x) => <option key={x}>{x}</option>)}
            </select>
          </Champ>

          <Champ id="pf-contenance" label="Contenance" erreur={erreurs.contenance}>
            <input id="pf-contenance" value={f.contenance} onChange={maj("contenance")} placeholder="100 ml" className={inputCls(erreurs.contenance)} />
          </Champ>
          <Champ id="pf-couleur" label="Couleur du flacon dessiné" aide="Utilisée seulement s'il n'y a pas de photo.">
            <input id="pf-couleur" type="color" value={f.couleur} onChange={maj("couleur")} className="h-[42px] w-full rounded-lg border border-ligne bg-white p-1" />
          </Champ>

          <Champ id="pf-prix" label="Prix (DA)" erreur={erreurs.prix}>
            <input id="pf-prix" type="number" inputMode="numeric" min="0" step="50" value={f.prix} onChange={maj("prix")} className={inputCls(erreurs.prix)} />
          </Champ>
          <Champ id="pf-ancienPrix" label="Ancien prix (promotion)" erreur={erreurs.ancienPrix} aide="Facultatif. Remplissez-le pour afficher une réduction.">
            <input id="pf-ancienPrix" type="number" inputMode="numeric" min="0" step="50" value={f.ancienPrix} onChange={maj("ancienPrix")} className={inputCls(erreurs.ancienPrix)} />
          </Champ>

          <div className="sm:col-span-2">
            <Champ id="pf-desc" label="Description (français)" erreur={erreurs.desc}>
              <textarea id="pf-desc" rows={3} value={f.desc} onChange={maj("desc")} className={inputCls(erreurs.desc)} />
            </Champ>
          </div>
          <div className="sm:col-span-2">
            <Champ id="pf-descAr" label="Description (arabe)" aide="Facultatif.">
              <textarea id="pf-descAr" rows={2} dir="rtl" lang="ar" value={f.descAr} onChange={maj("descAr")} className={inputCls()} />
            </Champ>
          </div>

          <div className="sm:col-span-2">
            <p className="mb-1 text-[.85rem] font-medium text-vin">Photos ({f.images.length}/{MAX_PHOTOS})</p>
            <div className="flex flex-wrap gap-3">
              {f.images.map((src, i) => (
                <div key={i} className="relative h-24 w-24 overflow-hidden rounded-xl border border-ligne bg-rose">
                  <img src={src} alt={`Photo ${i + 1}`} className="h-full w-full object-contain p-1.5 mix-blend-multiply" />
                  <button type="button" onClick={() => retirerPhoto(i)} aria-label={`Retirer la photo ${i + 1}`} className="absolute end-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-nuit/80 text-white hover:bg-erreur">×</button>
                </div>
              ))}
              {f.images.length < MAX_PHOTOS && (
                <button type="button" onClick={() => fichier.current?.click()} className="grid h-24 w-24 place-items-center rounded-xl border border-dashed border-or text-center text-[.82rem] text-or2 hover:bg-rose">
                  + Ajouter<br />une photo
                </button>
              )}
            </div>
            <input ref={fichier} type="file" accept="image/*" multiple hidden onChange={ajouterPhotos} />
            {msgPhoto && <p role="alert" className="mt-1 text-[.8rem] text-erreur">{msgPhoto}</p>}
            <p className="mt-1 text-[.78rem] text-gris">Format carré conseillé, fond blanc ou uni.</p>
          </div>
        </div>

        <div className="mt-7 flex justify-end gap-3">
          <button type="button" onClick={onFermer} className={btnSecondaire}>Annuler</button>
          <button type="submit" className={btnPrincipal}>{initial ? "Enregistrer" : "Ajouter le produit"}</button>
        </div>
      </form>
    </Fenetre>
  );
}

export default function Produits() {
  const { produits, marques, supprimerProduit } = useAdmin();
  const [q, setQ] = useState("");
  const [marque, setMarque] = useState("");
  const [famille, setFamille] = useState("");
  const [form, setForm] = useState(null); // null | "nouveau" | produit à modifier
  const [aRetirer, setARetirer] = useState(null);

  const liste = produits.filter(
    (p) =>
      (!marque || p.marque === marque) &&
      (!famille || p.famille === famille) &&
      (p.nom + " " + p.ref).toLowerCase().includes(q.trim().toLowerCase())
  );

  return (
    <>
      <TitrePage titre="Produits">
        <button onClick={() => setForm("nouveau")} className={btnPrincipal}>Ajouter un produit</button>
      </TitrePage>

      <div className="mb-4 grid gap-2.5 sm:grid-cols-[1fr_180px_180px]">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher par nom ou référence" aria-label="Rechercher un produit" className={inputCls()} />
        <select value={marque} onChange={(e) => setMarque(e.target.value)} aria-label="Filtrer par marque" className={inputCls()}>
          <option value="">Toutes les marques</option>
          {marques.map((m) => <option key={m}>{m}</option>)}
        </select>
        <select value={famille} onChange={(e) => setFamille(e.target.value)} aria-label="Filtrer par catégorie" className={inputCls()}>
          <option value="">Toutes les catégories</option>
          {Object.values(FAMILLES).map((x) => <option key={x}>{x}</option>)}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white">
        {liste.length === 0 ? (
          <EtatVide
            titre={produits.length === 0 ? "Aucun produit" : "Aucun produit ne correspond"}
            texte={produits.length === 0 ? "Ajoutez votre premier produit pour l'afficher dans la boutique." : "Essayez un autre filtre."}
            action={produits.length === 0 && <button onClick={() => setForm("nouveau")} className={btnPrincipal}>Ajouter un produit</button>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse">
              <thead>
                <tr className="border-b border-ligne text-[.85rem] text-gris">
                  <th className="px-4 py-3 text-start font-medium">Produit</th>
                  <th className="px-4 py-3 text-start font-medium">Marque</th>
                  <th className="px-4 py-3 text-start font-medium">Type</th>
                  <th className="px-4 py-3 text-start font-medium">Pour</th>
                  <th className="px-4 py-3 text-end font-medium">Prix</th>
                  <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {liste.map((p) => (
                  <tr key={p.id} className="border-b border-ligne/60 last:border-0 hover:bg-rose/50">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-3">
                        <div className="group grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-rose"><ImageProduit p={p} /></div>
                        <div>
                          <p className="font-medium">{p.nom}</p>
                          <p className="text-[.8rem] text-gris">{p.ref}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">{p.marque}</td>
                    <td className="px-4 py-2.5">{p.type}<p className="text-[.8rem] text-gris">{p.contenance}</p></td>
                    <td className="px-4 py-2.5">{p.genre}<p className="text-[.8rem] text-gris">{p.famille}</p></td>
                    <td className="px-4 py-2.5 text-end">
                      <b className="font-medium text-vin">{da(p.prix)}</b>
                      {p.ancienPrix && <p className="text-[.8rem] text-gris line-through">{da(p.ancienPrix)}</p>}
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="flex justify-end gap-1.5">
                        <button onClick={() => setForm(p)} aria-label={"Modifier " + p.nom} className="rounded-lg px-3 py-1.5 text-[.88rem] text-vin hover:bg-white hover:underline">Modifier</button>
                        <button onClick={() => setARetirer(p)} aria-label={"Retirer " + p.nom} className="rounded-lg px-3 py-1.5 text-[.88rem] text-erreur hover:bg-[#f7dedb]">Retirer</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <p className="mt-3 text-[.85rem] text-gris">{liste.length} produit{liste.length > 1 ? "s" : ""}</p>

      {form && <FormProduit key={form === "nouveau" ? "n" : form.id} initial={form === "nouveau" ? null : form} onFermer={() => setForm(null)} />}
      {aRetirer && (
        <Confirmation
          titre="Retirer ce produit ?"
          texte={`« ${aRetirer.nom} » ne sera plus affiché dans la boutique. Les commandes déjà passées ne changent pas.`}
          bouton="Retirer le produit"
          onAnnuler={() => setARetirer(null)}
          onConfirmer={() => { supprimerProduit(aRetirer.id); setARetirer(null); }}
        />
      )}
    </>
  );
}
