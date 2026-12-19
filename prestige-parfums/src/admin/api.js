/* ====== CONNEXION ADMIN (frontend seulement) ======
   Quand votre backend sera prêt, remplacez le contenu de ces 3 fonctions par vos appels API.
   Exemple :
     const res = await fetch("https://votre-api/admin/connexion", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       credentials: "include",
       body: JSON.stringify({ email, motDePasse }),
     });
     if (!res.ok) throw new Error("Identifiants incorrects");

   ⚠ MODE_DEMO = true : n'importe quel email valide + un mot de passe de 6 caractères ou plus est accepté.
   C'est seulement pour voir les pages. Mettez MODE_DEMO = false avant la mise en ligne
   (et la vraie vérification doit toujours se faire côté serveur). */
export const MODE_DEMO = true;

const CLE = "admin_session";

export async function connecterAdmin(email, motDePasse) {
  if (MODE_DEMO) {
    await new Promise((r) => setTimeout(r, 500));
    try { sessionStorage.setItem(CLE, JSON.stringify({ email })); } catch {}
    return { email };
  }
  throw new Error("Connexion non configurée : branchez votre API dans src/admin/api.js");
}

export function sessionAdmin() {
  try { return JSON.parse(sessionStorage.getItem(CLE) || "null"); } catch { return null; }
}

export function deconnecterAdmin() {
  try { sessionStorage.removeItem(CLE); } catch {}
}
