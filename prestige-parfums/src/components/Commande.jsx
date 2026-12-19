import { useEffect, useRef, useState } from "react";
import { WHATSAPP, CONTACT, TARIFS_LIVRAISON } from "../data/config";
import { useLangue } from "../i18n";
import { enregistrerCommande } from "../commande";

const NB_NUMEROTEES = 58; // les 11 nouvelles wilayas s'affichent sans numéro
const MODES = ["À domicile", "Bureau de livraison (stop desk)"]; // même ordre que dans TARIFS_LIVRAISON
const AUTRE = "__autre__";
const CHAMPS_VIDES = { prenom: "", nom: "", tel: "", commune: "", adresse: "", remarque: "" };

const VALIDATEURS = {
  prenom: (v) => v.trim().length > 1,
  nom: (v) => v.trim().length > 1,
  tel: (v) => /^0[5-7]\d{8}$/.test(v.trim().replace(/[\s.-]/g, "")),
  commune: (v) => v.trim().length > 1,
  adresse: (v) => v.trim().length > 5,
};

const inputCls = (invalide) => `w-full rounded-lg border bg-white px-3 py-2.5 text-base ${invalide ? "border-erreur" : "border-ligne"}`;
const labelCls = "mt-2.5 block text-[.85rem] text-gris";
const etiquette = (x, i, langue) => (i < NB_NUMEROTEES ? `${String(i + 1).padStart(2, "0")} - ` : "") + (langue === "ar" ? x.ar : x.fr);

function Champ({ id, label, erreurs, msg, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      {children}
      {erreurs[id] && msg && <span className="block text-[.8rem] text-erreur">{msg}</span>}
    </div>
  );
}

export default function Commande({ ouvert, items, total, onFermer, onTerminee }) {
  const { t, lang, champ, prix } = useLangue();
  const [data, setData] = useState(null); // wilayas + communes, chargées à l'ouverture seulement
  const [champs, setChamps] = useState(CHAMPS_VIDES);
  const [wilaya, setWilaya] = useState("0");
  const [modeAutre, setModeAutre] = useState(false);
  const [livraison, setLivraison] = useState(MODES[0]);
  const [erreurs, setErreurs] = useState({});
  const [etape, setEtape] = useState(1);
  const [envoi, setEnvoi] = useState(false);
  const [echec, setEchec] = useState(false);
  const [resultat, setResultat] = useState({ num: "" });
  const numRef = useRef(null); // même numéro si le client réessaie

  useEffect(() => {
    if (!ouvert || data) return;
    import("../data/algerie.json").then((m) => setData(m.default));
  }, [ouvert, data]);

  useEffect(() => {
    if (!ouvert) return;
    const k = (e) => e.key === "Escape" && fermer();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  if (!ouvert) return null;

  const w = data ? data[Number(wilaya)] : null;
  const communes = w
    ? [...w.c].sort((a, b) => (lang === "ar" ? a[1].localeCompare(b[1], "ar") : a[0].localeCompare(b[0], "fr")))
    : [];
  const tarif = w ? TARIFS_LIVRAISON[w.fr] : null;
  const fraisMode = (i) => (tarif && typeof tarif[i] === "number" ? tarif[i] : null);
  const frais = fraisMode(MODES.indexOf(livraison));
  const montant = (v) => (v === 0 ? t("cmd.gratuite") : prix(v)); // 0 = livraison gratuite
  const totalGeneral = total + (frais ?? 0);

  const maj = (k) => (e) => setChamps((c) => ({ ...c, [k]: e.target.value }));
  const changerWilaya = (e) => {
    setWilaya(e.target.value);
    setModeAutre(false);
    setChamps((c) => ({ ...c, commune: "" }));
  };
  const choisirCommune = (e) => {
    const v = e.target.value;
    setModeAutre(v === AUTRE);
    setChamps((c) => ({ ...c, commune: v === AUTRE ? "" : v }));
  };

  function fermer() {
    if (etape === 2) {
      setEtape(1);
      setChamps(CHAMPS_VIDES);
      setWilaya("0");
      setModeAutre(false);
      setLivraison(MODES[0]);
      setErreurs({});
      setEchec(false);
      numRef.current = null;
    }
    onFermer();
  }

  async function confirmer() {
    if (envoi || !w) return;
    const err = {};
    for (const k of Object.keys(VALIDATEURS)) if (!VALIDATEURS[k](champs[k])) err[k] = true;
    setErreurs(err);
    const premier = Object.keys(err)[0];
    if (premier) {
      document.getElementById(premier === "commune" && modeAutre ? "commune-autre" : premier)?.focus();
      return;
    }

    if (!numRef.current) {
      numRef.current = "PP-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.floor(1000 + Math.random() * 9000);
    }
    const num = numRef.current;

    // La commande est toujours envoyée au vendeur en français
    const payload = {
      num,
      date: new Date().toISOString(),
      langue: lang,
      client: {
        prenom: champs.prenom.trim(),
        nom: champs.nom.trim(),
        tel: champs.tel.trim(),
        wilaya: etiquette(w, Number(wilaya), "fr"),
        commune: champs.commune.trim(),
        adresse: champs.adresse.trim(),
      },
      livraison,
      remarque: champs.remarque.trim(),
      lignes: items.map(({ p, q }) => ({ ref: p.ref, nom: p.nom, format: p.format, quantite: q, prixUnitaire: p.prix, total: p.prix * q })),
      totalProduits: total,
      fraisLivraison: frais,
      totalGeneral: frais === null ? null : totalGeneral,
    };

    setEnvoi(true);
    setEchec(false);
    try {
      await enregistrerCommande(payload);
      setResultat({ num });
      setEtape(2);
      onTerminee();
    } catch (e) {
      console.error("Commande non enregistrée :", e);
      setEchec(true);
    } finally {
      setEnvoi(false);
    }
  }

  const questionWA = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t("cmd.waMsg", { num: resultat.num }));

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="mt" className="fixed inset-0 z-20 overflow-auto bg-texte/55 px-[4vw] py-[4vh]">
      <div className="relative mx-auto max-w-[620px] rounded-2xl bg-white p-5 sm:p-7">
        <button onClick={fermer} aria-label={t("panier.fermer")} className="absolute top-3.5 end-[18px] text-[1.6rem] text-gris">×</button>

        {etape === 1 ? (
          <div>
            <h2 id="mt" className="text-[2.2rem] text-vin">{t("cmd.titre")}</h2>
            <p className="mt-2 text-[.8rem] text-gris">{t("cmd.oblig")}</p>

            <div className="grid grid-cols-1 gap-3 min-[481px]:grid-cols-2">
              <Champ id="prenom" label={t("cmd.prenom")} erreurs={erreurs} msg={t("cmd.errPrenom")}>
                <input id="prenom" autoComplete="given-name" value={champs.prenom} onChange={maj("prenom")} className={inputCls(erreurs.prenom)} />
              </Champ>
              <Champ id="nom" label={t("cmd.nom")} erreurs={erreurs} msg={t("cmd.errNom")}>
                <input id="nom" autoComplete="family-name" value={champs.nom} onChange={maj("nom")} className={inputCls(erreurs.nom)} />
              </Champ>
            </div>

            <Champ id="tel" label={t("cmd.tel")} erreurs={erreurs} msg={t("cmd.errTel")}>
              <input id="tel" type="tel" inputMode="tel" dir="ltr" placeholder="05 55 12 34 56" autoComplete="tel" value={champs.tel} onChange={maj("tel")} className={`${inputCls(erreurs.tel)} rtl:text-right`} />
            </Champ>

            <div className="grid grid-cols-1 gap-3 min-[481px]:grid-cols-2">
              <Champ id="wilaya" label={t("cmd.wilaya")} erreurs={erreurs}>
                <select id="wilaya" value={wilaya} onChange={changerWilaya} disabled={!data} className={inputCls(false)}>
                  {data ? data.map((x, i) => <option key={i} value={i}>{etiquette(x, i, lang)}</option>) : <option>{t("cmd.chargement")}</option>}
                </select>
              </Champ>
              <Champ id="commune" label={t("cmd.commune")} erreurs={erreurs} msg={t("cmd.errCommune")}>
                <select id="commune" value={modeAutre ? AUTRE : champs.commune} onChange={choisirCommune} disabled={!w} className={inputCls(erreurs.commune && !modeAutre)}>
                  <option value="">{w ? t("cmd.choisirCommune") : t("cmd.chargement")}</option>
                  {communes.map((c, i) => <option key={i} value={c[0]}>{lang === "ar" ? c[1] : c[0]}</option>)}
                  {w && <option value={AUTRE}>{t("cmd.autreCommune")}</option>}
                </select>
                {modeAutre && (
                  <input id="commune-autre" value={champs.commune} onChange={maj("commune")} autoComplete="off" className={`${inputCls(erreurs.commune)} mt-2`} />
                )}
              </Champ>
            </div>

            <Champ id="adresse" label={t("cmd.adresse")} erreurs={erreurs} msg={t("cmd.errAdresse")}>
              <textarea id="adresse" rows={2} placeholder={t("cmd.adressePh")} value={champs.adresse} onChange={maj("adresse")} className={inputCls(erreurs.adresse)} />
            </Champ>

            <span className={labelCls}>{t("cmd.mode")}</span>
            <div className="mt-1.5 flex flex-col gap-2.5 min-[481px]:flex-row">
              {[t("cmd.domicile"), t("cmd.bureau")].map((texte, i) => (
                <label key={MODES[i]} className="flex flex-1 items-center gap-2 rounded-lg border border-ligne p-2.5 text-texte">
                  <input type="radio" name="livraison" checked={livraison === MODES[i]} onChange={() => setLivraison(MODES[i])} />
                  <span>
                    {texte}
                    {fraisMode(i) !== null && <small className="block text-gris">{montant(fraisMode(i))}</small>}
                  </span>
                </label>
              ))}
            </div>

            <Champ id="remarque" label={t("cmd.remarque")} erreurs={erreurs}>
              <input id="remarque" value={champs.remarque} onChange={maj("remarque")} className={inputCls(false)} />
            </Champ>

            <div className="mt-[18px] rounded-[10px] bg-rose p-3.5 text-[.92rem]">
              {items.map(({ p, q }) => (
                <div key={p.id} className="flex justify-between gap-2.5">
                  <span>{q} × {champ(p, "nom")}</span>
                  <span>{prix(p.prix * q)}</span>
                </div>
              ))}
              <div className="mt-2 flex justify-between gap-2.5 border-t border-ligne pt-2">
                <span>{t("panier.total")}</span>
                <span>{prix(total)}</span>
              </div>
              <div className="flex justify-between gap-2.5">
                <span>{t("cmd.livraison")}</span>
                <span>{frais === null ? t("cmd.aConfirmer") : montant(frais)}</span>
              </div>
              {frais !== null && (
                <div className="mt-1 flex justify-between gap-2.5 border-t border-ligne pt-2 text-[1.05rem] text-vin">
                  <b>{t("cmd.totalPayer")}</b>
                  <b>{prix(totalGeneral)}</b>
                </div>
              )}
            </div>

            {echec && (
              <p role="alert" className="mt-4 rounded-lg border border-erreur/40 bg-erreur/5 p-3 text-[.9rem] text-erreur">
                {t("cmd.erreur", { tel: CONTACT.telephone })}
              </p>
            )}

            <button
              onClick={confirmer}
              disabled={envoi || !w || items.length === 0}
              className="mt-[18px] w-full rounded-full bg-or px-7 py-[13px] font-medium text-white hover:bg-or2 disabled:cursor-wait disabled:opacity-70"
            >
              {envoi ? t("cmd.envoi") : t("cmd.confirmer")}
            </button>
            <p className="mt-2 text-[.8rem] text-gris">{t("cmd.note")}</p>
          </div>
        ) : (
          <div className="py-5 text-center">
            <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-or/15 text-or2">
              <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </div>
            <h2 id="mt" className="mb-2 text-[2.2rem] text-vin">{t("cmd.ok.titre")}</h2>
            <p>{t("cmd.ok.num")} <b dir="ltr">{resultat.num}</b></p>
            <p className="mx-auto mt-3 max-w-[44ch] text-gris">{t("cmd.ok.texte")}</p>

            <button onClick={fermer} className="mt-6 rounded-full bg-vin px-7 py-3 font-medium text-white hover:bg-vin2">
              {t("cmd.ok.suite")}
            </button>
            <p className="mt-5 text-[.9rem]">
              <a href={questionWA} target="_blank" rel="noopener" className="text-vin underline">{t("cmd.ok.question")}</a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
