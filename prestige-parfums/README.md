# PRESTIGE PARFUMS – React + Tailwind (français / arabe)

## Démarrer
    npm install
    npm run dev

## Où modifier quoi
- `src/data/config.js` : nom, WhatsApp, téléphone, Instagram/Facebook, texte « À propos », garanties, catégories, produits (fr + ar), wilayas
- `src/i18n.jsx` : tous les textes de l'interface en français et en arabe
- `public/images/` : photos (`hero.jpg` = bannière, photos des parfums)
- `src/index.css` : couleurs et polices (bloc `@theme`)

## Commandes
Les commandes ne partent pas sur WhatsApp (WhatsApp sert seulement aux questions des clients).
Pour l'instant elles ne sont gardées que dans le navigateur du client. Quand votre base de données sera prête,
modifiez uniquement `src/commande.js` : le client voit déjà « Votre commande est enregistrée » et, si l'envoi échoue, un message avec possibilité de réessayer.

## Mise en ligne
    npm run build   # génère le dossier dist/

## Photos des produits (conseils)
- Format carré (ex : 1000 × 1000 px), parfum centré avec de l'air autour, fond blanc ou uni, même cadrage pour tous les produits.
- JPG ou WebP, moins de 200 Ko par photo (compressez avec squoosh.app).
- Nom de fichier simple sans espaces (ex : `oud-royal.jpg`), à placer dans `public/images/`.

## Modifier le contenu (sans toucher au code)
Tout se fait dans `src/data/config.js` :
- **Numéro** : `WHATSAPP` (format 213 + numéro sans le 0, ex 213661234567) et `CONTACT.telephone` (affichage, ex "06 61 23 45 67").
- **Réseaux** : `CONTACT.instagram`, `.facebook`, `.tiktok` (lien complet). Mettre "" pour masquer un réseau.
- **Produits** : une ligne `{ ... }` par produit : `nom`, `prix`, `ancienPrix` (facultatif), `desc` (français), `ar.desc` (arabe), `images`.
- **Photos** : copiez les fichiers dans `public/images/`, puis `images: ["/images/oud-1.jpg", "/images/oud-2.jpg", "/images/oud-3.jpg"]`.
  Avec 2 ou 3 photos, des miniatures cliquables apparaissent sur la page du produit.

## Adresses (URL) du site
`/` accueil · `/femme`, `/homme`, `/mixte` · `/femme/deodorants` (parfums, deodorants, sticks, coffrets, maquillage) · `/marque/prada` · `/promotions` · `/produit/2-prada-paradoxe` · `/recherche?q=oud`.
Elles sont définies dans `src/routes.js`. Sur un hébergeur, toutes les adresses doivent renvoyer vers `index.html` : c'est déjà prévu pour Netlify (`public/_redirects`) et Vercel (`vercel.json`).

## Livraison et communes
- `src/data/algerie.json` : les 69 wilayas et leurs communes (français + arabe). Le formulaire de commande propose les communes de la wilaya choisie, avec une option « Autre commune » si besoin.
- `TARIFS_LIVRAISON` dans `src/data/config.js` : `"Alger": [600, 400]` = [à domicile, bureau stop desk] en DA. Les montants fournis sont des EXEMPLES : remplacez-les par ceux de votre société de livraison. `null` = « à confirmer par téléphone ».
- Le total à payer = produits + frais de la wilaya choisie. La commande enregistrée contient `fraisLivraison` et `totalGeneral`.

## Espace administrateur (frontend seulement)
Adresses : `/login` · `/admin/commandes` · `/admin/produits` · `/admin/marques` · `/admin/types`. Le code est dans `src/admin/`.
- **Connexion** : `src/admin/api.js`. `MODE_DEMO = true` accepte tout email valide + mot de passe de 6 caractères ou plus. Remplacez `connecterAdmin` par votre API (email + mot de passe vérifiés en base) puis mettez `MODE_DEMO = false`.
- **Données** : `src/admin/store.jsx`. Pour l'instant tout est gardé dans le navigateur (localStorage). Remplacez le corps de chaque action (`ajouterProduit`, `changerStatut`, `ajouterMarque`...) par un appel à votre API. Les pages n'ont pas à changer.
- **Commandes du site** : celles enregistrées par `src/commande.js` apparaissent comme « Nouvelle » dans l'admin (même navigateur seulement, tant qu'il n'y a pas de base).
- **Commandes d'exemple** : `src/admin/demo.js` (mettez `COMMANDES_DEMO = []` pour les retirer).
- Les modifications faites dans l'admin ne changent pas encore la boutique publique, qui lit toujours `src/data/config.js`.
