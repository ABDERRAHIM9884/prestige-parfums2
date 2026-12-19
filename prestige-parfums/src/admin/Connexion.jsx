import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { MARQUE } from "../data/config";
import { MODE_DEMO, connecterAdmin, sessionAdmin } from "./api";
import { Champ, btnPrincipal, inputCls } from "./ui";

export default function Connexion() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState("");
  const [voir, setVoir] = useState(false);
  const [erreurs, setErreurs] = useState({});
  const [echec, setEchec] = useState("");
  const [envoi, setEnvoi] = useState(false);

  if (sessionAdmin()) return <Navigate to="/admin/commandes" replace />;

  async function valider(e) {
    e.preventDefault();
    const err = {};
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) err.email = "Entrez une adresse email valide";
    if (mdp.length < (MODE_DEMO ? 6 : 1)) err.mdp = MODE_DEMO ? "Au moins 6 caractères" : "Entrez votre mot de passe";
    setErreurs(err);
    setEchec("");
    if (Object.keys(err).length) return;

    setEnvoi(true);
    try {
      await connecterAdmin(email.trim(), mdp);
      navigate("/admin/commandes", { replace: true });
    } catch (e2) {
      setEchec(e2.message || "Email ou mot de passe incorrect");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-nuit lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden items-end overflow-hidden lg:flex">
        <img src="/images/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-nuit via-nuit/40 to-transparent" />
        <p className="relative p-12 font-serif text-[2.6rem] leading-tight text-or-clair">
          Les commandes, les parfums et les marques, au même endroit.
        </p>
      </section>

      <section className="flex items-center justify-center bg-ivoire px-5 py-12">
        <form onSubmit={valider} noValidate className="w-full max-w-[400px]">
          <img src="/images/logo-embleme.png" alt="" className="h-14 w-auto" />
          <h1 className="mt-4 text-[2.4rem] leading-none text-vin">Espace administrateur</h1>
          <p className="mt-2 text-gris">Connectez-vous pour gérer {MARQUE}.</p>

          {MODE_DEMO && (
            <p className="mt-4 rounded-lg bg-or/15 px-3 py-2 text-[.82rem] text-or2">
              Mode démonstration : tout email valide et un mot de passe de 6 caractères ou plus fonctionnent.
            </p>
          )}

          <div className="mt-6 grid gap-4">
            <Champ id="email" label="Email" erreur={erreurs.email}>
              <input id="email" type="email" autoComplete="username" autoFocus value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls(erreurs.email)} />
            </Champ>
            <Champ id="mdp" label="Mot de passe" erreur={erreurs.mdp}>
              <div className="relative">
                <input id="mdp" type={voir ? "text" : "password"} autoComplete="current-password" value={mdp} onChange={(e) => setMdp(e.target.value)} className={inputCls(erreurs.mdp) + " pe-20"} />
                <button type="button" onClick={() => setVoir((v) => !v)} aria-pressed={voir} className="absolute end-1.5 top-1/2 -translate-y-1/2 rounded-md px-2.5 py-1 text-[.82rem] text-gris hover:text-vin">
                  {voir ? "Masquer" : "Afficher"}
                </button>
              </div>
            </Champ>
          </div>

          {echec && <p role="alert" className="mt-4 rounded-lg bg-[#f7dedb] px-3 py-2 text-[.9rem] text-erreur">{echec}</p>}

          <button type="submit" disabled={envoi} className={btnPrincipal + " mt-6 w-full py-3"}>
            {envoi ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </section>
    </main>
  );
}
