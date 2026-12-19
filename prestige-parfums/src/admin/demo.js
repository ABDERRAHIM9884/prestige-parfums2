/* Commandes d'exemple, pour voir les pages tant que la base de données n'existe pas.
   Pour les retirer : videz COMMANDES_DEMO (mettez []). */
const il_y_a = (h) => new Date(Date.now() - h * 3600e3).toISOString();

export const COMMANDES_DEMO = [
  {
    num: "PP-261024-4821", date: il_y_a(1), statut: "nouvelle",
    client: { prenom: "Amina", nom: "Benali", tel: "0550123456", wilaya: "Alger", commune: "Bab Ezzouar", adresse: "Cité 1000 logements, bâtiment C" },
    livraison: "À domicile", remarque: "Appeler avant de passer, merci.",
    lignes: [{ ref: "PP-002", nom: "Prada Paradoxe", format: "Eau de parfum 50 ml", quantite: 1, prixUnitaire: 6200, total: 6200 }],
    totalProduits: 6200, fraisLivraison: 600, totalGeneral: 6800,
  },
  {
    num: "PP-261024-3377", date: il_y_a(3), statut: "nouvelle",
    client: { prenom: "Yacine", nom: "Mansouri", tel: "0661987654", wilaya: "Oran", commune: "Es Senia", adresse: "12 rue des Frères Khelifi" },
    livraison: "Bureau de livraison (stop desk)", remarque: "",
    lignes: [
      { ref: "PP-005", nom: "Bois Noir", format: "Eau de parfum 100 ml", quantite: 1, prixUnitaire: 7900, total: 7900 },
      { ref: "PP-010", nom: "Déo Bois Noir", format: "Déodorant spray 150 ml", quantite: 2, prixUnitaire: 1600, total: 3200 },
    ],
    totalProduits: 11100, fraisLivraison: 400, totalGeneral: 11500,
  },
  {
    num: "PP-261023-9052", date: il_y_a(20), statut: "en_attente",
    client: { prenom: "Lilia", nom: "Haddad", tel: "0771456789", wilaya: "Constantine", commune: "El Khroub", adresse: "Lotissement Ben Chergui, villa 7" },
    livraison: "À domicile", remarque: "Ne répond pas au téléphone, rappeler demain.",
    lignes: [{ ref: "PP-013", nom: "Coffret Elle", format: "Coffret cadeau 3 pièces", quantite: 1, prixUnitaire: 9800, total: 9800 }],
    totalProduits: 9800, fraisLivraison: 600, totalGeneral: 10400,
  },
  {
    num: "PP-261022-1108", date: il_y_a(46), statut: "confirmee",
    client: { prenom: "Karim", nom: "Djaballah", tel: "0555334411", wilaya: "Sétif", commune: "Sétif", adresse: "Cité El Hidhab, n° 45" },
    livraison: "À domicile", remarque: "",
    lignes: [{ ref: "PP-001", nom: "Oud Royal", format: "Eau de parfum 100 ml", quantite: 1, prixUnitaire: 8500, total: 8500 }],
    totalProduits: 8500, fraisLivraison: 600, totalGeneral: 9100,
  },
  {
    num: "PP-261020-6620", date: il_y_a(96), statut: "expediee",
    client: { prenom: "Sarah", nom: "Khelifi", tel: "0698112233", wilaya: "Tizi Ouzou", commune: "Azazga", adresse: "Rue principale, près de la poste" },
    livraison: "Bureau de livraison (stop desk)", remarque: "",
    lignes: [
      { ref: "PP-007", nom: "Vanille Rose", format: "Eau de parfum 75 ml", quantite: 1, prixUnitaire: 6900, total: 6900 },
      { ref: "PP-015", nom: "Rouge à lèvres Rose", format: "Rouge à lèvres 3,5 g", quantite: 1, prixUnitaire: 1800, total: 1800 },
    ],
    totalProduits: 8700, fraisLivraison: 400, totalGeneral: 9100,
  },
  {
    num: "PP-261017-2290", date: il_y_a(170), statut: "livree",
    client: { prenom: "Mehdi", nom: "Boukhari", tel: "0540778899", wilaya: "Annaba", commune: "Annaba", adresse: "Cité Seybouse, bloc 4" },
    livraison: "À domicile", remarque: "",
    lignes: [{ ref: "PP-008", nom: "Cèdre Doré", format: "Eau de parfum 50 ml", quantite: 1, prixUnitaire: 5900, total: 5900 }],
    totalProduits: 5900, fraisLivraison: 600, totalGeneral: 6500,
  },
  {
    num: "PP-261015-7741", date: il_y_a(220), statut: "annulee",
    client: { prenom: "Nadia", nom: "Rahmani", tel: "0770223344", wilaya: "Blida", commune: "Boufarik", adresse: "Rue Didouche Mourad" },
    livraison: "À domicile", remarque: "Le client a changé d'avis.",
    lignes: [{ ref: "PP-004", nom: "Musc Blanc", format: "Eau de toilette 50 ml", quantite: 2, prixUnitaire: 4800, total: 9600 }],
    totalProduits: 9600, fraisLivraison: 600, totalGeneral: 10200,
  },
];
