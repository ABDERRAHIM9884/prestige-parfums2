/* Enregistrement des commandes.
   Pour l'instant, la commande est seulement gardée dans le navigateur du client (localStorage).
   À FAIRE quand la base de données sera prête : remplacez le contenu de cette fonction par l'appel
   à votre API, par exemple :

     const res = await fetch("https://votre-api/commandes", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify(payload),
     });
     if (!res.ok) throw new Error("Échec de l'enregistrement");

   Si la fonction jette une erreur, le client voit un message et peut réessayer (même numéro de commande). */
export async function enregistrerCommande(payload) {
  try {
    const h = JSON.parse(localStorage.getItem("commandes") || "[]");
    h.push(payload);
    localStorage.setItem("commandes", JSON.stringify(h));
  } catch {}
}
