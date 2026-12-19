/* ====== RÉGLAGES : modifiez ici ====== */
export const MARQUE = "PRESTIGE PARFUMS";
export const WHATSAPP = "213550000000"; // format international, sans + ni espaces (sert aux questions des clients et au téléphone)
export const DEVISE = "DA";

/* Vos réseaux et contact : remplacez par vos vrais liens et numéro.
   Un lien laissé vide ("") n'est pas affiché sur le site. */
export const CONTACT = {
  telephone: "05 50 00 00 00",
  instagram: "https://www.instagram.com/prestigeparfums",
  facebook: "https://www.facebook.com/prestigeparfums",
  tiktok: "https://www.tiktok.com/@prestigeparfums",
};

export const A_PROPOS = {
  fr:
    "Prestige Parfums est une boutique en ligne dédiée aux parfums originaux, pour elle et pour lui. " +
    "Nous choisissons chaque fragrance avec soin et nous la livrons chez vous, partout en Algérie. " +
    "Vous commandez en toute simplicité et vous payez à la réception de votre colis.",
  ar:
    "بريستيج بارفيوم متجر إلكتروني متخصص في العطور الأصلية للنساء والرجال. " +
    "نختار كل عطر بعناية ونوصله إلى بابك في مختلف ولايات الجزائر. " +
    "تطلب بكل سهولة وتدفع عند استلام طلبك.",
};

/* Bloc de garanties de la page produit (fr et ar). icone : diamant | camion | paiement | verification | whatsapp */
export const GARANTIES = [
  { icone: "diamant", fr: "Parfums 100 % originaux", ar: "عطور أصلية 100%" },
  { icone: "camion", fr: "Livraison à domicile disponible dans les 69 wilayas", ar: "التوصيل إلى المنزل متوفر في 69 ولاية" },
  { icone: "paiement", fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" },
];

/* famille : "Parfum", "Déodorant", "Stick", "Coffret" ou "Maquillage" (menus Pour femme / Pour homme).
   marque : sert au menu « Marques » (une entrée par marque différente).
   type : "Eau de parfum", "Eau de toilette", "Déodorant spray", "Stick déodorant", "Coffret cadeau", "Rouge à lèvres"...
   contenance : ex "100 ml".
   images : photos placées dans public/images (ex: "/images/oud.jpg"). Plusieurs photos = miniatures. [] = flacon dessiné.
   ancienPrix : facultatif (badge de réduction + rubrique Promotions).
   ar : description en arabe (le nom, la marque, le type et la catégorie restent en français). */
/* Rubriques du menu déroulant de chaque genre (le maquillage est réservé aux femmes) */
export const FAMILLES_PAR_GENRE = {
  Femme: ["Parfum", "Déodorant", "Stick", "Coffret", "Maquillage"],
  Homme: ["Parfum", "Déodorant", "Stick", "Coffret"],
};

const PRODUITS_BRUT = [
  {
    id: 1, ref: "PP-001", nom: "Oud Royal", marque: "Prestige", genre: "Mixte", famille: "Parfum",
    type: "Eau de parfum", contenance: "100 ml", prix: 8500, ancienPrix: 10500, couleur: "#6A2C58",
    images: ["/images/emmanuel-jane.jpg"],
    desc: "Un parfum profond et chaleureux. L'oud boisé se mêle à l'ambre et à une touche de rose pour une signature élégante, qui reste sur la peau toute la journée.",
    notes: { tete: "Safran, rose", coeur: "Oud, patchouli", fond: "Ambre, musc" },
    ar: { desc: "عطر عميق ودافئ. يمتزج العود الخشبي بالعنبر ولمسة من الورد ليمنحك توقيعًا أنيقًا يدوم على بشرتك طوال اليوم.",
      notes: { tete: "زعفران، ورد", coeur: "عود، باتشولي", fond: "عنبر، مسك" } },
  },
  {
    id: 2, ref: "PP-002", nom: "Prada Paradoxe", marque: "Prada", genre: "Femme", famille: "Parfum",
    type: "Eau de parfum", contenance: "50 ml", prix: 6200, couleur: "#C98B9C",
    images: ["/images/hhjjhjhj.jpg"],
    desc: "Une rose fraîche et lumineuse, adoucie par un musc blanc et la fleur d'oranger. Un parfum féminin, propre et moderne.",
    notes: { tete: "Néroli, poire", coeur: "Fleur d'oranger, jasmin", fond: "Musc blanc, ambre" },
    ar: { desc: "ورد منعش ومشرق، يلطّفه المسك الأبيض وزهر البرتقال. عطر نسائي نظيف وعصري.",
      notes: { tete: "نيرولي، إجاص", coeur: "زهر البرتقال، ياسمين", fond: "مسك أبيض، عنبر" } },
  },
  {
    id: 3, ref: "PP-003", nom: "Ambre Sahara", marque: "Prestige", genre: "Mixte", famille: "Parfum",
    type: "Eau de parfum", contenance: "100 ml", prix: 7400, couleur: "#B48A4A", images: [],
    desc: "Un ambre doré et gourmand, adouci par la vanille et le bois de santal. Chaud, enveloppant, parfait pour les soirées.",
    notes: { tete: "Cardamome, bergamote", coeur: "Ambre, vanille", fond: "Santal, benjoin" },
    ar: { desc: "عنبر ذهبي بنفحة حلوة، تلطّفه الفانيليا وخشب الصندل. دافئ ومحيط، مثالي لسهرات المساء.",
      notes: { tete: "هيل، برغموت", coeur: "عنبر، فانيليا", fond: "صندل، لبان جاوي" } },
  },
  {
    id: 4, ref: "PP-004", nom: "Musc Blanc", marque: "Prestige", genre: "Femme", famille: "Parfum",
    type: "Eau de toilette", contenance: "50 ml", prix: 4800, couleur: "#9E8AA6", images: [],
    desc: "Un parfum doux et propre, à porter tous les jours. Le musc blanc donne une sensation de peau fraîchement lavée.",
    notes: { tete: "Coton, citron", coeur: "Iris, muguet", fond: "Musc blanc, cèdre" },
    ar: { desc: "عطر ناعم ونظيف يناسب الاستعمال اليومي. يمنحك المسك الأبيض إحساس البشرة المنعشة بعد الاستحمام.",
      notes: { tete: "قطن، ليمون", coeur: "سوسن، زنبق الوادي", fond: "مسك أبيض، أرز" } },
  },
  {
    id: 5, ref: "PP-005", nom: "Bois Noir", marque: "Prestige", genre: "Homme", famille: "Parfum",
    type: "Eau de parfum", contenance: "100 ml", prix: 7900, couleur: "#3B2A36", images: [],
    desc: "Un sillage masculin, sombre et boisé. Le cuir et le vétiver apportent de la profondeur, le poivre une touche d'énergie.",
    notes: { tete: "Poivre noir, bergamote", coeur: "Cuir, cèdre", fond: "Vétiver, tonka" },
    ar: { desc: "أثر رجولي داكن وخشبي. يمنحه الجلد والفيتيفر عمقًا، ويضيف الفلفل لمسة من الحيوية.",
      notes: { tete: "فلفل أسود، برغموت", coeur: "جلد، أرز", fond: "فيتيفر، فول التونكا" } },
  },
  {
    id: 6, ref: "PP-006", nom: "Marine Intense", marque: "Prestige", genre: "Homme", famille: "Parfum",
    type: "Eau de toilette", contenance: "100 ml", prix: 5600, couleur: "#4E7A8C", images: [],
    desc: "Frais et vif, avec des notes aquatiques et des agrumes. Idéal pour la journée et pour les chaleurs de l'été.",
    notes: { tete: "Citron, menthe", coeur: "Notes marines, sauge", fond: "Bois blonds, musc" },
    ar: { desc: "منعش وحيوي، بنفحات بحرية وحمضيات. مثالي للنهار ولحرارة الصيف.",
      notes: { tete: "ليمون، نعناع", coeur: "نفحات بحرية، مريمية", fond: "أخشاب فاتحة، مسك" } },
  },
  {
    id: 7, ref: "PP-007", nom: "Vanille Rose", marque: "Prestige", genre: "Femme", famille: "Parfum",
    type: "Eau de parfum", contenance: "75 ml", prix: 6900, couleur: "#D9A0A8", images: [],
    desc: "Une vanille veloutée relevée par la rose. Gourmand sans être trop sucré, un parfum qui rassure et qui se remarque.",
    notes: { tete: "Framboise, poivre rose", coeur: "Rose, pivoine", fond: "Vanille, praliné" },
    ar: { desc: "فانيليا مخملية يعززها الورد. حلو دون إفراط، عطر يبعث على الطمأنينة ويلفت الانتباه.",
      notes: { tete: "توت العليق، فلفل وردي", coeur: "ورد، فاوانيا", fond: "فانيليا، برالين" } },
  },
  {
    id: 8, ref: "PP-008", nom: "Cèdre Doré", marque: "Prestige", genre: "Homme", famille: "Parfum",
    type: "Eau de parfum", contenance: "50 ml", prix: 5900, couleur: "#B7915A", images: [],
    desc: "Un boisé ambré, net et élégant. Le cèdre et la lavande ouvrent la voie à un fond chaud de tabac blond.",
    notes: { tete: "Lavande, pamplemousse", coeur: "Cèdre, géranium", fond: "Tabac blond, ambre" },
    ar: { desc: "خشبي عنبري، واضح وأنيق. يفتح الأرز والخزامى الطريق نحو قاعدة دافئة من التبغ الأشقر.",
      notes: { tete: "خزامى، جريب فروت", coeur: "أرز، غيرانيوم", fond: "تبغ أشقر، عنبر" } },
  },
  {
    id: 9, ref: "PP-009", nom: "Déo Musc Blanc", marque: "Prestige", genre: "Femme", famille: "Déodorant",
    type: "Déodorant spray", contenance: "150 ml", prix: 1500, couleur: "#9E8AA6", images: [],
    desc: "Une fraîcheur douce qui dure toute la journée, avec le parfum propre du musc blanc.",
    ar: { desc: "نضارة ناعمة تدوم طوال اليوم، برائحة المسك الأبيض النظيفة." },
  },
  {
    id: 10, ref: "PP-010", nom: "Déo Bois Noir", marque: "Prestige", genre: "Homme", famille: "Déodorant",
    type: "Déodorant spray", contenance: "150 ml", prix: 1600, couleur: "#3B2A36", images: [],
    desc: "Une protection quotidienne au sillage boisé et masculin, pour rester frais toute la journée.",
    ar: { desc: "حماية يومية بأثر خشبي رجولي، لتبقى منتعشًا طوال اليوم." },
  },
  {
    id: 11, ref: "PP-011", nom: "Stick Marine", marque: "Prestige", genre: "Homme", famille: "Stick",
    type: "Stick déodorant", contenance: "75 g", prix: 1300, couleur: "#4E7A8C", images: [],
    desc: "Un stick pratique à emporter partout, avec la fraîcheur vive des notes marines.",
    ar: { desc: "ستيك عملي تحمله أينما ذهبت، بنضارة النفحات البحرية." },
  },
  {
    id: 12, ref: "PP-012", nom: "Stick Vanille", marque: "Prestige", genre: "Femme", famille: "Stick",
    type: "Stick déodorant", contenance: "75 g", prix: 1300, couleur: "#D9A0A8", images: [],
    desc: "Un stick doux et facile à emporter, à la vanille veloutée.",
    ar: { desc: "ستيك ناعم وسهل الحمل، بنفحة الفانيليا المخملية." },
  },
  {
    id: 13, ref: "PP-013", nom: "Coffret Elle", marque: "Prestige", genre: "Femme", famille: "Coffret",
    type: "Coffret cadeau", contenance: "3 pièces", prix: 9800, couleur: "#C98B9C", images: [],
    desc: "Un coffret cadeau élégant, présenté prêt à offrir.",
    ar: { desc: "علبة هدايا أنيقة، جاهزة للإهداء." },
  },
  {
    id: 14, ref: "PP-014", nom: "Coffret Lui", marque: "Prestige", genre: "Homme", famille: "Coffret",
    type: "Coffret cadeau", contenance: "3 pièces", prix: 10500, couleur: "#3B2A36", images: [],
    desc: "Un coffret cadeau raffiné, présenté prêt à offrir.",
    ar: { desc: "علبة هدايا راقية، جاهزة للإهداء." },
  },
  {
    id: 15, ref: "PP-015", nom: "Rouge à lèvres Rose", marque: "Prestige", genre: "Femme", famille: "Maquillage",
    type: "Rouge à lèvres", contenance: "3,5 g", prix: 1800, couleur: "#C0506A", images: [],
    desc: "Une couleur rose intense et un fini confortable, pour des lèvres soignées toute la journée.",
    ar: { desc: "لون وردي مشرق وملمس مريح، لشفاه أنيقة طوال اليوم." },
  },
  {
    id: 16, ref: "PP-016", nom: "Mascara Volume", marque: "Prestige", genre: "Femme", famille: "Maquillage",
    type: "Mascara", contenance: "10 ml", prix: 2200, couleur: "#2B1A27", images: [],
    desc: "Un mascara qui donne du volume et de l'intensité au regard.",
    ar: { desc: "ماسكارا تمنح عينيك كثافة وجاذبية." },
  },
];

/* "format" (ex : Eau de toilette 50 ml) est composé automatiquement (utilisé pour les commandes envoyées au vendeur) */
export const PRODUITS = PRODUITS_BRUT.map((p) => ({ ...p, format: `${p.type} ${p.contenance}` }));


/* FRAIS DE LIVRAISON PAR WILAYA : [à domicile, bureau (stop desk)] en DA.
   ⚠ Les montants ci-dessous sont des EXEMPLES : remplacez-les par les tarifs de votre société de livraison.
   Exemples :  "Alger": [0, 0]      livraison gratuite (domicile et bureau)
               "Oran": [0, 300]     domicile gratuit, bureau 300 DA
               "Adrar": [1200, 1200] même prix pour les deux modes
               "Illizi": null        tarif inconnu : le client verra « à confirmer par téléphone ». */
export const TARIFS_LIVRAISON = {
  "Adrar": [1000, 700],
  "Chlef": [600, 400],
  "Laghouat": [800, 500],
  "Oum El Bouaghi": [800, 500],
  "Batna": [800, 500],
  "Béjaïa": [600, 400],
  "Biskra": [800, 500],
  "Béchar": [1000, 700],
  "Blida": [600, 400],
  "Bouira": [600, 400],
  "Tamanrasset": [1500, 1000],
  "Tébessa": [800, 500],
  "Tlemcen": [600, 400],
  "Tiaret": [800, 500],
  "Tizi Ouzou": [600, 400],
  "Alger": [600, 400],
  "Djelfa": [800, 500],
  "Jijel": [600, 400],
  "Sétif": [600, 400],
  "Saïda": [800, 500],
  "Skikda": [600, 400],
  "Sidi Bel Abbès": [600, 400],
  "Annaba": [600, 400],
  "Guelma": [600, 400],
  "Constantine": [600, 400],
  "Médéa": [600, 400],
  "Mostaganem": [600, 400],
  "M'Sila": [800, 500],
  "Mascara": [600, 400],
  "Ouargla": [1000, 700],
  "Oran": [600, 400],
  "El Bayadh": [800, 500],
  "Illizi": [1500, 1000],
  "Bordj Bou Arréridj": [600, 400],
  "Boumerdès": [600, 400],
  "El Tarf": [600, 400],
  "Tindouf": [1500, 1000],
  "Tissemsilt": [600, 400],
  "El Oued": [1000, 700],
  "Khenchela": [800, 500],
  "Souk Ahras": [600, 400],
  "Tipaza": [600, 400],
  "Mila": [600, 400],
  "Aïn Defla": [600, 400],
  "Naâma": [800, 500],
  "Aïn Témouchent": [600, 400],
  "Ghardaïa": [1000, 700],
  "Relizane": [600, 400],
  "Timimoun": [1000, 700],
  "Bordj Badji Mokhtar": [1500, 1000],
  "Ouled Djellal": [800, 500],
  "Béni Abbès": [1000, 700],
  "In Salah": [1500, 1000],
  "In Guezzam": [1500, 1000],
  "Touggourt": [1000, 700],
  "Djanet": [1500, 1000],
  "El M'Ghair": [1000, 700],
  "El Meniaa": [1000, 700],
  "Aflou": [800, 500],
  "Barika": [800, 500],
  "El Kantara": [800, 500],
  "Bir El Ater": [1000, 700],
  "El Aricha": [800, 500],
  "Ksar Chellala": [800, 500],
  "Aïn Oussara": [800, 500],
  "Messaad": [800, 500],
  "Ksar El Boukhari": [800, 500],
  "Bou Saâda": [800, 500],
  "El Abiodh Sidi Cheikh": [1000, 700],
};
/* ====== FIN DES RÉGLAGES ====== */
